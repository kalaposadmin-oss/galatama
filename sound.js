export function sounds(){
 let ctx,master,noise,enabled=true;
 function init(){
  if(!enabled)return;
  try{
   if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   master=ctx.createGain();master.gain.value=.62;master.connect(ctx.destination);
   noise=ctx.createBuffer(1,Math.round(ctx.sampleRate*2),ctx.sampleRate);
   let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
   const water=ctx.createBufferSource();water.buffer=noise;water.loop=true;
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=670;const foam=ctx.createGain();foam.gain.value=.047;
   water.connect(filter);filter.connect(foam);foam.connect(master);water.start()
  }catch{enabled=false}
 }
 function burst(freq,finish,duration,volume,delay=0,type='noise'){
  if(!ctx||!enabled)return;
  const start=ctx.currentTime+delay,g=ctx.createGain();g.gain.setValueAtTime(.0001,start);
  g.gain.exponentialRampToValueAtTime(volume,start+Math.min(.024,duration*.18));g.gain.exponentialRampToValueAtTime(.0001,start+duration);
  let src,osc;
  if(type==='noise'){src=ctx.createBufferSource();src.buffer=noise;osc=ctx.createBiquadFilter();osc.type='bandpass';osc.Q.value=1.24;src.connect(osc)}
  else{src=ctx.createOscillator();src.type=type;osc=src}
  osc.frequency.setValueAtTime(freq,start);osc.frequency.exponentialRampToValueAtTime(finish,start+duration);osc.connect(g);g.connect(master);src.start(start);src.stop(start+duration+.015)
 }
 function play(key){
  if(!enabled||!ctx)return;
  if(key==='cast'){burst(140,2100,.48,.47,.08);burst(3900,730,.58,.17,.21)}
  if(key==='pluck'){burst(800,140,.14,.17,0,'sine');burst(3600,970,.13,.39)}
  if(key==='drop'||key==='strike'||key==='net'){
   let v=key==='drop'?.58:1;burst(410,165,.68,v);burst(2550,540,.64,.53*v,.04);
   for(let i=0;i<13;i++){let n=260+Math.random()*1150;burst(n,n*1.67,.04+.13*Math.random(),.05*v,.39*Math.random(),'sine')}
   if(key==='strike')burst(1250,980,.54,.14,0,'triangle')
  }
  if(key==='reel'){burst(2400,5400,.038,.17);burst(710,480,.027,.06,.03,'triangle')}
  if(key==='tick')burst(650,970,.064,.06,0,'sine');
  if(key==='fail'){burst(4500,670,.093,.6);burst(380,90,.27,.11,.02,'triangle')}
 }
 return {init,play,mute(){enabled=!enabled;if(enabled)init();if(master)master.gain.value=enabled?.62:0;return enabled},pause(v){if(master)master.gain.value=enabled&&!v?.62:0}}
}
