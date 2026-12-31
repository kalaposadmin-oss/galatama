import * as T from './assets/three.module.min.js';
export const vec=(...n)=>new T.Vector3(...n),PI=Math.PI,tau=PI*2;
const up=vec(0,1,0);
export function group(parent,x=0,y=0,z=0){const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function painted(w,h,paint,repeat=1){
 const el=document.createElement('canvas');el.width=w;el.height=h;let c=el.getContext('2d');paint(c,w,h);
 const t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);return t
}
function grit(c,w,h,a=18){
 const p=c.getImageData(0,0,w,h),b=p.data;
 for(let i=0;i<b.length;i+=4){const n=(Math.random()-.5)*a;for(let j=0;j<3;j++)b[i+j]+=n}
 c.putImageData(p,0,0)
}
export function mat(col,s=8,extra={}){return new T.MeshPhongMaterial({color:col,specular:s>50?0x9f9f99:0x131414,shininess:s,...extra})}
export function mesh(p,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);p.add(o);o.position.set(x,y,z);return o}
const small=new T.SphereGeometry(1,12,8),sphere=new T.SphereGeometry(1,26,18),cube=new T.BoxGeometry(1,1,1);
function oval(g,m,x,y,z,a,b,d){const o=mesh(g,Math.min(a,b,d)<1.74?small:sphere,m,x,y,z);o.scale.set(a,b,d);return o}
function box(g,m,x,y,z,a,b,d){const o=mesh(g,cube,m,x,y,z);o.scale.set(a,b,d);return o}
export function bar(g,m,a,b,r,r2=r,n=12){const u=vec(...a),v=vec(...b),d=v.clone().sub(u),o=mesh(g,new T.CylinderGeometry(r2,r,d.length(),n),m);o.position.lerpVectors(u,v,.5);o.quaternion.setFromUnitVectors(up,d.normalize());return o}
export function cord(g,m,pts,r,n=24,closed=false){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(t=>vec(...t)),closed),n,r,7,closed),m)}
function grid(g,m,nx,ny,fn,closed=true){
 const pos=[],uv=[],idx=[],colors=[];
 for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
   const s=j/nx,t=i/ny,[x,y,z,shade=1]=fn(s,t,j,i);
   pos.push(x,y,z);uv.push(s,t);colors.push(shade,shade,shade);
   if(j===nx||i===ny)continue;
   let a=i*(nx+1)+j,b=a+1,c=a+nx+1,d=c+1;idx.push(a,b,c,b,d,c)
 }
 const gm=new T.BufferGeometry();
 for(let [key,data,count] of [['position',pos,3],['uv',uv,2],['color',colors,3]])gm.setAttribute(key,new T.Float32BufferAttribute(data,count));
 gm.setIndex(idx);gm.computeVertexNormals();
 if(closed){const nn=gm.attributes.normal;for(let i=0;i<=ny;i++){
 const a=i*(nx+1),b=a+nx,u=vec().fromBufferAttribute(nn,a).add(vec().fromBufferAttribute(nn,b)).normalize();
 for(const k of [a,b])nn.setXYZ(k,u.x,u.y,u.z)}}
 const material=m.clone();material.vertexColors=true;material.side=T.DoubleSide;return mesh(g,gm,material)
}
function loft(g,m,sections,n=48,custom=null){
 return grid(g,m,n,sections.length-1,(s,t,j,i)=>{
  const [y,a,b,z=0,x=0,light=1]=sections[i],ang=(s-.5)*tau;
  let p=[x+a*Math.sin(ang),y,z+b*Math.cos(ang),light];return custom?custom(p,ang,t,i):p
 })
}
function fabric(base){
 return painted(256,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);grit(c,w,h,10);
 c.fillStyle='#fff1';for(let y=0;y<h;y+=3)for(let x=y%2;x<w;x+=3)c.fillRect(x,y,1,1)},3)
}
const thread=mat(0xffbf1d,15),seam=mat(0x435163),skin=mat(0xd4804c,18),shade=mat(0x9f4526,10),hair=mat(0x171318,16),cap=mat(0xffffff,9,{map:fabric('#252c3d')}),boot=mat(0x121821),jeans=mat(0xffffff,9,{map:fabric('#343d4b')}),shine=mat(0xcaccc7,82),carbon=mat(0x0a111b,48),brass=mat(0xf1a329,86),band=mat(0x14343b),black=mat(0x090f11);
function jersey(){
 return painted(1536,768,(c,w,h)=>{
 let d=c.createLinearGradient(0,0,0,h);d.addColorStop(0,'#166967');d.addColorStop(.38,'#085051');d.addColorStop(1,'#0c2631');c.fillStyle=d;c.fillRect(0,0,w,h);
 for(let i=0;i<2;i++){
  c.save();if(i){c.translate(w,0);c.scale(-1,1)}
  c.fillStyle='#0e2532';c.fill(new Path2D('M360 0L495 58L550 215Q541 352 797 762L313 801Z'));
  c.fillStyle='#42717a';for(let y=240;y<768;y+=13)for(let x=387;x<710;x+=13){
   let r=Math.min(4.7,Math.max(0,(460-x+y*.35)*.04));if(r){c.beginPath();c.arc(x+(y%2)*5,y,r,0,tau);c.fill()}
  }
  c.strokeStyle='#ffc11d';c.lineWidth=9;c.stroke(new Path2D('M670 -5Q597 68 557 95L535 231L538 415L623 654L652 799'));
  c.lineWidth=4;c.stroke(new Path2D('M517 191L520 417L586 638'));c.fillStyle='#eab730';c.fill(new Path2D('M572 275L609 300L580 446Z'));c.restore()
 }
 c.save();c.translate(765,202);c.scale(1.28,1.26);c.strokeStyle='#ffcb29';c.lineWidth=7;c.lineCap='round';c.lineJoin='round';
 c.stroke(new Path2D('M-86 27 Q-21 -82 83 -5 L60 1 L81 11 Q10 35 -33 14 L-62 28 L-49 8 L-68 -15 L-42 -8 M16 -34 Q-3 -15 19 6 M-38 -27 L-33 -48 Q-10 -52 14 -40 M-4 22 L10 37 L24 22'));
 c.fillStyle='#ffe276';c.beginPath();c.arc(42,-10,5.5,0,tau);c.fill();c.restore();
 c.fillStyle='#fff3c2';c.textAlign='center';c.font='38px Logo, sans-serif';c.fillText('GALATAMA',766,279);
 for(let i=0;i<62;i++){c.fillStyle='#030f1b0d';c.fillRect(0,i*13,w,3)}grit(c,w,h,17)
 })
}
function makeHead(g){
 const head=group(g,0,77,-27.3);
 loft(head,skin,[[-12,2.8,4,-2.5,0,.55],[-11,4.7,6,-3.3,0,.59],[-8,6.8,8.4,-2,0,.84],[-4,8.1,9,-1,0,.92],[0,8.6,9.5,0,0,.86],[4,8.3,9,0,0,.53],[8,6.5,7],[10,1,2]]);
 oval(head,skin,0,-3,-9.8,1.85,2.2,2.1);oval(head,hair,0,1,1.7,9,10.3,9.75);
 const tint=mat(0x211a1b);
 for(let i=0;i<66;i++){
  let a=(i/65-.5)*3.91,h=1.12*Math.sin(i*18.2)+.5*Math.cos(i*2.53),r=1+Math.cos(i*62)*.16;
  let x=8.25*Math.sin(a),z=1.2+Math.cos(a)*9.9;
  const o=oval(head,i%4?hair:tint,x,-.8+h*.15,z,r,5.7+h,r);o.rotation.z=-.1+.08*h;o.rotation.x=.06*Math.sin(11*i)-.23*Math.cos(a);
 }
 for(let k of [-1,1]){
  oval(head,shade,k*8.3,-2,-1,1.75,3,1.64);oval(head,skin,k*8.74,-1.98,-1.32,1.38,2.96,1.59).rotation.x=-.21;
  oval(head,shade,k*9.85,-1.93,-1.34,.39,1.57,.9);oval(head,skin,k*9.98,-2.6,-1.24,.38,1.1,.52);
  oval(head,black,k*6,-.5,-8.05,1.95,1.85,1.26);bar(head,black,[k*8.74,-.06,-.65],[k*8.4,-.35,-8.95],.35,.45)
 }
 const hat=group(head,0,1.16,.2);hat.rotation.x=.025;
 const profile=[[0,10.51,12.17,.3,0,.54],[.35,10.58,12.22,.3],[1,10.52,12.08,.25],[3,10.4,11.95,.1],[5.9,9.72,11.15,-.12],[8.4,8.25,9.69,-.28],[10.4,5.62,6.75,-.24],[11.25,3.61,4.22,0],[11.7,.36,.5,0]];
 loft(hat,cap,profile,72,([x,y,z,l],a)=>[x,y,z,l*(.93+.07*Math.sin(a*3)**2)]);
 for(let i=0;i<6;i++){let a=i*PI/3;cord(hat,seam,profile.map(([y,x,z,o=0])=>[Math.sin(a)*x,y,o+Math.cos(a)*z]),.077)}
 oval(hat,cap,0,11.7,0,.92,.5,.92);oval(hat,black,0,.94,12.18,5.15,2.73,.45);box(hat,cap,0,.3,12.59,10.1,1.42,.54);
 box(hat,brass,2.88,.32,12.95,1.38,1.77,.26);box(hat,black,2.88,.32,13.12,.91,1.26,.2);
 for(let k of [-1,1]){oval(hat,black,k*8.46,5.35,5.8,.4,.43,.47);oval(hat,black,k*8.5,5.36,-5.83,.37,.45,.39)}
 function visor(s,t){const x=(s-.5)*2,d=Math.sqrt(Math.max(0,1-x*x));return [x*(10.7-t*.8),.2-2.54*x*x-1.65*t,-4.2-13.8*t*d-2.45*t]}
 grid(hat,cap,48,6,visor,false);cord(hat,cap,Array.from({length:41},(_,i)=>visor(i/40,1)),.28,54);cord(hat,thread,Array.from({length:41},(_,i)=>visor(i/40,.962)),.085,54);return head
}
function body(g){
 const torso=group(g,0,.2,-.15);torso.rotation.y=.12;const m=mat(0xffffff,8,{map:jersey()});
 const bodySections=[];
 for(let i=0;i<=40;i++){
  const f=i/40,y=9+f*54;
  const a=17.2-1.45*Math.sin(PI*f*1.5)+4.15*Math.pow(f,1.4)-13.6*Math.pow(f,13),b=12.9+1.1*Math.cos(f*6)-6.05*f**8;
  bodySections.push([y,a,b,1-22*f+.7*Math.sin(f*4),0,(.67+.34*Math.min(1,4*f))*(1-.36*f**13)])
 }
 loft(torso,m,bodySections,84,([x,y,z,l],a,t,i)=>{
  const fold=Math.sin(i*.87+Math.sin(a*3)*1.9+a*2)*.66+Math.sin(i*2.95-2*a)*.24,falloff=(1-t)**1.1;
  return [x+Math.sin(a)*fold*falloff,y+(.55*Math.sin(5*a)+Math.cos(2*a))*falloff,z+fold*Math.cos(a)*falloff,(.96+fold*.27*falloff)*l]
 });
 bar(torso,skin,[0,59,-19.4],[0,77,-25],7.3,6.57,32);
 const collar=group(torso,0,62.8,-21);collar.rotation.x=-.26;
 loft(collar,band,[[-2,9.3,9.3],[0,9.55,9.5],[3.1,8.42,8.5],[3.6,8.21,8.25]]);loft(collar,thread,[[.45,9.5,9.5],[.73,9.37,9.38]]);
 oval(g,jeans,0,8,.2,17.8,11.2,14.6);
 for(let k of [-1,1]){
  const thigh=group(g,k*9.35,7.5,.2);thigh.rotation.x=-1.30;thigh.rotation.z=-k*.11;
  loft(thigh,jeans,[[-9,3,3,0,0,.57],[-6,8.4,9],[-2,10.36,10],[2,10.7,10.37],[7,10.68,10.52],[11,10,9.4],[13,10.35,10],[22,9.7,10],[29,9.26,9.3],[32,9.41,9.4],[36,8.6,9.25],[39,8.42,8.86],[42,7.56,8.2],[46,6.7,6],[49,3.38,3.5],[49.8,.1,.1]]);
  cord(thigh,seam,[[k*10.65,3,-1],[k*10.3,12,-1],[k*9.88,21,-1.45],[k*9,33,-2],[k*7,43,-3]],.19);
  const shin=group(g,k*14,18.5,-39.9);shin.rotation.x=.28;
  loft(shin,jeans,[[-44,6,5],[-39,6.9,6],[-35,6,5.5],[-20,7.3,7.7],[-11,8,9.4],[-4,7.9,8.2],[1,7.4,7],[4,4,4]]);
  oval(shin,boot,0,-45,-4.1,6.3,5.1,13)
 }
 return {head:makeHead(torso),torso}
}

