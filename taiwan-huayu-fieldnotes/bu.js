const buWords=[
 {id:'bu-yao',l:13,zh:'不要',py:'bùyào',ja:'やめて・いらない',hint:'要 yào の直前で 不 が上がります。上げた手を 要 で下ろし、再生ボタンから離します。'},
 {id:'bu-zhi',l:13,zh:'不知道',py:'bù zhīdào',ja:'わからない',parts:[['不','bù','〜ない'],['知道','zhīdào','わかる']],hint:'不 のすぐ右は第1声の 知。最後の 道 が第4声でも、そこまで飛び越えて変調しません。'}
]
const buPairs=[
 ['bu-zhi','t48','bù','第4声・下がる','答えを求めず、不明と記す','本人にもわからないという返事です。語の候補を出さず、聞き取れなかった区間を残します。'],
 ['bu-yao','t44','bú','第2声・上がる','再生を見合わせる','今はやめてほしいという返事です。この場で再生せず、次の機会にも許可を確かめます。'],
 ['kan1','t37','bu','軽声','絵が見える位置を確かめる','絵が見えないという返事です。見える位置に移す場合は、提示条件が変わったことも記録します。']
]
const buDeck=()=>[byId('b8'),...buPairs.flatMap(([word,line])=>[byId(word),byId(line)])]
let buRun=null
function buCurve(i){
 // Voiced frames of syllables.mp3, 40 ms autocorrelation window, 25 ms step.
 const data=[[157,162,157,147,132,119,105,98,97,95,101],[107,105,106,107,108,112,114,117,121,126,132,140,151,160,165]][i]
 const points=data.map((hz,j)=>[8+j*12,176-hz].join(',')).join(' ')
 return `<svg viewBox="0 0 184 90" role="img" aria-label="通常速の声の高さ。約${data[0]}ヘルツから約${data.at(-1)}ヘルツ" width="184" height="90">
 <path d="M8 16H176M8 46H176M8 76H176" stroke="#c8d9d1" stroke-dasharray="3 4"/>
 <polyline points="${points}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" fill="none"/>
 <circle cx="8" cy="${176-data[0]}" r="5" fill="currentColor"/></svg>`
}
function buButtons(i){
 return `<div class="row controls"><button class="btn" data-bu="sample" data-pair="${i}">${icon('volume-2',17)}不 だけ</button>
 <button class="btn" data-bu="sample" data-pair="${i}" data-slow="1">${icon('turtle',17)}低速</button></div>`
}
function buIntro(){
 const stats=state.buStats
 return `<div class="n-kicker">録音を再生する前に</div><h2>「不」のすぐ右を一字だけ読む</h2>
 <p>写本の異読を照合するように、まず「不」の位置をそろえます。単独なら bù。すぐ右が第4声の 要 なら bú、第1声の 知 なら bù です。</p>
 <div class="bu-base"><b>まず単独で</b>${wordRows(byId('b8'),{compact:true})}${listens('不')}</div>
 <div class="n-start"><button class="btn primary" data-bu="start">${icon('headphones',18)}文字を隠して聞く　10問</button>
 <p>${stats?`前回 ${stats.last} / 10　最高 ${stats.best} / 10　練習 ${stats.count} 回`:'音だけで4問、短い表現で3問、現地の返事で3問。'}</p></div>
 <div class="bu-compare">${[0,1].map(i=>`<div><b>${buPairs[i][2]}　${buPairs[i][3]}</b>${buCurve(i)}${buButtons(i)}</div>`).join('')}</div>
 <p class="fine">点から右へ指でなぞってください。通常速の練習音声から推定した声の高さです。横は時間、横線は上から160・130・100 Hz。声の高さには個人差があります。</p>
 <div class="kan-set">${buPairs.map(([id])=>kanCard(byId(id))).join('')}</div>${readTools()}
 <p>語の下は基本の声調です。不要 を続けて言うときは <b>bú yào</b>（ㄅㄨˊ ㄧㄠˋ）。看不到 はこの練習では真ん中を軽声で読みます。</p>`
}
function buStart(retry=false){
 const items=retry?shuffle(buRun.items.filter((q,j)=>buRun.picks[j]!==q.i)):
  [shuffle([0,1,0,1]),shuffle([0,1,2]),shuffle([0,1,2])].flatMap((ids,level)=>ids.map(i=>({level,i})))
 buRun={items,retry,pos:0,picks:[],heard:false}
}
const buScore=r=>r.items.filter((q,j)=>r.picks[j]===q.i).length
function buDrill(){
 const r=buRun,n=r.items.length,q=r.items[r.pos]
 if(!q){
  const score=buScore(r)
  return `<h2>${r.retry?'再練習':'聞き分け'}　${score} / ${n} 問正解</h2>
  <p>再生を断られたら止める。わからないときは空所を残す。最後に華語でどう応じるか、調査特訓で試しましょう。</p>
  <div class="row controls n-next">${n>score?`<button class="btn primary" data-bu="retry">誤答・保留の${n-score}問を再練習</button>`:''}
  <button class="btn" data-bu="start">もう一度10問</button></div>`
 }
 const {level,i}=q,[word,line,roman,tone,action,why]=buPairs[i]
 const label=['不 の音だけ','短い表現','現地の返事'][level]
 const head=`<div class="n-kicker">${label}　${r.pos+1} / ${n}</div>`
 const pick=r.picks[r.pos]
 if(pick!==undefined){
  const card=byId(level===2?line:word)
  return head+`<h2 role="status">${pick===i?'正解です':pick<0?'保留した音を確認':'聞き直してみましょう'}</h2>
  <div class="kan-feedback"><strong>${roman}　${tone}</strong>
  ${level===2?`<p><b>${action}</b>。${why}</p>`:level===0?buCurve(i)+'<p>同じ音が入る表現で確認しましょう。</p>':''}
  ${buButtons(i)}${kanCard(card)}${readTools()}
  ${pick>=0&&pick!==i?`<details><summary>選んだ方と聞き比べる</summary>${buButtons(pick)}${kanCard(byId(buPairs[pick][level===2?1:0]))}</details>`:''}</div>
  <button class="btn primary n-next" data-bu="next">${r.pos===n-1?'結果を見る':'次の問題へ'}</button>`
 }
 const choices=level===0?[0,1]:[0,1,2]
 return head+`<h2>${['声は最後にどう動きましたか？','「不」はどう聞こえましたか？','この返事を聞いたら、どうしますか？'][level]}</h2>
 <div class="row controls kan-audio"><button class="btn primary" data-bu="play">${icon('volume-2',18)}聞く</button><button class="btn" data-bu="play" data-slow="1">${icon('turtle',18)}ゆっくり</button></div>
 <p class="fine kan-status" role="status">${r.heard?'答えを選んでください。':'まず音声を聞いてください。'}</p>
 <div class="row controls">${choices.map(j=>`<button class="btn" data-bu="pick" data-i="${j}" ${r.heard?'':'disabled'}>${buPairs[j][level===2?4:3]}</button>`).join('')}</div>
 <button class="smalllink" data-bu="pick" data-i="-1" ${r.heard?'':'disabled'}>保留して確認</button>`
}
function buLab(){
 const active=buRun&&buRun.pos<buRun.items.length
 return `<section id="bu" tabindex="-1"><div class="panel n-main">${buRun?buDrill():buIntro()}
 ${buRun?'<button class="smalllink" data-bu="home">音の比較に戻る</button>':''}</div>
 <p class="fine">この練習は標準中国語の収録音節をつないで再生します。実際の調査音声は使いません。</p>
 ${active?'':`<div class="row controls n-next"><button class="btn primary" data-go="training/5">調査特訓「録音の確認」へ</button>
 <button class="btn" data-deck="bu">7枚で復習</button><button class="btn" data-go="sounds/kan">看不到 の二つの読みを比べる</button></div>
 <details class="panel n-notes"><summary>台湾での聞き取りと参考資料</summary>
 <p>看不到 では動詞と結果を表す語の間に 不 が入ります。軽声の bu と、到 の前で上がる bú の両方があり、どちらも「見えない」。軽声の高さは周囲の音で変わるので、単独の音だけで当てる問題には入れていません。</p>
 <p>台湾教育部『國語辭典簡編本』${[['不',1911],['不要',2315],['知道',28938]].map(([w,id])=>`<a target="_blank" rel="noopener" href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}">${w}</a>`).join('・')}を参照。看不到 の<a target="_blank" rel="noopener" href="https://yoyochinese.com/blog/learn-mandarin-chinese-grammar-useful-potential-complement-what-you-can-and-cant-do-in-chinese">軽声の例</a>と<a target="_blank" rel="noopener" href="https://cdn.yoyochinese.com/attachment/PDF/LectureNotes/CHG-Lesson-055-LN.pdf">第2声の例</a>は Yoyo Chinese。各発音の台湾での頻度は示していません。</p></details>`}</section>`
}
function buAction(d,b){
 if(!d.bu)return false
 const r=buRun,q=r?.items[r.pos]
 if(d.bu==='sample'||d.bu==='play'){
  const sample=d.bu==='sample'
  const i=sample?+d.pair:q.i
  const item=byId(buPairs[i][!sample&&q.level===2?1:0])
  speaker.say(item.zh,b,d.slow==='1',true,false,sample||q.level===0)
  if(!sample){
   r.heard=true
   $$('#bu [data-bu="pick"]').forEach(btn=>btn.disabled=false)
   $('#bu .kan-status').textContent='答えを選んでください。'
  }
  return true
 }
 if(d.bu==='pick'){
  const pick=+d.i
  if(!q||!r.heard||r.picks.length!==r.pos||![-1,0,1,...(q.level?[2]:[])].includes(pick))return true
  r.picks.push(pick)
  if(!r.retry&&r.picks.length===r.items.length){
   const last=buScore(r)
   state.buStats={last,best:Math.max(last,state.buStats?.best||0),count:(state.buStats?.count||0)+1}
   save()
  }
 }else if(d.bu==='next'&&q&&r.picks.length>r.pos){r.pos++;r.heard=false}
 else if(d.bu==='start'||d.bu==='retry')buStart(d.bu==='retry')
 else if(d.bu==='home')buRun=null
 speaker.stop()
 $('#bu').outerHTML=buLab()
 const el=$('#bu')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
