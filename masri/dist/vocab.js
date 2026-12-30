'use strict';
// The word ID is the only link between a drawing, its audio and the original card.
const MasriVocab=(()=>{
 const vocabModes=[
  ['flip','絵札で思い出す','絵と意味から発音を思い出し、裏面で確認。','cards'],
  ['listen','聞いて絵を選ぶ','音声に合う絵札を4枚から選びます。','phones'],
  ['recall','絵からことばへ','絵札と日本語を見て、カイロ口語を選びます。','vocab'],
  ['pairs','音と絵のペア','音を鳴らして、対応する絵札をそろえます。','shuffle'],
  ['write','聞いて書く','アラビア文字か翻字を入力して、音の違いを確認。','note']
 ];
 const morphModes=[
  ['verb','動詞活用','主語と場面に合う形を選択。過去・裸の非過去・b- 形・未来。','review'],
  ['plural','名詞の複数形','母音が変わる形と、語尾を付ける形を見分けます。','list'],
  ['dual','名詞の双数形','「二つ」を一語で。語幹と -ēn のつなぎ目に注目。','cards'],
  ['construct','名詞の連語形','「〜の…」を作るとき、最初の名詞はどう変わる？','book']
 ];
 const vg=(action,label,style='primary',attrs='')=>btn('vg',label,style,'data-vg="'+action+'" '+attrs);
 const cue=c=>MasriCues[c.group][1+Number(c.id.split('-')[1])];
 // Illustration sheets, indexed by stable word IDs rather than by search order.
 const series=(group,n=16)=>Array.from({length:n},(_,i)=>'w'+group+'-'+i);
 const paintings=new Map([
  ...series(63,15),'w17-9',...series(7),...series(8),...series(18),
  ...series(67,14),'w1-9','w1-8',
  'w1-0','w1-1','w1-3','w1-4','w1-5','w1-6','w1-7','w2-1',
  'w2-6','w2-7','w2-8','w2-9','w3-1','w3-4','w3-6','w19-9',
  ...series(113),...series(114),...series(115),...series(116),
  ...series(19,9),'w19-10','w19-11','w19-12','w19-13','w19-14','w20-8','w20-2',
  ...series(13),...series(59,8),'w59-10','w59-11','w59-12','w59-13','w58-0','w22-6','w22-9','w22-10'
 ].map((id,i)=>[id,i]));
 function art(c,size=''){
  const paint=paintings.get(c.id);
  const n=paint===undefined?MasriCues[c.group][0]:0,symbols=paint===undefined?cue(c).split(' '):[];
  const inside=paint!==undefined
   ? `<span class="vg-paint" aria-hidden="true" style="background-image:url(vocab-paint-${Math.floor(paint/16)}.webp);background-position:${(paint%4)*100/3}% ${(Math.floor(paint/4)%4)*100/3}%"></span>`
   : `<span class="vg-scene" style="background-position:${n%4*100/3}% ${Math.floor(n/4)*100/3}%" aria-hidden="true"></span><span class="vg-signs" dir="ltr" aria-hidden="true">${symbols.map(x=>`<span>${esc(x)}</span>`).join('')}</span>`;
  const cls='vg-art '+size+(paint!==undefined?' painted':'');
  return size==='tile'?btn('show',inside,cls,`data-id="${c.id}" aria-label="${esc(c.ja)}の絵札と覚え方"`):`<span class="${cls}" role="img" aria-label="${esc(c.ja)}の記憶のヒント">${inside}</span>`;
 }
 const banner=()=>(typeof DigGames==='undefined'?'':DigGames.banner())+`<div class="vg-banner"><span class="vg-scene" aria-hidden="true"></span><div><b>音と絵で覚える</b><p>検索した語や、しおりを付けた語だけでも遊べます。</p></div><div class="line">${vg('filtered',ic('cards')+'絵札・テスト','primary') }${link('morph','活用・名詞ゲーム','outline')}</div></div>`;
 let selected='all',filter='all',withAudio=false,limit=10,returnSearch=null,selection=[],sessionNow=null;
 function restore(){
  if(returnSearch?.path===location.hash){
   ({range,category,query,starOnly,wordPage}=returnSearch);
   returnSearch=null;
  }
 }
 const title=mode=>[...vocabModes,...morphModes].find(r=>r[0]===mode)?.[1]||'';
 const stats=()=>state.wordGames??={passed:{},weak:{},rounds:0};
 function bank(mode){
  if(morphModes.some(r=>r[0]===mode))return buildMasriMorph(mode,filter).filter(c=>!withAudio||c.audio);
  if(selected==='book')return vocab.filter(c=>state.stars.includes(c.id));
  if(selected==='search')return selection;
  if(selected==='all')return vocab;
  if(selected==='archaeology')return vocab.filter(c=>DigField.questions.has(c.id));
  return vocab.filter(c=>c.group===+selected)
 }
 function options(entries,chosen){
  return entries.map(([v,t])=>`<option value="${v}"${String(chosen)===String(v)?' selected':''}>${esc(t)}</option>`).join('')
 }
 const illustrated=(c)=>art(c,'small')+'<span>'+esc(c.ja)+'</span>';
 function form(c){
  return `<span class="vg-form">${ar(esc(c.ar))}<bdi class="vg-trans" dir="ltr">${esc(c.lat)}</bdi></span>`
 }
 const homeLink=()=>returnSearch?.path.slice(1)||'words';
 function menu(morph){
  const source=morph?morphModes:vocabModes,set=stats();
  const pool=morph?[]:bank('flip');
  const passed=pool.filter(c=>set.passed[c.id]).length;
  const heading=morph?'動詞活用・名詞ゲーム':'絵札・単語テスト';
  const pickScope=options([['all','全分野　'+vocab.length+'語'],...(typeof DigField==='undefined'?[]:[['archaeology','考古学　64語']]),...(selection.length&&selection.length!==vocab.length?[['search','単語帳の絞り込み　'+selection.length+'語']]:[]),['book','しおりの単語　'+vocab.filter(c=>state.stars.includes(c.id)).length+'語']],selected)+groups.map((g,i)=>options([[i,g+'（'+words[g].length+'語）']],selected)).join('');
  const modes=source.map(([mode,name,desc,icon])=>{
   const cards=morph?bank(mode):pool;
   const weak=cards.filter(c=>set.weak[c.id]).length;
   const off=cards.length<(mode==='pairs'?2:1);
   const count=mode==='pairs'?Math.min(4,cards.length)+'組':Math.min(limit,cards.length)+'問';
   const seen=morph?cards.filter(c=>set.passed[c.id]).length:0;
   return `<article class="panel vg-mode"><button data-act="vg" data-vg="start" data-mode="${mode}" ${off?'disabled':''}><span class="vg-icon">${ic(icon,24)}</span><span><b>${name}</b><small>${desc}</small></span><strong>${off?'対象なし':count} ${ic('play',12)}</strong></button>
   ${morph||weak?`<div class="vg-mode-info">${morph?`<span>正解済み　${seen} / ${cards.length}</span>`:''}${weak&&mode!=='pairs'?vg('weak',ic('review',15)+'苦手を復習 '+weak+'問','textbtn',`data-mode="${mode}"`):''}</div>`:''}</article>`
  }).join('');
  return `<section class="vg-home"><div class="g-split"><h1>${heading}</h1>${link(morph?'grammar':homeLink(),ic('arrowLeft',16)+(morph?'文法の目次':'単語帳に戻る'),'textbtn')}</div>
  ${!morph&&typeof DigGames!=='undefined'?DigGames.banner():''}<div class="vg-set"><label>${morph?'動詞の出題範囲':'単語の出題範囲'}<select id="vg-scope">${morph?options([['all','すべての系列'],[0,'過去'],[1,'裸の非過去'],[2,'b- 非過去'],[3,'ha- 未来']],filter):pickScope}</select></label>
  <label>問題数<select id="vg-limit">${options([5,10,20].map(n=>[n,n+'問']),limit)}</select></label></div>
  ${morph?`<label class="vg-audio-only"><input type="checkbox" id="vg-sample" ${withAudio?'checked':''}>音声付きの問題だけに絞る</label><p class="vg-caption">解答後に語形の違いを確認できます。音声付きの問題は、正解の語形や例文を通常・低速で聞けます。</p>`:
   pool.length?`<div class="vg-progress"><b>覚えた語　${passed} / ${pool.length}</b>${bar(passed,pool.length)}</div><p class="vg-caption">未学習の語を優先します。挿絵は場面、左から読む絵記号は意味を思い出すヒントです。</p>`:
   '<p class="vg-caption">この範囲にはまだ単語がありません。単語帳でしおりを付けるか、範囲を変更してください。</p>'}
  <div class="vg-modes">${modes}</div><div class="vg-links">${morph?link('vocab','絵札・単語テスト','outline')+link('verbs','動詞活用一覧','textbtn')+link('plurals','不規則複数形一覧','textbtn'):link('morph','動詞活用・名詞ゲーム','outline')+link('grammar/games/0','文法テスト','textbtn')}</div></section>`
 }
 const clean=s=>s.normalize('NFC').toLowerCase().replace(/[\s.,،?؟!‿\-‐‑ـ\u064B-\u0652]/gu,'').replace(/[أإآ]/g,'ا');
 function unique(arr,max){
  const result=[];
  for(const x of arr){
   if(!result.some(y=>clean(y.ar)===clean(x.ar)||clean(y.lat)===clean(x.lat)||y.ja.split(/[・（、]/)[0]===x.ja.split(/[・（、]/)[0]))result.push(x);
   if(result.length===max)break;
  }
  return result
 }
 function open(which,parts){
  const morph=which==='morph',mode=parts[1];
  if(!morph&&mode==='dig'){sessionNow=null;return DigGames.render(parts[2])}
  if(!(morph?morphModes:vocabModes).some(x=>x[0]===mode)){sessionNow=null;return menu(morph)}
  return begin(mode,null,parts[2]==='weak')
 }
 function begin(mode,provided=null,weak=false){
  const morph=morphModes.some(x=>x[0]===mode);
  const set=stats(),pool=provided||bank(mode);
  const candidates=provided?mix(pool):mix(pool.filter(c=>!weak||set.weak[c.id])).sort((a,b)=>Number(!!set.passed[a.id])-Number(!!set.passed[b.id]));
  const cards=mode==='pairs'?unique(candidates,4):candidates.slice(0,limit);
  if(!cards.length||mode==='pairs'&&cards.length<2){sessionNow=null;return menu(morph)}
  sessionNow={mode,morph,cards,at:0,misses:[],streak:0,best:0,right:0,finished:false};
  if(mode==='pairs')Object.assign(sessionNow,{left:mix(cards),rightSide:mix(cards),won:new Set(),picked:null,errors:0});
  return draw()
 }
 function draw(){
  const s=sessionNow,c=s.cards[s.at];
  if(!c)return finish();
  if(s.mode==='pairs')return pairs();
  s.graded=false;s.reveal=false;
  if(s.morph)s.choices=mix(c.answers);
  else if(['listen','recall'].includes(s.mode)){
   const pool=bank(s.mode);
   const local=mix(pool.filter(x=>x.group===c.group));
   s.choices=mix(unique([c,...local,...mix(pool),...mix(vocab)],4));
  }
  return question()
 }
 const frame=(body,progress=true)=>{
  const s=sessionNow,total=s.cards.length,match=s.mode==='pairs',at=match?s.won.size:s.at+Number(s.graded);
  return `<section class="vg-game"><div class="g-split"><h1>${title(s.mode)}</h1>${link(s.morph?'morph':'vocab','練習を選ぶ','textbtn')}</div>
  ${progress?`<div class="vg-progress"><b>${match?at+' / '+total+' 組':(s.at+1)+' / '+total+' 問'}</b>${bar(at,total)}<span>${match?'ミス '+s.errors+'回':'連続正解 '+s.streak}</span></div>`:''}${body}</section>`
 };
 const dictation=()=>`<form id="vg-dict"><label>聞こえた単語を入力<input id="vg-input" dir="auto" required autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="アラビア文字・翻字"></label><div class="vg-keypad">${Array.from('āīūēōʔʕḫġḥšṣḍṭẓ').map(k=>vg('key',k,'chip',`type="button" data-char="${k}"`)).join('')}</div><button class="primary" type="submit">答え合わせ</button> ${vg('skip','答えを見る','textbtn','type="button"')}</form>`;
 function question(){
  const s=sessionNow,{mode,morph,graded,reveal}=s,c=s.cards[s.at],answer=morph?c.answers[0]:c;
  let top,body='';
  if(morph)top=`<h2>${esc(c.title)}</h2><p>${esc(c.ja)}</p>${form(c)}`;
  else if(mode==='listen'||mode==='write')top=`<h2>${mode==='listen'?'聞こえた語に合う絵札は？':'何と発音していますか？'}</h2>${gPlayback(c,true)}`;
  else top=`<small>${esc(c.tag)}</small>${art(c)}<h2>${esc(c.ja)}</h2>`;
  if(graded)body=feedback(c,answer);
  else if(mode==='flip'){
   body=reveal?`<div class="vg-back">${detail(c)}<div class="line middle">${vg('again','もう一度','outline')}${vg('known',ic('check')+'言えた')}</div></div>`:vg('reveal','裏返して発音を確かめる');
  }else if(mode==='write')body=dictation();
  else body=`<div class="vg-choices">${s.choices.map((x,i)=>vg('pick',mode==='listen'?illustrated(x):form(x),'vg-choice',`data-index="${i}"`)).join('')}</div>`;
  return frame(`<div class="panel vg-sheet"><div class="vg-prompt">${top}</div>${body}</div>`)
 }
 function detail(c){
  return `<div class="vg-detail">${lineWords(c,'exwords','audio')}${gPlayback(c)}${mark(c)}</div><p class="vg-explain">${esc(c.memo)}</p>`
 }
 function feedback(c,answer){
  const s=sessionNow,chosen=s.chosen;
  const wrong=chosen&&typeof chosen==='object'?s.mode==='listen'?chosen.ja:chosen.lat:chosen;
  const morphAnswer=s.morph?`${form(answer)}${c.audio?(c.example?'<small>例文の音声</small>':'')+gPlayback({lat:c.audio,ar:answer.ar}):'<small>この語形の音声は未収録です。</small>'}${c.example?`<p>${esc(c.example)}</p>`:''}
  <p class="vg-explain">${esc(c.explanation)}</p>${link(c.ref,'解説・一覧を見る','textbtn')}`:`${['listen','write'].includes(s.mode)?art(c,'small'):''}${detail(c)}`;
  return `<div class="vg-feedback ${s.ok?'vg-ok':'vg-no'}" ><b role="status">${s.ok?'正解！':'もう一度覚えよう'}</b>${!s.ok&&wrong?`<p>あなたの答え　<bdi>${esc(wrong)}</bdi></p>`:''}${morphAnswer}</div>${vg('next',(s.at===s.cards.length-1?'結果を見る':'次の問題')+ic('arrowRight',17))}`
 }
 function record(c,ok){
  const s=sessionNow,st=stats();
  if(ok){st.passed[c.id]=1;delete st.weak[c.id];s.streak++;s.right++;s.best=Math.max(s.best,s.streak)}
  else{delete st.passed[c.id];st.weak[c.id]=1;s.streak=0;if(!s.misses.includes(c))s.misses.push(c)}
  save(true)
 }
 function grade(ok,choice){
  const s=sessionNow;if(!s||s.graded||s.finished)return;
  stop();s.graded=true;s.ok=ok;s.chosen=choice;
  record(s.cards[s.at],ok);render(question(),true);
 }
 function finish(){
  const s=sessionNow,total=s.cards.length;
  if(!s.finished){s.finished=true;stats().rounds++;save(true)}
  const rows=s.misses.map(c=>`<div class="vg-row">${s.morph?form(c.answers[0])+(c.audio?gPlayback({lat:c.audio,ar:''}):'')+`<p>${esc(c.ja)}</p>`:art(c,'small')+form(c)+`<span>${esc(c.ja)}</span>`+sound(c)+mark(c)}</div>`).join('');
  return frame(`<div class="panel vg-sheet"><div class="over">RESULT</div><h2>${s.mode==='pairs'?total+'組 完成　ミス '+s.errors+'回':total+'問中 '+s.right+'問正解'}</h2><p>${s.misses.length?'苦手な語形や音をもう一度確かめましょう。':'すべて正解しました。'}</p>
   <div class="line middle">${s.misses.length?vg('retry','間違えた問題だけ復習') :''}${vg('more','次のセット','outline')}${link(s.morph?'morph':'vocab','練習を選ぶ','textbtn')}</div>${rows}</div>`,false)
 }
 function pairs(){
  const s=sessionNow;
  return frame(`<div class="panel vg-sheet vg-pairboard"><p>左で音を聞いて、右の絵札を選びましょう。</p>
   <div class="vg-pairs">${s.left.map((x,i)=>{
    const y=s.rightSide[i];
    return vg('hear',ic('speaker',19)+' '+(s.won.has(x)?esc(x.lat):'音声 '+(i+1)),'vg-audio '+(s.won.has(x)?'won':''),`data-index="${i}" aria-pressed="${s.picked===x}" ${s.won.has(x)?'disabled':''}`)+vg('match',illustrated(y),'vg-choice '+(s.won.has(y)?'won':''),`data-index="${i}" ${s.won.has(y)?'disabled':''}`)
   }).join('')}</div><div role="status" id="vg-hint">${esc(s.hint||'音声は何度でも聞けます。')}</div></div>`)
 }
 function render(html,focus=false){
  main.innerHTML=html;applyKana();
  const el=focus?$('button[data-vg="next"]',main):null;
  if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}
  else {main.focus({preventScroll:true});window.scrollTo(0,0)}
 }
 function advance(){stop();sessionNow.at++;render(draw())}
 document.addEventListener('change',e=>{
  const t=e.target;if(!['vg-scope','vg-limit','vg-sample'].includes(t.id))return;
  if(t.id==='vg-sample')withAudio=t.checked;else if(t.id==='vg-limit')limit=Number(t.value);else if(page==='morph')filter=t.value;else selected=t.value;
  render(menu(page==='morph'));$('#'+t.id)?.focus({preventScroll:true})
 });
 document.addEventListener('submit',e=>{
  if(e.target.id!=='vg-dict')return;
  e.preventDefault();const typed=$('#vg-input').value.trim(),c=sessionNow.cards[sessionNow.at];
  if(!clean(typed))return;
  grade([c.ar,c.lat].some(x=>clean(x)===clean(typed)),typed)
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-vg]');if(!b||b.disabled)return;
  const {vg:act,mode,index}=b.dataset;
  if(act==='filtered'){
   selection=filtered();if(!selection.length)return toast('検索条件に合う単語がありません。');
   returnSearch={range,category,query,starOnly,wordPage,path:location.hash};
   selected=selection.length===vocab.length?'all':'search';location.hash='vocab';return
  }
  if(act==='start'||act==='weak'){
   const h=page+'/'+mode+(act==='weak'?'/weak':'');
   if(location.hash==='#'+h)route();else location.hash=h;return
  }
  const s=sessionNow;if(!s||!['vocab','morph'].includes(page))return;
  const c=s.cards[s.at];
  if(act==='retry'){
   stop();render(begin(s.mode==='pairs'?'listen':s.mode,s.misses));return
  }
  if(act==='more'){stop();render(begin(s.mode));return}
  if(s.finished)return;
  if(act==='next'&&s.graded){advance();return}
  if(s.graded)return;
  if(act==='pick'){
   const x=s.choices[Number(index)];
   if(x)grade(s.morph?x===c.answers[0]:x.id===c.id,x)
  }
  if(act==='reveal'){s.reveal=true;render(question());const el=$('.vg-back button[data-act="play"]');if(el)play(el)}
  if(s.reveal&&(act==='known'||act==='again')){record(c,act==='known');advance()}
  if(act==='skip')grade(false);
  if(act==='key'){
   const input=$('#vg-input');input.setRangeText(b.dataset.char,input.selectionStart,input.selectionEnd,'end');input.focus()
  }
  if(act==='hear'){
   stop();s.picked=s.left[Number(index)];
   $$('[data-vg="hear"]').forEach(a=>a.setAttribute('aria-pressed',a===b?'true':'false'));
   b.dataset.lat=s.picked.lat;b.dataset.cairoOnly='1';play(b);$('#vg-hint').textContent='この音に合う絵札を選んでください。'
  }
  if(act==='match'){
   if(!s.picked){$('#vg-hint').textContent='左で音声を選んでください。';return}
   stop();const x=s.picked,y=s.rightSide[Number(index)];
   if(x!==y){s.errors++;if(!s.misses.includes(x))record(x,false);$('#vg-hint').textContent='もう一度。音声を聞き直して選べます。';return}
   s.won.add(x);s.picked=null;s.hint=x.lat+'　'+x.ja+'　正解！';
   if(!s.misses.includes(x))record(x,true);
   if(s.won.size===s.cards.length)render(finish());
   else{const scroll=window.scrollY;main.innerHTML=pairs();applyKana();window.scrollTo(0,scroll)}
  }
 });
 return {open,art,banner,restore,bank,begin,unique,clean}
})();
