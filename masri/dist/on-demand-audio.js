/* Fetch only the requested MP3. Some static servers return the whole pack. */
window.MasriAudioFile=(()=>{
 // The public pack directory is shared by the root and dist builds.
 const root=location.pathname.includes('/masri/dist/')?'../':'';
 let index;
 function init(){
  if(window.MasriClips)return Promise.resolve(window.MasriClips);
  return index??=new Promise((ok,fail)=>{
   const s=document.createElement('script');s.src=root+'audio-index.js?v=413';
   s.onload=()=>ok(window.MasriClips);s.onerror=()=>{index=null;s.remove();fail(Error('Audio index'))};document.head.append(s)
  })
 }
 const recent=new Map(),loaded=new Map();
 let pending=null;
 function remember(map,key,value,cap,evict){
  map.delete(key);map.set(key,value);
  while(map.size>cap){const oldest=map.keys().next().value;evict?.(map.get(oldest));map.delete(oldest)}
  return value
 }
 function cancel(){epoch++;pending?.abort();pending=null}
 function cached(id){return recent.get(id)}
 async function get(id){
  if(recent.has(id))return recent.get(id);
  const {items,packs}=await init();
  if(!items[id]){if(!/^[a-f0-9]{16}$/.test(id))throw Error("Invalid clip");return root+"cairo/"+id.slice(0,2)+"/"+id+".mp3";}
  const [part,start,size]=items[id],end=start+size,[name,total]=packs[part];
  let block=loaded.get(part),bytes;
  if(!block){
   const ctrl=pending=new AbortController();
   const url=root+'audio/'+name+'.bin';
   try{
    let resp=await fetch(url,{signal:ctrl.signal,headers:{Range:'bytes='+start+'-'+(end-1)}});
    if(resp.status===416)resp=await fetch(url,{signal:ctrl.signal,cache:'reload'});
    if(!resp.ok)throw Error('Audio '+resp.status);
    const buf=await resp.arrayBuffer();
    if(resp.status===206&&buf.byteLength===size&&resp.headers.get('Content-Range')==='bytes '+start+'-'+(end-1)+'/'+total)bytes=buf;
    else if(buf.byteLength===total)block=remember(loaded,part,buf,4);
    else throw Error('Incomplete audio');
    if(ctrl.signal.aborted)throw new DOMException('Cancelled','AbortError');
   }finally{if(pending===ctrl)pending=null}
  }
  bytes??=block.slice(start,end);
  if(bytes.byteLength!==size)throw Error('Unexpected clip size');
  return remember(recent,id,URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'})),100,u=>URL.revokeObjectURL(u))
 }
 // For scenes without a complete utterance, decode the selected Cairo clips
 // before starting playback. A single buffer keeps network delays out of speech.
 const pcm=new Map(),sentences=new Map();
 let decoder,epoch=0;
 const hz=24000,ms=n=>Math.round(n*hz/1000);
 async function sample(id,token){
  if(pcm.has(id))return pcm.get(id);
  const src=await get(id);if(token!==epoch)throw Error('cancelled');
  const response=await fetch(src);
  if(!response.ok)throw Error('clip unavailable');
  const Context=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  decoder??=new Context(1,1,hz);
  const audio=await decoder.decodeAudioData(await response.arrayBuffer());
  const a=audio.getChannelData(0);
  let lo=0,hi=a.length;
  while(lo<hi&&Math.abs(a[lo])<.003)lo++;
  while(hi>lo&&Math.abs(a[hi-1])<.003)hi--;
  if(lo===hi)throw Error('silent clip');
  const clip=a.slice(Math.max(0,lo-ms(12)),hi+ms(16));
  const fade=Math.min(ms(5),clip.length>>1);
  for(let i=0;i<fade;i++){clip[i]*=i/fade;clip[clip.length-1-i]*=i/fade}
  return remember(pcm,id,clip,64)
 }
 function wave(samples){
  const size=samples.length*2,buf=new ArrayBuffer(44+size),d=new DataView(buf);
  const tag=(offset,t)=>{for(let i=0;i<t.length;i++)d.setUint8(offset+i,t.charCodeAt(i))};
  const u32=(i,v)=>d.setUint32(i,v,true),u16=(i,v)=>d.setUint16(i,v,true);
  tag(0,'RIFF');u32(4,size+36);tag(8,'WAVEfmt ');u32(16,16);u16(20,1);u16(22,1);
  u32(24,hz);u32(28,2*hz);u16(32,2);u16(34,16);tag(36,'data');u32(40,size);
  for(let i=0;i<samples.length;i++)d.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true);
  return URL.createObjectURL(new Blob([buf],{type:'audio/wav'}))
 }
 async function join(ids,lat,spaced){
  if(!ids.length||!ids.every(Boolean))throw Error('missing clip');
  const key=ids.join('/')+'|'+lat+'|'+spaced;
  if(sentences.has(key))return sentences.get(key);
  const words=lat.trim().split(/\s+/),token=epoch,list=[];
  let pos=ms(32);
  for(let i=0;i<ids.length;i++){
   const part=await sample(ids[i],token);
   if(token!==epoch)throw Error('cancelled');
   if(i)pos+=spaced?ms(370):/[,،;؛]$/.test(words[i-1])?ms(115):-Math.min(ms(13),part.length>>2,list[i-1][1].length>>2);
   list.push([pos,part]);pos+=part.length;
  }
  const audio=new Float32Array(pos+ms(50));
  for(const [at,part] of list)for(let i=0;i<part.length;i++)audio[at+i]+=part[i];
  return remember(sentences,key,wave(audio),16,u=>URL.revokeObjectURL(u))
 }
 return {cached,get,cancel,join};
})();