function arm(g,k){
 const top=group(g),low=group(g),cloth=mat(0xffffff,9,{map:fabric('#0b4b50')});
 loft(top,cloth,[[-6,.1,.1],[-5,4.7,4.2],[-2.6,7,6.6],[0,8.58,8.24],[3,9.21,8.72],[6,9.25,8.75],[10,8.85,8.41],[12,9.05,8.67],[18,7.81,7.8],[20,8.12,7.9],[22,7.82,7.62],[22.8,7.66,7.45],[23,6.3,6.2],[23.05,.1,.1,0,0,.22]]);
 loft(top,thread,[[20.68,8.12,7.95],[21.18,8.03,7.94]]);
 loft(top,band,[[21.18,8.03,7.94],[22.6,7.78,7.56]]);
 cord(top,thread,[[k*1.3,-5.4,3.2],[k*3.8,-3,5.4],[k*4.4,2,7.5],[k*4.4,11,7.56],[k*3.6,20.9,7.09]],.32);
 loft(top,skin,[[17,6,6,0,0,.42],[22,6.4,6.3,0,0,.6],[26,5.9,5.88],[31,5.1,5.1],[34,4.1,4],[36,.33,.33]]);
 oval(top,skin,0,31,0,5.1,5.4,5.1);
 loft(low,skin,[[-3,3,3],[0,5.12,5.05],[3,5.41,5.59],[7,5.53,5.8],[15,4.36,4.75],[24,3.12,3.47],[28,3.15,3.53],[30,3.29,3.51]]);
 if(k>0){
  bar(low,black,[0,23,0],[0,26.5,0],3.78,3.85,24);bar(low,shine,[3.59,24.8,1],[4.37,24.8,1.2],2.1,2.1,24);bar(low,black,[4.41,24.8,1.2],[4.63,24.8,1.26],1.76,1.76,24)
 }
 return (w,lean)=>{
  const start=vec(k*18.1,54.5+lean,-17-lean*.6),axis=w.clone().sub(start),len=axis.length();axis.normalize();
  const pole=vec(k*.85,-1,.84),side=pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  const mid=start.clone().addScaledVector(axis,len*.52).addScaledVector(side,Math.sqrt(Math.max(0,31.5**2-len*len*.257)));
  function point(a,b,obj,lum){const v=b.clone().sub(a);obj.position.copy(a);obj.scale.y=v.length()/lum;obj.quaternion.setFromUnitVectors(up,v.normalize())}
  point(start,mid,top,31);point(mid,w,low,30)
 }
}
function glove(g,k){
 const hand=group(g);oval(hand,skin,k*1.8,.3,.9,2.6,3.68,5.13);
 for(let j=0;j<4;j++){let z=(j-1.5)*1.97,a=k===1?3-j:j;oval(hand,skin,k*.64,-1.58,z,2.46-a*.08,1.29,1.11);oval(hand,skin,-k*1.43,-.49,z,1.12,1.86,1)}
 oval(hand,skin,k*.43,2.16,-1.43,1.83,1.78,4.28).rotation.y=.4*k;
 oval(hand,mat(0xf4b484),-k*.39,3.22,-3.64,1.03,.48,1.25);return hand
}
export function angler(parent){
 const g=group(parent,-63,-1,3);g.rotation.y=-.834;
 g.updateMatrixWorld(true);
 const eye=vec(0,80,-48).applyMatrix4(g.matrixWorld);
 const target=vec(0,26,-350).applyMatrix4(g.matrixWorld);
 const {head,torso}=body(g),left=arm(g,-1),right=arm(g,1);
 const rod=group(g),reel=group(rod,0,-7.4,7);
 bar(rod,carbon,[0,0,27],[0,0,-13],1.55,1.11,24);
 for(const z of [26.7,18,13,6,-5,-9,-12.8])bar(rod,z===6||z===-9?brass:shine,[0,0,z],[0,0,z-.49],z>5?1.57:1.32,z>5?1.57:1.32,22);
 bar(rod,black,[0,0,25.9],[0,0,14.4],1.68,1.61,24);bar(rod,carbon,[0,-.6,7],[0,-8,8],1.15,1.4);
 bar(reel,carbon,[0,0,-5],[0,0,6],4.15,3.15,28);oval(reel,carbon,0,0,5,3.3,3,2.5);
 for(let i=0;i<9;i++)bar(reel,i==0||i==8?shine:brass,[0,0,-2-i*.44],[0,0,-2.41-i*.44],i==0||i==8?4.5:3.77,i==0||i==8?4.5:3.77,24);
 cord(reel,shine,[[-3.8,0,-1],[-4.2,-3,-7],[0,-4,-8],[3.5,-2,-7],[4,0,-1]],.22);
 const lever=group(reel,2,0,3);bar(lever,shine,[0,0,0],[5,2,1],.54);bar(lever,black,[5,2,1],[7,5,1.1],.69);
 const handle=group(lever,9.1,5,1.1);bar(handle,black,[-2.4,0,0],[2.3,0,0],1.05);
 const lh=glove(rod,-1),rh=glove(handle,1);rh.rotation.y=-PI/2;
 const segs=34,shafts=[],rings=[],dark=mat(0x171929,58);
 for(let i=0;i<segs;i++){
  let t=i/segs;const r=.92-.722*t;
  shafts.push(mesh(rod,new T.CylinderGeometry(r-.017,r,1,12),i%10===1?mat(0x4b4850,60):dark));
  if([2,9,16,22,27,31,33].includes(i)){
   const j=group(rod),rad=1.37-.71*t;bar(j,brass,[0,0,-.63],[0,0,.62],r+.09,r+.1);
   bar(j,shine,[0,0,0],[0,-rad-.7,.7],.155);mesh(j,new T.TorusGeometry(rad,.17,7,16),carbon,0,-rad-r-.59,.7);rings.push([i,j,rad+r+.59])
  }
 }
 const guides=new T.Line(new T.BufferGeometry().setFromPoints(rings.map(()=>vec())),new T.LineBasicMaterial({color:'#fff7d9',transparent:true,opacity:.86}));rod.add(guides);
 const end=group(rod),local=vec(),dir=vec(),hp=vec(),lp=vec();
 const animate=function({clock,aim,cast,lift,bend,wobble,spin,reach,drift}){
   const idle=Math.sin(clock*1.8),lean=lift*2+idle*.27;
   torso.rotation.x=lift*.061+cast*.05-reach*.054-idle*.006;
   head.rotation.y=.09-.24*drift+idle*.017;head.rotation.x=-.112+Math.sin(clock*1.2)*.014+lift*.04;
   rod.position.set(-4.9+aim*6+drift*4.5,46.2+lift*7+cast*16-reach*3+idle*.38,-57+cast*12+lift*4-reach*2.1);
   rod.rotation.order='YXZ';rod.rotation.set(.127+cast*1.06+lift*.31-reach*.14+idle*.009+wobble,.318-aim*.26-drift*.37,.05);
   lever.rotation.x=spin;handle.rotation.x=-spin;
   const P=i=>{let t=i/segs;return vec(.9*t*t*drift,-bend*(2*t*t+21*t*t*t)+Math.sin(17*t+clock*14)*t*t*wobble*5,-13-113*t+4*bend*t**4)};
   let p=P(0);
   for(let i=0;i<segs;i++){
    const q=P(i+1),s=shafts[i];dir.subVectors(q,p);
    s.scale.y=dir.length()+.09;s.position.lerpVectors(p,q,.5);s.quaternion.setFromUnitVectors(up,dir.normalize());p=q
   }
   for(let k=0;k<rings.length;k++){
    const [i,j,r]=rings[k];let p=P(i+1),q=P(i);j.position.copy(p);j.rotation.x=Math.atan2(p.y-q.y,q.z-p.z);
    local.set(0,-r,.7).applyQuaternion(j.quaternion).add(p);guides.geometry.attributes.position.setXYZ(k,local.x,local.y,local.z)
   }
   guides.frustumCulled=false;guides.geometry.attributes.position.needsUpdate=true;end.position.copy(local);g.updateMatrixWorld(true);
   lp.set(-3.1,.2,4.1);g.worldToLocal(lh.localToWorld(lp));hp.set(2.32,-.29,2);g.worldToLocal(rh.localToWorld(hp));left(lp,lean);right(hp,lean);
   return end.getWorldPosition(vec())
 };
 animate.view={eye,target};
 return animate
}
export function jetty(scene){
 const oak=painted(256,768,(c,w,h)=>{
 c.fillStyle='#895431';c.fillRect(0,0,w,h);
 for(let j=0;j<440;j++){
  c.strokeStyle=j%3?'rgba(38,16,5,'+Math.random()*.21+')':'rgba(255,219,152,'+Math.random()*.28+')';
  let u=Math.random()*w,v=Math.random()*h;c.lineWidth=Math.random()*4.8;c.beginPath();c.moveTo(u,v-280);c.bezierCurveTo(u+5,v+20,u-6,v+50,u,v+460);c.stroke()
 }grit(c,w,h,16)
 });
 let wood=mat(0xffffff,7,{map:oak}),umber=mat(0x644025,9,{map:oak}),algae=mat(0x176c5a,26);
 const dock=group(scene,-64,-41,14);dock.rotation.y=-.91;
 for(let i=0;i<18;i++)box(dock,i%4===3?mat(0xd8cdaf,7,{map:oak}):wood,-133,0,-67+15.2*i,418,4,14.9).rotation.y=.002*Math.sin(i);
 for(let i=0;i<4;i++){const x=-68-i*79;box(dock,wood,x,69,-21,4.2,221,4.2);box(dock,umber,x,162,13,5,6,151);bar(dock,wood,[x,129,-21],[x,164,6],2.65,2.65,5)}
 box(dock,umber,-211,159,-37,343,7,8);box(dock,wood,-211,162,-44,345,5,6);
 for(let j=0;j<10;j++)box(dock,j%2?wood:umber,-210,164+j*.55,-49+11*j,340,3,10.9);
 const bench=group(dock,7,23,-2.3);
 box(bench,algae,0,13,0,41,5.4,38);box(bench,mat(0x13806b),0,14.75,0,41.5,1.47,38.5);oval(bench,mat(0x103b35),-2,15.6,2,17.5,1.41,14.8);
 for(const i of [-1,1])for(const j of [-1,1])bar(bench,algae,[i*19,-22,j*18],[i*14,13,j*13],4.5,3.9,8);
 bar(dock,mat(0x155095,32),[-61,3,-49],[-61,25,-49],10,12.5,32);
 mesh(dock,new T.TorusGeometry(12.36,.87,10,32),mat(0x5996bf),-61,25,-49).rotation.x=PI/2;
 oval(dock,mat(0x082743),-61,25.14,-49,11.91,.1,11.91);
 cord(dock,shine,[[-73,22,-49],[-71,34,-48],[-60,39,-48],[-49,34,-48],[-48,22,-49]],.39);
 const yellow=painted(384,446,(c,w,h)=>{
 const a=c.createLinearGradient(0,0,w,h);a.addColorStop(0,'#ffdf45');a.addColorStop(1,'#f6a605');c.fillStyle=a;c.fillRect(0,0,w,h);
 c.strokeStyle='#5f3909';c.lineWidth=7;c.strokeRect(4,4,w-8,h-8);
 c.fillStyle='#231b09';c.font='bold 305px sans-serif';c.textAlign='center';c.fillText('07',192,336,332);
 for(let x of [26,w-26])for(let y of [26,h-26]){c.fillStyle='#413827';c.beginPath();c.arc(x,y,12,0,tau);c.fill();c.fillStyle='#d9d5b8';c.beginPath();c.arc(x-2,y-3,8,0,tau);c.fill()}grit(c,w,h,9)
 });
 return {wood,yellow}
}

