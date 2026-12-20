// Reuse the interlinear segmentation, including the lesson 2 rendezvous.
const whereScenes=[
 ['t70','機材を探す','鞄を開けたら録音機が見当たりません。同行者に尋ねます。','いま機材がある場所','機材台帳の「現在地」。錄音機 を先に出し、在哪裡 で問いが完結します。'],
 ['p11','待ち合わせ','明日の集合場所を相談します。','待ち合わせの場所','予定表の「場所」を先に、予定している動作 見面 を最後に置きます。'],
 ['t71','収録場所を決める','録音の同意を得ました。これから一緒に部屋を選びます。','録音をする場所','予定表の動作を 見面 から 錄音 に替えます。場所を先に言う順番は同じです。'],
 ['t72','機材を置く','部屋が決まりました。手に持った録音機をどこに置くか、相手に相談します。','機材を置く先','把 で機材を手に取り、放 で手を離す。その先が 在哪裡 です。']
]
const whereCards=()=>whereScenes.map(([id])=>byId(id))
const whereKey=i=>glossWords(byId(whereScenes[i][0])).map(w=>w[0])
let whereRun=null
function whereStart(retry){
 const ids=retry?shuffle(retry):[0,1,2,3,...shuffle([6,7])]
 whereRun={ids,retry:!!retry,pos:0,missed:[],chosen:[],note:'',phase:'recall'}
}
function whereLink(){
 const m=state.whereStats
 return `<aside class="panel ask-link"><img src="img/scene-3.webp" alt=""><div><h2>どこにある？　どこで録音する？</h2><p>録音機の所在、待ち合わせ、収録場所、機材の置き先を尋ねます。${m?'前回 '+m.first+' / 6 問　練習 '+m.count+' 回':''}</p></div><button class="btn primary" data-go="grammar/where">語順4問と聞き取り2問</button></aside>`
}
const whereBtn=(act,label,main=false,off=false)=>`<button class="btn${main?' primary':''}" data-where="${act}" ${off?'disabled':''}>${label}</button>`
function whereHint(i,a){
 if(a.indexOf('哪裡')!==a.indexOf('在')+1)return 'まず「在」と「哪裡」をこの順で隣り合わせにしましょう。'
 if(i===0)return '探している物を先に挙げます。今回はその後ろで場所を尋ねます。'
 if(a[0]!=='我們')return '今回は「私たち」から始めてみましょう。'
 if(i===3)return a[1]!=='把'||a[2]!=='錄音機'?'把 のすぐ後ろに、手に取る物を置きます。':'手を離す動作を言ってから、置いた先を尋ねます。'
 return 'この場面では「どこで」が先です。最後に、そこで何をするかを置きましょう。'
}
function whereStep(act){
 const r=whereRun,k=r.ids[r.pos],i=k%4
 if(act==='again')return whereStart()
 if(k==null){if(act==='retry'&&r.missed.length)whereStart(r.missed);return}
 const miss=()=>{if(!r.missed.includes(k))r.missed.push(k)}
 if(r.phase==='answer'){
  if(act!=='next')return
  r.pos++;r.phase='recall';r.chosen=[];r.note='';r.heard=false
  if(r.pos===r.ids.length&&!r.retry){
   state.whereStats={first:r.ids.length-r.missed.length,count:(state.whereStats?.count||0)+1}
   save()
  }
 }else if(act==='show'){
  miss();r.phase='answer';r.note='お手本を確認して、あとでもう一度。'
 }else if(k>=4){
  if(!r.heard||!/^pick[0-3]$/.test(act))return
  if(+act.at(-1)===i){r.phase='answer';r.note='正解です。'+whereScenes[i][3]+'を尋ねています。'}
  else{miss();r.note='哪裡 のあとに動作が続くか、その直前に 放 があるか、もう一度聞きましょう。'}
 }else if(r.phase==='recall'){
  if(act!=='build')return
  r.phase='build';r.bank=shuffle(whereKey(i))
  if(r.bank.join('')===whereKey(i).join(''))r.bank.reverse()
 }else{
  const a=r.chosen
  r.note=''
  if(act==='undo')a.pop()
  else if(act==='clear')r.chosen=[]
  else if(r.bank.includes(act)&&!a.includes(act))a.push(act)
  else if(act==='check'&&a.length===r.bank.length){
   if(a.join('|')===whereKey(i).join('|')){r.phase='answer';r.note='この場面の語順ができました。'}
   else{miss();r.note=whereHint(i,a)}
  }
 }
}
function whereStage(){
 const r=whereRun,k=r.ids[r.pos],i=k%4,n=r.ids.length
 if(k==null)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問を一度で正解</h2>
 <p>今度は録音機を手に持ち、「どこで録音する？」から「どこに置く？」へ、続けて言ってみましょう。</p>
 <div class="row controls">${r.missed.length?whereBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${whereBtn('again','もう一度6問')}<button class="btn" data-deck="where">4文を復習</button></div>
 <button class="btn" data-go="training/8">調査特訓「指さしと場所」へ</button>`
 const [id,name,cue,,why]=whereScenes[i],x=byId(id)
 const head=`<div class="n-kicker">${r.retry?'再練習':'場所を尋ねる'}　${r.pos+1} / ${n}　${k>=4?'聞き取り':name}</div>`
 const show='<button class="smalllink" data-where="show">お手本を見て再練習に回す</button>'
 if(r.phase==='answer')return head+`<p role="status">${r.note}</p>
 <div class="row apart"><h2>${x.ja}</h2>${starBtn(x)}</div>
 <div class="trzh" lang="zh-TW">${x.zh}</div>${wordRows(x,{compact:true})}${pronounceForm(x.zh)}${listens(x.zh)}${readTools()}
 ${tip(why)}
 <div class="row controls">${whereBtn('next',r.pos+1===n?'結果を見る':'次の場面へ',true)}</div>`
 if(k>=4)return head+`<h1>どの場所を尋ねていますか？</h1>
 <div class="row controls">${whereBtn('play',icon('volume-2',18)+'聞く',true)}${whereBtn('slow','ゆっくり')}</div>
 <div class="where-options">${whereScenes.map((v,j)=>whereBtn('pick'+j,v[3],false,!r.heard)).join('')}</div>
 <p class="neg-message" role="status">${r.note}</p>${show}`
 const top=head+`<p>${cue}</p><h1>${x.ja}</h1>`
 if(r.phase==='recall')return top+`<p>まず、文字を見ずに華語で言ってみましょう。${i===3?'「私たち」から始め、把 を使います。':''}</p>${whereBtn('build','語句を並べて確かめる',true)}`
 const a=r.chosen,full=a.length===r.bank.length
 return top+`<div class="neg-line zai-slots" aria-live="polite" lang="zh-TW">${r.bank.map((_,j)=>`<span>${a[j]||'＿'}</span>`).join('')}？</div>
 <div class="row controls neg-bank" lang="zh-TW">${r.bank.map(w=>whereBtn(w,w,false,a.includes(w))).join('')}</div>
 <p class="neg-message" role="status">${r.note}</p>
 <div class="row controls">${whereBtn('undo','一つ戻す',false,!a.length)}${whereBtn('clear','消す',false,!a.length)}${whereBtn('check','答え合わせ',true,!full)}</div>${show}`
}
function wherePage(){
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}場所を尋ねる</div>
 <div class="ask-grid"><aside class="panel ask-art"><img src="img/scene-3.webp" alt=""><div><strong>機材台帳と調査日誌</strong>
 <p>録音機の現在地は機材台帳に。どこで何をするかは調査日誌に。どの欄を埋める質問か、思い浮かべましょう。</p></div></aside>
 <section class="panel ask-work neg-work zai-work where-work" tabindex="-1">${whereStage()}</section></div>
 <details class="panel ask-info"><summary>「どこ」の位置と参考資料</summary>
 <p>所在を尋ねるなら「物＋在哪裡」。待ち合わせや収録の場所は「人＋在哪裡＋動作」。置いた結果の位置は「人＋把＋物＋放＋在哪裡」。今回はこの三つの型を練習します。場所を表す句の位置は動詞や文脈で変わります。</p>
 <p>哪裡 の本調は nǎlǐ。第3声が続くので、連読では最初が上がって ná lǐ になります。緑の枠は場所、橙の枠は動作です。録音の場所を話し合う前に、録音してよいかを別に確認しましょう。</p>
 <p>台湾教育部『國語辭典簡編本』${[['在',37068],['哪裡',45213],['錄音',15327],['置放',29398]].map(([z,v])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${v}" target="_blank" rel="noopener">${z}</a>`).join('・')}、<a href="https://lmit.edu.tw/files/course_r/TBCL_1%E5%AF%A6%E9%A9%97%E6%95%99%E6%9D%90-%E5%9D%90%E5%85%AC%E8%BB%8A_1.pdf#page=7" target="_blank" rel="noopener">TBCL『坐公車』</a>を参照。録音場面は華語の練習用作例です。</p></details>`
}
function whereAction(d,b){
 if(!d.where||!whereRun)return false
 const r=whereRun,k=r.ids[r.pos],el=$('.where-work')
 if(d.where==='play'||d.where==='slow'){
  if(k>=4&&r.phase!=='answer'){
   speaker.say(whereCards()[k%4].zh,b,d.where==='slow')
   r.heard=true
   $$('.where-options button').forEach(btn=>btn.disabled=false)
  }
  return true
 }
 speaker.stop()
 const building=r.phase==='build'
 whereStep(d.where)
 el.innerHTML=whereStage()
 if(building&&whereRun.phase==='build'){
  const next=el.querySelector('[data-where="check"]:enabled')||el.querySelector('.neg-bank button:enabled')
  next?.focus({preventScroll:true})
 }else{
  el.focus({preventScroll:true})
  el.scrollIntoView({block:'start'})
 }
 return true
}
