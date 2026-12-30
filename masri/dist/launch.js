// Script order is preserved for the classic global modules. The template is
// inert so the preload scanner never requests both editions of the data.
(()=>{
 const entries=[...document.getElementById('modules').content.querySelectorAll('script')];
 const names=new Map(entries.map(s=>[s.getAttribute('src').split(/[.?]/)[0],s.getAttribute('src')]));
 const full=['content','gender-data','cairo-index','audio-index'];
 const field=['field-review','field-practice'],extra=['world-cpu','world-gl','picture-art','pictures'];
 const compact=['start-data','start-packs'];
 const lite=()=>!/^#vocab\/field(?:\/|$)/.test(location.hash)&&/^#?(?:$|(?:home|words|grammar|levels|vocab|morph|forms|plurals|verbs|train)(?:\/|$))/.test(location.hash);
 const cache=new Map();
 function load(key){
  if(!names.has(key))return Promise.resolve();
  if(!cache.has(key))cache.set(key,new Promise((ok,fail)=>{
   const s=document.createElement('script');s.async=false;s.src=names.get(key);
   s.onload=ok;s.onerror=()=>{cache.delete(key);fail(new Error(key))};document.head.append(s);
  }));
  return cache.get(key)
 }
 const batch=keys=>Promise.all(keys.map(load));
 function error(){
  const e=document.getElementById('main');e.removeAttribute('aria-busy');
  e.innerHTML='<div class="wrap boot-message">教材を開けませんでした。通信状態を確認してください。<br><button class="primary">再読み込み</button></div>';
  e.querySelector('button').onclick=()=>location.reload();
 }
 const useLite=lite();
 const first=[...names.keys()].filter(k=>!(useLite?[...full,...field]:compact).includes(k)&&!extra.includes(k));
 const quest=()=>location.hash.startsWith('#quest');
 if(quest())first.splice(first.indexOf('quest'),0,...extra);
 const boot=window.MasriBoot={light:useLite,readyQuest:quest(),error,
   needed:()=>boot.light&&!lite()||!boot.readyQuest&&quest(),
   expand(force=false){
    if(!boot.pending){
     const more=boot.light&&(force||!lite()),game=!boot.readyQuest&&quest();
     const items=more?[...full,...field]:[];
     if(game)items.push(...extra);
     boot.pending=batch(items).then(()=>{
      if(more){
       restoreMasriData(DATA);
       boot.light=false;
      }
      if(game)boot.readyQuest=true;
     }).finally(()=>{boot.pending=null});
    }
    return boot.pending
   }};
 batch(first).catch(error)
})();
