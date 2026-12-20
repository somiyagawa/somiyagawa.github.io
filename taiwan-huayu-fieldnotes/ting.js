// One set of field cards supplies the puzzle, audio, interlinear key and review.
const tingScenes=[
 ['t77','バイクの音が重なり、相手の最後の一言を聞き逃しました。','聽 のすぐ後ろが 清楚 なら、音をはっきり聞き取ること。今回はそこまで届かなかったので、まとまりの前に 沒 を置きます。'],
 ['t78','同じ一言をもう一度聞きました。今度は一音ずつ書き取れそうです。','聽 と 清楚 をつなぎ、最後に軽く 了。今度は音がはっきりした、と伝えます。意味が分かったかは別です。'],
 ['t79','音は書き取れましたが、今の説明の意味がつかめませんでした。','意味の欄には 懂。今回の説明を理解できなかったので、聽懂 の前に 沒 を置きます。'],
 ['t80','別の言い方で説明してもらい、意味がつかめました。','聽懂 のあとに軽く 了。今は理解できたという変化を伝えます。理解と同意は別です。'],
 ['t75','その表現を昔から使っていたか尋ねられました。質問は分かりますが、答えに自信がありません。','ここは知識の確かさの話です。聽 は使わず、清楚 の前に 不太 を置いて答えを控えめにします。不太 は続けて bú tài。']
]
const tingCards=()=>tingScenes.map(([id])=>byId(id))
const tingKey=i=>glossWords(byId(tingScenes[i][0])).map(w=>w[0])
const tingOptions=[
 ['直前の質問を同じ言葉でもう一度言う','はっきり聞き取れなかったとのこと。まず雑音が収まるのを待ち、候補を足さずに繰り返します。'],
 ['質問の意味を短く言い換える','意味がつかめなかったとのこと。答えの候補を言わず、同じ意図を別の言葉で伝えます。'],
 ['その点は未確認と記録して区切る','よく分からないという返事です。答えを迫らず、判断は保留にします。']
]
let tingRun=null
function tingStart(retry){
 tingRun={ids:retry?shuffle([...retry]):[0,1,2,3,4,...shuffle([5,7,9])],retry:!!retry,pos:0,missed:[],phase:'recall',chosen:[],note:'',heard:false}
}
function tingLink(){
 const m=state.tingStats
 return `<aside class="panel ask-link"><img src="img/scene-5.webp" alt=""><div><h2>聞き取れた？　意味も分かった？</h2><p>転写と訳の二つの欄を手がかりに、返事を組み立てます。${m?'前回 '+m.first+' / 8 問　練習 '+m.count+' 回':''}</p></div><button class="btn primary" data-go="grammar/ting">語順5問と聞き取り3問</button></aside>`
}
const tingBtn=(a,label,primary=false,off=false)=>`<button class="btn${primary?' primary':''}" data-ting="${a}" ${off?'disabled':''}>${label}</button>`
function tingHint(i,a){
 if(a[0]!=='我')return '今回の見本は「私」から始まります。'
 if(i===4&&a[3]!=='清楚')return '答えの確かさを表す二文字を最後に置いてみましょう。'
 if(i===4)return a.includes('聽')?'質問は聞き取れています。ここでは 聽 を外し、答えに自信がないときの表現を選びましょう。':'「あまり〜ない」に当たる二語を 不、太 の順で続けます。'
 const result=i<2?'清楚':'懂'
 if(!a.includes(result))return i<2?'転写の欄です。音の明瞭さを表す二文字を探しましょう。':'訳の欄です。意味が分かることを表す一文字を探しましょう。'
 if(!a.includes('聽')||a.indexOf(result)!==a.indexOf('聽')+1)return '「聞く」の直後に、その結果を置きます。間にほかの語を入れずに言ってみましょう。'
 return i%2?'この見本では「今はできた」と知らせる軽い一音を最後に置きます。':'今回はできなかったので、聽 のすぐ前で否定します。'
}
function tingStep(a){
 const r=tingRun,k=r.ids[r.pos],i=k%5
 if(k==null){
  if(a==='retry'&&r.missed.length)tingStart(r.missed)
  if(a==='again')tingStart()
  return
 }
 const miss=()=>{if(!r.missed.includes(k))r.missed.push(k)}
 if(r.phase==='answer'){
  if(a!=='next')return
  r.pos++;r.phase='recall';r.chosen=[];r.note='';r.heard=false
  if(r.pos===r.ids.length&&!r.retry){
   state.tingStats={first:r.ids.length-r.missed.length,count:(state.tingStats?.count||0)+1}
   save()
  }
 }else if(a==='show'){
  miss();r.phase='answer';r.note='見本を確認したら、あとで再挑戦しましょう。'
 }else if(k>=5){
  if(!r.heard||!/^pick[0-2]$/.test(a))return
  if(+a.at(-1)===i/2){r.phase='answer';r.note='正解です。'}
  else{miss();r.note='もう一度、聽 があるか、あればそのすぐ後ろに何が続くかを聞いてください。'}
 }else if(r.phase==='recall'){
  if(a!=='build')return
  r.bank=shuffle([...new Set(tingCards().flatMap((_,j)=>tingKey(j)))])
  r.phase='build'
 }else{
  const words=r.chosen
  r.note=''
  if(a==='undo')words.pop()
  else if(a==='clear')r.chosen=[]
  else if(words.length<4&&r.bank.includes(a)&&!words.includes(a))words.push(a)
  else if(a==='check'&&words.length===4){
   if(words.join('|')===tingKey(i).join('|')){r.phase='answer';r.note='この場面の返事ができました。'}
   else{miss();r.note=tingHint(i,words)}
  }
 }
}
function tingStage(){
 const r=tingRun,k=r.ids[r.pos],i=k%5,n=r.ids.length
 if(k==null)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問を一度で正解</h2>
 <p>目を閉じて「音ははっきり聞き取れた」「意味は分からなかった」の順で二文を言ってみましょう。</p>
 <details><summary>二文を続けて確認</summary>${[1,2].map(j=>kanCard(tingCards()[j])).join('')}${readTools()}</details>
 <div class="row controls">${r.missed.length?tingBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${tingBtn('again','もう一度8問')}<button class="btn" data-deck="ting">5文を復習</button><button class="btn" data-go="training/9">誰のこと？を練習</button><button class="btn" data-go="sounds/qing">清と請の聞き分けへ</button></div>`
 const x=tingCards()[i],head=`<div class="kicker">${k<5?'自分の返事':'相手からの返事'}　${r.pos+1} / ${n}</div>`
 const show=tingBtn('show','見本を見て再練習に回す')
 if(r.phase==='answer'){
  const alt=tingCards()[[2,3,0,1,0][i]]
  return head+`<p role="status">${r.note}</p><div class="row apart"><h2>${x.ja}</h2>${starBtn(x)}</div>
  ${wordRows(x,{compact:true})}${pronounceForm(x.zh)}${listens(x.zh)}${readTools()}
  ${tip(k>=5?tingOptions[i/2][1]:tingScenes[i][2])}
  <details><summary>${i===4?'聞き取れなかった場合':i<2?'意味について言う場合':'音について言う場合'}と比べる</summary>${kanCard(alt)}</details>
  <div class="row controls">${tingBtn('next',r.pos+1===n?'結果を見る':'次の場面へ',true)}</div>`
 }
 if(k>=5)return head+`<h1>相手の返事を聞いてどうしますか？</h1><p>質問に対する返事です。まず何をするか選びましょう。</p>
 <div class="row controls">${tingBtn('play',icon('volume-2',18)+'聞く',true)}${tingBtn('slow','ゆっくり')}</div>
 <div class="where-options">${tingOptions.map(([label],j)=>tingBtn('pick'+j,label,false,!r.heard)).join('')}</div>
 <p class="neg-message" role="status">${r.note}</p>${show}`
 const top=head+`<p>${tingScenes[i][1]}</p><h1>${x.ja}</h1>`
 if(r.phase==='recall')return top+`<p>「私」から始めて、華語で言ってみましょう。</p>${tingBtn('build','語句を選んで確かめる',true)}`
 const a=r.chosen,full=a.length===4
 return top+`<p>8枚から4枚を順に選びます。</p>
 <div class="neg-line zai-slots" aria-live="polite" lang="zh-TW">${[0,1,2,3].map(j=>`<span>${a[j]||'＿'}</span>`).join('')}。</div>
 <div class="neg-bank" lang="zh-TW">${r.bank.map(w=>tingBtn(w,w,false,full||a.includes(w))).join('')}</div>
 <p class="neg-message" role="status">${r.note}</p>
 <div class="row controls">${tingBtn('undo','一つ戻す',false,!a.length)}${tingBtn('clear','消す',false,!a.length)}${tingBtn('check','答え合わせ',true,!full)}</div>${show}`
}
function tingPage(){
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}聞き取りと理解</div>
 <div class="ask-grid"><aside class="panel ask-art ting-art"><img src="img/scene-5.webp" alt=""><div><strong>転写の欄と訳の欄</strong>
 <p>聞こえた音を書き取れたら転写の欄へ。意味も分かったら訳の欄へ。どちらまで埋められるか、思い浮かべましょう。</p></div></aside>
 <section class="panel ask-work neg-work zai-work ting-work" tabindex="-1">${tingStage()}</section></div>
 <details class="panel ask-info"><summary>語順の手がかりと参考資料</summary>
 <p>華語では、まず動作の 聽「聞く」、すぐ後ろにその結果を置けます。転写の欄なら 聽＋清楚、訳の欄なら 聽＋懂。今回のやり取りでは、うまくいかなかったら前に 沒、今度はできたと伝えるなら最後に 了 を置きます。了 はここでは軽く読みます。</p>
 <p>不太清楚 は「よく分からない」。何が分からないのかは文脈で変わります。相手が言わなかった理由をこちらで補わず、聞いた表現のまま記録しましょう。</p>
 <p>台湾教育部『國語辭典簡編本』${[['聽',11309],['清楚',25643],['懂',9814],['沒',3846]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}、<a href="https://chinese.thu.edu.tw/upload/newspaper_upload/29/10-%E7%9B%A7%E9%A0%86%E9%BB%9E.pdf" target="_blank" rel="noopener">盧順點の結果補語の研究</a>、<a href="https://ndltd.ncl.edu.tw/cgi-bin/gs32/gsweb.cgi?o=dnclcdr&amp;s=id%3D%22097NTNU5612017%22.&amp;searchmode=basic" target="_blank" rel="noopener">『完成時態的漢韓對比分析與教學』</a>を参照。調査場面は華語の練習用です。</p></details>`
}
function tingAction(d,b){
 if(!d.ting||!tingRun)return false
 const r=tingRun,k=r.ids[r.pos],el=$('.ting-work')
 if(d.ting==='play'||d.ting==='slow'){
  if(k>=5&&r.phase!=='answer'){
   speaker.say(tingCards()[k%5].zh,b,d.ting==='slow')
   r.heard=true
   $$('.ting-work .where-options button').forEach(btn=>btn.disabled=false)
  }
  return true
 }
 speaker.stop()
 const was=r.phase
 tingStep(d.ting)
 el.innerHTML=tingStage()
 if(was==='build'&&tingRun.phase==='build'){
  const next=el.querySelector('[data-ting="check"]:enabled')||el.querySelector('.neg-bank button:enabled')
  next?.focus({preventScroll:true})
 }else{
  el.focus({preventScroll:true})
  el.scrollIntoView({block:'start'})
 }
 return true
}
