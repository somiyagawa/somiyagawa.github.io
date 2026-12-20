// The same zài sample is used for both characters. Ask only after full context.
const zaItems=[
 [85,0,'做什麼 と続きます。話者がすでに示した人の、今の動作を尋ねます。',4],
 [30,0,'他 のあとに 在聽、続いて聞いている対象の 錄音。録音が流れている場面です。',7],
 [86,0,'録音ランプが点いていて、今どうしているかを伝える場面です。錄音 が一つの動作です。',8],
 [71,1,'哪裡 の後ろまで聞くと、録音する場所の相談です。',5],
 [4,1,'摘 が聞こえても、その前に 哪裡 が入っています。尋ねているのは梨を摘む場所です。',0],
 [70,1,'錄音機 は物の名前です。ここでの 在 は「〜にある」。録音する場所と機材のありかを区別しましょう。',3],
 [73,2,'多說一點 は話の量を少し増やすこと。ここでの 再 は追加を表し、同じ言葉の繰り返しは求めません。',7],
 [52,2,'想 と 一次 の間の 再聽。今聞いているかどうかより、もう一度聞きたいという希望が手がかりです。',1],
 [87,2,'錄 の後ろの 一次 がもう一回の目印。好嗎 まで言って返事を待ち、同意を得てから録音します。',2]
]
const zaDeck=()=>zaItems.map(([id])=>investigation[id])
const zaLabels=['在　いま進行中','在　場所・ありか','再　もう一度・さらに']
const zaButton=(a,s,main=false,off=false)=>`<button class="btn${main?' primary':''}" data-za="${a}" ${off?'disabled':''}>${s}</button>`
const zaReview='<button class="btn" data-deck="za">9文を復習</button>'
let zaRun=null
function zaStart(retry=false){
 const ids=shuffle(retry?[...zaRun.missed]:zaItems.map((_,i)=>i))
 zaRun={ids,pos:0,heard:false,retry,missed:[],scores:[0,0,0]}
}
function zaIntro(){
 const m=state.zaStats
 return `<div class="n-kicker">調査特訓「何をしている？」から</div><h2>在 と 再　どちらも zài</h2>
 <p>舌先を上の歯の裏に寄せ、息を強く吹かずに「ツァイ」。第4声で高いところから下げます。二つの字は音も声調も同じです。</p>
 <div class="row controls">${voiceBtn('在','btn','在　ㄗㄞˋ')}${voiceBtn('再','btn','再　ㄗㄞˋ')}</div>
 <div class="za-map">${[['録音ランプ','在','進行中'],['地図のピン','在','場所'],['リピートキー','再','反復・追加']].map(([a,z,b])=>`<div><small>${a}</small><strong lang="zh-TW">${z}</strong>${b}</div>`).join('')}</div>
 <p>調査机の上の三つを思い浮かべましょう。短く切った音で判断を保留し、文全体を聞いて役割を選びます。</p>
 <div class="n-start">${zaButton('start','聞き取りを始める　9問',true)}${zaReview}</div>
 ${m?`<p class="fine">前回 ${m.last} / 9　最高 ${m.best} / 9　練習 ${m.count} 回</p>`:''}`
}
function zaStage(){
 const r=zaRun,i=r.ids[r.pos],n=r.ids.length
 if(i==null)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問正解</h2>
 <p>${zaLabels.map((s,j)=>{const count=r.ids.filter(k=>zaItems[k][1]===j).length;return count?`${s}　${r.scores[j]} / ${count}`:''}).filter(Boolean).join('<br>')}</p>
 <div class="row controls">${r.missed.length?zaButton('retry','迷った'+r.missed.length+'問を再練習',true):''}${zaButton('start','もう一度9問')}${zaReview}<button class="btn primary" data-go="grammar/record">録音と再生の語順へ</button><button class="btn" data-go="grammar/zai">「もう一度」の語順へ</button><button class="btn" data-go="training/10">動作の調査特訓へ</button></div>`
 const [id,ans,why,other]=zaItems[i],x=investigation[id],alt=zaDeck()[other]
 const head=`<div class="n-kicker">${r.retry?'再練習':'在 と 再'}　${r.pos+1} / ${n}</div>`
 if(r.pick!==undefined)return head+`<h2 role="status">${r.pick===ans?'正解です':r.pick<0?'保留した問題':'もう一度比べましょう'}</h2>
 <div class="kan-feedback"><strong>${zaLabels[ans]}</strong><p>${why}</p>${kanCard(x)}${readTools()}
 <details><summary>聞き比べる　${alt.ja}</summary>${kanCard(alt)}<p>${zaItems[other][2]}</p></details></div>
 ${zaButton('next',r.pos+1===n?'結果を見る':'次の問題へ',true)}`
 return head+`<h2>この zài はどの意味？</h2>
 <div class="row controls">${zaButton('clip','短く聞く') }${zaButton('play','全文を聞く',true)}${zaButton('slow','全文を低速で')}</div>
 <p class="za-status" role="status">${r.heard?zaCue(i):'短い音だけでは決めず、全文を聞いてください。'}</p>
 <div class="za-options">${zaLabels.map((v,j)=>zaButton('pick'+j,v,false,!r.heard)).join('')}</div>
 ${zaButton('skip','保留して見本を見る')}`
}
function zaCue(i){
 if(i===2)return '録音の許可を得て収録を始めました。入ってきた人に現状を伝えています。'
 if(i===1)return 'ヘッドホンを着けた人の様子を説明しています。'
 return '前後の語を手がかりに選びましょう。'
}
function zaLab(){
 return `<section id="za" tabindex="-1"><div class="panel n-main">${zaRun?zaStage():zaIntro()}
 ${zaRun?'<button class="smalllink" data-za="home">三つの目印に戻る</button>':''}</div>
 <p class="fine">同じ収録音節をつなぐ練習音声です。台湾の自然会話の抑揚や速さには個人差があります。</p>
 <details class="panel n-notes"><summary>同音になる範囲と出典</summary>
 <p>在聽 と 再聽 はともに zài tīng。動詞の直前という位置だけでも区別できません。希望を示す 想、回数を表す 一次、会話の場面まで聞きます。今回の三つは調査で使う用法の一部です。</p>
 <p>台湾教育部『國語辭典簡編本』${[['在',37068],['再',37053],['錄音',15327],['什麼',34679]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}と<a href="https://www.cp.ptc.edu.tw/storage/134748/134748_114_C-01_6A.pdf#page=45" target="_blank" rel="noopener">台湾の授業資料「再錄一次」</a>を参照。録音の会話は練習用作例です。</p></details></section>`
}
function zaAction(d,b){
 const a=d.za
 if(!a)return false
 const r=zaRun,i=r?.ids[r.pos]
 if(a==='clip'||a==='play'||a==='slow'){
  if(i==null||r.pick!==undefined)return true
  if(a==='clip'){
   const pair=i===1||i===7?'在聽':i===2||i===8?'在錄':'在'
   speaker.say(pair,b,false,true)
   if(!r.heard)$('#za .za-status').textContent='ここまでは同じ音です。次は全文を聞きましょう。'
  }else{
   speaker.say(zaDeck()[i].zh,b,a==='slow',true)
   r.heard=true
   $$('#za .za-options button').forEach(el=>el.disabled=false)
   $('#za .za-status').textContent=zaCue(i)
  }
  return true
 }
 if(a==='skip'||/^pick[0-2]$/.test(a)){
  if(i==null||r.pick!==undefined||(!r.heard&&a!=='skip'))return true
  r.pick=a==='skip'?-1:+a.at(-1)
  const ans=zaItems[i][1]
  if(r.pick!==ans)r.missed.push(i)
  else r.scores[ans]++
  if(!r.retry&&r.pos+1===r.ids.length){
   const last=r.ids.length-r.missed.length
   state.zaStats={last,best:Math.max(last,state.zaStats?.best||0),count:(state.zaStats?.count||0)+1}
   save()
  }
 }else if(a==='next'&&i!=null&&r.pick!==undefined){r.pos++;r.heard=false;delete r.pick}
 else if(a==='start')zaStart()
 else if(a==='retry'&&r?.missed.length)zaStart(true)
 else if(a==='home')zaRun=null
 speaker.stop()
 $('#za').outerHTML=zaLab()
 const el=$('#za')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
