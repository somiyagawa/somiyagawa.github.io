// One morpheme, three readings. Keep headwords in citation tones.
const yiWords=[
 ['base','一','yī','一（いち）','数を一つだけ読み上げるときは、高さを保ちます。'],
 ['ci','一次','yī cì','1回（次で数える）','録音の再生ボタンを一度押す場面。次 cì が下がる直前に 一 が上がります。','回'],
 ['hui','一回','yī huí','1回（回で数える）','次 を 回 に替えても回数は一つ。回 huí が上がる手前で 一 が下がります。','回（回数）'],
 ['ju','一句','yī jù','一文','逐語訳の一文を指し、句 jù で指を下ろします。','文の量詞'],
 ['zhang','一張','yī zhāng','1枚','絵を一枚机に置くときに手を下げ、張 zhāng で高く平らに。','枚'],
 ['dian','一點','yīdiǎn','少し','慢一點 で少しゆっくりと頼みます。點 diǎn の前で 一 を下げます。'],
 ['qi','一起','yīqǐ','一緒に','二人で逐字稿をのぞき込む動きに合わせて 一 を下げます。']
].map(([key,zh,py,ja,hint,unit])=>({id:'yi-'+key,l:14,zh,py,ja,hint,
 ...(unit?{parts:[['一','yī','一'],[zh[1],py.split(' ')[1],unit]]}:{})}))
