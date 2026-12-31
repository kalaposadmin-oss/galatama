import * as T from './assets/three.module.min.js';
import {angler,jetty,tilapia,netting,group,vec,tau,PI,mesh} from './model.js';
import {software} from './software.js';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,f)=>a+(b-a)*f;
const smooth=t=>clamp(t)*clamp(t)*(3-2*clamp(t));
const $=s=>document.getElementById(s);
function surface(scene,pond){
 const geo=new T.PlaneGeometry(4300,1900,172,100);geo.rotateX(-PI/2);
 const uniforms={plate:{value:pond},time:{value:0},pulse:{value:vec()},size:{value:new T.Vector2()},aspect:{value:1}};
 const shader=new T.ShaderMaterial({uniforms,vertexShader:`
  uniform float time;
  varying vec3 pos;
  void main(){
   vec3 p=position;
   p.y+=.56*sin(.049*p.z+time*1.7+.012*p.x)+.24*sin(p.x*.05+.13*p.z-time*2.6);
   pos=(modelMatrix*vec4(p,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }`,
  fragmentShader:`
  uniform vec2 size;
  uniform float time;
  uniform float aspect;
  uniform vec3 pulse;
  uniform sampler2D plate;
  varying vec3 pos;
  void main(){
   vec2 uv=gl_FragCoord.xy/size;
   float depth=1.-uv.y;
   vec2 coords=uv;
   if(aspect<1.)coords.x=(uv.x-.5)*aspect/1.7778+.5;
   vec3 base=texture2D(plate,coords).rgb;
   vec2 p=pos.xz;
   float q=time;
   float a=sin(.035*p.x+.076*p.y+sin(.066*p.y-q)+q*1.4);
   float b=sin(-.026*p.x+.152*p.y+a*1.5-q*2.1);
   float c=sin(.083*p.x-.211*p.y+1.6*b+.4*a+q*1.4);
   float d=length(p-pulse.xy);
   float ring=sin(d*.199-q*6.)*pulse.z*exp(-.009*d);
   float da=.21*a+.32*b+.22*c+ring*.52;
   float chop=smoothstep(.34,.62,depth);
   float shimmer=smoothstep(.39,.7,da)*(.05+.34*pow(uv.x,6.));
   vec3 reflected=base*(.88+.22*da)+vec3(.01,.017,.016);
   vec3 col=mix(base,reflected+vec3(1.,.91,.62)*shimmer,chop);
   col=mix(col,vec3(.017,.058,.052),.2*smoothstep(.49,1.,depth));
   gl_FragColor=vec4(col,smoothstep(.325,.399,depth));
   #include <colorspace_fragment>
  }`,transparent:true,depthWrite:false});
 const water=mesh(scene,geo,shader,0,-74,-837);water.renderOrder=-8;return uniforms
}
export async function makeScene(){
 const canvas=$('world'),fx=$('fx'),c=fx.getContext('2d');
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36.8,1,3,3500);
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):null;
 let water=null;
 if(renderer){
  const lake=await new T.TextureLoader().loadAsync('assets/tirta.webp');lake.colorSpace=T.SRGBColorSpace;water=surface(scene,lake);
 }
 const sun=new T.DirectionalLight(0xffead1,2.48);sun.position.set(4,6,1);scene.add(sun);
 scene.add(new T.HemisphereLight(0xfffaff,0xa3c6b4,1.35));
 const rim=new T.DirectionalLight(0xffdfa0,2.21);rim.position.set(3,2,-4);scene.add(rim);
 const animate=angler(scene),dock=jetty(scene),net=netting(scene),{fish,tail}=tilapia(scene);
 const aux=group(scene),post=mesh(aux,new T.BoxGeometry(5,168,6),dock.wood);
 const number=mesh(aux,new T.BoxGeometry(13,15,.8),new T.MeshBasicMaterial({map:dock.yellow}));
 const W=vec(),q=vec();
 let w=0,h=0,s=1,r=1,portrait=false,drops=[],ripples=[],trails=[];
 const ndc=(x,y)=>vec(2*x-1,1-2*y,.4).unproject(camera).sub(camera.position).normalize();
 function at(x,y,z){const u=ndc(x,y);return u.multiplyScalar((z-camera.position.z)/u.z).add(camera.position)}
 function project(p){q.copy(p).project(camera);return {x:(q.x+1)*.5*w,y:(1-q.y)*.5*h}}
 function resize(){
  w=innerWidth;h=innerHeight;portrait=h>w;s=Math.min(w/1500,h/835);r=Math.min(2,devicePixelRatio||1,Math.sqrt(2200000/(w*h)));
  fx.width=Math.round(w*r);fx.height=Math.round(h*r);c.setTransform(r,0,0,r,0,0);
  if(renderer){renderer.setSize(fx.width,fx.height,false);water.size.value.set(fx.width,fx.height);water.aspect.value=w/h}
  const ar=w/h;camera.aspect=ar;camera.position.copy(animate.view.eye);camera.lookAt(animate.view.target);
  camera.fov=2*Math.atan(.333*Math.max(1,1.53/ar))*180/PI;camera.updateProjectionMatrix();
  const shift=-.259+((63/178)/(2*Math.tan(camera.fov*PI/360)*ar));
  camera.projectionMatrix.elements[8]=-2*(shift-.071);camera.projectionMatrix.elements[9]=portrait?.055:0;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();camera.updateMatrixWorld();
  post.position.copy(at(.018,.515,-20));number.position.copy(at(.048,.205,-16.15));number.rotation.y=.21;
  post.scale.set(1,1.8,1);aux.visible=!portrait;drops=[];ripples=[];trails=[]
 }
 resize();
 const zone=$('zone'),strike=$('strike');
 const camX=x=>portrait?.708+(x-.68)*.96:x,camY=y=>portrait?.486+(y-.55)*.715:y;
 function splash(x,y,force=1){
  for(let i=0;i<force*27;i++){
   const a=Math.random()*tau,v=Math.random()*force;drops.push({x,y,dx:Math.cos(a)*(40+v*115)*s,dy:-(40+Math.random()*220*force)*s,age:0,sz:(.88+Math.random()*2.9)*s})
  }
  for(let i=0;i<3;i++)ripples.push({x,y,age:-.21*i,force})
 }
 const ellipse=(x,y,r1,r2,line,col,a=0,b=tau)=>{c.beginPath();c.ellipse(x,y,r1,r2,0,a,b);c.strokeStyle=col;c.lineWidth=line;c.stroke()};
 let prev='',before=0,throwFrom,angle=0,auto=2.3,lastSplash=0;
 const flares=Array.from({length:148},(_,i)=>({x:i%3?.897+.13*Math.random():Math.random(),y:.354+Math.random()*.58,k:2+8*Math.random(),p:Math.random()*20}));
 const soft=renderer?null:software(canvas,scene,camera);
 return function render(st,dt){
  if(w!==innerWidth||h!==innerHeight)resize();
  const {clock:t,age,mode,aim,tension,progress,direction,running,training}=st;
  const start=mode==='ready'||mode==='power',flight=mode==='flight',biting=mode==='bite',fight=mode==='fight',nibble=mode==='near',landing=mode==='land',success=mode==='won',won=success||landing,waiting=mode==='wait';
  const changed=prev!==mode;
  let cast=mode==='power'?smooth(st.power*.87):flight?(1-smooth(age/.34))*smooth(st.power*.87):0;
  const toss=flight?Math.sin(PI*clamp(age/.51)):0;
  let lift=biting?-.19:0,reach=toss,wobble=0,bend=.21;
  if(flight)bend+=toss*.36;
  if(nibble)wobble=.022*Math.sin(age*33)*smooth(age*4)*(training?1:.5);
  if(biting){bend=1.055+Math.sin(t*15)*.068;wobble=.02*Math.sin(t*20)}
  if(fight){lift=.24+.63*Math.exp(-(((age-.2)/.28)**2))+.14*tension/100;wobble=Math.sin(t*18)*(running?.021:.005);bend=.48+.009*tension+Math.sin(t*7)*.084}
  if(won){lift=.86;bend=.27}
  if(mode==='lost')lift=.24*(1-smooth(age/.6));
  const sway=st.preview||direction,desired=fight?(running?.7*sway:.11*sway):0;
  angle=mix(angle,desired,1-Math.exp(-dt*3.6));
  if(st.reeling&&fight)auto+=dt*8.7;
  const tip=project(animate({clock:t,aim:(fight?st.axis*.54:aim)*.83,cast,lift,bend,wobble,spin:auto,reach,drift:angle}));
  if(changed&&flight)throwFrom={x:clamp(tip.x/w,.34,.61),y:clamp(tip.y/h,.03,.51)};
  const pf=progress/100;
  let x=camX(st.spot.x),y=camY(st.spot.y);
  if(fight||won){x=mix(x,portrait?.698:.557,pf)+angle*(1-.43*pf)*.105+.015*Math.sin(t*3);y=mix(y,portrait?.589:.734,pf)+Math.sin(t*4)*.008}
  if(biting){x+=.011*Math.sin(age*8);y+=.009*Math.sin(age*7)}
  if(flight){let e=smooth((age-.11)/.73);x=mix(throwFrom.x,x,e);y=mix(throwFrom.y,y,e)-Math.sin(e*PI)*.206}
  x*=w;y*=h;
  if(start){zone.style.left=camX(st.goal.x)*100+'%';zone.style.top=camY(st.goal.y)*100+'%'}
  zone.hidden=!start;strike.hidden=!biting;
  if(biting){strike.style.left=x+'px';strike.style.top=(y-66*s)+'px'}
  if(changed){
   if(waiting)splash(x,y,.85);
   if(nibble)ripples.push({x,y,age:0,force:.61});
   if(biting)splash(x,y,1.35);
   if(fight)splash(x,y,1.14);
   if(landing)splash(x,y,1.54)
  }
  if(changed||st.surge!==before)lastSplash=t-.33;
  if((nibble||biting||fight||waiting)&&t-lastSplash>(nibble?.51:fight&&running?.22:biting?.33:1.32)){
   ripples.push({x,y,age:0,force:waiting?.34:nibble?.7:.95});lastSplash=t;
   if((fight&&running)||biting)splash(x,y,.48)
  }
  if(fight||biting)trails.push({x,y,age:0});
  const landTime=success?1:smooth(age/1.58);
  net.visible=fish.visible=won;
  if(won){
   const nx=mix(x/w,portrait?.56:.501,landTime),ny=mix(y/h,portrait?.383:.555,landTime);
   fish.position.copy(at(nx,ny,2));fish.rotation.set(.11*Math.sin(t*10),.31,.14+Math.sin(t*11)*.063);
   fish.scale.setScalar((portrait?.86:.797)*(.79+Math.sqrt(st.grams/1600)*.41)*(.52+.5*landTime));
   tail.rotation.y=.62*Math.sin(t*13);net.position.copy(fish.position);net.position.y-=4.15*fish.scale.x;net.position.z+=.72;net.rotation.x=.54;net.scale.setScalar(fish.scale.x*1.35);
  }
  if(renderer){
   const v=ndc(x/w,y/h);W.copy(v).multiplyScalar((-74-camera.position.y)/v.y).add(camera.position);
   water.pulse.value.set(W.x,W.z,biting||fight?.95:nibble?.6:.1);water.time.value=t;renderer.render(scene,camera)
  }else soft(t,mode);
  c.clearRect(0,0,w,h);
  if(!renderer){
   const shade=c.createLinearGradient(0,h*.35,0,h);
   shade.addColorStop(0,'rgba(0,34,32,0)');shade.addColorStop(1,'rgba(0,30,39,.15)');
   c.fillStyle=shade;c.fillRect(0,h*.32,w,h*.68)
  }
  for(let a of flares){
   const o=Math.cos(t*2.6+a.p)*.51-.27;if(o<=0||a.x<.5)continue;
   const u=w*a.x+s*6*Math.sin(t*1.61+a.p),v=h*a.y+Math.sin(t*2+a.p)*s*4;
   c.fillStyle='rgba(255,249,198,'+o*1.74+')';c.beginPath();c.ellipse(u,v,s*a.k,s*1.1,.085*Math.cos(a.p),0,tau);c.fill()
  }
  if(nibble||biting||fight){
   c.save();c.translate(x+17*s,y+10*s);c.rotate(.13*Math.sin(t*4));c.scale(direction<0?-1:1,1);
   const a=c.createRadialGradient(0,0,0,0,0,64*s);a.addColorStop(0,'rgba(10,43,23,.5)');a.addColorStop(1,'rgba(6,55,19,0)');
   c.fillStyle=a;c.scale(1,.32);c.beginPath();c.arc(0,0,70*s,0,tau);c.fill();c.restore()
  }
  if((waiting||nibble||biting||flight||fight||landing||start)&&cast<.85){
   let tx=start?tip.x+Math.sin(t*2)*7*s:landing?project(fish.position).x:x,ty=start?tip.y+91*s:landing?project(fish.position).y:y;
   if(ty>0&&tip.y>-h*.4){
    let sag=start?1:biting||fight?3:15;
    c.beginPath();c.moveTo(tip.x,tip.y);c.quadraticCurveTo(mix(tip.x,tx,.49),mix(tip.y,ty,.52)+sag*s,tx,ty);
    c.lineWidth=2.6*s+.2;c.strokeStyle='#07191975';c.stroke();c.lineWidth=Math.max(.9,1.45*s);c.strokeStyle='#fffeebed';c.stroke();
    if(start||flight){
     c.beginPath();c.fillStyle='#502f1c';c.arc(tx,ty,4.9*s,0,tau);c.fill();
     c.beginPath();c.fillStyle='#fac777';c.arc(tx-s*1.2,ty-s,2.75*s,0,tau);c.fill();
     if(start)ellipse(tx-3*s,ty+3*s,3.6*s,5.7*s,1.86*s,'#131e1e',-.65,PI*1.13)
    }
   }
  }
  if(start&&(mode==='power'||Math.abs(aim)>.012)){
   const p=st.previewPoint,px=camX(p.x)*w,py=camY(p.y)*h;
   c.setLineDash([3*s,11*s]);c.lineCap='round';c.strokeStyle='#fffcdace';c.lineWidth=3.3*s;c.beginPath();c.moveTo(Math.max(.42*w,tip.x),Math.max(tip.y,.22*h));c.quadraticCurveTo(px-s*38,.19*h,px,py);c.stroke();c.setLineDash([]);
   ellipse(px,py,23*s,6.8*s,3.3*s,'#fff');ellipse(px,py,7*s,1.5*s,5*s,'#ffe123')
  }
  if(biting)for(let j=0;j<2;j++)ellipse(x,y+3*s,74*s,54*s,5*s,'#ffdc19',j?5.23:3.6,j?5.87:4.18);
  for(const e of trails){e.age+=dt;const f=1-e.age/.54;if(f>0)ellipse(e.x,e.y,8*s,2.7*s,s,'rgba(219,251,234,'+(f*.25)+')')}
  for(const p of ripples){
   p.age+=dt;if(p.age<0)continue;const z=p.age/1.78,rad=(11+(1-(1-z)**2)*124)*p.force*s;
   if(z>=1)continue;ellipse(p.x,p.y+2*s,rad,rad*.211,2*s*(1-z),'rgba(0,44,43,'+(.45-.45*z)+')');
   for(let j=0;j<5;j++){let a=j*1.257+.13*Math.sin(j+z*3);ellipse(p.x,p.y,rad,rad*.21,(2.1-z)*s,'rgba(234,255,245,'+(.77-.77*z)+')',a,a+.35+.78*Math.abs(Math.sin(j*17)))}
  }
  for(const p of drops){
   p.age+=dt;let u=p.age,dy=p.dy*u+278*s*u*u;if(dy>1.5*s){p.age=2;continue}
   c.fillStyle='#ffffe9da';c.beginPath();c.ellipse(p.x+u*p.dx,p.y+dy,p.sz*.76,p.sz*1.33,p.dx*.004,0,tau);c.fill()
  }
  trails=trails.filter(e=>e.age<.54);drops=drops.filter(e=>e.age<1.45);ripples=ripples.filter(e=>e.age<1.78);
  prev=mode;before=st.surge
 }
}
