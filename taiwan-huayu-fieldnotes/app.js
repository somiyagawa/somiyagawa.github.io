'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), main=$('#main'), modal=$('#modal')
const key='tw-huayu-v1'
const state={done:[],stars:[],steps:{},last:0,seen:[],schedule:{},sound:'auto',script:'pinyin',layout:'grid',fieldWords:true}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('このブラウザでは学習記録を保存できません。')}}
const icon=(name,size=20)=>`<svg class="ic i-${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[name]||''}</svg>`
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const num=x=>String(x).padStart(2,'0')
function shuffle(items) {
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const extra=[
 ['請問，洗手間在哪裡？','Qǐngwèn, xǐshǒujiān zài nǎlǐ?','お手洗いはどこですか。','「手を洗う部屋」と覚え、場所を尋ねる 在哪裡 を足します。'],
 ['請問，怎麼去花蓮車站？','Qǐngwèn, zěnme qù Huālián chēzhàn?','花蓮駅へはどう行けばいいですか。','行き方は 怎麼去。その後ろに地図で見つけた目的地を添えます。'],
 ['可以幫我叫計程車嗎？','Kěyǐ bāng wǒ jiào jìchéngchē ma?','タクシーを呼んでいただけますか。','走った行程で料金を計る車。台湾では 計程車 と言います。'],
 ['請在這裡停。','Qǐng zài zhèlǐ tíng.','ここで止めてください。','降りたい場所を指して 這裡。録音でも車でも停止は 停。'],
 ['多少錢？','Duōshǎo qián?','いくらですか。','多い・少ないの対で量を尋ねます。お金を表す 錢 を最後に。'],
 ['請問，這裡有網路嗎？','Qǐngwèn, zhèlǐ yǒu wǎnglù ma?','ここでインターネットは使えますか。','網状の路を思い浮かべて 網路。場所の 這裡 を先に。'],
 ['不好意思，我沒聽懂。','Bù hǎoyìsi, wǒ méi tīngdǒng.','すみません、意味がわかりませんでした。','聞こえたけれど理解できないときは 聽懂 の前に 沒。'],
 ['可以幫我寫下來嗎？','Kěyǐ bāng wǒ xiě xiàlái ma?','書き留めていただけますか。','ノートにペンを下ろして、書き留める動作と 寫下來 を結びつけます。'],
 ['我可以做筆記嗎？','Wǒ kěyǐ zuò bǐjì ma?','メモを取ってもいいですか。','筆で記す 筆記。動作は 做筆記 のひとまとまりで。'],
 ['我可以拍照嗎？','Wǒ kěyǐ pāizhào ma?','写真を撮ってもいいですか。','録音の許可に使った型で 錄音 を 拍照 に替えます。撮影と公開はそれぞれ確認。'],
 ['要不要休息一下？','Yào bù yào xiūxí yīxià?','少し休憩しましょうか。','要不要 は「する？ しない？」。休む 休息 の後ろに「ちょっと」の 一下。'],
 ['這一段要刪掉嗎？','Zhè yī duàn yào shāndiào ma?','この部分は削除しましょうか。','波形を一部分指して 這一段。「削る」の 刪 に、取り除く 掉 を添えます。'],
 ['下次怎麼聯絡您？','Xià cì zěnme liánluò nín?','次回はどうやって連絡したらいいですか。','聯絡は日本語の「連絡」。調査を終えてから尋ねる一言。'],
 ['老師，辛苦了！','Lǎoshī, xīnkǔ le!','先生、お疲れさまでした。','呼び方は相手の希望に合わせます。相手の労をねぎらう 辛苦了 を一息で。'],
 ['好，謝謝您！','Hǎo, xièxie nín!','わかりました、ありがとうございます。','道を教わったら、まず 好 と返事をしてから、謝謝您 と感謝を伝えます。'],
 ['好，在圖書館門口見。','Hǎo, zài túshūguǎn ménkǒu jiàn.','はい、図書館の入り口でお会いしましょう。','場所をそのまま復唱します。最後の 見 は「会う」。'],
 ['我可以錄影嗎？','Wǒ kěyǐ lùyǐng ma?','動画を撮ってもよろしいですか。','音だけなら 錄音。映像の 影 は第三声で低く、舌の奥を上げて終えます。']
]
const asItem=([zh,py,ja,hint],id,l)=>({zh,py,ja,hint,id,l})
const phrases=lessons.flatMap((l,i)=>l.phrases.map((p,j)=>({...p,l:i,id:`p${i}${j}`})))
const words=basics.map((w,i)=>asItem(w,'b'+i,9)).concat(lessons.flatMap((l,i)=>l.words.map((w,j)=>asItem(w,`w${i}${j}`,i))))
words.push(...nLex.map((x,i)=>asItem(x,'np'+i,i===2?2:11)))
words.push(...kanWords,...buWords,...yiWords,...zhiWords,...qingWords,...naWords)
const field=extra.map((a,i)=>asItem(a,'f'+i,a[0]===nSentence[1]?2:8))
const pool=[...phrases,...field,...words,...investigation], byId=id=>pool.find(x=>x.id===id)
const due=x=>!!state.schedule[x.id]&&state.schedule[x.id].next<=Date.now()
const star=x=>state.stars.includes(x.id)
const screens=[['home','house','ホーム'],['sounds','audio-lines','発音ラボ'],['grammar','book-open','文法'],['words','notebook-tabs','単語帳'],['review','layers','復習'],['training','messages-square','調査特訓']]
const greet='宮川老師，您好！'
const teasers=['您好，我是宮川。','我們在哪裡見面？','我可以錄音嗎？','那這個呢？','可以說慢一點嗎？','對，後來呢？','如果換個順序呢？','謝謝您今天的幫忙。']
const topics=['自己紹介','待ち合わせ','録音の同意','語彙調査','発音の確認','例文と文脈','語順と意味','調査の後','日常・移動','基本の10語','調査特訓','鼻音の聞き分け','見え方の聞き分け','不の聞き分け','一の変調','之・機・今','清と請','哪と那']
const bpm=zh=>sylSeq(zh).map(s=>s.bpm||s.ch).join(' ')
const pyText=zh=>sylSeq(zh).map(s=>s.py||s.ch).join(' ').replaceAll(' ，',',').replaceAll(' 。','.').replaceAll(' ？','?')
const roman=(zh,py,cls='')=>`<span class="roman ${cls}">${state.script!=='bpm'?py||pyText(zh):''}${state.script!=='pinyin'?`<span class="bpm" lang="zh-TW">${bpm(zh)}</span>`:''}</span>`
const charsOf=zh=>[...zh].map(c=>'<span>'+c+'</span>').join('')
const voiceBtn=(zh,cls='',label='',slow=false)=>`<button type="button" class="vbtn ${cls}" data-say="${zh}" data-slow="${slow?1:0}" aria-label="${slow?'ゆっくり再生':'発音を聞く'}　${zh}" title="${slow?'ゆっくり再生':'発音を聞く'}">${icon(slow?'turtle':'volume-2',20)}${label}</button>`
const starBtn=x=>`<button class="plain star ${star(x)?'saved':''}" data-star="${x.id}" aria-label="${star(x)?'保存を解除':'保存する'}" title="${star(x)?'保存を解除':'保存する'}" aria-pressed="${star(x)}">${icon('bookmark',21)}</button>`
const listens=zh=>`<div class="row controls">${voiceBtn(zh,'btn primary','発音を聞く')}${voiceBtn(zh,'btn','ゆっくり',true)}</div>`
const recorderBox=()=>`<div class="recbox"><button class="btn" data-a="record">${icon('mic')}自分の声を録音</button><div class="recorded"></div></div>`
const banner=(title,sub,ico)=>`<div class="pagehead"><h1>${icon(ico,30)}${title}</h1><p>${sub}</p></div>`
const tip=(text,label='覚えるヒント')=>`<div class="tip"><b>${icon('lightbulb',19)}${label}</b><p>${text}</p></div>`
const soundLabel=()=>`<button class="soundlabel" data-a="settings">${icon('settings-2',16)}<span data-voice>${esc(speaker.label())}</span></button>`
const tabs=(arr,current,act)=>`<div class="tabs">${arr.map(([id,name])=>`<button class="${current==id?'selected':''}" data-${act}="${id}" aria-pressed="${current==id}">${name}</button>`).join('')}</div>`
let toastTimer
function toast(msg){
 let n=$('#message');n.textContent=msg;n.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove('show'),3200)
}
let route, lessonId=0, step=0, partState, review=null, currentSection='tones', toneQuiz=null
const filter={words:{q:'',l:'all'},field:{q:'',l:'all'}}
function frame(){
 const page=route==='lesson'?'home':route
 $('#header').innerHTML=`<div class="wrap bar"><a class="brand" href="#home"><img src="mark.svg" alt="">台湾華語ノート</a><nav aria-label="メインナビゲーション">${screens.map(([id,ic,title])=>`<a href="#${id}" class="${page===id?'here':''}" ${page===id?'aria-current="page"':''}>${icon(ic)}${title}${id==='review'&&pool.some(due)?`<em>${pool.filter(due).length}</em>`:''}</a>`).join('')}</nav>
 <div class="extras"><a href="#field" class="fieldbtn ${page==='field'?'here':''}">${icon('compass',20)}現地フレーズ</a><button data-a="settings" class="plain" aria-label="設定" title="設定">${icon('settings',22)}</button></div></div>`
 $('#footer').innerHTML=`<div class="row">${icon('book-open',17)}台湾華語ノート</div><div class="row"><button data-a="guide">使い方</button><button data-a="sources">教材と出典</button><button data-a="settings">音声・表示設定</button></div>`
}
function render(){
 speaker.stop();clearRecording()
 if(modal.open)modal.close()
 const path=location.hash.slice(1).split('/')
 route=['home','lesson','field','words','sounds','grammar','review','training'].includes(path[0])?path[0]:'home'
 if(route==='training')aFieldRoute(path)
 if(route==='grammar'&&path[1]==='record')recStart();else recRun=null
 if(route==='grammar'&&path[1]==='refer')roStart();else roRun=null
 if(route==='grammar'&&path[1]==='ting')tingStart();else tingRun=null
 if(route==='grammar'&&path[1]==='where')whereStart();else whereRun=null
 if(route==='grammar'&&path[1]==='xian')xianStart();else xianRun=null
 if(route==='grammar'&&path[1]==='zai')zaiStart();else zaiRun=null
 if(route==='grammar'&&path[1]==='negative')negativeStart();else negativeRun=null
 if(route==='grammar'&&path[1]==='ask')startAsk();else askRun=null
 if(route==='lesson'){
   lessonId=Math.max(0,Math.min(7,parseInt(path[1])||0))
   step=path[2]!=null?Math.max(0,Math.min(7,parseInt(path[2])||0)):(state.steps[lessonId]||0)
   if(step===7&&!state.done.includes(lessonId))step=6
   partState=null;state.last=lessonId;state.steps[lessonId]=step===7?0:step
   save()
 }
 if(route!=='review'){review=null;drill=null}
 if(route!=='sounds'||path[1]!=='nasals')nasalRun=null
 if(route!=='sounds'||path[1]!=='kan')kanRun=null
 if(route!=='sounds'||path[1]!=='yi')yiRun=null
 if(route!=='sounds'||path[1]!=='xian-xiang')xxRun=null
 if(route!=='sounds'||path[1]!=='zai')zaRun=null
 if(route!=='sounds'||path[1]!=='na')naRun=null
 if(route!=='sounds'||path[1]!=='qing')qingRun=null
 if(route!=='sounds'||path[1]!=='zhi')zhiRun=null
 if(route!=='sounds'||path[1]!=='bu')buRun=null
 if(route==='sounds')currentSection=['tones','pairs','changes','kana','nasals','kan','bu','yi','zhi','qing','na','zai','xian-xiang'].includes(path[1])?path[1]:'tones'
 frame()
 main.innerHTML=({home,lesson:lessonPage,field:catalog,words:catalog,sounds:soundsPage,grammar:grammarPage,review:reviewPage,training:trainingPage})[route]()
 document.title=(({lesson:lessons[lessonId].title,field:'現地フレーズ'})[route]||screens.find(a=>a[0]===route)?.[2])+'｜台湾華語ノート'
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
function go(s,replace=false){
 if(location.hash==='#'+s||replace){if(replace)history.replaceState(null,'','#'+s);render()}
 else location.hash=s
}
function home(){
 const count=state.done.length
 const next=state.done.includes(state.last)?lessons.findIndex((_,i)=>!state.done.includes(i)):state.last
 const list=state.layout==='list'
 return `<section class="cover">
 <div class="intro"><div class="eyebrow"><i></i>フィールドワークのための台湾華語入門</div>
 <h1 lang="zh-TW">${greet}</h1>
 <div class="readline">${roman(greet,'Gōngchuān lǎoshī, nín hǎo!')+voiceBtn(greet,'round')}<button class="open-greet" data-welcome="yes" title="単語ごとに読む" aria-label="あいさつを単語ごとに読む">${icon('book-open',18)}</button></div>
 <button class="btn primary start" data-go="${next<0?'review':'lesson/'+next}">${icon('play',18)}${next<0?'復習をはじめる':count||Object.values(state.steps).some(Boolean)?'学習を続ける':'学習をはじめる'}</button></div>
 </section>
 <section class="course">
 <div class="sectionhead"><h2>${icon('book-open',26)}シーン別レッスン</h2>
 <div class="row stats"><span><b>${count}</b> / 8 課 完了</span><div class="progress"><i style="width:${count*12.5}%"></i></div>
 <div class="views"><button class="${list?'':'on'}" aria-label="グリッド表示" aria-pressed="${!list}" data-view="grid">${icon('layout-grid',19)}</button><button class="${list?'on':''}" aria-label="リスト表示" aria-pressed="${list}" data-view="list">${icon('list',20)}</button></div></div></div>
 <div class="scenes ${list?'listview':''}">${lessons.map((l,i)=>`<article class="scene">
 <a href="#lesson/${i}" class="openlesson" aria-label="第${i+1}課 ${l.title}"><div class="art"><img src="img/scene-${i+1}.webp" alt=""><span class="number">LESSON ${num(i+1)}</span></div>
 <div class="sceneinfo"><h3>${l.title}</h3><div class="example" lang="zh-TW">${teasers[i]}</div>${list?`<p>${l.goal}</p>`:''}</div></a>
 ${state.done.includes(i)?`<span class="done">${icon('circle-check',18)}完了</span>`:state.steps[i]?'<span class="done">学習中</span>':''}
 ${voiceBtn(teasers[i],'round quick')}</article>`).join('')}</div></section>
 <a href="#training" class="trainpromo panel">${picture(0)}<div><span class="kicker">太魯閣語のフィールドワーク</span><h2>調査特訓編</h2><p>梨を摘むのは誰？　何を使って？　同じ絵で質問を変え、返答に合わせた一言を練習します。</p></div><span class="btn primary">特訓を開く</span></a>
 <aside class="homebottom"><div><h3>宮川先生の鼻音トレーニング</h3><p>宮川は奥から前、新・星は前から奥。最後は録音と動画の許可を聞き分けます。</p></div><button class="btn primary" data-go="sounds/nasals">${icon('headphones',18)}鼻音の練習　6問</button></aside><aside class="homebottom"><div><h3>まずは声調から</h3><p>「梨子」と「例子」。梨の物語を思い浮かべながら、二つの声調を聞き比べましょう。</p></div><button class="btn" data-go="sounds">${icon('audio-lines')}発音ラボを開く</button></aside>`
}
function showDialog(title,content,wide=false){
 speaker.stop();clearRecording()
 modal.className=wide?'wide':''
 modal.innerHTML=`<div class="dialoghead"><h2 id="dialogTitle">${title}</h2><button class="plain" data-a="close" aria-label="閉じる">${icon('x',24)}</button></div><div class="dialogbody">${content}</div>`
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function settings(){
 const opt=(v,l)=>`<option value="${v}" ${state.script===v?'selected':''}>${l}</option>`
 showDialog('音声・表示設定',`<label>発音表記<select id="notation">${opt('pinyin','漢語拼音（ピンイン）')}${opt('bpm','注音符号（ㄅㄆㄇㄈ）')}${opt('both','拼音と注音を併記')}</select></label><p>例文は繁体字です。声調は原則として変調前の形を示します。「続けて読む例」は変調の一例です。語句の切り方によって変わることがあります。</p>
 <div class="cfgrow"><label><input type="checkbox" id="consonantPref" ${state.onlyC?'checked':''}> 単語の下に子音だけの行も表示</label><p>宮川なら k…ŋ · tʂʰ…n。綴りと音を見比べられます。</p><button class="btn" data-readhelp="legend">カナ・IPAの読み方</button></div>
 <label>読み上げ音声<select id="soundmode"><option value="auto">台湾華語の音声を優先</option><option value="clips" ${state.sound==='clips'?'selected':''}>音節ごとの練習音声</option></select></label>
 <p>現在の再生方法　<strong data-voice>${esc(speaker.label())}</strong></p>
 <p>端末の zh-TW 音声が使えない場合は、教材に収録した標準中国語の音節をつなぎます。声調や音を一つずつ確かめる練習用です。台湾での自然な話し方やリズムとは異なります。</p>
 ${listens(greet)}<hr><p>学習記録と設定はこのブラウザに保存します。録音は自分の発音練習専用です。サイトには送信せず、画面の切り替えや録り直しで破棄します。</p><button class="btn" data-a="guide">使い方を見る</button>`)
}
function guide(){
 showDialog('台湾華語ノートの使い方',`<h3>宮川老師，您好！</h3><p>「宮川先生、こんにちは」。教師への呼びかけは 老師 lǎoshī。宮川を華語で読むと Gōngchuān です。現地ではご自身が使いたい名前の読み方も添えてください。</p>
 <div class="smallmiddle">${wordRows({zh:greet},{compact:true})}</div><h3>耳、口、記憶の順で練習</h3><ol><li>1課に5文あります。通常速度で聞き、語句を押して短くまねします。「相手」の文は聞き取る側として練習します。</li><li>覚えるヒントの動作をしながら例文を言い、自分の声を録音して聞き比べます。</li><li>語順パズルと場面クイズを解き、復習で日本語から華語を思い出します。覚えにくい文はしおりで保存できます。「相手の返事を聞き取る」では文字を見る前に、耳だけで次の行動を考えます。</li></ol>
 <h3>単語の下の4段を読む</h3><p>一番上の漢字の単語と、その下の拼音、IPA、カタカナ、日本語グロスが一組です。グロスは語の働きを示します。自然な日本語訳は文全体で確認してください。</p><button class="btn" data-readhelp="legend">発音カナの読み方</button>
 <h3>調査の現場では</h3><p>「現地フレーズ」から探して大きく表示できます。録音・資料の扱いに関する例は、研究計画と相手の希望に合う場合だけ使ってください。調査対象の言語や呼び方も、相手に確認してから進めましょう。</p>`)
}
function sources(){
 showDialog('教材と出典',`<p>台湾の華語で、太魯閣語（Truku）の調査に協力をお願いする場面を想定したオリジナルの会話例です。話者の返答も練習用の例です。</p><p>台湾での読み方を優先し、軽声などに口語の一例を用いています。注音と拼音は学習用の表記で、音声合成には人名や多音字の読み違いが生じることがあります。</p>
 <h3>語彙・音声学の参考資料</h3><ul>${[...phon.sources,['台湾教育部『國語注音符號手冊』','https://language.moe.gov.tw/001/Upload/files/SITE_CONTENT/M0001/deploy/html_ch/index.html'],['台湾教育部「誰」','https://dict.concised.moe.edu.tw/dictView.jsp?ID=34016'],['台湾教育部「研究」','https://dict.concised.moe.edu.tw/dictView.jsp?ID=41673'],['太魯閣語辭典 Pusu Patas Kari Truku','https://ppkt.truku.tw/about']].map(([n,u])=>`<li><a target="_blank" rel="noopener noreferrer" href="${u}">${n}</a></li>`).join('')}</ul>
 <h3>調査特訓編</h3><p>梨の挿絵は描写課題用のオリジナルで、既存の映像からの転載ではありません。返答音声は台湾華語での練習用です。太魯閣語の用例や調査協力者の発話とは区別してください。</p><button class="btn" data-research="yes">研究者メモと参考文献</button><h3>素材</h3><p>収録音声の低速版は声の高さを保ちながら、各音節を約0.76倍速に加工しました。練習用の音節は <a href="https://github.com/byhow/yanyu" target="_blank" rel="noopener">Yanyu 0.1.4</a> を編集して収録しました（<a href="yanyu-license.txt" target="_blank">MIT</a>）。アイコンは <a href="lucide-license.txt" target="_blank">Lucide</a>。表紙・挿絵は台湾東部をイメージした創作で、特定の調査協力者を描いたものではありません。</p>`)
}

const puzzlePick=[1,0,3,0,0,4,2,2]
const jump=n=>`lesson/${lessonId}/${n}`
const grammarBody=(i,link=false)=>`<div class="gsummary"><h3 lang="zh-TW">${lessons[i].grammar.title}</h3><p>${lessons[i].grammar.body}</p>${link?`<button class="btn" data-go="lesson/${i}/5">${icon('shuffle',17)}語順を練習</button>`:''}</div>`
function lessonPage(){
 const l=lessons[lessonId], id=lessonId
 let p=phrases[id*5+step]
 const at=['フレーズ 1','フレーズ 2','フレーズ 3','フレーズ 4','フレーズ 5','語順パズル','場面クイズ','レッスン完了']
 let body
 if(step<5){
   if(!state.seen.includes(p.id)){state.seen.push(p.id);save()}
   body=`<div class="row apart"><div class="row"><strong class="smalltitle">${p.speaker?'相手のことば':'自分のことば'}</strong><span class="subtle">${step+1} / 5</span></div>${starBtn(p)}</div>
   <div class="readout"><div lang="zh-TW" class="han">${charsOf(p.zh)}</div><p>${p.ja}</p>${pronounceForm(p.zh)}</div>
   <div class="row soundtools">${listens(p.zh)}${recorderBox()}</div>
   <div class="smallmiddle">${soundLabel()}</div>
   <div class="breakdown interblock"><div class="row apart"><h3>単語を押して聞く</h3>${readTools()}</div>${wordRows(p)}
   <details><summary>まとまりで聞く</summary><div class="chips">${p.parts.map(([zh,py,ja])=>`<button class="chunk" data-say="${zh}"><b lang="zh-TW">${zh} ${icon('volume-2',15)}</b><span>${ja}</span></button>`).join('')}</div></details></div>
   ${tip(p.hint)}
   <div class="lower"><button class="btn prev" ${!step?'disabled':''} data-step="${step-1}">前の文</button>
   <button class="btn primary" data-step="${step+1}">${step===4?'語順パズルへ':'次の文へ'}</button></div>`
 }else if(step===5)body=puzzle()
 else if(step===6)body=quiz()
 else body=`<div class="finished">${icon('circle-check',50)}<h2>第${id+1}課をクリア！</h2><p>今度は日本語だけを見て、声に出してみましょう。</p>
 <div class="row controls"><button class="btn" data-deck="lesson-${id}">${icon('layers')}この課を復習</button>
 <button class="btn primary" data-go="${id===7?'home':'lesson/'+(id+1)}">${id===7?'ホームに戻る':'第'+(id+2)+'課へ進む'}</button></div></div>`
 return `<div class="crumb"><a href="#home">ホーム</a> ${icon('chevron-right',16)} 第${id+1}課 ${icon('chevron-right',16)} ${at[step]}</div>
 <div class="study"><aside class="side panel"><img src="img/scene-${id+1}.webp" alt=""><div class="sideinner"><div class="kicker">LESSON ${num(id+1)}</div><h2>${l.title}</h2><p>${l.goal}</p>
 <div class="steps">${[...l.phrases.map(x=>x.zh),'語順パズル','場面クイズ'].map((s,i)=>`<button class="${step===i?'current':''}" data-step="${i}" aria-label="${i<5?i+1+' '+s:s}"><span>${i<5?i+1:icon(i===5?'shuffle':'list-checks',16)}</span><b lang="${i<5?'zh-TW':'ja'}">${s}</b></button>`).join('')}</div></div></aside>
 <section class="work panel" id="work">${body}</section></div>`
}
function puzzle(){
 const l=lessons[lessonId],p=l.phrases[puzzlePick[lessonId]]
 const ids=p.parts.map((_,i)=>i)
 if(!partState){
   let order=shuffle(ids)
   if(order.every((x,i)=>x===i))order=order.slice(1).concat(order[0])
   partState={order,chosen:[],ok:false,feedback:''}
 }
 const {order,chosen,ok,feedback}=partState
 return `<div class="kicker">GRAMMAR</div><h2>語順パズル</h2><p>語句を押して、意味に合う文を作りましょう。選んだ語句をもう一度押すと戻せます。</p>
 <div class="puzzleq">${p.ja}</div>
 <div class="slots">${chosen.map(i=>`<button class="choice placed" data-tile="${i}" ${ok?'disabled':''} lang="zh-TW">${p.parts[i][0]}</button>`).join('')||'<span>ここに文ができます</span>'}</div>
 <div class="bank">${order.map(i=>`<button class="choice" lang="zh-TW" data-tile="${i}" ${chosen.includes(i)||ok?'disabled':''}>${p.parts[i][0]}</button>`).join('')}</div>
 <div class="lower"><button class="btn" data-a="resetpuzzle">${icon('undo-2',17)}やり直す</button>
 ${ok?'<button class="btn primary" data-step="6">場面クイズへ</button>':`<button class="btn primary" data-a="checkpuzzle" ${chosen.length!==order.length?'disabled':''}>答え合わせ</button>`}</div>
 <div aria-live="polite">${feedback?`<div class="feedback ${ok?'good':'bad'}">${feedback}${ok?`<div class="row">${voiceBtn(p.zh,'round')}${p.zh}</div>${wordRows(p,{compact:true})}`:''}</div>`:''}</div>
 <details class="paneldetail" ${ok?'open':''}><summary>文法のヒント</summary>${grammarBody(lessonId)}</details>`
}
function tile(i){
 if(partState.ok)return
 const c=partState.chosen
 if(c.includes(i))c.splice(c.indexOf(i),1);else c.push(i)
 partState.feedback='';$('#work').innerHTML=puzzle()
}
function checkPuzzle(){
 const p=lessons[lessonId].phrases[puzzlePick[lessonId]], s=partState
 const i=s.chosen.findIndex((v,i)=>v!==i)
 s.ok=i<0;s.feedback=s.ok?'正解です。続けて一息で言ってみましょう。':`お手本の${i+1}番目は「${p.parts[i][2]}」にあたる語句です。そこから組み直しましょう。`
 if(!s.ok)s.chosen.splice(i)
 $('#work').innerHTML=puzzle()
}
function quiz(chosen=-1){
 const q=lessons[lessonId].quiz, ok=q.answer===chosen
 return `<div class="kicker">FIELD QUIZ</div><h2>場面クイズ</h2><h3 class="puzzleq">${q.ask}</h3>
 <div class="answers">${q.options.map((s,i)=>`<div><button class="answer ${i===chosen?(ok?'correct':'wrong'):''}" data-answer="${i}" ${ok?'disabled':''}><b>${'ABC'[i]}</b><span lang="zh-TW">${s}</span></button>${voiceBtn(s,'round')}</div>`).join('')}</div>
 <div aria-live="polite">${chosen>=0?`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'正解です！':'もう一度選んでみましょう。'}</b><p>${q.why}</p></div>${wordRows({zh:q.options[chosen]},{compact:true})}`:''}</div>
 <div class="lower"><button class="btn" data-step="5">語順パズルへ</button>${ok?'<button class="btn primary" data-a="finish">この課を完了</button>':''}</div>`
}
const substitutions=[
 [['我在筑波大學做研究。','筑波大学で研究をしています。'],['我在臺灣做研究。','台湾で研究をしています。']],
 [['明天下午兩點，您方便嗎？','明日の午後2時はご都合いかがですか。'],['明天下午三點，您方便嗎？','明日の午後3時はご都合いかがですか。']],
 [['我可以錄音嗎？','録音してもいいですか。'],['我可以做筆記嗎？','メモしてもいいですか。'],['我可以拍照嗎？','写真を撮ってもいいですか。'],['我可以錄影嗎？','動画を撮ってもいいですか。']],
 [['這個用太魯閣語怎麼說？','これは太魯閣語でどう言いますか。'],['這個用華語怎麼說？','これは華語でどう言いますか。']],
 [['可以再說一遍嗎？','もう一度言っていただけますか。'],['可以再聽一遍嗎？','もう一度聞いてもいいですか。']],
 [['跟朋友聊天的時候，您會怎麼說？','友人と話すときはどう言いますか。'],['跟家人聊天的時候，您會怎麼說？','家族と話すときはどう言いますか。']],
 [['我聽得懂。','聞いて理解できます。'],['我聽不懂。','聞いてもわかりません。']],
 [['我把錄音檔交給您。','録音ファイルをお渡しします。'],['我把逐字稿交給您。','書き起こしをお渡しします。']]
]
const slots=[['筑波大學','臺灣'],['兩點','三點'],['錄音','做筆記','拍照','錄影'],['太魯閣語','華語'],['說','聽'],['朋友','家人'],['得','不'],['錄音檔','逐字稿']]
function gExample(i,j=0){
 const [zh,ja]=substitutions[i][j]
 return `<div class="chips">${slots[i].map((s,n)=>`<button class="swap ${j===n?'on':''}" data-switch="${i}-${n}" lang="zh-TW">${s}</button>`).join('')}</div>
 <div class="gex"><div lang="zh-TW">${zh.replace(slots[i][j],`<mark>${slots[i][j]}</mark>`)} ${voiceBtn(zh,'round')} ${voiceBtn(zh,'round','',true)}</div>${wordRows({zh,ja},{compact:true})}${pronounceForm(zh)}<p>${ja}</p></div>`
}
function grammarPage(){
 if(recRun)return recPage()
 if(roRun)return roPage()
 if(tingRun)return tingPage()
 if(whereRun)return wherePage()
 if(xianRun)return xianPage()
 if(zaiRun)return zaiPage()
 if(negativeRun)return negativePage()
 if(askRun)return askPage()
 return banner('文法ノート','ボタンで語句を入れ替えると、文と訳が変わります。声に出して違いを確かめましょう。','book-open')+recLink()+roLink()+tingLink()+whereLink()+xianLink()+zaiLink()+negativeLink()+askLink()+`<div class="twocol">${lessons.map((l,i)=>`<section class="panel gcard"><div class="kicker">第${i+1}課　${topics[i]}</div>${grammarBody(i)}<div id="g${i}">${gExample(i)}</div><button class="btn" data-go="lesson/${i}/5">${icon('shuffle',17)}語順パズル</button></section>`).join('')}</div>`
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s，。？！.,?!·]/g,'').replaceAll('录','錄').replaceAll('台','臺')
// Index citation and connected tones using the same sequence as the audio.
function bpmVariants(zh){
 const audio=voiceSeq(zh)
 // A learner may enter citation tones for some words and sandhi for others.
 let variants=['']
 sylSeq(zh).forEach((s,i)=>{
  const t=Number(audio[i].slice(-1))||0
  const base=s.bpm||s.ch
  const forms=[base]
  if(!s.pause&&t!==s.tone){
   const body=base.replace(/[ˊˇˋ˙]/g,'')
   forms.push(t?body+['','','ˊ','ˇ','ˋ'][t]:'˙'+body)
  }
  variants=variants.flatMap(v=>forms.map(f=>v+(i?' ':'')+f))
 })
 return variants
}
function filtered(){
 const isWords=route==='words', {q,l}=filter[route],needle=norm(q)
 const zhuyin=/[ㄅ-ㄩ]/.test(q)
 return (isWords?words:[...phrases,...field,...investigation]).filter(x=>
  (l==='all'||(l==='saved'?star(x):x.l===+l))&&(!needle||norm([x.zh,x.py,x.ja,topics[x.l],zhuyin?bpmVariants(x.zh).join(' '):''].join(' ')).includes(needle)))
}
function catalog(){
 const w=route==='words',f=filter[route]
 return banner(w?'単語帳':'現地フレーズ',w?'声に出してから、記憶のヒントを手がかりに意味を思い出してみましょう。':'探した文を押すと、相手に見せやすい大きな文字で表示します。',w?'notebook-tabs':'compass')+`<div class="filters">
 <label class="search">${icon('search')}<input aria-label="教材を検索" type="search" value="${esc(f.q)}" placeholder="日本語・繁体字・拼音・注音で検索"></label>
 <select aria-label="場面を選択" id="category">${[['all','すべての場面'],['saved','保存したもの'],...(w?[[9,'基本の10語'],[11,topics[11]],[12,topics[12]],[13,topics[13]],[14,topics[14]],[15,topics[15]],[16,topics[16]],[17,topics[17]]]:[]),...topics.slice(0,w?8:9).map((s,i)=>[i,i===8?s:`第${i+1}課　${s}`]),...(w?[]:[[10,topics[10]]])].map(([v,s])=>`<option value="${v}" ${f.l==v?'selected':''}>${s}</option>`).join('')}</select>
 <button class="btn primary" id="practice" data-deck="filtered">${icon('layers',18)}カードで練習</button></div><div id="results">${results()}</div>`
}
function results(){
 const w=route==='words', items=filtered()
 return `<div class="row apart resultCount"><b>${items.length} ${w?'語':'件'}</b>${w?'':`<button class="btn switch-field" aria-pressed="${!!state.fieldWords}" data-wordview="toggle">${icon('book-open',17)}${state.fieldWords?'文だけに戻す':'単語ごとに表示'}</button>`}${(w||state.fieldWords)?readTools():''}${soundLabel()}</div><div class="entries ${w?'vocab':''}">
 ${items.map(x=>`<div class="entry panel">
 <div class="row apart"><span class="kicker">${x.l>=8?topics[x.l]:'第'+(x.l+1)+'課　'+topics[x.l]}${x.speaker?' ・ 相手':''}</span><div class="row actions">${voiceBtn(x.zh,'round')}${starBtn(x)}</div></div>
 ${w?wordRows(x,{compact:true}):`<button class="entrytext" data-item="${x.id}"><span class="entryja">${x.ja}</span><span class="entryzh" lang="zh-TW">${x.zh}</span>${state.fieldWords?'':roman(x.zh,x.py)}</button>`}${!w&&state.fieldWords?wordRows(x,{compact:true}):''}
 ${w?`<details><summary>覚えるヒント</summary><p>${x.hint}</p><button class="btn" data-item="${x.id}">詳しく見る</button></details>`:''}</div>`).join('')}</div>
 ${!items.length?`<div class="empty"><h3>${filter[route].l==='saved'&&!filter[route].q?'しおりマークを押すと、ここに保存されます。':'一致する項目がありません。'}</h3><button data-a="clear" class="btn">すべて表示</button></div>`:''}`
}
function openItem(id){
 const x=byId(id)
 showDialog(topics[x.l]+(x.speaker?' ・ 相手':''),`<div class="readout"><div class="han" lang="zh-TW">${charsOf(x.zh)}</div><p>${x.ja}</p></div><div class="row controls">${listens(x.zh)}${starBtn(x)}</div>
 <div class="smallmiddle">${soundLabel()}</div>${readTools()}${wordRows(x)}${pronounceForm(x.zh)}${tip(x.hint)}<div class="lower">${x.l<8?`<button class="btn" data-go="lesson/${x.l}/${x.id.startsWith('p')?x.id[2]:0}">レッスンを開く</button>`:''}<button class="btn primary" data-a="close">閉じる</button></div>`,true)
}


