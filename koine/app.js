'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], main=$('#main'),modal=$('#modal');
const pad=n=>String(n).padStart(2,0), esc=s=>String(s).replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));
const nowDate=()=>new Date().toLocaleDateString('sv-SE'), dateNo=()=>Math.floor(Date.parse(nowDate())/86400000);
const mix=a=>{a=[...a];for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=x=>x.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('ς','σ').trim();
const cl=(v,max)=>Number.isInteger(+v)&&+v>=0&&+v<max?+v:0;
const label=['文字と文のしくみ','動詞と文の広がり','原文を読み解く','名詞と代名詞の変化','動詞の語幹と時制','態・法と準動詞','語と句のつながり','分詞・不定詞と関係節','複文と談話の流れ'];
const key='logos-nt-ja-1';let S={first:dateNo(),dates:[],done:[],read:[],last:0,step:{},saved:[],mistakes:[],notes:{},seen:{},opt:{tr:true,kana:true,ipa:true,gloss:true,voice:'cl',rate:1,big:false}};
let localOK=true;try{const st=JSON.parse(localStorage.getItem(key));if(st)S={...S,...st,opt:{...S.opt,...st.opt}}}catch{localOK=false}
function store(touch=false){if(touch&&!S.dates.includes(nowDate()))S.dates.push(nowDate());try{localStorage.setItem(key,JSON.stringify(S))}catch{localOK=false}}
// The first version stored its default for every visitor, even with no interaction.
if(S.opt.voiceProfile!==2 || !['cl','ko','el'].includes(S.opt.voice)){S.opt.voice='cl';S.opt.voiceProfile=2}
store();
let page,idx,sub,activeQuiz,deck,selected=null,wordAt=-1,showAns=false,toastTimer,speech,searchQuery='',filterBy='',today=0;
const icons={
home:'M3 10 12 2.8l9 7.2v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
book:'M12 6c-3-2-6-2.5-10-2v15q5-1 10 2 5-3 10-2V4q-6-.7-10 2v15',
bible:'M6 2h13a1 1 0 0 1 1 1v15H6a2 2 0 0 0 0 4h14M4 20V4a2 2 0 0 1 2-2m6 4v8m-3-5h6M19 18v4',
cards:'M10 7h10a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM6 17l-3-12 11-3 1 3m-3 7h6m-6 4h4',
re:'M3 4v6h6M3.6 9a9 9 0 1 1 .6 8M12 7v6l4 2',
settings:'m9.5 4 .7-2h3.6l.7 2 2.3 1.4 2.2-.5 1.9 3.2-1.5 1.8v3.6l1.5 2-1.9 3.2-2.2-.5-2.3 1.4-.7 2.4h-3.6l-.7-2.4-2.3-1.4-2.2.5-1.9-3.2 1.5-2V10L3.1 8.1 5 4.9l2.2.5Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
bookmark:'M6 3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v18l-6-4-6 4Z',
next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',play:'M6 4.5a1 1 0 0 1 1.5-.9l12 7.5a1 1 0 0 1 0 1.8l-12 7.5a1 1 0 0 1-1.5-.9Z',
check:'m4 12 5 5L20 6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6.6V12l3.5 2',
audio:'M3 9h4l5-5v16l-5-5H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4',
list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
close:'M5 5l14 14M19 5 5 19',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6',
bars:'M3 21h18M5 17v-4M12 17V8M19 17V3',
bulb:'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 22h4',
cap:'m1 9 11-6 11 6-11 6ZM5 12v5q7 6 14 0v-5M22 10v7',
pen:'m4 16 13-13 4 4L8 20l-5 1ZM14 6l4 4',
eye:'M2 12q10-15 20 0-10 15-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
grid:'M3 4h18v16H3Zm0 5h18M9 4v16m6-16v16M3 14h18',
stack:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14M12 17v.2',
pause:'M7 5v14M17 5v14',refresh:'M20 3v6h-6M4 21v-6h6M4 10a8 8 0 0 1 15-3l1 2m0 5a8 8 0 0 1-15 3l-1-2'
};
const ic=(name,size=20,fill=false)=>`<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill||name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const art=(i,cls='')=>`<i aria-hidden="true" class="art ${cls}" style="background-position:${i%3*50}% ${Math.floor(i%6/3)*100}%"></i>`;
const gr=(s,c='')=>`<span lang="grc" class="gr ${c}">${esc(s)}</span>`;
const link=(to,txt,c='soft')=>`<a class="${c}" href="#${to}">${txt}</a>`;
const btn=(act,txt,c='soft',d='',attrs='')=>`<button type="button" class="${c}" data-act="${act}" data-val="${esc(d)}" ${attrs}>${txt}</button>`;
const titleAttr=s=>`aria-label="${esc(s)}" title="${esc(s)}"`;
const mark=(code)=>btn('mark',ic('bookmark',21,S.saved.includes(code)),'circle mark '+(S.saved.includes(code)?'on':''),code,titleAttr(S.saved.includes(code)?'保存を解除':'保存する')+' aria-pressed="'+S.saved.includes(code)+'"');
const modeNames={cl:'古典',ko:'コイネー',el:'現代'};

let voice=S.opt.voice;
const modePron=(v,s)=>v==='cl'?pron(s):v==='ko'?koine(s):modern(s);
const spoken=s=>({...pron(s),...modePron(voice,s)});
const listen=(s,txt='',c='circle sound')=>btn('listen',ic('audio',21)+txt,c,s,titleAttr(modeNames[voice]+'で聞く　'+s));
const modes=(s='',small=false)=>`<div class="modes ${small?'compact':''}" role="group" aria-label="読み方を切り替える">${Object.entries(modeNames).map(([v,n])=>btn('mode',(v===voice?ic(s?'audio':'check',16):'')+n,'mode',v,`aria-pressed="${v===voice}" data-sample="${esc(s)}" title="${n}${s?'で聞く':'に切り替え'}"`)).join('')}</div>`;
const introSounds=()=>`<p>翻字は綴りの手がかりとして共通です。カナと国際音声記号（IPA）は選んだ読み方に合わせて変わります。小さな ㇲ・ㇰ・ㇽ には母音を足しません。コイネーと現代では、記号 ˈ を強める音節の直前に置きます。古典式は高さを示します。</p><h3>古典</h3><p>${PRON_NOTE}</p><p>${link("pitch","古典式の高低を聞き比べる","soft")}</p><h3>コイネー</h3><p>${KOINE_NOTE}</p><h3>現代</h3><p>${MODERN_NOTE}</p>${soundInfo}`;
const soundInfo=`<p class="smallnote">各例文を一続きの音声としてニューラル音声合成（Piper / VITS）で作成しました。現代式とコイネー式はギリシア語の声に、別々の音素列を指定しています。古典式には母音の長短や ü に近い音を出せるハンガリー語の声を用い、母音の区間に合わせて音の高さを調整しました。古代の発音は学習用の復元案です。IPA は目標で、気音・母音の音色や長さ・アクセントには合成音とのずれが残ります。</p>`;
const triple=s=>`${listenSeries(s)}<div class="tri">${Object.entries(modeNames).map(([v,n])=>{const p=modePron(v,s);return `<div>${hasClip(s)?btn('compare',ic('audio',17)+n,'textBtn',s,`data-voice="${v}"`):'<b>'+n+'</b>'}<div><span class="ipa">${esc(p.ipa)}</span><br><span class="kana">${esc(p.kana)}</span></div></div>`}).join('')}</div>`;
const clipKey=w=>w.normalize('NFC').toLowerCase().replace(/[.,··;!?]/g,'').replace(/\s+/g,' ').trim();
const soundMap=new Map(Object.keys(SOUNDS).map(w=>[clipKey(w),SOUNDS[w]]));
const clipId=s=>SOUNDS[s]??soundMap.get(clipKey(s));
const hasClip=s=>clipId(s)!=null;
const prog=(n,m)=>`<progress value="${n}" max="${m}" aria-label="${m}件中${n}件"></progress>`;
const head=(ico,t,more='')=>`<div class="sectionHead"><h2>${ic(ico,24)}${t}</h2>${more}</div>`;
const banner=(title,sub='',other='')=>`<div class="pageHeader"><div><h1>${title}</h1>${sub?'<p>'+sub+'</p>':''}</div><div class="line">${other}</div></div>`;
const back=(to,label)=>link(to,ic('prev',16)+label,'textBtn back');
const tip=t=>`<div class="tip">${ic('bulb',22)}<div>${t}</div></div>`;
const due=()=>Object.keys(S.seen).map(Number).filter(i=>S.seen[i].due<=dateNo());
const current=()=>!S.done.includes(S.last)?S.last:Math.max(0,LESSONS.findIndex((l,i)=>!S.done.includes(i)));
const logo=`<img src="mark.svg" width="45" height="44" alt=""><span>Logos</span>`;
const nav=[['home','home','ホーム'],['lessons','book','レッスン'],['read','bible','聖書を読む'],['words','cards','単語帳'],['review','re','復習']];
function shell(){
 let sel=({lesson:'lessons',passage:'read',alphabet:'lessons',grammar:'lessons',game:'review',forms:'lessons',guide:'lessons',corpus:'words',dictionary:'words',pitch:'lessons',together:'lessons',listen:'lessons'})[page]||page;
 $('#top').innerHTML=`<div class="wrap navwrap">${link('home',logo,'brand')}<nav aria-label="メイン">${nav.map(([k,i,t])=>`<a href="#${k}" ${k===sel?'aria-current="page"':''}>${ic(i,20)}${t}</a>`).join('')}</nav><div class="navEnd">${link('saved',ic('bookmark',22,sel==='saved')+'<span class="sr">保存した項目</span>','circle bookmark')}${btn('settings',ic('settings',23),'circle','',titleAttr('学習設定'))}</div></div>`;
 $('#foot').innerHTML=`<div class="wrap foot">${link('home',logo,'brand')}<span>新約聖書ギリシア語入門</span><div class="line">${btn('help','使い方・出典','textBtn')}${btn('settings','学習設定','textBtn')}</div></div>`;
 document.documentElement.classList.toggle('big',S.opt.big);
}
function row(i){
 const l=LESSONS[i],done=S.done.includes(i),partial=!done&&i in S.step;
 return link('lesson/'+i,art(i)+`<div class="rowtxt"><div class="line tiny"><b>第${i+1}課</b><span>${ic('clock',14)}${l.min}分</span>${done?'<em>完了</em>':partial?'<em>学習中</em>':''}</div><h3>${l.title}</h3></div><span class="go ${done?'complete':''}">${ic(done?'check':'next',19)}</span>`,'lrow')
}
function home(){
 const c=current(),r=READINGS[today],started=Object.keys(S.step).length>0||S.done.length,finish=S.done.length===LESSONS.length;
 let indices=LESSONS.map((_,i)=>i).filter(i=>!S.done.includes(i)&&i!==c);
 indices=[...new Set([c,...indices,0,1,2])].slice(0,3);
 return `<section class="hero"><div class="heroContent"><div class="eyebrow"><i></i> NEW TESTAMENT GREEK <i></i></div><h1>新約聖書ギリシア語入門</h1><p>文字と発音から、語形と構文をたどって原文へ。</p><div class="heroActions">${link(finish?'review':'lesson/'+c,ic('play',16)+(finish?'復習する':started?'続きから学ぶ':'学習をはじめる'),'primary start')}<div class="compactProgress"><div><span>学習の進み具合</span><strong>${S.done.length} <small>/ ${LESSONS.length}課</small></strong></div>${prog(S.done.length,LESSONS.length)}</div></div></div></section>
 <div class="homeGrid"><section>${head('book',started&&!finish?'次のレッスン':'レッスン',link('lessons','すべて見る'+ic('next',16),'textBtn'))}<div class="panel rowlist">${indices.map(row).join('')}</div></section>
 <section class="today">${head('sun','今日の一節',btn('shuffle',ic('refresh',19),'circle','',titleAttr('別の一節を表示')))}<div class="panel verse">${art(5,'sprig')}<div class="between"><span class="cite">${r.ref}</span>${mark('r'+today)}</div><div class="quotation ${r.text.length>34?'long':''}">${gr(r.text)}</div><p>${r.jp}</p><div class="verseActions">${modes(r.text,true)}${link('passage/'+today,ic('book',19)+'一語ずつ読む','soft')}</div></div></section></div>
 ${kyBanner(c,true)}${courseShelf()}<section class="toolsHome">${head('stack','学習ツール')}<div class="tiles">${[['alphabet','Αα','ギリシア文字表','全24文字の音と覚え方'],['grammar',ic('grid',26),'文法早見表','格変化・活用と用語集'],['review',ic('cards',27),'練習ゲーム','文字・単語・語順に挑戦']].map(([to,s,t,d])=>link(to,`<span class="tileIc">${s}</span><div><h3>${t}</h3><span class="muted">${d}</span></div>${ic('next',18)}`,'panel tile')).join('')}</div></section>`
}
function lessons(){return allLessons()}
function tags(opts=['tr','kana','ipa']){
 return `<div class="line tags">${opts.map(k=>btn('toggle',ic('check',14)+({tr:'翻字',kana:'カナ',ipa:'IPA',gloss:'逐語訳'})[k],'smallbtn',k,`aria-pressed="${S.opt[k]}"`)).join('')}${btn('pronHelp',ic('help',18),'circle','',titleAttr('発音と表記の見方'))}</div>`
}
function readingLine(p){
 return `${S.opt.tr?`<span class="roman">${esc(p.tr)}</span>`:''}${S.opt.kana?`<span class="kana">${esc(p.kana)}</span>`:''}${S.opt.ipa?`<span class="ipa">${esc(p.ipa)}</span>`:''}`
}
function breakDown(s,which='letters'){
 const p=pron(s),arr=p[which];
 return `<div class="between"><h3>${which==='letters'?'文字と翻字の対応':'古典の音節と発音'}</h3>${btn('switchParts',which==='letters'?'古典の音節で見る':'文字で見る','textBtn',s,`data-mode="${which}"`)}</div>
 <div class="parts">${arr.map(([g,tr,ipa,kana])=>`<div>${gr(g)}<span class="roman">${esc(tr)}</span>${which==='parts'?`<span class="kana">${esc(kana)}</span>`:''}${S.opt.ipa&&(which==='parts'||voice==='cl')?`<span class="ipa">${esc(ipa)}</span>`:''}</div>`).join('')}</div>`
}
function exBox(s,jp){
 return `<div class="example">${modes(s)}<div class="exampleGr">${gr(s)}${btn("slow",ic("audio",17)+"ゆっくり","textBtn",s)}</div><div class="readLine">${readingLine(spoken(s))}</div><strong>${jp}</strong></div>`
}
function lesson(){
 const i=idx,l=LESSONS[i],finished=activeQuiz?.id==='lesson'+idx&&activeQuiz.at===activeQuiz.list.length&&!activeQuiz.wrong.length,n=finished?l.steps.length:cl(S.step[i],l.steps.length+1),step=l.steps[n];
 S.last=i;S.step[i]=finished?0:n;store(true);
 const intro=`<div class="narrow">${back('lessons/'+chapterOf(i),'レッスン一覧')}<div class="between"><div><div class="over">${courseNames[chapterOf(i)]}　·　第${i+1}課　·　${l.min}分</div><h1>${l.title}</h1></div>${mark('l'+i)}</div><p>${l.goal}</p><div class="path">${[...l.steps,{title:'確認問題'}].map((x,j)=>btn('step',j===l.steps.length?'確認問題':String(j+1),'pathBtn '+(j===n?'active':j<n?'passed':''),j,titleAttr(x.title))).join('')}</div>`
 if(!step){
 if(!activeQuiz||activeQuiz.id!=='lesson'+i)startQuiz(l.quiz.map((q,j)=>'l'+i+'-'+j),'lesson'+i);
 return intro+quizUI()+'</div>';
 }
 const one=step.gr.match(/[\p{Script=Greek}\p{Mark}]+/gu)||[];
 return intro+`<div class="panel pad"><div class="between"><h2>${step.title}</h2>${tags()}</div><p class="bodycopy">${step.body}</p>${exBox(step.gr,step.jp)}${lessonMap(step,i)}${kyBanner(i)}${miniTable(i)}<details class="compare"><summary>3つの読みを比べる</summary>${triple(step.gr)}</details>
 ${one.length?`<div class="decode">${one.length>1?`<div class="line wordpicks">${one.map((x,j)=>btn('pickpart',gr(x),'smallbtn',j,`aria-pressed="${j===sub}"`)).join('')}</div>`:''}<div class="partsblock">${breakDown(one[sub]||one[0])}</div></div>`:''}${tip(step.tip)}
 <div class="between bottom">${n?btn('step','前の説明','outline',n-1):link(i<3?'alphabet':'grammar',i<3?'文字表を見る':'文法早見表','outline')}${btn('step',n===l.steps.length-1?'確認問題へ':'次へ進む','primary',n+1)}</div></div>
 <p class="smallnote">出典の表示がない練習文は学習用の作例です。</p><div class="line after">${link('alphabet','ギリシア文字表','textBtn')}${link('grammar','文法早見表','textBtn')}${btn('settings',ic('settings',17)+'音声と表示','textBtn')}</div></div>`
}
function readList(ids=READINGS.map((_,i)=>i)){
 return `<div class="readGrid">${ids.map(i=>{const r=READINGS[i];return `<article class="panel readcard"><div class="between"><span class="cite">${r.ref}</span>${mark('r'+i)}</div>${link('passage/'+i,gr(r.text)+`<div class="between"><span>${r.topic}</span>${S.read.includes(i)?ic('check'):ic('next')}</div>`,'readerlink')}</article>`}).join('')}</div>`
}
function read(){return readCourses()}
function wordDetail(r,i){
 if(r.grouped)return syntaxDetail(r,i);
 const [g,l,m,form,note]=r.words[i],j=LEXICON.findIndex(w=>w[0]===l);
 return `<div class="wordExplain"><div class="between"><div class="line">${gr(g)}<h3>${m}</h3>${modes(g)}</div>${j<0?'':mark('w'+j)}</div>
 <div class="line"><span class="form">${form}</span>${j<0?'':btn('define','辞書形　'+gr(l),'textBtn',j)}</div><p>${note}</p>${dictionaryLinks(l)}
 <div class="partsblock">${breakDown(g)}</div><details><summary>3つの読みを比べる</summary>${triple(g)}</details></div>`
}
function passage(){
 const i=idx,r=READINGS[i];store(true);
 return `<div class="readingPage">${back('read/'+readLevel(i),readNames[readLevel(i)])}<div class="between"><h1>${r.ref}</h1>${mark('r'+i)}</div><p class="muted">${r.topic}　·　${i<15?"導入":readNames[readLevel(i)]}の抜粋</p>
 <section class="panel pad"><div class="between"><div class="line">${modes(r.text)}${btn('slow',ic('audio',17)+'ゆっくり','textBtn',r.text)}</div>${tags(['tr','kana','ipa','gloss'])}</div>
 <div class="continuous">${gr(r.text)}</div><div class="wordtrack ${r.grouped?"clauses":""}" aria-label="${r.grouped?"句や節ごとに読む":"単語ごとに読む"}">${r.words.map(([g,l,m],k)=>btn('token',gr(g)+readingLine(spoken(g))+(S.opt.gloss?`<b>${m}</b>`:''),'token',k,`aria-pressed="${wordAt===k}"`)).join('')}</div>
 <div id="detail">${wordAt>=0?wordDetail(r,wordAt):`<p class="hint">${r.grouped?"まとまりを選ぶと、文の中の役割と個々の語へのリンクが開きます。":"気になる語を選ぶと、辞書形・文法・文字ごとの読み方が開きます。"}</p>`}</div>
 <details class="compare fullCompare"><summary>一節を3つの読みで聞き比べる</summary>${triple(r.text)}</details><div class="translate"><div class="between"><h2>自分で訳してみよう</h2><small id="noteStatus">${localOK?(S.notes[i]?'保存済み':'この端末に自動保存'):'保存機能はオフです'}</small></div><textarea rows="2" id="myNote" aria-label="自分の訳" placeholder="ここに自分の訳をメモできます">${esc(S.notes[i]||'')}</textarea>
 ${btn('reveal',ic('eye',18)+(showAns?'訳と解説を隠す':'訳と解説を見る'),'outline','',`aria-expanded="${showAns}"`)}
 ${showAns?`<div class="interpret"><p class="translation">${r.jp}</p>${tip(r.guide)}</div>`:''}</div></section>
 <div class="sectionHead"><h2>${ic('pen',22)}読解チェック</h2></div>
 ${activeQuiz?quizUI():btn('startread','確認問題に挑戦','primary')}<div class="between after"><a class="textBtn" href="${r.url}" target="_blank" rel="noopener">底本と語形を確認</a>${i+1<READINGS.length&&readLevel(i+1)===readLevel(i)?link('passage/'+(i+1),'次の一節','outline'):link('read/'+readLevel(i),'読解一覧','outline')}</div>${readPair(i)}</div>`
}
function vocabRows(ids){
 return `<div class="panel wordList">${ids.map(i=>{const [w,m,t]=LEXICON[i];return `<div class="wordRow">${listen(w)}${btn('define',`<div>${gr(w)}<div class="readLine">${readingLine(spoken(w))}</div></div><div class="meaning"><small>${t}</small>${m}</div>`,'definition',i)}${mark('w'+i)}</div>`}).join('')}</div>`
}
function normalizeSearch(s){
 return norm(s.normalize('NFKC').replace(/[ぁ-ゖ]/g,x=>String.fromCharCode(x.charCodeAt(0)+96)).replace(/[ㇰ-ㇿ]/g,x=>'クシストヌハヒフヘホムラリルレロ'[x.charCodeAt(0)-0x31f0]).replaceAll('ˈ',''));
}
const indexWords=LEXICON.map(([word,m,t,form])=>{
 const vals=[word,...READINGS.flatMap(r=>r.words.filter(x=>x[1]===word).map(x=>x[0]))];
 const terms=vals.flatMap(w=>[w,pron(w).tr,pron(w).kana,koine(w).kana,modern(w).kana]).map(normalizeSearch);
 return {terms,all:[...terms,normalizeSearch(m),normalizeSearch(form)]}
});
function vocabIds(){
 const q=normalizeSearch(searchQuery);
 const ids=LEXICON.map((w,i)=>i).filter(i=>(!filterBy||filterBy===LEXICON[i][2])&&(!q||indexWords[i].all.some(e=>e.includes(q))));
 const exact=ids.filter(i=>indexWords[i].terms.includes(q));
 return exact.length?exact:ids
}
function results(){
 const ids=vocabIds();
 return `<div class="between countLine"><b>${ids.length} 語</b>${modes()}${tags()}</div>${ids.length?vocabRows(ids):empty('一致する単語がありません。','λόγος、logos、言葉 などで検索できます。',btn('clear','検索をクリア','outline'))}`
}
function words(){
 return `<div class="readingPage">${banner('単語帳','基本の130語。単語を押すと覚え方や聖書での用例を確認できます。',link('game/cards',ic('cards')+'単語カード','primary'))}
 ${studyNav()}<div class="searchLine"><label>${ic('search')}<input id="search" type="search" value="${esc(searchQuery)}" placeholder="ギリシア語・翻字・カナ・日本語で検索" aria-label="単語を検索"></label>
 <label class="select"><select id="category" aria-label="品詞"><option value="">すべての品詞</option>${[...new Set(LEXICON.map(w=>w[2]))].map(t=>`<option ${filterBy===t?'selected':''}>${t}</option>`).join('')}</select>${ic('next',16)}</label></div><div id="results">${results()}</div></div>`
}
function define(i){
 const [w,m,t,form,note]=LEXICON[i],examples=READINGS.map((r,n)=>r.words.some(x=>x[1]===w)?n:-1).filter(n=>n>=0);
 show('単語の詳細',`<div class="between"><span class="form">${t}</span>${mark('w'+i)}</div>${exBox(w,m)}${dictionaryLinks(w)}<b>${form}</b><p>${note}</p><div class="partsblock">${breakDown(w)}</div>${triple(w)}${examples.length?`<h3 class="space">聖書での用例</h3>${examples.map(n=>link('passage/'+n,`<div><small>${READINGS[n].ref}</small>${gr(READINGS[n].text)}</div>${ic('next',18)}`,'sample')).join('')}`:''}`)
}
function empty(title,desc,action){return `<div class="panel empty">${art(4)}<h2>${title}</h2><p>${desc}</p>${action}</div>`}
function saved(){
 const ids=k=>S.saved.filter(x=>x[0]===k).map(x=>Number(x.slice(1)));
 const lessonIds=ids('l'),r=ids('r'),w=ids('w');
 return banner('保存した項目','しおりを付けたレッスン・聖句・単語がここに集まります。')+(S.saved.length?
 (lessonIds.length?head('book','レッスン')+'<div class="panel rowlist">'+lessonIds.map(row).join('')+'</div>':'')+
 (r.length?head('bible','聖書を読む')+readList(r):'')+
 (w.length?head('cards','単語帳',link('game/saved','保存した語を復習'))+vocabRows(w):''):
 empty('まだしおりがありません','読み返したい一節の右上にある、しおりの印を押してみましょう。',link('read','聖句を選ぶ','primary')))
}
function alphabet(){
 return `<div class="readingPage">${back('lessons','レッスン一覧')}${banner('ギリシア文字表','文字を選ぶと覚え方が開きます。上の3つのボタンで、文字名の読みを聞き比べましょう。',link('game/letters','文字クイズ','primary'))}
 <div class="panel pad">${abcDetail(sub)}<div class="abcGrid">${ABC.map(([g,l,n],j)=>btn('letter',gr(g+' '+l)+`<span>${n}</span>`,'letter',j,`aria-pressed="${j===sub}"`)).join('')}</div></div>
 <p class="smallnote">文字の名前は現行の慣用名に対応するギリシア語を使い、発音規則を切り替えています。名称そのものの歴史的変化は扱いません。</p><div class="panel pad space"><h2>読み方を調べる</h2><p>アクセント記号も一緒に、ギリシア語を入力してみましょう。</p><input id="convert" aria-label="ギリシア語" lang="grc" class="gr" maxlength="90" value="λόγος"><div id="converted">${convert('λόγος')}</div><details><summary>表記と発音について</summary>${introSounds()}</details></div></div>`
}
function abcDetail(i){
 const [g,l,n,tr,ipa,kana,tip]=ABC[i];
 return `<div class="abcDetail"><div class="abcGr">${gr(g+' '+l)}</div><div><div class="line"><h2>${n}</h2>${modes(ALPHA_NAMES[i],true)}</div><b>古典の音　${tr}　 ${ipa}　 ${kana}</b><p>${tip}</p></div></div>`
}
function convert(v){
 const t=(v.normalize('NFC').match(/[\p{Script=Greek}\p{Mark}]+/gu)||[]).join(' ');if(!t)return '<p>ギリシア文字を入力してください。</p>';
 const p=pron(t);return `<div class="readLine fullRead"><span class="roman">${esc(p.tr)}</span></div>${triple(t)}${hasClip(t)?'':'<p class="smallnote">音声は収録済みの語・例文で再生できます。自由入力では発音を推定します。</p>'}<div class="partsblock">${breakDown(t)}</div>`
}
function grammar(){
 return `<div class="readingPage">${back('lessons','レッスン一覧')}${banner('文法早見表','見たい項目を開き、表の中の語形を押すと、発音を聞き比べられます。')}${studyNav()}
 <section class="panel pad refs">${FORMS.map(([t],i)=>`<details ${i===0?'open':''}><summary>${t}</summary>${fullTable(i)}<p class="line">${HINTS.map((h,k)=>h[3]===i?link('lesson/'+k,'第'+(k+1)+'課で確認','soft'):'').join('')}</p></details>`).join('')}</section>
 ${head('help','用語をやさしく',link('guide','文法ガイド'))}<section class="panel pad refs">${TERMS.map(([t,d])=>`<details><summary>${t}</summary><p>${d}</p></details>`).join('')}</section></div>`
}
function getQuestion(code){
 const [n,j]=code.slice(1).split('-').map(Number);
 if(code[0]==='l')return LESSONS[n].quiz[j];
 if(code[0]==='r')return READINGS[n].quiz;
 if(code[0]==='a'){
 const [g,l,name,tr,ipa,kana,t]=ABC[n];
 return [`${l} はどの文字ですか。`,[name,...mix(ABC.filter(a=>a[0]!==g)).slice(0,2).map(a=>a[2])],`${g}　${l} ＝ ${tr}　${ipa}。${t}`]
 }
 const [w,m,t,f,h]=LEXICON[n];
 return [`${w} の基本の意味はどれですか。`,[m,...mix(LEXICON.filter(a=>a[2]===t&&a[0]!==w).concat(LEXICON.filter(a=>a[2]!==t))).slice(0,2).map(a=>a[1])],h]
}
function startQuiz(keys,id){
 activeQuiz={id,keys,list:keys.map(k=>{const [q,ops,h]=getQuestion(k);return {k,q,h,answer:ops[0],ops:mix(ops)}}),at:0,wrong:[],choice:null}
}
function quizUI(){
 const a=activeQuiz,x=a.list[a.at],len=a.list.length;
 if(!x){
 const perfect=a.wrong.length===0,inL=a.id.startsWith('lesson'),inR=a.id.startsWith('read');
 let go=inL?(idx===LESSONS.length-1?link('read/2','中級実践編へ','primary'):link('lesson/'+(idx+1),'第'+(idx+2)+'課に進む','primary')):inR?(idx+1<READINGS.length&&readLevel(idx)===readLevel(idx+1)?link('passage/'+(idx+1),'次の一節へ','primary'):link('read/'+readLevel(idx),'読解一覧へ','primary')):link('review','復習メニュー','primary');
 return `<section class="panel outcome" role="status">${art(perfect?5:3)}<h2>${perfect?(inL?'第'+(idx+1)+'課を修了しました':inR?'一節、読めました！':'全問正解です！'):'あと少しです'}</h2><p>${len}問中 ${len-a.wrong.length} 問正解。${perfect?'': '間違えた問題をもう一度解きましょう。'}</p><div class="line center">${perfect?go:btn('retry','間違えた問題を解き直す','primary')}${inL?btn('step','最初から読み直す','outline',0):btn('retryall','もう一度','outline')}</div></section>`
 }
 const picked=a.choice!==null,good=a.choice===x.answer;
 return `<div class="panel pad quiz"><div class="between"><span class="over">第 ${a.at+1} 問 / ${len} 問</span>${prog(a.at+Number(picked),len)}</div><h2>${x.q}</h2>
 <div class="choices">${x.ops.map((v,i)=>btn('answer',`<i>${'ABC'[i]}</i><span>${v}</span>${picked&&v===x.answer?ic('check'):''}`,'choice '+(picked?v===x.answer?'correct':v===a.choice?'wrong':'':''),i,picked?'disabled':'')).join('')}</div>
 ${picked?`<div class="feedback ${good?'yes':'no'}" role="status"><b>${good?'正解です！':'正解は「'+x.answer+'」です。'}</b><p>${x.h}</p></div><div class="right">${btn('advance',a.at+1===len?'結果を見る':'次の問題','primary')}</div>`:''}</div>`
}
function addUnique(a,v){if(!a.includes(v))a.push(v)}
function answer(j){
 const a=activeQuiz;if(!a||a.choice!==null)return;
 const x=a.list[a.at];a.choice=x.ops[j];
 if(x.answer!==a.choice){a.wrong.push(x.k);addUnique(S.mistakes,x.k)}
 else S.mistakes=S.mistakes.filter(k=>k!==x.k);
 store(true);render(false)
}
function advance(){
 const a=activeQuiz;if(!a||!a.choice)return;
 a.at++;a.choice=null;
 if(a.at===a.list.length&&!a.wrong.length){
 if(a.id.startsWith('lesson')){addUnique(S.done,idx);S.step[idx]=0;S.last=idx}
 if(a.id.startsWith('read'))addUnique(S.read,idx)
 }
 store(true);render(page!=='passage')
}
const games=[
 ['cards','単語カード','覚えた語は間隔を空けて復習',4],
 ['letters','文字クイズ','小文字を見て、文字の名前を選ぼう',0],
 ['meaning','意味当てクイズ','基本の単語からランダムに5問',2],
 ['pairs','単語ペア合わせ','ギリシア語と日本語を4組つなごう',1],
 ['order','聖句の並べ替え','日本語を手がかりに原文を復元',5],
 ['errors','間違えた問題','レッスンとクイズの間違いを解き直す',3]
];
function review(){
 return banner('復習','時間制限はありません。気になるところから挑戦しましょう。')+
 `<div class="panel statbar">${[[S.done.length+'/'+LESSONS.length,'修了した課'],[S.read.length+'/'+READINGS.length,'読んだ聖句'],[S.dates.length+'日','学習日数'],[due().length+'語','復習時期の単語'],[S.mistakes.length+'問','間違えた問題']].map(([n,l])=>`<div><strong>${n}</strong>${l}</div>`).join('')}</div>
 ${head('re','復習メニュー')}<div class="readGrid">${games.map(([to,t,s,i])=>link('game/'+to,`${art(i)}<div><h3>${t}</h3><small>${s}</small></div>${ic('next',18)}`,'panel tile')).join('')}</div>`
}
function startDeck(type){
 const ids=LEXICON.map((_,i)=>i),letters=ABC.map((a,i)=>'a'+i);
 deck={type,at:0,flipped:false,passed:0,done:[],selected:null};
 if(type==='cards'||type==='saved'){
 let fresh=ids.filter(i=>!S.seen[i]);
 deck.ids=type==='saved'?S.saved.filter(x=>x.startsWith('w')).map(x=>+x.slice(1)):[...due(),...fresh].slice(0,10);
 }else if(type==='order'){
 deck.ids=mix(READINGS.map((r,i)=>i));newPhrase()
 }else if(type==='pairs'){
 deck.ids=mix(ids).slice(0,4);deck.right=mix(deck.ids)
 }else{
 const list=type==='errors'?[...S.mistakes]:type==='letters'?mix(letters).slice(0,6):mix(ids).slice(0,5).map(i=>'w'+i);
 if(list.length)startQuiz(list,type)
 }
}
function newPhrase(){
 const d=deck;d.done=[];d.hint='';d.complete=false;
 const ws=READINGS[d.ids[d.at]].words.map(w=>w[0]);
 d.chips=mix(ws.map((w,i)=>i));if(d.chips.every((v,i)=>ws[v]===ws[i]))d.chips.push(d.chips.shift())
}
function game(){
 let d=deck,type=d.type;
 const name=type==='saved'?'保存した単語':games.find(g=>g[0]===type)?.[1];
 return `<div class="narrow">${back('review','復習メニュー')}${banner(name)}${activeQuiz?quizUI():type==='pairs'?pairsUI():type==='order'?orderUI():type==='errors'?empty('解き直す問題はありません','間違えた問題は、自動でここに集まります。',link('lessons','レッスンへ','primary')):cardsUI()}</div>`
}
function cardsUI(){
 const d=deck,i=d.ids[d.at];
 if(i==null)return empty(d.ids.length?'今回の復習はここまで':'復習する単語はありません',d.ids.length?`${d.ids.length}語のうち${d.passed}語を「覚えた」にしました。`:'覚えたい単語は単語帳で保存できます。',link('words','単語帳へ','outline')+' '+link('review','復習メニュー','primary'));
 const [w,m,t,f,n]=LEXICON[i];
 return `<div class="panel pad"><div class="between"><b class="over">${d.at+1} / ${d.ids.length} 語</b>${mark('w'+i)}</div><div class="flash">${modes(w)}<div>${gr(w)}</div><div class="readLine">${readingLine(spoken(w))}</div></div>
 ${d.flipped?`<div class="center"><h2>${m}</h2><p>${t}　${f}</p></div>${tip(n)}<div class="line center after">${btn('rate','もう一度','outline',0)}${btn('rate','覚えた','primary',1)}</div>`:`<div class="center">${btn('flip','意味を見る','primary')}</div>`}</div><p class="smallnote">「もう一度」は次の回に、「覚えた」は1日・3日・7日・14日・30日と間隔を広げて出題します。</p>`
}
function pairsUI(){
 const d=deck;
 if(d.done.length===4)return empty('4組そろいました！','同じ単語を原文の中でも探してみましょう。',btn('again','もう一度遊ぶ','primary'));
 return `<div class="panel pad"><div class="between"><h2>同じ意味のペアを選ぼう</h2><b>${d.done.length} / 4 組</b></div><div class="match">${[d.ids,d.right].map((a,j)=>`<div>${a.map(i=>btn('pair',j===0?gr(LEXICON[i][0]):LEXICON[i][1],'option '+(d.selected===i+':'+j?'picked':''),i+':'+j,d.done.includes(i)?'disabled':'')).join('')}</div>`).join('')}</div><div role="status">${d.hint||'左右の列から1枚ずつ押してください。'}</div></div>`
}
function orderUI(){
 const d=deck,r=READINGS[d.ids[d.at]];
 return `<div class="panel pad"><div class="between"><h3>${r.ref}</h3>${btn('otherphrase','別の一節','textBtn')}</div><p>${r.jp}</p>
 <div class="slots line">${d.done.map((k,j)=>btn('unpick',gr(r.words[k][0]),'option',j,d.complete?'disabled':'')).join('')||'原文の順に選びましょう。'}</div>
 <div class="line chips">${d.chips.map(k=>btn('choose',gr(r.words[k][0]),'option',k,d.done.includes(k)?'disabled':'')).join('')}</div>
 <div role="status" class="status">${d.hint}</div>
 ${d.complete?`${tip(r.guide)}<div class="between after">${link('passage/'+d.ids[d.at],r.grouped?'句に分けて読む':'一語ずつ読む','soft')}${btn('otherphrase','次の問題','primary')}</div>`:`<div class="between">${btn('givehint','ヒント','outline')}${btn('checkorder','答え合わせ','primary','',d.done.length!==r.words.length?'disabled':'')}</div>`}</div>`
}
function notify(msg){
 clearTimeout(toastTimer);const n=$('#toast');n.textContent=msg;n.classList.add('visible');toastTimer=setTimeout(()=>n.classList.remove('visible'),3900)
}
function show(title,content){
 modal.innerHTML=`<div class="between modalhead"><h2 id="modtitle">${title}</h2>${btn('close',ic('close',22),'circle','',titleAttr('閉じる'))}</div><div class="modalbody">${content}</div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function settings(){
 show('学習設定',`<h3>読み方の表示</h3>${tags(['tr','kana','ipa','gloss'])}
 <label class="setting"><input type="checkbox" id="big" ${S.opt.big?'checked':''}>大きい文字で読む</label><hr><h3>ニューラル音声の読み方</h3>
 ${Object.entries(modeNames).map(([v,t])=>`<label class="setting"><input type="radio" name="voice" value="${v}" ${S.opt.voice===v?'checked':''}><span class="settingName" data-era="${v}">${t}</span><span>${({cl:'アッティカ方言を参考にした学習音',ko:'ローマ帝政期の推定音',el:'現代標準ギリシア語式'})[v]}</span></label>`).join('')}
 <p class="smallnote">初期設定は「古典」です。金色は「コイネー」の目印です。選択中のボタンは深緑です。第1〜3課と文字表は古典で始まり、その場で聞き比べができます。ほかの画面では最後に選んだ発音を記憶します。</p>
 <div>${gr(READINGS[0].text)}${triple(READINGS[0].text)}${soundInfo}</div>
 <div class="between"><label for="rate">速さ　<span id="rateLabel">${S.opt.rate}倍</span></label>${btn('testVoice',ic('audio',18)+'試しに聞く','textBtn')}</div>
 <input id="rate" type="range" min="0.5" max="1.3" value="${S.opt.rate}" step="0.01"><p id="voiceStatus" role="status"></p>
 <hr><p class="smallnote">${localOK?'進捗・設定・保存した単語や自分の訳は、このブラウザに保存します。サイトの保存データを削除すると記録も消えます。':'ブラウザの保存機能が使えません。ページを閉じると記録が消えます。'}</p>
 <div class="right">${btn('close','完了','primary')}</div>`)
}
function help(){
 show('使い方・出典',`<h3>一語から始めてみましょう</h3>
 <p>第1課では λόγος を λο・γο・ς に分けて読みます。読み方がわかったら「聖書を読む」でヨハネによる福音書 1:1 を開き、同じ語を探しましょう。</p>
 <p>次は「逐語訳」をオフにして、動詞と主語を見つけます。自分の訳をメモして、解説と比べてください。各課は確認問題に全問正解し、結果を見ると修了です。誤答だけを解き直すこともできます。</p>
 <h3>発音の方針</h3>${introSounds()}
 <h3>底本と参考資料</h3><p>導入・中級実践編は Nestle 1904年版、初級実践編は Westcott &amp; Hort 1881年版の短い抜粋です。大文字・小文字と句読点は学習用に整えました。各読解の末尾から Bible Hub の本文と形態分析を参照できます。日本語はこの教材のための試訳です。出典表示のない練習文は作例です。</p>
 ${kySources()}${sourceTerms()}${pitchSources()}<ul class="sources">
 <li><a href="https://www.wrs.edu/assets/docs/Courses/Intermediate_Greek/Syntax_notes.pdf" target="_blank" rel="noopener">John A. Battle, Notes on Greek Syntax</a></li>
 <li><a href="https://biblicalelearning.org/wp-content/uploads/2019/12/MNTG_Textbook_Ch27_Conj_Adverbs_Clauses.pdf" target="_blank" rel="noopener">Ted Hildebrandt, Mastering New Testament Greek</a></li>
 <li><a href="https://www.ntgreek.org/pdf/conditional_sentences.pdf" target="_blank" rel="noopener">Greek Conditional Sentences</a></li>
 <li><a href="https://dwanethomas.com/wp-content/uploads/2018/08/Greek-Grammar-Machen.pdf" target="_blank" rel="noopener">J. G. Machen, New Testament Greek for Beginners</a></li>
 <li><a href="https://openlxx.org/listen/" target="_blank" rel="noopener">Open LXX, Hear the Greek</a>（帝政期の読みを設定する際の参照先。音声は本教材で独自に合成）</li>
 <li><a href="https://www.ling-phil.ox.ac.uk/files/amd_ocd_entries_4th_ed._2012.pdf#page=19" target="_blank" rel="noopener">Oxford Classical Dictionary, pronunciation, Greek</a></li>
 <li><a href="https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/7/103192/files/2024/08/Arvaniti-StandardModernGreek-1999.pdf" target="_blank" rel="noopener">Arvaniti, Standard Modern Greek</a></li>
 <li>ニューラル音声合成 <a href="https://github.com/OHF-Voice/piper1-gpl" target="_blank" rel="noopener">Piper</a> ／ <a href="https://huggingface.co/rhasspy/piper-voices/blob/main/hu/hu_HU/anna/medium/MODEL_CARD" target="_blank" rel="noopener">Anna</a>（古典）・<a href="https://huggingface.co/rhasspy/piper-voices/blob/main/el/el_GR/rapunzelina/medium/MODEL_CARD" target="_blank" rel="noopener">Rapunzelina</a>（コイネー・現代）。各モデルの音素を指定し、母音や韻律を教材向けに調整しました。</li>
 <li><a href="https://biblehub.com/text/john/1-1.htm" target="_blank" rel="noopener">Bible Hub, John 1:1 Greek Text Analysis</a></li>
 <li><a href="https://lrc.la.utexas.edu/eieol/ntgol/00" target="_blank" rel="noopener">Lehmann &amp; Slocum, New Testament Greek Online</a>（テキサス大学オースティン校）</li>
 <li><a href="https://pressbooks.pub/ancientgreek/" target="_blank" rel="noopener">Major &amp; Laughy, Ancient Greek for Everyone</a>（活用・統語の参照）</li>
 <li><a href="https://doi.org/10.1017/CBO9780511843815.020" target="_blank" rel="noopener">McLean, New Testament Greek</a>（分詞）</li>
 <li><a href="https://biblicalgreek.org/grammar/vocabulary-frequency-list/" target="_blank" rel="noopener">Biblical Greek, Vocabulary Frequency List</a></li>
 <li><a href="https://www.billmounce.com/greek-dictionary" target="_blank" rel="noopener">Mounce, Greek Dictionary</a></li></ul>
 <p class="smallnote">風景と挿絵は学習用の創作です。書体は <a href="fonts/Noto-license.txt">Noto Serif</a>・<a href="fonts/NotoCJK-license.txt">Noto Serif CJK</a> を使用しています。</p>`)
}
// Each pack contains whole MP3 clips in index order. Only fetch the requested
// packs, and select a single MP3 without re-encoding, including for slow replay.
const audioPacks=new Map(), clipUrls=new Map();
function fetchClip(key){
 const [name,offset,length]=soundFiles[key];
 if(!audioPacks.has(name)){
   const file=fetch('audio/'+name).then(r=>{
     if(!r.ok)throw Error('Audio pack unavailable');
     return r.blob()
   }).catch(err=>{audioPacks.delete(name);throw err});
   audioPacks.set(name,file);
 }
 return audioPacks.get(name).then(data=>{
   if(data.size<offset+length){audioPacks.delete(name);throw Error('Incomplete audio pack')}
   if(!clipUrls.has(key))clipUrls.set(key,URL.createObjectURL(data.slice(offset,offset+length,'audio/mpeg')));
   return clipUrls.get(key)
 })
}

function stopVoice(){
 if(!speech)return;
 clearTimeout(speech.timer);
 if(speech.label)speech.label.textContent='古典 → コイネー → 現代';
 if(speech.original)speech.btn.innerHTML=speech.original;
 speech.audio.pause();speech.btn.classList.remove('speaking');speech=null
}
function say(text,el,slow=false,selectedVoice=voice,queue=null,player=null){
 const same=speech?.btn===el;stopVoice();if(same)return;
 const id=clipId(text);if(id==null){notify('この語は表記のみです。');return}
 const key=selectedVoice+id, a=player||new Audio();
 el.classList.add('speaking');speech={btn:el,audio:a};
 if(queue){
  speech.label=el.parentElement.querySelector('small');
  speech.original=el.innerHTML;
  el.innerHTML=ic('pause',17)+'停止';
  speech.label.textContent=modeNames[selectedVoice]+'を再生中';
 }
 const end=()=>{if(speech?.audio!==a)return;
  if(queue?.length){speech.timer=setTimeout(()=>{if(speech?.audio===a){stopVoice();say(text,el,slow,queue[0],queue.slice(1),a)}},415)}
  else stopVoice()
 };
 const err=()=>{if(speech?.audio!==a)return;stopVoice();let msg='音声を読み込めません。通信状態を確認してから再生してください。';if(modal.open){let e=$('#voiceStatus');if(!e){e=document.createElement('p');e.id='voiceStatus';$('.modalbody').prepend(e)}e.textContent=msg}else notify(msg)};
 a.onended=end;a.onerror=err;
 const play=url=>{if(speech?.audio!==a)return;a.src=url;a.preservesPitch=true;a.playbackRate=Math.max(.5,S.opt.rate*(slow?.73:1));a.play().catch(err)};
 if(id===0)play('audio/'+key+'.mp3?v=neural1');
 else if(clipUrls.has(key))play(clipUrls.get(key));
 else fetchClip(key).then(play).catch(err)
}
function changeMode(v){
 voice=v;
 if(!((page==='lesson'||page==='together')&&idx<3||page==='alphabet'))S.opt.voice=v;
 store();render(false)
}
function render(top=true){
 shell();const fn={home,lessons,lesson,read,passage,alphabet,grammar,words,saved,review,game,forms:formScreen,corpus:corpusScreen,guide:guideScreen,dictionary:dictionaryScreen,pitch:pitchScreen,together:kyScreen,listen:listenScreen}[page]||home;
 if(speech&&!modal.open)stopVoice();const restore=!top&&keepDisclosure();
 main.innerHTML=fn();
 // Warm the audio for the current lesson or passage during reading time.
 if(page==='listen'||page==='together'||page==='lesson'||page==='passage'||page==='alphabet'||page==='game'){
   const text=main.querySelector('[data-sample]')?.dataset.sample;
   const id=text&&clipId(text);
   if(id&&soundFiles[voice+id])fetchClip(voice+id).catch(()=>{});
 }if(restore)restore();if(!localOK)main.insertAdjacentHTML('afterbegin','<p class="tip">端末への保存はオフです。今回の学習中のみ記録します。</p>');
 document.title=(page==='home'?'新約聖書ギリシア語入門':$('main h1')?.textContent||'学習')+' ｜ Logos';
 if(top){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function route(){
 stopVoice();modal.close();const [k,v]=location.hash.substring(1).split('/');
 if(k==='main'){main.focus();if(page)return}

 page=['home','lessons','lesson','read','passage','alphabet','grammar','words','saved','review','game','pitch','guide','forms','dictionary','corpus','together','listen'].includes(k)?k:'home';
 idx=page==='read'&&v==null?1:cl(v,page==='read'||page==='lessons'?3:page==='pitch'?4:page==='listen'?hearSets.length:(page==='lesson'||page==='together')?LESSONS.length:READINGS.length);voice=(page==='lesson'||page==='together')&&idx<3||page==='alphabet'?'cl':S.opt.voice;wordAt=-1;showAns=false;sub=0;activeQuiz=null;deck=null;
 if(page==='game')startDeck([...games.map(x=>x[0]),'saved'].includes(v)?v:'cards');
 today=((dateNo()-S.first)%42+42)%42;render()
}
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-act]');if(!b)return;
 const {act,val:v}=b.dataset,i=+v,d=deck;
 switch(act){
 case 'close':modal.close();break;
 case 'help':help();break;
 case 'settings':settings();break;
 case 'pronHelp':show('表記と発音の見方',`${triple('Ἐν ἀρχῇ ἦν ὁ λόγος.')}${introSounds()}${btn('settings','学習設定','soft')}`);break;
 case 'mark':{
 const had=S.saved.includes(v);S.saved=had?S.saved.filter(t=>t!==v):[v,...S.saved];store();
 $$('[data-act="mark"]').filter(el=>el.dataset.val===v).forEach(el=>el.outerHTML=mark(v));if(page==='saved')render(false);
 if(!modal.open)notify(had?'保存を解除しました':'しおりに保存しました');break}
 case 'shuffle':today=(today+1)%42;render(false);break;
 case 'testVoice':say(READINGS[0].text,b,false,S.opt.voice);break;
 case 'mask':{const el=b.closest('.analysisMap'),off=el.classList.toggle('masked');b.textContent=off?'説明を表示':'説明を隠す';b.setAttribute('aria-pressed',String(off));break}
 case 'quickTable':show(FORMS[i][0],'<p class="muted">語形を押すと音が出ます。閉じるとレッスンに戻ります。</p>'+fullTable(i,true));break;
 case 'listen':case 'slow':say(v,b,act==='slow');break;
 case 'series':say(v,b,false,'cl',['ko','el']);break;
 case 'compare':say(v,b,false,b.dataset.voice);break;
 case 'mode':{
 const sample=b.dataset.sample,inModal=modal.open;
 if(speech?.btn===b){stopVoice();break}
 const pos=[...(inModal?modal:main).querySelectorAll('.modes')].indexOf(b.closest('.modes'));
 if(v!==voice){changeMode(v);if(inModal){
 const e=modal.querySelector('.example');if(e){e.querySelector('.modes').outerHTML=modes(sample);e.querySelector('.readLine').innerHTML=readingLine(spoken(sample));const pb=modal.querySelector('.partsblock');if(pb)pb.innerHTML=breakDown(sample)}
 }}
 const fresh=(inModal?modal:main).querySelectorAll('.modes')[pos]?.querySelector('[data-val="'+v+'"]');
 if(fresh)fresh.focus({preventScroll:true});if(sample)say(sample,fresh||b);break}
 case 'toggle':S.opt[v]=!S.opt[v];store();render(false);if(modal.open)settings();break;
 case 'step':sub=0;activeQuiz=null;S.step[idx]=i;render();break;
 case 'pickpart':sub=i;render(false);break;
 case 'switchParts':b.closest('.partsblock').innerHTML=breakDown(v,b.dataset.mode==='parts'?'letters':'parts');break;
 case 'token':wordAt=wordAt===i?-1:i;render(false);break;
 case 'reveal':showAns=!showAns;render(false);break;
 case 'define':define(i);break;
 case 'clear':filterBy=searchQuery='';render(false);break;
 case 'letter':sub=i;$('.abcDetail').outerHTML=abcDetail(i);$$('.letter').forEach((el,n)=>el.setAttribute('aria-pressed',n===i));if($('.abcDetail').getBoundingClientRect().bottom<80)$('.abcDetail').scrollIntoView({block:'center'});break;
 case 'gram':{const w=v.replace(/[()]/g,'');show('語形の読み方',exBox(w,'')+`<div class="partsblock">${breakDown(w)}</div>`);break}
 case 'startread':startQuiz(['r'+idx],'read'+idx);render(false);$('.quiz').scrollIntoView({block:'center'});break;
 case 'answer':answer(i);break;
 case 'advance':advance();break;
 case 'retry':case 'retryall':startQuiz(act==='retry'?activeQuiz.wrong:activeQuiz.keys,activeQuiz.id);render(page!=='passage');break;
 case 'flip':d.flipped=true;render(false);break;
 case 'rate':{
 const n=d.ids[d.at],level=i?Math.min(5,(S.seen[n]?.level||0)+1):0;
 S.seen[n]={level,due:dateNo()+[0,1,3,7,14,30][level]};d.passed+=i;d.flipped=false;d.at++;store(true);render(false);break}
 case 'pair':{
 if(!d.selected||v.split(':')[1]===d.selected.split(':')[1]){d.selected=v;d.hint='もう一方の列からペアを選びましょう。'}
 else{
 const id=+v.split(':')[0];
 if(id===+d.selected.split(':')[0]){d.done.push(id);d.hint=LEXICON[id][0]+'　'+LEXICON[id][1]+'　正解です！';store(true)}
 else d.hint='違う組み合わせです。もう一度選んでみましょう。';
 d.selected=null}render(false);break}
 case 'again':startDeck(d.type);render();break;
 case 'otherphrase':d.at=(d.at+1)%d.ids.length;newPhrase();render(false);break;
 case 'unpick':d.done.splice(i,1);d.hint='';render(false);break;
 case 'choose':d.done.push(i);d.hint='';render(false);break;
 case 'givehint':case 'checkorder':{
 const ws=READINGS[d.ids[d.at]].words.map(x=>x[0]),at=ws.findIndex((w,j)=>w!==ws[d.done[j]]);
 if(at<0){d.complete=true;d.hint='正解です！　'+READINGS[d.ids[d.at]].text;store(true)}
 else d.hint=act==='givehint'?`${at+1}番目は ${ws[at]} です。`:`${at+1}番目から見直しましょう。選んだ語を押すと元に戻せます。`;
 render(false);break}
 }
});
document.addEventListener('input',e=>{
 const x=e.target;
 if(x.id==='myNote'){S.notes[idx]=x.value;store(true);$('#noteStatus').textContent=localOK?'保存済み':'保存できません'}
 if(x.id==='search'){searchQuery=x.value;$('#results').innerHTML=results()}
 if(x.id==='category'){filterBy=x.value;$('#results').innerHTML=results()}
 if(x.id==='convert')$('#converted').innerHTML=convert(x.value);
 if(x.id==='rate'){S.opt.rate=+x.value;if(speech)speech.audio.playbackRate=S.opt.rate;$('#rateLabel').textContent=x.value+'倍';store()}
 if(x.name==='voice'){stopVoice();S.opt.voice=x.value;changeMode(x.value);$('#voiceStatus').textContent=''}
 if(x.id==='big'){S.opt.big=x.checked;store();render(false)}
});
modal.addEventListener('close',stopVoice);
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX!==0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',stopVoice);

route();
