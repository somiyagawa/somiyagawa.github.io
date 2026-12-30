
const Talk=(()=>{
 const pool=DATA.dialogues;
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 let rec=null,recTimer=null,token=0,at=0,pos=0,branch=0,done=false,history=[],phase='ask',method=Recognition?'voice':'local',via='',heard='',cued=true,caption=true;
 const data=x=>Array.isArray(x)?{ar:x[0],lat:x[1],wg:x[2].split('|'),ja:x[3]}:get('p'+x);
 // Named male interlocutors keep their role, even in practice with a female learner.
 const replyFor=x=>{
  let c=data(x);const s=pool[at],fixed=!s.series||/（男性）|司祭|修道士/.test(s.partner||'');
  if(typeof genderCard==='function'&&typeof currentVoice==='function'&&typeof GenderData!=='undefined'&&GenderData[c.id]?.kind==='recipient'){
   c=genderCard(c,currentVoice()==='cairo-f'?'f':'m'); // reply addresses learner, independent of partner voice
  }
  if(!fixed||typeof genderCard!=='function')return c;
  if(c.id&&typeof GenderData!=='undefined'&&GenderData[c.id]?.kind==='speaker'){
   const [i,j]=c.id.slice(1).split('-');
   return {...genderCard({...c,...DATA.lessons[i].cards[j]},'m'),voice:'cairo-m',genderLabel:'固定の男性役'};
  }
  return {...c,voice:'cairo-m'};
 };
 function turn(){
  const base=pool[at].turns[pos];
  return branch&&base?.alternative?{...base,accept:[],...base.alternative}:base
 }
 const end=()=>!!turn().end||pos===pool[at].turns.length-1;
 const script=(c)=>`<div class="talkLine">${typeof genderTag==='function'?genderTag(c):''}${lineWords(c,'spoken',true)}<div class="tFull latin">${c.lat}</div><p class="translation">${c.ja}</p></div>`;
 const compare=c=>typeof recipientComparison==='function'&&typeof recipientForms==='function'&&recipientForms(c).length?`<details class="detail recipientTalkCompare"><summary>男性・女性に聞く形を比べる（練習用）</summary>${recipientComparison(c,'exwords',true)}<p class="fine">この会話では上の相手役に合う例文を使ってください。</p></details>`:'';
 const pron=(c,history=false)=>`<div class="listenbar">${sound(c,false,true)}${sound(c,true,true)}${typeof inlineVoicePicker==='function'?inlineVoicePicker(c,history):''}</div>`;
 const seriesKey=s=>s.series||'nubia';
 const seriesLabels={nubia:'ノビーン語調査',coptic:'教会・修道院訪問',dig:'発掘・文字資料',travel:'旅行'};
 const sceneOptions=(key,selected)=>pool.map((s,i)=>seriesKey(s)===key?'<option value="'+i+'"'+(i===selected?' selected':'')+'>'+esc((state.talks?.includes(i)?'✓ ':'')+s.title)+'</option>':'').join('');
 const nav=()=>'<section class="talk-switch panel"><div class="talk-current"><div><small>現在の場面</small><h2>'+esc(pool[at].title)+'</h2></div></div><details class="talk-chooser"><summary>場面を変更</summary><div class="talk-chooser-grid"><label>系列<select id="talkSeries">'+Object.entries(seriesLabels).map(([k,v])=>'<option value="'+k+'"'+(k===seriesKey(pool[at])?' selected':'')+'>'+v+'</option>').join('')+'</select></label><label>会話の場面<select id="talkScene">'+sceneOptions(seriesKey(pool[at]),at)+'</select></label>'+btn('openTalkScene','開く','outline')+'</div></details></section>';
 const length=()=>{const last=pool[at].turns.findIndex(r=>branch&&r.alternative?.end);return last<0?pool[at].turns.length:last+1};
 const church=()=>pool[at].series==='coptic';
 const digging=()=>pool[at].series==='dig';
 const travelling=()=>pool[at].series==='travel';
 const person=()=>digging()||travelling()?pool[at].partner:church()?(pool[at].partner||'教会の案内役'):'ハサンさん';
 // Each sheet holds sixteen square scenes in dialogue order. Lesson 2 has two dialogues.
 const sceneCaptions=[
  "川辺の家で言葉と暮らしを聞く",
  "録音機を卓上に置き、録音してよいか相談する",
  "ナイル川の島と帆船の風景",
  "ヘッドホンで声に聞き入る協力者",
  "録音を一緒に聞き直すため、ヘッドホンを渡す",
  "十字架のある教会の入口で道を聞く",
  "日よけの下で出土品のトレーを受け取る",
  "文字のある破片の写真をルーペで比較する",
  "破片のスケッチを見ながら読みを相談する",
  "教会前で信徒に自己紹介する",
  "黒衣の司祭と面会について話す",
  "修道院の中庭で修道士と挨拶する",
  "予定表を前に電話で訪問日を相談する",
  "聖堂の後方から礼拝の様子を見る",
  "修道院の木戸の前で案内を聞く",
  "カメラを下げたまま壁面の撮影について相談する",
  "聖堂で聖杯の説明を聞く",
  "聖人のイコンの前で教会の由緒を聞く",
  "祈祷書を開いて聖歌について聞く",
  "中庭で口元に注目して発音を教わる",
  "図書館の担当者が台の上の写本を示す",
  "写本の末尾を拡大して書体を確認する",
  "壁画と周囲の書き込みを観察する",
  "画面に写本を表示して画像の利用を相談する",
  "図書館で担当者から専門家を紹介してもらう",
  "修道院の庭で植物を手入れする修道士",
  "ミントティーとパンを囲んでひと休み",
  "夕暮れの修道院で訪問のお礼を伝える",
  "カード目録と写本写真の照合",
  "二冊の写本を並べて本文を比較する",
  "二つのパピルス片の縁を観察する",
  "朗読台を囲んで歌う聖歌隊",
  "鉄道の窓口で切符を手配する",
  "ナイル川の岸でタクシーを呼ぶ",
  "ヌビア博物館を想定した建物の前で相談する",
  "文字のある壺に斜めから光を当てる",
  "階段ピラミッドを望む場所で運転手と話す",
  "暦を見ながら祭日を確かめる",
  "岩窟墓を望む場所で地図を広げる",
  "海辺の図書館とタクシー",
  "修道院と遠くの遺跡を見比べる",
  "煉瓦の遺構の前で案内を聞く",
  "神殿の浮彫の前で見学を相談する",
  "机に並べた資料写真の順序を考える",
  "ハトホル柱を見上げる訪問者",
  "聖書を開いて朗読された箇所を確認する",
  "神殿の塔門と隼の像",
  "壁に残る銘文について案内役に尋ねる"
];
 function scenePainting(lesson,afterRecording=false){
  const n=lesson===2?(afterRecording?4:1):lesson===8?0:lesson===9?2:lesson===10?3:lesson>=11&&lesson<=53?lesson-6:-1;
  if(!sceneCaptions[n])return '';
  const x=(n%4)*100+2,y=(Math.floor(n/4)%4)*100+2;
  return '<div class="sceneIllustration paintedScene" role="img" aria-label="教材用の挿絵　'+sceneCaptions[n]+'"><svg viewBox="'+x+' '+y+' 96 96" overflow="hidden" aria-hidden="true"><image href="assets/skits-'+(1+Math.floor(n/16))+'.webp" width="400" height="400" preserveAspectRatio="none"/></svg></div>';
 }
 function sceneIllustration(series=seriesKey(pool[at]),lesson=pool[at]?.lesson){
  const painting=scenePainting(lesson,arguments.length===0&&at===4);
  if(painting)return painting;
  const ledger=lesson===335;
  const kind=series==='dig'?'発掘資料':series==='coptic'?'教会・修道院':series==='travel'?'旅行':'ノビーン語調査';
  const label=lesson===341?'ページ・行・空欄':lesson===340?'二つの門と薬局':lesson===339?'別カットの番号札':lesson===338?'二行の字形と点':lesson===337?'停留所・門・降車位置':lesson===336?'番号札と目盛り':ledger?'台帳の上端と点':series==='dig'?'紙片とルーペ':series==='coptic'?'入口と十字架':series==='travel'?'道標と車':'録音と聞き取り';
  const shapes=series==='dig'
   ?'<path d="M19 31 44 18l35 10-7 29-39 7Z" fill="#c7925d"/><path d="M29 35h34M25 45h36M24 55h26" stroke="#754625" stroke-width="3" stroke-linecap="round"/><circle cx="83" cy="38" r="14" fill="none" stroke="#17635f" stroke-width="4"/><path d="m93 49 13 13" stroke="#17635f" stroke-width="4" stroke-linecap="round"/>'
   :series==='travel'
    ?'<path d="M17 54h88l-8-27H25Z" fill="#dbe9e5" stroke="#17635f" stroke-width="3"/><path d="M31 54V34h18v20m12 0V34h18v20" fill="#f3c875" stroke="#17635f" stroke-width="3"/><circle cx="31" cy="61" r="8" fill="#273f45"/><circle cx="89" cy="61" r="8" fill="#273f45"/><path d="M118 20v48M118 22h22l-11 14h11l-11 14" stroke="#9d4829" stroke-width="4" fill="none" stroke-linejoin="round"/>'
    :'<rect x="18" y="28" width="73" height="39" rx="8" fill="#d8eee9" stroke="#17635f" stroke-width="3"/><path d="M32 42h45M32 52h29" stroke="#17635f" stroke-width="3" stroke-linecap="round"/><circle cx="111" cy="42" r="13" fill="#f3c875" stroke="#9d4829" stroke-width="3"/><path d="M111 55v15M99 70h24M103 31l8-8 8 8" stroke="#9d4829" stroke-width="3" stroke-linecap="round"/>';
  const churchShape='<path d="M20 65V29h70v36" fill="#f6dfb7" stroke="#7d5130" stroke-width="3"/><path d="M14 29h82L55 10Z" fill="#cf7650" stroke="#7d5130" stroke-width="3"/><path d="M55 14v23M45 25h20" stroke="#fffaf1" stroke-width="4" stroke-linecap="round"/><rect x="45" y="45" width="20" height="20" rx="2" fill="#b87345"/>';
  const body=lesson===341?'<svg x="0" y="0" width="72" height="70" viewBox="2 302 96 96" overflow="hidden"><image href="assets/compare383.webp" width="400" height="400"/></svg><rect x="75" y="4" width="70" height="58" rx="6" fill="#f9eed5"/><path stroke="#89572f" stroke-width="3" d="M83 15H137M83 24H137M83 33H93M114 33H137M83 42H137M83 51H137"/><rect x="96" y="28" width="15" height="10" stroke="#17635f" stroke-dasharray="2 1" fill="#fff"/>':lesson===340?'<rect width="150" height="65" rx="6" fill="#f9eed5"/><path fill="#dca46d" d="M6 45V21H39V45H47V7H95V45H144V49H6Z"/><path fill="#744631" d="M13 45V36a9 9 0 0 1 18 0V45ZM56 45V29a15 15 0 0 1 30 0V45Z"/><rect x="101" y="13" width="43" height="32" fill="#4a8376"/><path stroke="white" stroke-width="5" d="M122 19V38M113 28H131"/><g fill="#be4f2f" stroke="#fff" stroke-width="2"><circle cx="71" cy="55" r="7"/></g><path d="M15 55H54M48 51L54 55 48 59" fill="none" stroke="#274556" stroke-width="2"/>':lesson===339?'<g transform="translate(3 5)"><rect width="69" height="55" rx="4" fill="#fffaf0" stroke="#96744c"/><path d="M7 20 18 9l15 4 4 12-12 6-13-2Z" fill="#ba6541"/><path d="M16 12l5 7-4 3 5 8" fill="none" stroke="#77381c"/><rect x="41" y="9" width="23" height="20" rx="2" fill="#f0d6a1"/><text x="52" y="23" text-anchor="middle" font-size="12" font-weight="bold" fill="#173e47">03</text><rect x="6" y="36" width="58" height="13" rx="1" fill="#aed4d0"/><path d="M9 36v9m10-9v9m10-9v9m10-9v9m10-9v9" stroke="#1a5554" opacity="0.25"/><path d="M14 36v5m10-5v5m10-5v5m10-5v5" stroke="#1a5554" opacity="0.08"/><text x="53" y="47" fill="#853012" font-size="12">?</text></g><g transform="translate(77 5)"><rect width="69" height="55" rx="4" fill="#fffaf0" stroke="#96744c"/><path d="M7 20 18 9l15 4 4 12-12 6-13-2Z" fill="#ba6541"/><path d="M16 12l5 7-4 3 5 8" fill="none" stroke="#77381c"/><rect x="41" y="9" width="23" height="20" rx="2" fill="#f0d6a1"/><text x="52" y="23" text-anchor="middle" font-size="12" font-weight="bold" fill="#173e47">03</text><rect x="6" y="36" width="58" height="13" rx="1" fill="#aed4d0"/><path d="M9 36v9m10-9v9m10-9v9m10-9v9m10-9v9" stroke="#1a5554" opacity="1"/><path d="M14 36v5m10-5v5m10-5v5m10-5v5" stroke="#1a5554" opacity="1"/><text x="53" y="47" fill="#853012" font-size="12">?</text></g>':lesson===338?'<rect x="9" y="4" width="132" height="61" rx="5" fill="#fffdf5" stroke="#a3724b"/><path d="M20 24h65M20 53h65" stroke="#d4b98b" stroke-width="5" stroke-dasharray="15 3 7 3"/><path d="M99 19q1 11 14 6t10-9M99 48q1 11 14 6t10-9" stroke="#174d55" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="101" y="6" width="23" height="10" rx="3" fill="#dcd4c4"/><text x="112" y="15" text-anchor="middle" font-size="11" fill="#4e514c">?</text><circle cx="112" cy="40" r="3" fill="#9c361a"/><path d="M16 33H135" stroke="#d2c7ac"/>':lesson===337?'<path d="M5 56H145" stroke="#476366" stroke-width="15"/><path d="M5 56H145" stroke="white" stroke-dasharray="6 5"/><g stroke="#15464b" stroke-width="2"><path d="M36 47V15"/><rect x="23" y="9" width="26" height="20" rx="4" fill="#fff"/><path d="M27 14h16v9H27z" fill="#3b9886"/><path d="M61 46V19H99V46H89V35a9 9 0 0 0-18 0v11z" fill="#e5a268"/><path d="M58 19l8-10h28l8 10Z" fill="#b85937"/></g><path d="M7 35H23v-4l9 7-9 7v-4H7Z" fill="#15464b"/><path d="M125 48Q99 13 125 12Q151 13 125 48" fill="#ad4127"/><circle cx="125" cy="25" r="6" fill="#fff"/>':lesson===336?'<path d="M21 25 44 9l27 4 8 18-15 9-30-1Z" fill="#bf734b" stroke="#713b2c" stroke-width="1.6"/><path d="M30 26q15-11 34-6M40 31l20 1" fill="none" stroke="#ffe7b3" stroke-width="2"/><rect x="88" y="10" width="40" height="29" rx="3" fill="#fff" stroke="#155b5a" stroke-width="2"/><text x="108" y="31" font-size="18" font-weight="bold" text-anchor="middle" fill="#15464b">03</text><rect x="18" y="47" width="114" height="14" rx="2" fill="#fbda92" stroke="#ad7e41"/><path d="M23 47h104v8H23z" fill="#ac9471" opacity=".45"/><path d="M25 48h101" stroke="#987e5e" stroke-width="5" stroke-dasharray="3 4" opacity=".3"/>':ledger?'<path d="M28 9h81v53H28z" fill="#fff" stroke="#a97045" stroke-width="2"/><path d="M36 21h66M36 34h43M36 48h52" stroke="#a97045" stroke-width="3"/><circle cx="96" cy="33" r="22" fill="#e3f3ea" stroke="#17635f" stroke-width="4"/><path d="M113 48l15 14M84 32q3 14 22 4" fill="none" stroke="#17635f" stroke-width="5" stroke-linecap="round"/><circle cx="97" cy="24" r="3" fill="#b95135"/>':series==='coptic'?churchShape:shapes;
  return `<div class="sceneIllustration" role="img" aria-label="${kind}のスキット図解：${label}"><svg viewBox="0 0 150 82" aria-hidden="true"><rect width="150" height="82" rx="12" fill="#fff4df"/>${body}<text x="75" y="77" text-anchor="middle" font-size="9" fill="#173e47">${label}</text></svg><small>${kind}の場面図</small></div>`;
 }
 function portrait(){
  if(digging())return `<div class="partner">${sceneIllustration()}<div><b>${person()}</b><small>発掘チームの同僚役・架空の人物</small></div></div>`;
  if(church()||travelling())return `<div class="partner">${sceneIllustration()}<div><b>${person()}</b><small>教材用の架空の人物</small></div></div>`;
  return `<div class="partner">${sceneIllustration()}<div><b>ハサンさん</b><small>ノビーン語話者役・架空の人物</small></div></div>`
 }
 function start(i){
  at=i;pos=0;branch=0;done=false;history=[];phase='ask';via='';heard='';
  cued=state.talkCue!==false;caption=state.talkCap!==false;
  return render()
 }
 function render(){
  const s=pool[at],t=turn(),c=data(t.ask),r=replyFor(t.reply);
  return `<div class="voicetop"><div><div class="over">${ic('pin',17)} ${digging()?'発掘現場　/　文字資料担当':travelling()?'TRAVEL　/　エジプト各地':church()?'CAIRO　/　教会・修道院訪問':'ASWAN　/　ノビーン語調査'}</div><h1>音声ロールプレイ</h1></div>${digging()?link('dig','発掘編に戻る','outline'):travelling()?link('travel','旅行編に戻る','outline'):link(church()?'coptic':'nubia',church()?'訪問編に戻る':'調査編に戻る','outline')}</div>
  ${nav()}
  ${done?summary():`<div class="columns speakGrid">
  <div class="panel session" id="askPane">
  <div class="sectionrow"><span class="over">あなたの番　${pos+1} / ${length()}</span>${btn('cueSwitch',cued?'例文を隠す':'例文を見る','textbtn')}</div>
  ${bar(pos+1,length())}
  <h2>${t.cue}</h2>
  ${t.photo!=null?`<div class="talkpic">${photo(t.photo)}</div>`:''}
  <div id="promptScript" ${cued?'':'hidden'}>${script(c)}${pron(c)}${compare(c)}</div>
  <div class="sourceHint voiceStatus" ${cued?'hidden':''}>${voiceLabel()}</div>
  <label class="talk-method">練習方法<select id="talkMethod" aria-label="練習方法">${[['voice','音声認識'],['local','録音のみ（認識なし）'],['type','手入力']].map(([k,label])=>'<option value="'+k+'"'+(method===k?' selected':'')+(k==='voice'&&!Recognition?' disabled':'')+'>'+label+'</option>').join('')}</select></label>
  <div id="micro">${micro()}</div>
  <div id="response" role="status">${via==='voice'||via==='type'?`<span>${via==='type'?'入力した文':'認識した文'}</span>${ar(esc(heard))}`:''}</div>
  <div class="switchLine">${btn('respond',ic('phones',17)+(phase==='answer'?'返答をもう一度聞く':'声に出したら返答を聞く'),'outline')}</div>
  <details class="talk-options"><summary>表示設定・やり直し</summary><div class="line">${btn('againTurn','この問をやり直す','textbtn')}</div>${readingButtons()}</details></div>
  <aside class="stack"><section id="partnerPane" class="panel partnerPane">${portrait()}
  <div id="theirSide">${phase==='answer'?replyBody(r,t):`<div class="waiting">${ic('sound',34)}<h3>${digging()?"あなたの発話を待っています":"質問を待っています"}</h3><p>アラビア語で話しかけましょう。音声認識か手入力で例文に近い表現が届くと、返答が流れます。声に出してから「返答を聞く」を押しても進めます。</p></div>`}</div>
  </section>
  <div class="panel talkNotes"><h3>${ic('book',19)} この場面の目標</h3><p>${s.goal}。</p>
  <div class="line">${link('lesson/'+s.lesson+'/0','関連カードを確認','textbtn')}${at===4?link('sounds/13','録音と写真を聞き分ける','textbtn')+link('sounds/12','残す・消すと保存条件を聞く','textbtn')+link('sounds/11','削除を頼まれたら　h・ḥ・ḫ','textbtn')+link('sounds/10','「あなたの・あなたに」を練習','textbtn'):''}</div>
  ${history.length?`<details class="detail"><summary>これまでのやりとり（${history.length}）</summary>${historyHtml()}</details>`:''}</div></aside></div>`}
  <p class="talkNotice">協力者の返答は練習用に作成したエジプト・アラビア語の会話例です。${digging()?'出土状況・読みは練習用の設定です。音声は現代のカイロ口語です。':church()?(at===5?'実在する教会関係者の発言ではありません。第1課の4文の音声はカイロ口語の分かち読みです。':'架空の会話です。音声はカイロ口語の文単位合成です。') :travelling()?'旅行会話は架空。実際の料金・時刻・許可は公式情報で確認してください。音声はカイロ口語です。':'ノビーン語の実録音声ではありません。'}<button data-act="profile" class="textbtn voiceStatus">${voiceLabel()}</button>　発音は${link('listen','大学の録音教材','textbtn')}でも確認できます。</p>`
 }
 function micro(){
  if(method==='voice')return Recognition?`<div class="micAction">${btn('speak',ic('mic',21)+'話しかける','primary','id="speak"')}<small>アラビア語（エジプト）・最長15秒</small></div>
  <small>音声認識を使うと、ブラウザの外部サービスに音声が送られる場合があります。ご自身の練習音声だけにお使いください。</small>`:`<p>このブラウザは音声認識に未対応です。録音のみ、手入力、または声に出してから返答を聞く方法で進められます。</p>`;
  if(method==='local')return `${recorder()}<small>ブラウザ内で聞き直す練習です。音声認識は使いません。録音後に「返答を聞く」を押してください。</small>`;
  return `<form id="utterance"><label for="whatISaid">アラビア文字または教材の翻字で入力</label><div class="line"><input type="text" dir="auto" id="whatISaid" maxlength="200" value="${esc(heard)}" autocomplete="off" autocapitalize="off" required><button type="submit" class="primary">応答を確認</button></div></form>`
 }
 function replyBody(c,t){
  return `<div class="replyBox"><div class="sectionrow"><span class="over">${digging()||travelling()?person()+'の返答':'協力者の返答'}</span>${btn('capSwitch',caption?'字幕を隠す':'字幕を表示','textbtn')}</div>
   <div id="theirScript" ${caption?'':'hidden'}>${script(c)}</div>${pron(c)}
   <div id="takeaway" ${caption?'':'hidden'}>${memory(t.tip,'ここに注目')}</div>
   <div class="line">${btn('continue',end()?'会話を振り返る':digging()?'次の発話へ':'次の質問へ','primary')}${(pool[at].turns[pos].alternative&&!pool[at].turns[pos].alternative.ask)?btn('variant','別の返答を試す','outline'):''}</div></div>`
 }
 function historyHtml(){return history.map(({ask,reply},i)=>`<div class="past"><div class="over">${pad(i+1)}　宮川先生</div>${script(ask)}${pron(ask,true)}<div class="over">${person()}</div>${script(reply)}${pron(reply,true)}</div>`).join('')}
 function summary(){
  return `<div class="panel session recap"><div class="over">会話の振り返り</div><h2>「${pool[at].title}」の${history.length}往復を練習しました</h2><p>今度は例文を隠し、${person()}の返答だけを聞いてみましょう。</p>
  <div class="line">${at===3?link('sounds/24','六つの返事を聞き分ける','outline'):''}${btn('retryTalk','例文を隠して再挑戦','primary')}${pool.findIndex((v,j)=>j>at&&v.series===pool[at].series)>=0?link('talk/'+pool.findIndex((v,j)=>j>at&&v.series===pool[at].series),'次の場面','outline'):digging()?link('dig','発掘編へ','outline'):travelling()?link('travel','旅行編へ','outline'):link(church()?'coptic':'nubia',church()?'訪問編へ':'調査編へ','outline')}</div>
  ${historyHtml()}</div>`
 }
 function leave(){
  token++;clearTimeout(recTimer);const old=rec;rec=null;
  if(old){old.onresult=old.onerror=old.onend=old.onstart=null;try{old.abort()}catch{}}
  heard='';via=''
 }
 function ready(){
  if(rec){toast('音声認識を止めてから再生してください。');return false}
  if(page==='talk'&&recording?.state==='recording'){toast('録音を止めてから操作してください。');return false}
  return true
 }
 function refresh(scroll=true){
  stop();pauseMedia();release();leave();main.innerHTML=render();applyKana();
  if(scroll)$('#askPane')?.scrollIntoView({block:'start'})
 }
 function answer(auto=true){
  if(!ready()||done)return;
  const c=replyFor(turn().reply),el=$('#theirSide');
  phase='answer';el.innerHTML=replyBody(c,turn());
  $('[data-act=respond]').innerHTML=ic('phones',17)+'返答をもう一度聞く';
  if(auto)play($('.voice',el));
  $('#partnerPane').scrollIntoView({block:'nearest'})
 }
 function clean(s){
  return s.toLowerCase().normalize('NFD').replace(/[٠-٩]/g,x=>'0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(x)]).replace(/[\p{M}\u0640]/gu,'').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/تلات|ثلاث|3/g,'تلات').replace(/[^a-zء-يʔʕ]/gu,'')
 }
 function ratio(a,b){
  const row=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){
   let prev=row[0];row[0]=i;
   for(let j=1;j<=b.length;j++){
    let saved=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+Number(a[i-1]!==b[j-1]));prev=saved
   }
  }return 1-row[b.length]/Math.max(1,a.length,b.length)
 }
 function closeTo(input,t){
  const ask=data(t.ask),x=clean(input);
  if(!x||x.length>200)return false;
  // Do not treat a positive identification as a match for a tentative reading.
  if(ask.lat.startsWith('yimkin yikūn ism ')&&!/^(يمكن|yimkin)/.test(x))return false;
  const neg=/^(مش|لا(?!حظ)|بلاش|ممنوع|mis|laʔ)/.test(x);
  return [ask.ar,ask.lat,...(ask.genderLabel?[]:(t.accept||[]))].some(z=>{
   const ref=clean(z);if(ref===x)return true;
   if(neg!==/^(مش|لا(?!حظ)|بلاش|ممنوع|mis|laʔ)/.test(ref))return false;
   if(x.includes('mis')!==ref.includes('mis')||x.includes('مش')!==ref.includes('مش')||x.includes('مختلف')!==ref.includes('مختلف'))return false;
   return ref.length>=6&&ratio(x,ref)>=(ref.length<10?.87:.81)
  })
 }
 function evaluate(alts,source){
  if(page!=='talk'||done)return;
  const ok=alts.find(x=>closeTo(x,turn()));
  heard=ok||alts[0]||'';via=source;
  const result=$('#response');
  result.innerHTML=`<small>${source==='voice'?'音声認識':'入力'}</small><bdi dir="auto" class="${/[ء-ي]/.test(heard)?'arab':'latin'}">${esc(heard)}</bdi><p>${ok?'例文に近い表現です。発音の採点は行いません。':'例文と異なる部分があります。別の自然な言い方や認識違いもあります。もう一度試すか、そのまま返答を聞けます。'}</p>`;
  if(ok)answer();else result.scrollIntoView({block:'nearest'})
 }
 function micButton(active){
  const b=$('#speak');if(!b)return;
  b.innerHTML=active?ic('stop',18)+'聞き取りを止める':ic('mic',21)+'話しかける';b.classList.toggle('onair',active)
 }
 function speak(){
  if(rec){try{rec.stop()}catch{leave();micButton(false)}return}
  if(!Recognition||!ready())return;
  stop();pauseMedia();leave();
  const current=token,el=$('#response');
  el.textContent='マイクを準備しています…';micButton(true);
  const fail=msg=>{
   if(current!==token)return;
   leave();micButton(false);el.textContent=msg+' 手入力または「返答を聞く」でも進められます。'
  };
  try{
   const r=new Recognition();rec=r;r.lang='ar-EG';r.maxAlternatives=4;r.interimResults=false;r.continuous=false;
   r.onstart=()=>{if(token===current)el.textContent='聞き取り中です。アラビア語で一文話してください。'};
   r.onresult=e=>{
    if(token!==current)return;
    const alts=Array.from(e.results[e.resultIndex]||[],x=>x.transcript.trim()).filter(Boolean);
    if(!alts.length)return fail('聞き取れませんでした。');
    leave();micButton(false);evaluate(alts,'voice')
   };
   r.onerror=e=>fail(({'not-allowed':'音声認識を使えません。マイクの許可をご確認ください。','no-speech':'声を検出できませんでした。','audio-capture':'マイクを利用できません。',network:'音声認識サービスに接続できません。','language-not-supported':'この端末でアラビア語の認識ができません。'})[e.error]||'音声認識を利用できませんでした。');
   r.onend=()=>fail('聞き取りを終了しました。');
   r.start();recTimer=setTimeout(()=>fail('15秒で聞き取りを終了しました。'),15000)
  }catch{fail('音声認識を開始できません。')}
 }
 function handle(e){
  if(page!=='talk')return;
  const b=e.target.closest('[data-act]');if(!b)return;
  const op=b.dataset.act;
  if(op==='speak'){speak();return}
  if(op==='openTalkScene'){if(ready()){const n=Number($('#talkScene').value);if(Number.isInteger(n)&&pool[n]&&n!==at)location.hash='#talk/'+n;}return}
  if(op==='profile'||op==='syllables'){if(rec){leave();micButton(false);$('#response').textContent='聞き取りを終了しました。'}return}
  if(!['method','respond','continue','cueSwitch','capSwitch','againTurn','variant','retryTalk'].includes(op)||!ready())return;
  switch(op){
   case 'method':
    if(b.dataset.method===method)return;
    leave();release();stop();pauseMedia();method=b.dataset.method;
    $$('.method button').forEach(x=>{x.classList.toggle('sel',b===x);x.setAttribute('aria-pressed',b===x)});$('#micro').innerHTML=micro();$('#response').textContent='';break;
   case 'respond':answer();break;
   case 'cueSwitch':
    state.talkCue=cued=!cued;save();$('#promptScript').hidden=!cued;b.textContent=cued?'例文を隠す':'例文を見る';break;
   case 'capSwitch':
    state.talkCap=caption=!caption;save();$('#theirScript').hidden=$('#takeaway').hidden=!caption;b.textContent=caption?'字幕を隠す':'字幕を表示';break;
   case 'variant':branch=1-branch;answer();break;
   case 'againTurn':phase='ask';refresh();break;
   case 'continue':
    if(phase!=='answer')return;
    const remember=c=>({...c,voice:typeof genderVoice==='function'?(genderVoice(c)||currentVoice()):c.voice});
    history.push({ask:remember(data(turn().ask)),reply:remember(replyFor(turn().reply))});
    if(end()){done=true;state.talks??=[];if(!state.talks.includes(at))state.talks.push(at);save(true)}
    else{pos++;phase='ask'}
    refresh();if(done)window.scrollTo(0,0);break;
   case 'retryTalk':cued=false;caption=false;pos=0;done=false;phase='ask';branch=0;history=[];refresh();break
  }
 }
 document.addEventListener('change',e=>{
  if(page!=='talk')return;
  const t=e.target;
  if(t.id==='talkSeries'){$('#talkScene').innerHTML=sceneOptions(t.value,at);return}
  if(t.id!=='talkMethod')return;
  if(!ready()||!['voice','local','type'].includes(t.value)||(t.value==='voice'&&!Recognition)){t.value=method;return}
  if(t.value===method)return;
  leave();release();stop();pauseMedia();method=t.value;$('#micro').innerHTML=micro();$('#response').textContent='';
 });
 document.addEventListener('click',handle);
 document.addEventListener('submit',e=>{if(e.target.id==='utterance'){e.preventDefault();if(ready())evaluate([$('#whatISaid').value.trim()],'type')}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&page==='talk'){if(rec){leave();micButton(false);$('#response').textContent='聞き取りを中止しました。'}stopRec();stop()}});
 return {scenePainting,sceneIllustration,start,leave,ready,closeTo,data,sceneOptions,seriesKey,refreshGender:()=>{
  if(done)return;
  const t=turn(),prompt=$('#promptScript');
  if(prompt)prompt.innerHTML=script(data(t.ask))+pron(data(t.ask))+compare(data(t.ask));
  if(phase==='answer'&&$('#theirSide'))$('#theirSide').innerHTML=replyBody(replyFor(t.reply),t);
  applyKana();
 }}
})();

