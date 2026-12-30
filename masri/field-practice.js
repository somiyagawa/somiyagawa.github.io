'use strict';
// Exchanges reference zero-based indices in the existing excavation series.
// Each closing listening task combines indexed Cairene word clips.
const FieldPractice=(function(){
 const lessons=[
["朝礼で作業区を確認する","記録班","区画の入口で、立ち入りの可否と作業範囲を確認します。",[[21,4],[21,6],[21,8]],"mumkin は許可を求める一言。fēn は場所、minēn は動作の起点を聞くときに使います。","هنبدأ منين النهارده؟","hanibdaʔ minēn in-nahārda","今日はどこから始めますか？","من المربّع رقم تلاتة.","min il-murabbaʕ raʔm talāta","調査区の3番からです。","最初に作業する場所を指定してください。","3番は調査区の番号です。層や資料の番号と区別しましょう。"],
["糸の交点を押さえる","測量班","「角から」と言われたら、どの角かを聞き直し、図面と照合します。",[[45,0],[45,2],[45,4]],"min は「〜から」、gamb は「〜の隣」。il-ḫēṭēn の語末 -ēn は糸が二本あることを示します。","النقطة دي فين على الرسم؟","in-nuʔṭa di fēn ʕala r-rasm","図面ではこの点はどこですか？","هنا، جنب السلّم.","hina gamb is-sillim","ここです。階段の隣です。","図面で階段を目印にしてください。","gamb の次に目印を置きます。壁なら gamb il-ḥēṭa。"],
["土層の境を見分ける","記録班","断面の上層を指し、土色と湿り具合を別々に聞き取ります。",[[17,2],[28,0],[28,2]],"walla は「それとも」。乾湿の二択で聞くと、mablūl šwayya「少し湿っている」のように程度も返ってきます。","الحدّ واضح هنا؟","il-ḥadd wāḍiḥ hina","ここは境界がはっきりしていますか？","لأ، مش واضح.","laʔ miš wāḍiḥ","いいえ、はっきりしません。","手前では境界が見えません。観察結果を伝えてください。","miš wāḍiḥ は見え方の報告です。境界が存在しないとは言っていません。"],
["土器片を動かす前に","現場の同僚","亀裂のある破片を見つけました。触れる前に相談し、出土地点を言葉で残します。",[[14,0],[14,2],[14,10]],"balāš は動作を控えるように求める表現。出土地点の説明では guwwa「中」と gamb「隣」を重ねて位置を絞れます。","لقيتوا القطعة دي فين؟","liʔētu il-ʔiṭʕa di fēn","この破片はどこで見つけましたか？","جوّه الحفرة، جنب الحيطة.","guwwa l-ḥofra gamb il-ḥēṭa","穴の中、壁のそばです。","チームを代表して、穴と壁を目印に答えます。","liʔētu の -tu は複数の相手に向けた形。見つけた位置だけを報告し、原位置かどうかは保留します。"],
["座標と高さを聞き返す","測量班","測量担当に単位と高さの基準を尋ね、食い違う二つの値を確認します。",[[25,4],[25,8],[25,10]],"bil-mitr はメートル単位、bis-santi はセンチ単位。ir-raʔmēn は「その二つの数字」です。","ممكن نراجع الرقم تاني؟","mumkin nirāgiʕ ir-raʔm tāni","もう一度、数値を確認できますか？","أيوه، نراجع الرقمين.","aywa nirāgiʕ ir-raʔmēn","はい、両方の数値を見直しましょう。","片方だけでなく、二つとも照合することを提案します。","tāni は「もう一度」。返事の -ēn で確認対象を二つに広げます。"],
["撮影前後に尺度を確認する","撮影班","尺度が写ったかを聞き、資料番号の写りと再撮影の可否を確認します。",[[8,0],[8,8],[8,10]],"masṭara「物差し」は女性名詞なので bāyna、raʔm「番号」は男性名詞なので bāyin です。","المسطرة فين؟","il-masṭara fēn","物差しはどこですか？","هنا، جنب القطعة.","hina gamb il-ʔiṭʕa","ここ、資料片のそばです。","資料片のそばの物差しを指して答えます。","gamb のあとに物差しの位置を示す目印を置きます。"],
["袋とラベルを照合する","遺物担当","梱包を相談し、ラベルに必要な二つの番号と現状を照合します。",[[20,2],[20,6],[9,2]],"指差しながら raʔm il-ʔiṭʕa「遺物番号」と raʔm iṭ-ṭabaʔa「層番号」を対にして発音しましょう。","رقم القطعة مكتوب على الكيس؟","raʔm il-ʔiṭʕa maktūb ʕala l-kīs","袋に遺物番号は書いてありますか？","لأ، رقم الطبقة بسّ.","laʔ raʔm iṭ-ṭabaʔa bass","いいえ、層番号だけです。","袋には層番号しかありません。足りない情報が分かるように答えます。","文末の bass は「〜だけ」。書かれている番号の種類を限定します。"],
["接合と出土層を区別する","土器担当","接合する12番と15番。各片の出土層を確認してから、番号の扱いを相談します。",[[40,2],[40,4],[40,6]],"min anhi ṭabaʔa は「どの層から」。min nafs iṭ-ṭabaʔa に替えると「同じ層から？」と照合できます。","الحتّتين من نفس الطبقة؟","il-ḥittitēn min nafs iṭ-ṭabaʔa","二片は同じ層からですか？","لأ، كلّ حتّة من طبقة تانية.","laʔ kull ḥitta min ṭabaʔa tānya","いいえ、それぞれ別の層からです。","二片が別々の層から出たことを伝えます。","il-ḥittitēn は二片をまとめた双数形。kull ḥitta は一片ずつに注目する言い方です。"],
["終業時に申し送る","記録班","終わった記録と未照合の写真を分け、翌日の最初の作業を確認します。",[[15,0],[15,2],[15,8]],"lissa ma … š で「まだ〜していない」。完了した作業を先に述べ、bass「でも」で残りの仕事を続けます。","خلّصنا التسجيل؟","ḫallaṣna it-tasgīl","記録は終わりましたか？","أيوه، بسّ لسّه ما راجعناش الصور.","aywa bass lissa ma rāgiʕnāš iṣ-ṣuwar","はい。でも写真の照合はまだです。","記録済み、写真は未照合です。両方伝えてください。","ḫallaṣna と rāgiʕnāš の -na が「私たち」。未完了の作業だけを否定しています。"]
];
 const root='vocab/field',progress=()=>state.fieldPractice??={};
 const sketch=i=>`<span class="fp-sketch" aria-hidden="true" style="background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></span>`;
 const top=()=>`<div class="g-split"><h1>発掘調査の実践会話</h1>${link('dig','発掘編へ','textbtn')}</div>`;
 const num=i=>String(i+1).padStart(2,'0');
 function menu(){
  const n=lessons.filter((_,i)=>progress()[i]).length;
  return `<section class="vg-home fp">${top()}<p>朝礼から日報まで、現場の一日をカイロ口語で。場面を選び、調査員と同僚の役を交代してみましょう。</p>
  <div class="vg-progress"><b>応用問題の正解　${n} / ${lessons.length}</b>${bar(n,lessons.length)}</div>
  <div class="fp-scenes">${lessons.map(([title,team,goal],i)=>link(root+'/'+(i+1),`${sketch(i)}<div><small>${num(i)}　${team}${progress()[i]?'　✓ 正解済み':''}</small><h2>${title}</h2><p>${goal}</p></div>`,'fp-scene')).join('')}</div>
  <div class="line">${link('vocab/gallery/6','遺構と土層の絵札','outline')}${link('vocab/dig','考古学ゲーム','outline')}</div>
  <p class="vg-caption">会話と出土状況は練習用の作例です。調査隊によって呼び方や記録方法は異なります。</p></section>`
 }
 function track(c){
  return `<div class="line">${[false,true].map(slow=>c.seq?btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'語ごとに聞く'),'voice soft',`data-sequence="${esc(c.lat)}" data-rate="${slow?0.68:1}"`):sound(c,slow,true)).join('')}</div>`
 }
 const textLine=c=>`<div class="fp-script">${ar(esc(c.ar))}<bdi dir="ltr" class="vg-trans">${esc(c.lat)}</bdi><span class="ik" lang="ja">${c.lat.split(' ').map(w=>Kana.html(w)).join(' ')}</span></div>`;
 function speech(c,hide,label){
  const line=textLine(c)+track(c);
  return `<div class="fp-say${hide?' fp-you':''}"><b>${label}</b><p>${esc(c.ja)}</p>${hide?`<details><summary>声に出してから例を確認</summary>${line}</details>`:line}</div>`
 }
 const seq=(i,k)=>({ar:lessons[i][k],lat:lessons[i][k+1],ja:lessons[i][k+2],seq:true});
 function drill(i,answer){
  const ask=seq(i,5),reply=seq(i,8),done=answer===i;
  const choices=mix([i,(i+1)%9,(i+5)%9]);
  return `<h2>応用　同僚への返事を選ぶ</h2><p>${lessons[i][11]}</p>${track(ask)}
  <details${done?' open':''}><summary>質問の文字と意味</summary>${textLine(ask)}<p>${ask.ja}</p></details>
  <div role="status">${answer===undefined?'':done?`<h3>正解です</h3>${textLine(reply)}<p>${reply.ja}</p>${track(reply)}<p>${lessons[i][12]}</p>`:`<p>今の返事は「${lessons[answer][10]}」。もう一度、質問と状況に合う答えを選びましょう。</p>`}</div>
  ${done?`<div class="line">${i<8?link(root+'/'+(i+2),'次の場面へ'):link(root,'達成状況へ')}${link(root,'場面一覧','outline')}</div>`:`<div class="fp-answers">${choices.map(j=>btn('fieldReply',textLine(seq(j,8)),'outline',`data-fp="${j}" data-scene="${i}"${answer===j?' disabled':''}`)).join('')}</div>`}
  <small>応用問題ではカイロ口語の合成音声を一語ずつ再生します。</small>`
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(b?.dataset.act!=='fieldReply'||b.disabled)return;
  const i=Number(b.dataset.scene),j=Number(b.dataset.fp);
  stop();if(i===j){progress()[i]=true;save(true)}
  const panel=$('#fp-drill');panel.innerHTML=drill(i,j);applyKana();panel.focus({preventScroll:true});panel.scrollIntoView({block:'nearest'})
 });
 function open(parts){
  const i=Number(parts[0])-1;
  if(!Number.isInteger(i)||!lessons[i])return menu();
  const [title,team,goal,pairs,tip]=lessons[i],role=['ask','reply'].includes(parts[1])?parts[1]:'read';
  const ids=digList(),path=root+'/'+(i+1),male=i===5;
  const turns=pairs.map(([idx,k],j)=>{
   const cards=less[ids[idx]].cards;
   const a={...cards[k],voice:male?'cairo-m':'cairo-f'},b={...cards[k+1],voice:'cairo-m'};
   return `<article class="fp-pair"><small>会話 ${j+1}</small>${speech(a,role==='ask','調査員'+(role==='ask'?'（あなた）':''))}${speech(b,role==='reply',team+(role==='reply'?'（あなた）':''))}</article>`
  }).join('');
  return `<section class="vg-home fp"><div class="g-split"><b>発掘調査の実践会話　${num(i)} / 09</b>${link(root,'場面一覧','textbtn')}</div>
   <div class="fp-heading">${sketch(i)}<div><h1>${title}</h1><p>${goal}</p>${link(path+'/test','応用問題へ','textbtn')}</div></div>
   <nav class="line fp-nav" aria-label="会話の練習方法">${[['read','全文'],['ask','調査員役'],['reply','応答役'],['test','応用問題']].map(([key,name])=>link(path+'/'+key,name,(parts[1]==='test'?key==='test':key===role)?'primary':'outline')).join('')}</nav>
   ${parts[1]==='test'?'':`<p class="vg-caption">調査員は${male?'男性':'女性'}の設定です。${role==='read'?'役を選ぶと自分のせりふを隠せます。':'日本語を手掛かりに、自分の役を声に出しましょう。'}</p>${turns}
   <aside class="notebox"><b>言い方のコツ</b><p>${tip}</p></aside>`}
   <section class="panel" tabindex="-1" id="fp-drill">${drill(i)}</section>
   ${recorder()}<div class="line">${link(root,'場面一覧','outline')}${link('talk/'+digTalk(ids[pairs[0][0]]),'関連する音声ロールプレイ','textbtn')}${link('words/12','考古学の単語帳','textbtn')}</div></section>`
 }
 return {open}
})();
