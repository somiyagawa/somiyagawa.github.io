/* Masri — software renderer. Camera-space clipping, reciprocal depth and
   world-space shading with a static sunlight atlas. No WebGL dependency. */
'use strict';
const WorldCPU=(()=>{
 const {min,max,sqrt,floor,ceil,abs,sin,cos}=Math;
 const shadowSize=1536, unit=shadowSize/60, sx=.73/.72, sz=.44/.72;
 const norm=Math.hypot(.73,.72,.44), lx=-.73/norm, ly=.72/norm, lz=-.44/norm;
 // Store normalized luminance and filtered mip levels for oblique surfaces.
 function texture(source,mat,normal){
  const n=source?.width||256, map=new Float32Array(n*n);
  if(source){
   const d=source.data,m=source.mean,avg=max(1,m[0]+2*m[1]+m[2]);
   const contrast=[.45,.84,.92,.94,.82][mat],bump=normal?.width===n?normal.data:null;
   for(let i=0,j=0;i<map.length;i++,j+=4){
    const albedo=min(1.68,max(.35,(d[j]+2*d[j+1]+d[j+2])/avg));
    // The light is fixed in world space. Bake its relief into the software mip chain.
    const relief=bump?(.28*lx*(bump[j]-128)+.28*(mat===2?lz:ly)*(bump[j+1]-128))/127:0;
    map[i]=(1+contrast*(albedo-1))*(1+relief);
   }
  }else{
   let state=101+mat;
   const rnd=()=>((state=Math.imul(1664525,state)+1013904223|0)>>>0)/4294967296;
   const patches=Float32Array.from({length:256},rnd);
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const low=patches[(j>>4)*16+(i>>4)], grain=rnd()-.5;
    let k=1+.11*grain+.05*(low-.5);
    if(mat===1||mat===2){
     const h=mat===2?64:32,row=floor(j/h),u=(i+((row&1)*32))&255;
     k+=.15*(patches[row*4+(u>>6)]-.5);
     if(j%h<2||u%64<2)k*=.63;
     else if(j%h===2||u%64===2)k*=1.12;
    }else if(mat===4)k+=.16*(patches[i]-.5)+.04*sin(i*.5+j*.013);
    else if(mat===3)k+=.14*grain;
    map[j*n+i]=k;
   }
  }
  const levels=[],scale=n/(source?.scale||[2.4,2.6,2.8,3.5,1.6][mat]);
  let d=map,w=n,k=scale;
  while(w>=4){
   levels.push({d,w,mask:w-1,k});
   const next=new Float32Array((w>>1)**2);
   for(let y=0,i=0;y<w;y+=2)for(let x=0;x<w;x+=2){
    const a=y*w+x;next[i++]=(d[a]+d[a+1]+d[a+w]+d[a+w+1])*.25;
   }
   d=next;w>>=1;k*=.5;
  }
  const lookup=[];
  for(let i=0;i<256;i++)lookup.push(levels[min(levels.length-1,max(0,floor(Math.log2(max(1,i*.0625)))) )]);
  return {scale,lookup};
 }
 // Interpolate inverse camera depth, or height in the orthographic light pass.
 function triangle(w,h,zbuf,ids,id,ax,ay,az,bx,by,bz,cx,cy,cz){
  let t;
  if(ay>by){t=ax;ax=bx;bx=t;t=ay;ay=by;by=t;t=az;az=bz;bz=t}
  if(by>cy){t=cx;cx=bx;bx=t;t=cy;cy=by;by=t;t=cz;cz=bz;bz=t}
  if(ay>by){t=ax;ax=bx;bx=t;t=ay;ay=by;by=t;t=az;az=bz;bz=t}
  const first=max(0,ceil(ay-.5)),end=min(h,ceil(cy-.5));
  if(end<=first)return;
  const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
  if(abs(det)<1e-7)return;
  const dzdx=((bz-az)*vy-(cz-az)*uy)/det, dzdy=((cz-az)*ux-(bz-az)*vx)/det;
  const long=vx/vy,top=uy?ux/uy:0, bottom=cy!==by?(cx-bx)/(cy-by):0;
  for(let y=first;y<end;y++){
   const dy=y+.5-ay,l=ax+long*dy,r=dy<uy?ax+top*dy:bx+bottom*(dy-uy);
   const left=max(0,ceil(min(l,r)-.5)),right=min(w,ceil(max(l,r)-.5));
   let z=az+(left+.5-ax)*dzdx+dy*dzdy;
   for(let i=y*w+left,stop=y*w+right;i<stop;i++,z+=dzdx){
    if(z>zbuf[i]){zbuf[i]=z;if(ids)ids[i]=id}
   }
  }
 }
 function create(canvas,faces,actorStart=faces.length,tiles=[],actors=[]){
  const ctx=canvas.getContext('2d'),count=canvas.width*canvas.height;
  const full=ctx.createImageData(canvas.width,canvas.height),staticColor=new Uint8ClampedArray(count*4);
  let w=canvas.width,h=canvas.height,focus=.66*w,cx=w*.5,cy=h*.46,image=full,rgba=full.data;
  let small=null,buffer=null,aux=null,reduced=false,slow=false;
  const zbuf=new Float32Array(count),staticDepth=new Float32Array(count),ids=new Uint32Array(count),floorSun=new Uint8Array(count);
  const shadow=new Float32Array(shadowSize*shadowSize);
  const material=new Uint8Array(faces.length),rgb=new Uint32Array(faces.length);
  const nx=new Float32Array(faces.length),ny=new Float32Array(faces.length),nz=new Float32Array(faces.length),axis=new Uint8Array(faces.length),lit=new Float32Array(faces.length);
  const textures=[],sources=[],bumps=[],fog=new Float32Array(2048);
  for(let i=0;i<fog.length;i++)fog[i]=Math.exp(-(i/16)*(.007+.00032*(i/16)));
  let tileVersion,dirty=true,px,py,pz,s,c,sp,cp,lastPitch,lastYaw;
  for(let i=0;i<faces.length;i++){
   const face=faces[i];material[i]=face.mat||0;rgb[i]=parseInt(face.color.slice(1),16);
   if(i>=actorStart)continue;
   const vs=face.vs,a=vs[0];
   for(let j=2;j<vs.length;j++){
    const b=vs[j-1],d=vs[j];
    if(max(a.y,b.y,d.y)<.015)continue;
    triangle(shadowSize,shadowSize,shadow,null,0,
     (a.x+sx*a.y+30)*unit,(a.z+sz*a.y+30)*unit,a.y,
     (b.x+sx*b.y+30)*unit,(b.z+sz*b.y+30)*unit,b.y,
     (d.x+sx*d.y+30)*unit,(d.z+sz*d.y+30)*unit,d.y);
   }
  }
  // Cull off-screen groups before transforming the individual faces.
  const bounds=[];
  for(let start=0;start<actorStart;start+=48){
   const stop=min(start+48,actorStart);
   let a=Infinity,b=-Infinity,e=Infinity,f=-Infinity,g=Infinity,k=-Infinity;
   for(let j=start;j<stop;j++)for(const p of faces[j].vs){
    a=min(a,p.x);b=max(b,p.x);e=min(e,p.y);f=max(f,p.y);g=min(g,p.z);k=max(k,p.z)
   }
   bounds.push({start,stop,x:(a+b)*.5,y:(e+f)*.5,z:(g+k)*.5,r:.5*Math.hypot(b-a,f-e,k-g)})
  }
  function onScreen(x,y,z,r){
   const a=x-px,b=y-py,d=z-pz,ux=a*c-d*s,uz=a*s+d*c;
   const depth=uz*cp+b*sp;
   return depth+r>=.25&&abs(ux)<=.76*depth+1.27*r&&abs(b*cp-uz*sp)<=.47*depth+1.13*r
  }
  const base=new Float32Array(faces.length),gradX=new Float32Array(faces.length),gradY=new Float32Array(faces.length);
  function skinLight(v,sign){
   return sign*(v.nx*lx+v.ny*ly+v.nz*lz);
  }
  // Scratch space is shared by each convex face. Near-plane intersections
  // are formed before projection so edges stay continuous as the eye moves.
  const X=new Float64Array(128),Y=new Float64Array(128),Z=new Float64Array(128);
  function project(i,cast){
   const vs=faces[i].vs,N=vs.length;
   let x0=0,y0=0,z0=0,n=0,minX=w,maxX=0,minY=h,maxY=0;
   for(let j=-1;j<N;j++){
    const v=vs[j<0?N-1:j],a=v.x-px+(cast?sx*v.y:0),b=(cast?.003:v.y)-py,d=v.z-pz+(cast?sz*v.y:0);
    const x=a*c-d*s,q=a*s+d*c,y=b*cp-q*sp,z=q*cp+b*sp;
    if(j>=0){
     if((z>=.25)!==(z0>=.25)){
      const k=(.25-z0)/(z-z0),u=cx+(x0+k*(x-x0))*focus*4,t=cy-(y0+k*(y-y0))*focus*4;
      X[n]=u;Y[n]=t;Z[n++]=4;minX=min(minX,u);maxX=max(maxX,u);minY=min(minY,t);maxY=max(maxY,t);
     }
     if(z>=.25){
      const iz=1/z,u=cx+x*focus*iz,t=cy-y*focus*iz;
      X[n]=u;Y[n]=t;Z[n++]=iz;minX=min(minX,u);maxX=max(maxX,u);minY=min(minY,t);maxY=max(maxY,t);
     }
    }
    x0=x;y0=y;z0=z;
   }
   if(n<3||maxX<0||minX>w||maxY<0||minY>h)return;
   if(!cast){
    const p=vs[0],q=vs[1],r=vs[2];
    const a=q.x-p.x,b=q.y-p.y,d=q.z-p.z,e=r.x-p.x,f=r.y-p.y,g=r.z-p.z;
    let u=b*g-d*f,v=d*e-a*g,t=a*f-b*e;
    if(u*u+v*v+t*t<1e-18&&N>3){
     const o=vs[N-1],aa=o.x-p.x,bb=o.y-p.y,dd=o.z-p.z;
     u=f*dd-g*bb;v=g*aa-e*dd;t=e*bb-f*aa;
    }
    const len=sqrt(u*u+v*v+t*t)||1,side=(u*(px-p.x)+v*(py-p.y)+t*(pz-p.z)<0?-1:1)/len;
    nx[i]=u*=side;ny[i]=v*=side;nz[i]=t*=side;
    axis[i]=abs(v)>.65?2:abs(u)>abs(t)?1:0;
    lit[i]=max(0,u*lx+v*ly+t*lz);
    if(i>=actorStart){
     base[i]=lit[i];gradX[i]=gradY[i]=0;
     if(p.nx!==undefined&&q.nx!==undefined&&abs(v)<.86&&n===N&&N===4){
      const sign=(p.nx*u+p.ny*v+p.nz*t)<0?-1:1;
      const start=skinLight(p,sign),end=skinLight(q,sign);
      const dx=X[1]-X[0],dy=Y[1]-Y[0],len=dx*dx+dy*dy;
      if(len>1){
       gradX[i]=.74*(end-start)*dx/len;gradY[i]=.74*(end-start)*dy/len;
       base[i]=.26*lit[i]+.74*start-gradX[i]*X[0]-gradY[i]*Y[0];
       lit[i]=max(lit[i],start,end);
      }
     }
    }
   }
   for(let j=2;j<n;j++)triangle(w,h,zbuf,ids,cast?1:i+2,X[0],Y[0],Z[0],X[j-1],Y[j-1],Z[j-1],X[j],Y[j],Z[j]);
  }
  function shade(dynamic){
   const invF=1/focus;
   for(let y=0,i=0;y<h;y++){
    const q=(cy-y-.5)*invF,dy=q*cp+sp,d=cp-q*sp;
    for(let x=0;x<w;x++){
     const idx=y*w+x,id=ids[idx];i=idx*4;
     if(dynamic&&id===0)continue;
     if(id===1){
      // Each projected silhouette darkens sunlit paving just once.
      const k=floorSun[idx]/255;
      rgba[i]*=1-.39*k;rgba[i+1]*=1-.31*k;rgba[i+2]*=1-.21*k;continue;
     }
     const u=(x+.5-cx)*invF,dx=u*c+d*s,dz=d*c-u*s;
     if(!id){
      const invLen=1/sqrt(1+u*u+q*q),up=sqrt(max(0,dy*invLen)),sun=max(0,(dx*lx+dy*ly+dz*lz)*invLen);
      const glare=sun>.65?Math.pow(sun,24)*.28+max(0,sun-.9986)*900:0;
      rgba[i]=228-166*up+255*glare;rgba[i+1]=220-68*up+213*glare;rgba[i+2]=195+13*up+160*glare;rgba[i+3]=255;continue;
     }
     const j=id-2,z=1/zbuf[idx],wx=px+dx*z,wy=py+dy*z,wz=pz+dz*z,mat=material[j];
     let visibility=1;
     if(lit[j]>.001){
      const a=(wx+sx*wy+30+nx[j]*.045)*unit-.5,b=(wz+sz*wy+30+nz[j]*.045)*unit-.5;
      const ax=floor(a),by=floor(b);
      if(ax>=0&&by>=0&&ax<shadowSize-1&&by<shadowSize-1){
       const n=by*shadowSize+ax,fx=a-ax,fy=b-by,h0=wy+.051;
       visibility=(1-fy)*((shadow[n]<h0?1-fx:0)+(shadow[n+1]<h0?fx:0))
                 +fy*((shadow[n+shadowSize]<h0?1-fx:0)+(shadow[n+shadowSize+1]<h0?fx:0));
      }
     }
     if(!dynamic&&wy<.012)floorSun[idx]=visibility*255;
     let value=1;
     if(mat<=4){
      const plane=axis[j],tu=plane===1?wz:wx,tv=plane===2?wz:wy,tex=textures[mat];
      const slope=abs(plane===2?dy:plane===1?dx:dz);
      const level=tex.lookup[min(255,(z*invF*tex.scale*16/max(.15,sqrt(slope)))|0)];
      const tx=floor((mat===4?tv:tu)*level.k)&level.mask,ty=floor((mat===4?tu:mat<3?-tv:tv)*level.k)&level.mask;
      value=level.d[ty*level.w+tx];
     }
     const light=dynamic?max(0,min(1,base[j]+gradX[j]*(x+.5)+gradY[j]*(y+.5))):lit[j];
     const sun=light*visibility,k=fog[min(2047,(z*16)|0)],mist=1-k,col=rgb[j],reflect=value*k;
     rgba[i]=(col>>16)*(.64+.79*sun)*reflect+227*mist;
     rgba[i+1]=((col>>8)&255)*(.69+.645*sun)*reflect+212*mist;
     rgba[i+2]=(col&255)*(.76+.46*sun)*reflect+184*mist;rgba[i+3]=255;
    }
   }
  }
  function draw(pos,pitch=0,bob=0){
   if(!textures.length||tileVersion!==tiles.version){
    tileVersion=tiles.version;
    for(let i=0;i<5;i++){
     const bump=i===0?tiles[5]:i===2?tiles[6]:null;
     if(!textures[i]||sources[i]!==tiles[i]||bumps[i]!==bump){
      sources[i]=tiles[i];bumps[i]=bump;textures[i]=texture(tiles[i],i,bump);
     }
    }
    dirty=true;
   }
   // On slower devices render fewer pixels while travelling, then restore
   // native detail on the first still frame. Use the same projection in both.
   const start=Date.now(),moving=px!==undefined&&(pos.x!==px||pos.z!==pz||pos.yaw!==lastYaw||pitch!==lastPitch);
   const reduce=slow&&moving&&canvas.width>=800&&typeof document!=='undefined'&&!!document.createElement&&!!ctx.drawImage;
   if(!!reduce!==reduced){
    reduced=!!reduce;
    if(reduced&&!small){
     buffer=document.createElement('canvas');buffer.width=canvas.width>>1;buffer.height=canvas.height>>1;
     aux=buffer.getContext('2d');small=aux.createImageData(buffer.width,buffer.height);
    }
    w=reduced?buffer.width:canvas.width;h=reduced?buffer.height:canvas.height;
    focus=.66*w;cx=w*.5;cy=h*.46;image=reduced?small:full;rgba=image.data;dirty=true;
   }
   if(!moving&&abs(bob)<.002)bob=0;
   if(dirty||moving||1.66+bob!==py){
    px=pos.x;py=1.66+bob;pz=pos.z;lastPitch=pitch;lastYaw=pos.yaw;
    c=cos(pos.yaw);s=sin(pos.yaw);cp=cos(pitch);sp=sin(pitch);
    ids.fill(0);zbuf.fill(0);floorSun.fill(0);
    for(const g of bounds)if(onScreen(g.x,g.y,g.z,g.r))for(let i=g.start;i<g.stop;i++)project(i,false);
    shade(false);
    if(!reduced){staticColor.set(rgba);staticDepth.set(zbuf);if(Date.now()-start>44)slow=true}
    dirty=false;
   }else{rgba.set(staticColor);zbuf.set(staticDepth)}
   ids.fill(0);
   for(let i=actorStart;i<(actors[0]?.start??faces.length);i++){project(i,true);project(i,false)}
   for(const actor of actors){
    const {x,z}=actor.here;
    if(!onScreen(x+.8,.8,z+.55,2.35))continue;
    for(let i=actor.start;i<actor.end;i++){project(i,true);project(i,false)}
   }
   shade(true);
   if(reduced){aux.putImageData(image,0,0);ctx.drawImage(buffer,0,0,canvas.width,canvas.height)}
   else ctx.putImageData(image,0,0);
  }
  return {draw,dispose(){textures.length=sources.length=bumps.length=0;if(buffer)buffer.width=buffer.height=0}};
 }
 return {create};
})();
