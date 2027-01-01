// Keep classic scripts in their declared order. Load large drills only on their routes.
(()=>{
 const entries=[...document.getElementById('modules').content.querySelectorAll('script')];
 const names=new Map(entries.map(s=>[s.getAttribute('src').split(/[.?]/)[0],s.getAttribute('src')]));
 const full=['content','gender-data','cairo-index','field-review','field-practice'];
 const bundles=[
  [/^time$/,['time-data','fieldnotes'],['fieldnotes']],
  [/^islam$/,['islam-data','fieldnotes'],['fieldnotes']],
  [/^quest$/,['world-cpu','world-gl','picture-art','pictures','quest'],['quest','pictures']],
  [/^(words|vocab|morph|saved|train|review)$/,['vocab-cues','morph','vocab','dig-games'],['vocab','dig-games']],
  [/^dig$/,['dig-games'],['dig-games']],
  [/^letters$/,['letters'],['letters']],
  [/^(grammar|levels|forms|verbs|plurals|adjectives|numbers|fusha|saidi|irregular)$/,['grammar-games'],['grammar-guide']]
 ];
 const optional=new Set(bundles.flatMap(b=>b[1]));
 const lite=()=>!/^#vocab\/field(?:\/|$)/.test(location.hash)&&/^#?(?:$|(?:home|catalog|islam|time|words|grammar|levels|vocab|morph|forms|plurals|verbs|train)(?:\/|$))/.test(location.hash);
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
  const route=location.hash.slice(1).split('/')[0];
  return bundles.filter(([re])=>re.test(route)).flatMap(([,js,css])=>[...js,...css.map(c=>'css:'+c)])
 }
 const useLite=lite(),first=requested();
 const boot=window.MasriBoot={light:useLite,error,
  needed:()=>boot.light&&!lite()||requested().some(k=>!done.has(k)),
  expand(force=false){
   if(boot.pending)return boot.pending.then(()=>boot.expand(force));
   const more=boot.light&&(force||!lite());
   const extra=requested().filter(k=>!done.has(k));
   if(!more&&!extra.length)return Promise.resolve();
   const old=window.CairoAudio;
   boot.pending=batch([...(more?full:[]),...extra]).then(()=>{
    if(more){
     for(const [k,v] of Object.entries(old))window.CairoAudio[k]??=v;
     restoreMasriData(DATA);boot.light=false;
    }
   }).finally(()=>{boot.pending=null});
   return boot.pending
  }};
 const initial=[...names.keys()].filter(k=>k!=='app'&&!(useLite?full:['start-data']).includes(k)&&(!optional.has(k)||first.includes(k)));
 batch([...initial,...first.filter(k=>k.startsWith('css:'))]).then(()=>load('app')).catch(error)
})();