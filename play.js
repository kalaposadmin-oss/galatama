import {makeScene} from './scene.js?v=aim-02';
import {sounds} from './sound.js';
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const kg=g=>(g/1000).toFixed(2).replace('.',',')+' kg';
const get=key=>{try{return Number(localStorage.getItem('galatama01.'+key))||0}catch{return 0}};
const save=(key,value)=>{try{localStorage.setItem('galatama01.'+key,String(value))}catch{}};
const audio=sounds();
let record=get('best'),pause=false,busy=true,render,lastTime=0,leftover=0;
const act=$('main'),left=$('left'),right=$('right'),meter=$('meter'),menu=$('menu'),result=$('outcome');
let title=act.querySelector('strong'),icon=act.querySelector('use'),inputKey=null,failures=0;
const keys=new Set(),pointers=new Map();
const st={clock:0,age:0,mode:'ready',training:!get('taught'),aim:0,axis:0,power:0,tension:0,progress:0,grams:0,
 direction:0,preview:0,surge:0,reeling:false,spot:{x:.692,y:.567},goal:{x:.692,y:.567},previewPoint:{x:.692,y:.567}};
const castAt=(a,p)=>({x:.52+.152*a+.031*(p-.6),y:.728-.251*p});
function say(cue,tip){
 if($('cue').textContent!==cue)$('cue').textContent=cue;
 if($('tip').textContent!==tip)$('tip').textContent=tip
}
function button(label,svg,style=''){
 title.textContent=label;act.className=style;act.setAttribute('aria-label',label);
 icon.setAttribute('href','#'+svg);act.querySelector('svg').classList.toggle('cast',svg==='hook');
 act.title=label+' (Spasi)'
}
function axis(){return Number(keys.has('ArrowRight')||keys.has('KeyD')||[...pointers.values()].includes(1))-Number(keys.has('ArrowLeft')||keys.has('KeyA')||[...pointers.values()].includes(-1))}
function syncDirections(){
 const l=[...pointers.values()].includes(-1),r=[...pointers.values()].includes(1);
 left.classList.toggle('pressed',l);right.classList.toggle('pressed',r);
 left.setAttribute('aria-pressed',String(l));right.setAttribute('aria-pressed',String(r))
}
function releaseAll(){
 inputKey=null;keys.clear();pointers.clear();st.axis=0;st.reeling=false;
 for(const b of [left,right,act])b.classList.remove('pressed');syncDirections()
}
function setMode(mode){
 st.mode=mode;st.age=0;
 const train=st.training;
 result.hidden=!(mode==='lost'||mode==='won');$('actions').hidden=!result.hidden;
 $('coach').classList.toggle('solo',!train||mode==='bite');
 meter.hidden=mode!=='power'&&mode!=='fight';meter.classList.toggle('fight',mode==='fight');
 if(mode==='ready'){
  button('LEMPAR','hook');say(train?'Pak Darto':'Bidik lingkaran',train?'Tahan kiri/kanan untuk membidik. Tahan Lempar, lalu lepas saat tenaga pas.':'Tahan panah kiri/kanan untuk bidik, lalu tahan Lempar dan lepaskan.')
 }
 if(mode==='power'){
  button('LEPAS','hook');say(train?'Pak Darto':'Atur tenaga','Lepas saat penunjuk masuk zona kuning.');
  const center=clamp((.728-st.goal.y)/.251);
  $('channel').style.background='linear-gradient(90deg,#001c1f '+(center*100-12)+'%,#ffc30b '+(center*100-12)+'% '+(center*100+12)+'%,#001c1f '+(center*100+12)+'%)';
  $('metertitle').textContent='Tenaga lempar';$('metertitle').style.color='';$('meternote').textContent='0%';$('needle').style.left='0%';$('fill').style.width='0%'
 }
 if(mode==='flight'){button('TUNGGU','time','waiting');say(train?'Pak Darto':'Umpan meluncur','Perhatikan tempat umpan jatuh.');audio.play('cast')}
 if(mode==='wait'){button('TUNGGU','time','waiting');say(train?'Pak Darto':st.perfect?'Lemparan pas!':'Umpan di air',train?'Tunggu tanda seru sebelum menyentak.':'Amati riak air dan ujung joran.')}
 if(mode==='near'){button('TUNGGU','time','waiting');say(train?'Pak Darto':'Nila mendekat','Riak kecil dulu. Jangan sentak dulu.');audio.play('pluck')}
 if(mode==='bite'){
  button('SENTAK!','hook','bite');say('Ikan menyambar!','Senar menegang, segera sentak.');audio.play('strike');
  if(navigator.vibrate)try{navigator.vibrate([48,30,45])}catch{}
 }
 if(mode==='fight'){
  audio.play('pluck');button('GULUNG','wheel');$('channel').style.background='';$('metertitle').textContent='Senar · Aman';$('meternote').textContent='0% ditarik';$('needle').style.left='40%';$('progressline').firstElementChild.style.width='0%';
  say(train?'Pak Darto':'Kail terkait!','Lepas tombol, lalu tahan Gulung.')
 }
 if(mode==='land'){audio.play('net');button('SEROK','hook','waiting');say(train?'Pak Darto':'Ikan mendekat','Nah, sudah dekat. Kita serok!')}
 if(!result.hidden){releaseAll();$('help').hidden=failures<2;$('replay').disabled=mode==='lost'}
}
function setup(training){
 releaseAll();
 Object.assign(st,{training,power:0,aim:0,direction:0,preview:0,progress:0,tension:0,over:0,slack:0,phase:0,running:false,grams:0,needsRelease:false,wasHigh:false});
 st.goal=training?castAt(0,.64):castAt(rnd(-.46,.57),rnd(.49,.83));
 st.previewPoint=castAt(0,.64);st.spot=st.previewPoint;
 $('record').textContent=kg(record);setMode('ready')
}
function cast(){
 st.spot=castAt(st.aim,Math.max(.25,st.power));
 st.perfect=Math.hypot((st.spot.x-st.goal.x)/.056,(st.spot.y-st.goal.y)/.036)<=1;
 st.grams=st.training?650:Math.random()<.1?1500+10*Math.floor(Math.random()*31):300+10*Math.floor(Math.random()*120);
 st.wait=st.training?2:rnd(3,6)-(st.perfect?1:0);
 st.ripple=st.training?1.38:rnd(1,2.46);setMode('flight')
}
function lose(why,lesson){
 failures++;audio.play('fail');$('tagline').textContent='Nila lepas';$('outtitle').textContent=why;
 $('explain').textContent=lesson;$('weight').textContent='';
 $('replay').querySelector('span').textContent='Coba lagi';setMode('lost')
}
function land(){
 const best=st.grams>record;
 if(best){record=st.grams;save('best',record);$('record').textContent=kg(record)}
 if(st.training)save('taught',1);
 $('tagline').textContent=st.training?'Latihan selesai':best?'Rekor pribadi baru!':'Tangkapanmu';
 $('outtitle').textContent=st.grams>=1500?'Nila babon!':'Ikan nila';$('weight').textContent=kg(st.grams);
 $('explain').textContent=st.training?'Sekarang coba sendiri. Jaga tegangan agar senar tidak putus.':best?'Tangkapan terberatmu di Tirta Desa!':'Rekor pribadimu '+kg(record)+'.';
 $('replay').querySelector('span').textContent=st.training?'Mulai mancing bebas':'Lempar lagi';failures=0;setMode('won')
}
function pull(){
 st.running=true;st.direction=st.preview||((Math.random()>.5)?1:-1);st.preview=0;st.surge++;
 st.phase=st.training?1.5:rnd(1,2)+(st.grams>=1500?.5:0);audio.play('drop')
}
function rest(){st.running=false;st.direction=0;st.phase=st.training?4:rnd(3,4);st.preview=0}
function press(key){
 advance();
 if(busy||pause||inputKey!==null)return;
 if(!result.hidden){if(st.age>(st.mode==='lost'?1:.36))setup(false);return}
 inputKey=key;act.classList.add('pressed');
 switch(st.mode){
 case 'ready':st.power=0;setMode('power');break;
 case 'wait':case 'near':
  if(st.training){say('Pak Darto','Belum waktunya. Tunggu tanda seru.');audio.play('tick')}
  else lose('Terlalu cepat','Tunggu joran menekuk dan tanda seru muncul, baru sentak.');break;
 case 'bite':
  Object.assign(st,{tension:40,progress:0,over:0,slack:0,reeling:false,needsRelease:true,finalRush:false,reelSound:0,forcedRelease:false});
  setMode('fight');rest();st.phase=st.training?1.7:rnd(2.2,3.3);break;
 case 'fight':if(!st.needsRelease&&!st.forcedRelease)st.reeling=true;break
 }
}
function release(key){
 advance();
 if(inputKey!==key)return;inputKey=null;act.classList.remove('pressed');
 if(st.mode==='power'){cast();return}
 if(st.mode==='fight'){st.reeling=false;st.needsRelease=false;if(st.forcedRelease){st.forcedRelease=false;rest()}}
}
function fight(dt){
 let t=st.tension;
 if(st.training&&st.needsRelease){say('Pak Darto','Lepas tombol, lalu tahan Gulung.');return}
 if(st.training&&st.forcedRelease){say('Pak Darto','Lepas Gulung sebentar supaya senar aman.');return}
 if(!(st.training&&!st.reeling&&st.progress===0))st.phase-=dt;
 if(st.phase<=0){if(st.running)rest();else pull()}
 if(!st.running&&st.phase<=.4&&!st.preview)st.preview=Math.random()>.5?1:-1;
 const correct=st.axis===-st.direction&&st.direction!==0;
 if(st.reeling){
  t+=(st.running?(correct?22:30):5)*dt;
  if(st.reelSound<=0){audio.play('reel');st.reelSound=.096}
  st.reelSound-=dt
 }else t-=(st.running?12:24)*dt;
 st.tension=clamp(t,st.training?16:0,st.training?85:100);
 if(st.training&&st.tension>=84.9){st.forcedRelease=true;st.reeling=false}
 if(st.tension>90)st.over+=dt;else st.over=0;
 if(st.tension<10)st.slack+=dt;else st.slack=0;
 if(st.over>=.8-1e-7){lose('Senar putus','Tarikannya terlalu kuat. Lepas Gulung saat tegang, lalu tahan lagi saat aman.');return}
 if(st.slack>=2-1e-7){lose('Senar kendur','Kail terlepas. Tahan Gulung sebelum tegangan habis.');return}
 if(st.reeling&&st.tension>=10&&st.tension<=90)st.progress=Math.min(100,st.progress+dt*(st.running?3:14));
 if(st.grams>=1500&&st.progress>=80&&!st.finalRush){st.finalRush=true;rest();st.phase=.4}
 if(st.progress>=100){st.reeling=false;setMode('land');return}
 const high=st.tension>75,tooLow=st.tension<10;
 const label=tooLow?'Kendur':st.tension>90?'Lepas!':high?'Hati-hati':'Aman';
 $('metertitle').textContent='Senar · '+label;$('metertitle').style.color=high||tooLow?'#ffab70':'#a4ffc7';
 $('meternote').textContent=Math.floor(st.progress)+'% ditarik';
 $('needle').style.left=st.tension+'%';$('progressline').firstElementChild.style.width=st.progress+'%';
 const txt=high?'Lepas Gulung sebentar!':tooLow||st.tension<24?'Tahan Gulung agar senar tetap kencang.':st.running||st.preview?(correct?'Bagus, pertahankan arah joran.':(st.preview||st.direction)===1?'Ikan ke kanan. Arahkan joran ke kiri.':'Ikan ke kiri. Arahkan joran ke kanan.'):st.needsRelease?'Lepas tombol, lalu tahan Gulung.':'Tahan Gulung. Lepas saat mulai tegang.';
 say(st.training?'Pak Darto':high?'Senar tegang!':tooLow?'Senar kendur!':st.running?'Ikan melawan!':'Ikan mulai tenang',txt);
 if(high!==st.wasHigh){button(high?'LEPAS':'GULUNG','wheel');st.wasHigh=high}
}
function step(dt){
 st.age+=dt;st.clock+=dt;st.axis=axis();
 switch(st.mode){
 case 'ready':case 'power':
  st.aim=clamp(st.aim+st.axis*dt*1.31,-1,1);
  if(st.mode==='power'){st.power=Math.min(1,st.age/1.2);$('meternote').textContent=Math.round(st.power*100)+'%';$('needle').style.left=st.power*100+'%';$('fill').style.width=st.power*100+'%'}
  st.previewPoint=castAt(st.aim,st.mode==='ready'?.64:Math.max(.25,st.power));break;
 case 'flight':if(st.age>=.84){setMode('wait');audio.play('drop')}break;
 case 'wait':if(st.age>=st.wait)setMode('near');break;
 case 'near':if(st.age>=st.ripple)setMode('bite');break;
 case 'bite':if(st.age>(st.training?3:2.5)){
   if(st.training){setMode('near');st.ripple=1.8;say('Pak Darto','Coba lagi. Ketuk saat tanda seru muncul.')}
   else lose('Sentakan terlambat','Saat tanda seru muncul, langsung ketuk Sentak satu kali.')
  }break;
 case 'fight':fight(dt);break;
 case 'land':if(st.age>=1.8)land();break;
 case 'lost':if(st.age>=1&&$('replay').disabled)$('replay').disabled=false;break
 }
}
function setPause(v){
 if(busy||pause===v)return;
 pause=v;menu.hidden=!pause;
 if(st.mode==='power')setMode('ready');
 if(st.mode==='fight'){st.needsRelease=false;st.forcedRelease=false}
 releaseAll();audio.pause(v);lastTime=performance.now();
 if(v)$('resume').focus({preventScroll:true});else document.activeElement?.blur()
}
$('pause').onclick=()=>setPause(true);$('resume').onclick=()=>setPause(false);
$('reset').onclick=()=>{setPause(false);setup(true)};$('help').onclick=()=>setup(true);
$('replay').onclick=()=>{if(st.age>(st.mode==='lost'?1:.25))setup(false)};
$('sound').onclick=()=>{
 const on=audio.mute();$('sound').querySelector('use').setAttribute('href',on?'#volume':'#silent');$('sound').setAttribute('aria-label',on?'Matikan suara':'Aktifkan suara');if(on)audio.play('tick')
};
$('fullscreen').hidden=!document.documentElement.requestFullscreen;
$('fullscreen').onclick=async()=>{
 try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{$('fullscreen').hidden=true}
};
for(const [b,sign] of [[left,-1],[right,1],[act,0]]){
 b.addEventListener('pointerdown',e=>{
  if(busy||pause||e.button!==0)return;e.preventDefault();audio.init();b.setPointerCapture(e.pointerId);
  if(!sign)press(e.pointerId);else{pointers.set(e.pointerId,sign);syncDirections()}
 });
 b.addEventListener('pointerup',e=>{
  if(!sign)release(e.pointerId);else{pointers.delete(e.pointerId);syncDirections()}
 });
 b.addEventListener('pointercancel',e=>{
  if(sign){pointers.delete(e.pointerId);syncDirections()}
  else if(inputKey===e.pointerId&&st.mode==='power'){
   inputKey=null;act.classList.remove('pressed');setMode('ready')
  }else release(e.pointerId)
 });b.oncontextmenu=e=>e.preventDefault()
}
document.addEventListener('keydown',e=>{
 if(e.code==='Escape'&&!e.repeat){setPause(!pause);return}
 if(pause||busy||e.altKey||e.ctrlKey||e.metaKey)return;
 if(['KeyA','KeyD','ArrowLeft','ArrowRight','Space'].includes(e.code)){
  e.preventDefault();if(e.repeat)return;audio.init();if(e.code==='Space')press('space');else keys.add(e.code)
 }
});
document.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space')release('space')});
window.addEventListener('blur',()=>{if(result.hidden)setPause(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&result.hidden)setPause(true)});
window.addEventListener('orientationchange',()=>{if(st.mode!=='ready'&&result.hidden)setPause(true)});
function advance(){
 const now=performance.now(),dt=clamp((now-lastTime)/1000,0,.6);lastTime=now;
 if(pause||busy)return;
 leftover+=dt;
 while(leftover>=1/60){step(1/60);leftover-=1/60}
}
let lastRender=0;
function frame(now){
 const dt=clamp((now-lastRender)/1000,0,.4);lastRender=now;
 if(!pause){
  advance();render(st,dt)
 }else if(innerWidth!==frame.lastW||innerHeight!==frame.lastH)render(st,0);
 frame.lastW=innerWidth;frame.lastH=innerHeight;requestAnimationFrame(frame)
}
try{
 await document.fonts.ready;
 render=await makeScene();setup(st.training);render(st,0);lastTime=performance.now();busy=false;
 $('boot').style.opacity=0;setTimeout(()=>$('boot').hidden=true,420);requestAnimationFrame(frame)
}catch(e){
 console.error(e.stack||e.message);
 $('boot').querySelector('span').textContent='Lapak gagal dimuat. Muat ulang halaman.';
 const retry=document.createElement('button');retry.style.pointerEvents='auto';retry.className='textbtn';retry.textContent='Muat ulang';retry.onclick=()=>location.reload();$('boot').append(retry)
}
