// Keep the paired prompts on the same cards as the field catalog and review.
const askScenes=[
 {title:'果樹園で',img:'pear-1',alt:'長い竿で木の梨を摘んでいる男性',base:'t29',who:'t2',what:'t3',verb:'摘',obj:'梨子',memo:'名札と梨を思い浮かべます。名札を隠せば「誰が」、梨を隠せば「何を」です。'},
 {title:'録音を聞き返すとき',img:'scene-5',alt:'ヘッドホンを耳に当てて聞く人',base:'t30',who:'t31',what:'t32',verb:'聽',obj:'錄音',memo:'調査ノートの「聞き手」と「音源」の欄を思い浮かべましょう。どちらを空欄にしますか。'}
]
const askTasks=askScenes.flatMap(s=>[0,3].map(slot=>({s,slot,id:slot===0?s.who:s.what})))
const askCards=()=>askScenes.flatMap(s=>[s.base,s.who,s.what]).map(byId)
let askRun=null
function startAsk(ids=[0,1,3,2],retry=false){
 askRun={ids:ids.slice(),retry,pos:0,phase:'say',marks:[],missed:[],wrong:-1}
}
function askLink(){
 const previous=state.askLog
 return `<aside class="panel ask-link"><img src="img/pear-1.webp" alt=""><div><h2>「誰が」と「何を」を使い分ける</h2><p>絵を見て、質問を声に出してから語順を確認します。${previous?`前回は4問中${previous.first}問で一度目に正しい語を選べました。`:''}</p></div><button class="btn primary" data-go="grammar/ask">${icon('mic',18)}質問を作る　4問</button></aside>`
}
function askInfo(){
 const moe=[['誰',34016],['什麼',34679],['在',37068],['摘',29561],['梨子',13938],['聽',11309],['錄音',15327]]
 return `<details class="panel ask-info"><summary>調査での使い方と参考資料</summary><p>ここでは調査者が華語で質問を作ります。実際の聞き取りでは、まず自由に描写してもらい、その人が使った表現を手がかりに一つずつ尋ねましょう。華語の語順から太魯閣語の返答の形を決めつけず、短い答えもそのまま記録します。</p>
 <p>華語は教材用の作例です。語順は <a href="https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/533eaf6eb819cabf6473006586f6ab86_MITRES_21G_003S11_unit02.pdf#page=12" target="_blank" rel="noopener">MIT『Learning Chinese』第2課</a>、語義と読みは台湾教育部『國語辭典簡編本』の${moe.map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('、')}を参照しました。</p></details>`
}
function askStage(){
 const r=askRun,{s,slot,id}=askTasks[r.ids[r.pos]], x=byId(id), base=byId(s.base)
 if(r.phase==='say')return `<div class="ask-say"><p>まず、華語で質問してみましょう。録音は任意です。</p><button class="btn primary" data-ask="choose">語順を確かめる</button>
 <details><summary>思い出すヒント</summary><p>${s.memo}</p></details></div>`
 if(r.phase==='choose'){
  const notes=['「彼」が入る主語の位置です。今は動作の対象を尋ねます。','動作が続いていることを示す語です。今回も進行中なので残します。','動作を表す語です。動作は変えずに、尋ねたい人か物を選びます。','動作の対象です。今はその動作をしている人を尋ねます。']
  return `<div class="ask-pick"><h3>どの語を疑問詞に替えますか？</h3><p>${base.ja}</p>
  <div class="ask-slots">${glossWords(base).map(([w,p,g],i)=>`<button class="slot ${i===r.wrong?'was':''}" data-ask="pick" data-index="${i}">${wordRows({zh:w},{compact:true,passive:true,words:[[w,p,g]]})}</button>`).join('')}</div>
  <p class="ask-message" role="status">${r.wrong===-1?'もとの文で、入れ替える語を一つ押します。':notes[r.wrong]}</p>
  <div class="row controls">${voiceBtn(base.zh,'btn','もとの文を聞く') }${voiceBtn(base.zh,'btn','ゆっくり',true)}</div></div>`
 }
 const target=slot===0?'誰':'什麼', before=slot===0?'他':s.obj
 const row=r.baseView?base:x
 return `<div class="ask-answer ${slot===0?'actor':'object'}">
 <div class="row apart"><strong>${r.wrong===-1?'正解です。':'その位置です。'}　${before} を ${target} に</strong>${starBtn(row)}</div>
 <div class="ask-switch">${['もとの文','質問'].map((label,i)=>`<button data-ask="${i?'question':'base'}" aria-pressed="${i?!r.baseView:!!r.baseView}">${label}</button>`).join('')}</div>
 <h3 lang="zh-TW">${row.zh}</h3><p>${row.ja}</p>
 ${wordRows(row,{compact:true})}${pronounceForm(row.zh)}
 ${listens(row.zh)}${readTools()}
 <p class="ask-tip">${slot===0?`この文では主語の 他 が文頭にあるので、誰 も文頭です。`:`目的語の ${s.obj} は ${s.verb} の後ろです。什麼 も同じ位置に置きます。`}「在＋動詞」はそのまま。ここでは文末に 嗎 を付けません。</p>
 <h3>最初に声に出したときは？</h3><div class="row controls"><button class="btn" data-ask="again">もう一度練習</button><button class="btn primary" data-ask="ok">自力で言えた</button></div>
 </div>`
}
function askSummary(){
 const r=askRun, spoken=r.marks.filter(m=>m.spoken).length, first=r.marks.filter(m=>m.first).length
 return `<section class="panel ask-summary"><h2>${r.retry?'再練習':'質問を作る練習'}の結果</h2><p>一度で語を選べた　${first} / ${r.ids.length}　　自力で言えた（自己評価）　${spoken} / ${r.ids.length}</p>
 <div class="row controls">${r.missed.length?`<button class="btn primary" data-ask="retry">迷った${r.missed.length}問をやり直す</button>`:''}<button class="btn" data-ask="restart">順番を変えて4問</button><button class="btn" data-deck="ask">6文をカードで復習</button></div>
 <p>「誰が」は主語の位置、「何を」は目的語の位置です。緑の枠を比べてみましょう。</p>${readTools()}
 <div class="twocol">${askScenes.map(s=>`<article><h3>${s.title}</h3>${[s.who,s.what].map(id=>{const x=byId(id);return `<div class="ask-pair ${id===s.who?'actor':'object'}"><div class="row apart"><b>${x.ja}</b>${starBtn(x)}</div>${wordRows(x,{compact:true})}${listens(x.zh)}</div>`}).join('')}</article>`).join('')}</div><button class="btn" data-go="training/0/0">梨の絵で調査特訓へ</button></section>`
}
function askPage(){
 const r=askRun
 const top=`<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}質問を作る</div>`
 if(r.pos>=r.ids.length)return top+askSummary()+askInfo()
 const {s,id}=askTasks[r.ids[r.pos]]
 return top+`<section class="ask-grid"><aside class="panel ask-art"><img src="img/${s.img}.webp" alt="${s.alt}"><div><strong>${s.title}</strong><p>調査ノートの一語を指で隠すように、聞きたい部分だけを入れ替えます。</p></div></aside>
 <article class="panel ask-work"><div class="row apart"><b>${r.retry?'再練習':'華語で質問'}　${r.pos+1} / ${r.ids.length}</b>${soundLabel()}</div>
 <h1>${byId(id).ja}</h1>${recorderBox()}
 <div id="ask-stage" tabindex="-1">${askStage()}</div>
 <p class="fine">録音はこの問題の中で聞き比べられます。次の問題へ進むと消えます。発話は自己評価です。</p></article></section>`+askInfo()
}
function askSelect(i){
 const r=askRun
 if(r.phase!=='choose')return
 if(i===askTasks[r.ids[r.pos]].slot){r.phase='answer';r.baseView=false}
 else r.wrong=i
}
function askMark(spoken){
 const r=askRun
 if(r.phase!=='answer')return
 const first=r.wrong===-1
 r.marks.push({first,spoken})
 if(!first||!spoken)r.missed.push(r.ids[r.pos])
 r.pos++;r.phase='say';r.wrong=-1
 if(r.pos===r.ids.length&&!r.retry){
  state.askLog={first:r.marks.filter(m=>m.first).length,spoken:r.marks.filter(m=>m.spoken).length,count:(state.askLog?.count||0)+1}
  save()
 }
}
function askAction(d){
 if(!d.ask||!askRun)return false
 const r=askRun
 if(recording()){toast('録音を停止してから進んでください。');return true}
 speaker.stop()
 document.querySelectorAll('audio').forEach(a=>a.pause())
 if(d.ask==='choose')r.phase='choose'
 else if(d.ask==='pick')askSelect(+d.index)
 else if(d.ask==='base'||d.ask==='question')r.baseView=d.ask==='base'
 else{
  if(d.ask==='retry')startAsk(shuffle(r.missed),true)
  else if(d.ask==='restart')startAsk(shuffle([0,1,2,3]))
  else askMark(d.ask==='ok')
  clearRecording();main.innerHTML=askPage();main.focus({preventScroll:true});window.scrollTo(0,0);return true
 }
 const el=$('#ask-stage')
 el.innerHTML=askStage();el.focus({preventScroll:true})
 if(el.getBoundingClientRect().top<0||matchMedia('(max-width:750px)').matches)el.scrollIntoView({block:'start'})
 return true
}
