// Browse attested forms. The data script and the shared view helpers are read only on first use.
(() => {
 'use strict';
 const fields=[
   {'1':'1人称','2':'2人称','3':'3人称'},
   {P:'現在',I:'未完了過去',F:'未来',A:'アオリスト',X:'完了',Y:'過去完了'},
   {A:'能動態',M:'中動態',P:'受動態'},
   {I:'直説法',S:'接続法',D:'命令法',O:'願望法（希求法）',N:'不定詞',P:'分詞'},
   {N:'主格',G:'属格',D:'与格',A:'対格',V:'呼格'},
   {S:'単数',P:'複数'},
   {M:'男性',F:'女性',N:'中性'},
   {C:'比較級',S:'最上級'}
 ];
 const fieldNames=['人称','時制','態','法・準動詞','格','数','性','級'];
 const pos={v:'動詞',n:'名詞'};
 const slugs='matthew mark luke john acts romans 1_corinthians 2_corinthians galatians ephesians philippians colossians 1_thessalonians 2_thessalonians 1_timothy 2_timothy titus philemon hebrews james 1_peter 2_peter 1_john 2_john 3_john jude revelation'.split(' ');
 const limit=18;
 let entries,selected=null,search='',kind='',ordering='frequency',pageIndex=0;
 let filters={},practice=false,matchingOnly=false;
 const fmt=n=>n.toLocaleString('ja-JP');
 const tr=s=>pron(s).tr;
 const fold=s=>s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/ς/g,'σ').replace(/[()’'\s]/g,'').replace(/ch/g,'kh').replace(/y/g,'u');
 // A search-only romanization, folded like pron(...).tr but without syllabifying 20,000 words.
 const letters='αβγδεζηθικλμνξοπρστυφχψω',latinKeys='a b g d e z e th i k l m n x o p r s t u ph kh ps o'.split(' ');
 function roman(s){
   return s.normalize('NFD').toLowerCase().replace(/\u0345/g,'ι').replace(/\u0314/g,'H')
     .replace(/\p{M}/gu,'').replace(/ς/g,'σ').replace(/[()’'\s]/g,'')
     .replace(/^ρH/,'rh').replace(/^([^H]*)H/,'h$1').replace(/γ(?=[γκξχ])/g,'n')
     .replace(/[α-ω]/g,c=>latinKeys[letters.indexOf(c)]);
 }
 const sum=rows=>rows.reduce((n,row)=>n+row[2],0);
 const panel=()=>document.getElementById('mg-corpus');
 const linkFor=l=>'#corpus/'+encodeURIComponent(l);
 const makeBtn=(action,t,attrs='',cls='soft')=>`<button type="button" class="${cls}" data-mg="${action}" ${attrs}>${t}</button>`;
 const choose=(label,items,selected,attr)=>`<select aria-label="${esc(label)}" ${attr}>${items.map(([key,t])=>`<option value="${esc(key)}"${key===selected?' selected':''}>${esc(t)}</option>`).join('')}</select>`;
 const morph=tag=>[1,2,3,0,6,5,4,7].map(i=>fields[i][tag[i]]).filter(Boolean).join('・');
 function verse(code){
   const book=Math.trunc(code/10000),chapter=Math.trunc(code/100)%100,v=code%100;
   const name=READINGS[14+book]?.book||slugs[book-1];
   return `<a class="mg-ref" href="https://biblehub.com/texts/${slugs[book-1]}/${chapter}-${v}.htm" target="_blank" rel="noopener" title="Bible Hub でギリシア語本文を確認（別タブ）">${esc(name)} ${chapter}:${v} ↗</a>`;
 }
 function initialize(){
   const glosses=new Map(WORDS.map(([l,,,,m])=>[l,m]));
   const collator=new Intl.Collator('el',{sensitivity:'base'});
   entries=PARSED.map(([type,lemma,rows])=>({
     type,lemma,rows,total:sum(rows),gloss:glosses.get(lemma)||'',
     norm:fold(lemma), forms:rows.map(([w,,,,variants])=>[...new Set([w,...(variants||[])].map(fold))])
   })).sort((a,b)=>collator.compare(a.lemma,b.lemma));
   entries.forEach((e,i)=>e.alpha=i);
 }
 // Defer Romanization until a learner actually searches in Latin letters.
 function romanIndex(e){
   if(e.roman)return;
   e.roman=roman(e.lemma);
   e.romanForms=e.rows.map(([s,,,,variants])=>{
     const keys=[roman(s)];
     for(const v of (variants||[]))if(fold(s)!==fold(v))keys.push(roman(v));
     return [...new Set(keys)];
   });
 }
 function getHits(e,q){
   const latin=/[a-z]/.test(q);
   if(latin)romanIndex(e);
   const head=latin?e.roman:e.norm,forms=latin?e.romanForms:e.forms;
   const exact=[],partial=[];
   for(let i=0;i<forms.length;i++){
     if(forms[i].includes(q))exact.push(i);
     else if(forms[i].some(k=>k.includes(q)))partial.push(i);
   }
   const rank=head===q?0:exact.length?1:head.startsWith(q)?2:head.includes(q)?3:partial.length?4:5;
   return {rank,hits:exact.length?exact:partial};
 }
 function results(){
   const q=fold(search),rows=[];
   for(const e of entries){
     if(kind&&e.type!==kind)continue;
     const match=q?getHits(e,q):{rank:0,hits:[]};
     if(match.rank<5)rows.push({e,...match});
   }
   rows.sort((a,b)=>a.rank-b.rank||(ordering==='frequency'?b.e.total-a.e.total:0)||a.e.alpha-b.e.alpha);
   const pages=Math.ceil(rows.length/limit);
   pageIndex=Math.max(0,Math.min(pageIndex,pages-1));
   const start=pageIndex*limit,end=Math.min(rows.length,start+limit);
   if(!rows.length)return `<div class="mg-empty"><strong role="status">該当する見出し語がありません。</strong><p>語尾を短くするか、品詞を「すべて」にしてみましょう。</p>${makeBtn('reset','検索条件をクリア')}</div>`;
   const total=rows.reduce((n,r)=>n+r.e.total,0);
   const status=`<div class="mg-status" role="status"><strong>${fmt(rows.length)} 見出し語</strong>　${fmt(start+1)}〜${fmt(end)} を表示${q?'':'　延べ '+fmt(total)+' 語'}</div>`;
   const cards=rows.slice(start,end).map(({e,hits,rank})=>{
     const matches=rank!==0&&hits.length?[...new Set(hits.map(i=>e.rows[i][0]))]:[];
     return `<a class="mg-entry" href="${linkFor(e.lemma)}"><span class="mg-lead"><span class="mg-pos">${pos[e.type]}</span><span>${fmt(e.total)} 回</span></span>
        <span class="mg-name">${gr(e.lemma)}${ic('next',17)}</span>
        <span class="mg-hint">${esc(tr(e.lemma))}${e.gloss?'　'+esc(e.gloss):''}</span>
        ${matches.length?`<span class="mg-found">一致　${gr(matches.slice(0,2).join('、'))}${matches.length>2?' ほか':''}</span>`:''}</a>`;
   }).join('');
   const pagesMenu=pages>1?`<div class="mg-paging">
     ${makeBtn('prev',ic('prev',15)+'前へ',pageIndex===0?'disabled':'','outline')}
     ${choose('ページを選ぶ',Array.from({length:pages},(_,i)=>[String(i),(i+1)+' / '+pages]),String(pageIndex),'id="mg-page"')}
     ${makeBtn('next','次へ'+ic('next',15),pageIndex+1>=pages?'disabled':'','outline')}</div>`:'';
   return status+'<div class="mg-grid">'+cards+'</div>'+pagesMenu;
 }
 function browse(){
   const examples=['λόγος','λύω','ἦλθον','πατρός','eipen'];
   return `<div class="mg-search panel">
     <label for="mg-q">辞書形・本文の語形から探す</label>
     <div class="mg-tools">
       <div class="mg-input">${ic('search',20)}<input type="search" id="mg-q" placeholder="例　λόγος、λογου、logos" value="${esc(search)}" autocomplete="off" spellcheck="false" autocapitalize="off"></div>
       ${choose('品詞',[['','すべての品詞'],['v','動詞'],['n','名詞']],kind,'id="mg-kind"')}
       ${choose('並び順',[['frequency','頻度順'],['alpha','字母順']],ordering,'id="mg-sort"')}
     </div>
     <div class="mg-try"><small>検索例</small>${examples.map(s=>makeBtn('example',gr(s),'data-example="'+s+'"','mg-example')).join('')}</div>
     <small>アクセントや気息記号は省略できます。語形の一部や翻字でも検索できます。</small>
   </div><div id="mg-results" tabindex="-1">${results()}</div>`;
 }
 function panelFilters(e){
   const controls=(e.type==='v'?[1,2,3,0,6,5,4]:[6,5,4]).map(k=>{
     const values=Object.entries(fields[k]).filter(([code])=>e.rows.some(row=>row[1][k]===code));
     if(!values.length)return '';
     const label=fieldNames[k];
     return choose(label,[['',label+'（全て）'],...values],filters[k]||'',`data-field="${k}"`);
   }).join('');
   const toggle=selected.hits.length?`<label><input type="checkbox" id="mg-matching" ${matchingOnly?'checked':''}> 検索に一致した語形だけ</label>`:'';
   return `<div class="mg-filters">${controls}${makeBtn('unfilter','絞り込みを解除','','textBtn')}</div>
     <div class="mg-switches"><label><input id="mg-practice" type="checkbox" ${practice?'checked':''}> 語形の解答を隠して練習</label>${toggle}</div>`;
 }
 function sortRows(a,b){
   if(a.hit!==b.hit)return b.hit-a.hit;
   for(const i of [3,1,2,6,5,0,4]){
     const order=Object.keys(fields[i]);
     const d=order.indexOf(a.row[1][i])-order.indexOf(b.row[1][i]);
     if(d)return d;
   }
   return a.row[3]-b.row[3];
 }
 function formsList(){
   const {e,hits}=selected;
   const rows=e.rows.map((row,index)=>({row,index,hit:hits.includes(index)})).filter(({row,hit})=>
     (!matchingOnly||hit)&&Object.entries(filters).every(([k,code])=>!code||row[1][k]===code)
   ).sort(sortRows);
   if(!rows.length)return `<div class="mg-empty" role="status">この組み合わせの用例はありません。<div>${makeBtn('unfilter','絞り込みを解除')}</div></div>`;
   return `<div class="mg-status" role="status">${rows.length} 件の解析　計 ${fmt(sum(rows.map(x=>x.row)))} 回</div>
   <div class="mg-list panel"><div class="mg-row mg-head" aria-hidden="true"><span>正規化した語形</span><span>語形の解析</span><span>出現回数・初出</span></div>${rows.map(({row:[surface,tag,n,bcv,variants],hit})=>{
     const extra=variants?.length?`<span class="mg-alt">本文の別表記　${gr(variants.join('、'))}</span>`:'';
     const info=`<span class="mg-parse">${morph(tag)}</span>`;
     const answer=practice?`<details><summary><span class="mg-show">解答を見る</span><span class="mg-hide">解答を隠す</span><span class="sr">${gr(surface)}</span></summary>${info}</details>`:info;
     return `<div class="mg-row${hit?' mg-hit':''}"><div class="mg-surface">${gr(surface)}<span class="mg-hint">${esc(tr(surface))}</span>${extra}</div>
     <div class="mg-analysis">${answer}</div><div class="mg-count"><b>${fmt(n)} 回</b>${verse(bcv)}</div></div>`;
   }).join('')}</div>`;
 }
 function detail(e){
   return `<div class="mg-detail">
     <a class="textBtn" href="#corpus">${ic('prev',16)}見出し語の一覧に戻る</a>
     <div class="mg-info"><span class="mg-pos">${pos[e.type]}</span><h2>${gr(e.lemma)}</h2><span class="mg-hint">${esc(tr(e.lemma))}</span>${e.gloss?'<b>'+esc(e.gloss)+'</b>':''}</div>
     <p class="muted">同じ綴りでも文法上の働きが異なる場合は行を分けています。章節を押すと別タブで本文を確認できます。</p>
     <div id="mg-options">${panelFilters(e)}</div>
     <div id="mg-forms">${formsList()}</div>
   </div>`;
 }
 window.corpus=function corpus(lemma=''){
   if(!entries)initialize();
   const e=lemma&&entries.find(x=>x.lemma.normalize('NFC')===lemma.normalize('NFC'));
   if(e){
     if(e!==selected?.e){
       const match=search?getHits(e,fold(search)):null;
       selected={e,hits:match&&match.rank!==0?match.hits:[]};
       filters={};matchingOnly=false;practice=false;
     }
   }else{
     selected=null;
     if(lemma){search=lemma;kind='';pageIndex=0}
   }
   return `<section id="mg-corpus" aria-label="新約の語形を検索">${e?detail(e):browse()}</section>`;
 };
 function updateList(move){
   const result=panel().querySelector('#mg-results');
   result.innerHTML=results();
   if(move){result.focus({preventScroll:true});result.scrollIntoView({block:'start'})}
 }
 function updateForms(){
   panel().querySelector('#mg-forms').innerHTML=formsList();
 }
 document.addEventListener('input',event=>{
   const input=event.target;
   if(input.id!=='mg-q'||!input.closest('#mg-corpus'))return;
   search=input.value;pageIndex=0;updateList(false);
 });
 document.addEventListener('change',event=>{
   const x=event.target;
   if(!x.closest('#mg-corpus'))return;
   if(x.id==='mg-page'){pageIndex=Number(x.value);updateList(true)}
   if(x.id==='mg-kind'||x.id==='mg-sort'){
     if(x.id==='mg-kind')kind=x.value;else ordering=x.value;
     pageIndex=0;updateList(false);
   }
   if(x.dataset.field!==undefined){filters[x.dataset.field]=x.value;updateForms()}
   if(x.id==='mg-practice'){practice=x.checked;updateForms()}
   if(x.id==='mg-matching'){matchingOnly=x.checked;updateForms()}
 });
 document.addEventListener('click',event=>{
   const b=event.target.closest('#mg-corpus [data-mg]');
   if(!b)return;
   const k=b.dataset.mg;
   if(k==='prev'||k==='next'){pageIndex+=k==='next'?1:-1;updateList(true)}
   if(k==='reset'||k==='example'){
     kind='';search=b.dataset.example||'';pageIndex=0;
     const input=panel().querySelector('#mg-q');
     input.value=search;panel().querySelector('#mg-kind').value='';
     updateList(false);if(k==='reset')input.focus();
   }
   if(k==='unfilter'){
     filters={};matchingOnly=false;
     panel().querySelector('#mg-options').innerHTML=panelFilters(selected.e);
     updateForms();panel().querySelector('[data-mg="unfilter"]').focus({preventScroll:true});
   }
 });
})();
