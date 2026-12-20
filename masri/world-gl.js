/* Masri: self-contained WebGL renderer for fictional training district.
 * Original geometry. Bundled CC0 surfaces from Poly Haven, see STUDY_UPDATES.md. */
'use strict';
const WorldGL=(()=>{
 const light=[-.73,.72,-.44],ln=Math.hypot(...light),L=light.map(x=>x/ln);
 const un=Math.hypot(L[0],L[2]),U=[L[2]/un,0,-L[0]/un],W=[L[1]*U[2]-L[2]*U[1],L[2]*U[0]-L[0]*U[2],L[0]*U[1]-L[1]*U[0]];
 const precision='precision highp float;\n';
 const lightCode=`uniform vec3 uLight,uLU,uLW; vec3 lightSpace(vec3 p){return vec3(dot(p,uLU)/70.0+.5,dot(p,uLW)/70.0+.5,.5-dot(p,uLight)/100.0);}`;
 const vertex=`
 attribute vec3 aPos,aNorm,aColor; attribute float aMat;
 uniform vec3 uEye; uniform vec4 uView; uniform vec2 uScale;
 varying vec3 vP,vN,vColor; varying float vMat; varying vec3 vShadow;
 ${lightCode}
 void main(){vP=aPos;vN=aNorm;vColor=aColor;vMat=aMat;vShadow=lightSpace(aPos);
 vec3 p=aPos-uEye; float x=p.x*uView.x-p.z*uView.y,z=p.x*uView.y+p.z*uView.x;
 float y=p.y*uView.z-z*uView.w; z=z*uView.z+p.y*uView.w;
 gl_Position=vec4(x*uScale.x,y*uScale.y+z*.08,z*1.002-.502,z);}
 `;
 const frag=precision+`
 varying vec3 vP,vN,vColor;varying float vMat;varying vec3 vShadow;
 uniform vec3 uEye,uLight; uniform sampler2D uShadow; uniform float uShadows;
 uniform sampler2D uStucco,uBlocks,uPaving,uGravel,uTimber,uWallN,uStreetN;
 uniform vec3 uAverage[5];
 vec3 patina(vec3 sampleColor, vec3 average, float contrast) {
   return mix(vec3(1.),clamp(sampleColor / max(average,vec3(.02)),.35,1.68),contrast);
 }
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){return .55*noise(p)+.25*noise(p*2.13)+.13*noise(p*4.31)+.07*noise(p*9.2);}
 float block(vec2 p,vec2 size,float line){p/=size; p.x+=mod(floor(p.y),2.)*.5;vec2 edge=abs(fract(p)-.5);
 float joint=smoothstep(.5-line,.5,max(edge.x,edge.y)); return mix(.88+.2*hash(floor(p)),.54,joint);}
 float shadow(vec3 p){if(uShadows<.5||p.x<.002||p.x>.998||p.y<.002||p.y>.998)return 1.;
 float sum=0.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 t=texture2D(uShadow,p.xy+vec2(float(x),float(y))/1024.).rg;
 float d=t.x+t.y/255.;sum+=step(p.z-.0014,d);}return sum/9.;}
 void main(){vec3 n=normalize(vN);if(dot(n,uEye-vP)<0.)n=-n;
 vec2 uv=abs(n.y)>.65?vP.xz:(abs(n.x)>abs(n.z)?vP.zy:vP.xy);
 float rough=fbm(uv*5.6),grain=noise(uv*62.);
 vec3 finish=vec3(1.); vec2 bump=vec2(0.);
 if(vMat<.5 && uAverage[0].r>0.){
    vec2 coord=uv*vec2(1.,-1.)/3.7;
    finish=patina(texture2D(uStucco,coord).rgb,uAverage[0],.45);
    bump=texture2D(uWallN,coord).rg*2.-1.;
 }else if(vMat>.5&&vMat<1.5&&uAverage[1].r>0.)finish=patina(texture2D(uBlocks,uv*vec2(1.,-1.)/2.2).rgb,uAverage[1],.84);
 else if(vMat>1.5&&vMat<2.5&&uAverage[2].r>0.){
    vec2 coord=uv*vec2(1.,-1.)/2.;
    finish=patina(texture2D(uPaving,coord).rgb,uAverage[2],.92);
    bump=texture2D(uStreetN,coord).rg*2.-1.;
 }else if(vMat>2.5&&vMat<3.5&&uAverage[3].r>0.)finish=patina(texture2D(uGravel,uv/2.1).rgb,uAverage[3],.94);
 else if(vMat>3.5&&vMat<4.5&&uAverage[4].r>0.)finish=patina(texture2D(uTimber,uv.yx/1.8).rgb,uAverage[4],.82);
 vec3 tangent=abs(n.y)>.65||abs(n.x)<abs(n.z)?vec3(1.,0.,0.):vec3(0.,0.,1.);
 vec3 bitangent=abs(n.y)>.65?vec3(0.,0.,1.):vec3(0.,1.,0.);
 n=normalize(n+.78*(bump.x*tangent+bump.y*bitangent));
 float t=.89+.15*rough+.075*grain;
 if(vMat>.5&&vMat<1.5){if(uAverage[1].r==0.)t*=block(uv,vec2(.65,.29),.035);}
 else if(vMat>1.5&&vMat<2.5){if(uAverage[2].r==0.)t*=block(uv,vec2(.70,.46),.027);else t*=.89+.19*noise(uv*.85);}
 else if(vMat>2.5&&vMat<3.5){t=.83+.2*fbm(uv*2.4)+.12*grain;}
 else if(vMat>3.5&&vMat<4.5){if(uAverage[4].r==0.)t*=.83+.2*noise(vec2(uv.x*35.,uv.y*1.9))+.07*sin(uv.x*170.+fbm(uv*6.)*4.);}
 else if(vMat>4.5&&vMat<5.5){t*=.85+.28*noise(uv*22.);}
 else if(vMat>5.5&&vMat<6.5){t*=.96+.045*sin(uv.x*130.)*sin(uv.y*130.);}
 else if(vMat>6.5&&vMat<7.5){t=.93+.08*rough;}
 else if(vMat>8.5)t=1.;
 float diff=max(dot(n,uLight),0.),sh=shadow(vShadow);
 vec3 ambient=vec3(.64,.69,.76);vec3 sun=vec3(.79,.645,.46);
 vec3 col=vColor*t*finish*(ambient+sun*diff*sh);
 if(vMat>7.5&&vMat<8.5){vec3 h=normalize(uLight+normalize(uEye-vP));col+=vec3(.19,.22,.23)*pow(max(dot(h,n),0.),20.)*sh;}
 if(vMat<1.5)col*=.80+.20*smoothstep(.0,.60,vP.y);
 float dist=length(vP-uEye),fog=1.-exp(-dist*(.007+.00032*dist)); col=mix(col,vec3(.89,.83,.72),clamp(fog,0.,.91));
 gl_FragColor=vec4(clamp(col,0.,1.),1.);}
 `;
 const shadowVert=`attribute vec3 aPos;${lightCode} varying float depth;
 void main(){vec3 p=lightSpace(aPos);depth=p.z;gl_Position=vec4(p.xy*2.-1.,p.z*2.-1.,1.);}`;
 const shadowFrag=precision+`varying float depth;void main(){float d=clamp(depth,0.,.9999);float hi=floor(d*255.)/255.;gl_FragColor=vec4(hi,fract(d*255.),0.,1.);}`;
 const skyVert=`attribute vec2 aQuad;varying vec2 vUV;void main(){vUV=aQuad;gl_Position=vec4(aQuad,0.,1.);}`;
 const skyFrag=precision+`varying vec2 vUV; uniform vec4 uView; uniform vec2 uScale; uniform vec3 uLight;
 void main(){vec2 q=vec2(vUV.x/uScale.x,(vUV.y-.08)/uScale.y);
 float y=q.y*uView.z+uView.w,z=uView.z-q.y*uView.w;
 vec3 d=normalize(vec3(q.x*uView.x+z*uView.y,y,z*uView.x-q.x*uView.y));
 float h=max(d.y,0.);vec3 col=mix(vec3(.85,.84,.75),vec3(.19,.56,.79),pow(h,.44));
 float sun=max(dot(d,uLight),0.);col+=vec3(.22,.16,.09)*pow(sun,24.)+vec3(.9,.76,.46)*smoothstep(.9985,.9997,sun);
 gl_FragColor=vec4(clamp(col,0.,1.),1.);}`;
 // Geometry is triangularized in a stable order. Reuse storage for moving figures.
 function mesh(faces,out){
  out=out||new Float32Array(faces.reduce((n,f)=>n+(f.vs.length-2)*30,0));
  let j=0;
  for(let k=0;k<faces.length;k++){
   const f=faces[k],v=f.vs,a=v[0],rgb=f.rgb??(f.rgb=parseInt(f.color.slice(1),16));
   for(let i=1;i<v.length-1;i++){
    const b=v[i],c=v[i+1],x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,u=c.x-a.x,t=c.y-a.y,q=c.z-a.z;
    let nx=y*q-z*t,ny=z*u-x*q,nz=x*t-y*u,il=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
    nx*=il;ny*=il;nz*=il;
    for(let o=0;o<3;o++){
     const p=o===0?a:o===1?b:c;
     out[j++]=p.x;out[j++]=p.y;out[j++]=p.z;
     if(p.nx!==undefined&&Math.abs(ny)<.88){
      const sign=nx*p.nx+ny*p.ny+nz*p.nz<0?-1:1;
      // Soften the transitions between adjacent skin and cloth panels.
      out[j++]=.23*nx+.77*sign*p.nx;out[j++]=.64*ny+.36*sign*p.ny;out[j++]=.23*nz+.77*sign*p.nz;
     }else{out[j++]=nx;out[j++]=ny;out[j++]=nz}
     out[j++]=(rgb>>16)/255;out[j++]=((rgb>>8)&255)/255;out[j++]=(rgb&255)/255;out[j++]=f.mat||0;
    }
   }
  }
  return out;
 }
 function create(canvas,faces,actorStart=faces.length,tiles=[]){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});if(!gl)return null;
  const resources={shaders:[],programs:[],buffers:[],textures:[],framebuffers:[],renderbuffers:[]};
  const dispose=()=>{for(const [key,method] of Object.entries({shaders:'deleteShader',programs:'deleteProgram',buffers:'deleteBuffer',textures:'deleteTexture',framebuffers:'deleteFramebuffer',renderbuffers:'deleteRenderbuffer'}))for(const obj of resources[key])gl[method](obj)};
  function shader(type,src){let sh=gl.createShader(type);resources.shaders.push(sh);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
  function program(v,f){let p=gl.createProgram();resources.programs.push(p);gl.attachShader(p,shader(gl.VERTEX_SHADER,v));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
  const buffer=(data)=>{const b=gl.createBuffer();resources.buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);return b};
  const uniform=(p,n)=>gl.getUniformLocation(p,n);
  function illumination(p){for(const [k,v] of [['uLight',L],['uLU',U],['uLW',W]])gl.uniform3fv(uniform(p,k),v)}
  function bind(p,b,attrs,stride){gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const [name,count,offset] of attrs){let i=gl.getAttribLocation(p,name);if(i>=0){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,count,gl.FLOAT,false,stride,offset)}}}
  function unbind(p,attrs){for(const [name] of attrs){let i=gl.getAttribLocation(p,name);if(i>=0)gl.disableVertexAttribArray(i)}}
  try{
   const data=mesh(faces.slice(0,actorStart)),total=data.length/10,geometry=buffer(data);
   const actors=faces.slice(actorStart),moving=mesh(actors),movingCount=moving.length/10,people=buffer(moving);
   const quad=buffer(new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]));
   const main=program(vertex,frag),sky=program(skyVert,skyFrag),shadow=program(shadowVert,shadowFrag);
   const attributes=[['aPos',3,0],['aNorm',3,12],['aColor',3,24],['aMat',1,36]];
   const tex=gl.createTexture();resources.textures.push(tex);gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
   const fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();resources.framebuffers.push(fb);resources.renderbuffers.push(depth);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
   gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,1024,1024);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
   const shadows=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   const units=['uStucco','uBlocks','uPaving','uGravel','uTimber','uWallN','uStreetN'];
   const loaded=[],averages=new Float32Array(15);gl.useProgram(main);
   const texs=units.map((name,i)=>{
    const tx=gl.createTexture();resources.textures.push(tx);
    gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,tx);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,255,255]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.uniform1i(uniform(main,name),1+i);return tx
   });
   function scene(program,attrs){
    bind(program,geometry,attrs,40);gl.drawArrays(gl.TRIANGLES,0,total);
    bind(program,people,attrs,40);gl.drawArrays(gl.TRIANGLES,0,movingCount);unbind(program,attrs);
   }
   function draw(pos,pitch,bob){
    const w=canvas.width,h=canvas.height,view=[Math.cos(pos.yaw),Math.sin(pos.yaw),Math.cos(pitch),Math.sin(pitch)],scale=[1.32,1.32*w/h];
    for(let i=0;i<texs.length;i++)if(tiles[i]&&!loaded[i]){
     const t=tiles[i];gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,texs[i]);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,t.width,t.height,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(t.data.buffer));
     gl.generateMipmap(gl.TEXTURE_2D);
     if(i<5)averages.set(t.mean.map(c=>c/255),3*i);loaded[i]=true;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,people);gl.bufferData(gl.ARRAY_BUFFER,mesh(actors,moving),gl.DYNAMIC_DRAW);
    if(shadows){
     gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);
     gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,1024,1024);
     gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
     gl.enable(gl.DEPTH_TEST);gl.useProgram(shadow);illumination(shadow);
     scene(shadow,[['aPos',3,0]]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);gl.useProgram(sky);gl.uniform4fv(uniform(sky,'uView'),view);gl.uniform2fv(uniform(sky,'uScale'),scale);illumination(sky);bind(sky,quad,[['aQuad',2,0]],8);gl.drawArrays(gl.TRIANGLES,0,6);unbind(sky,[['aQuad']]);
    gl.enable(gl.DEPTH_TEST);gl.useProgram(main);gl.uniform4fv(uniform(main,'uView'),view);gl.uniform2fv(uniform(main,'uScale'),scale);gl.uniform3fv(uniform(main,'uEye'),[pos.x,1.66+bob,pos.z]);illumination(main);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(uniform(main,'uShadow'),0);gl.uniform1f(uniform(main,'uShadows'),shadows?1:0);
    gl.uniform3fv(uniform(main,'uAverage[0]'),averages);scene(main,attributes);
   }
   return {draw,dispose,triangles:(total+movingCount)/3,shadows};
  }catch(err){console.warn('Masri WebGL unavailable; using lightweight renderer.',err.message);dispose();return null}
 }
 return {create,mesh,test:{vertex,frag,shadowVert,shadowFrag,skyVert,skyFrag}};
})();
