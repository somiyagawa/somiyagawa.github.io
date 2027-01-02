// Keep classic scripts in their declared order. Load large drills only on their routes.
(()=>{
 const entries=[...document.getElementById('modules').content.querySelectorAll('script')];
 const names=new Map(entries.map(s=>[s.getAttribute('src').split(/[.?]/)[0],s.getAttribute('src')]));
 const full=['content','gender-data','cairo-index','series-lessons'];
 const bundles=[
  [/^lesson$/,['field-review','lesson-drills'],[]],
  [/^sounds$/,['sound-drills','field-review'],[]],
  [/^time$/,['time-data','fieldnotes'],['fieldnotes']],
  [/^islam$/,['islam-data','fieldnotes'],['fieldnotes']],
  [/^quest$/,['world-cpu','world-gl','picture-art','pictures','quest'],['quest','pictures']],
  [/^(words|vocab|morph|saved|train|review)$/,['vocab-cues','morph','vocab','dig-games'],['vocab','dig-games']],
  [/^dig$/,['dig-games'],['dig-games']],
  [/^letters$/,['letters'],['letters']],
  [/^(grammar|levels|forms|verbs|plurals|adjectives|numbers|fusha|saidi|irregular)$/,['grammar-games'],['grammar-guide']]
 ];
 const optional=new Set(['field-practice',...bundles.flatMap(b=>b[1])]);
 // These six introductory lessons are complete in the starter data.
 // Lessons 2 and 6 additionally need cross-course review material.
 const intro=()=>/^#lesson\/[013457](?:\/|$)/.test(location.hash);
 const quick=()=>intro()||/^#?(?:$|(?:home|catalog|islam|time)(?:\/|$))/.test(location.hash);
 const lite=()=>quick()||!/^#vocab\/field(?:\/|$)/.test(location.hash)&&/^#?(?:$|(?:home|catalog|islam|time|words|grammar|levels|vocab|morph|forms|plurals|verbs|train)(?:\/|$))/.test(location.hash);
 // Fetch independent files together. Preserve script order and wait for
 // all dependencies to succeed before executing the application.
 function preload(href,as,priority='auto'){
  const tag=document.createElement('link');
  tag.rel='preload';tag.as=as;tag.href=href;tag.fetchPriority=priority;
  document.head.append(tag)
 }
 const cache=new Map(),done=new Set();
 function load(key){
  if(!cache.has(key))cache.set(key,new Promise((ok,no)=>{
   const css=key.startsWith('css:');
   const tag=document.createElement(css?'link':'script');
   if(css){tag.rel='stylesheet';tag.href=key.slice(4)+'.css?v='+(key==='css:fieldnotes'?'418scene':'413')}
   else {tag.async=false;tag.src=names.get(key)}
   tag.onload=()=>{done.add(key);ok()};tag.onerror=()=>{cache.delete(key);tag.remove();no(Error(key))};
   document.head.append(tag);
  }));
  return cache.get(key)
 }
 const batch=keys=>Promise.all(keys.map(load));
 function error(){
  const host=document.getElementById('main');
  host.innerHTML='<div class="wrap boot-message">教材を読み込めませんでした。<br><button class="primary">再読み込み</button><p><a href="time.html">時間の表現</a>　<a href="islam.html">イスラム文化編</a></p></div>';
  host.querySelector('button').onclick=()=>location.reload();
 }
 function requested(){
  if(intro())return [];
  const route=location.hash.slice(1).split('/')[0];
  const keys=bundles.filter(([re])=>re.test(route)).flatMap(([,js,css])=>[...js,...css.map(c=>'css:'+c)]);
  if(/^#vocab\/field(?:\/|$)/.test(location.hash))keys.push('field-practice');
  return keys
 }
 const useLite=lite(),first=requested();
 preload(names.get('app'),'script','high');
 if(!location.hash||/^#home(?:\/|$)/.test(location.hash))preload('hero-443.webp','image');
 const boot=window.MasriBoot={quick:quick(),light:useLite,error,
  needed:()=>boot.quick&&!quick()||boot.light&&!lite()||requested().some(k=>!done.has(k)),
  expand(force=false){
   if(boot.pending)return boot.pending.then(()=>boot.expand(force));
   const more=boot.light&&(force||!lite());
   const extra=requested().filter(k=>!done.has(k));
   const fill=boot.quick&&(more||!quick());
   if(!more&&!fill&&!extra.length)return Promise.resolve();
   const old=window.CairoAudio,original=window.DATA;
   boot.pending=batch([...(more?full:fill?['start-data']:[]),...extra]).then(()=>{
    if(fill){
     restoreStudyIndex(DATA);
     // start-data.js replaced the window property. Restore the object
     // already used by the menu, Talk and the overlay lessons.
     if(!more)window.DATA=original;
     boot.quick=false;
    }
    if(fill||more)for(const [k,v] of Object.entries(old))window.CairoAudio[k]??=v;
    if(more){
     restoreMasriData(DATA);boot.light=false;
    }
   }).finally(()=>{boot.pending=null});
   return boot.pending
  }};
 const skip=new Set(['app',...(useLite?full:[]),...(boot.quick?['start-data']:useLite?['quick-data']:['quick-data','start-data'])]);
 const initial=[...names.keys()].filter(k=>!skip.has(k)&&(!optional.has(k)||first.includes(k)));
 batch([...initial,...first.filter(k=>k.startsWith('css:'))]).then(()=>load('app')).catch(error)
})();