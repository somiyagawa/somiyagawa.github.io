'use strict';
const DigGames=(()=>{
 const names={field:'発掘現場の判断クイズ',memory:'発掘神経衰弱',spell:'翻字パズル'};
 const action=(key,label,cls='outline',index='',attrs='')=>btn('dig',label,cls,`type="button" data-dig="${key}" data-i="${index}" ${attrs}`);
 const picture=c=>MasriVocab.art(c,'small');
 const face=c=>`<span class="vg-form">${ar(esc(c.ar))}<bdi class="vg-trans" dir="ltr">${esc(c.lat)}</bdi></span>`;
 const audio=c=>'<div class="dg-audio">'+sound(c,false,true)+sound(c,true,true)+'</div>';
 const pool=()=>vocab.filter(c=>DigField.questions.has(c.id));
 const record=mode=>(state.digGames??={})[mode]??={pass:{},weak:{},rounds:0};
 const groupList=()=>[...new Set(pool().map(c=>c.tag))];
 function filtered(){const tag=groupList()[scope];return pool().filter(c=>!tag||c.tag===tag)}
 let scope=-1,s=null;
 function layout(title,body,home=false){
  return `<section class="vg-game dg"><div class="g-split"><h1>${title}</h1>${home?link('words/12','考古学の単語帳','textbtn'):link('vocab/dig','ゲームを選ぶ','textbtn')}</div>${body}</section>`
 }
 function menu(){
  const cards=filtered(),groups=groupList();
  const filters=['全分野',...groups].map((t,i)=>action('scope',esc(t),'chip',i-1,`aria-pressed="${scope===i-1}"`)).join('');
  const modes=Object.keys(names).map(mode=>{
   const r=record(mode),weak=cards.filter(c=>r.weak[c.id]).length,passed=cards.filter(c=>r.pass[c.id]).length;
   const mem=mode==='memory',enough=mem?2:1;
   const caption=mode==='field'?'調査の場面を読み、報告に使う語を4択から選びます。':mem?'伏せた絵札と単語札をめくり、組をそろえます。':'絵を見て、文字のかけらを並べます。長母音や子音の印に注目。';
   return `<article class="panel dg-mode"><h2>${names[mode]}</h2><p>${caption}</p>
    <div class="vg-progress"><b>クリア ${passed} / ${cards.length} 語</b>${bar(passed,cards.length)}</div>
    ${link('vocab/dig/'+mode,(mem?'4組':'5問')+'で遊ぶ '+ic('play',15))}
    ${weak>=enough?action('weak','苦手な語で練習（'+weak+'語）','textbtn',mode):''}</article>`
  }).join('');
  return layout('考古学ゲーム',`<div class="dg-strip" aria-hidden="true">${cards.filter((_,i)=>i%Math.ceil(cards.length/4)===0).map(picture).join('')}</div>
   <div class="dg-scope" role="group" aria-label="出題範囲">${filters}</div>
   <div class="vg-modes">${modes}</div><div class="vg-links">${link('vocab','絵札・単語テスト','outline')}${link('dig','発掘編','textbtn')}</div>`,true)
 }
 function start(mode,provided){
  const r=record(mode),mem=mode==='memory';
  const cards=mix(provided||filtered()).sort((a,b)=>Number(!!r.pass[a.id])-Number(!!r.pass[b.id])).slice(0,mem?4:5);
  if(cards.length<(mem?2:1)){s=null;return menu()}
  s={cards,mode,misses:new Set(),at:0,finished:false,independent:0};
  if(mem)Object.assign(s,{deck:[...cards,...mix(cards)],won:new Set(),open:[],tries:0});
  else if(mode==='field')prepareField();
  else prepare();
  return board()
 }
 function markCard(c){
  const r=record(s.mode);
  if(s.misses.has(c)){delete r.pass[c.id];r.weak[c.id]=1}
  else{r.pass[c.id]=1;delete r.weak[c.id];s.independent++}
  save(true)
 }
 function progress(meta){
  const n=s.cards.length,mem=s.mode==='memory',done=mem?s.won.size:s.at+Number(s.solved);
  return `<div class="vg-progress"><b>${mem?done:s.at+1} / ${n} ${mem?'組':'問'}</b>${bar(done,n)}<span>${meta}</span></div>`
 }
 function memory(){
  const n=s.cards.length,wrong=s.open.length===2;
  const columns=['絵札','単語札'].map((label,side)=>{
   const tiles=s.deck.slice(n*side,n*(side+1)).map((c,j)=>{
    const i=j+side*n,won=s.won.has(c),show=won||s.open.includes(i);
    const content=show?(side?face(c):picture(c)):`<span class="dg-num">${side?String.fromCharCode(65+j):j+1}</span>`;
    return action('flip',content+(won?'<span class="dg-check">✓</span>':''),'dg-tile '+(won?'dg-won':show?wrong?'dg-wrong':'dg-open':'dg-shut'),i,show?'disabled':`aria-label="${label}${side?String.fromCharCode(65+j):j+1}をめくる"`)
   }).join('');
   return `<div class="dg-stack"><b>${label}</b>${tiles}</div>`
  }).join('');
  const message=s.won.size===n?'全組完成！　'+esc(s.last.ja):wrong?'違う組です。位置を覚えて、次の札をめくりましょう。':s.open.length?(s.open[0]<n?'右の単語札をめくりましょう。':'左の絵札をめくりましょう。'):s.last?'正解！　'+esc(s.last.ja):'左右から1枚ずつめくり、同じ意味の組を探しましょう。';
  return progress('挑戦 '+s.tries+'回')+`<div class="dg-message" role="status">${message}${!wrong&&!s.open.length&&s.last?audio(s.last):''}${wrong?action('hide','伏せる','textbtn'):''}</div>
   <div class="dg-board">${columns}</div>${s.won.size===n?'<div class="dg-buttons">'+action('result','結果を見る','primary')+'</div>':''}`
 }
 function flip(i){
  const n=s.cards.length,c=s.deck[i];
  if(!c||s.won.has(c)||s.open.includes(i))return;
  if(s.open.length===2)s.open=[];
  if(s.open.length&&(s.open[0]<n)===(i<n)){
   toast(i<n?'右の単語札を選んでください。':'左の絵札を選んでください。');return
  }
  s.open.push(i);
  if(s.open.length===1)return update(i<n?'flip-right':'flip-left');
  const other=s.deck[s.open[0]];
  s.tries++;
  if(c===other){s.won.add(c);s.last=c;s.open=[];markCard(c)}
  else for(const x of [c,other]){s.misses.add(x);markCard(x)}
  update(s.won.size===n?'result':s.open.length?'hide':'flip-left')
 }
 // Keep punctuation and word boundaries visible. Every correct piece has its
 // own physical tile even if a letter or group occurs more than once.
 function prepareField(){
  const c=s.cards[s.at];
  const others=mix(pool().filter(x=>x.group===c.group&&x.id!==c.id));
  Object.assign(s,{choices:mix([c,...others.slice(0,3)]),solved:false,picked:null})
 }
 function field(){
  const c=s.cards[s.at];
  const prompt=DigField.questions.get(c.id);
  const options=s.choices.map((x,i)=>{
   const status=!s.solved?'':x===c?' dg-yes':x===s.picked?' dg-no':'';
   const label=!s.solved?'':(x===c?'正解　':x===s.picked?'選択　':'')+esc(x.ja);
   return action('field',face(x)+(label?'<span>'+label+'</span>':''),'dg-option'+status,i,s.solved?'disabled':'')
  }).join('');
  const reveal=s.solved?`<div class="dg-answer"><div>${picture(c)}</div><div><b role="status">${s.picked===c?'正解！':'正解は '+esc(c.lat)}　${esc(c.ja)}</b>${audio(c)}<p>${esc(c.memo)}</p></div></div>
   ${action('next',s.at+1===s.cards.length?'結果を見る':'次の場面','primary')}`:'';
  return progress('正解 '+s.independent)+`<div class="panel vg-sheet dg-field"><small>${esc(c.tag)}</small><h2>${esc(prompt)}</h2>
   <div class="dg-options">${options}</div>${reveal}</div>`
 }
 function prepare(){
  const raw=s.cards[s.at].lat.normalize('NFC');
  const parts=[],seams=[''];
  for(const run of raw.match(/[\p{L}\p{M}]+|[^\p{L}\p{M}]+/gu)||[]){
   if(!/^\p{L}/u.test(run)){seams[parts.length]+=run;continue}
   const letters=run.match(/\p{L}\p{M}*/gu);
   const step=letters.length<5?1:letters.length<11?2:3;
   for(let i=0;i<letters.length;i+=step){parts.push(letters.slice(i,i+step).join(''));seams.push('')}
  }
  const swaps={a:'ā',ā:'a',i:'ī',ī:'i',u:'ū',ū:'u',ē:'e',e:'ē',o:'ō',ō:'o',ʔ:'ʕ',ʕ:'ʔ',ḥ:'h',h:'ḥ',š:'s',s:'š',ṭ:'t',t:'ṭ',k:'q',q:'k',ḍ:'d',d:'ḍ'};
  const extras=mix(parts.map(p=>p.replace(/[aāiīuūēeoōʔʕḥhšsṭtkqḍd]/u,x=>swaps[x])));
  const decoys=[...new Set([...extras,...mix(['š','ṭ','ḥ','ʕ','ō','i','a'])])].filter(x=>!parts.includes(x)).slice(0,2);
  const tiles=mix([...parts,...decoys]);
  if(parts.every((v,i)=>v===tiles[i]))tiles.unshift(tiles.pop());
  Object.assign(s,{parts,seams,tiles,used:[],solved:false,shown:false,message:''})
 }
 const mismatch=()=>s.parts.findIndex((p,i)=>p!==s.tiles[s.used[i]]);
 function puzzle(){
  const c=s.cards[s.at],full=s.used.length===s.parts.length;
  const slots=s.parts.map((_,i)=>`${esc(s.seams[i])}<span class="dg-slot">${esc(s.tiles[s.used[i]]||'')}</span>`).join('')+esc(s.seams.at(-1));
  const keys=s.tiles.map((p,i)=>action('piece',esc(p),'dg-piece',i,s.used.includes(i)||full?'disabled':'')).join('');
  const reveal=`<div class="vg-feedback ${s.misses.has(c)?'vg-no':'vg-ok'}"><b role="status">${s.shown?'答えを確認':'正解！'}</b>${face(c)}${audio(c)}<p class="vg-explain">${esc(c.memo)}</p></div>
  ${action('next',s.at+1===s.cards.length?'結果を見る':'次の問題','primary')}`;
  return progress('自力で正解 '+s.independent)+`<div class="panel vg-sheet dg-puzzle">${picture(c)}<h2>${esc(c.ja)}</h2>
   ${s.solved?reveal:`<p class="dg-guide">左から順に翻字を作りましょう。2枚余ります。</p>
   <div class="dg-slots" aria-live="polite" dir="ltr">${slots}</div>
   <div class="dg-keys" dir="ltr">${keys}</div>
   <p role="status" class="dg-note">${esc(s.message)}</p>
   <div class="dg-buttons">${action('undo','1つ戻す','outline','',s.used.length?'':'disabled')}${action('check','答え合わせ','primary','',full?'':'disabled')}</div>
   <div class="dg-buttons">${action('hint','ヒントを使う','textbtn')}${action('show','答えを見る','textbtn')}</div>`}
   </div>`
 }
 function solve(shown){
  s.solved=true;s.shown=shown;markCard(s.cards[s.at]);update('next')
 }
 function finish(){
  const n=s.cards.length,mem=s.mode==='memory',miss=[...s.misses];
  const rows=s.cards.map(c=>`<div class="vg-row">${picture(c)}${face(c)}<span>${esc(c.ja)}</span>${audio(c)}${s.misses.has(c)?'<small>要復習</small>':''}</div>`).join('');
  return `<div class="panel vg-sheet"><h2>${mem?n+'組を'+s.tries+'回で完成':n+'問中 '+s.independent+'問を自力で正解'}</h2>
   <p>${miss.length?'もう一度練習したい語が '+miss.length+' 語あります。':'全問クリアしました！'}</p>
   <div class="dg-buttons">${miss.length?action('retry','要復習だけ練習','primary'):''}${action('again','次のセット','outline')}</div>${rows}</div>`
 }
 function complete(){s.finished=true;record(s.mode).rounds++;save(true);update('again')}
 function board(){return layout(names[s.mode],s.finished?finish():s.mode==='memory'?memory():s.mode==='field'?field():puzzle())}
 function update(focus,html=board()){
  main.innerHTML=html;
  const target=focus==='scope'?'[data-dig="scope"][aria-pressed="true"]':focus==='flip-left'||focus==='flip-right'?`.dg-stack:${focus==='flip-left'?'first':'last'}-child .dg-shut`:`[data-dig="${focus}"]:not(:disabled)`;
  const el=main.querySelector(target)||main;
  el.focus({preventScroll:true});
  if(el!==main)el.scrollIntoView({block:'nearest'});
  if(['start','again','new-question'].includes(focus))window.scrollTo(0,0)
 }
 function render(mode){
  s=null;
  if(!pool().length)return layout('考古学ゲーム','<p>考古学の語彙を読み込めませんでした。</p>',true);
  return Object.hasOwn(names,mode)?start(mode):menu()
 }
 function click(b){
  const act=b.dataset.dig,i=+b.dataset.i;
  stop();
  if(act==='scope'&&!s){scope=i;return update('scope',menu())}
  if(act==='weak'&&!s){
   const mode=b.dataset.i;
   return update('start',start(mode,filtered().filter(c=>record(mode).weak[c.id])))
  }
  if(!s)return;
  if(s.finished){
   if(act==='again'||act==='retry')return update('start',start(s.mode,act==='retry'?[...s.misses]:null));
   return
  }
  if(s.mode==='memory'){
   if(act==='flip')return flip(i);
   if(act==='hide'){s.open=[];s.last=null;return update('flip-left')}
   if(act==='result'&&s.won.size===s.cards.length){return complete()}
   return
  }
  if(s.solved){
   if(act!=='next')return;
   if(++s.at===s.cards.length){return complete()}
   if(s.mode==='field')prepareField();else prepare();return update('new-question')
  }
  if(s.mode==='field'){
   if(act!=='field'||!s.choices[i])return;
   const card=s.cards[s.at];
   s.picked=s.choices[i];s.solved=true;
   if(s.picked!==card)s.misses.add(card);
   markCard(card);return update('next')
  }
  const c=s.cards[s.at],full=s.used.length===s.parts.length;
  s.message='';
  if(act==='piece'&&!full&&s.tiles[i]&&!s.used.includes(i))s.used.push(i);
  if(act==='undo')s.used.pop();
  if(act==='show'){s.misses.add(c);return solve(true)}
  if((act==='check'&&full)||act==='hint'){
   const at=mismatch();
   if(at<0)return solve(false);
   s.misses.add(c);markCard(c);
   s.used.length=at;
   if(act==='hint'){
    s.used.push(s.tiles.findIndex((p,j)=>!s.used.includes(j)&&p===s.parts[at]));
    s.message=(at+1)+'枚目に「'+s.parts[at]+'」を置きました。'
   }else s.message=(at+1)+'枚目から選び直しましょう。'
  }
  update(s.used.length===s.parts.length?'check':'piece')
 }
 function banner(){
  return `<aside class="dg-entry" aria-label="考古学の学習">
   <span class="dg-sample" aria-hidden="true"></span>
   <div><strong>考古学のことば</strong><p>遺構・土器・測量・保存修復</p></div>
   <div class="line">${link('vocab/field','発掘の実践会話','primary')}${link('words/12','絵と音声で64語','outline')}${link('vocab/dig','考古学ゲーム '+ic('play',13),'outline')}</div>
  </aside>`
 }
 return {render,click,banner}
})();
