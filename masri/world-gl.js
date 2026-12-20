/* Masri: self-contained WebGL renderer for fictional training district.
 * Geometry and procedural material colors are original. No network, no tracking. */
'use strict';
const WorldGL=(()=>{
 const light=[-.48,.83,-.29],ln=Math.hypot(...light),L=light.map(x=>x/ln);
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
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){return .55*noise(p)+.25*noise(p*2.13)+.13*noise(p*4.31)+.07*noise(p*9.2);}
 float block(vec2 p,vec2 size,float line){p/=size; p.x+=mod(floor(p.y),2.)*.5;vec2 edge=abs(fract(p)-.5);
 float joint=smoothstep(.5-line,.5,max(edge.x,edge.y)); return mix(.88+.2*hash(floor(p)),.54,joint);}
 float shadow(vec3 p){if(uShadows<.5||p.x<.002||p.x>.998||p.y<.002||p.y>.998)return 1.;
 float sum=0.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 t=texture2D(uShadow,p.xy+vec2(float(x),float(y))/1024.).rg;
 float d=t.x+t.y/255.;sum+=step(p.z-.0025,d);}return sum/9.;}
 void main(){vec3 n=normalize(vN);if(dot(n,uEye-vP)<0.)n=-n;
 vec2 uv=abs(n.y)>.65?vP.xz:(abs(n.x)>abs(n.z)?vP.zy:vP.xy);
 float rough=fbm(uv*5.6),grain=noise(uv*62.);
 float t=.89+.15*rough+.075*grain;
 if(vMat>.5&&vMat<1.5){t*=block(uv,vec2(.65,.29),.035);}
 else if(vMat>1.5&&vMat<2.5){t*=block(uv,vec2(.70,.46),.027)*(.95+.15*noise(uv*3.));}
 else if(vMat>2.5&&vMat<3.5){t=.83+.2*fbm(uv*2.4)+.12*grain;}
 else if(vMat>3.5&&vMat<4.5){t*=.83+.2*noise(vec2(uv.x*35.,uv.y*1.9))+.07*sin(uv.x*170.+fbm(uv*6.)*4.);}
 else if(vMat>4.5&&vMat<5.5){t*=.85+.28*noise(uv*22.);}
 else if(vMat>5.5&&vMat<6.5){t*=.96+.06*sin(uv.x*130.)*.06*sin(uv.y*130.);}
 else if(vMat>6.5&&vMat<7.5){t=.93+.08*rough;}
 else if(vMat>8.5)t=1.;
 float diff=max(dot(n,uLight),0.),sh=shadow(vShadow);
 vec3 ambient=vec3(.61,.67,.70);vec3 sun=vec3(.64,.565,.44);
 vec3 col=vColor*t*(ambient+sun*diff*sh);
 if(vMat>7.5&&vMat<8.5){vec3 h=normalize(uLight+normalize(uEye-vP));col+=vec3(.19,.22,.23)*pow(max(dot(h,n),0.),20.)*sh;}
 float dist=length(vP-uEye),fog=1.-exp(-dist*.018); col=mix(col,vec3(.80,.79,.71),clamp(fog,0.,.91));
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
 float h=max(d.y,0.);vec3 col=mix(vec3(.85,.84,.75),vec3(.36,.64,.78),pow(h,.52));
 float sun=max(dot(d,uLight),0.);col+=vec3(.22,.16,.09)*pow(sun,24.)+vec3(.9,.76,.46)*smoothstep(.9985,.9997,sun);
 gl_FragColor=vec4(clamp(col,0.,1.),1.);}`;
 function mesh(faces){
  const out=[];for(const f of faces){const p0=f.vs[0],rgb=parseInt(f.color.slice(1),16),color=[(rgb>>16)/255,((rgb>>8)&255)/255,(rgb&255)/255];
   for(let i=1;i<f.vs.length-1;i++){const p1=f.vs[i],p2=f.vs[i+1],a=[p1.x-p0.x,p1.y-p0.y,p1.z-p0.z],b=[p2.x-p0.x,p2.y-p0.y,p2.z-p0.z],n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...n);if(l<1e-8)continue;
    for(const p of [p0,p1,p2])out.push(p.x,p.y,p.z,...n.map(x=>x/l),...color,f.mat||0);
   }}return new Float32Array(out)
 }
 function create(canvas,faces){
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
   const data=mesh(faces),total=data.length/10,geometry=buffer(data),quad=buffer(new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]));
   const main=program(vertex,frag),sky=program(skyVert,skyFrag),shadow=program(shadowVert,shadowFrag);
   const attributes=[['aPos',3,0],['aNorm',3,12],['aColor',3,24],['aMat',1,36]];
   const tex=gl.createTexture();resources.textures.push(tex);gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
   const fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();resources.framebuffers.push(fb);resources.renderbuffers.push(depth);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
   gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,1024,1024);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
   const shadows=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
   if(shadows){gl.viewport(0,0,1024,1024);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);gl.useProgram(shadow);illumination(shadow);bind(shadow,geometry,[['aPos',3,0]],40);gl.drawArrays(gl.TRIANGLES,0,total);unbind(shadow,[['aPos']]);}
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   function draw(pos,pitch,bob){const w=canvas.width,h=canvas.height,view=[Math.cos(pos.yaw),Math.sin(pos.yaw),Math.cos(pitch),Math.sin(pitch)],scale=[1.32,1.32*w/h];
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);gl.useProgram(sky);gl.uniform4fv(uniform(sky,'uView'),view);gl.uniform2fv(uniform(sky,'uScale'),scale);illumination(sky);bind(sky,quad,[['aQuad',2,0]],8);gl.drawArrays(gl.TRIANGLES,0,6);unbind(sky,[['aQuad']]);
    gl.enable(gl.DEPTH_TEST);gl.useProgram(main);gl.uniform4fv(uniform(main,'uView'),view);gl.uniform2fv(uniform(main,'uScale'),scale);gl.uniform3fv(uniform(main,'uEye'),[pos.x,1.66+bob,pos.z]);illumination(main);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(uniform(main,'uShadow'),0);gl.uniform1f(uniform(main,'uShadows'),shadows?1:0);
    bind(main,geometry,attributes,40);gl.drawArrays(gl.TRIANGLES,0,total);unbind(main,attributes);
   }
   return {draw,dispose,triangles:total/3,shadows};
  }catch(err){console.warn('Masri WebGL unavailable; using lightweight renderer.',err.message);dispose();return null}
 }
 return {create,mesh,test:{vertex,frag,shadowVert,shadowFrag,skyVert,skyFrag}};
})();
