const courseNames=['初級・基礎','初級・形態論','中級・統語論'],readNames=['導入の15篇','初級実践編','中級実践編'];
const readLevel=i=>i<15?0:i<42?1:2;
const chapterOf=i=>Math.floor(i/18);
const levelTabs=(route,labels,selected)=>`<div class="courseTabs">${labels.map((title,i)=>`<a href="#${route}/${i}" ${selected===i?'aria-current="page"':''}>${title}</a>`).join('')}</div>`;
const listIndex=(base,all,track,completed)=>all.map((_,i)=>i).filter(i=>base(i)===track&&(!completed||completed.includes(i)));
function courseShelf(){
 return `<section class="studyShelf">${head('bible','文法と実践',link('grammar','文法早見表'+ic('next',16),'textBtn'))}<div class="trackGrid">${[
  ['初級','語形から文を読む','単語の末尾を手がかりに、誰が何をしたかを追います。','初級・形態論',1],
  ['中級','長い文の構造をつかむ','節を区切って主語と動詞を探し、原文を組み立て直します。','中級・統語論',2]
 ].map(([level,title,desc,t,k])=>`<article class="panel track"><div class="between"><span class="over">${level}　·　第${18*k+1}〜${18*(k+1)}課</span>${ic(k===1?'book':'stack',22)}</div><h3>${title}</h3><p>${desc}</p><div class="line">${link('lessons/'+k,t,'outline')}${link('read/'+k,readNames[k]+'　27篇')}</div></article>`).join('')}</div>
 <div class="studyLinks">${[['forms','活用・格変化','grid'],['corpus','全語形を検索','search'],['dictionary','全語彙辞典','book'],['listen','3つの発音を聴き比べる','audio'],['pitch','古典の高低アクセント','audio']].map(([to,t,k])=>link(to,ic(k,19)+t,'textBtn')).join('')}</div></section>`
}
function allLessons(){
 const g=idx, done=listIndex(chapterOf,LESSONS,g,S.done).length;
 const intro=['文字と発音から出発し、短い文の主語と動詞を見つけます。','格・数・人称・時制・態・法を、語幹と語尾の変化から見抜きます。','名詞句から節の入れ子まで。どの語がどこにかかるかを確かめます。'][g];
 return banner('レッスン',`全${LESSONS.length}課のうち ${S.done.length} 課を修了。どの課からでも学べます。`,link('grammar','文法早見表')+link('forms','活用・格変化'))+levelTabs('lessons',courseNames,g)+
 `<div class="between courseIntro"><span>${intro}</span><b>${done} / 18 課</b></div><div class="chapters">${label.slice(g*3,g*3+3).map((t,k)=>{const i=k+g*3;return `<section><div class="chapter"><small>第${i+1}章</small><h2>${t}</h2></div><div class="panel rowlist">${LESSONS.slice(i*6,i*6+6).map((l,n)=>row(i*6+n)).join('')}</div></section>`}).join('')}</div>
 <div class="between space">${link('read/'+g,readNames[g]+'を読む','primary')}${g<2?link('lessons/'+(g+1),courseNames[g+1]+'へ','outline'):link('guide','文法を調べる','outline')}</div>`
}
function readCourses(){
 const g=idx,ids=listIndex(readLevel,READINGS,g),n=ids.filter(i=>S.read.includes(i)).length;
 const intros=['短い聖句で、ギリシア語と日本語の語順を見比べます。','新約全27書から一つずつ。短い抜粋を一語ずつ読み、語形から意味を確かめます。','新約全27書から一つずつ。複雑な箇所を句や節に分けて、文の骨組みをつかみます。'];
 const group=(i,j,t)=>`<section class="bookSection"><h2>${t}</h2>${readList(ids.slice(i,j))}</section>`;
 return banner('聖書を読む','原文を読み、自分の訳を試してから解説を開きましょう。',link('dictionary','全語彙辞典')+link('guide','文法ガイド'))+
 levelTabs('read',readNames,g)+`<div class="between courseIntro"><span>${intros[g]}</span><b>読解済み　${n} / ${ids.length}</b></div>`+
 (g?`<div class="line bookjump"><label for="jumpBook">書名から開く</label><select id="jumpBook"><option value="">新約全27書</option>${ids.map(i=>`<option value="${i}">${esc(READINGS[i].ref)}${S.read.includes(i)?'　✓':''}</option>`).join('')}</select></div>`+group(0,5,'福音書と使徒言行録')+group(5,18,'パウロ書簡')+group(18,26,'ヘブライ人への手紙と公同書簡')+group(26,27,'ヨハネの黙示録'):readList(ids))
}
document.addEventListener('change',e=>{if(e.target.id==='jumpBook'&&e.target.value)location.hash='passage/'+e.target.value});
function syntaxDetail(r,i){
 const [g,,m,role,note]=r.words[i],items=g.match(/[\p{Script=Greek}\p{Mark}]+/gu)||[];
 return `<div class="wordExplain"><div class="between"><div><span class="form">${esc(role)}</span><h3>${gr(g)}　${esc(m)}</h3></div>${modes(g)}</div><p>${esc(note)}</p>
 <div class="line">${items.map(x=>link('dictionary/'+encodeURIComponent(x),gr(x)+ic('search',14),'outline')).join('')}</div><small class="muted">語を押すと辞書形と意味を検索できます。</small></div>`
}
function readPair(i){
 const g=readLevel(i);if(!g)return '';
 return `<div class="between pairJump">${link('passage/'+(g===1?i+27:i-27),'同じ書の'+readNames[3-g],'soft')}${link('guide','構文・文法を調べる','textBtn')}</div>`;
}
function lessonMap(step,i){
 if(!step.map)return '';
 return `<div class="analysisMap"><div class="between"><h3>${i<36?'語形を分けてみよう':'句と節のつながり'}</h3>${btn('mask','説明を隠す','textBtn','','aria-pressed="false"')}</div><div class="segments">${step.map.map(([g,m])=>`<div>${gr(g)}<span>${esc(m)}</span></div>`).join('')}</div></div>`
}
function miniTable(i,asGuide=false){
 const [title,desc,grid,ref]=HINTS[i];
 const main=`<p>${esc(desc)}</p><div class="scrollX"><table><thead><tr>${grid[0].map(x=>'<th scope="col">'+esc(x)+'</th>').join('')}</tr></thead><tbody>${grid.slice(1).map(row=>'<tr>'+row.map((x,k)=>!k?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div><div class="line">${ref!=null?btn('quickTable',FORMS[ref][0]+'の表','soft',ref):''}${asGuide?link('lesson/'+i,'第'+(i+1)+'課で練習','soft'):link('guide/'+i,'文法ガイド','textBtn')}${i===2?link('pitch','音の高さを聴く','soft'):''}${i>=3&&i<36?link('forms/'+([3,4,5,8,9,10,18,19,20,21,22,23].includes(i)?'n':'v'),'活用・格変化を練習','textBtn'):''}</div>`;
 return `<details class="lessonTable" ${asGuide?'open':''}><summary><span>早見表</span>${esc(title)}</summary>${main}</details>`
}
function fullTable(i,inline=false){
 const [t,n,...tables]=FORMS[i];
 return `<p>${n}</p>${tables.map(([h,...rows])=>`<div class="scrollX"><table><thead><tr>${h.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(([k,...vals])=>`<tr><th scope="row">${k}</th>${vals.map(x=>'<td>'+btn(inline?'listen':'gram',gr(x),'textBtn',x.replace(/[()]/g,''))+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`).join('')}`;
}
function dictionaryLinks(s){
 const item=encodeURIComponent(s);let kind=VERBS.some(x=>x[0]===s)?'v':NOUNS.some(x=>x[0]===s)?'n':'';
 return `<div class="line related">${link('dictionary/'+item,'全語彙辞典','textBtn')}${kind?link('forms/'+kind+'/'+item,kind==='v'?'全人称で練習':'格変化を練習','soft'):''}${PARSED.some(x=>x[1]===s)?link('corpus/'+item,'本文の語形','outline'):''}</div>`
}
const hashTerm=(i=1)=>{try{return decodeURIComponent(location.hash.split('/')[i]||'').slice(0,100)}catch{return ''}};
function formScreen(){
 return `<div class="readingPage">${back('grammar','文法早見表')}${banner('活用・格変化','動詞は人称と数、名詞は格と数で形を見比べます。',link('corpus','新約本文の全語形'))}${drills(hashTerm(),hashTerm(2))}<p class="smallnote">ここには規則を覚えるための練習用の形も載せています。新約で実際に確認できる形は「新約本文の全語形」で調べられます。命令法には一人称がありません。「〜しよう」には接続法を使います。</p></div>`
}
function sourceTerms(){
 return `<details class="smallnote credits"><summary>語彙と語形データの出典・利用条件</summary><p>J. K. Tauber 編 <a href="https://github.com/morphgnt/sblgnt" target="_blank" rel="noopener">MorphGNT: SBLGNT Edition</a> 6.12（2017）と <a href="https://github.com/morphgnt/morphological-lexicon" target="_blank" rel="noopener">Morphological Lexicon</a> を見出し語と形態別に集計し、日本語の語義・解説を加えました。語彙・形態データの改変部分は <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>。語形は Michael W. Holmes 編 <a href="https://github.com/Faithlife/SBLGNT" target="_blank" rel="noopener">The Greek New Testament: SBL Edition</a> © 2010 Society of Biblical Literature and Logos Bible Software（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>）に拠ります。異読や版により、読解編の表記と異なることがあります。</p></details>`
}
function corpusScreen(){
 return `<div class="wrapWide">${back('grammar','文法早見表')}${banner('新約本文の全語形','動詞1,853・名詞2,399見出しの出現形を、全27書から検索します。',link('forms','活用・格変化の練習')+link('dictionary','全語彙辞典'))}${corpus(hashTerm())}${sourceTerms()}</div>`
}
function studyNav(){
 return `<div class="studyLinks">${[['grammar','文法早見表','grid'],['guide','文法ガイド','book'],['forms','活用・格変化','cards'],['corpus','新約本文の全語形','search'],['dictionary','全語彙辞典','bible']].filter(x=>x[0]!==page).map(([to,t,k])=>link(to,ic(k,17)+t,'textBtn')).join('')}</div>`;
}