const yiLinks=[['yi-ci','t52'],['yi-hui'],['yi-ju','t56'],['yi-zhang','t61'],['yi-dian','p41'],['yi-qi','p71'],['w64','t59']]
const yiDeck=()=>[byId('yi-base'),...yiLinks.map(([id])=>byId(id))]
const yiLines=()=>yiLinks.filter(([,id])=>id).map(([,id])=>byId(id))
const yiTones={1:['yī','ㄧ','高く平ら'],2:['yí','ㄧˊ','上がる'],4:['yì','ㄧˋ','下がる']}
function yiReading(zh){
 const tone=+voiceSeq(zh)[0].slice(-1),[py,bo]=yiTones[tone]
 const s={...sylSeq('一')[0],tone,py,bpm:bo}
 return `<b>${py}　${bo}　[${soundInfo(s).ipa}${contoursTW[tone]}]　${kanaUnit(s)}</b>`
}
const yiBtn=(k,text,primary=false,extra='')=>`<button class="btn${primary?' primary':''}" data-yi="${k}" ${extra}>${text}</button>`
function yiSample(zh){
 return `<div class="row controls">${yiBtn('sample',icon('volume-2',16)+'一だけ',false,'data-pair="'+zh+'"')}${yiBtn('sample','低速',false,'data-pair="'+zh+'" data-slow="1"')}</div>`
}
// Normal-speed voiced frames, autocorrelation at 16 kHz, 45 ms window, 25 ms step.
function yiCurve(zh){
 const values={
  yi1:[119,118,119,119,120,122,122,123,124,124,123,127,129],
  yi2:[98,97,96,96,97,99,101,105,110,117,121,125,131,129],
  yi4:[162,138,138,137,134,129,120,108,98,91,89,86,83]
 }[voiceSeq(zh)[0]]
 const pts=values.map((f,i)=>[10+12*i,174-f].join(',')).join(' ')
 return `<svg class="yi-plot" viewBox="0 0 176 100" width="176" height="100" role="img" aria-label="一の高さ。約${values[0]}ヘルツから約${values.at(-1)}ヘルツ"><path d="M9 14H169M9 54H169M9 94H169" stroke="#c2d1c7" stroke-dasharray="3 4"/><polyline points="${pts}" stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="${174-values[0]}" r="5" fill="currentColor"/></svg>`
}
function yiIntro(){
 const stats=state.yiStats
 return `<div class="n-kicker">同じ「1回」を二通りで</div><h2>右の字を替えると、一の音はどう動く？</h2>
 <p>異形態を調べる要領で、意味を「1回」に固定します。次 と 回 を入れ替えて、すぐ左の 一 を聞き比べましょう。語の下は基本の読み、太字は実際に聞く 一 の音です。</p>
 <div class="kan-set">${yiDeck().slice(0,3).map(x=>`<article><div class="row apart"><strong>${x.ja}</strong>${starBtn(x)}</div>
 ${wordRows(x,{compact:true})}<div class="yi-sound">${yiReading(x.zh)}</div>${yiCurve(x.zh)}${yiSample(x.zh)}
 ${x.zh.length>1?`<div class="row controls">${voiceBtn(x.zh,'btn','続けて聞く')}${voiceBtn(x.zh,'btn','低速',true)}</div>`:''}
 <p>${x.hint}</p></article>`).join('')}</div>
 <p class="fine">点から右へ指でなぞります。横は時間、点線は上から160・120・80 Hz。通常速の収録音から推定した高さです。第1声もこの音声では終わりに少し上がります。</p>
 <div class="n-start">${yiBtn('start','右の字から予想する　全10問',true)}
 <p>後ろの音から予想する7問と、文字を隠して聞く3問。${stats?`前回 ${stats.last} / 10　最高 ${stats.best} / 10　練習 ${stats.count} 回`:''}</p></div>
 ${readTools()}`
}
let yiRun=null
function yiStart(retry=false){
 const items=retry?shuffle(yiRun.missed):[
  ...shuffle(yiLinks.map(([id,line])=>({id,line}))),
  ...shuffle(['yi-base',shuffle(['yi-ci','yi-ju','w64'])[0],shuffle(['yi-hui','yi-zhang','yi-dian','yi-qi'])[0]].map(id=>({id,blind:true})))
 ]
 yiRun={items,retry,pos:0,missed:[],heard:false}
}
function yiDrill(){
 const r=yiRun,q=r.items[r.pos],n=r.items.length
 if(!q)return `<h2>${r.retry?'再練習':'結果'}　${n-r.missed.length} / ${n} 問正解</h2>
 <p>録音をもう一度聞く場面を思い出して、一次 と 一回 を交互に言ってみましょう。</p>
 <div class="row controls n-next">${r.missed.length?yiBtn('retry','誤答・保留の'+r.missed.length+'問を再練習',true):''}${yiBtn('start','もう一度10問')}</div>`
 const x=byId(q.id),right=x.zh[1],tone=+voiceSeq(x.zh)[0].slice(-1)
 const head=`<div class="n-kicker">${q.blind?'一の音だけを聞く':'後ろの声調から予想'}　${r.pos+1} / ${n}</div>`
 if(r.pick!==undefined){
  const line=q.line&&byId(q.line)
  return head+`<h2 role="status">${r.pick===tone?'正解です':r.pick===0?'保留した音を確認':'もう一度聞き比べましょう'}</h2>
  <div class="kan-feedback"><div class="yi-sound">${x.zh}　${yiReading(x.zh)}</div>
  <p>${right?`${right} は第${sylSeq(right)[0].tone}声。その前の 一 は第${tone}声です。`:'単独の 一 は第1声です。'}${q.blind&&right?'同じ音で始まる例を一つ示します。':''}</p>
  ${yiCurve(x.zh)}${yiSample(x.zh)}<p class="fine">語の下は基本の読みです。文や語を続けて聞くときは、上の 一 の音に注目してください。</p>
  ${kanCard(x)}${readTools()}
  ${line?`<details><summary>調査の一言で確認　${line.ja}</summary>${kanCard(line)}</details>`:''}
  </div>${yiBtn('next',r.pos+1===n?'結果を見る':'次の問題へ',true)}`
 }
 const locked=q.blind&&!r.heard
 return head+`<h2>${q.blind?'どの高さに聞こえましたか？':'続けて読むとき、一の声調は？'}</h2>
 ${q.blind?'':`<div class="yi-cue" lang="zh-TW">一 <strong>${right}</strong></div><p>${x.ja}　・　${pyText(right)}　${bpm(right)}　（第${sylSeq(right)[0].tone}声）</p>`}
 <div class="row controls kan-audio">${yiBtn('play',icon('volume-2',16)+(q.blind?'聞く':right+' だけ聞く'),true)}${yiBtn('play','ゆっくり',false,'data-slow="1"')}</div>
 <p class="fine kan-status" role="status">${locked?'先に音を聞いてください。':q.blind?'聞こえた音を選びましょう。':'一 を声に出してから選びましょう。'}</p>
 <div class="row controls">${[1,2,4,0].map(t=>yiBtn('pick',t?yiTones[t][0]+'　'+yiTones[t][2]:'保留',false,'data-i="'+t+'"'+(locked?' disabled':''))).join('')}</div>`
}
function yiLab(){
 const active=yiRun&&yiRun.pos<yiRun.items.length
 return `<section id="yi" tabindex="-1"><div class="panel n-main">${yiRun?yiDrill():yiIntro()}
 ${yiRun?'<button class="smalllink" data-yi="home">聞き比べに戻る</button>':''}</div>
 <p class="fine">標準中国語の収録音節を使います。「一だけ」は続けて読むときと同じ音節を取り出します。</p>
 ${active?'':`<div class="row controls n-next"><button class="btn" data-deck="yi">単語・表現8枚を復習</button><button class="btn" data-deck="yi-lines">調査の6文を復習</button><button class="btn" data-go="grammar/xian">「まず」の語順を練習</button><button class="btn" data-go="training/6">使う場面を尋ねる</button></div>
 <details class="panel n-notes"><summary>変調の範囲と出典</summary><p>この練習では、すぐ右が第4声なら yí、第1・2・3声なら yì。数字を単独で読むときや、順序を示す 第一 の 一 は yī です。動詞の繰り返しに挟まれた 一 は今回の対象外です。</p>
 <p>台湾教育部『國語辭典簡編本』<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=55" target="_blank" rel="noopener">一の変調</a>と、${[['次',37852],['回',20515],['句',24001],['張',30132],['一點',40027],['一起',40120],['一樣',40223]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}を参照。会話は練習用の作例です。</p></details>`}</section>`
}
function yiAction(d,b){
 if(!d.yi)return false
 const r=yiRun,q=r?.items[r.pos]
 if(d.yi==='sample'||d.yi==='play'){
  const sample=d.yi==='sample',x=sample?d.pair:byId(q.id).zh,focus=sample||q.blind
  speaker.say(focus?x:x[1],b,d.slow==='1',true,false,focus?'一':false)
  if(!sample&&q.blind){
   r.heard=true
   $$('#yi [data-yi="pick"]').forEach(btn=>btn.disabled=false)
   $('#yi .kan-status').textContent='聞こえた音を選びましょう。'
  }
  return true
 }
 if(d.yi==='pick'){
  const pick=+d.i
  if(!q||r.pick!==undefined||(q.blind&&!r.heard)||![0,1,2,4].includes(pick))return true
  r.pick=pick
  if(voiceSeq(byId(q.id).zh)[0]!=='yi'+pick)r.missed.push(q)
  if(!r.retry&&r.pos+1===r.items.length){
   const last=r.items.length-r.missed.length
   state.yiStats={last,best:Math.max(last,state.yiStats?.best||0),count:(state.yiStats?.count||0)+1}
   save()
  }
 }else if(d.yi==='next'&&q&&r.pick!==undefined){r.pos++;r.heard=false;delete r.pick}
 else if(d.yi==='start'||d.yi==='retry')yiStart(d.yi==='retry')
 else if(d.yi==='home')yiRun=null
 speaker.stop()
 $('#yi').outerHTML=yiLab()
 const el=$('#yi')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
 return true
}
