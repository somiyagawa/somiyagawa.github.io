// The final two tasks reverse the direction: scene to utterance.
const naWords=[
 {id:'na-3',l:17,zh:'哪',py:'nǎ',ja:'どの',hint:'口を付けて、口で尋ねる「どの？」。舌先で n を作り、低く保ちます。'},
 {id:'na-4',l:17,zh:'那',py:'nà',ja:'あの',hint:'あの人を示す指が高いところから下がる動きを思い浮かべます。'},
 {id:'na-which',l:17,zh:'哪一位',py:'nǎ yī wèi',ja:'どの方',parts:[['哪','nǎ','どの'],['一','yī','一'],['位','wèi','人（敬称）']],hint:'低い音から始めて、一 で上げ、位 で下げます。'},
 {id:'na-that',l:17,zh:'那一位',py:'nà yī wèi',ja:'あの方',parts:[['那','nà','あの'],['一','yī','一'],['位','wèi','人（敬称）']],hint:'最初に高いところから下げます。一位 の二音は「どの方」と共通です。'}
]
const naDeck=()=>[...naWords,byId('t82'),byId('t83'),byId('t81'),byId('t84')]
const naScenes=[
 ['調査者の番','話者が一人について話し終えました。誰のことか分かりません。候補を出さずに尋ねてください。'],
 ['話者の番','今度は話者役です。自分が先ほど指した、少し離れた人のことだと伝えてください。']
]
let naRun=null
const naBtn=(a,label,primary=false,off=false)=>`<button class="btn${primary?' primary':''}" data-na="${a}" ${off?'disabled':''}>${label}</button>`
const naReview='<button class="btn" data-deck="na">8枚を復習</button>'
function naGraph(){
 // Median-free raw estimates, 45 ms windows / 25 ms hop, regular track.
 const data=[ [103,94,92,89,86,82,81,79,null,null,null,null,null,null,null,null,null,80,83],
 [119,113,116,124,121,120,117,112,107,99,92,86] ]
 return `<figure class="na-graph"><figcaption>収録音の高さを比べる</figcaption>
 <svg viewBox="0 0 320 147" role="img" aria-label="緑の丸は低く続く哪、茶色の四角は高く始まって下がる那。横はミリ秒、縦はヘルツ。">
 ${[80,100,120].map(f=>`<text x="2" y="${273-2*f}">${f}</text><path d="M34 ${268-2*f}H310" stroke="#cbdad2" stroke-dasharray="3 3"/>`).join('')}
 ${data.map((row,i)=>row.map((f,j)=>f===null?'':i?`<rect x="${41+j*13.5}" y="${265-2*f}" width="6" height="6" fill="#9b4515"/>`:`<circle cx="${44+j*13.5}" cy="${268-2*f}" r="3.4" fill="#11634f"/>`).join('')).join('')}
 <text x="3" y="14">Hz</text><text x="32" y="139">0</text><text x="154" y="139">250</text><text x="265" y="139">500 ms</text></svg>
 <div class="row controls">${voiceBtn('哪','btn','● 哪　低く') }${voiceBtn('那','btn','■ 那　高い所から下へ')}</div>
 <p class="fine">通常速の一音節から推定しました。安定しない区間は空白です。この収録では終わりの高さが近いので、出だしを聞きましょう。</p></figure>`
}
function naIntro(){
 const m=state.naStats
 return `<div class="n-kicker">調査特訓「誰のこと？」から</div><h2>口で尋ねる「哪」、指で示す「那」</h2>
 <p>「那」に口を足せば、どの人かを尋ねる「哪」。調査ノートの人物欄を想像して、まだ空欄なら低い nǎ、話者が指しているなら高く始めて下げる nà と覚えましょう。</p>
 <div class="n-start">${naBtn('start','聞き分ける　全10問',true)}${naReview}</div>
 <p>音だけで8問。最後の2問は絵を見て、調査者と話者の役を交代します。${m?`前回 ${m.last} / 10　最高 ${m.best} / 10　練習 ${m.count} 回`:''}</p>
 ${naGraph()}<div class="kan-set">${naWords.slice(2).map(x=>kanCard(x)).join('')}</div>${readTools()}`
}
function naStart(retry=false){
 const ids=retry?shuffle(naRun.missed):[...shuffle([0,1,2,3]),...shuffle([4,5,6,7]),...shuffle([8,9])]
 naRun={ids,retry,missed:[],pos:0,heard:false}
}
function naStage(){
 const r=naRun,k=r.ids[r.pos],n=r.ids.length
 if(k==null)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問正解</h2>
 <p>一位 は両方とも yí wèi。前の一音を低く保って「どの方」、高く始めて下げて「あの方」。絵を見せたら、最初は相手の自由な説明を待ちましょう。</p>
 <div class="row controls">${r.missed.length?naBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${naBtn('start','もう一度10問')}${naReview}<button class="btn primary" data-go="grammar/refer">会話を組み立てる</button><button class="btn" data-go="training/9">「誰のこと？」に戻る</button></div>`
 const role=k>=8,i=role?k-2:k,x=naDeck()[i],alt=naDeck()[i^1],ans=k%2
 const head=`<div class="n-kicker">${role?naScenes[ans][0]:['一音節','三音節','短い一言','会話'][Math.floor(k/2)]}　${r.pos+1} / ${n}</div>`
 if(r.pick!==undefined){
  const ok=r.pick===ans
  return head+`<h2 role="status">${ok?'正解です':r.pick<0?'保留した問題':'もう一度比べましょう'}</h2>
  <div class="kan-feedback"><p>${ans?'那 は高いところから下げて「あの」。':'哪 は低いところを通って「どの」。'}${i>=2?'続く 一 は第4声の 位 の前で第2声です。':''}</p>
  ${kanCard(x)}${readTools()}
  <div class="row controls">${voiceBtn(x.zh,'btn','正解の音')}${voiceBtn(alt.zh,'btn','対照の音')}</div>
  <details><summary>対照の表記と意味を確認</summary>${kanCard(alt)}</details></div>
  ${naBtn('next',r.pos+1===n?'結果を見る':'次の問題へ',true)}`
 }
 const labels=role?['哪一位','那一位']:k<2?['第3声　低く','第4声　高く始めて下げる']:['どの方か尋ねる','あの方を示す']
 return head+(role?`<img class="na-pear" src="img/pear-3.webp" alt="${pearScenes[2].alt}"><p>${naScenes[ans][1]}</p><h2>文を声に出し、使った表現を選びます</h2>`:
 `<h2>${k<2?'どちらの声調ですか？':'聞こえた表現の意味は？'}</h2>
 <div class="row controls kan-audio">${naBtn('play',icon('volume-2',18)+'聞く',true)}${naBtn('slow','ゆっくり')}</div>
 <p class="kan-status" role="status">${r.heard?'答えを選んでください。':'まず音を聞いてください。'}</p>`)+
 `<div class="na-options">${labels.map((label,j)=>naBtn('pick'+j,label,false,!role&&!r.heard)).join('')}${naBtn('skip','保留して見本を見る')}</div>`
}
function naLab(){
 return `<section id="na" tabindex="-1"><div class="panel n-main">${naRun?naStage():naIntro()}
 ${naRun?'<button class="smalllink" data-na="home">声の高さの図に戻る</button>':''}</div>
 <p class="fine">標準中国語の収録音節をつないだ練習音声です。文末の抑揚は再現していません。</p>
 ${naRun&&naRun.ids[naRun.pos]!=null?'':`<details class="panel n-notes"><summary>一位 の変調、口語の合音と出典</summary>
 <p>語別の表では 一 を本調の yī で示します。三音節で続けると 哪一位 は nǎ yí wèi、那一位 は nà yí wèi。聞き分けるのは、最初の音の高さです。</p>
 <p>台湾教育部の辞典は「哪＋一」が něi（ㄋㄟˇ）、「那＋一」が nèi（ㄋㄟˋ）と一音節になる読みも載せています。ここでは三音節の形を練習します。現地で音節が縮まって聞こえたら、そのまま音を記録しましょう。</p>
 <p>台湾教育部『國語辭典簡編本』${[['哪',12151],['那',12170],['位',43547]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}・<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=55" target="_blank" rel="noopener">一の変調</a>、『重編國語辭典修訂本』<a href="https://dict.revised.moe.edu.tw/dictView.jsp?ID=2961&amp;la=0&amp;powerMode=0" target="_blank" rel="noopener">哪の合音</a>・<a href="https://dict.revised.moe.edu.tw/dictView.jsp?ID=2960&amp;q=1&amp;word=3" target="_blank" rel="noopener">那の合音</a>。会話は華語の練習用作例です。</p></details>`}</section>`
}
function naAction(d,b){
 const a=d.na
 if(!a)return false
 const r=naRun,k=r?.ids[r.pos]
 if(a==='play'||a==='slow'){
  if(k==null||k>=8||r.pick!==undefined)return true
  speaker.say(naDeck()[k].zh,b,a==='slow',true)
  r.heard=true
  $$('#na .na-options button').forEach(el=>el.disabled=false)
  $('#na .kan-status').textContent='答えを選んでください。'
  return true
 }
 if(a==='skip'||/^pick[01]$/.test(a)){
  if(k==null||r.pick!==undefined||(k<8&&!r.heard&&a!=='skip'))return true
  r.pick=a==='skip'?-1:+a.at(-1)
  if(r.pick!==k%2)r.missed.push(k)
  if(!r.retry&&r.pos+1===r.ids.length){
   const last=r.ids.length-r.missed.length
   state.naStats={last,best:Math.max(last,state.naStats?.best||0),count:(state.naStats?.count||0)+1}
   save()
  }
 }else if(a==='next'&&k!=null&&r.pick!==undefined){r.pos++;r.heard=false;delete r.pick}
 else if(a==='start')naStart()
 else if(a==='retry'&&r?.missed.length)naStart(true)
 else if(a==='home')naRun=null
 speaker.stop()
 $('#na').outerHTML=naLab()
 const el=$('#na')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
