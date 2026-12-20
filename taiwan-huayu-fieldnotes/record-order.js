// One predicate contrast, using the same cards as search and spaced review.
const recTasks=[
 ['t86','許可を得て収録を始めました。今、私たちが録音中だと伝えます。','在 のすぐ後ろに動作を置くと、いま進行中です。',1],
 ['t71','場所を相談中です。「私たちはどこで録音しましょうか」と尋ねます。','在 の後ろに「どこ」を入れると、録音する場所が問いの中心になります。',0],
 ['t87','二人で録り直す提案です。「私たち」で始め、最後に「どうですか」と誘います。','一緒にする提案を 好嗎 で結びます。錄 の前に 再、後ろに回数を置きます。',3],
 ['t88','機器を操作するのは私です。雑音が入ったので、私がもう一度録音してよいか尋ねます。','次のテイクを新しく作ります。再 と 一次 の間に、音を記録する動詞を入れます。',4],
 ['t54','一度聞いた区間を二人で確認しました。私が同じ音声をもう一度流してよいか尋ねます。','同じテイクの同じ区間に戻ります。録音の話をしているので、ここでは 放 が「再生する」です。',3]
]
const recDecisions=[
 ['「この部分をもう一度聞くのはいいけれど、録り直しは今日はやめたい」との返事です。どうしますか？',
 ['録音を止めたまま、合意した部分だけ再生する','再生しながら返事を録音する','該当部分だけ録り直す'],0,'再生への同意があっても、録音は別の操作です。録り直しを重ねて頼まず、同意の範囲にとどめます。'],
 ['録り直しが終わりました。再生してよいか尋ねると、返事がありません。どうしますか？',
 ['音量を下げて再生する','収録できたので再生する','再生せずに待ち、意向が分からなければ見送る'],2,'録音への同意から、再生への同意を推測しません。沈黙を承諾や拒否と決めつけず、確認できないままなら操作を控えます。']
]
const recCards=()=>recTasks.map(t=>byId(t[0]))
const recKey=i=>glossWords(byId(recTasks[i][0])).map(t=>t[0])
const recBtn=(a,s,main=false,off=false)=>`<button class="btn${main?' primary':''}" data-recorderword="${a}" ${off?'disabled':''}>${s}</button>`
const recReview='<button class="btn" data-deck="rec">録音と再生の5文を復習</button>'
let recRun=null
function recStart(ids){
 recRun={ids:ids?shuffle([...ids]):[0,1,2,...shuffle([3,4]),...shuffle([5,6])],retry:!!ids,pos:0,missed:[],words:[],phase:'recall',msg:''}
}
function recLink(){
 const m=state.recOrderStats
 return `<aside class="panel ask-link"><img src="img/scene-5.webp" alt=""><div><h2>録り直す？　もう一度流す？</h2><p>再 と 一次 の間に入る動詞を選びます。${m?'前回 '+m.first+' / 7 問　練習 '+m.count+' 回':''}</p></div><button class="btn primary" data-go="grammar/record">語順5問と判断2問</button></aside>`
}
function recStep(a){
 const r=recRun,i=r.ids[r.pos],w=r.words
 if(i==null){
  if(a==='retry'&&r.missed.length)recStart(r.missed)
  if(a==='again')recStart()
  return
 }
 const mark=()=>{if(!r.missed.includes(i))r.missed.push(i)}
 if(r.phase==='answer'){
  if(a!=='next'&&a!=='miss')return
  if(a==='miss')mark()
  r.pos++;r.phase='recall';r.words=[];r.msg=''
  if(r.pos===r.ids.length&&!r.retry){
   state.recOrderStats={first:7-r.missed.length,count:(state.recOrderStats?.count||0)+1};save()
  }
  return
 }
 if(i>=5){
  if(!/^pick[0-2]$/.test(a))return
  const ok=+a.at(-1)===recDecisions[i-5][2]
  if(!ok)mark()
  r.phase='answer';r.msg=ok?'正解です。':'どの操作に同意があったか確認しましょう。';return
 }
 if(a==='show'){mark();r.phase='answer';r.msg='見本を聞いてから、もう一度練習しましょう。';return}
 if(r.phase==='recall'){
  if(a==='build'){
   r.bank=shuffle(i<2?['我們','在','再','哪裡','錄音','錄']:['我','我們','再','在','放','錄','一','次',i===2?'好':'可以','嗎'])
   r.phase='build'
  }
  return
 }
 const key=recKey(i)
 r.msg=''
 if(a==='undo')w.pop()
 else if(a==='clear')w.length=0
 else if(a==='check'&&w.length===key.length){
  const j=w.findIndex((v,k)=>v!==key[k])
  if(j===-1){r.phase='answer';r.msg='語順が合いました。見本と聞き比べましょう。';return}
  mark()
  r.msg=(j+1)+'語目から組み直しましょう。'+({
   我們:'二人を含めて言います。',我:'操作する自分だけを指します。',在:i?'場所を導く語です。':'今している動作を示します。',再:'繰り返すことを動詞の前で示します。',哪裡:'場所を尋ねる語をここに。',錄音:'「録音する」を二文字で。',錄:'新しい音声を記録する方です。',放:'すでにある音を流す方です。',一:'まず回数を数字で。',次:'回数を数える語です。',好:'一緒にどうかと提案します。',可以:'操作してよいかを確かめます。',嗎:'文末で問いにします。'
  })[key[j]]
  w.splice(j)
 }else if(r.bank.includes(a)&&!w.includes(a)&&w.length<key.length)w.push(a)
}
function recStage(){
 const r=recRun,i=r.ids[r.pos],n=r.ids.length
 if(i==null)return `<h2>${r.retry?'再練習':'最初にできた問題'}　${n-r.missed.length} / ${n} 問</h2><p>録音の波形を一つ増やすなら 錄、同じ波形に再生位置を戻すなら 放。操作の前に返事を待ちましょう。</p><div class="row controls">${r.missed.length?recBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${recBtn('again','もう一度7問')}${recReview}<button class="btn" data-go="sounds/zai">在 と 再 を聞く</button><button class="btn primary" data-go="training/11">再生の返事を聞く</button><button class="btn" data-go="training/10">動作を尋ねる</button></div>`
 const head=`<div class="kicker">${i<5?'語順と想起':'操作の前に'}　${r.pos+1} / ${n}</div>`
 const next=recBtn('next',r.pos+1===n?'結果を見る':'次へ',true)
 if(i>=5){
  const [q,options,k,why]=recDecisions[i-5]
  return head+'<h1>'+q+'</h1>'+(r.phase==='answer'?`<p role="status">${r.msg}</p><h2>${options[k]}</h2>${tip(why)}${next}`:`<div class="where-options">${options.map((o,j)=>recBtn('pick'+j,o)).join('')}</div>`)
 }
 const [id,cue,why,other]=recTasks[i],x=byId(id),w=r.words
 if(r.phase==='answer')return head+`<p role="status">${r.msg}</p>${kanCard(x)}${readTools()}${tip(why)}
 <details><summary>${['場所を尋ねると？','今していることを伝えると？','自分が録る許可を求めると？','動詞だけ替えて再生するなら？','動詞だけ替えて録り直すなら？'][i]}</summary>${kanCard(recCards()[other])}</details>
 <div class="row controls">${!r.missed.includes(i)?recBtn('miss','口では言えなかったので再練習へ'):''}${next}</div>`
 const top=head+'<h1>'+cue+'</h1>',show=recBtn('show','見本を見て再練習に回す')
 if(r.phase==='recall')return top+`<p>まず語を見ずに、一息で言ってみましょう。</p><div class="row controls">${recBtn('build','語を並べる',true)}${show}</div>`
 const key=recKey(i),full=w.length===key.length
 const line=key.map((_,k)=>'<span>'+(w[k]||'＿')+'</span>')
 return top+`<div class="neg-line zai-slots" lang="zh-TW" aria-live="polite">${i<2?line.join('')+x.zh.at(-1):'<div>'+line.slice(0,5).join('')+'，</div><div>'+line.slice(5).join('')+'？</div>'}</div>
 <div class="neg-bank" lang="zh-TW">${r.bank.map(v=>recBtn(v,v,false,full||w.includes(v))).join('')}</div>
 <p class="neg-message" role="status">${r.msg||'使わない語もあります。見本の語順を作りましょう。'}</p>
 <div class="row controls">${recBtn('undo','一つ戻す',false,!w.length)}${recBtn('clear','消す',false,!w.length)}${recBtn('check','答え合わせ',true,!full)}</div>${show}`
}
function recPage(){
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}録音と再生</div>
 <div class="ask-grid"><aside class="panel ask-art ting-art"><img src="img/scene-5.webp" alt="ヘッドホンで音を聞く人"><div><strong>ELAN の波形を思い出す</strong><p>新しいテイクを録る？　同じ区間に戻って聞く？　操作の前に相手の返事を待ちます。</p></div></aside>
 <section class="panel ask-work neg-work zai-work ting-work ro-work rec-order" tabindex="-1">${recStage()}</section></div>
 <details class="panel ask-info"><summary>在 と 再 の置き場所・出典</summary>
 <p>在 のすぐ後ろに動作が来れば、ここでは進行中。在哪裡 をひとまとめにして動作の前に置くと、場所を尋ねられます。もう一度なら 再 ＋ 動詞 ＋ 一次。再録音も再生も同じ語順です。</p>
 <p>好嗎 は提案への賛否、可以嗎 はここでは操作の許可を尋ねます。どちらを使うかは場面によります。続けて読むと 哪裡 は ná lǐ、一次 は yí cì、可以 は ké yǐ です。</p>
 <p>台湾教育部『國語辭典簡編本』${[['在',37068],['再',37053],['錄音',15327],['放',6021],['可以',18015]].map(([z,id])=>`<a target="_blank" rel="noopener" href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}">${z}</a>`).join('・')}、台湾の教材の用例 <a href="https://www.cp.ptc.edu.tw/storage/134748/134748_114_C-01_6A.pdf#page=45" target="_blank" rel="noopener">再錄一次</a>・<a href="https://www.sped.ptc.edu.tw/storage/board_646dd3bb503e6.pdf#page=116" target="_blank" rel="noopener">再放一次</a> を参照。会話と判断問題は調査練習用の作例です。</p>${recReview}</details>`
}
function recAction(d){
 if(!d.recorderword||!recRun)return false
 speaker.stop()
 const el=$('.rec-order'),was=recRun.phase
 recStep(d.recorderword)
 el.innerHTML=recStage()
 if(was==='build'&&recRun.phase==='build'){
  const next=el.querySelector('[data-recorderword="check"]:enabled')||el.querySelector('.neg-bank button:enabled')
  next?.focus({preventScroll:true})
 }else{el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
 return true
}
