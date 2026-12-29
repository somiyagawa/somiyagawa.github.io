'use strict';
// Practice uses the same sentence IDs and pronunciation as the lessons. Scores never
// complete a grammar lesson: completion still requires the original word-order task.
const practiceModes=[
 ['meaning','意味を聞き取る','音声に合う日本語を4つの候補から選びます。','phones','四択テスト'],
 ['cloze','消えた一語','文を聞いて、空欄に入る語を見つけましょう。','target','穴埋めゲーム'],
 ['pairs','音声の札合わせ','音声の札と日本語の札を4組そろえます。','cards','記憶ゲーム'],
 ['dictation','一文を書き取る','カイロ口語を聞いて翻字を入力。特殊文字も選べます。','note','書き取りテスト']
];
const practicePath=n=>'grammar/games/'+n;
const practiceRoute=(mode,n,retry=false)=>'grammar/play/'+n+'/'+mode+(retry?'/retry':'');
const practiceCards=n=>usageCards.slice(chapters[n].start*3,(chapters[n].start+chapters[n].size)*3);
const gameKey=(mode,n)=>mode+'-'+n;
const gameStats=(mode,n)=>state.syntaxPractice?.[gameKey(mode,n)]||{misses:[],rounds:0,best:0};
const practiceLabel=n=>'第'+(n+1)+'章　'+chapterName(n);
const modeTitle=mode=>practiceModes.find(m=>m[0]===mode)[1];
let currentGame=null,quizLength=5;
function saveGameResult(mode,n,cards,missedCards){
 const prev=gameStats(mode,n),misses=new Set(prev.misses);
 cards.forEach(c=>misses.delete(c.id));
 missedCards.forEach(c=>misses.add(c.id));
 const failed=new Set(missedCards.map(c=>c.id)).size;
 const firstTry=Math.round(100*(cards.length-failed)/cards.length);
 state.syntaxPractice??={};
 state.syntaxPractice[gameKey(mode,n)]={misses:[...misses],rounds:prev.rounds+1,best:Math.max(prev.best,firstTry),last:firstTry};
 save(true)
}
function gameEndActions(mode,n,retry){
 return `<div class="gp-end">${retry?btn('gpRetry','間違えた問題を復習','primary',`data-mode="${mode}" data-i="${n}"`):''}
 ${btn('gpAgain',retry?'新しいセット':'もう一度',retry?'outline':'primary',`data-mode="${mode}" data-i="${n}"`)}
 ${link(practicePath(n),'練習を選ぶ','textbtn')}</div>`
}
function practiceHub(n){
 const size=practiceCards(n).length;
 const body=practiceModes.map(([mode,title,detail,icon,label])=>{
  const stats=gameStats(mode,n),review=stats.misses.length;
  return `<article class="panel gp-mode"><a href="#${practiceRoute(mode,n)}"><span class="gp-icon">${ic(icon,27)}</span>
   <span class="grow"><small>${label}</small><h2>${title}</h2><p>${detail}</p></span><span class="gp-play">${ic('play',14)}</span></a>
   ${stats.rounds?`<div class="gp-score"><span>${stats.rounds} 回　·　最高正答率 ${stats.best}%</span>${review?link(practiceRoute(mode,n,true),'ミスを復習 '+review+'件','textbtn'):ic('check',17)}</div>`:''}</article>`
 }).join('');
 return `<div class="gp-hub"><div class="g-split"><h1>文法テスト・暗記ゲーム</h1>${link(chapterUrl(n),ic('book',17)+'章の目次','textbtn')}</div>
 <div class="gp-setup"><label>出題する章<select id="practiceChapter">${chapters.map((c,j)=>`<option value="${j}" ${j===n?'selected':''}>第${j+1}章　${j>=corePath.length?tierName(c)+'　':''}${chapterName(j)}</option>`).join('')}</select></label>
 <label>問題数<select id="practiceLength">${[5,10].map(k=>`<option value="${k}" ${k===quizLength?'selected':''}>${k}問</option>`).join('')}</select></label></div>
 <p class="gp-tips">この章の${size}例文から出題します。札合わせは毎回4組です。</p>
 <div class="gp-modes">${body}</div>
 <div class="gp-after">${n<corePath.length?gTestLink(n):link(unitPath(chapters[n]),'語彙と章末練習','outline')}${link('quest','フィールドゲーム','textbtn')}</div></div>`
}
function selectGameCards(n,mode,retry){
 const pool=practiceCards(n),stats=gameStats(mode,n);
 const pending=pool.filter(c=>stats.misses.includes(c.id));
 const deck=retry&&pending.length?mix(pending):mix(pool);
 if(mode!=='pairs')return retry&&pending.length?deck:deck.slice(0,quizLength);
 // Keep the prompt and its translation unique even for repeated textbook sentences.
 const set=[];
 for(const c of [...deck,...mix(pool)]){
  if(set.every(x=>x.lat!==c.lat&&x.ja!==c.ja))set.push(c);
  if(set.length===4)break
 }
 return mix(set)
}
function makeGameItem(c,mode,pool){
 const fields=wordParts(c);
 if(mode==='dictation')return {c};
 if(mode==='meaning'){
  const choices=[c];
  for(const alt of mix(pool)){
   if(choices.every(x=>x.ja!==alt.ja&&x.lat!==alt.lat&&x.ar!==alt.ar))choices.push(alt);
   if(choices.length===4)break
  }
  return {c,choices:mix(choices),key:c.id}
 }
 const hole=Math.floor(Math.random()*fields.length),word=fields[hole],choices=[word];
 for(const alt of mix([...fields,...pool.flatMap(wordParts)])){
  if(choices.every(x=>x.lat.toLowerCase()!==alt.lat.toLowerCase()&&normalize(x.ar)!==normalize(alt.ar)))choices.push(alt);
  if(choices.length===4)break
 }
 return {c,fields,hole,choices:mix(choices),key:word.lat}
}
function openPractice(n,mode,retry=false){
 if(!chapters[n])n=0;
 if(!practiceModes.some(t=>t[0]===mode))return practiceHub(n);
 const cards=selectGameCards(n,mode,retry),pool=practiceCards(n);
 currentGame={n,mode,cards,k:0,streak:0,best:0,wrong:[],answer:null,help:false,items:mode==='pairs'?[]:cards.map(c=>makeGameItem(c,mode,pool))};
 return `<section class="gp-shell"><div class="g-split"><div><div class="over">${practiceLabel(n)}</div><h1>${modeTitle(mode)}</h1></div>${link(practicePath(n),'練習を選ぶ','textbtn')}</div>
 <div id="gameBoard" tabindex="-1">${mode==='pairs'?MasriPairs.open(cards,n):gameQuestion()}</div></section>`
}
const cleanToken=s=>s.replace(/[.,?!؟،]+/gu,'');
function gapPrompt(q){
 return `<div dir="rtl" class="gp-line">${q.fields.map((word,j)=>j===q.hole?'<span class="gp-hole" aria-label="空欄">？</span>':`<span>${ar(word.ar)}<bdi dir="ltr">${word.lat}</bdi></span>`).join('')}</div><p class="gp-ja">${q.c.ja}</p>`
}
function spellInput(){
 const letters=[...'āīūēōʔʕḥḫġšṣḍṭẓ'];
 return `<div class="gp-spell"><label for="gpType">聞こえた文の翻字</label>
 <input id="gpType" type="text" dir="ltr" autocapitalize="off" spellcheck="false" autocomplete="off" maxlength="300" aria-describedby="gpRules">
 <div class="gp-keys">${letters.map(x=>btn('gpType',x,'outline',`data-letter="${x}"`)).join('')}</div>
 <small id="gpRules">大文字・小文字、空白、ハイフン、句読点は問いません。長母音と子音の区別は採点します。</small>
 <div class="gp-end">${btn('gpCheck','答え合わせ')}${btn('gpHint','ヒント','outline')}${btn('gpSkip','答えを見る','textbtn')}</div><p role="status" id="gpHint"></p></div>`
}
const exactSound=s=>s.normalize('NFC').toLowerCase().replace(/[\s.,?!؟،\-‐‑–—]/gu,'');
function gameQuestion(){
 const {mode,items,k,answer,wrong,streak,help}=currentGame,q=items[k],c=q.c;
 const answered=answer!==null;
 const prompt=mode==='cloze'?'空欄に入る語はどれですか。':mode==='meaning'?'聞こえた文の意味はどれですか。':'一文を聞いて書き取りましょう。';
 const ok=answered&&answer.correct;
 const task=mode==='dictation'?answered?(answer.typed?`<p class="gp-written">入力した文　<bdi dir="ltr">${esc(answer.typed)}</bdi></p>`:''):spellInput():`<div class="gp-answers">${q.choices.map((x,i)=>{
  const yes=(mode==='cloze'?x.lat:x.id)===q.key;
  const cls=answered?yes?'gp-right':i===answer.index?'gp-wrong':'':'';
  return btn('gpChoose',`<span class="gp-letter">${'ABCD'[i]}</span><span class="grow">${mode==='cloze'?ar(cleanToken(x.ar))+'<bdi dir="ltr">'+x.lat+'</bdi>':esc(x.ja)}</span>${answered&&(yes||i===answer.index)?ic(yes?'check':'close',19):''}`,'gp-choice '+cls,`data-i="${i}" ${answered?'disabled':''}`)
 }).join('')}</div>`;
 return `<article class="panel gp-round"><div class="g-split"><b>第${k+1}問 / ${items.length}問</b><span>${streak} 連続正解</span></div>
 ${bar(k+Number(answered),items.length)}
 <div class="gp-prompt"><h2>${prompt}</h2>${gPlayback(c,true)}</div>
 ${mode==='cloze'&&!answered?gapPrompt(q):''}${task}
 ${answered?`<section class="gp-solution" tabindex="-1"><h3>${ok?help?'ヒントを使って正解':'正解':'もう一度聞いてみましょう'}</h3>
 ${lineWords(c,'exwords',true)}<p>${c.ja}</p>
 <p class="gp-rule"><b>${grammar[c.grammarNo].pattern}</b>${grammar[c.grammarNo].explanation}</p>
 <div class="g-pager">${link('grammar/'+c.grammarNo,'第'+(c.grammarNo+1)+'課を確認','textbtn')}${btn('gpNext',k+1===items.length?'結果を見る':'次の問題')}</div></section>`:''}</article>`
}
function gameGrade(index,typed=null){
 const g=currentGame;
 if(!g||g.answer||g.k>=g.items.length)return;
 const q=g.items[g.k],c=q.c;
 const correct=g.mode==='dictation'?typed!==null&&exactSound(typed)===exactSound(c.lat):(g.mode==='cloze'?q.choices[index]?.lat:q.choices[index]?.id)===q.key;
 stop();g.answer={correct,index,typed};
 if(!correct||g.help){g.wrong.push(c);g.streak=0}
 else g.best=Math.max(g.best,++g.streak);
 if(g.k+1===g.items.length)saveGameResult(g.mode,g.n,g.cards,g.wrong);
 showGameStep(gameQuestion(),true)
}
function finishGame(){
 const {n,mode,wrong,cards,best}=currentGame;
 const score=cards.length-wrong.length;
 return `<section class="panel gp-result"><div class="over">今回の記録</div><h2>${cards.length}問中 ${score}問を自力で正解</h2>
 ${bar(score,cards.length)}<p>最高 ${best} 連続正解</p>
 ${gameEndActions(mode,n,!!wrong.length)}
 ${wrong.length?`<h3>間違えた問題・ヒントを使った問題</h3>${wrong.map(c=>`<div class="gp-correction"><b>${c.ja}</b>${lineWords(c,'exwords',true)}<div class="g-split">${gPlayback(c)}${link('grammar/'+c.grammarNo,'第'+(c.grammarNo+1)+'課','textbtn')}</div></div>`).join('')}`:''}</section>`
}
function showGameStep(html,reveal=false){
 const box=$('#gameBoard');
 box.innerHTML=html;applyKana();
 const target=(reveal&&$('.gp-solution',box))||box;
 target.focus({preventScroll:true});
 if(reveal)target.scrollIntoView({block:'nearest'});
 else if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'});
}
document.addEventListener('change',e=>{
 if(e.target.id==='practiceChapter')location.hash=practicePath(Number(e.target.value));
 if(e.target.id==='practiceLength')quizLength=Number(e.target.value)===10?10:5
});
document.addEventListener('keydown',e=>{
 if(e.target.id==='gpType'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();$('[data-act="gpCheck"]').click()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('#gameBoard [data-act]');
 if(!b||b.disabled||!currentGame)return;
 const g=currentGame,i=+b.dataset.i,act=b.dataset.act;
 if(act==='gpAgain'||act==='gpRetry'){
  const hash='#'+practiceRoute(b.dataset.mode,i,act==='gpRetry');
  if(location.hash===hash)route();else location.hash=hash;return
 }
 if(act==='gpChoose'){gameGrade(i);return}
 if(act==='gpNext'&&g.answer){
  stop();g.k++;g.answer=null;g.help=false;
  showGameStep(g.k===g.items.length?finishGame():gameQuestion());return
 }
 const input=$('#gpType');
 if(!input)return;
 switch(act){
  case 'gpType':input.setRangeText(b.dataset.letter,input.selectionStart,input.selectionEnd,'end');input.focus({preventScroll:true});break;
  case 'gpSkip':gameGrade(-1,null);break;
  case 'gpCheck':
   if(!input.value.trim()){$('#gpHint').textContent='翻字を入力するか、「答えを見る」を押してください。';input.focus();return}
   gameGrade(-1,input.value.trim());break;
  case 'gpHint':{
   const c=g.items[g.k].c;g.help=true;
   $('#gpHint').textContent=c.ja+'　最初の文字は '+c.lat[0]+'。復習リストに加えます。';input.focus({preventScroll:true});break
  }
 }
});

// 音声の札合わせ。画面から離れたら、共通の音声管理が再生を停止する。
const MasriPairs=(()=>{
 let game;
 function open(cards,n){
  const ids=cards.map((_,i)=>i);
  const right=mix(ids);
  if(ids.length>1&&right.every((id,i)=>id===i))right.push(right.shift());
  game={cards,n,right,rate:1,active:null,won:new Set(),missed:new Set(),mistakes:0,completed:false};
  return `<section class="mp-table" aria-label="音声の札合わせ">
   <div class="mp-tools">
    <b class="mp-count">${count()}</b>
    <div class="mp-speeds" role="group" aria-label="札の再生速度">
     <button type="button" data-act="mp-speed" data-rate="1" aria-pressed="true">通常</button>
     <button type="button" data-act="mp-speed" data-rate="0.68" aria-pressed="false">${ic('turtle',16)}ゆっくり</button>
    </div>
   </div>
   <p class="mp-prompt" role="status">左の音声を聞いて、右の日本語を選びます。同じ番号でもう一度聞けます。</p>
   <div class="mp-grid">
    ${ids.map(i=>`<button type="button" class="mp-audio" data-num="${i+1}" data-act="mp-hear" data-i="${i}" data-lat="${esc(cards[i].lat)}" data-voice="${genderVoice(cards[i])}" data-cairo-only="1" data-rate="1" aria-pressed="false" aria-label="音声札${i+1}を聞く">${ic('sound',24)}</button>
     <button type="button" class="mp-meaning" data-act="mp-meaning" data-i="${right[i]}">${esc(cards[right[i]].ja)}</button>`).join('')}
   </div>
   <div class="mp-result"></div><div class="mp-view"></div>
  </section>`;
 }
 function count(){return `${game.won.size} / ${game.cards.length} 組　ミス ${game.mistakes} 回`}
 function prompt(board,message,tone=''){
  const p=board.querySelector('.mp-prompt');
  p.textContent=message;p.dataset.tone=tone;
 }
 function reveal(board,i){
  const c=game.cards[i];
  board.querySelector('.mp-view').innerHTML=`<div class="mp-study">
   <div class="mp-heading"><b>${ic('check',18)}音声札 ${i+1}</b>${gPlayback(c)}</div>
   ${lineWords(c,'exwords',true)}<p>${esc(c.ja)}</p>
   ${link('grammar/'+c.grammarNo,'第'+(c.grammarNo+1)+'課　'+c.tag,'textbtn')}
  </div>`;
  applyKana()
 }
 function select(board,b,i){
  const s=game;
  stop();
  if(s.won.has(i)){
   s.active=null;
   board.querySelectorAll('.mp-audio').forEach(x=>x.setAttribute('aria-pressed','false'));
   board.querySelectorAll('.mp-miss').forEach(x=>x.classList.remove('mp-miss'));
   reveal(board,i);
   prompt(board,`${i+1}番の復習　${s.cards[i].ja}`,'good');
  }else{
   s.active=i;
   board.querySelectorAll('.mp-audio').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   board.querySelectorAll('.mp-miss').forEach(x=>x.classList.remove('mp-miss'));
   prompt(board,`${i+1}番の意味を右の札から選んでください。`,'active');
  }
  b.dataset.rate=String(s.rate);play(b)
 }
 function check(board,b,i){
  const s=game;
  if(s.won.has(i))return;
  const k=s.active;
  if(k===null){prompt(board,'先に、左の番号を選んで音声を聞きましょう。');return}
  if(i!==k){
   s.missed.add(k);s.mistakes++;
   b.classList.add('mp-miss');
   prompt(board,`${k+1}番は別の意味です。もう一度聞いてみましょう。`,'retry');
   stop();play(board.querySelector(`.mp-audio[data-i="${k}"]`))
  }else{
   stop();s.won.add(i);s.active=null;
   const audio=board.querySelector(`.mp-audio[data-i="${i}"]`);
   audio.classList.add('mp-done');audio.setAttribute('aria-pressed','false');
   audio.setAttribute('aria-label',`音声札${i+1}を復習　${s.cards[i].ja}`);
   audio.innerHTML=ic('check',20);
   b.classList.add('mp-done');b.disabled=true;b.dataset.num=String(i+1);
   board.querySelectorAll('.mp-miss').forEach(x=>x.classList.remove('mp-miss'));
   prompt(board,`正解！　${i+1}番　${s.cards[i].ja}`,'good');
   reveal(board,i);
   if(s.won.size===s.cards.length){
    s.completed=true;
    const missedCards=[...s.missed].map(j=>s.cards[j]);
    saveGameResult('pairs',s.n,s.cards,missedCards);
    board.querySelector('.mp-result').innerHTML=`<div class="mp-summary" tabindex="-1"><h3>${s.mistakes?'全組そろいました！':'全組、一度で正解！'}</h3><p>一度で正解　${s.cards.length-s.missed.size} / ${s.cards.length} 組　・　ミス ${s.mistakes} 回</p>${gameEndActions('pairs',s.n,missedCards.length>0)}</div>`;
    board.querySelector('.mp-summary').focus()
   }else{
    board.querySelector('.mp-audio:not(.mp-done)')?.focus({preventScroll:true})
   }
  }
  board.querySelector('.mp-count').textContent=count()
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('#gameBoard .mp-table button[data-act^="mp-"]');
  if(!b||b.disabled||!game)return;
  const board=b.closest('.mp-table');
  if(b.dataset.act==='mp-speed'){
   const r=Number(b.dataset.rate);if(r!==1&&r!==.68)return;
   game.rate=r;
   board.querySelectorAll('[data-act="mp-speed"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   if(game.active!==null)select(board,board.querySelector(`.mp-audio[data-i="${game.active}"]`),game.active);
   return
  }
  const i=Number(b.dataset.i);
  if(!Number.isInteger(i)||!game.cards[i])return;
  if(b.dataset.act==='mp-hear')select(board,b,i);
  if(b.dataset.act==='mp-meaning'&&!game.completed)check(board,b,i);
 });
 return {open}
})();
