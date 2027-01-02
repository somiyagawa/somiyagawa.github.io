
'use strict';
const {lessons:less,sounds,grammar,listen,words,sims}=DATA;
const $=(selector,base=document)=>base.querySelector(selector), $$=(selector,base=document)=>[...base.querySelectorAll(selector)];
const paths={
 arrowLeft:'M20 12H4m7-7-7 7 7 7',
 arrowRight:'M4 12h16m-7-7 7 7-7 7',
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 sound:'M3 10v4m4-8v12m5-16v20m5-15v10m4-7v4',
 cards:'M4 6H2v15h16v-2M6 3h16v13H6ZM10 8h8m-8 4h5',
 vocab:'M6 3h14v18H6q-2 0-2-2V5q0-2 2-2ZM8 3v18m4-13h5m-5 4h3',
 review:'M3 11a9 9 0 1 1 2 7M3 4v7h7m2-4v5l3 2',
 mark:'M5.5 4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v17L12 16l-6.5 5Z',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.7 7.3l-3 6.4-6.4 3 3-6.4Z',
 mic:'M9 5a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8',
 check:'M5 12l4 4L19 6',close:'M6 6l12 12M6 18 18 6',
 plus:'M12 5v14M5 12h14',
 chat:'M20 15a3 3 0 0 1-3 3H9l-5 3v-6a6 6 0 0 1-1-3V8q0-4 4-4h10q4 0 4 4v4q0 2-1 3ZM8 9h8m-8 4h5',
 play:'M6 4q0-1.3 1.3-.6L21 11.2q1 .8 0 1.6L7.3 20.6Q6 21.3 6 20Z',
 stop:'M5 5h14v14H5Z',
 speaker:'M3 9v6h4l5 4V5L7 9ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 turtle:'M3 15a7 7 0 1 1 14 0H3Zm14-3 2-2c2-1 4 .5 3 3l-5 2M3 15l-2-1m6 1-1 3h3l1-3m3 0 1 3h2v-3',
 bulb:'M9 17v-1.5C9 14 5.5 12 5.5 8A6.5 6.5 0 0 1 18.5 8c0 4-3.5 6-3.5 7.5V17ZM10 20h4m-3 2h2',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
 sunrise:'M2 18h20M5 21h14M6 16a6 6 0 0 1 12 0M12 4v3M3.6 7.5l2.1 2.1m12.6 0 2-2M1 13l2 .5m18 0 2-.5',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
 search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
 phones:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v7H5q-2 0-2-2Zm18 0h-4v7h2q2 0 2-2Z',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9m-4 0h4v4',
 copy:'M9 8h11v13H9ZM5 16H3V3h11v2',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.5',
 note:'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M10 11l9-9 3 3-9 9-4 1Z',
 shuffle:'M3 5h2q4 0 7 7t7 7h2M3 19h2q2 0 4.5-3.5M14 8.5Q16 5 19 5h2m-3-3 3 3-3 3m0 8 3 3-3 3',
};
const ic=(id,s=20,fill=false)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill||['play','stop'].includes(id)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[id]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pad=i=>String(i).padStart(2,'0');
const main=$('#main'),modal=$('#modal'), storageKey="masri.so.v1";
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);
const mix=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]}return b};
let state={stars:[],levels:{},seen:{},done:[],sounds:[],grammar:[],sims:[],days:[],notes:{},current:null,voice:''};
let persistent=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{persistent=false}
function save(studied=false){
 if(studied&&!state.days.includes(day()))state.days.push(day());
 try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{persistent=false;toast('このブラウザでは学習記録を保存できません。')}
}
let timer;
function toast(t){let e=$('#toast');if(modal.open)modal.append(e);else document.body.append(e);e.hidden=false;e.textContent=t;clearTimeout(timer);timer=setTimeout(()=>e.hidden=true,3800)}
const groups=Object.keys(words);
const phrases=less.flatMap((l,i)=>l.cards.map((c,j)=>({...c,id:'p'+i+'-'+j,group:i,tag:l.title})));
const vocabularyCards=()=>groups.flatMap((g,i)=>words[g].map(([ar,lat,ja,memo],j)=>({ar,lat,ja,memo,group:i,id:'w'+i+'-'+j,tag:g})));
const vocab=vocabularyCards();
function restoreStudyIndex(data){
 // Only the starter grammar and word lists were deferred. Preserve added
 // chapters, archaeology, and the array identities referenced by other views.
 Object.assign(words,data.words);
 grammar.splice(0,data.grammar.length,...data.grammar);
 usageCards.splice(0,usageCards.length,...grammarCards(grammar));
 vocab.splice(0,vocab.length,...vocabularyCards());
 all.splice(0,all.length,...phrases,...vocab,...usageCards,...formCards);
}
const all=[...phrases,...vocab,...usageCards,...formCards],get=id=>{const c=all.find(x=>x.id===id);return page==="quest"?c:genderCard(c)};
// GenderData contains reviewed, complete variants; no automatic inflection.
function genderCard(c,selected){
 if(!c||typeof GenderData==='undefined')return c;
 const item=GenderData[c.id],fixed=GenderFixed[c.id];
 if(fixed)return {...c,voice:'cairo-'+fixed,genderLabel:'固定の男性役'};
 if(!item)return c;
 selected??=item.kind==='recipient'?item.base:state.voice==='cairo-f'?'f':'m';
 // Always start from the original card, including when a modal or review holds a switched copy.
 const [i,j]=c.id.slice(1).split('-'),base={...c,...DATA.lessons[i].cards[j]};
 delete base.voice;delete base.genderLabel;
 const label=item.kind==='speaker'?(selected==='f'?'女性話者':'男性話者'):(selected==='f'?'女性への発話':'男性への発話');
 if(selected===item.base)return {...base,genderLabel:label,...(item.kind==='speaker'?{voice:'cairo-'+selected}:{})};
 return {...base,...item.variant,genderLabel:label,...(item.kind==='speaker'?{voice:'cairo-'+selected}:{})}
}
function genderVoice(c){
 if(c?.voice)return c.voice;
 if(c?.recipientExample)return '';
 if(typeof GenderData==='undefined'||!c?.lat)return '';
 // Fixed examples and games retain their original grammatical gender, independently of the selector.
 const entry=GenderData[c.id];
 if(entry?.kind==='speaker')return 'cairo-'+(c.lat===entry.variant.lat?(entry.base==='m'?'f':'m'):entry.base);
 if(GenderFixed[c.id])return 'cairo-'+GenderFixed[c.id];
 if(c.lat==='ḥāsis inn fīh farʔ.'||c.lat==='aywa, ana rāhib hina.')return 'cairo-m';
 // Other fixed full-sentence displays (such as listening questions) keep matching audio.
 if(c.lat.includes(' '))for(const [id,v] of Object.entries(GenderData)){
  if(v.kind!=='speaker')continue;
  if(c.lat===v.variant.lat)return 'cairo-'+(v.base==='m'?'f':'m');
  const [i,j]=id.slice(1).split('-');
  if(c.lat===DATA.lessons[i].cards[j].lat)return 'cairo-'+v.base;
 }
 return '';
}
function recipientSex(c){
 const label=c?.genderLabel||'',ja=c?.ja||'';
 if(label==='女性への発話'||/（女性(?:に|へ)/.test(ja))return 'f';
 if(label==='男性への発話'||/（男性(?:に|へ)/.test(ja))return 'm';
 return '';
}
function rolePerson(sex,role,live=false){
 return `<span class="rolePerson role-${sex}" ${live?'data-live-speaker="1"':''}><span class="roleSymbol" aria-hidden="true">${sex==='f'?'♀':'♂'}</span><span class="roleName">${sex==='f'?'女性':'男性'}</span><small>${role}</small></span>`;
}
function roleFlow(c,sex=recipientSex(c)){
 if(!sex)return '';
 const fixed=genderVoice(c),speaker=(fixed||currentVoice())==='cairo-f'?'f':'m';
 const label=(sex==='m'?'男性':'女性')+(/[?？]/.test(c.lat||'')?'に聞く':'に話す');
 return `<div class="roleFlow"><b class="roleCaption">${label}</b><div class="roleDirection" dir="ltr" role="group" aria-label="左が聞き手、右が話者。右から左へ">${rolePerson(sex,'聞き手')}<span class="roleArrow" aria-hidden="true">←</span>${rolePerson(speaker,'話者',!fixed)}</div></div>`;
}
const genderTag=c=>recipientSex(c)?roleFlow(c):c.genderLabel?`<p class="genderTag">${esc(c.genderLabel)}${c.genderLabel.startsWith('固定')?'':'（切替対応）'}</p>`:'';
function recipientForms(c){
 if(typeof GenderData==='undefined'||GenderData[c?.id]?.kind!=='recipient')return [];
 return ['m','f'].map(sex=>({...genderCard(c,sex),recipientExample:true}));
}
function recipientComparison(c,mode='major',active=true,showJa=true){
 const forms=recipientForms(c);if(!forms.length)return '';
 return `<section class="recipientCompare" aria-label="聞き手の男女別例文"><p class="recipientHint">右が話者、左が聞き手。男性向け・女性向けの順に比べましょう。</p>${forms.map((form, i)=>`<div class="recipientExample">${roleFlow(form,i?'f':'m')}${lineWords(form,mode,active)}${showJa?`<p class="recipientTranslation">${esc(form.ja)}</p>`:''}${controls(form)}</div>`).join('')}</section>`;
}
const due=()=>window.MasriBoot?.light?Object.values(state.levels).filter(x=>x?.due<=day()):all.filter(c=>state.levels[c.id]?.due<=day());
const initialPacks=window.MasriClips?.items;
function restoreMasriData(full){
 if(typeof applyTravel415==='function')applyTravel415(full);
 if(typeof applyVisit416==='function')applyVisit416(full);
 if(typeof applyTravel417==='function')applyTravel417(full);
 if(typeof applyVisit419==='function')applyVisit419(full);
 if(typeof applyTravel420==='function')applyTravel420(full);
 if(typeof applyVisit421==='function')applyVisit421(full);
 if(typeof applyTravel422==='function')applyTravel422(full);
 if(typeof applyVisit423==='function')applyVisit423(full);
 if(typeof applyTravel424==='function')applyTravel424(full);
 if(typeof applyVisit425==='function')applyVisit425(full);
 if(typeof applyTravel426==='function')applyTravel426(full);
 if(typeof applyVisit427==='function')applyVisit427(full);
 if(typeof applyTravel428==='function')applyTravel428(full);
 if(typeof applyVisit429==='function')applyVisit429(full);
 if(typeof applyTravel430==='function')applyTravel430(full);
 if(typeof applyVisit431==='function')applyVisit431(full);
 if(typeof applyTravel432==='function')applyTravel432(full);
 if(typeof applyVisit433==='function')applyVisit433(full);
 if(typeof applyTravel434==='function')applyTravel434(full);
 if(typeof applyVisit435==='function')applyVisit435(full);
 if(typeof applyTravel436==='function')applyTravel436(full);
 if(typeof applyVisit437==='function')applyVisit437(full);
 if(typeof applyTravel438==='function')applyTravel438(full);
 if(typeof applyVisit439==='function')applyVisit439(full);
 if(typeof applyTravel440==='function')applyTravel440(full);
 if(typeof applyVisit441==='function')applyVisit441(full);
 if(typeof applyTravel442==='function')applyTravel442(full);
 if(typeof applyVisit443==='function')applyVisit443(full);
 // Keep the array references held by Talk, existing cards and practice sessions.
 const early=window.DATA;
 if(early!==full){
  for(const key of ['lessons','dialogues','sounds'])early[key].splice(0,early[key].length,...full[key]);
 }
 if(initialPacks)Object.assign(initialPacks,window.MasriClips.items);
 phrases.splice(0,phrases.length,...less.flatMap((l,i)=>l.cards.map((c,j)=>({...c,id:'p'+i+'-'+j,group:i,tag:l.title}))));
 all.splice(0,all.length,...phrases,...vocab,...usageCards,...formCards);
}
let launchToken=0;
const phrase=(i,j)=>get(`p${i}-${j}`);
let page='',idx=0,sub=0,session=null,query='',category=-1,starOnly=false,dailyIndex=0,attempt,simStep=0,simFails=0;
const nav=[['home','home','ホーム'],['talk','mic','会話'],['sounds','sound','発音'],['grammar','book','文法'],['words','cards','単語帳'],['review','review','復習'],['quest','target','ゲーム']];
const logo=`<a class="logo" href="#home" aria-label="Masri ホーム"><img src="assets/mark.svg" width="47" height="47" alt="">Masri<span dir="rtl" lang="ar">مصري</span></a>`;
document.addEventListener('click',e=>{
 const menu=$('.soundMenu[open]');
 if(menu&&!menu.contains(e.target))menu.open=false;
 const refs=$('.g-reference[open]');if(refs&&!refs.contains(e.target))refs.open=false;
});
document.addEventListener('keydown',e=>{
 const menu=$('.soundMenu[open]');
 if(menu&&e.key==='Escape'){menu.open=false;$('summary',menu).focus()}
 const refs=$('.g-reference[open]');if(refs&&e.key==='Escape'){refs.open=false;$('summary',refs).focus()}
});
function header(){
 const a=({time:'home',islam:'home',vocab:'words',morph:'grammar',lesson:'home',dig:'home',diglisten:'sounds',copticlisten:'sounds',coptic:'home',travel:'home',travellisten:'sounds',nubia:'talk',sim:'talk',listen:'sounds',train:'review',forms:'grammar',verbs:'grammar',plurals:'words',numbers:'grammar',adjectives:'grammar',levels:'grammar',letters:'sounds'})[page]||page;
 $('#header').innerHTML=`<div class="wrap head">${logo}<nav>${nav.map(([key,id,title])=>`<a href="#${key}" ${a===key?'aria-current="page"':''}>${ic(id,20)}${title}${key==='review'&&due().length?`<span class="count">${due().length}</span>`:''}</a>`).join('')}</nav><div class="tools">${voiceDock()}<a title="教材目次" aria-label="教材目次" class="fieldLink ${page==='catalog'?'active':''}" href="#catalog">${ic('list')}目次</a><a href="#saved" aria-label="保存したカード" class="icon ${page==='saved'?'active':''}" title="保存したカード">${ic('mark',22,page==='saved')}</a><button class="avatar" data-act="profile" title="学習記録・音声設定" aria-label="宮川先生の学習記録と音声設定">SM</button></div></div>`;
 $('#footer').innerHTML=`<div class="wrap foot"><span>Masri　/　宮川創のフィールドノート</span><div class="line"><button data-act="guide">使い方と参考資料</button><button data-act="profile">学習記録・音声設定</button></div></div>`
}
const btn=(action,label,style='primary',other='')=>`<button class="${style}" data-act="${action}" ${other}>${label}</button>`;
const link=(to,label,style='primary')=>`<a class="${style}" href="#${to}">${label}</a>`;
const tab=(to,label,yes)=>link(to,label,'chip '+(yes?'on':''));
const pic=i=>less[i]?.series==='dig'?'<img class="spot digSpot" src="assets/met-09.184.707-b.jpg" alt="">':`<img loading="lazy" decoding="async" class="spot" src="assets/${i>=11?"cairo":"spot"+i}.webp" alt="">`;
const bar=(a,b)=>`<div class="meter" role="progressbar" aria-label="進捗" aria-valuenow="${a}" aria-valuemin="0" aria-valuemax="${b}"><i style="width:${100*a/b}%"></i></div>`;
const ar=(text,cls='')=>`<bdi class="arab ${cls}" lang="ar-EG" dir="rtl">${text}</bdi>`;
const mark=c=>`<button class="icon star ${state.stars.includes(c.id)?'saved':''}" data-act="star" data-id="${c.id}" aria-pressed="${state.stars.includes(c.id)}" title="保存・解除" aria-label="カードを保存">${ic('mark',22,state.stars.includes(c.id))}</button>`;
const sound=(c,slow=false,full=false)=>btn('play',ic(slow?'turtle':'speaker',full?20:22)+(full?(slow?'ゆっくり':'発音を聞く'):''),`voice ${full?'soft':'icon'} ${slow?'slow':''}`,`data-ar="${esc(c.ar)}" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}" data-rate="${slow?0.68:1}" aria-label="${esc(c.lat)} を${slow?'ゆっくり':''}再生" title="${slow?'ゆっくり・0.68倍':'通常速度'}"`);
// Local two-button selector next to playback; the same state drives the current lesson.
function inlineVoicePicker(c,history=false,role=null){
 const reviewed=c?.genderLabel&&!c.genderLabel.startsWith('固定')&&GenderData[c.id];
 const fixed=role?'':genderVoice(c);
 const glyph=id=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${id==='cairo-f'?'<circle cx="12" cy="8" r="5.5"/><path d="M12 13.5v9M8 19h8"/>':'<circle cx="9" cy="15" r="5.5"/><path d="m13 11 8-8m-7 0h7v7"/>'}</svg>`;
 const name=id=>id==='cairo-f'?'女声':'男声';
 if(history||(!reviewed&&fixed)||(reviewed?.kind==='recipient'&&c.voice)||c?.genderLabel?.startsWith('固定')){
  return fixed?`<span class="nearVoiceFixed" title="この例文の役・語形に合わせた固定音声">${glyph(fixed)}${name(fixed)}・固定</span>`:'';
 }
 const selected=role?.voice||currentVoice();
 const kind=role?role.name:reviewed?.kind==='recipient'||recipientSex(c)?'話者の声':reviewed?'話者の男女形':'音声のみ';
 const hint=role?'この役の声と、話し手・聞き手に応じた語形を切り替えます。':reviewed?.kind==='recipient'||recipientSex(c)?'話者の声だけ切り替えます。聞き手の男女形は独立しています。':reviewed?'例文・逐語4段・音声の男女を一緒に切り替えます。':'この例文は音声のみ切替。語形が共通、または男女の対照形は未校訂です。';
 return `<div class="nearVoice" role="group" aria-label="女声・男声の切替：${kind}" title="${hint}"><span class="nearVoiceLabel">${kind}</span><div class="nearVoiceButtons">${['cairo-f','cairo-m'].map(id=>btn(role?'sceneVoice':'pickVoice',glyph(id)+`<span>${name(id)}</span>`,'nearVoiceBtn '+(id===selected?'sel':''),`${role?'data-role="'+role.i+'" ':''}data-id="${id}" aria-label="${role?role.name+'を':''}${name(id)}に切替" aria-pressed="${id===selected}"`)).join('')}</div></div>`;
}
const controls=c=>c.sceneRole!=null?MasriScenes.controls(c):`<div class="line middle">${sound(c,false,true)}${sound(c,true,true)}${inlineVoicePicker(c)}</div>`;
const memory=(s,label='覚え方')=>`<div class="memory"><h4>${ic('bulb',19)}${label}</h4>${s}</div>`;
const noteBox=(s)=>`<div class="notebox">${s}</div>`;
const moduleCredit='TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）';
const ext=(url,txt)=>{
 const attrs='target="_blank" rel="noreferrer noopener"';
 if(!/^https:\/\/(?:www\.)?coelang\.tufs\.ac\.jp\//.test(url))return `<a href="${url}" ${attrs}>${txt}</a>`;
 const topic=txt.replace(moduleCredit,'').replace(/^(?:東京外国語大学|東外大|TUFS)(?:の?言語モジュール)?/,'').replace(/^[\s・：·｜]+/,'');
 const label=topic?' ｜ '+topic:'';
 return `<a class="tufs-link" href="${url}" ${attrs} aria-label="${moduleCredit}${esc(label)}"><span class="tufs-credit">${moduleCredit}${topic?' ｜ ':''}</span>${topic}</a>`;
};
const head=(small,t,desc,right='')=>`<div class="sectionhead"><div><div class="over">${small}</div><h1>${t}</h1><p>${desc}</p></div>${right}</div>`;
function realClip(c){
 const clips={'p0-0':[1,'男性に「元気？」と尋ねる会話'],'p0-1':[2,'女性に「元気？」と尋ねる会話'],'p1-0':[3,'名前の言い方'],'p0-6':[4,'丁寧な呼びかけ'],'p6-0':[5,'出身の尋ね方'],'p7-5':[7,'1 から 10 までの数え方']};
 const pair=clips[c.id];return pair?link('listen/'+pair[0],ic('phones',17)+(page==='home'?'会話の録音を聞く':pair[1]+'を聞く'),'textbtn recordingLink'):''
}
function lead(title,icon){return `<h2 class="lead">${ic(icon,25)}${title}</h2>`}
function listLessons(nubia){
 const set=nubia==='coptic'?less.map((l,i)=>i).filter(i=>less[i].series==='coptic'):nubia?[8,9,10]:[0,1,2,3,4,5,6,7],n=set.filter(i=>state.done.includes(i)).length;
 return `<section id="lessons"><div class="sectionrow">${lead(nubia==='coptic'?'コプト正教会・修道院訪問編':nubia?'ノビーン語調査編':'場面別レッスン','book')}<div class="line progress">${bar(n,set.length)}<b>${n} / ${set.length}</b> 完了</div></div><div class="stack">${set.map(i=>{
 let l=less[i],done=state.done.includes(i),j=state.seen[i]||0;
 return `<a class="lesson panel" href="#lesson/${i}/${done?0:j}">${pic(i)}<div class="lessoninfo"><div class="metadata"><span class="over">${sceneName(i)}</span><span>${done?'学習済み':j?'続きから ・ '+(j+1)+' / '+l.cards.length:l.cards.length+'フレーズ'}</span></div><h3>${l.title}</h3><p>${l.goal.replace(/。$/,'')}</p></div><span class="start ${done?'checked':''}">${ic(done?'check':'play',done?20:15)}</span></a>`}).join('')}</div></section>`
}
function daily(nubia=false){
 const cards=(nubia?[phrase(8,0),phrase(9,0),phrase(10,0)]:[phrase(0,0),phrase(4,4),phrase(2,0),phrase(5,0),phrase(3,3)]);
 if(!nubia){
  if(!Number.isInteger(state.began)){state.began=day();save()}
  const offset=Math.max(0,day()-state.began)%cards.length;
  cards.push(...cards.splice(0,offset))
 }
 const c=cards[dailyIndex%cards.length];
 return `<div class="dailyhead">${lead(nubia?'調査のひとこと':'今日のフレーズ',nubia?'mic':'sun')}${mark(c)}</div>
 <div class="dailytext">${recipientComparison(c,"dailywords",true)||genderTag(c)+lineWords(c,"dailywords",true)+`<div class="dailyja">${c.ja}</div>`+controls(c)}${link('voices',ic('speaker',15)+'<span class="voiceStatus">'+voiceLabel()+'</span>','textbtn dailyVoice')}${realClip(c)}</div>
 ${memory(c.memo,'先生のヒント')}<div class="dots">${cards.map((v,i)=>btn('today','',i===dailyIndex?'dot sel':'dot',`data-i="${i}" aria-label="${i+1}枚目のフレーズ" aria-pressed="${i===dailyIndex}"`)).join('')}</div>`
}
function home(nubia=false){
 let i=nubia?8:0,j=0;
 if(state.current!=null&&(nubia?state.current>=8&&state.current<11:state.current<8)&&!state.done.includes(state.current)){i=state.current;j=state.seen[i]||0}else if(state.done.includes(i)){let x=less.findIndex((l,k)=>(nubia?k>=8&&k<11:k<8)&&!state.done.includes(k)); if(x>=0)i=x}
 let again=state.current===i&&!state.done.includes(i);
 let top=nubia?`${ic('pin',18)} アスワン　/　フィールドワーク実習`:`<span class="welcome" lang="ar" dir="rtl">أهلاً وسهلاً</span><span class="dash"></span>ようこそ`;
 return `<section class="hero ${nubia?'aswan':''}"><div class="heroText"><div class="kicker">${top}</div><h1>${nubia?'ノビーン語の聞き取り':'エジプト・アラビア語'}</h1><p>${nubia?'アラビア語で問いかけ、呼び名・語形・声調を記録する。':'入門から上級まで。言語調査の現場で使うカイロ方言。'}</p>
 <div class="line">${link(nubia?'talk':`lesson/${i}/${j}`,ic(nubia?'mic':'play',17)+(nubia?'音声で会話する':again?'会話の続き':'入門会話を始める'))}${link(nubia?'home':'grammar',ic('book',20)+(nubia?'入門会話に戻る':'文法を学ぶ'),'secondary')}</div></div></section>
 ${nubia?'':MasriReference.hub(true)+homeStages()}
 <div class="columns homecols"><div>${listLessons(nubia)}
 ${nubia?`<div class="space"></div>${lead('調査のリハーサル','chat')}<a class="outline" href="#time/2">調査に使える時間を相談する</a>${simLinks()}<div class="space"></div>${noteBox('この実習ではカイロ口語を調査の媒介語として使います。ヌビア諸語を一括りにせず、ノビーン語とケンジ語（マットキ）を区別します。アスワンの現地アラビア語には、ここで学ぶ発音や語形と異なるものもあります。')}`:`<a class="trip" href="#nubia"><span class="over">ASWAN</span><h3>ノビーン語調査編</h3><p>聞き取りの実習へ</p></a>`}</div>
 <aside class="stack"><section id="daily" class="panel">${daily(nubia)}</section>
 ${nubia?`<div class="panel sidebox">${lead(nubia?'調査の準備':'練習メニュー','target')}
 ${[['levels','レベル別に学ぶ','compass'],['letters','アラビア文字28字','note'],['talk','音声ロールプレイ','mic'],['grammar','文法の目次　'+grammar.length+'課','book'],['words','単語帳　'+vocab.length+'語','vocab'],['forms','人称別の活用表','list'],['verbs','動詞活用一覧','book'],['plurals','不規則複数形','vocab'],['adjectives','不規則形容詞','book'],['numbers','数の数え方','list'],[nubia?'lesson/2/0':'sim/0',nubia?'録音と同意を確認':'調査のリハーサル',nubia?'mic':'chat'],['voices','カイロ口語の声を選ぶ','speaker'],['listen','録音で聞き取り','phones'],['field','現地フレーズを探す','map']].map(([k,t,id])=>link(k,ic(id)+t,'sidelink')).join('')}</div>`:''}
 ${nubia?`<div class="panel sidebox"><h3>声調と長さを分けて記す</h3><p>同じ語を単独形と文中で聞き、音の高さと母音の長さを別々の欄に。単数・複数を替えると、語幹の声調も変わり得ます。比較するときは数をそろえましょう。</p>${btn('guide','参考資料を読む','textbtn')}</div>`:''}</aside></div><section class="questHome"><div><h2>Masri フィールドゲーム</h2><p>音声の札合わせ、絵札ゲーム、3Dの街での会話</p><a class="pgLink" href="#vocab">単語の絵札・音声ゲーム</a>　<a class="pgLink" href="#morph">活用・名詞のゲーム</a>　<a class="pgLink" href="#grammar/games/${chapterId(resumeGrammar())}">文法テスト・暗記ゲーム</a>　<a class="pgLink" href="#quest/pictures">絵で覚えるカイロ口語</a></div><a href="#quest" class="qBtn gold">ゲームで学ぶ</a></section>`;
}


function viewCard(c,showJa=true){
 const active=!modal.open&&page!=='field'&&page!=='words'&&page!=='saved'?true:'audio';
 const pair=recipientComparison(c,'major',active,showJa);
 if(pair)return `<div class="cardtext">${pair}${active===true?readingButtons():''}</div>`;
 return `<div class="cardtext">${genderTag(c)}${lineWords(c,'major',!modal.open&&page!=='field'&&page!=='words'&&page!=='saved'?true:'audio')}${c.ipa?`<div class="ipa">${c.ipa}</div>`:''}${c.wg&&showJa?`<h3>${c.ja}</h3>`:''}${controls(c)}${!modal.open&&page!=='field'&&page!=='words'&&page!=='saved'?readingButtons():''}</div>`}
function examples(arr){return `<div class="exlist">${arr.map(c=>`<div class="example"><div class="grow">${genderTag(c)}${lineWords(c,'exwords',page==='grammar'||page==='sounds'?true:'audio')}${c.ipa?`<div class="ipa">${c.ipa}</div>`:''}${c.wg?`<p>${c.ja}</p>`:''}</div><div class="line">${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div></div>`).join('')}</div>`}
function recorder(){
 return `<div class="recorder">${btn("record",ic("mic",18)+"自分の発音を録る","outline")}<small>最長15秒。この画面を離れると消えます。</small><div class="recorded"></div></div>`
}
function note(c){return `<details class="detail"><summary>${ic('note',18)} 自分の覚え方${state.notes[c.id]?'・メモあり':''}</summary><textarea aria-label="自分の覚え方" maxlength="600" data-note="${c.id}" placeholder="例：出土品のラベルを指して ēh。自分だけの連想を残す。">${esc(state.notes[c.id])}</textarea><small>このブラウザに自動保存。協力者の個人情報は入力しないでください。</small></details>`}
function phoneticNotice(){return `<small class="audiohint"><button data-act="profile">${ic('speaker',15)}<span class="voiceStatus">${voiceLabel()}</span></button>　${link('listen','教材の録音を聞く','textbtn')}</small>`}
const endlink=i=>less[i]?.series||(i>=8?'nubia':'home');

const digList=()=>less.flatMap((l,i)=>l.series==='dig'?[i]:[]);
const travelList=()=>less.flatMap((l,i)=>l.series==='travel'?[i]:[]);
const listenRoute=i=>({coptic:'copticlisten/',dig:'diglisten/',travel:'travellisten/'})[less[i].series]+i;
const seriesBack=i=>({coptic:'訪問編',dig:'発掘編',travel:'旅行編'})[less[i].series];
const seriesNo=i=>less.slice(0,i+1).filter(l=>l.series===less[i].series).length;
function sceneName(i){return less[i].series==='dig'?'発掘 '+pad(seriesNo(i)):less[i].series==='coptic'?'COPTIC '+pad(seriesNo(i)):less[i].series==='travel'?'TRAVEL '+pad(seriesNo(i)):i>=8?'FIELD '+pad(i-7):'LESSON '+pad(i+1)}
const digTalk=i=>DATA.dialogues.findIndex(t=>t.lesson===i);
function digLinks(i){return `<div class="line digActions">${link('talk/'+digTalk(i),ic('mic',17)+'会話練習','primary')}${link(listenRoute(i),ic('phones',17)+'聞き取り','outline')}${btn('practice','復習','outline',`data-set="lesson" data-i="${i}"`)}</div>`}
function digHome(){
 const ids=digList(),complete=ids.filter(i=>state.done.includes(i)).length;
 return head('FIELDWORK　/　文字資料担当','発掘現場で文字資料を読む','出土品の受け取りから暫定読みの報告まで、発掘チームとカイロ口語でやりとりします。',link('home','ホーム','outline'))+
 `${typeof DigGames==='undefined'?'':DigGames.banner()}<div class="columns digGrid"><section class="stack">
 <div class="sectionrow">${lead('発掘実習','book')}<div class="line progress">${bar(complete,ids.length)}${complete} / ${ids.length} 完了</div></div>
 <details class="panel sidebox"><summary>特集：記録から引き継ぎまで（第45〜54課）</summary>
 <div class="line">${['接合の追記','測量の起点','煉瓦の段数','入口の石','炉の前の粒','紙とパピルス','裏面の墨痕','人名の末字','線の交差','箱と鍵'].map((label,k)=>link('lesson/'+(183+k)+'/'+(state.done.includes(183+k)?0:state.seen[183+k]||0),(45+k)+'　'+label,'outline')).join('')}</div></details>
 ${MasriReference.seriesTools(ids.length)}<div id="seriesItems" class="stack">${ids.map((i,n)=>{const l=less[i],j=state.done.includes(i)?0:state.seen[i]||0;return `<article class="panel digUnit" ${MasriReference.seriesAttr(i,n)}>${MasriReference.seriesBody(i,n,()=>`<a class="digMain" href="#lesson/${i}/${j}">${Talk.sceneIllustration(l.series,i)}<div class="line"><span class="over">${sceneName(i)}　/　${DATA.dialogues[digTalk(i)].partner}</span>${state.done.includes(i)?ic('check'):''}</div><h2>${l.title}</h2><p>${l.goal}</p><span class="textbtn">${ic('play',16)}${j?'続きから学ぶ（'+(j+1)+'枚目）':l.cards.length+'枚のカードで学ぶ'}</span></a>${digLinks(i)}`)}</article>`}).join('')}</div>${MasriReference.seriesEnd(ids.length)}
 <p class="notebox">会話は教材用の作例です。資料番号・層番号・出土状況は架空です。音声は現代のエジプト・アラビア語です。古代エジプト語の復元音やノビーン語の発話は含みません。</p>
 <details class="detail"><summary>会話と記録の参考資料</summary><ul>
 <li>${ext('https://sea.lisaanmasry.org/online/verb.php?cn=4&id=4037','Lisaan Masry・「見つける」の完了形')} ／ ${ext('https://www.lisaanmasry.org/online/verb.php?id=7814&ui=','「読む」の活用')} ／ ${ext('https://www.lisaanmasry.org/online/word.php?cn=2&id=11749&ui=','「確信している」')}</li>
 <li>${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html','東京外国語大学・可能と依頼')} ／ ${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html','形容詞の否定')}</li>
 <li>${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=411','Lexique d’arabe dialectal du Caire・saṭr')}</li>
 <li>${ext('https://epidoc.stoa.org/gl/latest/trans-possiblyillegible.html','EpiDoc・判読不能の痕跡')} ／ ${ext('https://epidoc.stoa.org/gl/latest/trans-lostcharknown.html','欠損')} ／ ${ext('https://epidoc.stoa.org/gl/latest/trans-ambiguousalt.html','判読候補')}。記号は使用する版の凡例に従う。</li>
 <li>${ext('https://egymonuments.gov.eg/ar/news/archaeological-site-of-atribis/','エジプト観光考古省・アトリビスのオストラカ')} ／ ${ext('https://cipl-cloud51.segi.ulg.ac.be/wp-content/uploads/2024/03/NKHD_1_Book-Lt2.pdf#page=21','New Kingdom Hieratic Texts in the Egyptian Museum in Cairo')}</li>
 <li>${ext('https://archaeologydataservice.ac.uk/archiveDS/archiveDownload?t=arch-404-1%2Fdissemination%2Ffield_reports%2Fpdf%2Ffr10_site_procedures_nov04.pdf#page=36','Sutton Hoo の出土品ラベル例')}。記録欄を比較するための参考です。実地では所属調査団の台帳に合わせてください。</li></ul></details></section>
 <aside class="panel sidebox digGallery"><h2>実物資料で目を慣らす</h2><p>メトロポリタン美術館所蔵の2点。会話の架空の資料とは別です。A・B は写真の表示順です。</p><div id="digStudy">${digGallery(0,0)}</div></aside></div>`;
}
function digGallery(which,side){
 const art=[['09.184.707','石灰岩片','561349','王家の谷出土、第20王朝。どちらの面にも筆画が見えますか。ひびと墨の線を別々に追ってみましょう。','館の解説によれば、ヒエラティックで王名や作業員の名、欠勤の記録などが記されています。文字のある面を確かめてから、読む順番を検討します。'],['09.184.205','土器片','550344','王家の谷出土、第18王朝。墨書の見える側と、反対側を比べてください。書かれたのは器が割れる前でしょうか。','館は碑文にアメン神の名を認めています。器が完形だった時のラベルという説明には推定が含まれます。神名の判読と、何のために書いたかを区別しましょう。']][which];
 const [id,title,url,task,finding]=art,src=`assets/met-${id}-${side?'b':'a'}.jpg`;
 const pick=(action,k,label,on)=>btn(action,label,'chip '+(on?'on':''),`data-i="${k}" aria-pressed="${on}"`);
 return `<div class="chips">${pick('digObject',0,'石灰岩片',!which)}${pick('digObject',1,'土器片',!!which)}</div><div class="digViewer" data-object="${which}" data-side="${side}"><a href="${src}" target="_blank" rel="noopener" aria-label="${title}の写真を原寸で開く"><img src="${src}" alt="${title} ${id} 写真${side?'B':'A'}"></a></div><div class="line">${pick('digFace',0,'写真 A',!side)}${pick('digFace',1,'写真 B',!!side)}<a class="textbtn" target="_blank" rel="noopener" href="${src}">原寸で見る</a></div>
 <p>${task}</p><details class="detail"><summary>所蔵館の解説と照合</summary><p>${finding}</p></details><small>${ext('https://www.metmuseum.org/art/collection/search/'+url,'The Met · '+id)}<br>Gift of Theodore M. Davis, 1909 · Public Domain</small>`
}
let digRun;
function startDigListen(i){
 const l=less[i];digRun={lesson:i,order:mix(l.listen),at:0,right:0,miss:new Set(),passed:false};
 return head('聞き取り　/　'+sceneName(i),l.title,l.focus,link(endlink(i),seriesBack(i)+'に戻る','outline'))+`<section class="panel study digHear" id="digHear">${digQuestion()}</section>`
}
function digQuestion(){
 const r=digRun,i=r.lesson,n=r.order.length;
 if(r.at===n)return `<h2>最初の回答で ${r.right} / ${n} 問正解</h2><p>${less[i].series==='dig'?'次は文字資料の担当として、同じ内容を声に出して伝えてみましょう。':'次は同じ場面で、聞き取った表現を声に出して使ってみましょう。'}</p><div class="line">${link('talk/'+digTalk(i),'会話に進む')}${btn('digRetry','もう一度聞く','outline')}${link(endlink(i),seriesBack(i)+'の一覧','textbtn')}</div>`;
 const q=r.order[r.at],c=phrase(i,q.n);
 return `<div class="over">第${r.at+1}問 / 全${n}問</div><h2>${q.question}</h2><div class="line">${[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle')+(rate===1?'音声を聞く':'ゆっくり'),'voice soft',`data-rate="${rate}" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)).join('')}${inlineVoicePicker(c)}</div>
 <div class="choices">${q.answers.map((x,k)=>btn('digAnswer',x,'choice '+(r.miss.has(k)?'no':r.passed&&k===q.correct?'ok':''),`data-i="${k}" ${r.passed||r.miss.has(k)?'disabled':''}`)).join('')}</div>
 <div aria-live="polite">${r.passed?`<div class="result ok"><b>正解</b><p>${q.why}</p></div>${lineWords(c,'exwords',true)}<p>${c.ja}</p><div class="line">${btn('digNext',r.at===n-1?'結果を見る':'次の問題')}${link('lesson/'+i+'/'+q.n,'表現を確認','textbtn')}</div>`:r.miss.size?'<p class="error">もう一度、低速で聞いてみましょう。</p>':''}</div>`
}
function digAction(act,k){
 const r=digRun;
 if(!['diglisten','copticlisten','travellisten'].includes(page)||!r)return;
 if(act==='digRetry'){startDigListen(r.lesson)}
 else if(act==='digNext'&&r.passed&&r.at<r.order.length){r.at++;r.miss.clear();r.passed=false}
 else if(act==='digAnswer'&&!r.passed&&r.at<r.order.length){
  const q=r.order[r.at];if(!q.answers[k])return;
  if(k===q.correct){r.passed=true;if(!r.miss.size)r.right++}else r.miss.add(k)
 }else return;
 stop();$('#digHear').innerHTML=digQuestion();applyKana()
}


function travelHome(){
 const ids=travelList(),complete=ids.filter(i=>state.done.includes(i)).length;
 return head('TRAVEL　/　エジプト各地','エジプト各地の旅','列車・車・街歩き・博物館・遺跡。研究旅行でそのまま使えるカイロ口語を練習しましょう。',link('home','ホーム','outline'))+
 `<section class="stack"><div class="sectionrow">${lead('都市別の旅行レッスン','book')}<div class="line progress">${bar(complete,ids.length)}${complete} / ${ids.length} 完了</div></div>
 <a class="outline" href="#lesson/382/0">旅行134　スエズの荷物窓口に再度連絡する</a><a class="outline" href="#lesson/380/0">旅行133　スエズで13と30を聞き分ける</a><a class="outline" href="#lesson/378/0">旅行132　イスマイリアからスエズへ</a><a class="outline" href="#lesson/376/0">旅行131　タンタの宿で静かな部屋に移る</a><a class="outline" href="#lesson/374/0">旅行130　ダマンフールで調査ノートを探す</a><a class="outline" href="#lesson/372/0">旅行129　ラシードからダマンフールへ｜乗合車の出発条件</a><a class="outline" href="#lesson/370/0">旅行128　アレクサンドリアの博物館で資料を探す</a><a class="outline" href="#lesson/368/0">旅行127　ミニヤからベニハサンへの往復送迎</a><a class="outline" href="#lesson/366/0">旅行126　アスワンで迎えの場所と時刻を復唱</a><a class="outline" href="#lesson/364/0">旅行125　印刷店で20部と30部を聞き分ける</a><a class="outline" href="#lesson/362/0">旅行124　部屋の鍵と鞄の引換証</a><a class="outline" href="#lesson/360/0">旅行123　ホームと座席を聞き分ける</a><a class="outline" href="#lesson/358/0">旅行122　ルクソールで鞄を預ける</a><a class="outline" href="#lesson/356/0">旅行121　アスワンで送迎の変更を復唱する</a><a class="outline" href="#time/0">時間の表現　駅で発車時刻を聞く</a>${MasriReference.seriesTools(ids.length)}<div id="seriesItems" class="stack">${ids.map((i,n)=>{const l=less[i],j=state.done.includes(i)?0:state.seen[i]||0;return `<article class="panel digUnit" ${MasriReference.seriesAttr(i,n)}>${MasriReference.seriesBody(i,n,()=>`<a class="digMain" href="#lesson/${i}/${j}">${Talk.sceneIllustration(l.series,i)}<span class="over">${sceneName(i)}　/　${DATA.dialogues[digTalk(i)].partner}</span><h2>${l.title}</h2><p>${l.goal}</p><span class="textbtn">${ic('play',16)}${j?'続きから学ぶ（'+(j+1)+'枚目）':l.cards.length+'枚のカードで学ぶ'}</span></a>${digLinks(i)}<details class="detail"><summary>照合した資料と注意</summary><p>${l.sources.map(([url,label])=>ext(url,label)).join('／')}</p><p>${l.tip}</p></details>`)}</article>`}).join('')}</div>${MasriReference.seriesEnd(ids.length)}
 <div class="panel sidebox"><h2>旅行編をまとめて復習</h2><p>目的地・料金・時刻・許可を、聞く → 思い出す → 発話する。各地域の方言・ノビーン語とは区別したカイロ口語です。会話の返答は架空で、実際の交通・料金・開館・許可を保証するものではありません。</p>${btn('practice','旅行編から5枚','primary','data-set="travel"')} ${link('field','現地フレーズを探す','outline')}</div></section>`;
}
function copticHome(){
 const ids=less.map((l,i)=>i).filter(i=>less[i].series==='coptic'),complete=ids.filter(i=>state.done.includes(i)).length;
 return head('CAIRO / COPTIC ORTHODOX','コプト正教会・修道院訪問','カイロ口語で教会・修道院の訪問と調査に備えます。',link('home','ホーム','outline'))+
 `<div class="sectionrow">${lead('訪問レッスン','book')}<div class="line progress">${bar(complete,ids.length)}${complete} / ${ids.length} 完了</div></div><a class="outline" href="#lesson/383/0">訪問135　二つの赤い丸は同じ意味？</a><a class="outline" href="#lesson/381/0">訪問134　欄外の印はこの語の訂正？</a><a class="outline" href="#lesson/379/0">訪問133　第14葉表の本文と欄外</a><a class="outline" href="#lesson/377/0">訪問132　巻末索引と葉番号を照合</a><a class="outline" href="#lesson/375/0">訪問131　目録の部・巻・出版年と余白の追記</a><a class="outline" href="#lesson/373/0">訪問130　第13葉裏の追記と新旧の目録</a><a class="outline" href="#lesson/371/0">訪問129　第13葉の余白と筆跡を確認</a><a class="outline" href="#lesson/369/0">訪問128　第13葉の表裏と写真番号</a><a class="outline" href="#lesson/367/0">訪問127　要旨の請求記号と葉番号を訂正</a><a class="outline" href="#lesson/365/0">訪問126　学会後のお礼と要旨の送付先</a><a class="outline" href="#lesson/363/0">訪問125　写本写真の投影・配布・ウェブ掲載</a><a class="outline" href="#lesson/361/0">訪問124　補読案の紹介と実名掲載</a><a class="outline" href="#lesson/359/0">訪問123　写真と補読を分けて記録</a><a class="outline" href="#lesson/357/0">訪問122　閲覧と撮影の再確認</a><a class="outline" href="#time/4">写本室の予約変更と確定連絡</a><a class="outline" href="#time/3">時間の表現　修道院からの帰りの時間を調整する</a>${MasriReference.seriesTools(ids.length)}<div id="seriesItems" class="stack">${ids.map((i,n)=>{const l=less[i],j=state.done.includes(i)?0:state.seen[i]||0;return `<article class="panel digUnit" ${MasriReference.seriesAttr(i,n)}>${MasriReference.seriesBody(i,n,()=>`<a class="digMain" href="#lesson/${i}/${j}">${Talk.sceneIllustration(l.series,i)}<span class="over">${sceneName(i)}${state.done.includes(i)?'　✓ 学習済み':''}</span><h2>${l.title}</h2><p>${l.goal}</p><span class="textbtn">${ic('play',16)}${j?'続きから学ぶ（'+(j+1)+'枚目）':l.cards.length+'枚のカードで学ぶ'}</span></a>${l.listen?digLinks(i):`<div class="line digActions">${link('talk/'+digTalk(i),ic('mic',17)+'会話練習','primary')}${btn('practice','復習','outline',`data-set="lesson" data-i="${i}"`)}</div>`}<details class="detail"><summary>照合した資料と注意</summary><p>${l.focus||''}</p><p>${l.sources?l.sources.map(([url,label])=>ext(url,label)).join('／'):`${ext('https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_04.html','東京外国語大学：自己紹介と丁寧な呼称')}／${ext('https://opentext.uoregon.edu/introarabic/open/download?type=print_pdf#page=327','オレゴン大学：b-による習慣表現')}／${ext('https://ci.nii.ac.jp/ncid/BA36321098','Abdel-Massih ほか・エジプト口語辞書：研究、学ぶ、教える（CiNii書誌）')}／${ext('https://sea.lisaanmasry.org/online/word.php?cn=3&id=4935&ui=','Lisaan Masry：初対面の挨拶')}／${ext('https://copticorthodox.church/en/coptic-church/coptic-language/','コプト正教会公式：コプト語')}`}。発話は全て架空のカイロ口語作例。質問への承諾は録音・公開の許可と区別します。</p></details>`)}</article>`}).join('')}</div>${MasriReference.seriesEnd(ids.length)}`+
 `<div class="panel sidebox"><h2>音声会話・復習</h2><p>教材用の架空の会話。コプト語やノビーン語の発話ではありません。第1課の質問と案内の4文はエジプト口語合成音声の分かち読み（語単位接続）です。通常・低速で再生できます。</p>${link('talk/5','入口で道を尋ねる','primary')} ${btn('practice','訪問編の復習','outline','data-set="coptic"')}<h3>聞き取り：教会？ 修道院？ 左？</h3><p>音声を聞き、日本語で答えてから答えを開きます。</p>${[2,3,5].map(i=>{const c=phrase(11,i);return `<div class="notebox">${btn('play',ic('speaker',20)+'聞く','voice soft',`data-lat="${esc(c.lat)}" data-rate="1" aria-label="問題の音声を聞く"`)} ${btn('play',ic('turtle',20)+'低速','voice soft',`data-lat="${esc(c.lat)}" data-rate="0.68" aria-label="問題の低速音声を聞く"`)}<details class="detail"><summary>答えを確認</summary>${lineWords(c,'exwords',true)}<p>${c.ja}</p></details></div>`}).join('')}<details class="detail"><summary>照合資料と訪問時の注意</summary><p>${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/006.html','東京外国語大学：存在文')}／${ext('https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_33.html','東京外国語大学：場所の疑問と丁寧な依頼')}／${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=66','カイロ方言辞書：dēr')}／${ext('https://eu.lisaanmasry.org/online/dictionary.php/word.php?cn=321&id=2964&ui=','Lisaan Masry：kinīsa')}／${ext('https://copticorthodox.church/dioceses/old-cairo-manial/','コプト正教会公式：教会の名称')}。作例は施設の公式な訪問規則を示すものではありません。</p></details></div>`;
}
function lessonVoiceContent(c){
 return `${viewCard(c)}<details class="detail morph"><summary>文全体の読みと形態素の分解</summary>${recipientForms(c).length?recipientForms(c).map((f,i)=>`<div class="recipientMorph"><b>${i?'女性への形':'男性への形'}</b><p class="latin">${f.lat}</p><div class="gloss">${f.gloss}</div></div>`).join(''):`<p class="latin">${c.lat}</p><div class="gloss">${c.gloss}</div>`}</details>${memory(c.memo,'先生のヒント')}<p class="tip">${c.note}</p>`;
}
// Keep all field-review headings in the document. Only mount an exercise when opened.
let fieldTipIndex;
function fieldTip417(source){
 if(fieldTipIndex?.source===source)return fieldTipIndex.html;
 let depth=0,start=0,cursor=0,html='';
 const bodies=[];
 for(const m of source.matchAll(/<\/?details\b[^>]*>/gi)){
  if(m[0][1]!=='/'){if(depth++===0)start=m.index;continue}
  if(--depth<0)return source;
  if(depth)continue;
  const block=source.slice(start,m.index);
  const h=block.match(/^<details\b[^>]*>\s*(<summary\b[^>]*>[\s\S]*?<\/summary>)/i);
  if(!h)return source;
  html+=source.slice(cursor,start)+'<details class="detail" data-field-tip="'+bodies.length+'">'+h[1]+'</details>';
  bodies.push(block.slice(h[0].length));
  cursor=m.index+m[0].length;
 }
 if(depth||!bodies.length)return source;
 html+=source.slice(cursor);
 fieldTipIndex={source,bodies,html};
 return html;
}
function mountFieldTip417(e){
 const el=e.target;
 if(!el.open||el.dataset?.fieldTip===undefined||!fieldTipIndex)return;
 const body=fieldTipIndex.bodies[Number(el.dataset.fieldTip)];
 if(body===undefined)return;
 delete el.dataset.fieldTip;
 el.insertAdjacentHTML('beforeend',body);
 applyKana();updateVoice();
}
document.addEventListener('toggle',mountFieldTip417,true);
// lesson-drills.js loads on its own route.
const rowPhrases439=new Set(["law samaḥt, il-kilma di fēn?","ʕala l-wišš, fi n-naṣṣ.","anhi saṭr?","fi s-saṭr it-tālit.","fi awwil is-saṭr walla fi āḫru?","fi āḫir is-saṭr.","il-kitāba di ʕala l-hāmiš?","aywa, bass ʕala saṭrēn.","il-ʕalāma fi anhi saṭr?","is-saṭr il-awwal.","aktib raʔm is-saṭr?","iktib raʔm kull saṭr.","law samaḥti, il-kilma di fēn?","iktibi raʔm kull saṭr."]);
const claimPhrases440=new Set(["ādi l-waṣl. mumkin astalim iš-šanṭa?","aywa, iš-šanṭa l-kibīra ahi.","ana miš mitʔakkid min ir-raʔm.","di ʕalēha talattāšar.","bass ʕala l-waṣl talatīn.","talattāšar walla talatīn?","talatīn. mumkin nirāgiʕ ir-raʔmēn?","ḥāḍir, istanna hina.","astanna li-ḥadd ma nitʔakkid?","aywa, li-ḥadd ma nirāgiʕ is-sigill tāni.","šukran, hastanna.","fi s-sigill talatīn, miš talattāšar.","ana miš mitʔakkida min ir-raʔm.","ḥāḍir, istanni hina."]);
const markPhrases441=new Set(["il-ʕalāma di gamb is-saṭr?","aywa, ʕala l-hāmiš.","il-ʕalāma di ʔuṣād anhi kilma?","ʔuṣād āḫir kilma fi s-saṭr it-tālit.","il-ʕalāma di maʕnāha ēh?","mumkin tikūn taṣḥīḥ li-kilma fi s-saṭr.","yaʕni l-ʕalāma di lil-kilma di?","mumkin, bass lissa miš mitʔakkid.","aktib makān il-ʕalāma bass?","iktib makānha l-awwil.","wi-baʕdēn?","iktib inn il-ʕalāʔa lissa miš wāḍḥa.","mumkin, bass lissa miš mitʔakkida.","iktibi makānha l-awwil.","iktibi inn il-ʕalāʔa lissa miš wāḍḥa."]);
const comparePhrases443=new Set(["fīh ʕalāma zayy di hina?","aywa, id-dāyra di ḥamra.","il-ʕalāma fi nafs il-makān?","laʔ, hina gamb is-saṭr il-awwil.","wi-fi l-waraʔa l-ūla?","gamb is-saṭr it-tālit.","il-maʕna wāḥid walla muḫtalif?","lissa miš mitʔakkid.","yaʕni l-itnēn taṣḥīḥ?","fīh šabah, bass da miš dalīl kifāya.","mumkin niktib il-farʔ fi l-mulāḥẓāt?","aywa, iktib il-farʔ.","lissa miš mitʔakkida.","aywa, iktibi il-farʔ."]);
const phonePhrases442=new Set(["ana ʕāyiz asʔal ʕan iš-šanṭa raʔm talatīn.","lissa binidawwar ʕalēha.","raʔm il-mutābaʕa kām?","raʔm sabʕa.","yaʕni raʔm il-waṣl talatīn, wi-raʔm il-mutābaʕa sabʕa?","aywa, kida ṣaḥḥ.","yaʕni astanna r-radd?","ittiṣil bīna ʕašān titʔakkid.","abʕat risāla walla attiṣil bīk?","laʔ, balāš risāla.","ṭayyib, akallimkum tāni ʔabl ma āgi?","aywa, kallimna ʔabl ma tīgi.","ana ʕāyza asʔal ʕan iš-šanṭa raʔm talatīn.","ittiṣli bīna ʕašān titʔakkidi.","abʕat risāla walla attiṣil bīki?","aywa, kallimīna ʔabl ma tīgi."]);
const transferPhrases438=new Set(["law samaḥt, da ʔutubīs is-suwēs?","aywa, da rāyiḥ is-suwēs.","laʔ, miš lāzim.","astalim iš-šanṭa min is-sawwāʔ?","maḥaṭṭit il-ismāʕīliyya?","laʔ, maḥaṭṭit is-suwēs.","lāzim āḫud il-waṣl maʕāya?","aywa, ḫud il-waṣl da.","da nafs ir-raʔm illi ʕala š-šanṭa?","aywa, bass lāzim nirāgiʕ ir-raʔmēn.","miš lāzim nisaggil.","mumkin nitkallim min ġēr tasgīl?","law samaḥti, da ʔutubīs is-suwēs?","aywa, ḫudi l-waṣl da."]);
const leafPhrases437=new Set(["law samaḥt, il-fihris fēn?","fi āḫir mugallad raʔm itnēn.","fīh ḥāga tānya ʕan il-kitāba illi fi l-hāmiš?","aywa, fīh raʔm tāni hina.","da raʔm il-ḥifẓ?","laʔ, da raʔm il-waraʔa.","ṭabb da nafs raʔm il-ḥifẓ?","il-waraʔa talattāšar walla arbaʕtāšar?","arbaʕtāšar. ʕala l-wišš.","aktib ēh gamb raʔm il-ḥifẓ?","iktib arbaʕtāšar, wišš.","da nafs il-malaff?","laʔ, da malaff tāni.","ṭabb di nafs il-gumla?","law samaḥti, il-fihris fēn?","iktibi arbaʕtāšar, wišš."]);
const roomPhrases436=new Set(["law samaḥt, mumkin aġayyar il-ʔōḍa?","ēh il-muškila?","il-ʔōḍa nāḥyit il-maḥaṭṭa. fīh dawša.","fīh ʔōḍa hādya ʕala ginēna guwwa.","bi-nafs is-siʕr?","laʔ, fīh farʔ.","il-farʔ kām li-lēla wāḥda?","ḫamsīn ginēh.","anʔil iš-šanṭa illi fīha l-mīkrōfōn dilwaʔti?","laʔ, istanna šwayya.","ṭabb anʔil iš-šanṭa s-sāʕa kām?","il-makān hina hādi. mumkin asaggil tāni?","law samaḥti, mumkin aġayyar il-ʔōḍa?","laʔ, istanni šwayya.","ḫallīna hina, law samaḥti."]);
const volumePhrases435=new Set(["law samaḥt, ṣafḥa talatīn fi anhi mugallad?","mugallad raʔm itnēn.","yaʕni il-guzʔ it-tāni?","laʔ, il-guzʔ il-awwil, mugallad raʔm itnēn.","il-fihris da nizil sanat kām?","wil-kitāba illi fi l-hāmiš?","tārīḫha miš maktūb.","yaʕni da tārīḫ in-našr bass?","aywa, iktib tārīḫ in-našr gamb ism il-fihris.","da tārīḫ it-tasgīl walla tārīḫ it-taʕdīl?","it-tasgīl kān yōm ḫamsa yanāyir.","law samaḥti, ṣafḥa talatīn fi anhi mugallad?","aywa, iktibi tārīḫ in-našr gamb ism il-fihris."]);
const lostPhrases434=new Set(["law samaḥt, ana nisīt kaškūl fi l-ʕarabiyya.","kān fēn biẓ-ẓabṭ?","ʕala kursi wara, gamb iš-šibbāk.","lōnu ēh?","azraʔ, wi-ʕalēh raʔm.","fīh wāḥid azraʔ. aʔra l-ism?","laʔ, nirāgiʕ ir-raʔm illi ʕala l-ġilāf bass.","ḥāḍir. ir-raʔm kām?","talatīn.","aywa, nafs ir-raʔm.","mumkin āḫdu minēn?","taʕāla ʕand il-maktab fi l-mawʔaf.","nirāgiʕ il-ism walla r-raʔm?","ir-raʔm bass, min ġēr asāmi.","ma niʔūlš il-ism. nirāgiʕ ir-raʔm bass.","law samaḥti, ana nisīt kaškūl fi l-ʕarabiyya.","taʕāli ʕand il-maktab fi l-mawʔaf."]);
const catalogPhrases433=new Set(["law samaḥt, mumkin nirāgiʕ il-fihris?","aywa, anhi fihris?","il-ʔadīm. fīh ḥāga ʕan il-kitāba illi fi l-hāmiš?","laʔ, mafīš ḥāga hina.","wi-fi l-fihris il-gidīd?","buṣṣ fi ṣafḥa talatīn.","maktūb inn ḥadd katabha baʕdēn.","is-sana kamān maktūba?","laʔ, is-sana miš maktūba.","aktib raʔm iṣ-ṣafḥa bass?","iktib ism il-fihris wi-raʔm iṣ-ṣafḥa.","il-kilma di fi t-tasgīl walla fi t-tafrīġ?","fi t-tasgīl bass.","fi t-tafrīġ bass.","law samaḥti, mumkin nirāgiʕ il-fihris?","buṣṣi fi ṣafḥa talatīn.","iktibi ism il-fihris wi-raʔm iṣ-ṣafḥa."]);
const seatPhrases432=new Set(["law samaḥt, il-ʕarabiyya di rayḥa damanhūr?","aywa, min rašīd li-damanhūr.","fāḍil kām kursi?","fāḍil kursi wāḥid.","awwil ma yirkab āḫir rākib.","wil-ʕarabiyya t-tānya?","di bi-mīʕād.","mīʕādha s-sāʕa kām?","law rikibt hina, hanitḥarrak dilwaʔti?","fāḍil kām marra?","marratēn.","marra kamān.","mumkin nismaʕ it-tasgīl marra kamān?","law samaḥti, il-ʕarabiyya di rayḥa damanhūr?","aywa, itfaḍḍali."]);
const handPhrases431=new Set(["law samaḥt, di ṣūrit iḍ-ḍahr?","aywa, il-waraʔa raʔm talattāšar.","fīh kitāba fi l-hāmiš?","da nafs ḫaṭṭ in-naṣṣ walla ḫaṭṭ tāni?","yimkin yikūn ḫaṭṭ tāni.","da ʔakīd?","niʔārin ēh?","lāzim niʔārin šakl il-ḥurūf.","aktib ēh ʕan il-ḫaṭṭ?","āḫir il-kilma miš wāḍiḥ.","mumkin nismaʕ āḫir il-kilma tāni?","law samaḥti, di ṣūrit iḍ-ḍahr?"]);
const museumPhrases430=new Set(["law samaḥt, il-ʔiṭʕa di maʕrūḍa walla fi l-maḫzan?","raʔm talatīn.","aywa, maʕrūḍa dilwaʔti.","fi anhi ʔāʕa?","buṣṣ ʕala l-ḫarīṭa. ʔāʕa raʔm talāta.","wi-raʔm ṣandūʔ il-ʕarḍ kām?","ṣandūʔ raʔm sabʕa.","yaʕni il-ʔāʕa sabʕa?","laʔ, sabʕa raʔm iṣ-ṣandūʔ.","ʔāʕa talāta, ṣandūʔ sabʕa, ʔiṭʕa talatīn, ṣaḥḥ?","biẓ-ẓabṭ. rāgiʕ raʔm il-ʔiṭʕa ʕala l-biṭāʔa.","it-tasgīl raʔm talāta.","il-guzʔ raʔm talatīn.","talāta raʔm it-tasgīl walla raʔm il-guzʔ?","raʔm it-tasgīl talāta, wi-raʔm il-guzʔ talatīn.","law samaḥti, il-ʔiṭʕa di maʕrūḍa walla fi l-maḫzan?","buṣṣi ʕala l-ḫarīṭa. ʔāʕa raʔm talāta.","biẓ-ẓabṭ. rāgiʕi raʔm il-ʔiṭʕa ʕala l-biṭāʔa."]);
const sidePhrases429=new Set(["law samaḥt, mumkin niʔārin iṣ-ṣūritēn?","aywa, rāgiʕ raʔm il-waraʔa l-ʔawwil.","il-waraʔa raʔm talattāšar, ṣaḥḥ?","aywa, raʔm il-ḥifẓ talatīn.","iṣ-ṣūra raʔm talattāšar lil-wišš walla liḍ-ḍahr?","liḍ-ḍahr, miš lil-wišš.","wiṣ-ṣūra raʔm arbaʕtāšar?","yaʕni arbaʕtāšar lil-wišš, talattāšar liḍ-ḍahr?","biẓ-ẓabṭ.","it-tasgīl it-tāni?","it-tasgīl raʔm itnēn?","it-tasgīl it-tāni raʔmu talattāšar.","mumkin nismaʕ āḫir il-kilma tāni?","law samaḥti, mumkin niʔārin iṣ-ṣūritēn?","aywa, rāgiʕi raʔm il-waraʔa l-ʔawwil."]);
const ridePhrases428=new Set(["rāyiḥ gāy, law samaḥt.","tiḥibb is-sawwāʔ yistanna hināk?","laʔ, mumkin il-ʕarabiyya tirgaʕ tāḫudni?","aywa, baʕd sāʕa?","laʔ, baʕd saʕtēn.","min waʔt il-wuṣūl li-bani ḥasan.","tamām, min nafs il-makān?","aywa, il-ʕarabiyya hatirgaʕ baʕd saʕtēn min waʔt il-wuṣūl.","biẓ-ẓabṭ, ʔuddām il-bāb.","mumkin tirgaʕ baʕdēn?","nistanna šuwayya walla nirgaʕ lil-kilma di baʕdēn?","istanni šuwayya, law samaḥti.","irgaʕi baʕdēn, law samaḥti.","rāyiḥ gāy, law samaḥti.","tiḥibbi is-sawwāʔ yistanna hināk?"]);
const folioPhrases427=new Set(["law samaḥt, il-mulaḫḫaṣ wiṣil?","aywa, bass fīh ġalaṭ.","aywa, iktib talatīn fi ḫānit raʔm il-ḥifẓ.","talattāšar, miš talatīn.","yaʕni raʔm il-ḥifẓ talatīn, wi-raʔm il-waraʔa talattāšar?","biẓ-ẓabṭ.","aywa, ir-raʔmēn bass.","aywa, šukran.","da raʔm it-tasgīl walla raʔm is-saṭr?","da raʔm is-saṭr, miš raʔm it-tasgīl.","it-tasgīl talattāšar, wis-saṭr talatīn.","yaʕni raʔm it-tasgīl talattāšar, wi-raʔm is-saṭr talatīn?","law samaḥti, il-mulaḫḫaṣ wiṣil?","aywa, iktibi talatīn fi ḫānit raʔm il-ḥifẓ."]);
const pickupPhrases426=new Set(["ḥaḍritak fēn dilwaʔti?","ana ʕand il-marsa.","ana ʕand bāb il-funduʔ. āgi l-marsa?","laʔ, istanna hināk.","yaʕni ʕand bāb il-funduʔ?","wil-mīʕād? is-sāʕa tamānya illa rubʕ?","laʔ, is-sāʕa tamānya wi-rubʕ.","aywa, hāgi ana.","yibʔa ʕand bāb il-funduʔ, is-sāʕa tamānya wi-rubʕ, ṣaḥḥ?","aywa, biẓ-ẓabṭ.","is-sāʕa talāta illa rubʕ.","ʔuddām madḫal il-maktaba, is-sāʕa talāta wi-rubʕ baʕd iḍ-ḍuhr, ṣaḥḥ?","ḥaḍritik fēn dilwaʔti?","laʔ, istanni hināk."]);
const mailPhrases425=new Set(["il-ʕafw.","aywa, il-mulaḫḫaṣ bass.","ʕala anhi īmēl?","ʕala īmēl il-maktaba, miš il-īmēl bitāʕi.","aywa, da īmēl il-maktaba.","habʕat il-mulaḫḫaṣ min ġēr ṣuwar.","il-mulāḥẓa bass, miš it-tasgīl.","šukran ʕala waʔtik."]);
const printPhrases424=new Set(["ʕišrīn nusḫa, law samaḥt.","ism il-malaff il-mulaḫḫaṣ.","ṣafḥa waḥda, min ġēr ṣuwar.","talatīn nusḫa?","laʔ, ʕišrīn, miš talatīn.","il-mulaḫḫaṣ, ʕišrīn nusḫa. aṭbaʕ dilwaʔti?","aywa, il-mulaḫḫaṣ bass, ʕišrīn nusḫa.","nusḫitēn, kull nusḫa ṣafḥa waḥda.","nusḫa waḥda, ṣafḥitēn.","yaʕni saṭrēn, miš ṣafḥitēn?","ʕišrīn nusḫa, law samaḥti."]);
const sharingPhrases423=new Set(["aywa, ʕala š-šāša bass.","mumkin abʕat ṣūrit il-maḫṭūṭ li-kull il-mušārikīn?","ṭab abʕat il-mulaḫḫaṣ li-waḥdu?","aywa, min ġēr ṣūra.","asʔal mīn ʕan izn in-našr?","yaʕni ṣ-ṣūra ʕala š-šāša bass?","ḥāḍir, miš habʕat il-mulaḫḫaṣ li-ḥadd tāni.","mumkin nirāgiʕ il-mulaḫḫaṣ maʕ baʕḍ?","laʔ, līki inti bass."]);
const keyPhrases422=new Set(["aywa. asībha fēn?","fi l-ʔōḍa di.","maʕāya. wi-da waṣl iš-šanṭa.","yaʕni agīb il-waṣl, miš muftāḥ il-ʔōḍa?","mumkin astalim iš-šanṭa?","ādi l-waṣl. di šanṭiti?","aywa, di illi fīha l-mīkrōfōn.","mumkin asīb mīkrōfōn hina?","aywa, bass min ġēr tasgīl."]);
const consentPhrases421=new Set(["mumkin aʔaddim il-ʔirāya di fi ʕarḍ il-muʔtamar?","aywa, bass il-ʔirāya miš akīda.","yaʕni aʔūl inn da iqtirāḥ?","mumkin aktib ismak il-ḥaʔīʔi?","il-ʔirāya bass, min ġēr ism wi-min ġēr ṣūra?","aywa, bass min ġēr ismi.","mumkin aktib ismik il-ḥaʔīʔi?","ḥāḍir, miš haktib ismik."]);
const numberPhrases420=new Set(["il-ʔoṭr da rāyiḥ fēn?","min raṣīf itnēn.","ṭabb itnāšar da raʔm ēh?","da kursi raʔm itnāšar.","yaʕni raṣīf itnēn, kursi itnāšar?","il-ʔoṭr da rāyiḥ ʔaswān, ṣaḥḥ?","da kursi raʔm itnāšar?","it-tasgīl raʔm itnēn.","it-tasgīl it-tāni.","mumkin nismaʕ it-tasgīl marratēn?","raṣīf itnāšar, kursi itnēn.","aywa, itfaḍḍali."]);
function lesson(i,j){
 const l=less[i],c=phrase(i,j),last=j===l.cards.length-1;
 state.current=i;state.seen[i]=j;save(true);
 return `<div class="topline">${link(endlink(i),ic('list',19)+'レッスン一覧','textbtn')}${btn('syllables','翻字とカナの見方','textbtn')}</div>
 <div class="columns"><section class="panel study"><div class="sectionrow"><div class="over">${sceneName(i)}　·　${j+1} / ${l.cards.length}</div>${mark(c)}</div><h1>${l.title}</h1>${bar(j+1,l.cards.length)}
 ${i===357?'<p class="over">'+(j<2?'電話で日時を確認':j<10?'木曜日・閲覧室で確認':'調査後の報告')+'</p>':''}${i===358?'<p class="over">'+(j<6?'預け入れ':j<12?'受取条件を確認':'戻って引き取る')+'</p>':''}${i===359?'<p class="over">'+(j<6?'閲覧用写真と校訂本を照合':j<8?'担当者が末語の補読案を示したところです':'報告に出典を残す')+'</p>':''}${i===360?'<p class="over">'+(j<8?'ルクソール駅の案内所':j<10?'乗車口で行き先を復唱':'車内で席を確認')+'</p>':''}${i===361?'<p class="over">'+(j<4?'補読案を紹介する':j<8?'実名を載せるか相談する':'写真の扱いと最終確認')+'</p>':''}${i===362?'<p class="over">'+(j<4?'宿でマイク入りの鞄を預ける':j<8?'鍵の所在と引き取りの条件を確認':'宿に戻って鞄を引き取る')+'</p>':''}${i===363?'<p class="over">'+(j<2?'訪問124の後日、投影を確認':j<6?'参加者に送る資料':j<10?'ウェブ掲載の相談':'写真の使い方を復唱')+'</p>':''}${i===364?'<p class="over">'+(j<3?'アレクサンドリアの印刷店で注文':j<7?'ファイル名とページ数を照合':j<9?'聞き違えた部数を訂正':'印刷前に最終確認')+'</p>':''}${i===365?'<p class="over">'+(j<6?'学会後、修道院でお礼と受け取り方法の相談':'送信前に宛先と添付を確認')+'</p>':''}${i===366?'<p class="over">'+(j<6?'チェックアウト後の電話｜どちらが移動する？':'手帳の時刻を確認｜15分前？ 15分過ぎ？')+'</p>':''}${i===367?'<p class="over">'+(j<3?'受領確認｜送った要旨では請求記号13・第30葉':j<8?'二つの欄を訂正して復唱する':'修正版を送る前に確認')+'</p>':''}${i===368?'<p class="over">'+(j<3?'ミニヤの宿で往復を頼む':j<6?'待機か、迎えに戻るか':'時間の起点と乗る場所を確認')+'</p>':''}${i===369?'<p class="over">'+(j<4?'修道院の図書室で修正版と照合':j<6?'画面で2枚を指し分ける':'写真番号で面を聞き直す')+'</p>':''}${i===370?'<p class="over">'+(j<4?'目録を示して展示の有無を尋ねる':j<8?'地図で部屋とケースを確認':'番号の取り違えを直して復唱')+'</p>':''}${i===371?'<p class="over">'+(j<4?'第13葉裏の余白を確認':j<8?'筆跡の違いを尋ねる':'比較の方法とメモの取り方')+'</p>':''}${i===372?'<p class="over">'+(j<4?'ラシードで行き先と残席を確認':j<6?'一台目の出発条件':j<10?'もう一台の発車時刻':'一台目の最後の一席を指す')+'</p>':''}${i===373?'<p class="over">'+(j<4?'旧目録で余白の書き込みを探す':j<8?'新目録の記述を聞く':'追記の年と出典を確認')+'</p>':''}${i===374?'<p class="over">'+(j<3?'座席の位置を伝える':j<6?'青い表紙が目印':j<10?'名前を伏せて番号を照合':'受取場所を聞く')+'</p>':''}${i===375?'<p class="over">'+(j<4?'目録の部と巻を確認':j<8?'出版年を聞く':'追記の年と分けて控える')+'</p>':''}${i===376?'<p class="over">'+(j<4?'駅側から中庭側へ':j<8?'1泊の差額を確認':'機材を移す時刻を決める')+'</p>':''}${i===377?'<p class="over">'+(j<6?'第13葉裏の追記から巻末索引へ':'請求記号を照合して葉の表裏を記録')+'</p>':''}${i===378?'<p class="over">'+(j<4?'行き先と乗り換えを確認':j<8?'鞄を受け取る場所を聞き返す':'引換証と鞄の番号を照合')+'</p>':''}${i===379?'<p class="over">'+(j<6?'A17　第14葉表の本文を探す':j<10?'欄外の行を数え直す':'調査ノートに位置を残す')+'</p>':''}${i===380?'<p class="over">'+(j<4?'示された鞄の札を読む':j<8?'引換証の番号を伝えて照合を頼む':'台帳を確認するまで待つ')+'</p>':''}${i===381?'<p class="over">'+(j<4?'位置を確かめる':j<8?'印の意味を尋ねる':'観察と解釈を分けて記す')+'</p>':''}${i===382?'<p class="over">'+(j<4?'30番の鞄を探す':j<8?'問い合わせの7番を控える':'再訪前の連絡方法を確かめる')+'</p>':''}${i===383?'<p class="over">'+(j<4?'形と位置を比べる':j<8?'葉を戻して意味を尋ねる':'仮説を確かめてメモを残す')+'</p>':''}<div id="lessonVoiceContent">${lessonVoiceContent(c)}</div>
 <div class="sectionrow actions">${j?link(`lesson/${i}/${j-1}`,'前のカード','outline'):btn('listcards',ic('list',18)+'全カード','outline')}${last?btn('finish',ic('check',19)+'この課を終える'):link(`lesson/${i}/${j+1}`,'次のカード')}</div>
 ${phoneticNotice()}</section>
 <aside class="stack"><div class="panel sidebox"><div class="asidepic">${Talk.scenePainting(i,i===2&&j>=6)||pic(i)}<h3>この場面の型</h3></div><div class="pattern">${l.pattern}</div>${i===10&&(j===172||j===173)?bagDrill417(true):''}
 ${i===359||i===10&&j===208?report419(i):''}
 ${i===360||i===10&&j===325?numbers420(i):''}
 ${i===361||i===10&&j===65?consent421(i):''}
 ${i===362||i===10&&j===95?keys422(i):''}
 ${i===363||i===10&&(j===466||j===467)?sharing423(i):''}
 ${i===364||i===10&&(j===318||j===323)?printDrill424(i):''}
 ${i===365||i===10&&j===242?mailDrill425(i):''}
 ${i===366||i===10&&j===402?pickupDrill426(i,j):''}
 ${i===367||i===10&&j===192?folioDrill427(i):''}
 ${i===368||i===10&&j===273?rideDrill428(i):''}
 ${i===369||i===10&&j===211?sideDrill429(i):''}
 ${i===370||i===10&&j===326?museumDrill430(i):''}
 ${i===371||i===10&&j===209?handDrill431(i):''}
 ${i===372||i===10&&j===446?seatDrill432(i):''}
 ${i===373||i===10&&j===74?catalogDrill433(i):''}
 ${i===374||i===10&&j===68?lostDrill434(i):''}
 ${i===375||i===10&&j===315?volumeDrill435(i):''}
 ${i===376||i===10&&j===412?roomDrill436(i):''}
 ${i===377||i===10&&j===318?leafDrill437(i):''}
 ${i===382||i===10&&j===166?followUp442(i,j):''}
 ${i===383||i===10&&j===220?compareDrill443(i,j):''}
 ${i===381||i===10&&j===480?markDrill441(i,j):''}
 ${i===379||i===10&&j===269?rowDrill439(i):''}
 ${i===380||i===10&&j===127?claimDrill440(i):''}
 ${i===378||i===10&&j===432?transferDrill438(i):''}<p>${i===10?fieldTip417(l.tip):l.tip}</p>
 ${i===356&&l.series==='travel'?pickupRecall(i):''}
 ${i===357&&l.series==='coptic'?visitNotes416(i):''}
 ${i===358&&l.series==='travel'?bagDrill417():''}
 ${i===10&&j===7?link('sounds/25','再生順と語の位置','textbtn'):''}
 ${i===10&&[4,5,6,7].includes(j)?link('sounds/24','気づきを尋ねる','textbtn'):''}
 ${i===10&&[1,2,3].includes(j)?link('sounds/23','文の数と回数を聞く','textbtn'):''}
 ${(i===9&&j===5)||(i===5&&j===1)?link('sounds/22','二つの録音を頼む','textbtn'):''}
 ${i===3&&[3,4].includes(j)?link('sounds/21','聞き手を替えて頼む','textbtn'):''}
 ${i===7&&[4,5].includes(j)?link('sounds/17','時刻を聞き取る','textbtn'):''}
 ${i===7&&j===6?link('sounds/18','駅での待ち合わせを練習','textbtn'):''}
 ${i===7&&j===6?link('sounds/19','どの入口かを聞く','textbtn'):''}
 ${i===7?link('sounds/16','再訪の返事を聞き分ける','textbtn'):''}
 ${i===9?btn('photos','島の写真を見る','outline'):''}
 ${(l.series==='dig'||l.series==='travel'||l.series==='coptic'&&l.listen)?digLinks(i):l.series==='coptic'&&digTalk(i)>=0?link('talk/'+digTalk(i),'会話を練習','textbtn'):''}<div id="lessonVoiceRecording">${realClip(c)}</div>
 </div><div class="panel sidebox"><h3>声に出して練習</h3>${recorder()}${note(c)}</div>
 <div class="panel sidebox"><h3>この課のカード</h3><div class="tiles">${l.cards.map((a,k)=>link(`lesson/${i}/${k}`,k+1,'smalltile '+(k===j?'selected':''))).join('')}</div>
 ${btn('practice',ic('cards',18)+'日本語から思い出す','outline wide',`data-set="lesson" data-i="${i}"`)}</div></aside></div>`;
}
function finish(){
 if(!state.done.includes(idx))state.done.push(idx);
 for(let c of phrases.filter(c=>c.group===idx))state.levels[c.id]??={stage:0,due:day()};
 state.current=null;save(true);header();
 main.innerHTML=`<section class="panel complete">${pic(idx)}<div class="over">LESSON COMPLETE</div><h1>「${less[idx].title}」を学びました</h1><p>今の${less[idx].cards.length}枚を、今度は日本語だけで言ってみましょう。</p><div class="line middle">${btn('practice',less[idx].cards.length+'枚を復習する','primary',`data-set="lesson" data-i="${idx}"`)}${less[idx].series==='dig'||less[idx].series==='travel'||less[idx].series==='coptic'&&less[idx].listen?link(listenRoute(idx),'聞き取りに進む','outline'):less[idx].series==='coptic'?link('coptic','訪問編へ戻る','outline'):idx===10?link('sim/0','調査を体験する','outline'):link(idx===7?'nubia':`lesson/${idx+1}/0`,idx===7?'ノビーン語調査編':'次のレッスン','outline')}</div>${link(endlink(idx),'一覧に戻る','textbtn')}</section>`;
 window.scrollTo(0,0)
}


function indexMenu(type,items,i){return `<aside class="panel indexmenu">${items.map((item,j)=>link(`${type}/${j}`,`<span>${pad(j+1)}</span><b>${item.title}</b>${state[type]?.includes(j)?ic('check',17):''}`,i===j?'now':'')).join('')}</aside>`}
// Pronunciation lab: the same pair of participants, two grammatical roles.
// sound-drills.js loads on its own route.

function lab(type,i){
 const phon=type==='sounds',ls=phon?sounds:grammar,t=ls[i];
 attempt=phon?{}:{pool:mix(t.drill.tokens.map((_,k)=>k)),chosen:[]};
 if(!phon){if(attempt.pool.every((a,b)=>a===b))attempt.pool.reverse();return grammarStudy(i)}
 return head('PRONUNCIATION','発音ラボ','口の動きと音の対立を確かめ、自分の声で試しましょう。','<div class="line">'+link('letters',ic('note',16)+'文字表','outline')+link('listen',ic('phones')+'録音で聞き取り','secondary')+'</div>')+
 `<div class="lab">${indexMenu(type,ls,i)}<div class="stack"><section class="panel study"><div class="over">SOUND ${pad(i+1)} / ${pad(ls.length)}</div><h2>${t.title}</h2><div class="pattern">${t.focus+'　'+t.ipa}</div><p>${t.how}</p>${memory(t.hook,'思い出す手がかり')}${['translationReview','languageChoice','promptReview','wordEndReview','throatReview','emphaticReview','geminateReview','vowelLengthReview','voicingReview','articleLinkReview'].includes(t.fieldFocus)?translationReviewLesson(t):t.fieldFocus==='sourceReview'?sourceReviewLesson(t):t.fieldFocus==='inference'?inferenceLesson(t):t.fieldFocus==='attribution'?attributionLesson(t):t.fieldFocus==='evidence'?evidenceLesson(t):t.fieldFocus==='condition'?conditionLesson(t):t.fieldFocus==='scope'?scopeLesson(t):t.fieldFocus==='revision'?revisionLesson(t):t.fieldFocus==='contrast'?contrastLesson(t):t.fieldFocus==='clarity'?clarityLesson(t):t.fieldFocus==='ease'?easeLesson(t):t.fieldFocus==='pace'?paceLesson(t):t.fieldFocus==='location'?whereLesson(t):t.fieldFocus==='noticing'?noticeLesson(t):t.fieldFocus==='repetitions'?repLesson(t):t.fieldFocus==='takes'?takeLesson(t):t.fieldFocus==='address'?addressLesson(t):t.fieldFocus==='elicitation'?rowLesson(t):t.fieldFocus==='gate'?gateLesson(t):t.fieldFocus==='station'?stationLesson(t):t.fieldFocus==='clock'?clockLesson(t):t.fieldFocus==='visit'?visitLesson(t):t.fieldFocus==='resume'?resumeLesson(t):t.fieldFocus==='wait'?waitLesson(t):t.fieldFocus==='media'?mediaLesson(t):t.fieldFocus==='recipient'?recipientLesson(t):t.fieldFocus==='recording'?recordingLesson(t):t.fieldFocus==='friction'?frictionLesson(t):examples(t.examples)}${readingButtons()}<h3>声に出す</h3><p>${t.practice}</p>${recorder()}${phoneticNotice()}</section>
 <section class="panel study" id="drill">${drill(type,i)}</section></div></div>`
}
function drill(type,i){
 const phon=type==='sounds',items=phon?sounds:grammar,t=items[i],a=attempt,d=t.drill;
 const pieces=phon?[]:wordParts({...d,ar:d.tokens.join(' ')}).map(w=>lineWords({...w,ja:w.gloss},'drillword'));
 const q=phon?`<div class="choices">${t.options.map((x,j)=>btn('select',esc(x),'choice '+(a.answer===j?(a.pass?'ok':'no'):''),`data-i="${j}" ${a.pass?'disabled':''}`)).join('')}</div>`:
 `<div dir="rtl" class="tokens targetzone">${a.chosen.length?a.chosen.map((j,k)=>btn('remove',pieces[j],'token',`data-i="${k}" ${a.pass?'disabled':''}`)).join(''):'<small>最初の語を選ぶと右端に入ります</small>'}</div><div class="tokens" dir="rtl">${a.pool.map(j=>btn('insert',pieces[j],'token',`data-i="${j}" ${a.chosen.includes(j)?'disabled':''}`)).join('')}</div>
 ${!a.pass?`<div class="line">${btn('validate','答え合わせ','primary',a.chosen.length===a.pool.length?'':'disabled')}${btn('clear','並べ直す','outline')}${btn('hint','ヒント','textbtn')}</div>`:''}`;
 const ch=phon?null:chapterOf(i);
 const next=t.fieldFocus==='articleLinkReview'?link('sounds/9','定冠詞の同化の復習へ'):t.fieldFocus==='voicingReview'?link('sounds/0','ج と ق の発音の復習へ'):t.fieldFocus==='vowelLengthReview'?link('sounds/8','語の強勢の復習へ'):t.fieldFocus==='geminateReview'?link('sounds/7','子音の長さの復習へ'):t.fieldFocus==='emphaticReview'?link('sounds/5','普通音と強調音の復習へ'):t.fieldFocus==='throatReview'?link('sounds/40','語末子音と再発話の復習へ'):t.fieldFocus==='wordEndReview'?link('sounds/26','同じ速さで再発話を依頼する'):t.fieldFocus==='promptReview'?link('sounds/38','言語選択の復習へ'):t.fieldFocus==='languageChoice'?link('sounds/37','言い換え・翻訳の復習へ'):t.fieldFocus==='translationReview'?link('sounds/36','情報源の総復習へ'):t.fieldFocus==='sourceReview'?link('sounds/35','観察と推量を復習する'):t.fieldFocus==='inference'?link('grammar/185','手がかりから様子を推し量る'):t.fieldFocus==='attribution'?link('grammar/184','証言と文書の出所を練習する'):t.fieldFocus==='evidence'?link('grammar/183','直接聴取と伝聞を練習する'):t.fieldFocus==='condition'?link('grammar/182','mahma の条件範囲を練習する'):t.fieldFocus==='scope'?link('grammar/181','否定の作用域を練習する'):t.fieldFocus==='revision'?link('grammar/180','部分訂正を練習する'):t.fieldFocus==='contrast'?link('grammar/179','話題を対照させる'):t.fieldFocus==='clarity'?link('grammar/178','話題を組み立てる'):t.fieldFocus==='ease'?link('grammar/177','答え方を相手にゆだねる'):t.fieldFocus==='pace'?link('grammar/176','「〜せずに」を組み立てる'):t.fieldFocus==='location'?link('grammar/175','語の位置を組み立てる'):t.fieldFocus==='noticing'?link('talk/3','会話で聞き返す'):t.fieldFocus==='repetitions'?link('talk/3','声調と母音長の会話へ'):t.fieldFocus==='takes'?link('grammar/173','二つの条件を組み立てる'):t.fieldFocus==='address'?link('lesson/3/3','聞き返しの会話へ'):t.fieldFocus==='elicitation'?link('grammar/166','再発話と別の語を復習する'):t.fieldFocus==='gate'?link('grammar/164','調査で候補を絞る'):t.fieldFocus==='station'?link('lesson/7/7','別れの挨拶へ'):t.fieldFocus==='clock'?link('lesson/7/6','待ち合わせ場所も相談する'):t.fieldFocus==='visit'?link('lesson/7/3','次の約束を練習する'):t.fieldFocus==='resume'?link('talk/1','録音と同意の会話へ'):t.fieldFocus==='wait'?link('grammar/143','別の依頼を組み立てる'):t.fieldFocus==='media'?link('talk/4','録音の扱いを相談する'):t.fieldFocus==='recording'?link('talk/4','録音の扱いを相談する'):t.fieldFocus==='friction'?link('talk/4','削除の依頼に応じる'):t.fieldFocus==='recipient'?link('talk/4','録音後の会話で使う'):ch?.tier!=null&&i===ch.start+ch.size-1?link(unitPath(ch),'この章の語彙と章末練習へ'):i<items.length-1?link(`${type}/${i+1}`,phon?'次の問題':'次の課へ'):link(phon?'listen':'review',phon?'会話を聞く':'復習へ');
 return `<div class="over">${phon?'聞き分けのポイント':'語順トレーニング'}</div><h3>${phon?t.question:d.ja}</h3>${phon?'':`<div class="g-model"><b>お手本</b>${gPlayback({ar:d.tokens.join(' '),lat:d.lat})}</div>`}${q}<div aria-live="polite">${a.pass?`<div class="result ok"><b>${ic('check',18)} 正解</b><p>${phon?t.why:d.why}</p>${phon?'':`<div class="line">${lineWords({...d,ar:d.tokens.join(' ')},'exwords',true)}</div>`}</div>${phon?next:''}`:a.error?`<p class="error">${a.error}</p>`:''}</div>`
}
function redrawDrill(){
 if(page==='grammar'&&playing&&$('#drill')?.contains?.(playing))stop();
 if(attempt.pass&&!state[page].includes(idx)){state[page].push(idx);save(true);if(page==='grammar'){$('.courseSide').outerHTML=withinChapter(idx);focusChapter()}}
 $('#drill').innerHTML=drill(page,idx)
}
function listening(i){
 const a=listen[i],media=a.src.endsWith('.mp4')?'video':'audio';
 return head('LISTENING','録音で聞き取り','オレゴン大学の教材から、会話の一部分に耳を澄ませます。','<div class="line">'+link('voices','実録音と合成音声','outline')+link('sounds','発音ラボ','outline')+'</div>')+
 `<div class="lab">${indexMenu('listen',listen,i)}<div class="stack"><section class="panel study"><div class="over">TRACK ${pad(i+1)} / ${pad(listen.length)}</div><h2>${a.title}</h2><p>${a.cue}</p>
 <${media} id="track" preload="none" playsinline controls referrerpolicy="no-referrer" src="${a.src}"></${media}>
 <div class="line mediaActions">${[.75,1,1.25].map(x=>btn('speed',x+' 倍','chip '+(x===1?'on':''),`data-rate="${x}"`)).join('')}${btn('fromstart',ic('review',16)+'冒頭から','textbtn')}</div>
 <div id="mediaMsg" role="status"></div><p class="fine">再生には通信が必要です。${ext(a.page,'原典ページ')}　${ext(a.src,'音源を直接開く')}</p>
 <details class="detail"><summary>聞き取りの答えを見る</summary>${noteBox(a.answer)}${i===1||i===2?link('sounds/10','同じ母音で「あなたに」を練習','textbtn'):''}</details>
 ${recorder()}<div class="actions">${link('listen/'+((i+1)%listen.length),i===listen.length-1?'最初の音源':'次の音源','outline')}</div></section>
 <p class="fine">${credit()}</p></div></div>`
}
function credit(){return `© 2023 David Hollenberg, Amira Ghazy, Abdulrahman Eissa, Hanan Elsherif, Benjamin Loy & Kerlos Rizk. ${ext('https://opentext.uoregon.edu/introarabic/','Introduction to Arabic: Egyptian Arabic for first-year students')}, University of Oregon. ${ext('https://creativecommons.org/licenses/by-nc/4.0/','CC BY-NC 4.0')}（別記を除く）。音源は提供元から直接再生します。聞き取り課題と日本語解説は本教材用に作成しました。`}
function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\p{M}\u0640\s?？،؟.・-]/gu,'').replace(/[ʔʕ']/g,'').replaceAll('ى','ي').replaceAll('ة','ه')}
function focusChapter(){
 const a=$('.courseSelect .now');if(!a)return;
 const s=a.parentElement;s.scrollTop=a.offsetTop-(s.clientHeight-a.clientHeight)/2;s.scrollLeft=a.offsetLeft-(s.clientWidth-a.clientWidth)/2;
}
function filtered(){
 const pool=page==='words'?vocab:page==='saved'?all.filter(c=>state.stars.includes(c.id)):phrases;
 const matched=pool.filter(c=>(page!=='words'||range<0||c.group>=collections[range].start&&c.group<collections[range].start+collections[range].size)&&(!starOnly||state.stars.includes(c.id))&&(category===-1||category===c.group||category===-2&&c.group>=8&&c.group<11||category===-3&&less[c.group]?.series==='coptic'||category===-4&&less[c.group]?.series==='dig'||category===-5&&less[c.group]?.series==='travel')&&(!query||matchKana(c,query)||[c.ar,c.ja,c.lat,c.tag,c.memo,genderCard(c).ar,genderCard(c).lat].some(v=>(normalize(query)?normalize(v).includes(normalize(query)):v.includes(query.trim())))))
 if(!query)return matched.map(c=>genderCard(c));
 return matched.map(c=>({c,rank:rankTerm(c,query.trim())})).sort((a,b)=>a.rank-b.rank).map(x=>genderCard(x.c))
}
function finder(){
 const word=page==='words',saved=page==='saved';
 return head(saved?'BOOKMARKS':word?'VOCABULARY':'FIELD GUIDE',saved?'保存したカード':word?'単語帳':'現地フレーズ',saved?'持ち歩きたい表現を、まとめて復習できます。':word?groups.length+'分野・'+vocab.length+'語。絵札をタップして、発音と覚え方を確かめましょう。':'調査中に探して、聞いて、大きな文字で相手に見せられます。',word?btn('practice',ic('cards')+'この範囲から10語','primary practiceButton','data-set="ten"'):saved?'':btn('offline',ic('download',19)+'持ち出し用に保存','outline'))+
 `${word&&typeof MasriVocab!=='undefined'?MasriVocab.banner():''}${word?'<div class="vg-references"><span id="wordBack">'+wordBack()+'</span>'+link('plurals','不規則複数形一覧','textbtn')+link('verbs','動詞活用一覧','textbtn')+'</div>'+lexMenu():''}<div class="filters"><label class="search">${ic('search')}<input type="search" id="search" placeholder="日本語・アラビア語・翻字・カナで検索" aria-label="検索" value="${esc(query)}"></label>
 ${saved?'':`<select aria-label="分野を選択" id="category">${word?wordOptions():`<option value="-1">${word?'すべての分野':'すべての場面'}</option>${word?'':'<option value="-2">ノビーン語調査編・全3課</option><option value="-3">コプト正教会・修道院訪問編</option><option value="-4">発掘・文字資料判読編</option><option value="-5">エジプト各地の旅</option>'}${(word?groups:less.map(x=>x.title)).map((n,i)=>`<option value="${i}">${n}</option>`).join('')}`}</select>${btn('only',ic('mark',18)+'保存のみ','outline','aria-pressed="false"')}`}</div>
 ${page==='field'?`<div class="chips">${[[2,'録音と同意'],[3,'聞き返し'],[4,'意味の確認'],[-2,'ノビーン語調査'],[-3,'教会・修道院'],[-4,'発掘・文字資料'],[-5,'エジプト各地の旅']].map(([k,n])=>btn('cat',n,'chip',`data-i="${k}"`)).join('')}${btn('photos','島の写真','chip')}</div>`:''}
 <div id="found">${results()}</div>`
}
function results(){
 const full=filtered(),paged=page==='words'||page==='saved'||page==='field';
 if(paged)wordPage=Math.max(0,Math.min(wordPage,Math.ceil(full.length/pageSize)-1));
 const arr=paged?full.slice(wordPage*pageSize,(wordPage+1)*pageSize):full;
 const total=paged&&full.length>pageSize?(wordPage*pageSize+1)+'〜'+(wordPage*pageSize+arr.length)+' / '+full.length:full.length;
 return (page==='words'&&collections[range]?.file==='archaeology'?'<p class="notebox">発掘編の会話から、よく使う形で収録しました。il- や iṭ- などは定冠詞です。絵を押すと語の使い分けを読めます。</p>':'')+(page==='words'&&(collections[range]?.file==='academic'||collections[range]?.file==='advancedVocab')?'<p class="notebox">研究用語には大学や資料館で使う改まった語も含みます。特に ق は語や話者、改まりの程度で q と ʔ の間に揺れがあります。</p>':'')+`<div class="sectionrow totals"><span aria-live="polite">${total} 件</span>${readingButtons()}${arr.length&&page==='words'?btn('quizWords',ic('target',17)+'単語テスト','textbtn')+btn('practice','全'+full.length+'語を練習','textbtn','data-set="search"'):arr.length?btn('practice',ic('cards',18)+'この範囲を練習','textbtn','data-set="search"'):''}</div>`+(!arr.length?`<div class="panel empty">${page==='saved'?'カードのしおりを押すと、ここに集まります。':'一致するカードがありません。'}<div>${page==='saved'?link('field','フレーズを探す','outline'):btn('reset','条件をクリア','outline')}</div></div>`:`<div class="resultgrid">${arr.map(c=>`<article class="panel mini"><div class="sectionrow"><span class="muted">${c.tag}</span>${mark(c)}</div>
 ${c.id.startsWith('w')&&typeof MasriVocab!=='undefined'?MasriVocab.art(c,'tile'):''}<div class="openCard">${genderTag(c)}${lineWords(c,'gridwords','audio')}${c.wg?`<b>${c.ja}</b>`:''}</div>
 <div class="sectionrow"><div class="line">${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div>${btn('show',page==='field'?'大きく表示':'覚え方を見る','textbtn cardOpenDetails',`data-id="${c.id}"`)}</div></article>`).join('')}</div>${paged?turnPage(full.length):''}`)
}
function updateResults(resetPage=true){
 syncWordPath();
 if(resetPage)wordPage=0;
 $('#found').innerHTML=results();applyKana();
 if($('.practiceButton')){
  const size=filtered().length;
  $('.practiceButton').disabled=!size;
  $('.practiceButton').innerHTML=ic('cards')+(size?'この範囲から'+Math.min(10,size)+'語':'該当する語なし')
 }
 if($('#category'))$('#category').value=category;
 $$('[data-act=cat]').forEach(x=>x.classList.toggle('on',category===+x.dataset.i));
 if($('[data-act=only]'))$('[data-act=only]').setAttribute('aria-pressed',starOnly);
}
function cardModal(c,items=filtered()){
 c=genderCard(c);
 const nav={cards:true,items,at:items.findIndex(x=>x.id===c.id),rtl:false,page,noun:page==='words'?'単語':page==='field'?'フレーズ':'カード'};
 openModal(c.tag,`<div class="sectionrow">${btn('copy',ic('copy',18)+'アラビア語をコピー','textbtn',`data-id="${c.id}"`)}${mark(c)}</div>${c.id.startsWith('w')&&typeof MasriVocab!=='undefined'?MasriVocab.art(c):''}${viewCard(c)}${c.gloss?`<div class="gloss">${c.gloss}</div>`:''}${memory(c.memo)}<p>${c.note||''}</p>${c.id.startsWith('w')&&window.MasriBoot?.light?btn('loadUsage','全レッスンから用例を探す','textbtn',`data-id="${c.id}"`):cardConnections(c)}${note(c)}<div class="line middle">${c.gloss&&c.id.startsWith('p')?link(`lesson/${c.group}/${c.id.split('-')[1]}`,'この場面を学ぶ','outline'):''}${btn('practice','復習する','primary',`data-set="one" data-id="${c.id}"`)}</div>${phoneticNotice()}`,nav)
}
const plans=[1,3,7,14,30,60];
function review(){
 const n=due().length,remaining=all.filter(c=>state.levels[c.id]?.due>day());
 return head('REVIEW','思い出す練習','日本語を見て先に声に出します。答えを開いたら、言えたかどうかで次回を決めます。')+`<div class="columns"><div class="stack"><div class="panel study"><div class="over">今日の復習</div><h2>${n?`${n} 枚のカード`:'今すぐ復習するカードはありません'}</h2><p>${n?'言えなかったカードは、今日のうちにもう一度。':remaining.length?`次の復習は ${Math.min(...remaining.map(c=>state.levels[c.id].due))-day()} 日後です。`:'まずは下のメニューで5枚だけ練習しましょう。'}</p>
 ${n?btn("practice","復習を始める","primary",'data-set="due"'):btn('practice','5枚で腕試し','primary','data-set="first"')}</div>
 <div class="panel sidebox">${lead('テーマを選ぶ','cards')}<div class="practices">${[['nub','ノビーン語調査から5枚'],['coptic','教会・修道院訪問から5枚'],['dig','発掘・文字資料から5枚'],['travel','旅行編から5枚'],['random','全フレーズから5枚'],['word','単語から10枚'],['syntax','文法の例文から5枚'],['paradigm','人称と活用から8枚'],['saved',`保存したカード（${state.stars.length}枚）`]].map(([key,n])=>btn('practice',ic('play',14)+n,'outline',`data-set="${key}" ${key==='saved'&&!state.stars.length?'disabled':''}`)).join('')}</div></div></div>
 <aside class="stack"><div class="panel sidebox">${lead('復習の間隔','clock')}<p>「言えた」は翌日、3日後、7日後、14日後、30日後、60日後と間隔が伸びます。「もう一度」は今日、「迷った」は翌日です。</p></div>${simLinks()}</aside></div>`
}
function practice(b){
 let type=b.dataset.set;
 const sets={syntax:mix(usageCards).slice(0,5),paradigm:mix(formCards).slice(0,8),ten:mix(filtered()).slice(0,10),grammar:usageCards.filter(a=>a.grammarNo===+b.dataset.i),forms:formCards.filter(a=>+b.dataset.i<forms.length?a.form===+b.dataset.i:a.person===+b.dataset.i-forms.length),lesson:phrases.filter(c=>c.group===+b.dataset.i),one:[get(b.dataset.id)],search:filtered(),due:due(),first:phrases.slice(0,5),nub:mix(phrases.filter(c=>c.group>=8&&c.group<11)).slice(0,5),coptic:mix(phrases.filter(c=>less[c.group].series==='coptic')).slice(0,5),dig:mix(phrases.filter(c=>less[c.group].series==='dig')).slice(0,5),travel:mix(phrases.filter(c=>less[c.group].series==='travel')).slice(0,5),random:mix(phrases).slice(0,5),word:mix(vocab).slice(0,10),saved:all.filter(c=>state.stars.includes(c.id))};
 const section=type==='unit'?chapters[+b.dataset.i]:null;
 const cards=section?usageCards.filter(c=>lessonList(section).includes(c.grammarNo)):sets[type];
 if(!cards?.length)return toast('練習するカードを選んでください。');
 session={cards:mix(cards),index:0,front:true,retry:[],success:0,returnTo:section?unitPath(section):type==='grammar'?'grammar/'+b.dataset.i:type==='dig'||(type==='lesson'&&less[+b.dataset.i]?.series==='dig')?'dig':type==='travel'||(type==='lesson'&&less[+b.dataset.i]?.series==='travel')?'travel':null};
 if(modal.open)modal.close();
 if(page==='train')route();else location.hash='train';
}
function train(){
 if(!session)return review();
 const {index:i,cards,front,retry,success}=session,c=genderCard(cards[i]);
 if(!c)return `<section class="panel complete">${pic(7)}<div class="over">REVIEW</div><h1>${cards.length}枚を練習しました</h1><p>言えた ${success} 枚　・　迷った ${cards.length-success-retry.length} 枚　・　もう一度 ${retry.length} 枚</p><div class="line middle">${retry.length?btn('retry','もう一度のカードを再練習'):''}${session.returnTo?link(session.returnTo,'この章に戻る'):''}${link('review','復習メニュー','outline')}${link('home','ホーム','outline')}</div></section>`;
 return `<section class="panel study compact"><div class="sectionrow"><b>${c.tag}　${i+1} / ${cards.length}</b>${mark(c)}</div>${bar(i+1,cards.length)}
 ${c.id.startsWith('w')&&typeof MasriVocab!=='undefined'?MasriVocab.art(c):''}<div class="center"><p>${front?'カイロのことばで、どう言いますか？':'声に出した形と比べてみましょう。'}</p><h2>${c.ja}</h2></div>${front?`<div class="recall">${btn('reveal','答えを見る')}</div><details class="detail"><summary>ヒントを開く</summary>${memory(c.memo)}</details>`:`${viewCard(c,false)}${memory(c.memo)}${state.notes[c.id]?`<p>${esc(state.notes[c.id])}</p>`:''}<div class="judge">${['もう一度','迷った','言えた'].map((n,k)=>btn('grade',`${n}<small>${k===0?'今日':k===1?'明日':plans[Math.min(state.levels[c.id]?.stage||0,5)]+'日後'}</small>`,k===2?'primary':'outline',`data-i="${k}"`)).join('')}</div>`}
 ${link(session.returnTo||'review',session.returnTo?'練習を終えて章に戻る':'復習を終える','textbtn')}</section>`
}
function grade(v){
 const c=session.cards[session.index],n=state.levels[c.id]?.stage||0;
 state.levels[c.id]={due:day()+(v===0?0:v===1?1:plans[Math.min(n,5)]),stage:v===2?Math.min(n+1,5):0};
 if(v===0)session.retry.push(c);
 if(v===2)session.success++;
 session.index++;session.front=true;save(true);header();main.innerHTML=train();applyKana();window.scrollTo(0,0)
}


const photo=(i)=>`<div class="stimulus">${(i===2?[0,1]:[i]).map(n=>`<img src="assets/island${n}.webp" alt="島が${n?'三つ':'一つ'}写った練習用の画像">`).join('')}</div><small>練習用の生成画像です。実在の場所の記録ではありません。</small>`;
function simLinks(){return `<div class="panel sidebox"><h3>ノビーン語調査を体験</h3>${link('talk',ic('mic')+'声で話しかける','sidelink')}${sims.map((x,i)=>link('sim/'+i,ic(state.sims.includes(i)?'check':'chat',19)+x.title,'sidelink '+(page==='sim'&&i===idx?'active':''))).join('')}</div>`}
function sim(i){
 const s=sims[i],r=s.rounds[simStep];
 return head('ASWAN　/　ROLE PLAY',s.title,s.context,link('nubia','調査編へ戻る','outline'))+`<div class="columns"><section class="panel study" id="role">
 ${r?`<div class="over">場面 ${simStep+1} / ${s.rounds.length}</div>${bar(simStep+1,s.rounds.length)}${r.photo!=null?photo(r.photo):''}
 ${r.said?`<div class="bubble">協力者${lineWords(phrases.find(x=>x.ar===r.said[0])||{ar:r.said[0],lat:r.said[1],ja:'朝のあいさつ'},'exwords',true)}<div class="line">${sound({ar:r.said[0],lat:r.said[1]})}</div></div>`:''}
 <h3>${r.cue}</h3><p>宮川先生なら、どう声をかけますか？</p><div class="choices">${r.options.map((id,j)=>{let c=get('p'+id);return `<div class="line">${btn('role',lineWords(c,'choicewords'),'choice grow',`data-i="${j}"`)}${sound(c)}</div>`}).join('')}</div><div aria-live="polite" id="roleResult"></div>`:
 `<div class="complete">${pic(8+i)}<h2>おつかれさまでした</h2><p>全${s.rounds.length}場面を練習しました。${simFails?`選び直した回数は${simFails}回です。`:'すべて一度で正解です。'}</p><div class="line middle">${btn('repeatSim','もう一周','outline')}${i<2?link('sim/'+(i+1),'次の実習'):link('nubia','調査編に戻る')}</div></div>`}</section>
 <aside class="stack">${simLinks()}<div class="panel sidebox"><h3>役割を分ける</h3><p>選択肢は聞き手のエジプト・アラビア語です。ノビーン語の回答は協力者に委ねます。</p>${link(`lesson/${8+i}/0`,'関連フレーズを学ぶ','textbtn')}</div></aside></div>`
}
function chooseRole(k,b){
 const r=sims[idx].rounds[simStep],yes=k===r.key,c=get('p'+r.options[k]);
 if(!yes)simFails++;
 $$('#role .choice').forEach(el=>{el.classList.remove('no');if(yes)el.disabled=true});
 b.classList.add(yes?'ok':'no');
 $('#roleResult').innerHTML=`<div class="result ${yes?'ok':'no'}"><b>${yes?'正解です':'もう一度選びましょう'}</b><p>「${c.ja}」</p><p>${yes?r.why:c.note}</p></div>${yes?btn('simNext',simStep===sims[idx].rounds.length-1?'結果を見る':'次の場面'):''}`;
 $('#roleResult').scrollIntoView({block:'nearest'})
}
// Card lists follow the active filter. Within a sentence, DOM order is Arabic reading order.
let detailNav=null;
function detailDirection(left,rtl){return left===rtl?1:-1}
function detailSteps({items,at,rtl,noun}){
 if(items.length<2||at<0)return '';
 const arrow=side=>{
  const left=side==='Left',step=detailDirection(left,rtl);
  const label=(step===1?'次の':'前の')+noun;
  const graphic=ic('arrow'+side,20);
  const key='Arrow'+side;
  return btn('stepDetail',left?graphic+label:label+graphic,'outline',
   `data-i="${step}" aria-keyshortcuts="${key}" title="${label}（${left?'←':'→'}）" ${items[at+step]?'':'disabled'}`)
 };
 return `<div class="detailSteps" dir="ltr" role="group" aria-label="${noun}の移動">${arrow('Left')}<span aria-live="polite" aria-atomic="true">${at+1} / ${items.length}</span>${arrow('Right')}</div>`
}
function stepDetail(step){
 const nav=detailNav;
 if(!modal.open||!nav||Math.abs(step)!==1)return;
 const next=nav.items[nav.at+step];
 if(!next)return;
 stop();
 if(nav.cards)cardModal(next,page==='saved'||starOnly?filtered():nav.items);
 else wordDetails(next,true);
 const same=$(`[data-act="stepDetail"][data-i="${step}"]:not(:disabled)`,modal);
 (same||$('[data-act="stepDetail"]:not(:disabled)',modal)||$('[data-act="close"]',modal))?.focus({preventScroll:true})
}
function returnToDetail(nav){
 if(!nav||nav.page!==page||modal.open)return;
 const current=nav.items[nav.at];
 if(!current)return;
 let target=current;
 if(nav.cards){
  const full=filtered();
  const index=full.indexOf(current);
  if(index<0)return;
  const leaf=Math.floor(index/pageSize);
  if(wordPage!==leaf){wordPage=leaf;updateResults(false)}
  target=$(`#found .cardOpenDetails[data-id="${current.id}"]`)
 }
 if(!target?.isConnected)return;
 target.focus({preventScroll:true});
 (target.closest('.mini')||target).scrollIntoView({block:'nearest',inline:'nearest'})
}
modal.addEventListener('keydown',e=>{
 if(!detailNav||detailNav.items.length<2||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.isContentEditable||e.target.closest('textarea,input,select,[role="textbox"]'))return;
 e.preventDefault();
 stepDetail(detailDirection(e.key==='ArrowLeft',detailNav.rtl))
});

