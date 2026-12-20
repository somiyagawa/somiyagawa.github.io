// Reuse the same utterances for field search, the puzzle and spaced review.
const zaiTasks=[
 ['t47','話者本人','さっきの説明を自分で言い直したいと申し出ます。','我想|再|說|一次',1],
 ['t52','調査者の希望','自分がもう一度聞きたいと伝えます。まだ録音には触れません。','我想|再|聽|一次',0],
 ['t53','調査者から話者へ','話し手に、同じことをもう一度言ってもらえるか尋ねます。','您|可以|再|說|一次|嗎',3],
 ['t54','調査者が機器を操作','録音の区間を示しました。自分が再生することを先に言い、最後に許可を尋ねます。','我|再|放|一次|可以嗎',2],
 ['p42','調査者が速さを指定','一音ずつゆっくり話してもらった後、普段の話し方でもう一度お願いします。','請|用|平常的速度|再|說|一次',2]
]
const zaiCards=()=>zaiTasks.map(([id])=>byId(id))
let zaiRun=null
function zaiStart(missed){
 const ids=missed?shuffle(missed):[0,1,...shuffle([2,3]),4]
 zaiRun={ids,pos:0,retry:!!missed,missed:[],phase:'say',chosen:[],note:'',compare:false}
}
function zaiLink(){
 const m=state.zaiStats
 return `<aside class="panel ask-link"><img src="img/scene-5.webp" alt=""><div><h2>「もう一度」言う、聞く、再生する</h2><p>話者と調査者の役を交代しながら、華語で一言。${m?'前回は5問中'+m.first+'問を一度で正解しました。':''}</p></div><button class="btn primary" data-go="grammar/zai">語順を作る　5問</button></aside>`
}
function zaiBtn(act,label,primary=false,off=false){
 return `<button class="btn${primary?' primary':''}" data-zai="${act}" ${off?'disabled':''}>${label}</button>`
}
function zaiStep(act){
 const r=zaiRun,i=r.ids[r.pos]
 if(act==='again')return zaiStart()
 if(i==null){
  if(act==='retry'&&r.missed.length)zaiStart(r.missed)
  return
 }
 const key=zaiTasks[i][3].split('|'),verb=key[key.indexOf('再')+1]
 if(r.phase==='say'&&act==='build'){
  r.bank=shuffle([...new Set([...key,'聽','說','放'])])
  if(r.bank.slice(0,key.length).join('|')===key.join('|'))r.bank.reverse()
  r.phase='build'
 }else if(r.phase==='build'){
  const a=r.chosen
  if(act==='undo'){a.pop();r.note=''}
  else if(act==='clear'){r.chosen=[];r.note=''}
  else if(r.bank.includes(act)&&!a.includes(act)&&a.length<key.length){a.push(act);r.note=''}
  else if(act==='show'||(act==='check'&&a.length===key.length)){
   const ok=act==='check'&&a.join('|')===key.join('|')
   if(!ok&&!r.missed.includes(i))r.missed.push(i)
   if(ok||act==='show'){
    r.phase='answer'
    r.note=ok?'この場面に合う語順です。':'お手本の後に続けて言ってみましょう。'
   }else{
    const verbs=a.filter(w=>['聽','說','放'].includes(w))
    r.note=verbs.length!==1?'動作は一つだけ。話す人、聞く人、機器を操作する人のどの立場でしょう。':
     !a.includes(verb)?'動作を選び直します。口なら 說、耳なら 聽、録音を流すなら 放 です。':
     a.indexOf('再')!==a.indexOf(verb)-1||a.indexOf('一次')!==a.indexOf(verb)+1?'今回は動詞のすぐ前に 再、すぐ後ろに 一次 を置く形で作りましょう。':
     '動詞の周りは合っています。'+['自分の希望を最初に置きます。','自分の希望を最初に置きます。','相手を表す語から始め、疑問の 嗎 を最後に。','再生する人を先に置き、許可を求める部分を最後に。','依頼の 請 に続けて、用 と速さを置きます。'][i]
   }
  }
 }else if(r.phase==='answer'){
  if(act==='compare')r.compare=!r.compare
  if(act==='next'){
   r.pos++;r.chosen=[];r.note='';r.compare=false;r.phase='say'
   if(r.pos===r.ids.length&&!r.retry){
    state.zaiStats={first:r.ids.length-r.missed.length,count:(state.zaiStats?.count||0)+1}
    save()
   }
  }
 }
}
function zaiStage(){
 const r=zaiRun,i=r.ids[r.pos],n=r.ids.length
 if(i==null)return `<h2>${r.retry?'再練習':'語順の結果'}　${n-r.missed.length} / ${n} 問を一度で正解</h2>
 <p>同じ録音をもう一度聞けば、同じ発話の聞き直しです。話し直してもらったら、別の発話として記録します。</p>
 <div class="row controls">${r.missed.length?zaiBtn('retry','迷った'+r.missed.length+'問を再練習',true):''}${zaiBtn('again','もう一度5問')}<button class="btn" data-deck="zai">5文を復習</button></div>
 <button class="btn primary" data-go="training/5">調査特訓「録音の確認」へ</button>`
 const [id,role,cue,pattern,pair]=zaiTasks[i],x=byId(id)
 const top=`<div class="n-kicker">${r.retry?'再練習':'もう一度'}　${r.pos+1} / ${n}　${role}</div><p>${cue}</p><h1>${x.ja}</h1>`
 if(r.phase==='say')return top+`<p>まず文字を見ずに、華語で声に出してみましょう。</p>${zaiBtn('build','語句を並べて確かめる',true)}`
 if(r.phase==='build'){
  const size=pattern.split('|').length,full=r.chosen.length===size
  return top+`<p>順に押して文を作ります。使わない動詞が二つあります。</p>
  <div class="neg-line zai-slots" lang="zh-TW" aria-live="polite">${Array.from({length:size},(_,j)=>`<span>${r.chosen[j]||'＿'}</span>`).join('')}</div>
  <div class="row controls neg-bank" lang="zh-TW">${r.bank.map(w=>zaiBtn(w,w,false,full||r.chosen.includes(w))).join('')}</div>
  <p role="status" class="neg-message">${r.note}</p>
  <div class="row controls">${zaiBtn('undo','一つ戻す',false,!r.chosen.length)}${zaiBtn('clear','消す',false,!r.chosen.length)}${zaiBtn('check','答え合わせ',true,!full)}</div>
  <button class="smalllink" data-zai="show">お手本を見て再練習に回す</button>`
 }
 const [target,title,scene]=zaiTasks[r.compare?pair:i],y=byId(target)
 return `<div class="n-kicker">${r.pos+1} / ${n}　${title}</div><p role="status">${r.compare?scene:r.note}</p>
 <div class="row apart"><h2>${y.ja}</h2>${starBtn(y)}</div>
 <div class="trzh" lang="zh-TW">${y.zh}</div>${wordRows(y,{compact:true})}${pronounceForm(y.zh)}${listens(y.zh)}${readTools()}
 <div class="row controls zai-sound"><span>一次　yí cì</span>${voiceBtn('一次','btn','続けて聞く')}${voiceBtn('一次','btn','低速',true)}</div>
 ${tip(y.hint)}<div class="row controls">${zaiBtn('compare',r.compare?'元の文に戻る':['聞く場合と比べる','言う場合と比べる','再生の許可と比べる','言い直しの依頼と比べる','短い依頼と比べる'][i])}${zaiBtn('next',r.pos+1===n?'結果を見る':'次の場面へ',true)}</div>`
}
function zaiPage(){
 return `<div class="crumb"><a href="#grammar">文法ノート</a>${icon('chevron-right',16)}もう一度の語順</div>
 <div class="ask-grid"><aside class="panel ask-art"><img src="img/scene-5.webp" alt="ヘッドホンで音声を聞く人"><div><strong>録音と再発話</strong>
 <p>写本を校合するように、共通する部分をそろえます。口、耳、再生ボタンのどれを使うかで、真ん中の動詞を選びましょう。</p></div></aside>
 <section class="panel ask-work neg-work zai-work" tabindex="-1">${zaiStage()}</section></div>
 <details class="panel ask-info"><summary>語順のヒントと出典</summary>
 <p>この練習の型は「再 ＋ 動詞 ＋ 一次」。動作の繰り返しを 再 で先に知らせ、何回かを動詞の後で数えます。ここではこの型との一致を判定します。</p>
 <p>一 を一字で聞くと yī。第4声の 次 が続くと yí cì（ㄧˊ ㄘˋ）です。語ごとの表には本調を示し、続けた音は「続けて読む例」に示します。</p>
 <p>例文は調査用の華語作例です。台湾教育部『國語辭典簡編本』の<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=37053" target="_blank" rel="noopener">再</a>・<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=37852" target="_blank" rel="noopener">次</a>・<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=55" target="_blank" rel="noopener">一の変調</a>、台湾の学校教材の<a href="https://www.sres.tyc.edu.tw/englearn/sentence.php" target="_blank" rel="noopener">聞き返しの例</a>、<a href="https://www.sped.ptc.edu.tw/storage/board_646dd3bb503e6.pdf#page=116" target="_blank" rel="noopener">音楽を再度流す例</a>を参照。</p></details>`
}
function zaiAction(d){
 if(!d.zai||!zaiRun)return false
 speaker.stop()
 const build=zaiRun.phase==='build'
 zaiStep(d.zai)
 const row=$('.zai-work')
 row.innerHTML=zaiStage()
 if(build&&zaiRun.phase==='build'){
  const target=row.querySelector('[data-zai="check"]:enabled')||row.querySelector('.neg-bank button:enabled')
  target?.focus({preventScroll:true})
 }else{
  row.focus({preventScroll:true})
  if(row.getBoundingClientRect().top<0||matchMedia('(max-width:700px)').matches)row.scrollIntoView({block:'start'})
 }
 return true
}
