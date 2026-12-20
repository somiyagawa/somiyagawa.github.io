// Tone comparison uses the same isolated samples as the local player.
const qingWords=[
 {id:'qing-1',l:16,zh:'清',py:'qīng',ja:'澄んでいる',hint:'さんずいの水面を指で高く水平になぞります。清楚 の最初の音です。'},
 {id:'qing-3',l:16,zh:'請',py:'qǐng',ja:'どうぞ・お願いします',hint:'言偏を見たら、相手に発言を譲って手を低く。請說 では、低い 請 から高い 說 へ移ります。'},
 {id:'qing-say',l:16,zh:'請說',py:'qǐng shuō',ja:'どうぞお話しください',hint:'話す番を相手に渡す一言です。次に話すのは、この言葉を聞いた人です。',parts:[['請','qǐng','どうぞ'],['說','shuō','話す']]}
]
const qingDeck=()=>['qing-1','qing-3','w40','qing-say','t75','t50','t77','t78'].map(byId)
const qingReplies=[
 ['この点は未確認のままにする','不太清楚 は「よく分からない」。場所の候補を出さず、相手にお礼を伝えて区切ります。'],
 ['こちらが話し始める','相手が 請說 と言って、あなたに話す番を渡しました。質問を一つだけ、短く伝えましょう。'],
 ['直前の一言をもう一度伝える','沒聽清楚 の 聽 が手がかり。聞き取りにくかったので、答えの候補を足さずに同じ質問を繰り返します。'],
 ['繰り返しをやめ、返答を待つ','聽清楚了 は「聞き取れた」。質問が耳に届いた段階です。質問への回答や録音の同意は別に確認します。']
]
let qingRun=null
const qingButton=(act,label,main=false,off=false)=>`<button class="btn${main?' primary':''}" data-qing="${act}" ${off?'disabled':''}>${label}</button>`
const qingReview='<button class="btn" data-deck="qing">8枚を復習</button>'
// Local 16 kHz samples. Frame centres rounded down to ms. No interpolation over unreliable frames.
function qingGraph(i){
 const data=i?[[247,98],[272,96],[297,91],[447,89],[472,87]]:[[197,144],[222,144],[247,143],[272,140],[297,139],[322,139],[347,139],[372,139],[397,142],[422,145],[447,140]]
 const label=i?'請　約87〜98 Hz':'清　約139〜145 Hz'
 return `<figure><svg viewBox="0 0 230 94" role="img" aria-label="${label}">
 ${[140,110,80].map(f=>`<text x="2" y="${164-f}" font-size="12" fill="#455f52">${f}</text><path d="M28 ${160-f}H226" stroke="#c3d4ca" stroke-dasharray="3 3"/>`).join('')}
 ${data.map(([t,f])=>`<circle cx="${28+(t-150)*.56}" cy="${160-f}" r="3.6" fill="${i?'#904718':'#11634f'}"/>`).join('')}</svg>
 <figcaption>${label}</figcaption></figure>`
}
function qingIntro(){
 const m=state.qingStats
 return `<div class="n-kicker">同じ「青」、違う声調</div><h2>水面を高く、話す番を低く</h2>
 <p>清 と 請 は声調だけが違う一音節の最小対です。どちらも q で息を出し、最後は舌の奥で ŋ。「聞き分ける」を押したら、まず声の高さだけを追ってみましょう。</p>
 <div class="n-start">${qingButton('start','聞き分ける　全10問',true)}${qingReview}</div>
 <p>一音節4問、短い表現2問、次の行動を選ぶ4問。${m?`前回 ${m.last} / 10　最高 ${m.best} / 10　練習 ${m.count} 回`:''}</p>
 <div class="kan-set">${qingWords.slice(0,2).map((x,i)=>`<article><div class="row apart"><strong>${i?'第3声　低く':'第1声　高く平らに'}</strong>${starBtn(x)}</div>
 ${wordRows(x,{compact:true})}${listens(x.zh)}${qingGraph(i)}<p>${x.hint}</p>
 <div class="row controls">${voiceBtn(i?'請說':'清楚','btn',i?'請說':'清楚')}${voiceBtn(i?'請說':'清楚','btn','低速',true)}</div></article>`).join('')}</div>
 <p class="fine">点は通常速の収録音から推定した声の高さです。横は音の開始から150〜500ミリ秒、縦は Hz。推定が不安定な区間は空けました。この話者の目安です。自分の声では高低の差をまねましょう。</p>
 ${readTools()}`
}
function qingStart(retry=false){
 const items=retry?shuffle(qingRun.missed):[...shuffle([0,1,0,1]),...shuffle([2,3]),...shuffle([4,5,6,7])]
 qingRun={items,retry,pos:0,missed:[],heard:false,orders:items.map(i=>i<4?[0,1]:shuffle([0,1,2,3]))}
}
function qingDrill(){
 const r=qingRun,i=r.items[r.pos],n=r.items.length
 if(i==null)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問正解</h2>
 <p>もう一度、清楚 の「清」を高く、請說 の「請」を低く。調査では 清楚 の前に 聽 があったかも聞きましょう。</p>
 <div class="row controls">${r.missed.length?qingButton('retry','誤答・保留の'+r.missed.length+'問を再練習',true):''}${qingButton('start','もう一度10問')}${qingReview}<button class="btn" data-go="grammar/ting">聞き取りと理解の語順へ</button><button class="btn" data-go="training/8">指さしと場所へ</button></div>`
 const deck=qingDeck(),x=deck[i],line=i>=4,answer=line?i-4:i%2
 const head=`<div class="n-kicker">${line?'調査中の返事':i<2?'一音節':'短い表現'}　${r.pos+1} / ${n}</div>`
 if(r.pick!==undefined){
  const ok=r.pick===answer
  const contrast=line?(r.pick>=0&&!ok?deck[r.pick+4]:deck[[6,4,7,6][answer]]):deck[i^1]
  return head+`<h2 role="status">${ok?'正解です':r.pick<0?'保留した音を確認':'聞き直してみましょう'}</h2>
  <div class="kan-feedback"><p>${line?qingReplies[answer][1]:answer?'低い 請。第3声の終わりが上がるのを待たず、低さに耳を澄ませます。':'高く平らな 清。清楚 では二音目の 楚 で低くなります。'}</p>
  ${kanCard(line?{...x,hint:qingReplies[answer][0]}:x)}${readTools()}
  <div class="row controls">${voiceBtn(x.zh,'btn','出題音') }${voiceBtn(contrast.zh,'btn',line&&!ok&&r.pick>=0?'選んだ対応の例':'比較する音')}</div>
  <details><summary>比べた音を文字で確認</summary>${kanCard(contrast)}</details></div>
  ${qingButton('next',r.pos+1===n?'結果を見る':'次の問題へ',true)}`
 }
 return head+`<h2>${line?'相手の返事を聞いて、次に何をしますか？':i<2?'どちらの声調ですか？':'最初の音はどちらですか？'}</h2>
 ${line?'<p>各問は別の場面です。返事の最後まで聞きましょう。</p>':''}
 <div class="row controls kan-audio">${qingButton('play',icon('volume-2',18)+'聞く',true)}${qingButton('slow','ゆっくり')}</div>
 <p class="kan-status" role="status">${r.heard?'答えを選びましょう。':'まず音を聞いてください。'}</p>
 <div class="qing-options">${r.orders[r.pos].map(k=>qingButton('pick'+k,line?qingReplies[k][0]:k?'請　qǐng　ㄑㄧㄥˇ':'清　qīng　ㄑㄧㄥ',false,!r.heard)).join('')}
 ${qingButton('skip','保留して答えを見る')}</div>`
}
function qingLab(){
 return `<section id="qing" tabindex="-1"><div class="panel n-main">${qingRun?qingDrill():qingIntro()}
 ${qingRun?'<button class="smalllink" data-qing="home">声の高さの図に戻る</button>':''}</div>
 <p class="fine">聞き分けには標準中国語の収録音節を使います。文は音節をつないだ練習音声です。</p>
 ${qingRun&&qingRun.items[qingRun.pos]!=null?'':`<details class="panel n-notes"><summary>台湾華語の第3声と出典</summary>
 <p>台湾華語の第3声には低く平らに続く発音や低く下がる発音もあります。請說 では 請 を低く、続く 說 を高く発音します。二字の覚え方は学習用です。</p>
 <p>台湾教育部『國語辭典簡編本』${[['清',25586],['請',25806],['清楚',25643],['聽',11309]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}、<a href="https://iclpnews.ntu.edu.tw/article/403" target="_blank" rel="noopener">台湾大学 ICLP の声調解説</a>。会話は華語の教材用作例です。</p></details>`}</section>`
}
function qingAction(d,b){
 const a=d.qing
 if(!a)return false
 const r=qingRun,i=r?.items[r.pos]
 if(a==='play'||a==='slow'){
  if(i==null||r.pick!==undefined)return true
  speaker.say(qingDeck()[i].zh,b,a==='slow',true)
  r.heard=true
  $$('#qing .qing-options button').forEach(el=>el.disabled=false)
  $('#qing .kan-status').textContent='答えを選びましょう。'
  return true
 }
 if(a==='skip'||/^pick[0-3]$/.test(a)){
  if(i==null||r.pick!==undefined||(!r.heard&&a!=='skip'))return true
  r.pick=a==='skip'?-1:+a.at(-1)
  if(r.pick!==(i>=4?i-4:i%2))r.missed.push(i)
  if(!r.retry&&r.pos+1===r.items.length){
   const last=r.items.length-r.missed.length
   state.qingStats={last,best:Math.max(last,state.qingStats?.best||0),count:(state.qingStats?.count||0)+1}
   save()
  }
 }else if(a==='next'&&i!=null&&r.pick!==undefined){r.pos++;r.heard=false;delete r.pick}
 else if(a==='start')qingStart()
 else if(a==='retry'&&r?.missed.length)qingStart(true)
 else if(a==='home')qingRun=null
 speaker.stop()
 $('#qing').outerHTML=qingLab()
 const el=$('#qing')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
