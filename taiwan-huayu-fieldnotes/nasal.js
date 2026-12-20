// Answers are the target categories of the labelled practice clips.
const nLex=[
 ['新','xīn','新しい','新しいノートの最初のページに舌先で印をつける気持ちで、-n。'],
 ['星','xīng','星','夜空の星を見上げるように舌の奥を持ち上げて、-ng。'],
 ['錄影','lùyǐng','動画を撮る','影は映像。音 yīn と違って、影 yǐng は低く沈み、舌の奥で終わります。']
]
let nasalRun=null
const nSentence=['我可以錄音嗎？','我可以錄影嗎？']
const nLabels=[['舌先で終わる','舌の奥で終わる'],['前から奥へ','奥から前へ','両方とも前','両方とも奥'],['録音の許可','動画撮影の許可']]
const nCodes=[['-n','-ng'],['n · ŋ','ŋ · n','n · n','ŋ · ŋ'],['音声','動画']]
const nTexts=[['新','星'],['新，星','星，新','新，新','星，星'],nSentence]
function nTarget(level,index){
 const zh=nTexts[level][index]
 return {level,index,zh}
}
function nPlan(){
 const first=shuffle([0,1])
 return [...first.map(i=>nTarget(0,i)),...shuffle([0,1,2,3]).slice(0,2).map(i=>nTarget(1,i)),...shuffle([0,1]).map(i=>nTarget(2,i))]
}
function nInit(items=nPlan(),retry=false){nasalRun={items,retry,pos:0,results:[],heard:false}}
function nScore(){
 const r=nasalRun
 return r.results.filter((x,i)=>x===r.items[i].index).length
}
function nMiss(){
 const r=nasalRun
 return r.items.filter((q,i)=>q.index!==r.results[i])
}
function nGrade(value){
 const r=nasalRun
 if(!r||!r.heard||r.results.length!==r.pos||r.pos>=r.items.length)return
 r.results.push(value)
 if(r.results.length===r.items.length&&!r.retry){
  state.nasalStats={last:nScore(),best:Math.max(state.nasalStats?.best||0,nScore()),count:(state.nasalStats?.count||0)+1}
  save()
 }
}
function nIntro(){
 const m=state.nasalStats
 return `<div class="nc-title"><div class="n-kicker">宮川先生の発音練習</div><h2>「宮川」の逆が「新・星」</h2><p>名字を華語で言うと「宮」は舌の奥、「川」は舌先で終わります。逆の順で「新・星」。4音とも第一声です。</p></div>
 <div class="n-anchor">${[['宮','星','奥','ŋ','舌の奥を軟口蓋に当てます。'],['川','新','前','n','舌先を上の歯ぐきに付けます。']].reverse().map(([a,b,where,c,t])=>`<div><p><strong>${where}　[${c}]</strong>　${t}</p><div class="n-learn"><button class="btn" data-nclip="${a}">${icon('volume-2',18)}${a}　${state.script==='bpm'?bpm(a):pyText(a)}</button><span>と同じ鼻音</span></div>${wordRows(byId('np'+(b==='星'?1:0)),{compact:true})}</div>`).join('')}</div>
 <div class="row controls"><button class="btn" data-nclip="宮川">${icon('volume-2')}宮川　奥・前</button><button class="btn" data-nclip="新，星">${icon('volume-2')}新・星　前・奥</button></div>
 ${readTools()}<div class="n-start"><button class="btn primary" data-ncmd="start">${icon('headphones')}耳だけで挑戦する　全6問</button><p>${m?`前回 ${m.last} / 6　最高 ${m.best} / 6　${m.count} 回練習`:'一音ずつ、二音の順番、調査の会話の順に進みます。'}</p></div>`
}
function nFeedback(q,choice){
 const {index:i,level:l,zh}=q
 const head=choice===i?'正解です。':choice===-1?'保留にした音を確かめましょう。':'もう一度、音の終わりに注目。'
 const note=l===2?['音 yīn は高く伸ばして舌先で終わります。録音の許可だけで動画も撮れるとは限りません。','影 yǐng は低く沈み、舌の奥で終わります。動画を撮りたいときは、撮影についても明確に尋ねます。'][i]:l===0?nLex[i][3]:['新の舌先から、星の舌の奥へ。','星から新へ。宮川と同じ順です。','二度とも舌先です。','二度とも舌の奥です。グを添えずに止めます。'][i]
 const markup=l===2?wordRows({zh}):`<div class="n-multi">${zh.split('，').map(z=>wordRows(byId(z==='新'?'np0':'np1'),{compact:true})).join('')}</div>`
 return `<div class="n-answer" role="status"><h3>${head}</h3><b>${l===2?pool.find(p=>p.zh===zh).ja:nLabels[l][i]}</b>${markup}${l===2?pronounceForm(zh):''}<p>${note}</p></div>${readTools()}
 <div class="row controls"><button class="btn" data-nclip="${zh}">${icon('volume-2',18)}お手本</button><button class="btn" data-nclip="${zh}" data-split="yes">${icon('turtle',18)}${l?'ゆっくり':'ゆっくり2回'}</button></div>`
}
function nQuiz(){
 const r=nasalRun,k=r.pos,total=r.items.length
 if(k===total){
  const missed=nMiss()
  return `<div class="n-summary"><h2>${total}問中 ${nScore()}問 正解</h2><p>${missed.length?'迷った音は、下のボタンでもう一度聞けます。':'仕上げに、録音と動画の許可を一文ずつ声に出しましょう。'}</p>
  <div class="n-log">${r.items.map((q,i)=>`<button data-nclip="${q.zh}">${icon('volume-2',18)}<span>${q.zh}</span><b>${q.index===r.results[i]?'正解':r.results[i]===-1?'保留':'復習'}</b></button>`).join('')}</div>
  <div class="row controls">${missed.length?'<button class="btn primary" data-ncmd="retry">間違いと保留だけ練習</button>':''}<button class="btn" data-ncmd="start">新しい6問</button><button class="btn" data-ncmd="home">お手本に戻る</button></div></div>`
 }
 const q=r.items[k],l=q.level,answered=r.results.length>k
 return `<div class="row apart"><span class="n-kicker">${['一音を聞く','二音の順番','調査での許可'][l]}　${k+1} / ${total}</span><button class="smalllink" data-ncmd="home">練習を終える</button></div>
 <h2>${['最後に舌のどこを使う音ですか？','鼻音はどんな順番でしたか？','何の許可を求めましたか？'][l]}</h2>
 ${answered?nFeedback(q,r.results[k])+`<button class="btn primary n-next" data-ncmd="next">${k===total-1?'結果を見る':'次の音を聞く'}</button>`:`<button data-ncmd="play" class="btn primary n-next">${icon('volume-2')}${r.heard?'もう一度聞く':'音を聞く'}</button>
 <div class="n-choices">${nLabels[l].map((v,i)=>`<button class="btn" data-npick="${i}"><b>${nCodes[l][i]}</b>${v}</button>`).join('')}</div><button class="smalllink n-hold" data-npick="-1">聞き分けられないので保留</button>`}`
}
function nField(){
 return `<section class="n-field"><h2>現地で使う二つの質問</h2><p>音 yīn は第一声、影 yǐng は第三声です。ここでは鼻音に加え、声の高さも手がかりになります。</p>
 <div class="twocol">${nSentence.map((zh,i)=>`<article class="panel"><div class="row apart"><h3>${pool.find(p=>p.zh===zh).ja}</h3>${starBtn(pool.find(p=>p.zh===zh))}</div>${wordRows({zh},{compact:true})}${pronounceForm(zh)}${listens(zh)}</article>`).join('')}</div>
 ${readTools()}<div class="row controls">${recorderBox()}</div></section>`
}
function nasalLab(){
 return `<section id="nasal" tabindex="-1"><div class="n-main panel">${nasalRun?nQuiz():nIntro()}</div>
 <p class="fine">出題とお手本は同じ標準中国語の練習用音節を使います。判定は音源の見出しに基づきます。</p>
 ${!nasalRun||nasalRun.pos===nasalRun.items.length?nField():''}
 <details class="panel n-notes"><summary>台湾の現地調査で、二つの音が近く聞こえたら</summary><p>台湾では特に /i/ の後で二つの鼻音の調音位置が近づくことがあります。前の母音の鼻音化に差があっても、聞き手がそれを安定した手がかりにできるとは限りません。聞き取りに迷ったら「判別保留」と記録し、発話の前後と、どの語を強めていたかも残しましょう。辞書の綴りと実際の発音は別欄に書きます。</p>
 <p>台湾教育部『國語辭典簡編本』　${[['新',27725],['星',28107],['錄音',15327],['錄影',15332]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join(' ・ ')}　<a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/40019203/">Chiu ほか（2025）台湾華語の鼻音の合流</a></p></details></section>`
}
function nRender(play){
 speaker.stop();clearRecording()
 const s=$('#nasal');s.outerHTML=nasalLab()
 const box=$('#nasal');box.focus({preventScroll:true})
 if(box.getBoundingClientRect().top<0||matchMedia('(max-width:700px)').matches)box.scrollIntoView({block:'start'})
 if(play)nPlay()
}
function nPlay(){
 const r=nasalRun
 r.heard=true
 const button=$('[data-ncmd="play"]')
 button.innerHTML=icon('volume-2')+'もう一度聞く'
 speaker.say(r.items[r.pos].zh,button,false,true)
}
function nAction(d,b){
 if(d.nclip){const double=d.split&&!d.nclip.includes('，')&&d.nclip.length===1;speaker.say(double?d.nclip+'，'+d.nclip:d.nclip,b,!!d.split,true);return true}
 if(!d.ncmd&&d.npick==null)return false
 if(d.npick!=null){nGrade(+d.npick);nRender(false)}
 if(d.ncmd==='start'){nInit();nRender(true)}
 if(d.ncmd==='retry'){nInit(shuffle(nMiss()),true);nRender(true)}
 if(d.ncmd==='home'){nasalRun=null;nRender(false)}
 if(d.ncmd==='play')nPlay()
 if(d.ncmd==='next'){nasalRun.pos++;nasalRun.heard=false;nRender(nasalRun.pos<nasalRun.items.length)}
 return true
}
