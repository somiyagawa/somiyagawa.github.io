// Pronunciation: use the Taiwan system voice, or play locally bundled syllables.
function sylSeq(text) {
  const arr=[...text]
  return arr.map((ch,i)=>{
    let reading=readings[ch];
    if(ch==='不'&&(arr[i-1]==='看'||arr[i-1]==='聽')&&arr[i+1]==='到')reading=['bu','˙ㄅㄨ']
    if(ch==='說'&&arr[i-1]==='說') reading=['shuo','˙ㄕㄨㄛ']
    if(ch==='謝'&&arr[i-1]==='謝') reading=['xie','˙ㄒㄧㄝ']
    if(ch==='媽'&&arr[i-1]==='媽') reading=['ma','˙ㄇㄚ']
    if(ch==='字'&&arr[i-1]==='名') reading=['zi','˙ㄗ']
    if(ch==='重'&&arr[i+1]==='複') reading=['chóng','ㄔㄨㄥˊ']
    if(!reading)return {ch,pause:1}
    let [py,bpm]=reading,parts=py.normalize('NFD').replace(/u\u0308/g,'v')
    const tonem=parts.match(/[\u0304\u0301\u030c\u0300]/)
    const tone=tonem?'\u0304\u0301\u030c\u0300'.indexOf(tonem[0])+1:0
    const base=parts.replace(/[^a-z]/g,'')
    return {ch,py,bpm,tone,base}
  })
}
function pronounceForm(text){
 const spoken=voiceSeq(text)
 const chars=sylSeq(text)
 const items=[]
 chars.forEach(({ch,base,py,pause,tone},i)=>{
   if(pause||!tone||spoken[i]===base+tone)return
   let mark=spoken[i].slice(-1)
   const changed=py.normalize('NFD').replace(/[\u0304\u0301\u030c\u0300]/u,'\u0304\u0301\u030c\u0300'[+mark-1]).normalize('NFC')
   const next=chars[i+1]
   if(next&&!items.some(x=>x[0]===ch+next.ch))items.push([ch+next.ch,changed+' '+next.py])
 })
 return items.length?`<div class="formnote">続けて読む例　${items.map(([c,py])=>c+' '+py).join('　・　')}</div>`:''
}
function voiceSeq(text,fullBu=false){
  const seq=sylSeq(text)
  return seq.map(({ch,tone,base,pause},i)=>{
    if(pause)return ','
    if(fullBu&&text==='看不到'&&ch==='不')return 'bu2'
    let t=tone, next=seq[i+1]
    if(ch==='一'&&next&&!next.pause)t=(next.tone===4||next.ch==='個')?2:4
    if(ch==='不'&&tone===4&&next?.tone===4)t=2
    if(t===3&&next?.tone===3&&seq[i+2]?.tone!==3)t=2
    return base+(t||'')
  })
}
// Extract the very same sample used in context, including sandhi.
function buSequence(text,fullBu,focusBu){
 const seq=voiceSeq(text,fullBu)
 return focusBu?[seq[text.indexOf(focusBu==='一'?'一':'不')]]:seq
}
const speaker=(()=>{
 let ctx, buffers={}, jobs=[], active, token=0, endTimer, utt, pitchJob, frameId
 const synth=window.speechSynthesis
 const voice=()=>synth?.getVoices?.().find(v=>/^(cmn|zh)[-_](Hant[-_])?TW/i.test(v.lang))
 const local=()=>state.sound==='clips'||!voice()
 const label=()=>local()?'音節ごとの練習音声':'台湾華語 · '+voice()?.name
 function prepare(){
   ctx??=new (window.AudioContext||window.webkitAudioContext)()
   if(ctx.state!=='running')ctx.resume()
   return ctx
 }
 function stop(){
   token++;if(frameId)cancelAnimationFrame(frameId);clearTimeout(endTimer);clearTimeout(pitchJob)
   if(utt){synth?.cancel();utt=null}
   jobs.forEach(src=>{try{src.stop()}catch{}});jobs=[]
   if(active){active.classList.remove('playing');active.setAttribute('aria-pressed','false');active=null}
   document.querySelectorAll('.sounding').forEach(n=>n.classList.remove('sounding'))
 }
 function activate(btn){
   const same=active===btn;stop()
   if(same)return false
   active=btn;btn?.classList.add('playing');btn?.setAttribute('aria-pressed','true');return true
 }
 async function parts(text,slow,id,fullBu=false,focusBu=false){
   try{
    let ac=prepare()
    const load=key=>buffers[key]??=fetch(key+'.mp3').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).catch(e=>{delete buffers[key];throw e})
    const a=buSequence(text,fullBu,focusBu)
    let b, table=clips
    if(slow&&typeof slowClips!=='undefined'&&a.every(k=>k===','||slowClips[k])){
      try{b=await load('slow');table=slowClips}catch{if(id===token)toast('低速音声を取得できないため、音節の間をあけます。')}
    }
    b??=await load('syllables')
    if(id!==token)return
    let at=ac.currentTime+.035
    if(a.some(k=>k!==','&&!clips[k]))throw Error()
    const visual=active?.closest('.work,.dialogbody,.flash')?.querySelector('.han')
    const track=visual?.textContent===text?Array.from(visual.children):[]
    const sentence=!focusBu&&Array.from(document.querySelectorAll('.wordrows')).find(el=>el.dataset.sentence===text&&el.getClientRects().length&&(!document.querySelector('dialog[open]')||el.closest('dialog[open]')))
    const owners=sentence?Array.from(sentence.children).flatMap(el=>Array.from(el.dataset.say||el.querySelector('.whz').textContent.replace(/[，。？！]/g,''),()=>el)):[]
    let pos=0
    const timeline=[], spans=new Map()
    for(const [i,k] of a.entries()) {
       if(k===','){at+=.15;continue}
       const [offset,len]=table[k], src=ac.createBufferSource()
       src.buffer=b;src.connect(ac.destination);jobs.push(src)
       src.start(at,offset,len);if(track[i])timeline.push([track[i],at,at+len])
       const word=owners[pos++]
       if(word){if(!spans.has(word))spans.set(word,[word,at,at+len]);else spans.get(word)[2]=at+len}
       at+=len+(slow ? (table===clips ? .26 : .12) : .005)
    }
    timeline.push(...spans.values())
    function highlight(){
     if(token!==id)return
     for(const [el,from,to] of timeline)el.classList.toggle('sounding',ac.currentTime>=from&&ac.currentTime<to)
     if(ac.currentTime<at)frameId=requestAnimationFrame(highlight)
    }
    if(timeline.length)highlight()
    endTimer=setTimeout(()=>{if(token===id)stop()},(at-ac.currentTime)*1000)
   }catch(e){if(id===token){stop();toast('音声を読み込めませんでした。通信と音量を確認して再度お試しください。')}}
 }
 function say(text,btn,slow=false,force=false,fullBu=false,focusBu=false){
   if(!text)return
   if(recording()){toast('録音を停止してから再生してください。');return}
   document.querySelectorAll('audio').forEach(a=>a.pause())
   if(!activate(btn))return
   const id=token, v=voice()
   if(local()||force||focusBu){parts(text,slow,id,fullBu,focusBu);return}
   const u=utt=new SpeechSynthesisUtterance(text)
   u.voice=v;u.lang='zh-TW';u.rate=slow?.65:.94
   let started=false, failed=false
   function fallback(){
     if(token!==id||failed)return
     failed=true;synth.cancel();utt=null
     toast('音節ごとの練習音声に切り替えました。')
     parts(text,slow,id)
   }
   u.onstart=()=>{started=true}
   u.onend=()=>{if(token===id&&!failed)stop()}
   u.onerror=fallback
   try{synth.speak(u);endTimer=setTimeout(()=>{if(!started)fallback()},2200)}catch{fallback()}
 }
 function contour(t,btn){
    if(recording()){toast('録音を停止してから再生してください。');return}
    if(!activate(btn))return
    const ac=prepare(), gain=ac.createGain(), osc=ac.createOscillator(), start=ac.currentTime+.025
    osc.type='sine';osc.connect(gain);gain.connect(ac.destination)
    const f=[[250,249,250],[160,165,244],[156,121,128],[251,175,112]][t]
    osc.frequency.setValueAtTime(f[0],start)
    osc.frequency.linearRampToValueAtTime(f[1],start+.26)
    osc.frequency.linearRampToValueAtTime(f[2],start+.60)
    gain.gain.setValueAtTime(.0001,start);gain.gain.linearRampToValueAtTime(.17,start+.04)
    gain.gain.setValueAtTime(.17,start+.54);gain.gain.linearRampToValueAtTime(0,start+.64)
    osc.start(start);osc.stop(start+.65);jobs.push(osc);pitchJob=setTimeout(stop,730)
 }
 return {stop,say,contour,label,voice,local}
})()
let recorder=null, recordingUrl='', countdown, recSession=0
function recording(){return recorder?.state==='recording'}
function clearRecording(){
 recSession++;clearTimeout(countdown)
 document.querySelectorAll('.live,[data-a="record"]').forEach(b=>{b.disabled=false;b.classList.remove('live');b.innerHTML=icon('mic')+'自分の声を録音'})
 document.querySelectorAll('.recorded').forEach(n=>n.innerHTML='')
 if(recording())recorder.stop()
 recorder?.stream?.getTracks().forEach(t=>t.stop());recorder=null
 if(recordingUrl){URL.revokeObjectURL(recordingUrl);recordingUrl=''}
 document.querySelectorAll('audio').forEach(a=>a.pause())
}
async function record(btn){
 if(recording()){recorder.stop();return}
 speaker.stop();clearRecording()
 const box=btn.closest('.recbox'), out=box.querySelector('.recorded'), id=recSession
 let stream
 out.innerHTML='';btn.disabled=true
 try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(recSession!==id||!btn.isConnected){stream.getTracks().forEach(t=>t.stop());return}
   const r=recorder=new MediaRecorder(stream), parts=[]
   r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   r.onstop=()=>{
     stream.getTracks().forEach(t=>t.stop())
     if(recSession!==id)return
     clearTimeout(countdown);document.querySelectorAll('[data-a="record"]').forEach(b=>b.disabled=false);btn.classList.remove('live');btn.innerHTML=icon('mic')+'録り直す'
     if(!parts.length){toast('録音が短すぎました。もう一度お試しください。');return}
     recordingUrl=URL.createObjectURL(new Blob(parts,{type:r.mimeType}))
     out.innerHTML=`<span>自分の声</span><audio controls controlslist="nodownload" src="${recordingUrl}"></audio>`
     out.querySelector('audio').onplay=()=>speaker.stop()
   }
   r.start();document.querySelectorAll('[data-a="record"]').forEach(b=>{if(b!==btn)b.disabled=true});btn.classList.add('live');btn.innerHTML=icon('square')+'停止'
   out.innerHTML='<span>録音中（最長15秒）</span>'
   countdown=setTimeout(()=>{if(recSession===id&&recording())r.stop()},15000)
 }catch{
   stream?.getTracks().forEach(t=>t.stop())
   out.textContent='マイクを使用できません。ブラウザでマイクの利用を許可し、もう一度お試しください。'
 }finally{btn.disabled=false}
}
