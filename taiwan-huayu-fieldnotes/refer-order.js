// Preserve the existing field cards and their review schedules.
const roCards=()=>['t82','t83','t81','t84'].map(byId)
const roKey=i=>glossWords(roCards()[i]).map(x=>x[0])
const roScenes=[
 ['調査者','相手が一人のことを話しました。「どの方ですか」と短く尋ねます。','是 の後ろに、まだ分からない人を置きます。「どの」に当たる字には口があります。'],
 ['話者','今度は答える番です。少し離れた人を指して「あの方です」と短く伝えます。','是 の位置は同じです。尋ねたときの 哪 から口を取ると、指して示す 那 になります。'],
 ['調査者','話し手と話題の人物が別人です。「おっしゃっているのは、どの方ですか」と、相手の発言を受けて尋ねます。','您 は目の前の話し手。您說的 で、ここでは「あなたが話題にした人」。是 の後ろでその人が誰かを尋ねます。'],
 ['話者','指さしながら「私が言っているのは、あの方です」と答えます。','話す番が替わったので、相手から見た 您 が自分から見た 我 に。話題の人物は同じです。']
]
const roNotes=[
 ['話者の指先は絵の人物Bを明確に示しました。動作の説明はありません。記録するのは？',
 ['人物Bが梨を渡した','人物Bを指した。動作は未確認','人物Bが梨を受け取った'],1,
 '指さしで分かったのは「あの方」が誰かまで。絵から推測した役割を、話者が述べたこととして書き込まないようにします。'],
 ['別の回では指先が録画の外でした。二人のうち誰を指したか分かりません。どうしますか？',
 ['指した相手は未確認とし、候補を挙げずに尋ねる','近い方を指したと記録する','渡した人かどうかを先に聞く'],0,
 '最初の発話には未確認と残します。聞き返して分かったことは、返事の時刻を付けて別の行に書きます。']
]
let roRun=null
function roStart(ids){
 roRun={ids:ids?shuffle([...ids]):[0,1,2,3,4,5],retry:!!ids,pos:0,missed:[],words:[],phase:'recall',msg:''}
}
function roLink(){
 const m=state.roStats
 return `<aside class="panel ask-link"><img src="img/pear-3.webp" alt=""><div><h2>どの方？　あの方です</h2><p>話し手が替わると、文のどこが替わる？　${m?'前回 '+m.first+' / 6 問　練習 '+m.count+' 回':''}</p></div><button class="btn primary" data-go="grammar/refer">語順4問と記録2問</button></aside>`
}
const roBtn=(a,s,main=false,off=false)=>`<button class="btn${main?' primary':''}" data-ro="${a}" ${off?'disabled':''}>${s}</button>`
const roReview='<button class="btn" data-deck="ro">会話4文を復習</button>'
function roStep(a){
 const r=roRun,i=r.ids[r.pos],w=r.words
 if(i==null){
  if(a==='retry'&&r.missed.length)roStart(r.missed)
  if(a==='again')roStart()
  return
 }
 if(r.phase==='answer'){
  if(a==='next'){
   r.pos++;r.phase='recall';r.words=[];r.msg=''
   if(r.pos===r.ids.length&&!r.retry){
    state.roStats={first:6-r.missed.length,count:(state.roStats?.count||0)+1};save()
   }
  }
  return
 }
 const mark=()=>{if(!r.missed.includes(i))r.missed.push(i)}
 if(a==='show'){mark();r.phase='answer';r.msg='見本を確認して再練習しましょう。';return}
 if(i>=4){
  if(!/^pick[0-2]$/.test(a))return
  const ok=+a.at(-1)===roNotes[i-4][2]
  if(!ok)mark()
  r.msg=ok?'正解です。':'観察できた範囲を確認しましょう。';r.phase='answer';return
 }
 const key=roKey(i)
 if(r.phase==='recall'){
  if(a==='build'){
   r.bank=shuffle([...new Set(i<2?[...roKey(0),...roKey(1)]:[...roKey(2),...roKey(3)])])
   r.phase='build'
  }
  return
 }
 r.msg=''
 if(a==='undo')w.pop()
 else if(a==='clear')w.length=0
 else if(a==='check'&&w.length===key.length){
  const j=w.findIndex((v,k)=>v!==key[k])
  if(j===-1){r.phase='answer';r.msg='正解です。見本に続いて言ってみましょう。';return}
  mark()
  r.msg=(j+1)+'語目から見直しましょう。'+({
   您:'相手の発言を受けます。',我:'今は自分の発言について答える番です。',說:'誰が「話す」かを先に表します。',的:'ここまでを「〜が話題にした人」にまとめます。',
   是:'ここで前後をつなぎます。',哪:'まだ人物は空欄。口で尋ねます。',那:'指で示す番です。',一:'人数を先に置きます。',位:'人を丁寧に数える語で結びます。'
  })[key[j]]
  w.splice(j)
 }else if(r.bank.includes(a)&&!w.includes(a)&&w.length<key.length)w.push(a)
}
function roStage(){
 const r=roRun,i=r.ids[r.pos],n=r.ids.length
 if(i==null)return `<h2>${r.retry?'再練習':'初回で正解'}　${n-r.missed.length} / ${n} 問</h2><p>目の前で話す人と、話題になった人。二人の区別を保ったまま、今度は絵を見て自由な説明を聞きましょう。</p><div class="row controls">${r.missed.length?roBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${roBtn('again','もう一度6問')}${roReview}<button class="btn primary" data-go="training/10">動作を尋ねる</button><button class="btn" data-go="training/9">調査特訓「誰のこと？」へ</button></div>`
 const head=`<div class="kicker">${i<4?roScenes[i][0]:'調査ノート'}　${r.pos+1} / ${n}</div>`
 const next=roBtn('next',r.pos+1===n?'結果を見る':'次へ',true)
 if(i>=4){
  const [q,options,k,why]=roNotes[i-4]
  return head+'<h1>'+q+'</h1>'+(r.phase==='answer'?`<p role="status">${r.msg}</p><h2>${options[k]}</h2>${tip(why)}${next}`:`<div class="where-options">${options.map((o,j)=>roBtn('pick'+j,o)).join('')}</div>`)
 }
 const cards=roCards(),key=roKey(i),w=r.words,full=w.length===key.length
 if(r.phase==='answer')return head+`<p role="status">${r.msg}</p>${kanCard(cards[i])}${readTools()}${tip(roScenes[i][2])}<details><summary>${i<2?'誰の発言かを加える':'短く言う'}と？</summary>${kanCard(cards[i^2])}</details><div class="row controls">${next}</div>`
 const top=head+'<h1>'+roScenes[i][1]+'</h1>'
 const show=roBtn('show','見本を見て再練習に回す')
 if(r.phase==='recall')return top+`<p>先に、何も見ずに声に出してみましょう。</p><div class="row controls">${roBtn('build','語を並べる',true)}${show}</div>`
 return top+`<div class="neg-line zai-slots" lang="zh-TW" aria-live="polite">${key.map((_,j)=>'<span>'+(w[j]||'＿')+'</span>').join('')}${i%2?'。':'？'}</div>
 <div class="neg-bank" lang="zh-TW">${r.bank.map(v=>roBtn(v,v,false,full||w.includes(v))).join('')}</div>
 <p class="neg-message" role="status">${r.msg||'語を順に選びます。使わない語もあります。'}</p>
 <div class="row controls">${roBtn('undo','一つ戻す',false,!w.length)}${roBtn('clear','消す',false,!w.length)}${roBtn('check','答え合わせ',true,!full)}</div>${show}`
}
function roPage(){
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}どの方？　あの方です</div>
 <div class="ask-grid"><aside class="panel ask-art ting-art"><img src="img/pear-3.webp" alt="${pearScenes[2].alt}"><div><strong>転写の話者欄と、絵の人物欄</strong><p>マイクの前にいるのは誰？　その人が話題にしているのは誰？　ノートの二つの欄を思い浮かべましょう。</p></div></aside>
 <section class="panel ask-work neg-work zai-work ting-work ro-work" tabindex="-1">${roStage()}</section></div>
 <details class="panel ask-info"><summary>的 でまとめ、是 でつなぐ　練習のヒントと出典</summary>
 <p>「おっしゃっているのは」の「の」まででひとまとまり。ここでは 您說的 の後ろに「人」を補って考えると、誰についての質問かが分かります。是 の後ろは、尋ねるなら 哪一位、指して答えるなら 那一位。的 は軽く、続く 是 は第4声で読みます。</p>
 <p>声に出すときは 一位 を yí wèi と続けます。<a href="#sounds/na">哪 と 那 を聞き比べる</a></p>
 <p>華語の練習用会話です。<a href="https://ir.lib.nycu.edu.tw/server/api/core/bitstreams/099dcbb5-8632-4145-8f9e-62310530fa0e/content#page=26" target="_blank" rel="noopener">交通大学資料の用例（PDF 26枚目、A11）</a>、台湾教育部『國語辭典簡編本』<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=33694" target="_blank" rel="noopener">是</a>・<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=55" target="_blank" rel="noopener">一の変調</a>を参照。</p>${roReview}</details>`
}
function roAction(d){
 if(!d.ro||!roRun)return false
 speaker.stop()
 const el=$('.ro-work'),was=roRun.phase
 roStep(d.ro)
 el.innerHTML=roStage()
 if(was==='build'&&roRun.phase==='build'){
  const next=el.querySelector('[data-ro="check"]:enabled')||el.querySelector('.neg-bank button:enabled')
  next?.focus({preventScroll:true})
 }else{el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
 return true
}
