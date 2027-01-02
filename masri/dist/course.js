
const {chapters,collections,forms}=DATA;
const actor=['私','あなた〈男〉','あなた〈女〉','彼','彼女','私たち','皆さん','彼ら'];
const formCards=forms.flatMap((t,i)=>t.ar.map((ar,j)=>({ar,lat:t.lat[j],ja:t.pattern.replace('〜',actor[j]),id:`f${i}-${j}`,tag:'活用表・'+t.title,memo:t.note,form:i,person:j})));
const grammarCards=lessons=>lessons.flatMap((lesson,i)=>lesson.examples.map((c,j)=>({...c,id:`g${i}-${j}`,tag:lesson.title,memo:lesson.hook,grammarNo:i})));
const usageCards=grammarCards(DATA.grammar);
const chapterOf=i=>chapters.find(c=>i>=c.start&&i<c.start+c.size);
const courseNext=()=>{const i=grammar.findIndex((_,j)=>!state.grammar.includes(j));return i===-1?0:i};
const lessonList=c=>Array.from({length:c.size},(_,k)=>k+c.start);
const doneIn=c=>lessonList(c).filter(i=>state.grammar.includes(i)).length;
let unseenOnly=false,grammarTerm='',range=-1,wordPage=0;
const pageSize=24;
// Stable IDs are shared by the grammar index, audio, practice and saved cards.
const corePath=[
 ['文の骨格','出身や名前を伝え、相手にも尋ねてみましょう。',[[0,'主語と述語・所有・指示・疑問'],[4,'習慣と依頼・時制・否定']]],
 ['名詞と形容詞','「古い本」と「本は古い」を言い分け、形容詞の形を名詞に合わせます。',[[8,'定冠詞・性と一致'],[13,'双数・複数と一致'],[18,'所有と連語'],[21,'色・所属・比較']]],
 ['人称と前置詞','同じ「私」が、主語・所有者・目的語になるとどう変わるかを比べます。',[[25,'代名詞と人称接尾辞'],[31,'存在・所有・同伴'],[34,'前置詞と場所・再帰表現']]],
 ['動詞のしくみ','同じ動詞を、人や時を変えて言い直します。次に分詞や派生形を聞き分けます。',[[38,'完了形・未完了形・未来'],[43,'命令・禁止・否定と過去の習慣'],[47,'分詞と動名詞'],[50,'派生形と態'],[53,'語根と活用の変化']]],
 ['意志・可能・必要','したいこと、必要なこと、できることを言い分け、相手に提案します。',[[58,'願望・義務・能力と提案'],[62,'時間と数量の表現']]],
 ['数と時刻','個数によって名詞の形を替え、金額や待ち合わせの時刻を確かめます。',[[64,'数詞と名詞の組み合わせ'],[69,'金額・分数・順序'],[72,'時刻・日付・年齢と回数']]],
 ['複文と談話','二つの文をつなぎ、誰のことか、どんな条件で起こるのかを説明します。',[[76,'並列・疑問と引用'],[81,'関係節'],[84,'時間・条件・理由と譲歩'],[90,'話題と焦点・会話の進め方']]],
 ['会話の中の文法','誰が何をしたのか、いつの状態かを、否定や時制を組み合わせて伝えます。',[[94,'所有・状態と存在'],[97,'目的語と否定'],[99,'動作と状態・一般的な人称'],[103,'目的・変化・過去の時間関係']]]
];
// A concrete place to reuse each rule, with a return path to the source rule.
const grammarLinks=[
 [0,112],[1,122],[2,114],[3,116],[4,165],[5,166],[6,108],[7,124],
 [8,117],[11,113],[13,139],[18,131],[23,163],[26,143],[30,156],[31,123],[36,129],
 [42,141],[45,149],[46,160],[58,118],[59,128],[61,144],[62,138],[63,181],
 [64,125],[69,130],[72,140],[77,120],[79,145],[80,183],[84,141],[85,142],[86,169],
 [87,162],[88,172],[89,168],[90,178],[91,179],[92,181],[97,156],[99,159],[105,160]
];
function gTransfer(i){
 const target=grammarLinks.find(pair=>pair.includes(i));
 if(!target)return '';
 const j=target[0]===i?target[1]:target[0];
 return link('grammar/'+j,ic('book',17)+(j>=coreSize?'会話で使う':'文法を確認')+'　'+grammar[j].title,'g-transfer')
}
const introTerms=['人称代名詞と前置詞述語','所有接尾辞','指示詞','疑問詞','習慣の b- 形','依頼と未完了形','過去・現在・未来','否定'];
const coreSize=chapters[corePath.length].start;
const chapterName=n=>corePath[n]?.[0]||chapters[n].title;
const chapterId=i=>chapters.indexOf(chapterOf(i));
const chapterUrl=n=>'grammar/chapter/'+n;
const earUrl=n=>'grammar/listen/'+n;
const courseSlot=i=>corePath[chapterId(i)]?.[2].filter(([start])=>start<=i).at(-1)?.[1]||chapterOf(i).title;
const coreDone=()=>state.grammar.filter(i=>i<coreSize).length;
const nextIn=n=>lessonList(chapters[n]).find(i=>!state.grammar.includes(i))??chapters[n].start;
function resumeGrammar(){
 const i=state.grammarAt;
 if(Number.isInteger(i)&&grammar[i]){
  if(!state.grammar.includes(i))return i;
  const end=i<coreSize?coreSize:grammar.length;
  for(let j=i+1;j<end;j++)if(!state.grammar.includes(j))return j;
 }
 return courseNext()
}
function grammarProgress(n){
 const c=chapters[n],a=doneIn(c);
 return `<span class="g-progress">${a===c.size?ic('check',16):''}${a} / ${c.size} 課${bar(a,c.size)}</span>`
}
function gReference(){
 return `<details class="g-reference"><summary>${ic('list',18)}活用表・参考資料</summary><div>${link('forms','人称別の活用表','sidelink')}${link('verbs','動詞活用一覧','sidelink')}${link('plurals','不規則複数形','sidelink')}${link('levels','レベル別の語彙と練習','sidelink')}${btn('guide','表記と参考資料','sidelink')}</div></details>`
}
let selectedChapter=0;
function rememberGrammarFilters(){
 const hash='#'+chapterUrl(selectedChapter);
 history.replaceState({grammarSearch:grammarTerm,unseenOnly},'',hash);
}
function courseMenu(n=chapterId(resumeGrammar())){
 if(!Number.isInteger(n)||!chapters[n])n=0;
 selectedChapter=n;
 const filters=typeof history==='undefined'?null:history.state;
 unseenOnly=!!filters?.unseenOnly;grammarTerm=filters?.grammarSearch||'';
 const i=resumeGrammar(),k=chapterId(i),complete=state.grammar.length===grammar.length;
 return `<div class="g-pagehead"><h1>文法を学ぶ</h1>${gReference()}</div>
 <section class="g-resume"><div class="grow"><div class="over">${complete?'もう一度':i===state.grammarAt?'前回の続き':state.grammar.length?'次のレッスン':'ここからスタート'}　·　第${k+1}章　${chapterName(k)}</div>
 <h2>第${i+1}課　${grammar[i].title}</h2><p>${grammar[i].pattern}</p></div>
 <div class="g-resumeActions">${link('grammar/'+i,ic('play',15)+(complete?'復習する':state.grammar.length||Number.isInteger(state.grammarAt)?'続きから学ぶ':'第1課を始める'))}<small>${state.grammar.length} / ${grammar.length} 課を完了</small></div></section>
 <div class="g-tools"><label class="search">${ic('search',19)}<input type="search" id="gramQuery" value="${esc(grammarTerm)}" placeholder="全${grammar.length}課を検索" aria-label="全課の文法・例文を検索"></label>
 ${btn('notDone','未習のみ','outline',`aria-pressed="${unseenOnly}"`)}</div><div id="courseList">${courseList()}</div>`
}
function gLessonRow(i){
 const done=state.grammar.includes(i),g=grammar[i];
 return `<a class="g-row" href="#grammar/${i}"><span class="g-num">${pad(i+1)}</span><span class="grow"><b>${g.title}</b><small>${introTerms[i]?introTerms[i]+'　·　':''}${g.pattern}</small></span><span class="g-status ${done?'finished':''}" aria-label="${done?'学習済み':'この課を開く'}">${ic(done?'check':'play',done?17:12)}</span></a>`
}
let grammarIndex;
function gSearch(term){
 const key=normalize(term);
 grammarIndex??=grammar.map((t,i)=>{
  const c=chapterOf(i),n=chapterId(i);
  const raw=[tierName(c),chapterName(n),c.title,introTerms[i],t.title,t.pattern,t.explanation,t.drill.why,...t.examples.flatMap(e=>[e.ar,e.ja,e.lat,Kana.plain(e.lat)])].join('|');
  return {raw,key:normalize(raw)}
 });
 const byNumber=term.match(/^(?:第)?(\d+)(?:課)?$/);
 const ids=grammarIndex.flatMap((s,i)=>{
  if(unseenOnly&&state.grammar.includes(i))return [];
  return (byNumber?+byNumber[1]===i+1:key?s.key.includes(key):s.raw.includes(term))?[i]:[]
 });
 const direct=ids.filter(i=>[grammar[i].title,introTerms[i]].filter(Boolean).some(t=>key?normalize(t).includes(key):t.includes(term)));
 const chaptersByRelevance=chapters.map((c,n)=>n).sort((a,b)=>Number(direct.some(i=>chapterId(i)===b))-Number(direct.some(i=>chapterId(i)===a)));
 return `<div class="g-results"><div class="g-split"><b role="status">検索結果　${ids.length} 課</b>${btn('gReset','目次に戻る','textbtn')}</div>
 ${ids.length?chaptersByRelevance.map(n=>{
 const matches=ids.filter(i=>chapterId(i)===n).sort((a,b)=>Number(direct.includes(b))-Number(direct.includes(a)));
 return matches.length?`<section class="panel"><h2 class="g-sub">第${n+1}章　${chapterName(n)}</h2>${matches.map(gLessonRow).join('')}</section>`:''
 }).join(''):'<p class="panel">該当する課がありません。検索語や「未習のみ」を変えてください。</p>'}</div>`
}
function gTestLink(n){
 const score=state.grammarListening?.[n];
 return link(earUrl(n),ic('phones',18)+'章末の聞き取り'+(score!=null?'　最高 '+score+'/3':'　3問'),'outline')
}
function courseList(){
 const term=grammarTerm.trim();
 if(term)return gSearch(term);
 const n=selectedChapter,c=chapters[n],base=n<corePath.length;
 const route=chapters.map((_,j)=>j).filter(j=>(j<corePath.length)===base);
 const tabs=[[0,'体系文法',coreDone(),coreSize],[corePath.length,'レベル別実践',state.grammar.length-coreDone(),grammar.length-coreSize]];
 const blocks=corePath[n]?.[2]||[[c.start,'この章のレッスン']];
 const list=blocks.map(([start,label],k)=>{
  const ids=lessonList(c).filter(i=>i>=start&&i<(blocks[k+1]?.[0]??Infinity)&&(!unseenOnly||!state.grammar.includes(i)));
  return ids.length?`<section><h3 class="g-sub">${label}</h3>${ids.map(gLessonRow).join('')}</section>`:''
 }).join('');
 return `<div class="g-browser"><div class="g-sidebar">
 <div class="g-tabs">${tabs.map(([j,label,num,total])=>`<a href="#${chapterUrl(j)}" ${(j===0)===base?'aria-current="true"':''}>${label}<small>${num} / ${total} 課</small></a>`).join('')}</div>
 <div class="g-selector"><select id="gChapter" aria-label="章を選択">${route.map(j=>`<option value="${j}" ${j===n?'selected':''}>第${j+1}章　${base?'':tierName(chapters[j])+'　'}${chapterName(j)}</option>`).join('')}</select></div>
 <div class="g-chapters">${route.map(j=>`${!base&&!chapters[j].unit?'<h3>'+tierName(chapters[j])+'</h3>':''}<a href="#${chapterUrl(j)}" ${j===n?'aria-current="page"':''}><span>${pad(j+1)}</span><b>${chapterName(j)}</b><small>${doneIn(chapters[j])} / ${chapters[j].size}</small></a>`).join('')}</div>
 </div><section class="panel g-outline" aria-labelledby="g-title">
 <div class="g-describe"><div class="g-split"><div class="over">${base?'体系文法':tierName(c)}　·　第${n+1}章</div>${grammarProgress(n)}</div>
 <h2 id="g-title" tabindex="-1">${chapterName(n)}</h2><p>${corePath[n]?.[1]||c.description}</p>
 <div class="line">${link('grammar/'+nextIn(n),ic('play',14)+(doneIn(c)===c.size?'この章を復習':doneIn(c)?'この章の続き':'この章を始める'),'primary')}${base?gTestLink(n):link(unitPath(c),'語彙と章末練習','outline')}${link('grammar/games/'+n,ic('target',17)+'テスト・暗記ゲーム','textbtn gp-shortcut')}</div></div>
 ${list||'<p class="g-empty">この章の語順問題はすべて正解しました。「未習のみ」を外すと復習できます。</p>'}
 <div class="g-pager">${n?link(chapterUrl(n-1),'前の章','textbtn'):''}${chapters[n+1]?link(chapterUrl(n+1),n===corePath.length-1?'レベル別実践へ':'次の章　'+chapterName(n+1),'textbtn'):link('review','復習へ','textbtn')}</div>
 </section></div>`
}
function withinChapter(i){
 const c=chapterOf(i),n=chapterId(i);
 return `<aside class="panel courseSide"><div class="chapterHead">${link(chapterUrl(n),ic('list',17)+'文法の目次','textbtn')}<strong>第${n+1}章　${chapterName(n)}</strong>${grammarProgress(n)}</div>
 <div class="courseSelect">${lessonList(c).map(j=>`<a href="#grammar/${j}" ${i===j?'class="now" aria-current="step"':''}><span>${pad(j+1)}</span>${grammar[j].title}${state.grammar.includes(j)?ic('check',16):''}</a>`).join('')}</div>
 <div class="g-selector"><select id="gLesson" aria-label="この章の課を選択">${lessonList(c).map(j=>`<option value="${j}" ${j===i?'selected':''}>第${j+1}課　${grammar[j].title}</option>`).join('')}</select></div></aside>`
}
function relatedForms(i){
 const c=chapterOf(i),f=({0:0,1:1,4:6,5:7,6:5,25:0,27:1,28:1,29:4,30:4,32:3,33:2,38:5,39:5,40:6,41:7,42:8,44:7,46:9,54:10,58:11,59:7,61:7,94:3,95:9,96:9,98:4,101:6,102:6,103:7,105:9})[i];
 const ref=(i>=13&&i<=17)?link('plurals','不規則複数形','textbtn'):i===43||i>=50&&i<=57&&i!==54?link('verbs','動詞活用一覧','textbtn'):link(f!=null?'forms/'+f:'forms',f!=null?forms[f].title+'の表':'人称別の活用表','textbtn');
 return `<div class="lessonActions">${c.tier!=null?link(unitPath(c),ic('vocab',17)+'この章の語彙','outline'):''}${btn('practice',ic('cards',17)+'例文3枚を復習','outline',`data-set="grammar" data-i="${i}"`)}${ref}</div>`
}