function openModal(title,body,nav=null){
 detailNav=nav;
 const steps=nav?detailSteps(nav):'';
 const modalVoice=nav?.cards||title==='宮川先生の学習記録';
 modal.classList.toggle('withSteps',!!steps);
 if($('#toast'))document.body.append($('#toast'));
 modal.innerHTML=`<div class="modHead"><h2 id="modal-title">${title}</h2>${btn("close",ic("close",23),"icon",'aria-label="閉じる"')}${steps}${modalVoice?'<div class="modalVoice">'+voicePicker()+'</div>':''}</div><div class="modbody">${body}</div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;applyKana()
}
function profile(){

 openModal("宮川先生の学習記録",`<div class="stats">${[['学習日',state.days.length+'日'],['レッスン',state.done.length+'/'+less.length],['発音',state.sounds.length+'/'+sounds.length],['文法',state.grammar.length+'/'+grammar.length]].map(([t,n])=>`<div><strong>${n}</strong>${t}</div>`).join('')}</div><p>${persistent?'進捗とメモは、このブラウザに保存されます。':'この環境では保存を利用できません。'} 音声ロールプレイは ${state.talks?.length||0} / ${DATA.dialogues.length} 場面を完了。復習に ${due().length} 枚、しおりに ${state.stars.length} 枚あります。</p>
 <h3>単語の下の表示</h3>${readingButtons()}<h3>カイロ口語の音声</h3>
 <p class="fine">選んだ声で「元気？」を試聴できます。教材の翻字に合わせたエジプト・アラビア語の合成音声です。</p>
 ${lineWords(phrase(0,0),'exwords')}${controls(phrase(0,0))}
 <div class="line middle">${link('voices','話者の実録音と比べる','textbtn')}${link('listen','会話を聞く','textbtn')}${btn('guide','参考資料','textbtn')}</div>`)
}
function guide(){
 openModal("使い方と参考資料",`<h3>まず、3分だけ</h3><ol><li>イラストの物を思い浮かべ、カードの音を聞きます。転写と見比べて一度まねします。</li><li>同じ課の「日本語から思い出す」で答えを隠し、先に声を出します。「もう一度」のカードだけもう一周。</li><li>「会話」で例文を開いて質問し、相手の返答を聞きます。二周目は例文や字幕を隠します。「現地フレーズ」は検索でき、通信なしで読むためのファイルも作れます。</li></ol>
 <details class="detail"><summary>翻字・カタカナ・グロスの見方</summary>${keyText()}</details><h3>学習用の転写</h3><p>カイロの日常会話を目安にした広い表記です。ā ī ū ē ō は長母音、重ねた子音は重子音。ハイフンは分解の手がかり。語頭の声門閉鎖や連続発話での母音の脱落・短縮はすべてを示していません。発音ラボでは IPA を併記します。</p>
 <div class="key">${[['ج','g [ɡ]'],['ق','ʔ [ʔ]・q [q]'],['ع','ʕ [ʕ]'],['ح','ḥ [ħ]'],['ش','š [ʃ]'],['خ','ḫ [χ~x]'],['غ','ġ [ʁ~ɣ]'],['ص','ṣ [sˤ]'],['ض','ḍ [dˤ]'],['ط','ṭ [tˤ]'],['ظ','ẓ [zˤ] など'],['ء','ʔ [ʔ]']].map(([s,x])=>`<div>${ar(s)} ${x}</div>`).join('')}</div>
 <p>口語の綴りには幅があります。ق は語・場面によって [q] でも発音されます。現在の会話の性・数と聞き手への敬意を確認して例文を使い分けてください。</p>
 <p>古代エジプト語、コプト語、ドイツ語の知識を使うヒントは、特記のない限り覚えるための連想です。入門から上級までの難度は本教材の目安です。例文と練習は学習用の作例で、地域調査による実例の転記ではありません。</p>
 <h3>調査に使うとき</h3><p>説明や同意には相手が理解できる言語を選びます。参加、録音、保存、第三者との共有、公開はそれぞれ相談し、保留や中止の希望を尊重します。練習用の録音ボタンは自分の発音の聞き直し用です。</p>
 <h3>レベル別の学び方</h3><p>まずは入門の「文字と音・名前」で、文字の点と長い母音を確認します。初級は街や宿、初中級は録音の相談、中級は音の比較、上級は解釈と根拠を伝える練習に進みます。全体の文法目次では第1〜8章が項目別、第9章以降がレベル別です。</p>
 <div class="line">${link('levels','レベル別に学ぶ','outline')}${link('letters','アラビア文字28字','outline')}</div>
 <h3>参照した教材・文献</h3>
 <ul>${[
 ['https://resources.lingualism.com/egyptian-arabic/egyptian-arabic-orthography/','Lingualism · エジプト口語の書き方'],
 ['https://opentext.uoregon.edu/introarabic/back-matter/useful-vocabulary/','オレゴン大学 · 基本の語彙'],
 ['https://www.lisaanmasry.org/grammar/prepositions.html','Lisaan Masry · 前置詞と時間の範囲'],
 ['https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf','Lexique arabe-français · 依頼や時を表す口語の用例'],
 ['https://repository.essex.ac.uk/14470/1/descript-revised-named.pdf#page=28','Egyptian Arabic · ʕala ma と時間節'],
 ['https://www.danielpipes.org/books/an-arabists-guide-to-egyptian-colloquial.pdf','An Arabist’s Guide to Egyptian Colloquial · 数量と経験の言い方'],
 ['https://www.tufs.ac.jp/common/fs/ilr/contents/ronshuu/22/jilr_22_sp_data_egyptian%20arabic_nagato.pdf','東京外国語大学 · エジプトのアラビア語のデータ'],
 ['https://www.lisaanmasry.org/online/verb.php?cn=450&id=755&ui=','Lisaan Masry · 同意を示す動詞の活用'],
 ['https://elon.io/grammar/egyptian-arabic/culture/food','Elon · 食堂での頼み方'],
 ['https://elon.io/grammar/egyptian-arabic/negation/scope','Elon · 否定の作用域'],
 ['https://elon.io/grammar/egyptian-arabic/discourse/evidence-inference','Elon · 手がかりと推論'],
 ['https://elon.io/grammar/egyptian-arabic/pragmatics/agreement-disagreement','Elon · 同意と反論'],
 ['https://elon.io/grammar/egyptian-arabic/demonstratives-relatives/headless-relatives','Elon · 先行詞のない関係節'],
 ['https://coelang.tufs.ac.jp/modules/ar-eg/gmod/steplist.html','東外大言語モジュール · エジプトのアラビア語 文法'],
 ['https://www.bibalex.org/Manuscriptscenter/ar/event/details.aspx?id=33','アレクサンドリア図書館 · 写本目録の語彙'],
 ['https://egymonuments.gov.eg/ar/subportals-group/coptic-museum/coptic-museum/manuscripts/','コプト博物館 · 写本の記述'],
 ['https://www.lisaanmasry.org/grammar/courtesies.html','Lisaan Masry · あいさつ、文法と語彙'],
 ['https://www.lisaanmasry.org/grammar/questions.html','Lisaan Masry · 疑問文'],
 ['https://www.lisaanmasry.org/grammar/pronouns.html','Lisaan Masry · 人称と接尾辞'],
 ['https://www.lisaanmasry.org/grammar/verbs.html','Lisaan Masry · 動詞の形と用法'],
 ['https://www.lisaanmasry.org/grammar/time.html','Lisaan Masry · 時間の表し方'],
 ['https://opentext.uoregon.edu/introarabic/chapter/grammar-noun-adjective-phrase-2/','オレゴン大学 · 名詞と形容詞'],
 ['https://opentext.uoregon.edu/introarabic/chapter/modal-verbs/','オレゴン大学 · 可能・義務・願望'],
 ['https://opentext.uoregon.edu/introarabic/chapter/grammar-prepositions/','オレゴン大学 · 前置詞'],
 ['https://opentext.uoregon.edu/introarabic/chapter/the-relative-pronoun-illi-%D8%A7%D9%84%D9%91%D9%8A/','オレゴン大学 · 関係節'],
 ['https://resources.lingualism.com/egyptian-arabic/numbers/','Lingualism · 数と分数'],
 ['https://resources.lingualism.com/egyptian-arabic/food-and-drink/','Lingualism · 食事と日常語'],
 ['https://elon.io/grammar/egyptian-arabic/verbs/dictionary-form','Elon · 代表形と活用'],
 ['https://www.sciencedirect.com/science/article/abs/pii/S0378216616300340','Marmorstein · yaʕni と談話'],
 ['https://ci.nii.ac.jp/ncid/BA36321098','Abdel-Massih ほか · A Comprehensive Study of Egyptian Arabic, IV. Lexicon（CiNii書誌）'],
 ['https://resources.lingualism.com/egyptian-arabic/egyptian-arabic-pronunciation/','Lingualism · Egyptian Arabic Pronunciation'],
 ['https://assets.cambridge.org/97811087/07305/excerpt/9781108707305_excerpt.pdf#page=9','James P. Allen, Ancient Egyptian Phonology, ch. 1 · コプト語とアラビア語の表記対応'],
 ['https://www.almasryalyoum.com/news/details/3063843','Al-Masry Al-Youm · 宮川創のアラビア文字表記例'],
 ['https://escholarship.org/uc/item/3021c2jw','Asmaa Taha, From Nub to Dahab · エジプトの Fadija'],
 ['https://afrikanistik.phil-fak.uni-koeln.de/sites/inst_afrika/grafiken/mitarbeit/Jakobi/Jakobi_2008_Nubian_EALL.pdf','Angelika Jakobi, Nubian · 言語接触、複数形と声調'],
 ['https://acrossborders.oeaw.ac.at/wp-content/uploads/2018/01/Satzinger-Wordlist-Arabic-Nobiin-2018.pdf','Helmut Satzinger, Word List · スーダンのマハス変種。アラビア語欄はスーダン口語']
 ].map(x=>`<li>${ext(...x)}</li>`).join('')}</ul><p>${credit()}</p>
 <p class="fine">書体　${ext('assets/NOTO-LICENSE.txt','Noto')} / ${ext('assets/CJK-LICENSE.txt','Noto CJK')}</p>`)
}
function offline(){
 const rows=less.map(l=>`<section><h2>${l.title}</h2>${l.cards.map(c=>`<article>${lineWords(c,'offlinewords')}<strong>${c.ja}</strong><div class="latin">${c.lat}</div><details><summary>使い方</summary>${c.note}</details></article>`).join('')}</section>`).join('');
 const doc=`<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Masri 現地フレーズ</title><style>body{max-width:750px;margin:20px auto;color:#173d38;font:17px/1.6 sans-serif;padding:5px 16px}h2{background:#edf4ef;padding:10px}input{position:sticky;top:3px;width:100%;padding:15px;border:solid 1px #24645b;border-radius:10px;font-size:17px}article{padding:12px 0;border-bottom:1px solid #ddd}.inter{display:flex;gap:14px 20px;flex-wrap:wrap;margin:10px 0 18px;justify-content:flex-start}.iw{display:grid;text-align:center;align-content:start;justify-items:center;max-width:100%}.ia{font:32px/1.55 serif}.ir,.latin{font:20px/1.6 Georgia,serif}.ik{font-size:16px;line-height:1.9}.ig{font-size:15px;color:#345}.ik sup,.closed{color:#a24b22}.ik sup{font-weight:bold}.miniC{font-size:.7em}.kunit{white-space:nowrap}strong{display:block}details{margin-top:8px;color:#52655d}@media print{input,details{display:none}article{break-inside:avoid}}${readingGuideCSS}</style><h1>Masri　現地フレーズ</h1><p>カイロ口語・全${phrases.length}表現 ｜ オフライン閲覧版（音声なし）</p><p>各語の翻字とカタカナは左から右へ読みます。小さい字は母音なし。上付きの ʔ は声門閉鎖、ʕ は喉を狭めて発声、ḥ は無声咽頭音、ḫ と ġ は奥の摩擦音、L は l、ṣ ṭ ḍ ẓ は強調音です。</p><input type="search" placeholder="日本語・アラビア語・翻字・カナで検索"><main>${rows}</main><script>(${installReadingGuides.toString()})();document.querySelector('input').oninput=e=>{for(let s of document.querySelectorAll('section')){let any=false;for(let a of s.querySelectorAll('article')){a.hidden=!(s.querySelector('h2').textContent+a.textContent).toLowerCase().includes(e.target.value.toLowerCase());if(!a.hidden)any=true}s.hidden=!any}}<\/script></html>`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([doc],{type:'text/html;charset=utf-8'}));a.download='Masri-Field-Guide.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('通信なしで読めるHTML版です。音声はサイトで再生できます。')
}


// Use curriculum-specific clips only. A system Arabic voice may read in MSA
// even when the requested locale is ar-EG. The old saved URI is ignored.
function currentVoice(){return state.voice==='cairo-f'?'cairo-f':'cairo-m'}
function voiceLabel(){return 'エジプト口語・'+(currentVoice()==='cairo-f'?'女性':'男性')+'合成音声'}
function updateVoice(){
 $$('.voiceStatus').forEach(e=>e.textContent=voiceLabel());
 $$('[data-live-speaker]').forEach(el=>{const f=currentVoice()==='cairo-f';el.classList.toggle('role-f',f);el.classList.toggle('role-m',!f);const a=$('.roleSymbol',el),b=$('.roleName',el);if(a)a.textContent=f?'♀':'♂';if(b)b.textContent=f?'女性':'男性'});
 $$('[data-act="pickVoice"]').forEach(b=>{
  const active=b.dataset.id===currentVoice();
  b.setAttribute('aria-pressed',String(active));b.classList.toggle('sel',active);
  const status=$('.voiceChoiceStatus',b);if(status)status.textContent=active?'選択中':'切替'
 })
}
function voicePicker(){
 return `<div class="cairoPicker" role="group" aria-label="教材で使う声">${[['cairo-f','女性（女声）'],['cairo-m','男性（男声）']].map(([id,name])=>btn('pickVoice',`<span class="voiceChoiceName">${ic('speaker',17)}${name}</span><span class="voiceChoiceStatus">${id===currentVoice()?'選択中':'切替'}</span>`,id===currentVoice()?'sel':'',`data-id="${id}" aria-pressed="${id===currentVoice()}"`)).join('')}</div>`
}
function voiceDock(){
 return `<details class="soundMenu"><summary title="音声と文字の設定" aria-label="音声と文字の設定">${ic("speaker",20)}<span>音声</span></summary><aside class="globalVoice voiceDock" aria-label="音声・話者の切替"><div class="voiceDockTitle"><strong>音声・話者の切替</strong><small>カイロ口語</small></div>${voicePicker()}<small class="voiceDockHint">♀・♂ は話者の声。聞き手の男女形は別々に表示。</small><div class="lmDock">${LetterMap.button()}${LetterMap.hint(true)}</div></aside></details>`
}
function switchVoice(id,b){
 const scene=page==='islam'||page==='time';
 if(!Talk.ready()||!['cairo-m','cairo-f'].includes(id)||(id===currentVoice()&&!(scene&&state.scenePartner)))return;
 if(recording?.state==='recording'){toast('録音を止めてから操作してください。');return}
 stop();pauseMedia();state.voice=id;delete state.scenePartner;save();
 // Refresh just the visible learning material, without resetting progress or routing.
 if(scene)MasriScenes.refresh();
 else if(page==='talk')Talk.refreshGender();
 else if(page==='lesson'&&$('#lessonVoiceContent')){
  const c=phrase(idx,sub),open=$('.morph')?.open;
  $('#lessonVoiceContent').innerHTML=lessonVoiceContent(c);
  if(open&&$('.morph'))$('.morph').open=true;
  if($('#lessonVoiceRecording'))$('#lessonVoiceRecording').innerHTML=realClip(c);
 }else if((page==='home'||page==='nubia')&&$('#daily'))$('#daily').innerHTML=daily(page==='nubia');
 else if(page==='train')main.innerHTML=train();
 else if(page==='voices')main.innerHTML=voicePage();
 else if(['field','saved','words'].includes(page)&&$('#found'))updateResults(false);
 else if(['diglisten','copticlisten','travellisten'].includes(page)&&$('#digHear'))$('#digHear').innerHTML=digQuestion();
 if(modal.open){
  const scroll=modal.scrollTop,nav=detailNav;
  if(nav?.cards&&nav.items[nav.at])cardModal(get(nav.items[nav.at].id),nav.items);
  else if($('#modal-title')?.textContent==='宮川先生の学習記録')profile();
  modal.scrollTop=scroll;
 }
 applyKana();updateVoice();
 if(b&&!b.isConnected&&page==='lesson'&&!modal.open&&b.closest?.('.nearVoice'))$('#lessonVoiceContent .nearVoice [data-id="'+id+'"]')?.focus({preventScroll:true});
 else if(b&&!b.isConnected)$(`${modal.open?'#modal':'.voiceDock'} [data-act="pickVoice"][data-id="${id}"]`)?.focus({preventScroll:true});
}
const localRecordings={"ana": ["0", "LL-Q29919_(arz)-السيدة_بنجر-أَنَا.wav"], "inta": ["7", "LL-Q29919_(arz)-السيدة_بنجر-إِنْتَ.wav"], "inti": ["8", "LL-Q29919_(arz)-السيدة_بنجر-إِنْتِي.wav"], "iḥna": ["5", "LL-Q29919_(arz)-السيدة_بنجر-إِحْنَا.wav"], "aywa": ["4", "LL-Q29919_(arz)-السيدة_بنجر-أَيْوَه.wav"], "ʕāyiz": ["10", "LL-Q29919_(arz)-السيدة_بنجر-عَاْيِز.wav"], "aw": ["2", "LL-Q29919_(arz)-السيدة_بنجر-أَوْ.wav"], "ayy": ["3", "LL-Q29919_(arz)-السيدة_بنجر-أَيّ.wav"], "awwil": ["1", "LL-Q29919_(arz)-السيدة_بنجر-أَوِّل.wav"], "inn": ["6", "LL-Q29919_(arz)-السيدة_بنجر-إِنّ.wav"]};
function nativeButton(c){
 const r=localRecordings[c.lat];if(!r)return '';
 return btn('play',ic('phones',17)+'実録音','voice textbtn naturalVoice',`data-source="recorded" data-lat="${esc(c.lat)}" data-rate="1" aria-label="${esc(c.lat)} の実録音を聞く"`)
}
function voicePage(){
 const demo=[phrase(0,0),phrase(0,1),...sounds[0].examples.slice(0,2),phrase(2,0)];
 const row=(c,live=false)=>`<div class="cairoRow"><div class="grow">${lineWords(c,'exwords',true)}${wordParts(c).length>1?`<p>${c.ja}</p>`:''}</div><div class="line">${live?nativeButton(c):''}${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div></div>`;
 const recorded=Object.keys(localRecordings).map(lat=>vocab.find(w=>w.lat===lat));
 return head('CAIRO','カイロ口語の音声','画面下または再生横で話者の声を切替。校訂済みの自称表現は語形も変わります。聞き手による語形は男女別に並べます。',link('listen',ic('phones',18)+'会話の録音','outline'))+
 `<div class="columns cairoColumns"><section class="panel study"><h2>教材で使う声</h2>${voicePicker()}
 <p class="fine">エジプト・アラビア語の合成音声です。性のある自称（分詞・職業名）を切替できます。一人称の動詞は共通。聞き手の性は本来、話し手とは独立しています。固定の役・文法対照例は元の形を保ちます。亀のボタンは低速再生です。</p>
 ${demo.map(c=>row(c)).join('')}
 <div class="line">${link('sounds/0','ج と ق を練習','outline')}${link('talk/4','録音後の会話へ','outline')}</div>
 <details class="detail"><summary>音声の作り方と限界</summary><p>教材の翻字から、長母音、重子音、声門閉鎖音などを指定して音声を作りました。使ったモデルは ${ext('https://huggingface.co/oddadmix/tiny-voca-neural-egyptian-code-switching','Ahmed Wasfy / Tiny Voca Neural（エジプト口語）')} です。個々の強勢や抑揚、強調子音と普通の子音の区別には限界があります。</p><p>ノビーン語調査編の音声は、調査のためのエジプト・アラビア語です。ノビーン語の実録音は含みません。</p></details></section>
 <aside class="panel study"><h2>話者の録音と比べる</h2><p class="fine">「実録音」はエジプト・アラビア語話者の声です。続けてスピーカーを押すと、選んだ合成音声を聞けます。</p>
 ${recorded.map(c=>row(c,true)).join('')}
 <details class="detail"><summary>録音の出典</summary><p>Lingua Libre　<bdi dir="rtl" lang="ar">السيدة بنجر</bdi>　${ext('https://creativecommons.org/publicdomain/zero/1.0/','CC0 1.0')}</p><div class="line">${recorded.map(c=>ext('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(localRecordings[c.lat][1]),c.lat)).join(' ')}</div></details></aside></div>`
}
let playing=null,seq=0,speechTimer,liveClip;
function stop(){
 seq++;clearTimeout(speechTimer);window.MasriAudioFile.cancel();
 if(playing?.dataset?.act==='gPlayAll'){
  $$('.g-example.is-heard').forEach(el=>el.classList.remove('is-heard'));playing.removeAttribute('aria-pressed')
 }
 if(playing){playing.classList.remove('playing');playing.innerHTML=playing.original;playing=null}
 if(liveClip){
  liveClip.onended=liveClip.onerror=liveClip.onplaying=null;
  liveClip.pause();liveClip.removeAttribute('src');liveClip.load();liveClip=null;
 }
 window.masriRhythm?.stop()
}
function pauseMedia(){$$('video,audio').forEach(el=>el.pause())}
// Play a marked exercise word by word, always in one selected Cairo voice.
function playWordSequence(b,key,rate){
 const voice=currentVoice()==='cairo-f'?1:0;
 const ids=b.dataset.sequence.split(' ').map(w=>window.CairoAudio?.[w]?.[voice]);
 const fail=()=>{if(key===seq){stop();toast('カイロ口語の語音を再生できません。接続を確認して再度お試しください。')}};
 if(!ids.every(Boolean)){fail();return}
 playing=b;b.original=b.innerHTML;b.classList.add('playing');b.innerHTML=ic('stop',17)+'停止';
 const clip=liveClip=new Audio();
 let index=0;
 async function next(){
  if(key!==seq)return;
  clearTimeout(speechTimer);
  if(index>=ids.length){stop();return}
  const id=ids[index++];
  speechTimer=setTimeout(fail,12000);
  try{
   const src=window.MasriAudioFile?await window.MasriAudioFile.get(id):'cairo/'+id.slice(0,2)+'/'+id+'.mp3';
   if(key!==seq)return;
   clip.onended=next;clip.onerror=fail;clip.src=src;
   clip.preservesPitch=true;clip.defaultPlaybackRate=clip.playbackRate=rate;
   await clip.play();
  }catch{fail()}
 }
 next();
}
function play(b,preview=false){
 const same=playing===b;stop();pauseMedia();
 if(same&&!preview)return;
 if(recording?.state==='recording'){toast('録音を止めてから再生できます。');return}
 const key=seq,lat=preview?phrase(0,0).lat:b.dataset.lat,rate=preview?1:Number(b.dataset.rate)||1;
 if(!preview&&b.dataset.sequence)return playWordSequence(b,key,rate);
 const recorded=b.dataset.source==='recorded';
 const v=(b.dataset.voice||(typeof genderVoice==='function'?genderVoice({lat}):'')||currentVoice())==='cairo-f'?1:0;
 const parts=b.dataset.parts||(!recorded&&(numberPhrases420.has(lat)||consentPhrases421.has(lat)||keyPhrases422.has(lat)||sharingPhrases423.has(lat)||printPhrases424.has(lat)||mailPhrases425.has(lat)||pickupPhrases426.has(lat)||folioPhrases427.has(lat)||ridePhrases428.has(lat)||sidePhrases429.has(lat)||museumPhrases430.has(lat)||handPhrases431.has(lat)||seatPhrases432.has(lat)||catalogPhrases433.has(lat)||lostPhrases434.has(lat)||volumePhrases435.has(lat)||roomPhrases436.has(lat)||leafPhrases437.has(lat)||transferPhrases438.has(lat)||rowPhrases439.has(lat)||claimPhrases440.has(lat)||markPhrases441.has(lat)||phonePhrases442.has(lat)||comparePhrases443.has(lat))&&!window.CairoAudio?.[lat]?.[v]?lat.replace(/[.?,!]/g,''):'');
 const joined=!preview&&parts?parts.split(' ').map(x=>window.CairoAudio?.[x]?.[v]):null;
 const recordingRef=localRecordings[lat],id=window.CairoAudio?.[b.dataset.clip||lat]?.[v];
 const url=joined?'':recorded?(recordingRef?'recordings/'+recordingRef[0]+'.wav':''):window.MasriAudioFile.cached(id);
 playing=b;b.original=b.innerHTML;
 if(!preview&&b.dataset.act!=='wordAudio')b.innerHTML=ic('stop',17)+(b.classList.contains('soft')||recorded?'停止':'');
 b.classList.add('playing');
 const done=()=>{if(key===seq)stop()};
 let used=false;
 function fallback(){
  if(used||key!==seq)return;
  used=true;clearTimeout(speechTimer);window.MasriAudioFile.cancel();
  if(liveClip){liveClip.onerror=liveClip.onended=liveClip.onplaying=null;liveClip.pause()}
  if(recorded){done();toast('実録音を再生できませんでした。もう一度お試しください。');return}
  if(b.dataset.cairoOnly==='1'){done();toast('カイロ口語の音声を再生できません。通信状態を確認してください。');return}
  done();toast('カイロ口語の音声を再生できませんでした。通信を確認して再度お試しください。');
 }
 if(!url&&(recorded||(!id&&!joined))){fallback();return}
 try{
  const clip=liveClip=new Audio();
  function begin(src){
   if(key!==seq||used)return;
   clip.onended=done;clip.onerror=fallback;
   clip.onplaying=()=>{if(key===seq&&!used)clearTimeout(speechTimer)};
   clip.preload='auto';clip.src=src;
   clip.preservesPitch=true;clip.defaultPlaybackRate=clip.playbackRate=rate;
   clip.play()?.catch(e=>{
    if(key!==seq||used)return;
    if(e.name==='NotAllowedError'){done();toast('音声ボタンをもう一度押してください。');return}
    fallback()
   })
  }
  speechTimer=setTimeout(fallback,joined?30000:12000);
  if(url)begin(url);
  else{
   // Keep this element activated by the tap while the requested clip arrives.
   clip.src='data:audio/wav;base64,UklGRpwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YXgAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA=';
   clip.play()?.catch(()=>{});
   const file=joined?window.MasriAudioFile.join(joined,lat,b.dataset.spaced==='1'):window.MasriAudioFile.get(id);
   file.then(begin).catch(fallback)
  }
 }catch{fallback()}
}

let recording=null,stream=null,objectURL=null,recTimeout,recSeq=0;
function stopRec(){if(recording?.state==='recording')recording.stop();stream?.getTracks().forEach(t=>t.stop());clearTimeout(recTimeout)}
function release(){
 recSeq++;stopRec();recording=null;stream=null;
 if(objectURL)URL.revokeObjectURL(objectURL);objectURL=null;
}
async function record(b){
 if(recording?.state==='recording'){stopRec();return}
 stop();pauseMedia();release();const key=recSeq,home=b.closest('.recorder'),area=$('.recorded',home);area.innerHTML='';
 const original=b.innerHTML;
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){area.textContent='このブラウザでは録音を利用できません。';return}
 try{
  b.disabled=true;
  const st=await navigator.mediaDevices.getUserMedia({audio:true});
  if(key!==recSeq||!b.isConnected){st.getTracks().forEach(t=>t.stop());return}
  stream=st;const rec=new MediaRecorder(st),chunks=[];recording=rec;
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{
    st.getTracks().forEach(t=>t.stop());if(key!==recSeq)return;
    clearTimeout(recTimeout);b.classList.remove('recording');b.innerHTML=original;
    objectURL=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||chunks[0]?.type||'audio/webm'}));
    area.innerHTML=`<audio controls src="${objectURL}"></audio>${btn('deleteAudio','録音を削除','textbtn')}`
  };
  rec.start();b.innerHTML=ic('stop',16)+'録音を停止';b.classList.add('recording');recTimeout=setTimeout(stopRec,15000)
 }catch{release();area.textContent="録音できませんでした。ブラウザのマイクの許可をご確認ください。"}finally{b.disabled=false}
}
function route(){
 const token=++launchToken;
 const boot=window.MasriBoot;
 if(boot?.needed()){
  stop();release();pauseMedia();Talk.leave();if(typeof Quest!=='undefined')Quest.leave();
  if(modal.open)modal.close();
  main.innerHTML='<div role="status" class="boot-message">教材を開いています…</div>';
  boot.expand().then(()=>{if(token===launchToken)route()}).catch(()=>{if(token===launchToken)boot.error()});
  return;
 }
 MasriReference.resetSeries();if(typeof Quest!=='undefined')Quest.leave();Talk.leave();pauseMedia();stop();release();
 detailNav=null;
 if(modal.open)modal.close();
 const parts=location.hash.slice(1).split('/');
 page=parts[0]||'home';idx=Math.max(0,parseInt(parts[1])||0);sub=Math.max(0,parseInt(parts[2])||0);
 const cap={lesson:less,sounds,grammar,listen,sim:sims,talk:DATA.dialogues}[page];if(cap&&idx>=cap.length)idx=0;
 query='';category=-1;starOnly=false;dailyIndex=0;range=-1;wordPage=0;simStep=0;simFails=0;
 if(page==='lesson'&&sub>=less[idx].cards.length)sub=0;
 if(page==='train'&&!session)page='review';
 const content=()=>{switch(page){
  case 'quest':if(parts[1]==='pictures')return PictureGames.open();return Quest.open(parts[1]==='adventure');
  case 'time':case 'islam':return MasriScenes.render(page,idx);
  case 'talk':return Talk.start(idx);
  case 'lesson':return lesson(idx,sub);
  case 'nubia':return home(true);
  case 'coptic':return copticHome();
  case 'dig':return digHome();
  case 'travel':return travelHome();
  case 'travellisten':return startDigListen(less[idx]?.series==='travel'?idx:travelList()[0]);
  case 'copticlisten':return startDigListen(less[idx]?.series==='coptic'&&less[idx].listen?idx:less.findIndex(l=>l.series==='coptic'&&l.listen));
  case 'diglisten':return startDigListen(less[idx]?.series==='dig'?idx:digList()[0]);
  case 'levels':return levelPage(pathways[idx]?idx:0,pathways[idx]?.units[sub]?sub:0);
  case 'letters':return letters();
  case 'vocab':case 'morph':return MasriVocab.open(page,parts);
  case 'words':
   if(parts[1]&&collections[idx]){
    range=idx;if(parts[2]&&lessonList(collections[range]).includes(sub))category=sub;
   }
   if(typeof MasriVocab!=='undefined')MasriVocab.restore();
   return finder();
  case 'field':case 'saved':return finder();
  case 'catalog':return MasriReference.hub();
  case 'fusha':case 'saidi':return MasriReference.comparison(page,idx);
  case 'irregular':return MasriReference.irregular();
  case 'numbers':return MasriReference.numberPage();
  case 'adjectives':return MasriReference.adjectivePage();
  case 'plurals':return link('morph/plural','複数形ゲームで練習','outline')+MasriReference.pluralPage();
  case 'verbs':return link('morph/verb','動詞活用ゲームで練習','outline')+MasriReference.verbPage(idx);
  case 'forms':return compareForms(idx<forms.length+actor.length?idx:0);
  case 'grammar':
   if(!parts[1])return courseMenu().replace('<div class="g-tools">','<div class="line vg-grammar">'+link('irregular','不規則な形と例外','textbtn')+link('fusha','フスハー','textbtn')+link('saidi','サイーディー','textbtn')+link('numbers','数の数え方','textbtn')+link('adjectives','不規則形容詞','textbtn')+link('grammar/games/'+chapterId(resumeGrammar()),ic('phones',17)+'文法テスト','textbtn')+link('morph',ic('target',17)+'動詞活用・名詞ゲーム','textbtn')+'</div><div class="g-tools">');
   if(parts[1]==='chapter')return courseMenu(sub);
   if(parts[1]==='listen')return gQuiz(sub);
   if(parts[1]==='games')return practiceHub(chapters[sub]?sub:0)+link('morph','動詞活用・複数形・双数形・連語形ゲーム','outline');
   if(parts[1]==='play')return openPractice(sub,parts[3],parts[4]==='retry');
   if(state.grammarAt!==idx){state.grammarAt=idx;save()}
   return lab(page,idx);
  case 'sounds':return lab(page,idx);
  case 'voices':return voicePage();
  case 'listen':return listening(idx);
  case 'review':return review();
  case 'train':return train();
  case 'sim':return sim(idx);
  default:page='home';return home();
 }};
 main.className='wrap '+(page==='lesson'||page==='saved'?page+'page':page);main.innerHTML=content();header();applyKana();if(page==='quest')Quest.mount();
 if(page==='words'){$('#category').value=category;if(starOnly)$('[data-act=only]').setAttribute('aria-pressed',true)}
 document.title=($('h1',main)?.textContent||'復習')+' ｜ Masri';
 main.focus({preventScroll:true});window.scrollTo(0,0);
 if($('#track'))$('#track').onerror=()=>$('#mediaMsg').textContent='音源を読み込めませんでした。下の原典ページで再生できます。';
 focusChapter();if(page==='grammar')revealGrammarChapter();const act=$('.indexmenu .now');if(act)act.parentElement.scrollLeft=act.offsetLeft-act.parentElement.offsetLeft;
}
modal.addEventListener('close',()=>{
 if(modal.open)return;
 stop();document.body.append($('#toast'));$('#toast').hidden=true;
 const nav=detailNav;detailNav=null;
 returnToDetail(nav)
});
modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()});
document.addEventListener("input",e=>{
 const t=e.target;if(t.id==='search'){query=t.value;updateResults()}
 if(t.dataset.note){state.notes[t.dataset.note]=t.value;save()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='category'){category=+e.target.value;updateResults()}

});
document.addEventListener('play',e=>{stop();if(recording?.state==='recording')stopRec();$$('audio,video').filter(m=>m!==e.target).forEach(m=>m.pause())},true);
document.addEventListener('click',e=>{
 const anchor=e.target.closest('a');
 if(anchor?.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(anchor?.hash&&anchor.hash===location.hash&&anchor.origin===location.origin){e.preventDefault();route();return}
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const i=+b.dataset.i,id=b.dataset.id;
 switch(b.dataset.act){
 case 'dig':if(page==='vocab')DigGames.click(b);break;
 case 'quest':if(page==='quest')Quest.act(b);break;
 case 'picture':if(page==='quest')PictureGames.act(b);break;
 case 'digObject':case 'digFace':{
  if(page!=='dig')break;
  const o=b.dataset.act==='digObject'?i:+$('.digViewer').dataset.object;
  $('#digStudy').innerHTML=digGallery(o,b.dataset.act==='digObject'?0:i);break
 }
 case 'digNext':case 'digAnswer':case 'digRetry':digAction(b.dataset.act,i);break;
 case 'sceneVoice':if(page==='islam'||page==='time')MasriScenes.choose(b);break;
 case 'pickVoice':switchVoice(id,b);break;
 case 'consent421':consentAnswer421(b);break;
 case 'play':if(Talk.ready())play(b);break;
 case 'syllables':openModal('翻字・カタカナ・グロスの見方',keyText());break;
 case 'letterMap':LetterMap.toggle();break;
 case 'kana':state.hideKana=!state.hideKana;save();applyKana();break;
 case 'wordInfo':if(Talk.ready()){stop();wordDetails(b,true)}break;
 case 'wordAudio':if(Talk.ready())play(b);break;
 case 'record':record(b);break;
 case 'deleteAudio':release();b.parentElement.innerHTML='';break;
 case 'close':modal.close();break;
 case 'profile':profile();break;
 case 'guide':guide();break;
 case 'today':stop();dailyIndex=i;$('#daily').innerHTML=daily(page==='nubia');break;
 case 'star':{
  const yes=!state.stars.includes(id);
  state.stars=yes?[...state.stars,id]:state.stars.filter(x=>x!==id);save();
  $$('[data-act=star]').filter(x=>x.dataset.id===id).forEach(x=>x.outerHTML=mark(get(id)));
  if(page==='saved'||starOnly)updateResults();
  toast(yes?'しおりに保存しました':'しおりを外しました');break}
 case 'listcards':openModal(less[idx].title,less[idx].cards.map((c,k)=>link(`lesson/${idx}/${k}`,pad(k+1)+'　'+c.ja,'sidelink')).join(''));break;
 case 'finish':stop();release();finish();break;
 case 'practice':practice(b);break;
 case 'retry':session={returnTo:session.returnTo,cards:mix(session.retry),index:0,front:true,retry:[],success:0};route();break;
 case 'reveal':session.front=false;main.innerHTML=train();applyKana();break;
 case 'grade':stop();grade(i);break;
 case 'cat':category=i===category?-1:i;updateResults();break;
 case 'only':starOnly=!starOnly;updateResults();break;
 case 'reset':if(page==='words'){range=-1;$('.lexChips').outerHTML=lexMenu();$('#category').innerHTML=wordOptions()}category=-1;starOnly=false;query='';$('#search').value='';updateResults();break;
 case 'show':cardModal(get(id));break;
 case 'loadUsage':
  b.disabled=true;b.textContent='用例を探しています…';
  window.MasriBoot.expand(true).then(()=>{if(b.isConnected)b.outerHTML=cardConnections(get(id))||'<p>関連する例文はありません。</p>';applyKana()}).catch(()=>{b.disabled=false;b.textContent='用例をもう一度読み込む'});break;
 case 'stepDetail':stepDetail(i);break;
 case 'copy':if(navigator.clipboard?.writeText)navigator.clipboard.writeText(get(id).ar).then(()=>toast('コピーしました')).catch(()=>toast('文字を選択してコピーしてください'));else toast('文字を選択してコピーしてください');break;
 case 'offline':offline();break;
 case 'translationReviewPick':case 'translationReviewNext':case 'translationReviewReset':translationReviewAction(b.dataset.act,i);break;
 case 'sourceReviewPick':case 'sourceReviewNext':case 'sourceReviewReset':sourceReviewAction(b.dataset.act,i);break;
 case 'inferencePick':case 'inferenceNext':case 'inferenceReset':inferenceAction(b.dataset.act,i);break;
 case 'attributionPick':case 'attributionNext':case 'attributionReset':attributionAction(b.dataset.act,i);break;
 case 'evidencePick':case 'evidenceNext':case 'evidenceReset':evidenceAction(b.dataset.act,i);break;
 case 'conditionPick':case 'conditionNext':case 'conditionReset':conditionAction(b.dataset.act,i);break;
 case 'scopePick':case 'scopeNext':case 'scopeReset':scopeAction(b.dataset.act,i);break;
 case 'revisionPick':case 'revisionNext':case 'revisionReset':revisionAction(b.dataset.act,i);break;
 case 'contrastMaterial':case 'contrastPick':case 'contrastNext':case 'contrastReset':contrastAction(b.dataset.act,i);break;
 case 'clarityPick':case 'clarityNext':case 'clarityReset':clarityAction(b.dataset.act,i);break;
 case 'easeWho':case 'easePick':case 'easeNext':case 'easeReset':easeAction(b.dataset.act,i);break;
 case 'paceWho':case 'paceRespond':case 'paceOther':case 'pacePick':case 'paceNext':case 'paceReset':paceAction(b.dataset.act,i);break;
 case 'whereHear':case 'wherePart':case 'whereNext':case 'whereReset':whereAction(b.dataset.act,i);break;
 case 'noticePair':case 'noticeHear':case 'noticeSay':case 'noticeNext':case 'noticeReset':noticeAction(b.dataset.act,i);break;
 case 'repRows':case 'repCols':case 'repSpeed':case 'repNext':case 'repReset':repAction(b.dataset.act,i);break;
 case 'takeHear':case 'takeSay':case 'takeNext':case 'takeReset':takeAction(b.dataset.act,i);break;
 case 'addressCompare':case 'addressHear':case 'addressSay':case 'addressNext':case 'addressReset':addressAction(b.dataset.act,i);break;
 case 'rowHear':case 'rowSay':case 'rowNext':case 'rowReset':rowAction(b.dataset.act,i);break;
 case 'gatePick':case 'gateAsk':case 'gateFinish':case 'gateNext':case 'gateReset':gateAction(b.dataset.act,i);break;
 case 'stationHear':case 'stationWrite':case 'stationNext':case 'stationReset':stationAction(b.dataset.act,i);break;
 case 'clockHear':case 'clockWrite':case 'clockNext':case 'clockReset':clockAction(b.dataset.act,i);break;
 case 'visitHear':case 'visitSay':case 'visitNext':case 'visitReset':visitAction(b.dataset.act,i);break;
 case 'resumePick':case 'resumeNext':case 'resumeReset':resumeAction(b.dataset.act,i);break;
 case 'waitWho':case 'waitPick':case 'waitNext':case 'waitReset':waitAction(b.dataset.act,i);break;
 case 'mediaPick':case 'mediaNext':case 'mediaReset':mediaAction(b.dataset.act,id,b.dataset.value);break;
 case 'frPick':case 'frNext':case 'frRestart':frictionAction(b.dataset.act,id);break;
 case 'endPick':case 'endNext':case 'endReset':handleRecipient(b.dataset.act,b.dataset.ending);break;
 case 'select':attempt.answer=i;attempt.pass=sounds[idx].correct===i;attempt.error=attempt.pass?'':'もう一度。発音の説明と例を比べてみましょう。';redrawDrill();break;
 case 'insert':attempt.chosen.push(i);attempt.error='';redrawDrill();break;
 case 'remove':attempt.chosen.splice(i,1);attempt.error='';redrawDrill();break;
 case 'hint':attempt.error=grammar[idx].drill.lat;redrawDrill();break;
 case 'clear':attempt.chosen=[];attempt.error='';redrawDrill();break;
 case 'validate':{
  const t=grammar[idx].drill.tokens;attempt.pass=attempt.chosen.map(k=>t[k]).join(' ')===t.join(' ');
  attempt.error='この課で練習した語順をもう一度。選んだ語は押すと外せます。';redrawDrill();break}
 case 'speed':$('#track').playbackRate=+b.dataset.rate;$$('[data-act=speed]').forEach(x=>x.classList.toggle('on',x===b));break;
 case 'fromstart':$('#track').currentTime=0;$('#track').play().catch(()=>toast('原典ページからも再生できます。'));break;
 case 'role':chooseRole(i,b);break;
 case 'simNext':stop();simStep++;if(simStep===sims[idx].rounds.length&&!state.sims.includes(idx)){state.sims.push(idx);save(true)}
 main.innerHTML=sim(idx);applyKana();window.scrollTo(0,0);break;
 case 'repeatSim':route();break;
 case 'photos':openModal('数を替えて尋ねる',photo(2)+`<p>それぞれで自由に描写してもらい、次に単数・複数を比べます。</p>${examples([phrase(9,1),phrase(9,3),phrase(9,4)])}`);break;
 }
});
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',()=>{Talk.leave();stop();release()});
route();