export function tilapia(scene){
 const fish=group(scene);
 const scales=painted(768,384,(c,w,h)=>{
  let d=c.createLinearGradient(0,0,0,h);d.addColorStop(0,'#283d37');d.addColorStop(.23,'#626f56');d.addColorStop(.56,'#8e9c87');d.addColorStop(.84,'#d7d8ad');d.addColorStop(1,'#ebe1c8');c.fillStyle=d;c.fillRect(0,0,w,h);
  for(let i=0;i<9;i++){c.fillStyle='#13221d3b';c.beginPath();c.moveTo(43+i*66,-2);c.lineTo(103+i*66,0);c.lineTo(71+i*66,267);c.fill()}
  for(let y=0;y<h+23;y+=18)for(let x=0;x<580;x+=23){
   let u=x+(y%36?12:0);c.lineWidth=3;c.strokeStyle='#03140f55';c.beginPath();c.arc(u,y,14,PI*.5,PI*1.5);c.stroke();c.lineWidth=2;c.strokeStyle='#fffbe85e';c.beginPath();c.arc(u+3,y+1,14,PI*.64,PI*1.57);c.stroke()
  }grit(c,w,h,33)
 });
 const bodyMat=mat(0xfff9ef,42,{map:scales});
 for(const j of [-1,1]){
  grid(fish,bodyMat,48,24,(u,v)=>{
   const f=Math.sin(PI*u)**.55*(.68+.43*u)-.16*Math.exp(-(((u-.08)/.105)**2))+.088*(1-u);
   const angle=(v-.5)*PI;
   return [(u-.5)*34,Math.sin(angle)*8.98*f+1.05*Math.sin(u*PI),j*(Math.cos(angle)*4.3*f+.04)]
  },false);
  oval(fish,mat(0xc3984e,30),12,2.14,j*2.77,1.43,1.48,.53);oval(fish,black,12.08,2.11,j*3.14,.99,1,.41);
  oval(fish,shine,12.39,2.46,j*3.51,.25,.28,.15);
  cord(fish,mat(0x4b5445),[[9,6.21,j*1.92],[6.6,3.25,j*3.64],[6.65,-1.63,j*3.6],[9,-4.4,j*2.34]],.16)
 }
 let finM=mat(0x7e624b,19,{transparent:true,opacity:.95});
 const fin=(p,fn)=>{grid(p,finM,32,4,(s,t)=>[...fn(s,t),.65+.35*Math.cos(s*31*PI)],false)};
 const tail=group(fish,-15,0,0);
 fin(tail,(u,v)=>[-10*v-.72*Math.sin(PI*u),(.5-u)*(4+10*v),.36*v*Math.sin(8*u)]);
 fin(fish,(u,v)=>[-14+21*u,2.26+Math.sin(u*PI*.8)*6.31+v*(1.3+3.45*Math.sin(u*PI)+.45*Math.sin(u*PI*25)),0]);
 fin(fish,(u,v)=>[-12+12*u,-1.1-u*5-v*4.76*Math.sin(u*PI),0]);
 fin(fish,(u,v)=>[6-v*(6+2.5*Math.sin(PI*u)),-1+u*2.55-v*(2+3*u),4.05+v*1.35]);
 oval(fish,mat(0x8a6047),16.4,-.65,0,1.12,.68,1.69);
 return {fish,tail}
}
export function netting(scene){
 const net=group(scene),rim=mat(0xc2c5bc,78),basket=mat(0x142c26,15);
 bar(net,basket,[-73,-16,-4],[-19,0,0],1.52,1.22);bar(net,rim,[-27,-2.3,-.6],[-18,0,0],1.66,1.33);
 const makeRing=(d,y,r,m)=>cord(net,m,Array.from({length:24},(_,j)=>[d*19*Math.cos(tau*j/24),y,d*13*Math.sin(tau*j/24)]),r,48,true);
 makeRing(1,0,.79,rim);
 for(let i=0;i<6;i++)makeRing(1-.022*i*i,-i*2.4,.135,basket);
 for(let j=0;j<22;j++){
  let a=j*tau/22;cord(net,basket,[[19*Math.cos(a),0,13*Math.sin(a)],[16*Math.cos(a+.24),-7,11*Math.sin(a+.24)],[7*Math.cos(a+.4),-12.5,5*Math.sin(a+.4)],[0,-13.5,0]],.132,10)
 }
 return net
}