function cardConnections(c){
 if(c.form!=null)return link('forms/'+c.form,'活用表に戻る','textbtn');
 if(c.grammarNo!=null)return link('grammar/'+c.grammarNo,'この文法を学ぶ','textbtn');
 if(!c.id.startsWith('w'))return '';
 if(c.lat==='ṭalab'&&c.ja.includes('注文した'))return '';
 const key=c.lat.toLowerCase(),used=[...phrases,...usageCards].filter(a=>wordParts(a).some(x=>{
  const roman=x.lat.toLowerCase();
  return roman===key||roman.replace(/^i[lnšstdzrẓḍṭṣ]-/u,'')===key
 })).slice(0,2);
 return used.length?`<div class="vocabLines"><h3>この語を含む例文</h3>${used.map(x=>`<div>${lineWords(x,'exwords','audio')}<p>${x.ja}</p><div class="line">${sound(x)}${sound(x,true)}${x.grammarNo!=null?link('grammar/'+x.grammarNo,x.tag,'textbtn'):link('lesson/'+x.group+'/'+x.id.split('-')[1],x.tag,'textbtn')}</div></div>`).join('')}</div>`:''
}


function compareForms(i){
 const byPerson=i>=forms.length,row=byPerson?i-forms.length:i;
 const title=byPerson?actor[row]+' の形':forms[row].title;
 const current=formCards.filter(c=>byPerson?c.person===row:c.form===row);
 return head('REFERENCE','人称別の活用表','語形を一つずつ聞いて、変わった部分だけを声に出しましょう。',link('grammar',ic('list',17)+'文法の目次','outline'))+ '<div class="line ref-links">'+link('verbs','動詞活用一覧','outline')+link('plurals','不規則複数形','outline')+'</div>'+
 `<div class="panel compact-forms"><label>形を選ぶ<select id="formType"><option value="">選択してください</option>${forms.map((t,k)=>`<option value="${k}" ${i===k?'selected':''}>${esc(t.title)}</option>`).join('')}</select></label><label>人を選ぶ<select id="formPerson"><option value="">選択してください</option>${actor.map((a,k)=>`<option value="${k+forms.length}" ${i===k+forms.length?'selected':''}>${esc(a)}</option>`).join('')}</select></label></div>
 <div class="sectionrow formLead"><div><h2>${title}</h2><p>${byPerson?'同じ人が主語・所有者・目的語になるときの形を比べます。':forms[i].note}</p></div>${btn('practice',ic('cards',17)+current.length+'枚を練習','primary',`data-set="forms" data-i="${i}"`)}</div>
 ${readingButtons()}<div class="formCards">${current.map(c=>`<article class="panel"><div class="sectionrow"><span>${byPerson?forms[c.form].title:actor[c.person]}</span>${mark(c)}</div>${lineWords(c,'formWord',true)}
 <div class="line middle">${sound(c)}${sound(c,true)}${link(byPerson?'forms/'+c.form:'forms/'+(forms.length+c.person),byPerson?'この形を比較':'この人で比較','textbtn')}</div></article>`).join('')}</div>
 <p class="fine">カイロ口語の代表的な形です。語末の母音や接尾辞、綴りには話者差があります。短母音を書かないと同じ綴りになる語は、翻字と照らして確認してください。</p>`
}
function lexMenu(){
 return `<div class="chapterTabs lexChips">${[['すべて',-1],...collections.map((c,i)=>[c.title,i])].map(([n,i])=>btn('range',n,'chip'+(range===i?' on':''),`data-i="${i}" aria-pressed="${range===i}"`)).join('')}</div>`
}
function wordOptions(){
 return `<option value="-1">${range<0?'すべての分野':collections[range].title+' の全分野'}</option>`+collections.map((r,j)=>range>=0&&j!==range?'':`<optgroup label="${r.title}">${lessonList(r).map(i=>`<option value="${i}">${groups[i]}（${words[groups[i]].length}）</option>`).join('')}</optgroup>`).join('');
}
function turnPage(n){
 if(n<=pageSize)return '';
 const last=Math.ceil(n/pageSize)-1;
 return `<div class="wordPager">${btn('turnPage','前のページ','outline',`data-i="${wordPage-1}" ${wordPage===0?'disabled':''}`)}<label><select id="leaf" aria-label="ページ選択">${Array.from({length:last+1},(_,j)=>`<option value="${j}" ${j===wordPage?'selected':''}>${j+1} / ${last+1}</option>`).join('')}</select></label>${btn('turnPage','次のページ','outline',`data-i="${wordPage+1}" ${wordPage===last?'disabled':''}`)}</div>`
}
function grammarExamples(i){
 return `${[183,184,185].includes(i)?link("sounds/36","三欄ノートで総復習","textbtn"):""}${i===185?link("sounds/35","観察と推量を聞き分ける","textbtn"):""}${i===184?link("sounds/34","人物証言と文書出所を聞き分ける","textbtn"):""}${i===183?link("sounds/33","直接聴取と伝聞を聞き分ける","textbtn"):""}${[168,182].includes(i)?link("sounds/32","条件の幅と一条件を聞き分ける","textbtn"):""}${i===181?link("sounds/31","全員ではない・一人もいない","textbtn"):""}${[7,45,180].includes(i)?link("sounds/30","訳と本文を聞き返す","textbtn"):""}${[11,179].includes(i)?link("sounds/29","写真と筆跡を聞き分ける","textbtn"):""}${i===178?link("sounds/28","録音と聞こえ方","textbtn"):""}${i===177?link("sounds/27","ご自分のペースで","textbtn"):""}${i===176?link("sounds/26","同じ速さでもう一度","textbtn"):""}${i===175?link("sounds/25","再生順と語の位置","textbtn"):""}${[163,174].includes(i)?link("sounds/24","返事を聞き分ける","textbtn"):""}${[64,65,75].includes(i)?link("sounds/23","文の数と回数を聞く","textbtn"):""}${i===173?link("sounds/22","調査票で聞き取り","textbtn"):""}${[5,166].includes(i)?link("sounds/21","聞き手を替えて頼む","textbtn"):""}${[5,71,164,166].includes(i)?link("sounds/20","どの語か聞き返す","textbtn"):""}${[127,164].includes(i)?link("sounds/19","どの入口かを聞く","textbtn"):i===36?link("sounds/18","駅での待ち合わせを練習","textbtn"):[72,77].includes(i)?link("sounds/17","待ち合わせ時刻を聞く","textbtn"):[144,145].includes(i)?link("sounds/16","再訪の返事を聞き分ける","textbtn"):["提案と控えめな依頼","録音を断られたら"].includes(grammar[i].title)?link("sounds/15","休憩後の返事を聞き取る","textbtn"):grammar[i].title==="相手に応じて「お願いします」を替える"?link("sounds/14","「待って」の三つの形を聞く","textbtn"):grammar[i].title==="残すか消すか、対象を言い直す"?link("sounds/13","相手と資料を聞き分ける","textbtn"):""}${gExamples(i)}`
}
function chapterSelector(e){
 if(e.target.id==='gramQuery'){grammarTerm=e.target.value;rememberGrammarFilters();$('#courseList').innerHTML=courseList()}
}
document.addEventListener('input',chapterSelector);
document.addEventListener('change',e=>{
 if(e.target.id==='leaf')switchWordPage(+e.target.value)
});
function switchWordPage(n){
 wordPage=n;updateResults(false);
 $('#found').scrollIntoView({block:'start'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const i=+b.dataset.i;
 switch(b.dataset.act){
  case 'range':range=i;category=-1;
   $('#category').innerHTML=wordOptions();$('.lexChips').outerHTML=lexMenu();updateResults();break;
  case 'turnPage':switchWordPage(i);break;
  case 'notDone':unseenOnly=!unseenOnly;rememberGrammarFilters();b.setAttribute('aria-pressed',unseenOnly);
   $('#courseList').innerHTML=courseList();break;

 }
});


let wordRound;
function distractors(card){
 const near=vocab.filter(v=>v.group===card.group);
 const selected=[card];
 for(const other of [...mix(near),...mix(vocab)]){
  if(selected.some(v=>v.lat===other.lat||normalize(v.ar)===normalize(other.ar)||v.ja.split(/[・（、]/)[0]===other.ja.split(/[・（、]/)[0]))continue;
  selected.push(other);if(selected.length===4)break
 }
 return mix(selected)
}
function startRound(pool){
 if(!pool.length)return;
 wordRound={index:0,missed:[],pool:mix(pool).slice(0,10),answered:false};
 renderRound()
}
function renderRound(){
 stop();pauseMedia();
 const {pool,index,missed}=wordRound;
 const c=pool[index];
 if(!c){
  save(true);
  const recap=missed.map(v=>`<div class="reviewWord">${lineWords(v,'exwords','audio')}${sound(v)}${mark(v)}</div>`).join('');
  openModal('単語テストの結果',`<div class="roundTop"><h3>${pool.length}問中 ${pool.length-missed.length}問正解</h3>${bar(pool.length-missed.length,pool.length)}<p>${missed.length?'もう一度、意味を確認しましょう。':'全問正解です。次は日本語から言ってみましょう。'}</p></div>${recap}<div class="line middle">${missed.length?btn('redoWords','間違えた語だけ再挑戦'):btn('roundRecall','今の語を日本語から復習')}${btn('close',page==='levels'?'この章に戻る':'単語帳に戻る','outline')}</div>`);return
 }
 const options=distractors(c);
 wordRound.answered=false;
 openModal('単語テスト',`<div class="sectionrow"><span class="over">${index+1} / ${pool.length}　${c.tag}</span>${mark(c)}</div>${bar(index+1,pool.length)}
 <div class="roundTop">${lineWords(c,'major','audio',true)}${controls(c)}<small class="voiceStatus">${voiceLabel()}</small></div>
 <h3>この語の意味は？</h3><div class="choices quizGrid">${options.map(v=>btn('quizChoice',v.ja,'choice',`data-id="${v.id}"`)).join('')}</div><div id="quizAnswer" aria-live="polite"></div>`)
}
function rankTerm(c,q){
 const primary=[c.ja,c.lat,c.ar],norm=normalize(q);
 if(primary.some(a=>a===q))return 0;
 if(norm&&primary.some(a=>normalize(a)===norm))return 1;
 if(primary.some(a=>a.includes(q))||matchKana(c,q))return 2;
 if(norm&&primary.some(a=>normalize(a).includes(norm)))return 3;
 return c.memo.includes(q)?4:5
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 if(b.dataset.act==='quizWords'){startRound(filtered());return}
 if(!wordRound||!modal.open)return;
 const r=wordRound;
 if(b.dataset.act==='quizChoice'&&!r.answered){
  const c=r.pool[r.index],correct=b.dataset.id===c.id;r.answered=true;
  if(!correct)r.missed.push(c);
  $$('.quizGrid .choice').forEach(x=>{x.disabled=true;if(x.dataset.id===c.id)x.classList.add('ok');else if(x===b)x.classList.add('no')});
  const area=$('#quizAnswer');
  area.innerHTML=`<div class="result ${correct?'ok':'no'}"><b>${correct?'正解です。':'正解は「'+c.ja+'」です。'}</b><p>${c.memo}</p></div>${btn('quizNext',r.index===r.pool.length-1?'結果を見る':'次の語')}`;
  $('button',area).focus({preventScroll:true});area.scrollIntoView({block:'nearest'})
 }else if(b.dataset.act==='quizNext'&&r.answered){r.index++;renderRound()}
 else if(b.dataset.act==='redoWords')startRound(r.missed);
 else if(b.dataset.act==='roundRecall'){
  session={cards:mix(r.pool),index:0,front:true,retry:[],success:0};modal.close();location.hash='train'
 }
});


