(()=>{
const pos={RA:'冠詞','C-':'接続詞','D-':'副詞',RP:'人称代名詞','A-':'形容詞','P-':'前置詞','V-':'動詞','X-':'小辞',RR:'関係代名詞',RD:'指示代名詞','N-':'名詞',RI:'疑問・不定代名詞','I-':'間投詞'};
const slugs='matthew mark luke john acts romans 1_corinthians 2_corinthians galatians ephesians philippians colossians 1_thessalonians 2_thessalonians 1_timothy 2_timothy titus philemon hebrews james 1_peter 2_peter 1_john 2_john 3_john jude revelation'.split(' ');
const key=x=>norm(x.normalize('NFKC')).replace(/[’'’()·.,;;·!?]/g,'').replace(/ch/g,'kh');
const kinds=[{M:'男性',F:'女性',N:'中性'},{S:'単数',P:'複数'},{N:'主格',G:'属格',D:'与格',A:'対格',V:'呼格'},{C:'比較級',S:'最上級'}];
const explain=x=>[pos[x.slice(0,2)],...[8,7,6,9].map((i,k)=>kinds[k][x[i]])].filter(Boolean).join('・');
const fmt=n=>n.toLocaleString('ja-JP');
const first=ref=>{const b=Math.floor(ref/10000),c=Math.floor(ref/100)%100,v=ref%100;return `<a href="https://biblehub.com/text/${slugs[b-1]}/${c}-${v}.htm" target="_blank" rel="noopener" title="別タブで本文と語形を見る">${READINGS[14+b].book} ${c}:${v}</a>`};
let index,rows,order='freq',at=0,search='',category='',only=false;
const size=24;
function init(){
 const reg=new Map(),rest=new Map();
 for(const [type,w,list] of [...PARSED,...RESTFORMS]){
  if(type==='!')rest.set(w,list);
  if(!reg.has(w))reg.set(w,[]);
  for(const [x,,,,vs] of list)reg.get(w).push(x,...(vs||[]))
 }
 index=WORDS.map(([w,n,p,f,jp],i)=>({w,n,p,f,jp,i,q:key(w),tr:pron(w).tr,mean:key(jp),r:rest.get(w),forms:[...new Set((reg.get(w)||[]).map(key))]}));
 for(const a of index)a.roman=key(a.tr)
}
function filtered(){
 const term=key(search.trim()),seen=S.vocab||[];
 rows=index.filter(e=>(!category||e.p[category])&&(!only||seen.includes(e.w))&&(!term||e.q.includes(term)||e.roman.includes(term)||e.mean.includes(term)||e.forms.includes(term)));
 const rank=e=>!term?0:e.q===term||e.roman===term?0:e.forms.includes(term)?1:2;
 if(order==='abc'||term)rows.sort((a,b)=>rank(a)-rank(b)||(order==='abc'?a.w.localeCompare(b.w,'el'):a.i-b.i));
 at=Math.max(0,Math.min(at,Math.ceil(rows.length/size)-1));
}
function pager(){
 return `<div class="line bookPager">${btn('pg','前へ','outline',-1,at===0?'disabled':'')}<span>${at+1} / ${Math.max(1,Math.ceil(rows.length/size))}</span>${btn('pg','次へ','outline',1,(at+1)*size>=rows.length?'disabled':'')}</div>`;
}
const fav=e=>btn('dictsave',ic('bookmark',21,(S.vocab||[]).includes(e.w)),'circle mark',e.i,titleAttr((S.vocab||[]).includes(e.w)?'保存を解除':'この語を保存')+' aria-pressed="'+(S.vocab||[]).includes(e.w)+'"');
function entry(e){
 const major=e.p['V-']||e.p['N-'], target=encodeURIComponent(e.w), drill=VERBS.some(x=>x[0]===e.w)?'v':NOUNS.some(x=>x[0]===e.w)?'n':'';
 return `<div class="lexDetail"><div class="line">${fav(e)}<small>初出　${first(e.f)}</small>${hasClip(e.w)?modes(e.w):''}</div><div class="readLine">${readingLine(spoken(e.w))}</div>
 <p class="line">${Object.entries(e.p).map(([p,n])=>link('guide/'+encodeURIComponent(pos[p]),pos[p]+'　'+fmt(n)+'回','soft')).join('')}${major?link('corpus/'+target,'本文の全語形','outline'):''}${drill?link('forms/'+drill+'/'+target,'変化表で練習','outline'):''}</p>
 ${e.r?`<div class="minorForms">${e.r.map(([w,tag,n,f,variants])=>`<div><b>${gr(w)}</b><span>${explain(tag)}　${fmt(n)}回</span><small>${first(f)}</small></div>`).join('')}</div>`:''}</div>`
}
function fill(){
 filtered();
 if(!rows.length)return `<div class="panel pad"><h2>${only?'保存した語がありません':'一致する語がありません'}</h2><p>${only?'見出しを開き、しおりを押すとここに集まります。':'アクセントを省くか、短い綴りで試してください。'}</p>${btn('resetDic','全語に戻る','outline')}</div>`;
 return `<div class="between lexNav"><strong>${fmt(rows.length)} 語</strong>${pager()}</div><div class="panel dictionaryRows">${rows.slice(at*size,at*size+size).map((e,i)=>`<details data-dict="${e.i}" ${i===0&&search.trim()&&at===0?'open':''}><summary><span>${gr(e.w)}<small>${esc(e.tr)}</small></span><span><small>${Object.keys(e.p).map(t=>pos[t]).join('・')}</small>${esc(e.jp)}</span><span>${fmt(e.n)}回</span></summary>${entry(e)}</details>`).join('')}</div>${pager()}`
}
window.dictionaryScreen=()=>{
 if(!index)init();
 const name=hashTerm();
 if(name&&search!==name){search=name;category='';only=false;at=0}
 return `<div class="readingPage">${banner('新約全語彙辞典','全27書の5,461見出しを収録。見出しを押すと、語形や初出箇所を調べられます。',link('words','基本の130語'))}${studyNav()}
 <div class="lexFilters"><input type="search" id="dictq" placeholder="ギリシア語・変化形・翻字・日本語" value="${esc(search)}" aria-label="全語彙を検索">
 <select id="dictp" aria-label="品詞を絞る"><option value="">全品詞</option>${Object.entries(pos).map(([k,t])=>`<option value="${k}" ${k===category?'selected':''}>${t}</option>`).join('')}</select><select id="dicto" aria-label="並び順"><option value="freq">頻度順</option><option value="abc" ${order==='abc'?'selected':''}>字母順</option></select>
 ${btn('onlyDic','保存した語','smallbtn','',`aria-pressed="${only}"`)}</div>
 <p class="smallnote">MorphGNT の辞書形を基準にまとめた学習用の基本義です。文脈による訳し分けは読解編を参照してください。音声は収録済みの語に付きます。</p>
 <section id="dictRows">${fill()}</section>${sourceTerms()}</div>`
};
function update(reset=true){if(reset)at=0;$('#dictRows').innerHTML=fill()}
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='dictq'){search=t.value;update()}
 if(t.id==='dictp'){category=t.value;update()}
 if(t.id==='dicto'){order=t.value;update()}
});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b)return;let {act,val}=b.dataset;
 if(act==='pg'){at+=+val;update(false);$('#dictRows').scrollIntoView({block:'start'})}
 if(act==='onlyDic'){only=!only;b.setAttribute('aria-pressed',String(only));update()}
 if(act==='dictsave'){const w=index[+val],s=S.vocab||[];S.vocab=s.includes(w.w)?s.filter(x=>x!==w.w):[w.w,...s];store();if(only)update(false);else b.outerHTML=fav(w)}
 if(act==='resetDic'){only=false;category='';search='';at=0;history.replaceState(null,'','#dictionary');render()}
});
})();
