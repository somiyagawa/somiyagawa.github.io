// The sound prompts contain isolated syllables, not elicited field sentences.
// Each sentence uses its existing field card, including its bookmark and review ID.
const xxItems=[
 [44,'先不要','今は見送ってほしい','まず聞きたい','録り直したい','例えば、再生の提案にこの返事があれば、今は再生を控えます。先 に続く 不要 が手がかりです。',89],
 [89,'先不要錄','聞くのはよいが、録音は今は控える','聞くのも録音もよい','先に録音してから聞く','前半の 可以 だけで決めず、後半の 不要 がどの動作にかかるか聞きます。',90],
 [90,'我想再錄','もう一度録音したい','もう一度言いたい','もう一度聞きたい','再 の次は 錄。再生への返事に、録り直したいという希望が続きます。録音を始める前に範囲を確認しましょう。',47],
 [47,'我想再說','もう一度言いたい','もう一度録音したい','もう一度聞きたい','再 の次は 說。言い直しの申し出だけで、録音の許可まで得たとは判断できません。',90],
 [52,'我想再聽','もう一度聞きたい','まず一度聞きたい','もう一度話したい','想 の次は 再。すでに聞いたものをもう一度聞きたいという希望です。',91],
 [91,'我想先聽','まず一度聞きたい','もう一度聞きたい','先に録音したい','想 の直後に 先。舌の奥から舌先へ移ります。順番を表すのが 先、回数を表すのが 一次 です。',52],
 [92,'先不要錄','先に聞きたい。録音は今は控えてほしい','まず聞いてから録音してよい','録音だけしてほしい','先 が二つ。最初は 聽、次は 不要錄 と続きます。いつ録音できるかはまだ決まっていません。',91],
 [63,'我們先聽','まずこの区間を一緒に聞く提案','今は聞かないでほしい','もう一度録音する提案','我們 で始まり、好嗎 で相手に尋ねます。先 は作業の順番を示します。',44]
]
const xxDeck=()=>xxItems.map(([id])=>investigation[id])
const xxSounds=['先','想','先，想','想，先']
const xxReview='<button class="btn" data-deck="xx">8文を復習</button>'
const xxBtn=(a,label,primary=false,off=false)=>`<button class="btn${primary?' primary':''}" data-xx="${a}" ${off?'disabled':''}>${label}</button>`
let xxRun=null
function xxPair(){
 return `<div class="n-anchor">${[['先','まず／ひとまず','舌先で閉じる','エに近い母音から、上の歯のすぐ後ろに舌先を当てます。高く平らに。'],['想','〜したい','舌の奥で閉じる','アに近い母音から、舌の奥を軟口蓋に当てます。声は低く。']].map(([zh,ja,title,note])=>`<div><strong>${title}</strong>${wordRows({zh,py:pyText(zh),ja})}<p>${note}</p>${listens(zh)}</div>`).join('')}</div>`
}
function xxCompare(){
 return `<div class="xx-compare"><strong>我 の高さを聞き比べる</strong>
 <div class="row controls">${voiceBtn('我','btn','我　wǒ')}${voiceBtn('我','btn','我　低速',true)}</div><div class="row controls">${voiceBtn('我想','btn','我想　wó xiǎng')}${voiceBtn('我想','btn','我想　低速',true)}</div>
 <p>我 と 想 はどちらも第3声。続けると最初の 我 が上がります。次に 先 が続くときは、想 を低く抑えて 先 を高く保ちます。</p>
 <div class="row controls">${voiceBtn('我想先聽','btn','我想先聽')}${voiceBtn('先不要錄','btn','先不要錄')}</div></div>`
}
function xxIntro(){
 const m=state.xxStats
 return `<div class="n-kicker">調査特訓「再生のあと」から</div><h2>先 と 想　舌先か、舌の奥か</h2>
 <p>「先」は舌<strong>先</strong>の n。「想」は心の<strong>奥</strong>の ŋ。どちらも [ɕ] で始まり、母音・鼻音・声調が違います。</p>
 <div class="n-start">${xxBtn('start','音4問と会話8問を始める',true)}${xxReview}</div>
 ${m?`<p class="fine">前回 ${m.last} / 12　最高 ${m.best} / 12　練習 ${m.count} 回</p>`:''}
 ${xxPair()}${readTools()}${xxCompare()}`
}
function xxStart(retry=false){
 const ids=retry?shuffle(xxRun.missed):[...shuffle([0,1,2,3]),...shuffle(xxItems.map((_,j)=>j+4))]
 xxRun={ids,retry,pos:0,missed:[],heard:false,order:ids.map(i=>shuffle(i<4?[0,1]:[0,1,2]))}
}
function xxText(i){return i<4?xxSounds[i]:investigation[xxItems[i-4][0]].zh}
function xxStage(){
 const r=xxRun,n=r.ids.length,i=r.ids[r.pos]
 if(i==null){
  const score=kind=>{const set=r.ids.filter(j=>(j<4)===kind);return set.length?`<p>${kind?'音':'会話'}　${set.filter(j=>!r.missed.includes(j)).length} / ${set.length}</p>`:''}
  return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問正解</h2>${score(true)}${score(false)}
  <p>最後に、まず聞きたいと伝え、今は録音を控えてほしいと付け加えてみましょう。</p>
  <details><summary>声に出してから見本を聞く</summary>${kanCard(investigation[92])}${readTools()}</details>
  <div class="row controls">${r.missed.length?xxBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${xxBtn('start','もう一度12問')}${xxReview}<button class="btn" data-go="training/11">調査特訓へ</button><button class="btn" data-go="grammar/xian">「まず」の語順へ</button></div>`
 }
 const sound=i<4,q=xxItems[i-4],target=sound?i%2:0
 const labels=sound?(i<2?['先　xiān','想　xiǎng']:['先 → 想','想 → 先']):q.slice(2,5)
 const head=`<div class="n-kicker">${r.retry?'再練習':sound?'音の聞き取り':'調査の会話'}　${r.pos+1} / ${n}</div>`
 if(r.pick!==undefined){
  const text=r.pick===target?'正解です':r.pick===-1?'保留した問題':'もう一度聞きましょう'
  const feedback=sound?`${listens(xxText(i))}<p>${i<2?(i?'低い第3声。シャの後は舌の奥で終えます。':'高い第1声。シェの後は舌先で終えます。'):(i===2?'舌先から奥へ。高い音の次に低い音です。':'奥から舌先へ。「宮川」と同じ順で、低い音の次に高い音です。')}</p>${xxPair()}${readTools()}`:
   `<p>${q[5]}</p><div class="row controls">${voiceBtn(q[1],'btn','決め手を聞く') }${voiceBtn(q[1],'btn','低速',true)}</div>
   ${kanCard(investigation[q[0]])}${readTools()}
   <details><summary>聞き比べる　${investigation[q[6]].ja}</summary>${kanCard(investigation[q[6]])}</details>
   ${xxText(i).includes('我想')?'<details><summary>我 の変調を聞き直す</summary>'+xxCompare()+'</details>':''}`
  return head+`<h2 role="status">${text}</h2><strong>${labels[target]}</strong>${r.pick>=0&&r.pick!==target?'<p>選んだ答え　'+labels[r.pick]+'</p>':''}<div class="kan-feedback">${feedback}</div>${xxBtn('next',r.pos+1===n?'結果を見る':'次の問題へ',true)}`
 }
 return head+`<h2>${sound?(i<2?'聞こえたのはどちら？':'二つの音の順番は？'):'何と伝えていますか？'}</h2>
 <div class="row controls">${xxBtn('play',sound?'音を聞く':'全文を聞く',true)}${xxBtn('slow','ゆっくり')}</div>
 <p class="xx-status" role="status">${r.heard?'聞こえた答えを選びましょう。':sound?'母音と声の高さにも耳を向けましょう。':'最後の動詞や否定まで聞きましょう。'}</p>
 <div class="xx-options">${r.order[r.pos].map(j=>xxBtn('pick'+j,labels[j],false,!r.heard)).join('')}</div>
 ${xxBtn('skip','保留して見本を見る')}`
}
function xxAction(d,b){
 const a=d.xx
 if(!a)return false
 const r=xxRun,i=r?.ids[r.pos]
 if(a==='play'||a==='slow'){
  if(i==null||r.pick!==undefined)return true
  speaker.say(xxText(i),b,a==='slow',true)
  r.heard=true
  $$('#xx .xx-options button').forEach(el=>el.disabled=false)
  $('#xx .xx-status').textContent='聞こえた答えを選びましょう。'
  return true
 }
 if(a==='skip'||/^pick[0-2]$/.test(a)){
  if(i==null||r.pick!==undefined||(a!=='skip'&&(!r.heard||!r.order[r.pos].includes(+a.at(-1)))))return true
  r.pick=a==='skip'?-1:+a.at(-1)
  if(r.pick!==(i<4?i%2:0))r.missed.push(i)
  if(!r.retry&&r.pos+1===r.ids.length){
   const last=r.ids.length-r.missed.length
   state.xxStats={last,best:Math.max(last,state.xxStats?.best||0),count:(state.xxStats?.count||0)+1}
   save()
  }
 }else if(a==='next'&&i!=null&&r.pick!==undefined){r.pos++;r.heard=false;delete r.pick}
 else if(a==='start')xxStart()
 else if(a==='retry'&&i==null&&r?.missed.length)xxStart(true)
 else if(a==='home')xxRun=null
 else return true
 speaker.stop()
 $('#xx').outerHTML=xxLab()
 const el=$('#xx')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
function xxLab(){
 return `<section id="xx" tabindex="-1"><div class="panel n-main">${xxRun?xxStage():xxIntro()}
 ${xxRun?'<button class="smalllink" data-xx="home">発音の見本に戻る</button>':''}</div>
 <p class="fine">収録音節をつないだ練習音声です。語の下は本調、続けたときの変調は文の下に示します。IPAは練習用の目安です。台湾では鼻音の聞こえ方にも個人差があります。</p>
 <details class="panel n-notes"><summary>調査のヒントと出典</summary>
 <p>先 だけでは「控えてほしい」と判断できません。先聽 は「まず聞く」、先不要錄 は「今は録音しないで」。相手が何を希望し、何を控えてほしいのかを別々に確認します。</p>
 <p>台湾教育部『國語辭典簡編本』${[['先',27274],['想',28021],['不要',2315]].map(([s,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${s}</a>`).join('・')}、台湾の会議録の<a href="https://www.nhi.gov.tw/ch/dl-34708-4da69e8291e042a3b1e48da415b0ac0e-1.pdf#page=59" target="_blank" rel="noopener">我想先聽… の用例</a>、台湾師範大学掲載の<a href="https://scholar.lib.ntnu.edu.tw/en/publications/are-mandarin-sandhi-tone-3-and-tone-2-the-same-or-different-the-r-2/" target="_blank" rel="noopener">第3声の変調研究</a>、台湾大学の<a href="https://tdr.lib.ntu.edu.tw/bitstream/123456789/4913/1/ntu-104-1.pdf#page=21" target="_blank" rel="noopener">鼻音の変異に関する研究</a>を参照。会話は練習用の作例です。</p></details></section>`
}