const tones=[
 ['媽','mā','母','第一声','高く平らに','高いところで真横に手を滑らせます。宮川 Gōngchuān も、二つの音節を同じ高さで。','M14 16 L125 16','#137965'],
 ['麻','má','麻','第二声','下から持ち上げる','梨を枝から持ち上げながら、梨 lí。始めから高くせず、少し低いところから上へ。','M14 49 Q60 58 125 12','#276fb2'],
 ['馬','mǎ','馬','第三声','低く沈める','馬に乗る前に膝を曲げるように。台湾では低いまま終わることも多く、強調するときには上がり返すことがあります。','M14 48 Q49 70 125 63','#925899'],
 ['罵','mà','しかる','第四声','高い所から下げる','用例をノートに書き落とすように、例 lì。高い位置から短く鋭く下ろします。','M14 11 Q80 36 125 65','#c0522b']
]
function soundsPage(){
 return banner('発音ラボ','耳で聞き、手で高さをなぞってから、自分の声で試しましょう。','audio-lines')+tabs([['tones','四声'],['pairs','子音・母音'],['changes','声調の変化'],['kana','発音カナ'],['nasals','鼻音'],['kan','見え方'],['bu','不の音'],['yi','一の音'],['zhi','之・機・今'],['qing','清と請'],['na','哪と那'],['zai','在と再'],['xian-xiang','先と想']],currentSection,'soundtab')+
 `<div class="row apart soundsintro">${['nasals','kan','bu','yi','zhi','qing','na','zai','xian-xiang'].includes(currentSection)?'<span class="n-kicker">聞き分け用の収録音声</span>':soundLabel()}<button data-a="sources" class="smalllink">資料を見る</button></div>`+
 (currentSection==='xian-xiang'?xxLab():currentSection==='zai'?zaLab():currentSection==='na'?naLab():currentSection==='qing'?qingLab():currentSection==='zhi'?zhiLab():currentSection==='yi'?yiLab():currentSection==='bu'?buLab():currentSection==='kan'?kanLab():currentSection==='nasals'?nasalLab():currentSection==='kana'?'<article class="panel sounds-guide">'+soundGuide()+'</article>':currentSection==='tones'?`<div class="tonegrid">${tones.map(([zh,py,ja,n,title,tip,d,color],i)=>`<section class="panel tone" style="--tone:${color}"><b>${n}</b><div class="toneread">${wordRows({zh,py,ja},{compact:true})}</div>
 <svg viewBox="0 0 140 80" fill="none" class="curve" role="img" aria-label="${title}"><path d="M10 14H130 M10 39H130 M10 64H130" stroke="currentColor" stroke-dasharray="2 4" opacity=".3"/><path d="${d}" stroke-width="4" stroke="currentColor" stroke-linecap="round"/><circle cx="14" cy="${d.split(' ')[1]}" r="5" fill="currentColor"/></svg>
 <h3>${title}</h3><p>${tip}</p>
 <div class="row">${voiceBtn(zh,'btn','発音')}<button class="btn" data-tone="${i}">${icon('music-2',16)}音の高さ</button></div></section>`).join('')}</div>
 <section class="panel compare"><div><h2>梨の物語で「梨」と「例」を区別する</h2><p>梨を摘む動きで上げ、例をノートに書く動きで下げます。音の並びはどちらも li・zi です。</p><div class="row">${['梨子','例子'].map(zh=>wordRows({zh},{compact:true})).join('')}</div></div><div>${recorderBox()}</div></section>
 <section class="panel earquiz" id="ear">${ear()}</section>
 <p class="fine">声調の図と「音の高さ」は、音の動きを単純化した練習用のモデルです。実際の発話では隣の音や強調で変わります。軽声は「声調の変化」で扱います。</p>`:
 currentSection==='pairs'?`<div class="twocol">${phon.sounds.map(s=>`<section class="gcard panel"><div class="row apart"><h2>${s.name}</h2><span class="ipa">${s.ipa}</span></div><div class="pair">${s.example.map(([zh,py,z,ja])=>`<button data-say="${zh}" class="chunk" aria-label="発音を聞く　${zh}">${wordRows({zh,py,ja},{compact:true,passive:true})}<span class="phonbo">${state.script==='pinyin'?z:''} ${icon('volume-2',16)}</span></button>`).join('')}</div><p>${s.tip}</p>${tip(s.memo,'音声学メモ')}${recorderBox()}</section>`).join('')}</div>`:
 `<div class="twocol">${phon.rules.map(r=>`<section class="gcard panel"><h2>${r.name}</h2><div class="row ruleex"><span lang="zh-TW">${r.example}</span>${voiceBtn(r.example,'round')}</div>${wordRows({zh:r.example,py:r.py,ja:r.body.split('」')[0].slice(1)},{compact:true})}<div class="ruleline">基本形　<span>${r.py}</span></div><div class="ruleline">発話例　<strong>${r.real}</strong></div><p>${r.body}</p></section>`).join('')}</div>`)
}
function ear(){
 if(!toneQuiz)return `<h2>四声の聞き分け</h2><p>ma の発音を聞き、どの声調かを当てる全4問です。</p><button class="btn primary" data-a="earstart">${icon('headphones')}練習を始める</button>`
 const {qs,n,score,picked}=toneQuiz
 if(n===4)return `<h2>4問中 ${score}問 正解</h2><button class="btn primary" data-a="earstart">もう一度練習</button>`
 const t=tones[qs[n]],done=picked!==null
 return `<h2>どの声調ですか？　${n+1} / 4</h2><button class="btn" data-a="listenq">${icon('volume-2')}もう一度聞く</button>
 <div class="row controls">${tones.map((t,i)=>`<button class="btn ${done&&i===qs[n]?'primary':''}" data-guess="${i}" ${done?'disabled':''}>${t[3]}　${t[1]}</button>`).join('')}</div>
 ${done?`<div class="feedback ${picked===qs[n]?'good':'bad'}">${picked===qs[n]?'正解！':'正解は'+t[3]+'です。'} ${t[0]} ${t[1]}　${t[4]}</div><button class="btn primary" data-a="earnext">${n<3?'次の問題':'結果を見る'}</button>`:''}`
}
function playEar(){const t=toneQuiz;speaker.say(tones[t.qs[t.n]][0],$('[data-a="listenq"]'),false,true)}
function showEar(){speaker.stop();$('#ear').innerHTML=ear();if(toneQuiz.n<4&&toneQuiz.picked===null)playEar()}
function lessonCards(i){return pool.filter(x=>x.l===i)}
function beginDeck(mode){
 let deck=mode==='xx'?xxDeck():mode==='takes'?takeCards():mode==='rec'?recCards():mode==='za'?zaDeck():mode==='motion'?motionCards():mode==='ro'?roCards():mode==='na'?naDeck():mode==='refer'?referCards():mode==='ting'?tingCards():mode==='qing'?qingDeck():mode==='point'?pointCards():mode==='where'?whereCards():mode==='zhi'?zhiDeck():mode==='story'?storyCards():mode==='xian'?xianCards():mode==='yi'?yiDeck():mode==='yi-lines'?yiLines():mode==='usage'?usageCards():mode==='zai'?zaiCards():mode==='bu'?buDeck():mode==='replay'?replayCards():mode==='negative'?negativeCards():mode==='kan'?kanDeck():mode==='view'?viewCards():mode==='ask'?askCards():mode==='investigation'?investigation:mode==='filtered'?filtered():mode==='saved'?pool.filter(star):mode==='due'?pool.filter(due):mode==='seen'?pool.filter(x=>state.seen.includes(x.id)):mode.startsWith('lesson-')?lessonCards(+mode.slice(-1)):mode==='words'?words:mode==='all'?pool:phrases
 if(!deck.length){toast('対象になるカードがありません。');return}
 review={ids:shuffle(deck).slice(0,10).map(x=>x.id),n:0,again:[],open:false,graded:0}
 if(route!=='review')go('review');else{speaker.stop();main.innerHTML=reviewPage();window.scrollTo(0,0)}
}
function reviewPage(){
 if(drill)return drillPage()
 if(!review){
  const ds=pool.filter(due).length, ss=state.stars.length,seen=state.seen.length
  return banner('復習','日本語を見て、まずは声に出してみましょう。1回につき最大10枚です。','layers')+
  `<section class="panel reviewhead"><h2>今日の復習　${ds} 枚</h2><p>${ds?'前回の練習から時間を置いたカードです。':'今が復習時刻のカードはありません。下のテーマからいつでも練習できます。'}</p><button class="btn primary" data-deck="${ds?'due':seen?'seen':'lesson-0'}">${icon('play',16)}${ds?'復習を始める':seen?'学習した文を練習':'第1課を練習'}</button></section>
  ${roLink()}${tingLink()}${whereLink()}${xianLink()}${zaiLink()}${negativeLink()}${askLink()}<section class="homebottom rehearsal"><div><h2>見えない？　見なかった？</h2><p>同じ絵を見せたときの返事を聞き分けます。</p></div><button class="btn" data-go="sounds/kan">見え方の練習　8問</button></section><section class="homebottom rehearsal"><div><h2>語末の -n と -ng</h2><p>新・星の聞き分けから、録音と動画撮影の許可まで。全6問です。</p></div><button class="btn" data-go="sounds/nasals">鼻音を練習</button></section><section class="homebottom rehearsal"><div><h2>相手の返事を聞き取る</h2><p>集合場所から録音の希望まで、調査の流れに沿って音声で7問。</p></div><button class="btn" data-a="startdrill">${icon('headphones')}聞き取りを始める</button></section>
  <div class="sectionhead"><h2>テーマ別に練習</h2></div><div class="deckgrid">
  ${[['saved','bookmark','保存したカード',ss],['seen','history','学習した文',seen],['words','notebook-tabs','単語帳',words.length],['phrases','messages-square','レッスンの例文',phrases.length]].map(([v,i,n,c])=>`<button class="panel deck" data-deck="${v}" ${!c?'disabled':''}>${icon(i,23)}${n}<span>${c} 枚</span></button>`).join('')}</div>
  <h2 class="spaced">課を選ぶ</h2><div class="deckgrid">${lessons.map((l,i)=>`<button class="panel deck ldeck" data-deck="lesson-${i}"><img src="img/scene-${i+1}.webp" alt=""><span>第${i+1}課</span>${l.title}</button>`).join('')}</div>`
 }
 let {n,ids,open,again,graded}=review
 if(n>=ids.length)return `<div class="panel flash finished">${icon('circle-check',54)}<h2>${n}枚の練習が終わりました</h2><p>思い出せたカードは${graded}枚。もう一度練習するカードは${again.length}枚です。</p>
 <div class="row controls">${again.length?'<button class="btn primary" data-a="redo">もう一度練習</button>':''}<button class="btn" data-a="enddeck">復習トップへ</button></div></div>`
 const x=byId(ids[n])
 return `<div class="deckbar row apart"><button class="plain" data-a="enddeck">${icon('x')} 練習を終える</button><b>${n+1} / ${ids.length} 枚</b></div>
 <section class="panel flash"><div class="row apart"><b class="kicker">${topics[x.l]}　${x.speaker?'相手の返答':''}</b>${starBtn(x)}</div>
 <h2>${x.ja}</h2>
 ${open?`<div class="readout"><div class="han" lang="zh-TW">${charsOf(x.zh)}</div>${wordRows(x)}${pronounceForm(x.zh)}${readTools()}${listens(x.zh)}</div>
 ${tip(x.hint)}<h3>次の復習を選ぶ</h3><div class="ratings">${[[0,'もう一度'],[1,'迷った'],[3,'言えた'],[7,'すぐ言えた']].map(([v,txt])=>`<button class="btn" data-rating="${v}">${txt}<small>${v?v+'日後':'今すぐ'}</small></button>`).join('')}</div>`:
 `<p>華語なら、どう言いますか？</p><button class="btn primary" data-a="reveal">${icon('eye')}答えを見る</button>
 <details><summary>記憶のヒント</summary><p>${x.hint}</p></details>`}</section>`
}
function updateDeck(){
 speaker.stop();frame();main.innerHTML=reviewPage();window.scrollTo(0,0)
}
function grade(days){
 if(!review?.open)return
 const id=review.ids[review.n];state.schedule[id]={next:Date.now()+days*86400000}
 if(!days)review.again.push(id);else review.graded++
 review.n++;review.open=false;save();updateDeck()
}


