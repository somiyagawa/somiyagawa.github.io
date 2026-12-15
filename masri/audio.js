/* Fetch only the requested MP3. Some static servers return the whole pack. */
window.MasriAudioFile=(()=>{
 const {items,packs}=window.MasriClips;
 const recent=new Map(),loaded=new Map();
 let pending=null;
 function remember(map,key,value,cap,evict){
  map.delete(key);map.set(key,value);
  while(map.size>cap){const oldest=map.keys().next().value;evict?.(map.get(oldest));map.delete(oldest)}
  return value
 }
 function cancel(){pending?.abort();pending=null}
 function cached(id){return recent.get(id)}
 async function get(id){
  if(recent.has(id))return recent.get(id);
  if(!items[id]){if(!/^[a-f0-9]{16}$/.test(id))throw Error("Invalid clip");return "cairo/"+id.slice(0,2)+"/"+id+".mp3";}
  const [part,start,size]=items[id],end=start+size,[name,total]=packs[part];
  let block=loaded.get(part),bytes;
  if(!block){
   const ctrl=pending=new AbortController();
   const url='audio/'+name+'.bin';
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
 return {cached,get,cancel};
})();

