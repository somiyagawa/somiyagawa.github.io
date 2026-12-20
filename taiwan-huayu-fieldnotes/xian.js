// Keep the same field cards in the grammar drill, search and review.
const xianScenes=[
 ['絵を一枚','机に絵が数枚あります。最初に見る絵を指し、順番を相談します。','看','張','圖','yì zhāng'],
 ['転写した一文','二行にまたがる一文を指します。二人で文字を見て確認する提案です。','看','句','','yí jù'],
 ['録音の一区間','波形の一部を示します。二人でそこから聞き始めてよいか、再生する前に尋ねます。','聽','段','錄音','yí duàn']
]
const xianCards=()=>['t61','t62','t63','t43','t44'].map(byId)
function xianKey(i){
 const [,,verb,unit,noun]=xianScenes[i]
 return ['我們','先',verb,'這一',unit,noun,'好嗎'].filter(Boolean)
}
let xianRun=null
function xianStart(retry){
 xianRun={ids:retry?shuffle(retry):[0,1,2,...shuffle([3,4])],retry:!!retry,pos:0,missed:[],chosen:[],note:'',phase:'recall'}
}
function xianLink(){
 const s=state.xianStats
 return `<aside class="panel ask-link"><img src="img/pear-1.webp" alt=""><div><h2>まず、どれから確認しましょうか</h2><p>絵・転写・録音の順番を相談する華語です。${s?'前回は5問中'+s.first+'問を一度で正解しました。':''}</p></div><button class="btn primary" data-go="grammar/xian">語順3問と返事2問</button></aside>`
}
const xianBtn=(act,label,primary=false,off=false)=>`<button class="btn${primary?' primary':''}" data-xian="${act}" ${off?'disabled':''}>${label}</button>`
function xianHint(i,a){
 const [,,verb,unit,noun]=xianScenes[i]
 if(!a.includes(verb)||a.includes(verb==='看'?'聽':'看'))return '動作を一つ選びます。絵や文字なら目で見て、録音なら耳で聞きます。'
 if(!a.includes(unit)||a.filter(w=>['張','句','段'].includes(w)).length!==1)return '何を一つと数えますか？　'+['平たい絵を一枚。','転写の一文。行数は問いません。','音が続く時間の一区切り。'][i]
 if(a.indexOf('先')!==a.indexOf(verb)-1||!a.includes('先'))return '「まず」は、最初にする動作のすぐ前に置いてみましょう。'
 if(a[0]!=='我們'||a.at(-1)!=='好嗎')return '今回は「私たち」で始めて、最後に「いいですか」と返事を待つ形です。'
 return '動作の後で「この一つ」を指します。這一 のすぐ後に数える語を置きます。'+(noun?'その後に '+noun+' を置きます。':'ここでは 句 までで一文を指せます。')
}
function xianStep(act){
 const r=xianRun,i=r.ids[r.pos]
 if(act==='again')return xianStart()
 if(i==null){if(act==='retry'&&r.missed.length)xianStart(r.missed);return}
 const miss=()=>{if(!r.missed.includes(i))r.missed.push(i)}
 if(r.phase==='answer'){
  if(act!=='next')return
  r.pos++;r.phase='recall';r.chosen=[];r.note='';r.heard=false;r.revealed=false
  if(!r.retry&&r.pos===r.ids.length){
   state.xianStats={first:r.ids.length-r.missed.length,count:(state.xianStats?.count||0)+1}
   save()
  }
  return
 }
 if(i>=3){
  if(act==='text'){r.revealed=true;r.heard=true;miss()}
  if(r.heard&&['play','hold'].includes(act)){
   const ok=(i===3)===(act==='play')
   if(!ok)miss()
   r.note=(ok?'その通りです。':'ここで返事を確認しましょう。')+(i===3?'今示した区間を一緒に聞くことへの了承です。':'今は再生せず、ここで区切ります。')
   r.phase='answer'
  }
  return
 }
 const key=xianKey(i),a=r.chosen
 if(r.phase==='recall'){
  if(act==='build'){
   r.bank=shuffle([...new Set([...key,'看','聽','張','句','段'])])
   if(r.bank.slice(0,key.length).join()===key.join())r.bank.reverse()
   r.phase='build'
  }
  return
 }
 r.note=''
 if(act==='undo')a.pop()
 else if(act==='clear')r.chosen=[]
 else if(act==='show'){miss();r.phase='answer';r.note='お手本に続いて声に出し、最後にもう一度試しましょう。'}
 else if(act==='check'&&a.length===key.length){
  if(a.join()===key.join()){r.phase='answer';r.note='この順で提案できます。最後に相手の返事を待ちます。'}
  else{miss();r.note=xianHint(i,a)}
 }else if(r.bank.includes(act)&&!a.includes(act)&&a.length<key.length)a.push(act)
}
function xianStage(){
 const r=xianRun,i=r.ids[r.pos],n=r.ids.length
 if(i==null)return `<h2>${r.retry?'再練習':'語順と聞き取り'}　${n-r.missed.length} / ${n} 問を一度で正解</h2>
 <p>絵は一枚、転写は一文、音は一区間。動作の直前に 先 を置いて、三つの提案をもう一度言ってみましょう。</p>
 <div class="row controls">${r.missed.length?xianBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${xianBtn('again','最初から')}</div>
 <div class="row controls"><button class="btn" data-deck="xian">5枚で復習</button><button class="btn" data-go="training/5">録音の確認へ</button><button class="btn" data-go="training/7">語りの前後を尋ねる</button></div>`
 const x=xianCards()[i],scene=xianScenes[i]
 const head=`<div class="n-kicker">${r.retry?'再練習　':''}${r.pos+1} / ${n}　${scene?scene[0]:'再生前の返事'}</div>`
 if(r.phase==='answer'){
  const pair=scene?'一'+scene[3]:''
  return head+`<p role="status">${r.note}</p>${viewSentence(+x.id.slice(1))}
  ${pair?`<div class="row controls zai-sound"><span>${pair}　${scene[5]}</span>${voiceBtn(pair,'btn','続けて聞く')}${voiceBtn(pair,'btn','低速',true)}</div>`:''}
  ${tip(x.hint)}${xianBtn('next',r.pos+1===n?'結果を見る':'次の場面へ',true)}`
 }
 if(!scene)return head+`<h1>録音を一緒に聞こうと提案しました</h1>
 <p>同じ提案への別々の返事です。今示した部分を再生してよいでしょうか。</p>
 <div class="row controls">${xianBtn('hear','返事を聞く',true)}${xianBtn('slow','ゆっくり')}</div>
 ${r.revealed?viewSentence(+x.id.slice(1)):'<button class="smalllink" data-xian="text">文字で確認して再練習に回す</button>'}
 <div class="row controls">${xianBtn('play','示した区間だけ聞く',false,!r.heard)}${xianBtn('hold','今は再生しない',false,!r.heard)}</div>
 <p class="fine">実際の録音は流れません。返事が曖昧なら再生を控えます。</p>`
 const top=head+`<p>${scene[1]}</p><h1>${x.ja}</h1>`
 if(r.phase==='recall')return top+`<p>「私たち」で始めて、華語で提案してみましょう。</p><p class="fine">手がかりは、${['画像番号で探す一枚','文のIDで探す一文','開始と終了の時刻で探す一区間'][i]}です。</p>${xianBtn('build','声に出してから並べる',true)}`
 const size=xianKey(i).length,full=r.chosen.length===size
 return top+`<p>動作と数える語を一つずつ選び、文を作ります。使わない語が三つあります。</p>
 <div class="neg-line zai-slots" lang="zh-TW" aria-live="polite">${Array.from({length:size},(_,j)=>`<span>${r.chosen[j]||'＿'}</span>`).join('')}</div>
 <div class="row controls neg-bank" lang="zh-TW">${r.bank.map(w=>xianBtn(w,w,false,full||r.chosen.includes(w))).join('')}</div>
 <p class="neg-message" role="status">${r.note}</p>
 <div class="row controls">${xianBtn('undo','一つ戻す',false,!r.chosen.length)}${xianBtn('clear','消す',false,!r.chosen.length)}${xianBtn('check','答え合わせ',true,!full)}</div>
 <button class="smalllink" data-xian="show">お手本を見て再練習に回す</button>`
}
function xianPage(){
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}「まず」の語順</div>
 <div class="ask-grid"><aside class="panel ask-art"><img src="img/pear-1.webp" alt="調査に使う梨の絵"><div><strong>絵・転写・録音を照合する</strong>
 <p>コーパスで引くなら、画像番号・文のID・録音の時刻のどれでしょう。その単位を思い浮かべましょう。</p></div></aside>
 <section class="panel ask-work neg-work zai-work xian-work" tabindex="-1">${xianStage()}</section></div>
 <details class="panel ask-info"><summary>語順のヒントと出典</summary>
 <p>「私たち」＋「まず」＋動作＋対象。最後の 好嗎 で相手に相談します。先看 は「まず見る」、先聽 は「まず聞く」。この練習では 一 を入れる形で照合します。会話では 這張圖 のように 一 を省くこともあります。</p>
 <p>資料のIDを思い出しましょう。画像番号なら 張、文のIDなら 句、開始・終了時刻なら 段 です。先不要 の 先 は「今は」の意味で、あとで必ずよいという約束にはなりません。</p>
 <p>転写の改行と文の境界はずれることがあります。一枚の絵には 張、一文には 句、連続する録音の一区間には 段。語の下には本調を示し、連読では 一張 は yì zhāng、 一句 と 一段 は yí jù、yí duàn です。</p>
 <p>例文は練習用の華語です。台湾教育部『國語辭典簡編本』${[['先',27274],['張',30132],['句',24001],['段',9623],['錄音',15327]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}、<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=55" target="_blank" rel="noopener">一の変調</a>、<a href="https://www.fsjh.kh.edu.tw/upload/296/101_62067/%E5%BE%9E%E4%BF%AE%E5%BE%A9%E5%BC%8F%E6%AD%A3%E7%BE%A9%E8%A7%92%E5%BA%A6%E8%88%87%E6%AD%A3%E5%90%91%E7%AE%A1%E6%95%99%E8%A7%92%E5%BA%A6%E7%9C%8B%E5%AD%B8%E7%94%9F%E5%95%8F%E9%A1%8C.pdf#page=26" target="_blank" rel="noopener">台湾の教育資料の提案例</a>を参照。</p></details>`
}
function xianAction(d,b){
 if(!d.xian||!xianRun)return false
 const r=xianRun,i=r.ids[r.pos]
 if(d.xian==='hear'||d.xian==='slow'){
  speaker.say(xianCards()[i].zh,b,d.xian==='slow')
  r.heard=true
  $$('.xian-work [data-xian="play"],.xian-work [data-xian="hold"]').forEach(el=>el.disabled=false)
  return true
 }
 speaker.stop()
 const build=r.phase==='build'
 xianStep(d.xian)
 const row=$('.xian-work')
 row.innerHTML=xianStage()
 if(build&&r.phase==='build'){
  const next=row.querySelector('[data-xian="check"]:enabled')||row.querySelector('.neg-bank button:enabled')
  next?.focus({preventScroll:true})
 }else{
  row.focus({preventScroll:true})
  if(row.getBoundingClientRect().top<0||matchMedia('(max-width:700px)').matches)row.scrollIntoView({block:'start'})
 }
 return true
}