function refreshCatalog(){speaker.stop();$('#results').innerHTML=results();$('#practice').disabled=!filtered().length}
function updateSound(){$$('[data-voice]').forEach(n=>n.textContent=speaker.label())}
window.speechSynthesis?.addEventListener('voiceschanged',updateSound)
function closeDialog(){if(modal.open){speaker.stop();clearRecording();modal.close()}}
modal.addEventListener('cancel',()=>{speaker.stop();clearRecording()})
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}})
document.addEventListener('input',e=>{
 if(e.target.type==='search'){filter[route].q=e.target.value;refreshCatalog()}
})
document.addEventListener('change',e=>{
 const el=e.target
 if(el.id==='category'){filter[route].l=el.value;refreshCatalog()}
 if(el.id==='soundmode'){speaker.stop();state.sound=el.value;save();updateSound()}
 if(el.id==='consonantPref'){state.onlyC=el.checked;save();setTWPrefs()}
 if(el.id==='notation'){
    state.script=el.value;save()
    const pos=window.scrollY
    main.innerHTML=({home,lesson:lessonPage,field:catalog,words:catalog,sounds:soundsPage,grammar:grammarPage,review:reviewPage,training:trainingPage})[route]()
    window.scrollTo(0,pos)
 }
})
document.addEventListener('click',e=>{
 if(e.target.closest('nav a[href="#review"]')&&route==='review'){drill=null;review=null;updateDeck();return}
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const d=b.dataset
 if(d.go){closeDialog();go(d.go);return}
 if(d.say){speaker.say(d.say,b,d.slow==='1'||(!!d.glossword&&!!state.slowWord),!!b.closest('#nasal .n-main, #kan, #bu, #yi, #zhi, #qing, #na, #za, #xx, .ro-work, .take-work'));return}
 if(d.welcome){
    showDialog('宮川先生、こんにちは',`<div class="readout"><div class="han" lang="zh-TW">${charsOf(greet)}</div>${wordRows({zh:greet})}${listens(greet)}</div>${readTools()}${tip('先生と呼びかけるときは 老師 lǎoshī。宮川の二音はどちらも高く平らに保ち、閉じる位置を舌の奥の ŋ から舌先の n に切り替えます。')}`,true);return
 }
 if(d.wordview){state.fieldWords=!state.fieldWords;save();refreshCatalog();return}
 if(d.readhelp){showDialog('発音カナとIPAの読み方',soundGuide(),true);return}
 if(d.consonants){state.onlyC=!state.onlyC;save();setTWPrefs();return}
 if(d.slowword){state.slowWord=!state.slowWord;save();setTWPrefs();return}
 if(xxAction(d,b)||recAction(d)||zaAction(d,b)||roAction(d)||naAction(d,b)||tingAction(d,b)||qingAction(d,b)||whereAction(d,b)||zhiAction(d,b)||xianAction(d,b)||yiAction(d,b)||zaiAction(d)||buAction(d,b)||negativeAction(d)||kanAction(d,b)||askAction(d)||nAction(d,b)||trainingActions(d))return
 if(d.tone!=null){speaker.contour(+d.tone,b);return}
 if(d.star){
   const item=byId(d.star), add=!star(item)
   if(add)state.stars.push(item.id);else state.stars.splice(state.stars.indexOf(item.id),1)
   save()
   $$('[data-star="'+item.id+'"]').forEach(x=>x.outerHTML=starBtn(item))
   if(filter[route]?.l==='saved')refreshCatalog()
   if(!modal.open)toast(add?'復習用に保存しました。':'保存を解除しました。')
   return
 }
 if(d.item){openItem(d.item);return}
 if(d.view){state.layout=d.view;save();speaker.stop();main.innerHTML=home();return}
 if(d.step!=null){go(jump(+d.step),true);return}
 if(d.tile!=null){tile(+d.tile);return}
 if(d.answer!=null){speaker.stop();$('#work').innerHTML=quiz(+d.answer);return}
 if(d.switch){
   const [i,n]=d.switch.split('-').map(Number)
   speaker.stop();$('#g'+i).innerHTML=gExample(i,n);return
 }
 if(d.soundtab){go('sounds/'+d.soundtab,true);return}
 if(d.guess!=null){
   if(toneQuiz.picked!==null)return
   toneQuiz.picked=+d.guess;if(toneQuiz.picked===toneQuiz.qs[toneQuiz.n])toneQuiz.score++
   showEar();return
 }
 if(d.response!=null){drillAnswer(+d.response);return}
 if(d.deck){beginDeck(d.deck);return}
 if(d.rating!=null){grade(+d.rating);return}
 switch(d.a){
 case 'close':closeDialog();break
 case 'guide':guide();break
 case 'sources':sources();break
 case 'settings':settings();break
 case 'record':record(b);break
 case 'resetpuzzle':partState=null;$('#work').innerHTML=puzzle();break
 case 'checkpuzzle':checkPuzzle();break
 case 'finish':
   if(!state.done.includes(lessonId))state.done.push(lessonId)
   lessonCards(lessonId).filter(x=>x.id.startsWith('p')).forEach(x=>state.schedule[x.id]??={next:Date.now()})
   save();go(jump(7),true);break
 case 'clear':filter[route]={q:'',l:'all'};main.innerHTML=catalog();break
 case 'earstart':toneQuiz={n:0,qs:shuffle([0,1,2,3]),score:0,picked:null};showEar();break
 case 'earnext':toneQuiz.n++;toneQuiz.picked=null;showEar();break
 case 'listenq':playEar();break
 case 'reveal':review.open=true;updateDeck();break
 case 'enddeck':review=null;drill=null;updateDeck();break
 case 'startdrill':drill={pos:0,pick:null,correct:0};drillUpdate();break
 case 'relisten':playPrompt();break
 case 'reslow':playPrompt(true);break
 case 'nextdrill':drill.pos++;drill.pick=null;drillUpdate();break
 case 'redo':review={ids:shuffle(review.again),n:0,open:false,again:[],graded:0};updateDeck();break
 }
})
setTWPrefs()
window.addEventListener('hashchange',render)
window.addEventListener('pagehide',()=>{speaker.stop();clearRecording()})
render()

