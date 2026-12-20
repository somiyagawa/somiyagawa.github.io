// Keep card IDs shared with search, bookmarks and spaced review.
const negativeTasks=[
 ['t37','絵を提示中','相手が絵を掲げています。柱が邪魔で、今の席から見えるかどうかを伝えます。','看不到','t38'],
 ['t38','提示が終わった後','絵を出されたとき、手元のノートを見ていました。実際に絵を目にしたかを報告します。','沒看到','t37'],
 ['t39','オンライン調査中','通話は続いています。今の回線で声が届くかどうかを、相手に伝えます。','聽不到','t40'],
 ['t40','録音を聞き返した後','相手と一緒に録音を再生しました。今聞いた区間について、結果だけを報告します。','沒聽到','t39'],
 ['t41','次の絵を待つ間','ほかの人はすでに絵を見ました。自分はこれからです。「まだ」を添えて伝えましょう。','還沒看到','t38']
]
const negativeCards=()=>negativeTasks.map(t=>byId(t[0]))
let negativeRun=null
function negativeStart(missed){
 const ids=missed?shuffle(missed):[...shuffle([0,1]),...shuffle([2,3]),4]
 negativeRun={ids,retry:!!missed,pos:0,missed:[],phase:'say',typed:'',note:'',other:false}
}
function negativeLink(){
 const last=state.negativeStats
 return `<aside class="panel ask-link neg-link"><img src="img/scene-5.webp" alt=""><div><h2>見えない、聞こえない。否定はどこに？</h2><p>絵と録音の場面で、声に出してから文字を並べます。${last?'前回は5問中'+last.first+'問を一度で正解しました。':''}</p></div><button class="btn primary" data-go="grammar/negative">語順を作る　5問</button></aside>`
}
function negativeStep(action){
 const r=negativeRun,i=r.ids[r.pos],task=negativeTasks[i]
 if(action==='again'){negativeStart();return}
 if(action==='retry'&&r.missed.length){negativeStart(r.missed);return}
 if(!task)return
 const key=task[3]
 if(r.phase==='say'&&action==='build'){
  r.phase='build';r.bank=shuffle([...new Set([...key,'不','沒'])])
  if(r.bank.join('').startsWith(key))r.bank.reverse()
 }else if(r.phase==='build'){
  if(action==='undo'){r.typed=r.typed.slice(0,-1);r.note=''}
  else if(action==='clear'){r.typed='';r.note=''}
  else if(r.bank.includes(action)&&!r.typed.includes(action)&&r.typed.length<key.length){r.typed+=action;r.note=''}
  else if(action==='show'||(action==='check'&&r.typed.length===key.length)){
   const ok=r.typed===key
   if(!ok&&!r.missed.includes(i))r.missed.push(i)
   if(ok||action==='show'){r.phase='answer';r.note=ok?'語順が合っています。':'お手本を声に出してみましょう。'}
   else{
    const verb=key.includes('聽')?'聽':'看'
    r.note=key.includes('還')&&!r.typed.startsWith('還')?'「まだ」の 還 を最初に置いてみましょう。':
     key.includes('不')?`この条件で可能かを伝えます。${verb} と 到 の間に 不 を挟んでみましょう。`:
     `実際に起きたかを伝えます。${verb}到 を一組にし、その前に 沒 を置きます。`
    r.typed=''
   }
  }
 }else if(r.phase==='answer'){
  if(action==='switch')r.other=!r.other
  if(action==='next'){
   r.pos++;r.other=false;r.typed='';r.note='';r.phase='say'
   if(r.pos===r.ids.length&&!r.retry){
    state.negativeStats={first:r.ids.length-r.missed.length,count:(state.negativeStats?.count||0)+1}
    save()
   }
  }
 }
}
function negativeBtn(action,label,primary=false,off=false){
 return `<button class="btn ${primary?'primary':''}" data-neg="${action}" ${off?'disabled':''}>${label}</button>`
}
function negativeStage(){
 const r=negativeRun,i=r.ids[r.pos]
 if(i==null)return `<h2>${r.retry?'再練習':'語順の結果'}　${r.ids.length-r.missed.length} / ${r.ids.length} 問を一度で正解</h2>
 <p>写本の対校と同じように、共通する字を揃えましょう。看・聽 と 到 の間に 不 が入ると、そこに障害があって実現できないことを表します。沒 は 看到・聽到 の前で、実際にはその結果に至らなかったことを表します。</p>
 <p>沒 だけで過去と決めず、還沒 なら「今までのところ、まだ」と捉えます。</p>
 <div class="row controls">${r.missed.length?negativeBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${negativeBtn('again','もう一度5問')}<button class="btn primary" data-deck="negative">5文を復習</button></div>
 <div class="row controls"><button class="btn" data-go="sounds/kan">聞き分けへ</button><button class="btn" data-go="training/4">調査特訓へ</button></div>`
 const [id,title,cue,key,pair]=negativeTasks[i],x=byId(id)
 const top=`<div class="n-kicker">${r.retry?'再練習':'否定の語順'}　${r.pos+1} / ${r.ids.length}　${title}</div><p>${cue}</p><h1>${x.ja}</h1>`
 if(r.phase==='say')return top+`<p>調査者の立場で、まず華語で一文言ってみましょう。</p><div class="row controls">${negativeBtn('build','文字を並べて確かめる',true)}</div>`
 if(r.phase==='build'){
  const [a,b]=x.zh.split(key)
  return top+`<p>空欄に入れる順に押します。使わない字が一つあります。</p>
   <div class="neg-line" lang="zh-TW"><span>${a}</span><span class="neg-slots" aria-live="polite">${[...key].map((_,j)=>`<b>${r.typed[j]||'＿'}</b>`).join('')}</span><span>${b}</span></div>
   <div class="row controls neg-bank" lang="zh-TW">${r.bank.map(ch=>negativeBtn(ch,ch,false,r.typed.includes(ch)||r.typed.length===key.length)).join('')}</div>
   <p role="status" class="neg-message">${r.note}</p>
   <div class="row controls">${negativeBtn('undo','一字戻す',false,!r.typed)}${negativeBtn('clear','消す',false,!r.typed)}${negativeBtn('check','答え合わせ',true,r.typed.length!==key.length)}</div>
   <button class="smalllink" data-neg="show">お手本を見て再練習に回す</button>`
 }
 const y=r.other?byId(pair):x
 return `<div class="n-kicker">${r.pos+1} / ${r.ids.length}　${r.other?'比較する場面':title}</div>
 <div role="status">${r.other?negativeTasks.find(t=>t[0]===pair)[2]:r.note}</div>
 <div class="row apart"><h2>${y.ja}</h2>${starBtn(y)}</div>
 <div class="trzh" lang="zh-TW">${y.zh}</div>${wordRows(y,{compact:true})}${pronounceForm(y.zh)}
 ${listens(y.zh)}${readTools()}${tip(y.hint)}
 <div class="row controls">${negativeBtn('switch',r.other?'元の文に戻る':'別の場面と比べる')}${negativeBtn('next',r.pos+1<r.ids.length?'次の場面へ':'結果を見る',true)}</div>`
}
function negativePage(){
 const i=negativeRun.ids[negativeRun.pos],ear=i===2||i===3
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}否定の語順</div>
 <div class="ask-grid neg-grid"><aside class="panel ask-art"><img src="img/${ear?'scene-5':'pear-1'}.webp" alt="${ear?'ヘッドホンで音声を聞く人':'木から梨を摘む人'}"><div><strong>${ear?'音声調査':'絵を使った調査'}</strong><p>フィールドノートの「その条件で可能か」と「実際に起きたか」のどちらの欄を埋めるか考えてみましょう。</p></div></aside>
 <section class="panel ask-work neg-work" tabindex="-1">${negativeStage()}</section></div>
 <details class="panel ask-info"><summary>調査での注意と出典</summary>
 <p>ここでは指定した意味に合う語順を練習します。録音で声を聞かなかったという報告から、発話がなかったとは判断できません。聞き取れたことと原因の推測を分けましょう。</p>
 <p>華語は学習用の作例です。可能補語の 不 は練習音声で軽声を採用しています。端末によって第2声で読む場合もあります。</p>
 <p><a href="https://tocfl.edu.tw/assets/files/epaper/epaper91.pdf#page=4" target="_blank" rel="noopener">華語文能力測驗電子報「看到」</a>、<a href="https://www.ctcfl.ox.ac.uk/media/pages/pdf/lang-work_grammar-database_grammar-database-for-hard-copy.pdf#page=79" target="_blank" rel="noopener">Oxford の可能補語解説</a>、台湾教育部『國語辭典簡編本』${[['沒',3846],['還',19234],['聲音',35149]].map(([z,n])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${n}" target="_blank" rel="noopener">${z}</a>`).join('・')}を参照。</p></details>`
}
function negativeAction(d){
 if(!d.neg||!negativeRun)return false
 speaker.stop()
 const old=negativeRun.phase
 negativeStep(d.neg)
 if(old==='build'&&negativeRun.phase==='build'){
  const row=$('.neg-work')
  row.innerHTML=negativeStage()
  const next=row.querySelector('[data-neg="check"]:enabled')||row.querySelector('.neg-bank button:enabled')
  next?.focus({preventScroll:true})
 }else{
  main.innerHTML=negativePage()
  const row=$('.neg-work')
  row.focus({preventScroll:true})
  if(row.getBoundingClientRect().top<0||matchMedia('(max-width:700px)').matches)row.scrollIntoView({block:'start'})
 }
 return true
}
