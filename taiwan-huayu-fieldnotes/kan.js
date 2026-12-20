// Keep the practice clips identical across the unseen trials and their answers.
const kanWords=[
 {zh:'看得到',py:'kàndedào',ja:'見える',hint:'看 の後に舌先で [t]。視線が絵まで届きます。'},
 {zh:'看不到',py:'kànbudào',ja:'見えない',hint:'看 の後で両唇を閉じる [p]。ついたてが視線を遮ります。'},
 {zh:'沒看到',py:'méi kàndào',ja:'目にしなかった',hint:'看 の前に上昇する méi。実際に見たかを振り返ります。',parts:[['沒','méi','〜なかった'],['看到','kàndào','目にする']]}
].map((x,i)=>({...x,id:'kan'+i,l:12}))
const kanLines=investigation.slice(36,39)
const kanDeck=()=>[...kanWords,...kanLines]
const kanScenes=[
 '今、絵を示しています。相手の席からは柱が邪魔で、絵が見えません。今の見え方を伝える返事は？',
 '絵を片づけた後です。相手はそのとき手元に書き込んでいて、絵を目にしませんでした。そのときの事実を伝える返事は？'
]
let kanRun=null
function kanStart(retry){
 const order=retry?kanRun.items.filter((q,j)=>kanRun.picks[j]!==q.id):
   [0,1,2].flatMap(level=>shuffle(level===2?[1,2]:[0,1,2]).map(id=>({level,id})))
 kanRun={items:order.map(q=>({...q,opts:q.level===2?shuffle([1,2]):[0,1,2]})),pos:0,picks:[],heard:[],retry:!!retry}
}
function kanScore(r){
 return r.picks.filter((id,j)=>id===r.items[j].id).length
}
function kanPick(id){
 const r=kanRun,q=r?.items[r.pos]
 if(!q||r.pos!==r.picks.length||r.heard.length!==(q.level===2?2:1)||!(id===-1||q.opts.includes(id)))return
 r.picks.push(id)
 if(!r.retry&&r.picks.length===r.items.length){
  const last=kanScore(r)
  state.kanStats={last,best:Math.max(last,state.kanStats?.best||0),count:(state.kanStats?.count||0)+1}
  save()
 }
}
function kanCard(x){
 return `<article><div class="row apart"><strong>${x.ja}</strong>${starBtn(x)}</div>
 ${wordRows(x,{compact:true})}${pronounceForm(x.zh)}${listens(x.zh)}<p>${x.hint}</p></article>`
}
function kanIntro(){
 const m=state.kanStats
 return `<div class="n-kicker">梨の絵を見せたときの返事</div><h2>否定の音は、看 の前？　後？</h2>
 <p>写本の異読を比べるように、共通する 看 と 到 を目印にします。間に入るのは 得 か 不。看 より前で méi と上がれば 沒 です。</p>
 <div class="n-start"><button class="btn primary" data-kan="start">${icon('headphones')}文字を隠して聞く　8問</button>
 <p>${m?`前回 ${m.last} / 8　最高 ${m.best} / 8　練習 ${m.count} 回`:'短い表現を3問、文を3問、場面に合う返事を2問。'}</p></div>
 <div class="kan-set">${kanWords.map(kanCard).join('')}</div>${readTools()}`
}
function kanDrill(){
 const r=kanRun,q=r.items[r.pos],count=r.items.length
 if(!q){
  const n=kanScore(r)
  return `<h2>${r.retry?'再練習':'聞き分け'}　${n} / ${count} 問正解</h2>
  <p>${['短い表現','文','場面'].map((label,l)=>{
   const group=r.items.filter(x=>x.level===l)
   return group.length?label+' '+r.items.filter((x,i)=>x.level===l&&r.picks[i]===x.id).length+' / '+group.length:''
  }).filter(Boolean).join('　')}</p>
  <div class="row controls n-next">${count>n?`<button class="btn primary" data-kan="retry">誤答・保留の${count-n}問を再練習</button>`:''}
  <button class="btn" data-kan="start">もう一度8問</button><button class="btn" data-deck="kan">6枚で復習</button></div>`
 }
 const scene=q.level===2,answered=r.picks.length>r.pos
 const head=`<div class="n-kicker">${['短い表現','文を聞く','場面を読む'][q.level]}　${r.pos+1} / ${count}</div>`
 if(answered){
  const pick=r.picks[r.pos],x=(q.level?kanLines:kanWords)[q.id]
  const other=scene?3-q.id:pick
  return head+`<h2 role="status">${pick===q.id?'正解です':pick<0?'保留した音を確認':'もう一度、音の位置を確認'}${scene?'　正解は '+('AB'[q.opts.indexOf(q.id)]):''}</h2>
  <div class="kan-feedback">${scene?'<p>'+kanScenes[q.id-1]+'</p>':''}${kanCard(x)}${readTools()}
  ${other>=0&&other!==q.id?`<details><summary>${scene?'もう一方の返事':'選んだ表現'}と聞き比べる</summary>${kanCard((q.level?kanLines:kanWords)[other])}</details>`:''}</div>
  <button class="btn primary n-next" data-kan="next">${r.pos===count-1?'結果を見る':'次の問題へ'}</button>`
 }
 const ready=r.heard.length===(scene?2:1)
 return head+`<h2>${scene?kanScenes[q.id-1]:'どの意味に聞こえましたか？'}</h2>
 ${(scene?[0,1]:[0]).map(j=>`<div class="row controls kan-audio"><button class="btn primary" data-kan="play" data-track="${j}">${icon('volume-2',18)}${scene?'AB'[j]+' を':''}${r.heard.includes(j)?'もう一度聞く':'聞く'}</button>
 <button class="btn" data-kan="slow" data-track="${j}">${icon('turtle',18)}${scene?'AB'[j]+' を':''}ゆっくり</button></div>`).join('')}
 <p class="fine" role="status" id="kan-status">${ready?'答えを選んでください。':scene?'A と B を両方聞いてください。':'先に音声を聞いてください。'}</p>
 <div class="row controls">${q.opts.map((id,j)=>`<button class="btn" data-kan="pick" data-choice="${j}" ${ready?'':'disabled'}>${scene?'AB'[j]+' を選ぶ':kanWords[id].ja}</button>`).join('')}</div>
 <button class="smalllink" data-kan="pick" data-choice="-1" ${ready?'':'disabled'}>保留して確認</button>`
}
function kanLab(){
 const active=kanRun&&kanRun.pos<kanRun.items.length
 return `<section id="kan" tabindex="-1"><div class="panel n-main">${kanRun?kanDrill():kanIntro()}
 ${kanRun?'<button class="smalllink" data-kan="home">聞き比べに戻る</button>':''}</div>
 <p class="fine">この練習では標準中国語の音節をつないで再生します。調査の録音は使っていません。</p>
 ${active?'':kanNotes()}</section>`
}
function kanNotes(){
 return `<details class="panel n-notes"><summary>台湾での聞き取りと、二通りの「不」</summary>
 <p>軽声の「0」は長さの指定ではありません。台湾華語では軽声の音節が必ずしも短くならないという報告があります。下の二つは練習用の読み分けです。Huang の研究は別の語を調べたもので、この表現の発音頻度まではわかりません。</p>
 <p>看不到 の練習では、真ん中の音を軽声で読みます。不 をはっきり発音すると、後ろの 到 が第4声なので bú と上がる読み方もあります。どちらも「見えない」です。</p>
 <div class="row controls"><button class="btn" data-kan="variant">${icon('volume-2',18)}軽声　kàn bu dào</button><button class="btn" data-kan="variant" data-full="1">${icon('volume-2',18)}上昇　kàn bú dào</button></div>
 <div class="row controls"><button class="btn" data-kan="variant" data-speed="slow">軽声をゆっくり</button><button class="btn" data-kan="variant" data-speed="slow" data-full="1">上昇をゆっくり</button></div>
 <p>一方、沒看到 は目にしなかったという報告です。理由が視界のせいか、よそを見ていたのかは、この一言だけでは決まりません。現地では何が聞こえたかと推測を別々に記録します。</p>
 <p>例文は教材用の作例です。<a href="https://tocfl.edu.tw/assets/files/epaper/epaper91.pdf#page=4" target="_blank" rel="noopener">華語文能力測驗電子報 91「看到」</a>、<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=3846" target="_blank" rel="noopener">教育部「沒」</a>、<a href="https://www.ctcfl.ox.ac.uk/media/pages/pdf/lang-work_grammar-database_grammar-database-for-hard-copy.pdf#page=79" target="_blank" rel="noopener">Oxford の可能補語解説</a>、Yoyo Chinese の<a href="https://yoyochinese.com/blog/learn-mandarin-chinese-grammar-useful-potential-complement-what-you-can-and-cant-do-in-chinese" target="_blank" rel="noopener">軽声例</a>と<a href="https://cdn.yoyochinese.com/attachment/PDF/LectureNotes/CHG-Lesson-055-LN.pdf" target="_blank" rel="noopener">第2声の例</a>、<a href="https://www.internationalphoneticassociation.org/icphs-proceedings/ICPhS2011/OnlineProceedings/RegularSession/Huang%2C%20Karen/Huang%2C%20Karen.pdf" target="_blank" rel="noopener">Huang（2011）の台湾華語の軽声知覚研究</a>。</p></details>
 <div class="row controls n-next"><button class="btn primary" data-go="grammar/negative">否定の語順を組み立てる</button><button class="btn" data-deck="kan">表現と文を6枚で復習</button><button class="btn" data-go="training/4">調査特訓「絵の見え方」へ</button></div>`
}
function kanAction(d,b){
 if(!d.kan)return false
 const r=kanRun,q=r?.items[r.pos]
 if(d.kan==='variant'){speaker.say('看不到',b,d.speed==='slow',true,d.full==='1');return true}
 if(d.kan==='play'||d.kan==='slow'){
  const j=+d.track,scene=q.level===2
  const x=(q.level?kanLines:kanWords)[scene?q.opts[j]:q.id]
  speaker.say(x.zh,b,d.kan==='slow',true)
  if(!r.heard.includes(j))r.heard.push(j)
  if(r.heard.length===(scene?2:1)){
   $$('#kan [data-choice]').forEach(el=>el.disabled=false)
   $('#kan-status').textContent='答えを選んでください。'
  }
  return true
 }
 if(d.kan==='start'||d.kan==='retry')kanStart(d.kan==='retry')
 if(d.kan==='home')kanRun=null
 if(d.kan==='next'){r.pos++;r.heard=[]}
 if(d.kan==='pick')kanPick(+d.choice===-1?-1:q.opts[+d.choice])
 speaker.stop()
 $('#kan').outerHTML=kanLab()
 const el=$('#kan')
 el.focus({preventScroll:true})
 if(el.getBoundingClientRect().top<0||matchMedia('(max-width:700px)').matches)el.scrollIntoView({block:'start'})
 return true
}