document.addEventListener('change',e=>{if(['formType','formPerson'].includes(e.target.id)&&e.target.value!=='')location.hash='#forms/'+e.target.value;});

const grammarEar=[
  [
    [0, 2, "誰に出身地を尋ねていますか。", "女性一人", "男性一人", "最初の inti の末尾は i。女性一人への呼びかけです。男性一人には inta と言います。"],
    [2, 2, "「これ」に当たる語はどこに置かれていますか。", "「単語」の前", "「単語」の後ろ", "di il-kilma は「これがその単語です」。順序を入れ替えた il-kilma di は「この単語」です。"],
    [6, 2, "単語を書くのはいつですか。", "これから書く", "もう書き終えた", "haktib の出だしの ha- が予定の目印です。書き終えたことを伝える完了形は katabt です。"]
  ],
  [
    [12, 0, "「古い」は何を伝えていますか。", "その本がどんな状態か", "どの本を指しているか", "il-kitāb の後に冠詞のない ʔadīm が続き、「その本は古い」と述べています。il-kitāb il-ʔadīm なら「その古い本」です。"],
    [13, 0, "本を何冊持っていますか。", "二冊", "一冊", "kitabēn の末尾の長い -ēn が双数の印です。一冊の kitāb と比べると、語中の ā は短くなっています。"],
    [17, 0, "新しい本は一冊ですか、複数ですか。", "複数", "一冊", "kutub は kitāb「本」の複数形です。この例では複数の物をまとめて指し、di と gidīda は女性単数形で受けています。"]
  ],
  [
    [27, 2, "学校の隣にあるのは誰の家ですか。", "私たちの家", "あの人たちの家", "betna の -na は「私たちの」。持ち主が「あの人たち」なら bethum と言います。"],
    [29, 2, "昨日、彼が見たのは誰ですか。", "私", "彼女", "šafni の末尾の -ni は動詞に付いて「私を」を表します。「彼女を」なら šafha と聞こえます。"],
    [35, 0, "アスワンは出発地ですか、到着地ですか。", "出発地", "到着地", "地名の直前の min は「〜から」。gēt min aswān で「アスワンから来ました」です。"]
  ],
  [
    [38, 1, "名前を書いた人をどう表していますか。", "彼女", "あなた（女性）", "hiyya に続く katabit は「彼女が書いた」。女性に「あなたが書いた」と言うときは katabti で、末尾の i と t の順が逆になります。"],
    [44, 1, "「名前は書かないで」と伝えた相手は誰ですか。", "女性一人", "複数の人", "ma tiktibīš の最後は長い ī の後に š が聞こえます。複数の人に向けた禁止では -ūš になります。"],
    [50, 1, "彼はアラビア語を学ぶ側でしたか、教える側でしたか。", "学んだ", "教えた", "動詞の頭に it- がある itʕallim は「学んだ」です。第Ⅱ形 ʕallim「教えた」と第Ⅴ形 itʕallim を聞き分けましょう。"]
  ],
  [
    [58, 2, "始めたいのは誰ですか。", "私たち", "私一人", "iḥna「私たち」に合わせて、願望を表す語も複数形の ʕayzīn です。続く nibdaʔ の n- も「私たち」の印です。"],
    [59, 2, "相手にどう伝えていますか。", "答えなくてもよい", "答えてはいけない", "miš が否定しているのは lāzim「必要だ」です。答える義務を取り消すので、答えるかどうかは相手が選べます。"],
    [62, 2, "到着について何と伝えていますか。", "着いたばかりだ", "まだ着いていない", "lissa の後に肯定の完了形 wiṣilt「着いた」が続き、直前の出来事を表します。否定と組み合わせると「まだ〜していない」です。"]
  ],
  [
    [67, 2, "何例を録音しましたか。", "32例", "23例", "itnēn「2」を先に言い、wi- で talatīn「30」につないでいます。一の位から聞き取ると、2＋30で32例です。"],
    [72, 2, "今、何時ですか。", "3時45分", "4時15分", "arbaʕa「4時」の後の illa rubʕ は「15分前」。4時から15分を引きます。15分を足すときは wi-rubʕ です。"],
    [75, 0, "どのくらいの頻度で会いますか。", "週に二回", "二週間に一回", "双数の語尾が付いた marritēn は「二回」。続く fi l-usbūʕ は「一週間に」で、二つと数えたのは回数です。"]
  ],
  [
    [77, 2, "今日と明日について、相手に何を伝えていますか。", "どちらにするか尋ねている", "どちらでも会えると伝えている", "二つの候補を walla でつなぎ、相手に選んでもらう質問です。候補を並べて「今日か明日なら」と伝える例では aw を使います。"],
    [82, 2, "関係節の末尾で、島をもう一度指す語尾はどこに付きますか。", "前置詞「〜に」", "動詞「住んだ」", "illi ʕišt fīha の最後に fīha「そこに」が聞こえます。前置詞 fī に付いた -ha が、先に出た il-gizīra「島」を指します。"],
    [87, 0, "「時間があったら」と話しているのは、どんな場面ですか。", "過去に行けなかったことを振り返る", "これから行く条件を相談する", "law kān ʕandi waʔt に kunt ruḥt が続きます。後半の kunt と完了形 ruḥt の組み合わせが「行ったのに」の手がかりです。"]
  ],
  [
    [94, 2, "カメラについて何を否定していますか。", "今、手元にあること", "カメラを所有していること", "ma maʕīš は「今、持ち合わせていない」。所有について「持っていない」と言う例の ma ʕandīš と聞き比べましょう。"],
    [98, 1, "写真を見なかったと伝えるとき、写真をどう表しましたか。", "動詞に「それを」を付けた", "動詞の後に「写真」と言った", "ma šuftahāš の末尾に長い ā が聞こえます。「それを」の -ha が否定の -š の前に入り、-hāš となっています。"],
    [105, 1, "その時、名前を書き終えていましたか。", "書いている途中だった", "すでに書き終えていた", "kunt の次に b- で始まる baktib が続き、その時に進行中の動作を表します。kunt katabt なら、その時には書き終えています。"]
  ]
];
function gPlayback(c,hidden=false){
 const fixed=genderVoice(c);
 return `<div class="g-sound">${[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',18)+(rate===1?'通常':'ゆっくり'),'soft voice'+(rate===1?'':' slow'),`data-lat="${esc(c.lat)}" data-ar="${esc(c.ar)}" data-voice="${fixed}" data-rate="${rate}" data-cairo-only="1" aria-label="${hidden?'問題の音声':esc(c.lat)}を${rate===1?'通常速度で':'ゆっくり'}再生"`)).join('')}${!hidden&&fixed?`<small>${fixed==='cairo-m'?'男声':'女声'}・固定</small>`:''}</div>`
}
function gExamples(i){
 const cards=usageCards.slice(i*3,i*3+3);
 return `<div class="g-audioGroup"><div class="g-audioHead"><h2>例文を聞く</h2><div class="g-sound">${btn('gPlayAll',ic('play',14)+'3文を続けて聞く','primary','data-i="'+i+'"')}<select id="gRate" aria-label="連続再生の速度"><option value="1">通常</option><option value="0.68">ゆっくり</option></select></div></div>
 <div class="g-audioNote">${link('voices',ic('speaker',16)+'<span class="voiceStatus">'+voiceLabel()+'</span>','textbtn')}<span>単語を押すと発音と解説を確認できます。</span></div>
 <div class="g-examples">${cards.map((c,j)=>`<article class="g-example"><div class="g-split"><b>例文 ${j+1}</b>${gPlayback(c)}${mark(c)}</div>${lineWords(c,'exwords',true)}<p>${c.ja}</p></article>`).join('')}</div></div>`
}
// Each entry is a full Cairo sentence. Reuse the same audio element for all three
// and use the existing cancellation token for voice changes, navigation and stop.
function playGrammarSet(b,i){
 const same=playing===b;
 stop();pauseMedia();
 if(same)return;
 if(recording?.state==='recording'){toast('録音を止めてから再生できます。');return}
 const key=seq,cards=usageCards.slice(i*3,i*3+3),rows=$$('.g-example'),rate=Number($('#gRate').value)||1;
 const clip=liveClip=new Audio();
 if(window.MasriAudioFile&&!window.MasriAudioFile.cached?.(window.CairoAudio?.[cards[0].lat]?.[(genderVoice(cards[0])||currentVoice())==='cairo-f'?1:0])){
  clip.src='data:audio/wav;base64,UklGRpwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YXgAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=';
  clip.play()?.catch(()=>{});
 }
 playing=b;b.original=b.innerHTML;b.classList.add('playing');b.setAttribute('aria-pressed','true');
 const fail=()=>{if(seq===key){stop();toast('例文の音声を読み込めません。通信を確認して再生し直してください。')}};
 let k=0;
 async function advance(){
  if(seq!==key)return;
  clearTimeout(speechTimer);
  if(k>=cards.length){stop();return}
  const c=cards[k],voice=genderVoice(c)||currentVoice(),id=window.CairoAudio?.[c.lat]?.[voice==='cairo-f'?1:0];
  if(!id){fail();return}
  rows.forEach((row,j)=>row.classList.toggle('is-heard',j===k));
  const active=rows[k];
  b.innerHTML=ic('stop',15)+'停止　'+(++k)+' / '+cards.length;
  speechTimer=setTimeout(fail,12000);
  try{
   const src=window.MasriAudioFile?await window.MasriAudioFile.get(id):'cairo/'+id.slice(0,2)+'/'+id+'.mp3';
   if(key!==seq)return;
   clip.onplaying=()=>{
    if(key!==seq)return;
    clearTimeout(speechTimer);
    const rect=active?.getBoundingClientRect?.();
    if(rect&&window.innerHeight>440&&b.getBoundingClientRect().bottom>0&&
      (rect.top<85||rect.bottom>window.innerHeight-12)){
     active.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
   };
   clip.onerror=fail;clip.onended=()=>{if(key===seq)speechTimer=setTimeout(advance,650)};
   clip.src=src;clip.preservesPitch=true;clip.defaultPlaybackRate=clip.playbackRate=rate;
   await clip.play();
  }catch{fail()}
 }
 advance()
}
function grammarStudy(i){
 const t=grammar[i],n=chapterId(i),c=chapters[n],last=i===c.start+c.size-1;
 const next=last?(n<corePath.length?gTestLink(n):link(unitPath(c),'語彙と章末練習','outline')):link('grammar/'+(i+1),'次の課','outline');
 return `<div class="lab g-study">${withinChapter(i)}<div class="stack">
 <section class="panel study g-content"><div class="g-split"><div class="over">第${i+1}課　·　${introTerms[i]||courseSlot(i)}</div>
 ${btn('gJump','語順問題へ','textbtn')}</div><h1>${t.title}</h1>
 <div class="pattern">${t.pattern}</div><p>${t.explanation}</p>
 <details class="g-memo"><summary>${ic('bulb',17)}覚え方のヒント</summary><p>${t.hook}</p></details>
 ${grammarExamples(i)}${readingButtons()}${relatedForms(i)}${gTransfer(i)}
 </section><section class="panel study" id="drill" tabindex="-1">${drill('grammar',i)}</section>
 <div class="g-pager">${i?link('grammar/'+(i-1),'前の課','textbtn'):''}${link('grammar/games/'+n,'テスト・暗記ゲーム','textbtn')}${next}</div></div></div>`
}
let gListening=null;
function gQuiz(n){
 if(!grammarEar[n])n=0;
 gListening={n,k:0,score:0,wrong:[],choice:null,order:mix([3,4])};
 return `<div class="g-quiz"><div class="g-split"><h1>章末の聞き取り</h1>${link(chapterUrl(n),'目次に戻る','textbtn')}</div>
 <p>第${n+1}章　${chapterName(n)}　·　カイロ口語の合成音声</p><section class="panel" id="gQuiz" tabindex="-1">${gQuestion()}</section></div>`
}
function gQuestion(){
 const {n,k,score,wrong,choice,order}=gListening,quiz=grammarEar[n];
 if(k===quiz.length){
  return `<div class="over">聞き取りの結果</div><h2>${quiz.length}問中 ${score}問正解</h2>${bar(score,quiz.length)}
  ${wrong.length?'<p>聞き直したい項目</p>'+wrong.map(gLessonRow).join(''):'<p>すべて正解です。次の章に進みましょう。</p>'}
  <div class="g-pager">${btn('gRetry','もう一度','outline')}${link('grammar/games/'+n,'暗記ゲームへ','textbtn')}${link(chapterUrl(n+1),n===corePath.length-1?'レベル別実践へ':'第'+(n+2)+'章へ')}</div>`
 }
 const q=quiz[k],card=usageCards[q[0]*3+q[1]],answered=choice!==null;
 return `<div class="over">第${k+1}問 / ${quiz.length}問</div><h2>${q[2]}</h2>
 ${gPlayback(card,true)}
 <div class="g-choices">${order.map(o=>btn('gAnswer',q[o],'outline '+(answered?o===3?'correct':choice===o?'missed':'':''),`data-i="${o}" ${answered?'disabled':''}`)).join('')}</div>
 ${answered?`<div class="g-feedback" tabindex="-1"><h3>${choice===3?'正解':'正解は '+q[3]+' です'}</h3>${lineWords(card,'exwords',true)}<p>${card.ja}</p><p>${q[5]}</p><div class="g-pager">${link('grammar/'+q[0],'第'+(q[0]+1)+'課を復習','textbtn')}${btn('gContinue',k+1===quiz.length?'結果を見る':'次の問題')}</div></div>`:''}`
}
function gRedraw(){
 const box=$('#gQuiz');
 box.innerHTML=gQuestion();applyKana();
 ($('.g-feedback',box)||box).focus({preventScroll:true});
 if(gListening.choice===null)box.scrollIntoView({block:'nearest'});
}
function gAnswer(i){
 const s=gListening;
 if(!s||s.choice!==null||!s.order.includes(i))return;
 stop();s.choice=i;
 if(i===3)s.score++;else s.wrong.push(grammarEar[s.n][s.k][0]);
 if(s.k===grammarEar[s.n].length-1){
  state.grammarListening??={};state.grammarListening[s.n]=Math.max(state.grammarListening[s.n]||0,s.score);save(true);
 }
 gRedraw()
}
function revealGrammarChapter(){
 const list=$('.g-chapters'),current=$('.g-chapters a[aria-current]');
 if(list&&current&&list.clientHeight)list.scrollTop=Math.max(0,current.offsetTop-list.offsetTop-list.clientHeight/2+current.offsetHeight/2);
}
function showChapter(n){
 stop();selectedChapter=n;grammarTerm='';
 $('#gramQuery').value='';
 $('#courseList').innerHTML=courseList();
 rememberGrammarFilters();
 revealGrammarChapter();
 const title=$('#g-title');
 title?.focus({preventScroll:true});
 if(title&&($('#courseList').getBoundingClientRect().top<0||title.getBoundingClientRect().top>window.innerHeight-90))$('#courseList').scrollIntoView({block:'start'});
}
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='gChapter')showChapter(+t.value);
 if(t.id==='gLesson')location.hash='grammar/'+t.value;
 if(t.id==='gRate'&&playing?.dataset.act==='gPlayAll')stop();
});
document.addEventListener('click',e=>{
 const item=e.target.closest('#courseList a[href^="#grammar/chapter/"]');
 if(item&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();e.stopPropagation();showChapter(+item.hash.split('/').pop());return
 }
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const i=Number(b.dataset.i);
 switch(b.dataset.act){
  case 'gReset':showChapter(selectedChapter);break;
  case 'gPlayAll':playGrammarSet(b,i);break;
  case 'gJump':$('#drill').focus({preventScroll:true});$('#drill').scrollIntoView({block:'start'});break;
  case 'gAnswer':gAnswer(i);break;
  case 'gContinue':
   if(!gListening||gListening.choice===null)return;
   stop();gListening.k++;gListening.choice=null;gListening.order=mix([3,4]);gRedraw();break;
  case 'gRetry':stop();main.innerHTML=gQuiz(gListening.n);applyKana();$('#gQuiz').focus();break;
 }
},true);
