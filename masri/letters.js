
'use strict';
const letterLesson=(()=>{
 const rows=[
  ['ا','アリフ','ā','kitāb','本の背のような縦棒。kitāb では直前の a を長く伸ばします。語頭の أ や إ では、アリフの上や下に声門閉鎖音の記号が載ります。'],
  ['ب','バー','b','bēt','家の床の下に点が一つ。上下の唇を合わせて声を出し、ぱっと離します。語頭形では下の点が目印です。'],
  ['ت','ター','t','tīn','上に点が二つ。舌先を上の歯の裏に当て、軽く離します。いちじくの tīn と、粘土の ṭīn を交互に聞いてみましょう。'],
  ['ث','サー','s','misāl','上に点が三つ。カイロでは「例」の misāl のように s と読む語も、「三」の talāta のように t と読む語もあります。'],
  ['ج','ギーム','g','gizīra','鉤の内側に点が一つ。カイロで「島」と言うときの出だしは、日本語の「ギ」のような硬い g です。'],
  ['ح','ハー','ḥ','ḥagar','点のない鉤。喉の奥を軽く狭め、声を出さずに息を通します。息だけの h と聞き比べてみましょう。'],
  ['خ','ハー','ḫ','ḫamsa','鉤の上に点が一つ。舌の奥を持ち上げ、隙間から息をこすります。ドイツ語 Bach の ch に近い音です。'],
  ['د','ダール','d','dēr','角を一つ曲がったら、そこで線は止まります。舌先を上の歯の裏に付け、声を出しながら離します。'],
  ['ذ','ザール','z','tazkara','ダールに点を一つ。「切符」の中では z と読みます。カイロでは語によって d になることもあります。'],
  ['ر','ラー','r','raʔm','線が下まで垂れます。舌先で上の歯茎を軽くはじいて r。続く ʔ は喉で一瞬、息を止める音です。'],
  ['ز','ザーイ','z','zamīl','ラーの上に点を一つ。歯の近くで息をこすり、声を添えます。喉に指を当て、s と交互に発音してみましょう。'],
  ['س','スィーン','s','samak','小さな歯が三つ。魚の背びれに見立てて samak。歯の間から細く息を出し、声は付けません。'],
  ['ش','シーン','š','šams','三つの歯の上に、三つの点。太陽の光を思い浮かべて šams。日本語の「シ」のように、s より少し奥で息をこすります。'],
  ['ص','サード','ṣ','ṣōt','横長の輪が目印。「音」の ṣ は、舌先で s を作りながら舌の奥を少し引きます。後ろの母音の響きにも注目。'],
  ['ض','ダード','ḍ','ḍēf','サードの上に点を一つ。舌の奥を少し引き、舌先では d を作ります。dēr の d と聞き比べてみましょう。'],
  ['ط','ター','ṭ','ṭīn','輪の上に縦棒。舌の奥を少し引いたまま t を出します。粘土の ṭīn といちじくの tīn は、出だしの子音で区別します。'],
  ['ظ','ザー','ẓ','ẓill','縦棒のそばに点を一つ。「影」では舌の奥を少し引いた z。カイロでは語によって ḍ とも読みます。'],
  ['ع','アイン','ʕ','ʕēn','文字の名を覚えるなら「目」の ʕēn（ア゛エーン）から。喉の奥を軽く狭め、声を響かせます。語中形は上の部分が閉じます。'],
  ['غ','ガイン','ġ','ġilāf','アインに点を一つ。ḫ と同じように舌の奥で隙間を作り、声を添えます。フランス語の r に近い響きです。'],
  ['ف','ファー','f','fūl','丸い豆のような輪の上に点が一つ。上の前歯を下唇にそっと触れさせ、隙間から息を出します。'],
  ['ق','カーフ（qāf）','ʔ / q','ʔalam','輪の上に点が二つ。カイロの「ペン」では、喉を一瞬閉じてから a を出します。地名 il-qāhira「カイロ」では舌の奥で q を作ります。<a href="#sounds/0">q と ʔ を聞き比べる</a>'],
  ['ك','カーフ','k','kilma','独立形の内側に小さな折れ線。語頭では斜めの線が上に伸びます。舌の奥を上あごに付けてから離し、k を作ります。'],
  ['ل','ラーム','l','luġa','長い縦棒の下が曲がり、左へつながります。舌先を上の歯茎に付けたまま、舌の両脇に声を通します。'],
  ['م','ミーム','m','maʕna','小さな輪に注目。語頭では長いしっぽが消えます。唇を閉じて鼻に声を通し、そのまま a へ移ります。'],
  ['ن','ヌーン','n','nūr','上に点が一つ。語頭では下に点のある ب と見分けましょう。舌先を上の歯茎につけ、鼻に声を通します。'],
  ['ه','ハー','h','haram','語頭形では輪が二つ。口を開いて軽く息を出します。ḥagar の ḥ と比べ、喉をゆるめて haram と言ってみましょう。'],
  ['و','ワーウ','w','waraʔa','小さな輪から線が下に垂れます。「紙」の最初は唇を丸めて w。「光」の nūr では長母音 ū を表します。'],
  ['ي','ヤー','y','yōm','出だしは日本語の「ヨ」に近い y。語頭形には下に点が二つ。「島」の gizīra では長母音 ī を表します。']
 ];
 const breaks='ادذرزو';
 const forms=g=>[g,breaks.includes(g)?'':g+'ـ',breaks.includes(g)?'':'ـ'+g+'ـ','ـ'+g];
 const labels=['独立形','語頭形','語中形','語末形'];
 const glyph=g=>`<bdi class="abcGlyph" lang="ar-EG" dir="rtl">${g}</bdi>`;
 let current=0,quiz;
 function detail(i){
  const [g,name,reading,lat,memo]=rows[i];
  const c=vocab.find(w=>w.lat===lat&&w.ar.includes(g));
  const clear=c.ar.replace(/\p{M}/gu,'');
  const before=clear.indexOf(g);
  const fromRight=before>0&&!breaks.includes(clear[before-1]);
  const toLeft=before<clear.length-1&&!breaks.includes(g);
  const shown=fromRight?(toLeft?2:3):(toLeft?1:0);
  const ink=esc(c.ar).replace(g,`<span class="abcInk">${g}</span>`);
  const word=lineWords(c,'letterWord',true).replace(`>${esc(c.ar)}</bdi>`,`>${ink}</bdi>`);
  return `<div class="abcTitle">${glyph(g)}<div class="grow"><span class="over">${pad(i+1)} / 28</span><h2>${name} <span>${reading}</span></h2></div>${mark(c)}</div>
   <div class="abcShapes" dir="rtl">${forms(g).map((f,j)=>`<div dir="ltr" class="${j===shown?'abcActual':''}"><small>${labels[j]}</small>${glyph(f||'−')}</div>`).join('')}</div>
   <div class="abcStudy"><div>${word}</div><div><p class="abcPlace">右から${before+1}字目の${labels[shown]}</p>${controls(c)}</div></div>
   ${memory(memo,'読み方と見分け方')}
   <div class="abcSteps"><button class="outline" data-abc-step="-1">前の字</button><button class="primary" data-abc-step="1">次の字</button></div>
   ${readingButtons()}`;
 }
 function question(){
  const answer=mix(rows.map((_,i)=>i).filter(i=>i!==current&&i!==quiz?.answer))[0];
  const g=rows[answer][0];
  const family=['بتثني','جحخ','دذرزو','سشصض','طظصض','عغحخ','فقوم','اكل','همن'].find(s=>s.includes(g));
  const others=mix(rows.map((_,i)=>i).filter(i=>i!==answer&&family.includes(rows[i][0]))).slice(0,2);
  quiz={answer,done:false};
  const shape=forms(g)[breaks.includes(g)?3:mix([1,2,3])[0]];
  return `<h3>同じ文字はどれ？</h3><p class="fine">つながった形を見て、独立形を選んでください。</p>
   <div class="abcTest">${glyph(shape)}<div class="abcAnswers" dir="rtl">${mix([answer,...others]).map(i=>`<button data-abc-answer="${i}">${glyph(rows[i][0])}</button>`).join('')}</div></div>
   <div class="abcCheck" role="status"></div>`;
 }
 function render(){
  return `<div class="topline">${link('levels/0','入門に戻る','textbtn')}${link('sounds',ic('sound',19)+'発音ラボ','textbtn')}</div>
   <h1>アラビア文字の音と形</h1>
   <p class="abcIntro">右上のアリフから左へ。文字を選んで、単語の中でどんな形と音になるか確かめましょう。</p>
   <div class="abcBoard">
    <section class="panel abcPicker"><h3>基本の28文字</h3><div class="abcLetters" dir="rtl">${rows.map(([g,name],i)=>`<button data-abc-id="${i}" title="${name}" aria-controls="abcLesson" aria-pressed="${i===current}" class="${breaks.includes(g)?'abcBreak':''}">${glyph(g)}</button>`).join('')}</div>
    <div class="abcKey"><span></span>左の文字につながらない6文字</div>
    <p class="fine">字形の横線はつながる側を示します。単語の途中でも、右とだけつながれば語末形、どちらにもつながらなければ独立形です。「−」は使わない形です。</p></section>
    <section class="panel abcLesson" id="abcLesson" aria-live="polite">${detail(current)}</section>
    <section class="panel abcQuiz">${question()}</section>
   </div>${phoneticNotice()}
   <p class="fine abcRefs">翻字は例の単語でのカイロの読みです。文字名は日本語での目安です。<br>参考　${ext('https://www.open.edu/openlearn/mod/oucontent/view.php?id=171153&amp;section=13','OpenLearn の字形表')}　${ext('https://resources.lingualism.com/egyptian-arabic/egyptian-arabic-orthography/','Lingualism の正書法')}　${ext('https://resources.lingualism.com/egyptian-arabic/egyptian-arabic-pronunciation/','発音')}</p>`;
 }
 function select(i,focus){
  stop();
  current=(i+rows.length)%rows.length;
  const panel=$('#abcLesson');
  panel.innerHTML=detail(current);
  applyKana();
  $$('[data-abc-id]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.abcId===current)));
  if(focus)panel.querySelector(`[data-abc-step="${focus}"]`).focus({preventScroll:true});
  const y=panel.getBoundingClientRect().top;
  if(y<0||y>window.innerHeight-230)panel.scrollIntoView({block:'start'});
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('.abcBoard button');
  if(!b||page!=='letters')return;
  const v=b.dataset;
  if(v.abcId!=null)select(+v.abcId);
  if(v.abcStep)select(current+Number(v.abcStep),v.abcStep);
  if(v.abcAgain!=null){$('.abcQuiz').innerHTML=question();$('.abcAnswers button').focus({preventScroll:true})}
  if(v.abcStudy!=null)select(quiz.answer);
  if(v.abcAnswer==null||quiz.done)return;
  const check=$('.abcCheck');
  if(Number(v.abcAnswer)!==quiz.answer){
   b.disabled=true;
   b.classList.add('abcWrong');
   check.textContent='点の数や位置、輪の形をもう一度見てみましょう。';
   return;
  }
  quiz.done=true;
  b.classList.add('abcRight');
  $$('.abcAnswers button').forEach(node=>node.disabled=true);
  check.innerHTML=`<strong>正解！ ${rows[quiz.answer][1]}</strong><button class="textbtn" data-abc-study>この字を開く</button><button class="soft" data-abc-again>次の問題</button>`;
 });
 return {render,detail};
})();
function letters(){return letterLesson.render()}

