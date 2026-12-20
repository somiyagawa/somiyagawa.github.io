// The third member is jīn, with an audible nasal coda. Keep it distinct from jī.
const zhiWords=[
 ['zhi','之前','zhīqián','それより前','ㄓ だけで一音節。舌先を上の歯ぐきの少し後ろに寄せ、そこから日本語の「イ」へ動かさずに声を続けます。','之','〜の',65,'語られた出来事より前','絵の説明を聞き、今の場面より前のことを尋ねます。物語の年表に印をつけましょう。'],
 ['ji','錄音機','lùyīnjī','録音機','舌先は下の前歯の近く。舌の前の広い部分を上げ、はっきり「イ」で終えます。','機','機器',70,'機材の置き場所','錄音機 の最後の 機 を聞き取ったら、探すのは手に持てる道具。場所を尋ねる 在 の後ろも聞いてみましょう。'],
 ['jin','今天','jīntiān','今日','機 と同じ出だし。最後は舌先を上の歯ぐきにつけ、鼻へ息を通して n で閉じます。','今','今',69,'聞き取りをしている日','今日はここまでという合図。調査日誌に日付を書き、追加の質問は控えます。'],
 ['gang','剛才','gāngcái','つい先ほど','発話の直前を指します。録音の再生位置を少し戻すイメージです。',null,null,68,'直前の発話','聞きたいのは今の会話で話題になった人物。録音の時刻を手がかりにし、名前の候補を挙げずに確認します。']
].map(([id,zh,py,ja,hint,ch,gloss,line,choice,why])=>({id:'zhi-'+id,l:15,zh,py,ja,hint,ch,gloss,line,choice,why}))
const zhiSounds=zhiWords.slice(0,3)
const zhiDeck=()=>[...zhiWords,...zhiWords.map(x=>investigation[x.line])]
const zhiBtn=(action,label,main=false,more='')=>`<button class="btn${main?' primary':''}" data-zhi="${action}" ${more}>${label}</button>`
const zhiReview='<button class="btn" data-deck="zhi">4語と4文を復習</button>'
function zhiSample(x){
 const z=x.ch
 return `<article><strong>${z==='機'?'語末':'語頭'}の一音節</strong>
 ${wordRows({zh:z,py:pyText(z),ja:x.gloss},{compact:true})}
 <div class="row controls">${voiceBtn(z,'btn','一音節') }${voiceBtn(z,'btn','低速',true)}</div>
 <p>${x.hint}</p><div class="row controls">${voiceBtn(x.zh,'btn',x.zh+' を聞く')}${voiceBtn(x.zh,'btn','低速',true)}</div></article>`
}
let zhiRun=null
function zhiIntro(){
 const m=state.zhiStats
 return `<div class="n-kicker">第1声をそろえて聞く</div><h2>「イ」は聞こえる？　最後に n はある？</h2>
 <p>写本の翻字を原字と突き合わせる要領で、拼音の i を注音で確かめます。之 は ㄓ 一つ。機 には ㄧ があり、今 にはさらに ㄣ が付きます。高さは三つとも高く平らに保ちましょう。</p>
 <div class="n-start">${zhiBtn('start','耳で選ぶ　全8問',true)}${zhiReview}</div>
 <p>一音節を聞く4問と、現地の一言を聞く4問。${m?`前回 ${m.last} / 8　最高 ${m.best} / 8　練習 ${m.count} 回`:''}</p>
 <div class="kan-set">${zhiSounds.map(zhiSample).join('')}</div>
 <p>カナの「後」は舌先を置く位置、「舌」はその構えで声を続ける印です。まず 之 と 機 を交互に、次に 機 と 今 を交互に言ってみましょう。</p>
 ${readTools()}`
}
function zhiStart(retry=false){
 const items=retry?shuffle(zhiRun.missed):[
  ...shuffle([...zhiSounds,shuffle([...zhiSounds])[0]].map(x=>({x,line:false}))),
  ...shuffle(zhiWords.map(x=>({x,line:true})))
 ]
 zhiRun={items,retry,pos:0,heard:false,missed:[]}
}
function zhiQuiz(){
 const r=zhiRun,n=r.items.length,q=r.items[r.pos]
 if(!q)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問正解</h2>
 <p>物語の年表を指して 之前、録音の直前を指して 剛才。時間の基準を指で示しながら思い出しましょう。</p>
 <div class="row controls">${r.missed.length?zhiBtn('retry','誤答・保留の'+r.missed.length+'問を再練習',true):''}
 ${zhiReview}${zhiBtn('start','もう一度8問')}<button class="btn" data-go="grammar/where">在哪裡 の語順へ</button><button class="btn" data-go="training/7">語りの前後へ</button></div>`
 const {x,line}=q,choices=line?zhiWords:zhiSounds
 const head=`<div class="n-kicker">${line?'調査の一言':'一音節'}　${r.pos+1} / ${n}</div>`
 if(r.pick!==undefined){
  const other=choices[r.pick],ok=other===x
  const contrast=other&&!ok?`<p>選んだ答えも聞いて比べましょう。</p><div class="row controls">
   ${[x,other].map(v=>voiceBtn(line?v.zh:v.ch,'btn',(v===x?'正解　':'選択　')+(line?v.zh:v.ch))).join('')}</div>`:''
  return head+`<h2 role="status">${ok?'正解です':other?'違いを聞いてみましょう':'保留した音を確認'}</h2>
   <div class="kan-feedback">${line?`<strong>${x.choice}</strong><p>${x.why}</p>`:zhiSample(x)}
   ${contrast}${kanCard(line?investigation[x.line]:x)}${readTools()}</div>
   ${zhiBtn('next',r.pos+1===n?'結果を見る':'次の問題へ',true)}`
 }
 return head+`<h2>${line?'何についての一言ですか？':'どの音が聞こえましたか？'}</h2>
 <div class="row controls kan-audio">${zhiBtn('play',icon('volume-2',17)+'聞く',true)}${zhiBtn('slow','ゆっくり')}</div>
 <p role="status" class="kan-status">${r.heard?'答えを選びましょう。':'まず音を聞いてください。'}</p>
 <div class="zhi-options">${choices.map((v,i)=>zhiBtn('pick',line?v.choice:`${v.ch}　${pyText(v.ch)}　${bpm(v.ch)}`,false,`data-i="${i}" ${r.heard?'':'disabled'}`)).join('')}
 ${zhiBtn('pick','保留して答えを見る',false,'data-i="-1"')}</div>`
}
function zhiLab(){
 return `<section id="zhi" tabindex="-1"><div class="panel n-main">${zhiRun?zhiQuiz():zhiIntro()}
 ${zhiRun?'<button class="smalllink" data-zhi="home">3音の聞き比べに戻る</button>':''}</div>
 <p class="fine">聞き分けには標準中国語の収録音を使います。台湾では舌先を後ろに引く度合いに個人差があります。</p>
 ${zhiRun&&zhiRun.items[zhiRun.pos]?'':`<details class="panel n-notes"><summary>音の表記と参考資料</summary>
 <p>IPA は練習用の広い表記です。之 の [ɻ̩] は舌の構えを保って響かせる部分を示します。機 の [i] と区別します。之前 と 今天 は後続の音も違うので、単語全体を最小対として扱いません。</p>
 <p><a href="https://homepage.ntu.edu.tw/~karchung/ChineseIPAJimmyrev.pdf" target="_blank" rel="noopener">台湾大学掲載の注音・拼音・IPA対照表</a>と台湾教育部の辞典を参照。${[['之前',113003],['錄音機',66074],['今天',23128],['剛才',16515],['哪裡',45213]].map(([z,id],i)=>`<a href="https://dict.${i<2?'revised':'concised'}.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}。会話は華語の練習用作例です。</p></details>`}</section>`
}
function zhiAction(d,b){
 if(!d.zhi)return false
 const r=zhiRun,q=r?.items[r.pos]
 if(d.zhi==='play'||d.zhi==='slow'){
  if(!q||r.pick!==undefined)return true
  speaker.say(q.line?investigation[q.x.line].zh:q.x.ch,b,d.zhi==='slow',true)
  r.heard=true
  $$('#zhi .zhi-options button').forEach(btn=>btn.disabled=false)
  $('#zhi .kan-status').textContent='答えを選びましょう。'
  return true
 }
 if(d.zhi==='pick'){
  const i=+d.i
  if(!q||r.pick!==undefined||!Number.isInteger(i)||i< -1||i>=(q.line?4:3)||(!r.heard&&i!==-1))return true
  r.pick=i
  if(zhiWords[i]!==q.x)r.missed.push(q)
  if(!r.retry&&r.pos+1===r.items.length){
   const last=r.items.length-r.missed.length
   state.zhiStats={last,best:Math.max(last,state.zhiStats?.best||0),count:(state.zhiStats?.count||0)+1}
   save()
  }
 }else if(d.zhi==='next'&&q&&r.pick!==undefined){r.pos++;r.heard=false;delete r.pick}
 else if(d.zhi==='start')zhiStart()
 else if(d.zhi==='retry'&&r?.missed.length)zhiStart(true)
 else if(d.zhi==='home')zhiRun=null
 speaker.stop()
 $('#zhi').outerHTML=zhiLab()
 const el=$('#zhi')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
