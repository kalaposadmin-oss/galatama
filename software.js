import * as T from './assets/three.module.min.js';
// Software rasterizer for browsers without WebGL2. Reuses the Three.js meshes.
export function software(canvas,scene,camera){
 const ctx=canvas.getContext('2d',{alpha:true}),maps=new WeakMap();
 const proj=new T.Matrix4(),mvp=new T.Matrix4(),normal=new T.Matrix3(),out=new T.Color();
 let budget=1380000,slow=0,buffer,depth,rgba,w,h,verts=new Float32Array(0),previous=-2,prevMode='';
 function tex(t){
  if(!t||t.image?.getContext==null)return null;
  if(!maps.has(t)){
   const {width,height}=t.image;
   const bits=t.image.getContext('2d').getImageData(0,0,width,height);
   maps.set(t,{w:width,h:height,rep:t.repeat.x,data:bits.data})
  }
  return maps.get(t)
 }
 function draw(o){
  if(!o.isMesh)return;
  const geom=o.geometry,mat=o.material;
  if(mat.opacity<.5||mat.depthWrite===false||!geom.index)return;
  const tm=tex(mat.map),tw=tm?.w||0,th=tm?.h||0,pix=tm?.data;
  mvp.multiplyMatrices(proj,o.matrixWorld);const e=mvp.elements;
  const vn=geom.attributes.position.count;
  const p=geom.attributes.position.array,ns=geom.attributes.normal.array,uv=geom.attributes.uv.array,idx=geom.index.array,col=geom.attributes.color?.array;
  if(verts.length<vn*7)verts=new Float32Array(vn*7);
  const b=verts,nm=normal.getNormalMatrix(o.matrixWorld).elements;
  const clr=out.copy(mat.color).convertLinearToSRGB();
  const rr=clr.r,gg=clr.g,bb=clr.b,us=tm?.rep||1,norm=mat.isMeshBasicMaterial;
  const high=mat.shininess>50?125:mat.shininess>25?38:14;
  let minx=w,miny=h,maxx=0,maxy=0;
  for(let i=0,k=0,j=0;i<vn;i++,k+=3,j+=7){
   const x=p[k],y=p[k+1],z=p[k+2];
   let inv=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);
   const sx=(.5+.5*(e[0]*x+e[4]*y+e[8]*z+e[12])*inv)*w,sy=(.5-.5*(e[1]*x+e[5]*y+e[9]*z+e[13])*inv)*h;
   b[j]=sx;b[j+1]=sy;b[j+2]=inv;
   if(sx<minx)minx=sx;if(sx>maxx)maxx=sx;if(sy<miny)miny=sy;if(sy>maxy)maxy=sy;
   const a=ns[k],d=ns[k+1],f=ns[k+2];let nx=nm[0]*a+nm[3]*d+nm[6]*f,ny=nm[1]*a+nm[4]*d+nm[7]*f,nz=nm[2]*a+nm[5]*d+nm[8]*f;
   const ln=1/Math.sqrt(nx*nx+ny*ny+nz*nz+.0000001);nx*=ln;ny*=ln;nz*=ln;
   let diffuse=nx*.553+ny*.824+nz*.137;
   let light=.657+.089*ny+.49*Math.max(0,diffuse)+.52*Math.max(0,.51*nx+.37*ny-.77*nz);
   let sheen=nx*.391+ny*.602+nz*.696;
   b[j+3]=norm?1:light*(col?Math.sqrt(col[k]):1);
   b[j+4]=norm?0:high*(sheen>.63?Math.pow(sheen,high>90?48:24):0)+28*Math.max(0,diffuse-.2)*Math.max(0,1-2*nz);
   b[j+5]=uv[2*i]*us*tw;b[j+6]=(1-uv[2*i+1])*us*th;
  }
  if(maxx<0||minx>=w||maxy<0||miny>=h)return;
  let single=mat.side===T.FrontSide;
  for(let f=0;f<idx.length;f+=3){
   const i=idx[f]*7,j=idx[f+1]*7,k=idx[f+2]*7;
   let x=b[i],y=b[i+1],x1=b[j],y1=b[j+1],x2=b[k],y2=b[k+1];
   let ax=x1-x,ay=y1-y,bx=x2-x,by=y2-y,det=ax*by-ay*bx;
   if((single&&det>=0)||Math.abs(det)<.022||b[i+2]<=0||b[j+2]<=0||b[k+2]<=0)continue;
   let l=Math.max(0,Math.ceil(Math.min(x,x1,x2))),r=Math.min(w-1,Math.floor(Math.max(x,x1,x2)));
   let top=Math.max(0,Math.ceil(Math.min(y,y1,y2))),bottom=Math.min(h-1,Math.floor(Math.max(y,y1,y2)));
   if(l>r||top>bottom)continue;
   const inv=1/det,ds=by*inv,dt=-ay*inv;
   const z0=b[i+2],z1=b[j+2]-z0,z2=b[k+2]-z0;
   for(let v=top;v<=bottom;v++){
    let s=((l-x)*by-(v-y)*bx)*inv,t=((v-y)*ax-(l-x)*ay)*inv;
    for(let u=l,id=v*w+u;u<=r;u++,id++,s+=ds,t+=dt){
     if(s<-.0001||t<-.0001||s+t>1.0001)continue;
     const z=z0+s*z1+t*z2;
     if(z<=depth[id])continue;
     const off=id<<2,rw=1-s-t;
     const lum=b[i+3]*rw+b[j+3]*s+b[k+3]*t;
     const spec=b[i+4]*rw+b[j+4]*s+b[k+4]*t;
     let cr=255,cg=255,cb=255;
     if(pix){
      const a=(b[i+5]*rw+b[j+5]*s+b[k+5]*t)|0,d=(b[i+6]*rw+b[j+6]*s+b[k+6]*t)|0;
      const pt=((d%th)*tw+(a%tw))<<2;cr=pix[pt];cg=pix[pt+1];cb=pix[pt+2]
     }
     rgba[off]=(cr*rr*lum+spec)*1.032;rgba[off+1]=cg*gg*lum+spec*.975;rgba[off+2]=cb*bb*lum+spec*.92;rgba[off+3]=255;depth[id]=z
    }
   }
  }
 }
 return (t,mode)=>{
  let factor=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(budget/(innerWidth*innerHeight)));
  const ww=Math.round(innerWidth*factor),hh=Math.round(innerHeight*factor);
  if(w!==ww||h!==hh){w=canvas.width=ww;h=canvas.height=hh;buffer=ctx.createImageData(w,h);depth=new Float32Array(w*h);rgba=buffer.data;previous=-10}
  const period=mode==='ready'||mode==='wait'?.064:.026;
  if(t-previous<period&&mode===prevMode)return;
  previous=t;prevMode=mode;const started=performance.now();
  rgba.fill(0);depth.fill(0);
  scene.updateMatrixWorld(true);proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  scene.traverseVisible(draw);ctx.putImageData(buffer,0,0);
  const elapsed=performance.now()-started;
  slow=elapsed>62?slow+1:Math.max(0,slow-1);
  if(slow>=6&&budget>550000){budget=Math.max(500000,Math.round(budget*.63));slow=0}
 }
}
