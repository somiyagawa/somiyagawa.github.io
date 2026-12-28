
const {chapters,collections,forms}=DATA;
const actor=['私','あなた〈男〉','あなた〈女〉','彼','彼女','私たち','皆さん','彼ら'];
const formCards=forms.flatMap((t,i)=>t.ar.map((ar,j)=>({ar,lat:t.lat[j],ja:t.pattern.replace('〜',actor[j]),id:`f${i}-${j}`,tag:'活用表・'+t.title,memo:t.note,form:i,person:j})));
const usageCards=DATA.grammar.flatMap((lesson,i)=>lesson.examples.map((c,j)=>({...c,id:`g${i}-${j}`,tag:lesson.title,memo:lesson.hook,grammarNo:i})));
const chapterOf=i=>chapters.find(c=>i>=c.start&&i<c.start+c.size);
const courseNext=()=>{const i=grammar.findIndex((_,j)=>!state.grammar.includes(j));return i===-1?0:i};
const lessonList=c=>Array.from({length:c.size},(_,k)=>k+c.start);
const doneIn=c=>lessonList(c).filter(i=>state.grammar.includes(i)).length;
let unseenOnly=false,grammarTerm='',range=-1,wordPage=0;
const pageSize=24;
function courseMenu(){
 const count=state.grammar.length,first=courseNext();
 unseenOnly=false;grammarTerm='';
 return head('GRAMMAR','文法を学ぶ',`全${chapters.length}章・${grammar.length}課。例文を聞いてから、語を並べて一文を作ります。`,'<div class="line">'+link('levels',ic('compass')+'レベル別に学ぶ','outline')+link('forms',ic('list')+'人称別の活用表','outline')+link('verbs','動詞活用一覧','outline')+link('plurals','不規則複数形','outline')+'</div>')+
 `<section class="courseResume panel"><div><div class="over">${count===grammar.length?'もう一度':'次のレッスン'}</div><h2>${pad(first+1)}　${grammar[first].title}</h2></div><div class="progressSmall">${bar(count,grammar.length)}<small>${count} / ${grammar.length} 課を完了</small></div>${link('grammar/'+first,ic('play',15)+(count?'続きから学ぶ':'学習を始める'))}</section>
 <div class="filters"><label class="search">${ic('search')}<input type="search" id="gramQuery" aria-label="文法を検索" placeholder="文法や例文を検索　例　所有、否定、illi"></label>
 ${btn('notDone','未習のみ','outline','aria-pressed="false"')}${btn('guide','表記と参考資料','outline')}</div>
 ${chapterList()}
 <div id="courseList">${courseList()}</div>`;
}
function courseList(){
 const term=grammarTerm.trim(),key=normalize(term);
 const results=chapters.map((c,chapter)=>{
  const ids=lessonList(c).filter(i=>{
   if(unseenOnly&&state.grammar.includes(i))return false;
   const t=grammar[i];
   return !term||[pad(i+1),tierName(c),c.title,c.description,t.title,t.pattern,t.explanation,...t.examples.flatMap(e=>[e.ar,e.ja,e.lat,Kana.plain(e.lat)])].some(s=>key?normalize(s).includes(key):s.includes(term))
  });
  if(!ids.length)return '';
  const total=doneIn(c);
  return `<details class="panel chapter" id="chapter${chapter}" ${term||ids.includes(courseNext())?'open':''}>
  <summary>${pic(c.spot)}<span class="grow"><span class="over">第${chapter+1}章　${tierName(c)}</span><strong>${c.title}</strong><small>${c.description}</small></span><span class="chapterCount">${term?ids.length+'件':total+' / '+c.size+' 課'}${bar(total,c.size)}</span><span class="moreChapter"></span></summary>
  ${c.tier!=null?'<div class="chapterExtras">'+link(unitPath(c),ic('compass',16)+'この章の語彙と章末練習','textbtn')+'</div>':''}<div class="chapterLinks">${ids.map(i=>link('grammar/'+i,`<span class="courseNumber">${pad(i+1)}</span><span class="grow"><b>${grammar[i].title}</b><small>${grammar[i].pattern}</small></span>${state.grammar.includes(i)?ic('check'):ic('play',14)}`,'chapterLink')).join('')}</div></details>`
 }).join('');
 return results||'<div class="panel empty">該当する課がありません。検索語や「未習のみ」を変えてください。</div>'
}
function withinChapter(i){
 const c=chapterOf(i);
 return `<aside class="panel courseSide"><div class="chapterHead">${link('grammar',ic('list',17)+'文法の目次','textbtn')}<strong>第${chapters.indexOf(c)+1}章　${c.title}</strong>${bar(doneIn(c),c.size)}</div><div class="courseSelect">
 ${lessonList(c).map(j=>link('grammar/'+j,`<span>${pad(j+1)}</span>${grammar[j].title}${state.grammar.includes(j)?ic('check',16):''}`,i===j?'now':'')).join('')}</div></aside>`
}
function relatedForms(i){
 const c=chapterOf(i),formNo=({grammar:0,nominal:1,relations:2,modality:11,verbal:5,clauses:0,counting:0})[c.file]||0;
 return `<div class="lessonActions">${c.tier!=null?link(unitPath(c),ic('vocab',17)+'この章の語彙','outline'):''}${btn('practice',ic('cards',17)+'例文3枚を復習','outline',`data-set="grammar" data-i="${i}"`)}${link('forms/'+formNo,ic('list',17)+'人称別の活用表','textbtn')}</div>`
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
 return `${[183,184,185].includes(i)?link("sounds/36","三欄ノートで総復習","textbtn"):""}${i===185?link("sounds/35","観察と推量を聞き分ける","textbtn"):""}${i===184?link("sounds/34","人物証言と文書出所を聞き分ける","textbtn"):""}${i===183?link("sounds/33","直接聴取と伝聞を聞き分ける","textbtn"):""}${[168,182].includes(i)?link("sounds/32","条件の幅と一条件を聞き分ける","textbtn"):""}${i===181?link("sounds/31","全員ではない・一人もいない","textbtn"):""}${[7,45,180].includes(i)?link("sounds/30","訳と本文を聞き返す","textbtn"):""}${[11,179].includes(i)?link("sounds/29","写真と筆跡を聞き分ける","textbtn"):""}${i===178?link("sounds/28","録音と聞こえ方","textbtn"):""}${i===177?link("sounds/27","ご自分のペースで","textbtn"):""}${i===176?link("sounds/26","同じ速さでもう一度","textbtn"):""}${i===175?link("sounds/25","再生順と語の位置","textbtn"):""}${[163,174].includes(i)?link("sounds/24","返事を聞き分ける","textbtn"):""}${[64,65,75].includes(i)?link("sounds/23","文の数と回数を聞く","textbtn"):""}${i===173?link("sounds/22","調査票で聞き取り","textbtn"):""}${[5,166].includes(i)?link("sounds/21","聞き手を替えて頼む","textbtn"):""}${[5,71,164,166].includes(i)?link("sounds/20","どの語か聞き返す","textbtn"):""}${[127,164].includes(i)?link("sounds/19","どの入口かを聞く","textbtn"):i===36?link("sounds/18","駅での待ち合わせを練習","textbtn"):[72,77].includes(i)?link("sounds/17","待ち合わせ時刻を聞く","textbtn"):[144,145].includes(i)?link("sounds/16","再訪の返事を聞き分ける","textbtn"):["提案と控えめな依頼","録音を断られたら"].includes(grammar[i].title)?link("sounds/15","休憩後の返事を聞き取る","textbtn"):grammar[i].title==="相手に応じて「お願いします」を替える"?link("sounds/14","「待って」の三つの形を聞く","textbtn"):grammar[i].title==="残すか消すか、対象を言い直す"?link("sounds/13","相手と資料を聞き分ける","textbtn"):""}<div class="exlist">${usageCards.slice(i*3,i*3+3).map(c=>`<div class="example"><div class="grow">${lineWords(c,'exwords',true)}<p>${c.ja}</p></div><div class="line">${sound(c)}${sound(c,true)}${mark(c)}</div></div>`).join('')}</div>`
}
function chapterSelector(e){
 if(e.target.id==='gramQuery'){grammarTerm=e.target.value;$('#courseList').innerHTML=courseList()}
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
  case 'notDone':unseenOnly=!unseenOnly;b.setAttribute('aria-pressed',unseenOnly);
   $('#courseList').innerHTML=courseList();break;
  case 'expandChapter':{
   if(grammarTerm||unseenOnly){grammarTerm='';unseenOnly=false;$('#gramQuery').value='';$('[data-act=notDone]').setAttribute('aria-pressed','false');$('#courseList').innerHTML=courseList()}
   const section=$('#chapter'+i);
   if(section){section.open=true;section.scrollIntoView({block:'start'})}break;
  }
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
