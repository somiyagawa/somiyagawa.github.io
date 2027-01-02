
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
const vocab=groups.flatMap((g,i)=>words[g].map(([ar,lat,ja,memo],j)=>({ar,lat,ja,memo,group:i,id:'w'+i+'-'+j,tag:g})));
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
function bagDrill417(field=false){
 const hear=(c,label)=>[1,0.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',`data-rate="${rate}" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)).join('');
 const compare=`<details class="detail"><summary>調査の電話と旅先で asīb を使い分ける</summary>
 <p>カイロ口語で何を、誰のところに残しますか。ノビーン語調査の連絡を想定した例と、鞄を預ける例を比べます。</p>
 <div class="line">${hear(phrase(10,172),'電話')}${hear(phrase(358,0),'旅先')}</div>
 <details class="detail"><summary>二つの目的語を言って答え合わせ</summary>
 ${[phrase(10,172),phrase(358,0)].map(c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>').join('')}
 <p>raʔmi は自分の番号。maʕāh は電話に出た人に託すことを示します。旅先では šanṭa を ʕanduku「そちらに」置きます。</p>
 <p>電話で番号を残さないよう頼まれたら、どう答えますか。</p>
 <details class="detail"><summary>返答例を開く</summary>${lineWords(phrase(10,173),'exwords',true)}<p>${phrase(10,173).ja}</p>
 <div class="line">${hear(phrase(10,173),'返答')}</div><p>miš ＋ ha-sīb で「残さない」とこれからの行動を伝えます。</p></details>
 ${field?link('lesson/358/0','ルクソールで鞄を預ける','textbtn'):link('lesson/10/172','ノビーン語調査の電話に戻る','textbtn')}</details></details>`;
 if(field)return compare;
 const places=mix([[358,7,'ドアのそばの事務室'],[161,5,'フロント'],[137,5,'この窓口']]);
 return `<details class="detail"><summary>耳で選ぶ　どこへ、何時に戻る？</summary>
 <p>三つの別々の窓口で「どこで受け取りますか」と聞きました。返答を聞いて、ドアのそばの事務室に案内するものを選んでください。</p>
 ${places.map(([i,j],k)=>'<div class="line">'+hear(phrase(i,j),'ABC'[k])+'</div>').join('')}
 <details class="detail"><summary>行き先を照合</summary>
 ${places.map(([i,j,place],k)=>'<p><b>'+'ABC'[k]+'　'+place+'</b></p>'+lineWords(phrase(i,j),'exwords',true)).join('')}
 </details>
 <p>午後の予定です。締切を聞いてから、間に合う案を声に出しましょう。</p>
 <div class="line">${hear(phrase(358,9),'締切')}${hear(phrase(161,8),'案1')}${hear(phrase(173,6),'案2')}</div>
 <details class="detail"><summary>時刻を照合</summary><p>案1なら30分前。案2は45分遅れます。</p>
 ${[[161,8,'16:30　4時に半時間を足す'],[358,9,'17:00　預かり期限'],[173,6,'17:45　6時から15分を引く']].map(([i,j,t])=>'<p><b>'+t+'</b></p>'+lineWords(phrase(i,j),'exwords',true)).join('')}
 <p>預かり証の原本を持ってドアのそばの事務室へ。紙を差し出して、鞄を受け取る一言をどうぞ。</p>${link('lesson/358/12','受け取りの発話例','textbtn')}</details></details>`+compare;
}
const rowPhrases439=new Set(["law samaḥt, il-kilma di fēn?","ʕala l-wišš, fi n-naṣṣ.","anhi saṭr?","fi s-saṭr it-tālit.","fi awwil is-saṭr walla fi āḫru?","fi āḫir is-saṭr.","il-kitāba di ʕala l-hāmiš?","aywa, bass ʕala saṭrēn.","il-ʕalāma fi anhi saṭr?","is-saṭr il-awwal.","aktib raʔm is-saṭr?","iktib raʔm kull saṭr.","law samaḥti, il-kilma di fēn?","iktibi raʔm kull saṭr."]);
function rowDrill439(i){
 const {pick,repeat}=listeningTools426();
 const desk=i===379?`<details class="detail" open><summary>第14葉表の見取り図｜行を数える</summary>
 <p>左から右に読む架空の資料です。青緑の語と赤い印を探してください。本文と欄外は、それぞれ上から数えます。</p>
 <svg viewBox="0 0 340 166" width="100%" style="display:block;max-width:480px;margin:auto" role="img" aria-label="A17の第14葉表。本文第3行末の語を青緑の枠、欄外第1行の印を赤い丸で表示。">
 <rect x="2" y="2" width="336" height="162" rx="10" fill="#fffbef" stroke="#90745d"/>
 <g fill="#173942" font-size="14"><text x="16" y="25">A17　14r</text><text x="110" y="25">本文</text><text x="256" y="25">欄外</text></g>
 <path d="M219 33V150" stroke="#9c8f70" stroke-dasharray="4 4"/>
 <path stroke="#64747c" stroke-width="5" stroke-linecap="round" d="M24 48h42m11 0h75m9 0h34M24 70h54m10 0h26m11 0h68M24 92h32m10 0h78M24 114h79m11 0h76M24 136h25m12 0h52m10 0h21M257 92h57m-74 22h27m10 0h22"/>
 <rect x="153" y="84" width="46" height="16" rx="4" fill="#d2f2eb" stroke="#00645a" stroke-width="2"/><path d="M160 92h32" stroke="#00645a" stroke-width="4"/>
 <circle cx="242" cy="92" r="6.5" fill="none" stroke="#ac3819" stroke-width="3"/></svg>
 <details><summary>ノートの記入例</summary><p>A17　14r　本文3行目末の語／欄外1行目の印。横に並んでいても行番号は別です。位置だけで印を訂正記号と断定しません。</p></details>
 ${pick(phrase(379,4),'① どの二択を提示しましたか。',['行頭と行末','第1行と第3行','本文と欄外'],0,'awwil と āḫru は同じ行の両端です。')}
 ${pick(phrase(379,9),'② ここで特定されたのは？',['行の先頭','欄外の第1行','本文の第1行'],1,'saṭr が先に聞こえます。欄外の2行のうち、最初の行です。')}
 ${repeat(phrase(379,8),'③ 図の丸を指し、印はどの行にあるか聞いてください。')}
 ${link('lesson/377/8','葉の表裏を復習','textbtn')}${link('talk/373','図書室で会話する','textbtn')}${link('copticlisten/379','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"${i===10?' open':''}><summary>ノビーン語調査｜どこからどこまで読み直す？</summary>
 <p>協力者と転記を見ながら、調査者が読み直す範囲を相談します。星印はノートの目印です。会話は架空で、音声は調査用のカイロ口語です。ノビーン語の読み上げや録音許可は含みません。</p>
 ${pick(phrase(10,268),'① 読み手はどこに戻ろうとしていますか。',['今の行頭','次の行','一つ前の行'],2,'ʔablu はその前。行全体を一つ戻ります。')}
 ${pick(phrase(10,269),'② 今度は何を選んでもらいますか。',['行の途中か行頭か','前の行か次の行か','読むか録音するか'],0,'min が2回。hina と awwil is-saṭr が二つの開始点です。')}
 ${repeat(phrase(10,295),'③ 一行全部か、その一部かを相手に尋ねましょう。')}
 ${repeat(phrase(10,299),'④ 星の位置から行末までと指定されました。範囲を復唱してください。')}
 <p>起点で min、終点で laḥadd。指を二本置き、読み始める前に相手の返事を待ちます。</p>
 ${i===10?link('lesson/379/4','訪問133で行頭・行末を復習','textbtn'):link('lesson/10/269','調査編で読み直しを練習','textbtn')}</details>`;
}

const claimPhrases440=new Set(["ādi l-waṣl. mumkin astalim iš-šanṭa?","aywa, iš-šanṭa l-kibīra ahi.","ana miš mitʔakkid min ir-raʔm.","di ʕalēha talattāšar.","bass ʕala l-waṣl talatīn.","talattāšar walla talatīn?","talatīn. mumkin nirāgiʕ ir-raʔmēn?","ḥāḍir, istanna hina.","astanna li-ḥadd ma nitʔakkid?","aywa, li-ḥadd ma nirāgiʕ is-sigill tāni.","šukran, hastanna.","fi s-sigill talatīn, miš talattāšar.","ana miš mitʔakkida min ir-raʔm.","ḥāḍir, istanni hina."]);
function claimDrill440(i){
 const {pick,repeat}=listeningTools426();
 const desk=i===380?`<details class="detail" open><summary>スエズの窓口｜三つの番号を照合する</summary>
 <p>引換証を手にしたまま、担当者の返事を聞きましょう。最後に聞こえた数字をそのまま書いてよいでしょうか。</p>
 ${pick(phrase(380,5),'① 係員はいま何をしていますか。',['13に訂正','13か30か確認','30に訂正'],1,'walla の両側は候補です。まだどちらにも決めていません。')}
 ${pick(phrase(380,11),'② 台帳の番号と合うものは？',['13の札','引換証と札の両方','30の引換証'],2,'miš の後の13を除くと30が残ります。')}
 <details><summary>引換証・荷札・台帳を図で確認</summary>
 <svg viewBox="0 0 342 158" width="100%" style="max-width:500px;display:block;margin:auto" role="img" aria-label="左の引換証と右の台帳は30。中央の鞄の荷札だけが13。">
 <rect width="342" height="158" rx="12" fill="#eef6f5"/>
 <g fill="#164946" font-size="14" text-anchor="middle"><text x="56" y="24">引換証</text><text x="169" y="24">鞄の札</text><text x="285" y="24">台帳</text></g>
 <g stroke="#18635a" stroke-width="2" fill="#fff"><path d="M14 44H98V68a8 8 0 0 0 0 16v26H14V84a8 8 0 0 0 0-16Z"/><rect x="242" y="40" width="86" height="74" rx="5"/><path d="M251 40v74m0-57h77m-77 40h77"/></g>
 <rect x="118" y="57" width="100" height="58" rx="9" fill="#395169"/><path d="M152 57V43q0-5 6-5h20q6 0 6 5v14M129 75h79" fill="none" stroke="#395169" stroke-width="5"/>
 <path d="M168 53l30 15v38h-60V68Z" fill="#fff3df" stroke="#a33e1c" stroke-width="2"/><circle cx="168" cy="65" r="3" fill="#a33e1c"/>
 <g fill="#105b52" font-size="25" font-weight="bold" text-anchor="middle"><text x="56" y="86">٣٠</text><text x="168" y="97" fill="#a33e1c">١٣</text><text x="289" y="86">٣٠</text></g>
 <g fill="#164946" font-size="14" text-anchor="middle"><text x="56" y="140">30</text><text x="168" y="140" fill="#923615">13　保留</text><text x="285" y="140">30</text></g></svg>
 <p>数字の並びは左から読みます。引換証と台帳は30。目の前の鞄は13なので、受け取りを待ちます。30の鞄はまだ見つかっていません。</p></details>
 ${repeat(phrase(380,6),'③ 30と復唱して、両方の番号を確かめてほしいと頼みましょう。')}
 ${link('talk/374','担当者と会話する','textbtn')}${link('travellisten/380','聞き取り5問','textbtn')}${link('lesson/378/10','前課で引換証を復習','textbtn')}</details>`:'';
 return desk+`<details class="detail"${i===10?' open':''}><summary>ノビーン語調査｜参照番号の真ん中を確かめる</summary>
 <p>架空の整理番号を一桁ずつ読み合わせます。使うのは調査用のカイロ口語です。ノビーン語の数詞や協力者の実録音は含みません。</p>
 ${pick(phrase(10,127),'① 読み手が復唱した番号は？',['335','353','535'],1,'talāta が両端、ḫamsa が中央。最後は正しいか尋ねています。')}
 ${pick(phrase(10,128),'② 相手の控えでは中央が何ですか。',['3','5','聞き取れない'],0,'fi n-nuṣṣ は真ん中。中央だけを丸で囲み、原票を確かめるまで書き換えません。')}
 ${repeat(phrase(10,129),'③ 真ん中の数字を原票で一緒に確かめたいと申し出ましょう。')}
 ${repeat(phrase(10,130),'④ 照合後、番号の一致だけでは許可にならないと伝えてください。')}
 <p>覚え方は「両端・中央・原票」。一桁ずつ指で追い、食い違った位置と資料名を一緒に言います。録音・公開の許可は別々に確かめます。</p>
 ${i===10?link('lesson/380/5','旅行133で二択を復習','textbtn'):link('lesson/10/127','調査編で番号を復唱','textbtn')}</details>`;
}

const markPhrases441=new Set(["il-ʕalāma di gamb is-saṭr?","aywa, ʕala l-hāmiš.","il-ʕalāma di ʔuṣād anhi kilma?","ʔuṣād āḫir kilma fi s-saṭr it-tālit.","il-ʕalāma di maʕnāha ēh?","mumkin tikūn taṣḥīḥ li-kilma fi s-saṭr.","yaʕni l-ʕalāma di lil-kilma di?","mumkin, bass lissa miš mitʔakkid.","aktib makān il-ʕalāma bass?","iktib makānha l-awwil.","wi-baʕdēn?","iktib inn il-ʕalāʔa lissa miš wāḍḥa.","mumkin, bass lissa miš mitʔakkida.","iktibi makānha l-awwil.","iktibi inn il-ʕalāʔa lissa miš wāḍḥa."]);
function markDrill441(i,j=0){
 const {pick,repeat}=listeningTools426();
 if(i===10)return `<details class="detail" open><summary>ノビーン語調査｜直す語と残す語</summary>
 <p>転記の控えを一緒に見直す架空の場面です。手元の一行の両端に指を置いてください。音声は相談用のカイロ口語で、ノビーン語の語形や実際の協力者の発言は含みません。</p>
 ${pick(phrase(10,482),'① どの語を選んでもらいますか。',['直す語','そのまま残す語','削る語'],1,'asīb は残す。冒頭の wi- は「では」と次の質問につなげます。')}
 ${pick(phrase(10,487),'② 訂正する範囲はどこまでですか。',['語の末尾だけ','最後の行全部','最後の語だけ'],2,'āḫir kilma で最後の一語。bass が範囲をそこに限ります。')}
 ${pick(phrase(10,209),'③ 別の録音です。今度はどこが聞き取れませんか。',['最後の語全部','語の末尾','文の冒頭'],1,'今度は āḫir の後に il- が入りました。先ほどの āḫir kilma と交互に聞き、語全体と末尾の違いを確認しましょう。')}
 ${repeat(phrase(10,480),'④ いったん確認をやり直しましょう。どの語を直すのか尋ねてください。')}
 ${repeat(phrase(10,484),'⑤ 最初の語を指して、そのままにするという意味か確かめましょう。')}
 <p>鉛筆を持つ手で aʕaddil、動かさない手で asīb。返事を待って、合意した範囲だけ控えに反映します。録音・公開の許可は別に確認します。</p>
 ${link('lesson/381/3','最後の語と語末を比べる','textbtn')}${link('lesson/10/486','範囲を復唱する','textbtn')}</details>`;
 return `<details class="detail" ${j===0?"open":""}><summary>A17　14r｜印と語を線で結べるか</summary>
 <p>訪問133と同じ架空の葉です。本文を左から右へ読みます。欄外の丸から水平にたどり、どの語が同じ高さにあるか声に出しましょう。</p>
 <svg viewBox="0 0 340 155" width="100%" style="display:block;max-width:480px;margin:auto" role="img" aria-label="本文の第3行末の語と欄外の第1行の丸が水平に並ぶ。両者を結ぶ線はない。">
 <rect x="2" y="2" width="336" height="151" rx="9" fill="#fff9e8" stroke="#a3835f"/>
 <path d="M216 7V148" stroke="#c1ab8a" stroke-dasharray="3 3"/>
 <g fill="#173942" font-size="13"><text x="87" y="23">本文</text><text x="254" y="23">欄外</text><text x="13" y="89">3</text><text x="318" y="89">1</text></g>
 <path stroke="#766d5c" stroke-width="5" stroke-linecap="round" d="M34 42h37m11 0h60m9 0h44M34 63h44m10 0h29m10 0h66M34 84h30m10 0h66M34 105h66m11 0h79M34 126h26m10 0h45m10 0h22M255 84h51m-72 21h22m10 0h30"/>
 <rect x="150" y="76" width="49" height="16" rx="3" fill="#c6f3e4" stroke="#00645a"/><path d="M157 84h35" stroke="#00645a" stroke-width="4"/>
 <circle cx="236" cy="84" r="6" stroke="#af4023" stroke-width="3" fill="none"/></svg>
 ${pick(phrase(381,6),'① 二度の「この」で何を指しましたか。',['印と語','印と別の印','2行の本文'],0,'di はまず ʕalāma、次に kilma を指定します。')}
 ${pick(phrase(381,7),'② この返答を受けてノートに書けることは？',['訂正の対象が確定した','対応の可能性は残る','対応は否定された'],1,'mumkin に続く bass を聞き逃さず、まだ断定できないと読みます。')}
 ${repeat(phrase(381,2),'③ 真向かいの語を特定するための質問をしましょう。')}
 <details><summary>調査ノートと照らし合わせる</summary><p><b>観察</b>　14r 欄外1行目の印は本文3行目末の語と同じ高さ。</p><p><b>解釈</b>　行内の語の訂正かもしれない。対象語も機能も未確定。資料にない線は描き足しません。</p></details>
 ${link('lesson/379/0','訪問133の図に戻る','textbtn')}${link('copticlisten/381','聞き取り5問','textbtn')}${link('talk/375','担当者と会話する','textbtn')}${link('lesson/10/480','調査編で訂正範囲を聞く','textbtn')}</details>`;
}

const comparePhrases443=new Set(["fīh ʕalāma zayy di hina?","aywa, id-dāyra di ḥamra.","il-ʕalāma fi nafs il-makān?","laʔ, hina gamb is-saṭr il-awwil.","wi-fi l-waraʔa l-ūla?","gamb is-saṭr it-tālit.","il-maʕna wāḥid walla muḫtalif?","lissa miš mitʔakkid.","yaʕni l-itnēn taṣḥīḥ?","fīh šabah, bass da miš dalīl kifāya.","mumkin niktib il-farʔ fi l-mulāḥẓāt?","aywa, iktib il-farʔ.","lissa miš mitʔakkida.","aywa, iktibi il-farʔ."]);
function compareDrill443(i,j=0){
 const {pick,repeat}=listeningTools426();
 if(i===10)return `<details class="detail" open><summary>ノビーン語調査｜高さ・長さ・意味を聞き分ける</summary>
 <p>同意を得て収録した二つの発音を協力者と聞き直す架空の場面です。ここで流れるのは比較を依頼するカイロ口語だけです。ノビーン語の録音や実際の判断は含みません。</p>
 ${pick(phrase(10,7),'① 何を比べる質問ですか。',['声の高さ','音の長さ','音量'],1,'ṭūl は長さ。手を横に動かし、母音 ū を引いて覚えます。')}
 ${pick(phrase(10,6),'② 次に注目しているのは？',['声の高さ','語数','発話の長さ'],0,'ṭabaʔit で手を上下に。女性名詞を受ける muḫtalifa と、長さを受ける muḫtalif の末尾も比べます。')}
 ${pick(phrase(10,78),'③ 今度は何が変わったか尋ねていますか。',['話者','音の長さ','意味'],2,'maʕna は意味。音の違いが分かっても、それだけで意味の区別があるとは言えません。')}
 ${repeat(phrase(10,220),'④ 最初に戻り、二つは同じか、違いがあるかを選べる形で質問しましょう。')}
 ${repeat(phrase(10,216),'⑤ 発音が変わるとの返事がありました。変わる箇所を尋ねてください。')}
 <p>最初の問いで「同じ」と言われたら、違いを前提にした⑤には進まず、その返答を記録します。二択に収まらない返事もそのまま残します。</p>
 ${link('lesson/10/6','高さと長さを続けて復習','textbtn')}${link('lesson/383/6','印の意味を比べる問いへ','textbtn')}</details>`;
 return `<details class="detail" ${j===0?"open":""}><summary>A17　14r と 15r｜二つの丸を比べる</summary>
 <p>架空の写本の表面どうしを並べた比較図です。右欄外の丸から本文へ指を動かし、同じ高さの行を数えてください。r は葉の表を示します。</p>
 <svg viewBox="0 0 340 157" width="100%" style="display:block;max-width:510px;margin:auto" role="img" aria-label="14r は3行目、15r は1行目の右側に同じ形の赤い丸がある。">
 ${[14,15].map((n,k)=>`<g transform="translate(${k*174} 0)">
 <rect x="2" y="2" width="162" height="152" rx="8" fill="#fff8e6" stroke="#ae8851"/>
 <path d="M125 34V144M10 32H154" stroke="#c6ac82" stroke-dasharray="3 3"/>
 <text x="14" y="23" fill="#174e49" font-weight="bold" font-size="15">${n}r</text>
 <text x="143" y="22" text-anchor="middle" font-size="11" fill="#694729">欄外</text>
 <path stroke="#696250" stroke-width="4" stroke-linecap="round" d="M14 49h25m9 0h27m9 0h29M14 70h47m9 0h31M14 91h39m10 0h15m10 0h25M14 112h18m10 0h50m9 0h11M14 133h44m10 0h15"/>
 <circle cx="143" cy="${k?49:91}" r="6" stroke="#b33721" stroke-width="3" fill="none"/></g>`).join('')}</svg>
 ${pick(phrase(383,2),'① この質問に答えるには何を比較しますか。',['二つの印の位置','インクの年代','語の読み方'],0,'nafs il-makān は同じ位置。左右だけでなく、何行目の脇かも確かめます。')}
 ${pick(phrase(383,8),'② 話し手が仮説として提示したのは？',['どちらも行番号','片方は署名','どちらも訂正'],2,'l-itnēn が二つの印をまとめて指します。問いかけなので、まだ結論は出ていません。')}
 ${repeat(phrase(383,10),'③ 目に見える違いをメモに残してよいか相談してください。')}
 <details><summary>ノートの記入例を開く</summary><p>共通点は赤い丸と右欄外。相違点は本文との位置関係で、14r は3行目、15r は1行目の脇にある。訂正記号かどうかは両方とも未確定。</p></details>
 ${link('lesson/381/0','訪問134の印を見直す','textbtn')}${link('copticlisten/383','聞き取り5問','textbtn')}${link('talk/377','会話に挑戦','textbtn')}${link('lesson/10/220','調査編で二つの発音を比較','textbtn')}</details>`;
}

const phonePhrases442=new Set(["ana ʕāyiz asʔal ʕan iš-šanṭa raʔm talatīn.","lissa binidawwar ʕalēha.","raʔm il-mutābaʕa kām?","raʔm sabʕa.","yaʕni raʔm il-waṣl talatīn, wi-raʔm il-mutābaʕa sabʕa?","aywa, kida ṣaḥḥ.","yaʕni astanna r-radd?","ittiṣil bīna ʕašān titʔakkid.","abʕat risāla walla attiṣil bīk?","laʔ, balāš risāla.","ṭayyib, akallimkum tāni ʔabl ma āgi?","aywa, kallimna ʔabl ma tīgi.","ana ʕāyza asʔal ʕan iš-šanṭa raʔm talatīn.","ittiṣli bīna ʕašān titʔakkidi.","abʕat risāla walla attiṣil bīki?","aywa, kallimīna ʔabl ma tīgi."]);
function followUp442(i,j){
 const {pick,repeat}=listeningTools426();
 if(i===10)return `<details class="detail" open><summary>ノビーン語調査｜電話に別の人が出たら</summary>
 <p>次の訪問に向け、協力者本人と連絡方法を相談します。三つの返答は別々の条件を想定した作例です。調査用のカイロ口語で、ノビーン語の発話や実際の同意記録は含みません。</p>
 ${repeat(phrase(10,112),'① まず、本人への連絡手段を二択で聞いてください。')}
 ${repeat(phrase(10,166),'② 別の人が出た場合、その人に伝言を頼めるか、事前に本人に尋ねましょう。')}
 <p>次の三つは「残さない」「送らない」と約束する返事。否定の後に来る動詞と、そのすぐ後の名詞を聞きます。</p>
 ${pick(phrase(10,167),'③ 第三者に託さないものは？',['調査者の電話番号','伝言','録音機'],1,'hasīb の後が risāla。電話に出た人に伝言を頼まないという返事です。')}
 ${pick(phrase(10,173),'④ 今度は何を預けませんか。',['調査者自身の番号','訪問の日時','協力者の住所'],0,'raʔmi の -i が「私の」。番号を他の人に渡さないという約束です。')}
 ${pick(phrase(10,117),'⑤ どこまで控える約束ですか。',['メッセージだけ','電話だけ','メッセージも電話も'],2,'miš が二度。habʕat と hattiṣil の両方が否定されています。')}
 <p>指を一本ずつ折って二つの否定を確認。連絡方法の合意と、録音や公開の許可は別々に確かめます。</p>
 ${link('lesson/10/112','連絡手段の男女形を練習','textbtn')}${link('lesson/382/8','旅行編で電話の二択を復習','textbtn')}</details>`;
 return `<details class="detail" ${j===0?'open':''}><summary>スエズの窓口｜二枚の控えを使い分ける</summary>
 <p>調査機材の入った鞄はまだ捜索中です。次の電話で伝える二つの番号を、名詞と一緒に声に出しましょう。</p>
 <svg viewBox="0 0 344 147" width="100%" role="img" aria-label="鞄の引換証は30、電話で使う問い合わせの控えは7。架空の番号。" style="display:block;max-width:480px;margin:auto">
 <rect x="3" y="4" width="162" height="139" rx="10" fill="#edf9f7" stroke="#177062"/>
 <path d="M178 5h162v60a10 10 0 0 0 0 20v57H178V85a10 10 0 0 0 0-20Z" fill="#fff4dd" stroke="#ac6523"/>
 <g stroke="#13665d" stroke-width="3" fill="none"><rect x="61" y="26" width="46" height="30" rx="6"/><path d="M75 26v-8h18v8M70 27v28m28-28v28M58 42h51"/></g>
 <path d="M241 19q-7 3-4 13 9 23 32 26 9 0 11-10l-12-7-6 6q-10-4-14-14l6-5-6-11Z" fill="#934b19"/>
 <path d="M192 75H326" stroke="#b87943" stroke-dasharray="4 4"/>
 <g text-anchor="middle" fill="#143c45" font-size="15"><text x="84" y="81">引換証</text><text x="259" y="98">問い合わせ</text><g font-size="32" font-weight="700"><text x="84" y="120">30</text><text x="259" y="132">7</text></g></g></svg>
 ${repeat(phrase(382,4),'両方の番号を復唱してから、答えと音声を確認します。')}
 ${pick(phrase(382,10),'① 電話をかけるのはどちらですか。',['旅行者','窓口','荷物の運転手'],0,'a- は私、-kum は相手の皆さん。話している旅行者がかけます。')}
 ${pick(phrase(382,11),'② 窓口の返答で電話の向きは変わりましたか。',['今度は窓口からかける','変わらず旅行者がかける','電話をやめる'],1,'窓口側が -na「私たちに」と言っています。二つの発話で指す先は同じです。')}
 <details><summary>電話口で最初に言うこと</summary><p>7番の問い合わせで、30番の鞄について確認したいと伝えます。7は電話番号ではありません。鞄を受け取れるかは返事を聞いてから判断します。</p></details>
 ${link('lesson/380/0','旅行133で番号を復習','textbtn')}${link('travellisten/382','聞き取り5問','textbtn')}${link('talk/376','窓口で会話する','textbtn')}${link('lesson/10/166','調査編で伝言の可否を確認','textbtn')}</details>`;
}

const transferExamples438=[{"ar":"مش لازم نسجّل.","lat":"miš lāzim nisaggil.","ja":"録音する必要はありません。","wg":["否定","必要","録音する〈私たち〉"],"gloss":"否定 / 必要 / 録音する〈私たち〉"},{"ar":"لازم ناخد إذن الأوّل.","lat":"lāzim nāḫud ʔizn il-awwil.","ja":"まず許可を得る必要があります。","wg":["必要","得る〈私たち〉","許可","まず"],"gloss":"必要 / 得る〈私たち〉 / 許可 / まず"},{"ar":"ممكن نتكلّم من غير تسجيل؟","lat":"mumkin nitkallim min ġēr tasgīl?","ja":"録音せずに話してもいいですか。","wg":["可能か","話す〈私たち〉","〜から","〜なし","録音"],"gloss":"可能か / 話す〈私たち〉 / 〜から / 〜なし / 録音"}];
const transferPhrases438=new Set(["law samaḥt, da ʔutubīs is-suwēs?","aywa, da rāyiḥ is-suwēs.","laʔ, miš lāzim.","astalim iš-šanṭa min is-sawwāʔ?","maḥaṭṭit il-ismāʕīliyya?","laʔ, maḥaṭṭit is-suwēs.","lāzim āḫud il-waṣl maʕāya?","aywa, ḫud il-waṣl da.","da nafs ir-raʔm illi ʕala š-šanṭa?","aywa, bass lāzim nirāgiʕ ir-raʔmēn.","miš lāzim nisaggil.","mumkin nitkallim min ġēr tasgīl?","law samaḥti, da ʔutubīs is-suwēs?","aywa, ḫudi l-waṣl da."]);
function transferDrill438(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=transferExamples438;
 const desk=i===378?`<details class="detail"><summary>旅のメモ｜乗り換えと引換証、必要なのはどっち？</summary>
 <p>出発前の窓口です。二つの返事を聞き、必要なことだけ手帳に書き出しましょう。</p>
 ${pick(phrase(378,3),'① 「乗り換えが必要ですか」への返事です。',['必要','不要','乗り換え禁止'],1,'miš が lāzim の前に来ると義務がなくなります。禁止の意味はありません。')}
 ${pick(phrase(378,9),'② 「引換証を持っていきますか」への返事です。',['窓口に置いていく','見せるだけ','持っていく'],2,'ḫud は「取って」。この会話では引換証を持っていきます。')}
 <details class="detail"><summary>旅のメモを開いて答え合わせ</summary>
 <svg viewBox="0 0 348 178" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="架空の移動例。イスマイリアからスエズまで乗り換えなし。引換証と鞄の札の番号はともに27。スエズの扉の横の事務所で受け取る。">
 <rect width="348" height="178" rx="12" fill="#edf5f2"/>
 <g fill="#174d48" font-size="13" text-anchor="middle"><text x="66" y="24">イスマイリア</text><text x="278" y="24">スエズ</text>
 <path d="M66 46H278l-9 -7m9 7l-9 7" stroke="#25665d" fill="none" stroke-width="3"/>
 <circle cx="66" cy="46" r="5"/><rect x="118" y="32" width="112" height="27" rx="13" fill="#25665d"/><text x="174" y="50" fill="white">乗り換えなし</text>
 <path d="M26 83H107V94Q95 99 107 104V115H26V104Q38 99 26 94Z" stroke="#a04a2b" stroke-width="2" fill="#fffaf1"/>
 <path d="M52 84V114" stroke="#a04a2b" stroke-dasharray="3 3"/>
 <path d="M253 87V77Q253 72 258 72H276Q281 72 281 77V87" fill="none" stroke="#25665d" stroke-width="4"/>
 <rect x="232" y="84" width="70" height="40" rx="7" fill="#25665d"/>
 <path d="M282 81l-5 10v22h30V91l-5-10Z" fill="#fffaf1" stroke="#a04a2b"/>
 <path d="M117 99H218" stroke="#a04a2b" stroke-dasharray="3 4"/>
 <rect x="132" y="88" width="75" height="22" fill="#edf5f2"/><text x="169" y="103">番号を照合</text>
 <g fill="#91391e" font-size="16" font-weight="bold"><text x="77" y="105">27</text><text x="292" y="105">27</text></g>
 <text x="67" y="145">引換証を持参</text><text x="269" y="145">扉の横の事務所</text><text x="269" y="164">鞄を受け取る</text></g></svg>
 <p>図の27は練習用です。乗り換えなしでも、途中で停車するかどうかは分かりません。</p></details>
 ${repeat(phrase(378,10),'③ 控えと鞄を指して、同じ番号か聞き返してください。')}
 ${link('talk/372','窓口で会話する','textbtn')}${link('travellisten/378','聞き取り5問','textbtn')}${link('lesson/285/4','乗り換えがある場合を復習','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音は任意、許可は必要</summary>
 <p>調査協力者と調査者が録音前に相談する架空の場面です。ここで聞くのは調査用のカイロ口語です。ノビーン語の発話は含みません。</p>
 ${repeat(phrase(10,432),'① 協力者の立場から、自分の声を録音する必要があるか尋ねましょう。')}
 ${pick(a,'② 調査者の返事を聞きます。',['録音は必須ではない','録音してはいけない','録音してよい'],0,'miš lāzim は「必要はない」。許可や禁止の表明とは区別します。')}
 ${pick(b,'③ もし録音を希望するなら、まず何をしますか。',['録音を始める','許可を得る','話者の名前を記す'],1,'lāzim の後の nāḫud は「私たちが得る」。ʔizn が許可です。')}
 ${repeat(c,'④ 録音を断られたら、機器を止めたまま、会話だけ続けてもよいか相談してください。')}
 ${repeat(phrase(10,433),'⑤ 今度は、録音をしなくても話せると伝えます。質問と答えの語尾を比べましょう。')}
 <p>録音なしの会話も相手の希望を確かめ、続けたくない場合はここで終えます。記憶の手がかりは「録音ボタンから手を離して miš、許可を得る前に lāzim」。</p>
 ${i===10?link('lesson/378/2','旅行132で必要・不要を復習','textbtn'):link('lesson/10/432','調査編の会話へ','textbtn')}</details>`;
}
const leafExamples437=[{"ar":"ده نفس الملف؟","lat":"da nafs il-malaff?","ja":"これは同じファイルですか。","wg":["これ","同じ","定・ファイル"],"gloss":"これ / 同じ / 定・ファイル"},{"ar":"لأ، ده ملف تاني.","lat":"laʔ, da malaff tāni.","ja":"いえ、これは別のファイルです。","wg":["いいえ","これ","ファイル","別の〈男〉"],"gloss":"いいえ / これ / ファイル / 別の〈男〉"},{"ar":"طبّ دي نفس الجملة؟","lat":"ṭabb di nafs il-gumla?","ja":"では、これは同じ文ですか。","wg":["では","これ〈女〉","同じ","定・文"],"gloss":"では / これ〈女〉 / 同じ / 定・文"}];
const leafPhrases437=new Set(["law samaḥt, il-fihris fēn?","fi āḫir mugallad raʔm itnēn.","fīh ḥāga tānya ʕan il-kitāba illi fi l-hāmiš?","aywa, fīh raʔm tāni hina.","da raʔm il-ḥifẓ?","laʔ, da raʔm il-waraʔa.","ṭabb da nafs raʔm il-ḥifẓ?","il-waraʔa talattāšar walla arbaʕtāšar?","arbaʕtāšar. ʕala l-wišš.","aktib ēh gamb raʔm il-ḥifẓ?","iktib arbaʕtāšar, wišš.","da nafs il-malaff?","laʔ, da malaff tāni.","ṭabb di nafs il-gumla?","law samaḥti, il-fihris fēn?","iktibi arbaʕtāšar, wišš."]);
function leafDrill437(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=leafExamples437;
 const desk=i===377?`<details class="detail"><summary>索引の読み方｜隣の葉か、別の写本か</summary>
 <p>第13葉裏の注記を追っています。担当者の返事を聞き、調査ノートにどう書くか考えましょう。</p>
 ${pick(phrase(377,3),'① この時点で分かったのは？',['写本が違う','別の番号がある','葉が違う'],1,'raʔm tāni だけでは、番号が何を指すか分かりません。')}
 ${pick(phrase(377,7),'② 今の返答で、どの欄を共通にできますか。',['写本の欄','葉の欄','筆者の欄'],0,'nafs の直後が il-maḫṭūṭ。写本は共通でも、葉や筆者は別に確認します。')}
 <details class="detail"><summary>照合図で答えを確認する</summary>
 <svg viewBox="0 0 340 154" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="同一所蔵先の同じ写本 A17。左の第13葉裏と右の第14葉表が見開きになる。B09 の第14葉表は別の写本。">
 <rect width="340" height="154" rx="12" fill="#edf5f2"/>
 <path d="M12 38Q64 26 112 40Q158 26 212 38V126Q156 115 112 131Q62 115 12 126Z" fill="#fffcf1" stroke="#25665d" stroke-width="2"/>
 <path d="M112 40V130" stroke="#25665d" stroke-width="2"/>
 <rect x="231" y="34" width="94" height="92" rx="6" fill="#fff7f3" stroke="#994427" stroke-width="2"/>
 <g fill="#174d48" font-size="13" text-anchor="middle"><text x="112" y="20">A17　同じ写本</text><text x="62" y="96">第13葉裏</text><text x="162" y="96">第14葉表</text><text x="277" y="20" fill="#903e22">B09　別写本</text><text x="278" y="96" fill="#903e22">第14葉表</text>
 <g font-size="22" font-weight="bold"><text x="62" y="73">13v</text><text x="162" y="73">14r</text><text x="278" y="73" fill="#903e22">14r</text></g></g></svg>
 <p>同一コレクション内の架空の例です。左開きの写本で、13v の向かいは 14r。B09 にも 14r があります。葉番号だけで同一資料と判断せず、所蔵先・請求記号・葉の順に照合します。目録の30ページは別欄に残します。</p></details>
 ${repeat(phrase(377,10),'③ A17 を記入しました。隣に何を書くか、声に出して尋ねましょう。')}
 ${link('lesson/375/6','訪問131で出版年を復習','textbtn')}${link('talk/371','担当者と相談','textbtn')}${link('copticlisten/377','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜同じファイル？ 同じ文？</summary>
 <p>調査者と協力者が二つの控えを見比べる架空の場面です。ここで話すのは調査用のカイロ口語です。ノビーン語の文や録音は含みません。</p>
 ${repeat(phrase(10,318),'① まず、両方の控えで同じ箇所を探す方法を尋ねましょう。')}
 ${pick(a,'② 何が同じかを質問していますか。',['ファイル','文','話者'],0,'nafs の後が il-malaff なので、ファイルの一致を尋ねています。')}
 ${pick(b,'③ 返事を聞いて、記録できる内容を選びましょう。',['同じ文だ','別のファイルだ','話者が違う'],1,'malaff tāni は別ファイル。中の文や話者まで違うとは限りません。')}
 ${repeat(c,'④ ファイルが違うと分かりました。「では、これは同じ文ですか」と確認しましょう。')}
 <p>指さすものを替えて、男性名詞 malaff には da、女性名詞 gumla には di。nafs の形は共通です。</p>
 ${i===10?link('lesson/377/6','訪問132で nafs を復習','textbtn'):link('lesson/10/318','調査編で控えの照合を復習','textbtn')}</details>`;
}
const roomExamples436=[{"ar":"المكان هنا هادي. ممكن أسجّل تاني؟","lat":"il-makān hina hādi. mumkin asaggil tāni?","ja":"ここは静かですね。もう一度録音してもいいですか。","wg":["場所","ここ","静か〈男単〉","可能か","録音する〈私〉","再び"],"gloss":"場所 / ここ / 静か〈男単〉 / 可能か / 録音する〈私〉 / 再び"},{"ar":"لأ، ممكن نتكلّم من غير تسجيل.","lat":"laʔ, mumkin nitkallim min ġēr tasgīl.","ja":"いえ、録音なしなら話せます。","wg":["いいえ","可能","話す〈私たち〉","～から","～なし","録音"],"gloss":"いいえ / 可能 / 話す〈私たち〉 / ～から / ～なし / 録音"},{"ar":"حاضر، مش هسجّل. نكمّل؟","lat":"ḥāḍir, miš hasaggil. nikammil?","ja":"わかりました。録音しません。話を続けますか。","wg":["承知しました","否定","録音する〈未来・私〉","続ける〈私たち〉"],"gloss":"承知しました / 否定 / 録音する〈未来・私〉 / 続ける〈私たち〉"}];
const roomPhrases436=new Set(["law samaḥt, mumkin aġayyar il-ʔōḍa?","ēh il-muškila?","il-ʔōḍa nāḥyit il-maḥaṭṭa. fīh dawša.","fīh ʔōḍa hādya ʕala ginēna guwwa.","bi-nafs is-siʕr?","laʔ, fīh farʔ.","il-farʔ kām li-lēla wāḥda?","ḫamsīn ginēh.","anʔil iš-šanṭa illi fīha l-mīkrōfōn dilwaʔti?","laʔ, istanna šwayya.","ṭabb anʔil iš-šanṭa s-sāʕa kām?","il-makān hina hādi. mumkin asaggil tāni?","law samaḥti, mumkin aġayyar il-ʔōḍa?","laʔ, istanni šwayya.","ḫallīna hina, law samaḥti."]);
function roomDrill436(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=roomExamples436;
 const desk=i===376?`<details class="detail"><summary>宿の見取り図と時計｜二つの kām を聞き分ける</summary>
 <p>午後のフロントです。質問を聞いてから、係員として数字をどう答えるか選びます。</p>
 ${pick(phrase(376,6),'① 手元のメモのどこを見ますか。',['移動時刻','宿泊料の総額','1泊の差額'],2,'il-farʔ を聞いたら差額です。最後の wāḥda は泊数を表します。')}
 ${pick(phrase(376,10),'② 今度は何を答えますか。',['移動時刻','部屋番号','鞄の数'],0,'s-sāʕa が聞こえたら時計を見ましょう。')}
 <details class="detail"><summary>見取り図とメモを開く</summary>
 <svg viewBox="0 0 340 181" width="100%" style="display:block;max-width:430px;margin:auto" role="img" aria-label="駅側から中庭側へ移る。1泊の差額は50ポンド。鞄を移すのは午後3時半。">
 <rect width="340" height="181" rx="12" fill="#eef5f2"/>
 <g stroke="#376360" stroke-width="2" fill="#fff"><rect x="16" y="33" width="104" height="76" rx="6"/><rect x="138" y="33" width="104" height="76" rx="6"/></g>
 <path d="M18 22H118M18 13H118" stroke="#5b6872" stroke-width="3"/><path d="M22 18H117" stroke="#5b6872" stroke-width="18" stroke-dasharray="3 12"/>
 <rect x="151" y="42" width="78" height="33" rx="4" fill="#d4eacf"/>
 <circle cx="170" cy="58" r="10" fill="#36705d"/><circle cx="208" cy="57" r="12" fill="#648d46"/>
 <path d="M37 68V54L48 43V79L37 68H29V54H37M56 51Q68 61 56 71M65 45Q84 61 65 77" fill="none" stroke="#95432c" stroke-width="3"/>
 <path d="M92 68H142L131 58M142 68L131 78" fill="none" stroke="#165a51" stroke-width="4"/>
 <circle cx="290" cy="62" r="36" fill="#fff" stroke="#376360" stroke-width="3"/>
 <path d="M290 31V37M321 62H315M290 93V87M259 62H265" stroke="#376360" stroke-width="2"/>
 <path d="M290 89V62L308 67" stroke="#984421" stroke-linecap="round" stroke-width="4" fill="none"/>
 <g fill="#163e3a" font-size="14" text-anchor="middle" font-weight="600"><text x="68" y="99">駅側</text><text x="190" y="99">中庭側</text><text x="170" y="138">1泊の差額　50ポンド</text><text x="170" y="162">機材の移動　午後3時半</text></g></svg>
 ${repeat(phrase(376,7),'1泊の差額を答えます。')}${repeat(phrase(376,11),'鞄を移す時刻を伝えます。')}
 <p>差額の向きはこの会話だけでは分かりません。支払いが必要か、次の一言で確認しましょう。</p>
 ${repeat(phrase(90,4),'差額を払う必要があるか尋ねます。')}</details>
 ${link('talk/370','フロントでの会話','textbtn')}${link('travellisten/376','聞き取り5問','textbtn')}${link('lesson/374/2','旅行130で位置の説明を復習','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜場所を替えたら録音も再開してよい？</summary>
 <p>録音を止めた状態で、調査協力者の希望を尋ねる二つの架空の場面です。ここで使うのは連絡用のカイロ口語です。ノビーン語の発話や現地録音は含みません。</p>
 ${repeat(phrase(10,412),'まず騒音がすると伝え、静かな場所に移るか尋ねます。')}
 ${pick(phrase(10,413),'場面A　この返事を聞いてどうしますか。',['ここにとどまる','別の部屋へ移る','録音を再開する'],0,'ḫallīna hina は「ここにいましょう」。希望されたのは場所だけです。')}
 <details class="detail"><summary>相手に合わせて返事の語尾を変える</summary>${recipientComparison(phrase(10,413),'exwords')}</details>
 <p>場面B　今度は双方が移動に同意し、静かな場所に着きました。まだ録音ボタンは押しません。</p>
 ${repeat(a,'もう一度録音してもいいか、改めて尋ねます。')}
 ${pick(b,'協力者がよいと言ったのは？',['録音だけ','録音なしで話すこと','録音を公開すること'],1,'min ġēr の後ろに聞こえる tasgīl が、しないことです。録音は止めたままにします。')}
 ${repeat(c,'録音しないと伝え、話を続けたいか尋ねて返事を待ちます。')}
 <p>部屋を指すときは ʔōḍa hādya、場所なら makān hādi。語尾は話し手の性別によらず、説明する名詞に合わせます。asaggil の g は口の奥を閉じて重ね、ġēr の ġ は息を擦ります。</p>
 ${i===10?link('lesson/376/3','旅行131で「静かな部屋」を復習','textbtn'):link('lesson/10/412','調査編で移動を相談','textbtn')}</details>`;
}
const volumeExamples435=[{"ar":"ده تاريخ التسجيل ولّا تاريخ التعديل؟","lat":"da tārīḫ it-tasgīl walla tārīḫ it-taʕdīl?","ja":"これは録音日ですか、修正日ですか。","wg":["これ","日付","録音の","それとも","日付","修正の"],"gloss":"これ / 日付 / 録音の / それとも / 日付 / 修正の"},{"ar":"التسجيل كان يوم خمسة يناير.","lat":"it-tasgīl kān yōm ḫamsa yanāyir.","ja":"録音は1月5日でした。","wg":["録音","だった","日","5","1月"],"gloss":"録音 / だった / 日 / 5 / 1月"},{"ar":"أكتب كلّ تاريخ في خانة لوحده؟","lat":"aktib kull tārīḫ fi ḫāna liwaḥdu?","ja":"日付ごとに欄を分けて書きましょうか。","wg":["書こうか〈私〉","各","日付","～に","欄","単独で"],"gloss":"書こうか〈私〉 / 各 / 日付 / ～に / 欄 / 単独で"}];
const volumePhrases435=new Set(["law samaḥt, ṣafḥa talatīn fi anhi mugallad?","mugallad raʔm itnēn.","yaʕni il-guzʔ it-tāni?","laʔ, il-guzʔ il-awwil, mugallad raʔm itnēn.","il-fihris da nizil sanat kām?","wil-kitāba illi fi l-hāmiš?","tārīḫha miš maktūb.","yaʕni da tārīḫ in-našr bass?","aywa, iktib tārīḫ in-našr gamb ism il-fihris.","da tārīḫ it-tasgīl walla tārīḫ it-taʕdīl?","it-tasgīl kān yōm ḫamsa yanāyir.","law samaḥti, ṣafḥa talatīn fi anhi mugallad?","aywa, iktibi tārīḫ in-našr gamb ism il-fihris."]);
function volumeDrill435(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=volumeExamples435;
 const desk=i===375?`<details class="detail"><summary>図で復習｜書誌カードを完成させる</summary>
 <p>「2」と「2010」を聞いて、どの欄に入れるか決めましょう。目録のページと写本の葉も区別します。</p>
 ${pick(phrase(375,3),'① 「2」を入れる欄は？',['部','巻','葉'],1,'mugallad に続く番号が巻です。第1部を選んでから、2冊目を探します。')}
 ${pick(phrase(375,10),'② 「2010」を入れる欄をどこに絞っていますか。',['書写年','追記の年','出版年'],2,'in-našr が出版、bass が「だけ」です。')}
 <details class="detail"><summary>図で答え合わせと発話</summary>
 <svg viewBox="0 0 344 190" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="新目録は第1部第2巻、30ページ。出版年は2010年。写本第13葉裏の追記の年は記載なし。">
 <rect width="344" height="190" rx="14" fill="#eaf4f1"/>
 <g fill="#215552" font-size="14" font-weight="600"><text x="17" y="24">新目録　第1部</text><text x="185" y="24">写本　第13葉裏</text></g>
 <rect x="17" y="35" width="39" height="109" rx="5" fill="#708784"/><rect x="61" y="35" width="42" height="109" rx="5" fill="#185d5b"/>
 <path d="M20 47H53M64 47H100M20 131H53M64 131H100" stroke="#e7c88b" stroke-width="3"/>
 <g fill="white" font-size="16" text-anchor="middle"><text x="36" y="80">1</text><text x="36" y="104">巻</text><text x="82" y="80">2</text><text x="82" y="104">巻</text></g>
 <path d="M102 56H155V84H102Z" fill="#ffd989"/><text x="128" y="75" text-anchor="middle" font-size="13" fill="#43321d">p.30</text>
 <path d="M188 35H312V128L295 144H188Z" fill="#fff5d7" stroke="#96683a" stroke-width="2"/>
 <path d="M202 52H270M202 66H261M202 80H270M202 94H257M202 108H270M202 122H261" stroke="#806849" stroke-width="4"/>
 <rect x="277" y="61" width="26" height="48" rx="4" fill="#f6ceb3"/><path d="M281 71H299M281 81H296M281 91H299M281 100H293" stroke="#9c4117" stroke-width="2"/>
 <g font-size="14" font-weight="600"><text x="17" y="171" fill="#164c48">出版年　2010年</text><text x="185" y="171" fill="#883c17">追記の年　記載なし</text></g></svg>
 <p>架空の整理例です。実際の目録では部と巻のどちらか一方だけを使うこともあります。書誌の表示に合わせてください。</p>
 ${repeat(phrase(375,6),'目録がいつ出たのか質問しましょう。')}
 ${repeat(phrase(375,9),'今度は担当者役です。追記の年代は記されていないと答えましょう。')}</details>
 ${link('lesson/373/8','訪問130で余白の追記を復習','textbtn')}${link('talk/369','図書室での会話','textbtn')}${link('copticlisten/375','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音日と修正日を分けて記録する</summary>
 <p>調査ノートに1月の日付が二つ。録音した日と書き起こしを直した日を、調査協力者と確認します。日付は架空で、音声は連絡用のカイロ口語です。ノビーン語の実例は含みません。</p>
 ${repeat(phrase(10,315),'日付の横の見出しを隠し、「これは何の日付ですか」と聞いてみましょう。')}
 ${repeat(a,'答えに迷っている相手に「録音日、それとも修正日」と二択で尋ねます。')}
 <p>両方とも最初は ta。tasgīl では s から g に、taʕdīl では喉を狭めた ʕ から d に移ります。どちらも最後の ī を伸ばし、l の後に母音を足しません。</p>
 ${pick(b,'① 録音日の欄に書くのは？',['1月5日','5月1日','1月7日'],0,'yōm の次は日、最後が月。ḫamsa は5、yanāyir は1月です。')}
 ${repeat(phrase(10,316),'今度は修正したのがいつか尋ねましょう。')}
 ${pick(phrase(10,317),'② その返事です。修正日の欄に書くのは？',['7月1日','1月7日','1月5日'],1,'sabʕa は7。1月5日の録音と区別して、修正の欄に書きます。')}
 ${repeat(c,'二つの日付を別々の欄に書くか相談してください。')}
 ${i===10?link('lesson/375/8','訪問131で年代を区別する','textbtn'):link('lesson/10/315','調査編で日付を復習','textbtn')}</details>`;
}
const lostExamples434=[{"ar":"نراجع الاسم ولّا الرقم؟","lat":"nirāgiʕ il-ism walla r-raʔm?","ja":"照合するのは名前ですか、それとも番号ですか。","wg":["照合する〈私たち〉","名前","それとも","番号"],"gloss":"照合する〈私たち〉 / 名前 / それとも / 番号"},{"ar":"الرقم بسّ، من غير أسامي.","lat":"ir-raʔm bass, min ġēr asāmi.","ja":"番号だけで、名前は抜きで。","wg":["番号","だけ","～から","～なし","名前〈複数〉"],"gloss":"番号 / だけ / ～から / ～なし / 名前〈複数〉"},{"ar":"ما نقولش الاسم. نراجع الرقم بسّ.","lat":"ma niʔūlš il-ism. nirāgiʕ ir-raʔm bass.","ja":"名前は言わず、番号だけ確認しましょう。","wg":["否定","言う〈私たち・否定〉","名前","確認しよう〈私たち〉","番号","だけ"],"gloss":"否定 / 言う〈私たち・否定〉 / 名前 / 確認しよう〈私たち〉 / 番号 / だけ"}];
const lostPhrases434=new Set(["law samaḥt, ana nisīt kaškūl fi l-ʕarabiyya.","kān fēn biẓ-ẓabṭ?","ʕala kursi wara, gamb iš-šibbāk.","lōnu ēh?","azraʔ, wi-ʕalēh raʔm.","fīh wāḥid azraʔ. aʔra l-ism?","laʔ, nirāgiʕ ir-raʔm illi ʕala l-ġilāf bass.","ḥāḍir. ir-raʔm kām?","talatīn.","aywa, nafs ir-raʔm.","mumkin āḫdu minēn?","taʕāla ʕand il-maktab fi l-mawʔaf.","nirāgiʕ il-ism walla r-raʔm?","ir-raʔm bass, min ġēr asāmi.","ma niʔūlš il-ism. nirāgiʕ ir-raʔm bass.","law samaḥti, ana nisīt kaškūl fi l-ʕarabiyya.","taʕāli ʕand il-maktab fi l-mawʔaf."]);
function lostDrill434(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=lostExamples434;
 const desk=i===374?`<details class="detail"><summary>車内図で復習｜どの席に、何を忘れた？</summary>
 <p>先に声だけ聞き、座席と表紙を思い浮かべてから図を開きましょう。</p>
 ${pick(phrase(374,2),'① 車内のどこを探しますか。',['後ろの窓側','前の窓側','後ろの中央'],0,'wara と gamb iš-šibbāk の二つが手がかりです。左右は未指定です。')}
 ${pick(phrase(374,5),'② 係員がこれから読もうとしたのは？',['住所','名前','番号'],1,'aʔra l-ism は名前を読もうかという提案。ここで断って番号に切り替えます。')}
 <details class="detail"><summary>図を開いて係員に頼む</summary>
 <svg viewBox="0 0 340 179" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="後列の窓側の席に青いノート。表紙に整理番号30。左側は図の一例。">
 <rect width="340" height="179" rx="14" fill="#eef5f3"/>
 <rect x="17" y="10" width="145" height="158" rx="28" fill="#fff" stroke="#356965" stroke-width="2"/>
 <path d="M17 50V135M162 50V135" stroke="#7ccade" stroke-width="6" stroke-dasharray="36 12"/>
 <g fill="#d1e1df" stroke="#356965"><rect x="32" y="42" width="38" height="40" rx="7"/><rect x="109" y="42" width="38" height="40" rx="7"/><rect x="32" y="101" width="115" height="46" rx="7"/><path d="M70 101V147M109 101V147"/></g>
 <path d="M51 125L87 91H240" fill="none" stroke="#a74c23" stroke-dasharray="4 3" stroke-width="2"/>
 <rect x="39" y="108" width="24" height="32" rx="3" fill="#2157ad" transform="rotate(-12 51 124)"/>
 <rect x="216" y="26" width="91" height="117" rx="6" fill="#2157ad"/>
 <path d="M226 26V143" stroke="#143965" stroke-width="4"/><rect x="238" y="48" width="49" height="32" rx="3" fill="#fff9e5"/>
 <g fill="#153a38" text-anchor="middle" font-weight="600" font-size="13"><text x="89" y="30">前</text><text x="89" y="162">後ろ</text><text x="262" y="71" font-size="20">٣٠</text><text x="261" y="163">表紙の番号 30</text></g></svg>
 <p>左右は例です。٣ は 3、٠ は 0。表紙の数字を指し、ノートを開かずに確認を頼みます。</p>
 ${repeat(phrase(374,6),'名前を読む提案を断り、確認する範囲を絞ってください。')}
 ${repeat(phrase(374,10),'照合できたら、受取場所を尋ねましょう。')}</details>
 ${link('lesson/372/6','旅行129で乗合車を復習','textbtn')}${link('talk/368','係員と相談','textbtn')}${link('travellisten/374','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜氏名を口にせず資料を照合する</summary>
 <p>調査協力者と記録の整理方法を相談する架空の場面です。ここで話すのは調査用のカイロ口語です。ノビーン語の実例や個人の録音は含みません。</p>
 ${repeat(phrase(10,68),'まず「実名を書きますか」と尋ねます。書くかどうかは本人の希望を確認します。')}
 ${pick(a,'① walla を境に何と何を比べましたか。',['名前と番号','録音と文字','名前と住所'],0,'walla の前の ism は名前、後ろの raʔm は番号。語末はどちらも唇を閉じて m で止めます。')}
 ${pick(b,'② 使うのはどの情報ですか。',['実名のみ','番号のみ','名前と番号'],1,'bass で一つに絞り、min ġēr の後ろに除くものを置きます。asāmi は ism の複数形です。')}
 <p>声に出す前に、名前の欄を手で隠します。ma と語末の š で「言う」を挟み、次に番号を指して bass で締めましょう。</p>
 ${repeat(c,'「名前は言わず、番号だけ確認しましょう」と提案してください。')}
 <p>番号も対応表などで個人に結び付くことがあります。照合の合意と、保存・公表の許可は分けて確認します。</p>
 ${i===10?link('lesson/374/6','旅行130で照合を復習','textbtn'):link('lesson/10/68','調査編で実名の扱いを復習','textbtn')}</details>`;
}
const catalogExamples433=[{"ar":"الكلمة دي في التسجيل ولّا في التفريغ؟","lat":"il-kilma di fi t-tasgīl walla fi t-tafrīġ?","ja":"この語は録音にありますか、それとも書き起こしにありますか。","wg":["語","この〈女単〉","～に","録音","それとも","～に","書き起こし"],"gloss":"語 / この〈女単〉 / ～に / 録音 / それとも / ～に / 書き起こし"},{"ar":"في التسجيل بسّ.","lat":"fi t-tasgīl bass.","ja":"録音にだけあります。","wg":["～に","録音","だけ"],"gloss":"～に / 録音 / だけ"},{"ar":"في التفريغ بسّ.","lat":"fi t-tafrīġ bass.","ja":"書き起こしにだけあります。","wg":["～に","書き起こし","だけ"],"gloss":"～に / 書き起こし / だけ"},{"ar":"ممكن نسمع الجزء ده من التسجيل تاني؟","lat":"mumkin nismaʕ il-guzʔ da min it-tasgīl tāni?","ja":"録音のこの部分をもう一度聞いてもいいですか。","wg":["可能か","私たちが聞く","部分","この","～から","録音","もう一度"],"gloss":"可能か / 私たちが聞く / 部分 / この / ～から / 録音 / もう一度"}];
const catalogPhrases433=new Set(["law samaḥt, mumkin nirāgiʕ il-fihris?","aywa, anhi fihris?","il-ʔadīm. fīh ḥāga ʕan il-kitāba illi fi l-hāmiš?","laʔ, mafīš ḥāga hina.","wi-fi l-fihris il-gidīd?","buṣṣ fi ṣafḥa talatīn.","maktūb inn ḥadd katabha baʕdēn.","is-sana kamān maktūba?","laʔ, is-sana miš maktūba.","aktib raʔm iṣ-ṣafḥa bass?","iktib ism il-fihris wi-raʔm iṣ-ṣafḥa.","il-kilma di fi t-tasgīl walla fi t-tafrīġ?","fi t-tasgīl bass.","fi t-tafrīġ bass.","law samaḥti, mumkin nirāgiʕ il-fihris?","buṣṣi fi ṣafḥa talatīn.","iktibi ism il-fihris wi-raʔm iṣ-ṣafḥa."]);
function catalogDrill433(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c,d]=catalogExamples433;
 const desk=i===373?`<details class="detail"><summary>図で照合｜どの資料に何が書いてある？</summary>
 <p>第13葉の裏には短い書き込みが見えます。旧目録と新目録について担当者の説明を聞き、どちらの欄に何を残すか選びましょう。</p>
 ${pick(phrase(373,3),'① 旧目録の調査メモに残すのは？',['余白に文字なし','該当の記述を見つけられず','追記ではない'],1,'hina が指すのは開いた目録です。写本の余白については判断を加えません。')}
 ${pick(phrase(373,9),'② 新目録に追記の説明があります。何が未記載ですか。',['ページ番号','追記の有無','追記の年'],2,'is-sana が年。miš maktūba はその項目に限った否定です。')}
 <details class="detail"><summary>図を開いて、写本と出典の番号を復唱する</summary>
 <svg viewBox="0 0 338 162" width="100%" style="display:block;max-width:440px;margin:auto" role="img" aria-label="左は写本の第13葉裏、右は新目録の30ページ。余白の書き込みを目録で調べた。">
 <rect width="338" height="162" rx="12" fill="#eff5f2"/>
 <path d="M32 15H128V105L117 116H32Z" stroke="#906444" fill="#fff1cd" stroke-width="2"/>
 <path d="M45 34H95M45 45H89M45 56H95M45 67H91M45 78H95M45 89H79" stroke="#735337" stroke-width="4"/>
 <rect x="102" y="46" width="21" height="34" rx="3" fill="#f8d4ae" stroke="#ac4416"/>
 <path d="M106 54H119M106 61H118M106 68H115" stroke="#803b25" stroke-width="2"/>
 <path d="M124 63H208" stroke="#ac4416" stroke-width="2" stroke-dasharray="4 4"/>
 <rect x="210" y="19" width="96" height="99" rx="5" fill="#175b54"/>
 <rect x="215" y="14" width="96" height="99" rx="4" fill="white" stroke="#175b54" stroke-width="2"/>
 <path d="M224 35H300M224 44H288M224 84H300M224 93H269" stroke="#476f69" stroke-width="3"/>
 <rect x="220" y="51" width="86" height="24" fill="#fae4ca"/>
 <g fill="#183e3b" font-size="14" font-weight="600" text-anchor="middle"><text x="263" y="68">後から追記</text><text x="80" y="143">写本　第13葉裏</text><text x="262" y="143">新目録　30頁</text></g></svg>
 <p>メモ例　写本第13葉裏、余白に書き込みあり。旧目録では該当記述を確認できず。新目録30頁によれば後の追記。年と筆者は未特定。別筆かどうかは引き続き要検討。</p></details>
 ${repeat(phrase(373,10),'担当者に、ページ番号だけでよいか聞いてみましょう。')}
 ${repeat(phrase(373,11),'担当者役で、記録すべき二つの項目を答えましょう。')}
 ${link('lesson/371/5','訪問129で筆跡の判断を復習','textbtn')}${link('talk/367','図書室で話す','textbtn')}${link('copticlisten/373','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音と書き起こしを照合する</summary>
 <p>共同で本文を見直す架空の場面です。音声は調査連絡用のカイロ口語です。調査対象のノビーン語の語形や実際の録音は含みません。</p>
 ${repeat(phrase(10,74),'公開の前に本文を一緒に確認してよいか尋ねます。見直しと公開の許可は別々に確認します。')}
 ${repeat(a,'食い違いに気づきました。録音と書き起こしのどちらにその語があるか、walla を使って聞きます。')}
 ${pick(b,'① 指摘された語を確認できるのは？',['録音だけ','書き起こしだけ','両方'],0,'tasgīl の g はガ行の子音。続く ī を伸ばして、舌先を上の歯の裏につけて l で閉じます。')}
 ${pick(c,'② 別の語についての返答です。今度は？',['録音だけ','書き起こしだけ','両方'],1,'tafrīġ の最後は、舌の奥で声を伴って摩擦を作る ġ。どちらも bass が範囲を限定します。')}
 ${repeat(d,'書き起こしの修正を急がず、該当区間の再生を依頼してください。')}
 ${i===10?link('lesson/373/3','教会訪問130で記載の有無を復習','textbtn'):link('lesson/10/74','調査編で本文を見直す','textbtn')}</details>`;
}
const seatExamples432=[{"ar":"فاضل كام مرّة؟","lat":"fāḍil kām marra?","ja":"あと何回ですか。","wg":["残っている","いくつ","回"],"gloss":"残っている / いくつ / 回"},{"ar":"مرّتين.","lat":"marratēn.","ja":"2回です。","wg":["回・双数"],"gloss":"回・双数"},{"ar":"مرّة كمان.","lat":"marra kamān.","ja":"あと1回です。","wg":["1回","さらに"],"gloss":"1回 / さらに"},{"ar":"ممكن نسمع التسجيل مرّة كمان؟","lat":"mumkin nismaʕ it-tasgīl marra kamān?","ja":"録音をもう一度聞いてもいいですか。","wg":["可能か","私たちが聞く","録音","1回","さらに"],"gloss":"可能か / 私たちが聞く / 録音 / 1回 / さらに"}];
const seatPhrases432=new Set(["law samaḥt, il-ʕarabiyya di rayḥa damanhūr?","aywa, min rašīd li-damanhūr.","fāḍil kām kursi?","fāḍil kursi wāḥid.","awwil ma yirkab āḫir rākib.","wil-ʕarabiyya t-tānya?","di bi-mīʕād.","mīʕādha s-sāʕa kām?","law rikibt hina, hanitḥarrak dilwaʔti?","fāḍil kām marra?","marratēn.","marra kamān.","mumkin nismaʕ it-tasgīl marra kamān?","law samaḥti, il-ʕarabiyya di rayḥa damanhūr?","aywa, itfaḍḍali."]);
function seatDrill432(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c,d]=seatExamples432;
 const desk=i===372?`<details class="detail"><summary>乗り場で聞く｜どちらに乗りますか</summary>
 <p>調査が早く終わりました。二台の車が出る条件を聞き、今すぐ出たいときにどちらへ向かうか考えましょう。</p>
 ${pick(phrase(372,5),'① 一台目の出発の合図は？',['最初の客の乗車','最後の客の乗車','運転手の交代'],1,'awwil ma を一息で捉えます。乗る人を示すのは āḫir rākib です。')}
 ${pick(phrase(372,9),'② 二台目を選ぶなら、時計の長針はどこ？',['12','3','6'],2,'wi-nuṣṣ は半時間を足す合図。長針は下です。')}
 <details class="detail"><summary>座席と時計の図で答え合わせ</summary>
 <svg viewBox="0 0 340 170" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="一台目は残り1席。二台目は3時半に発車する架空の例。">
 <rect width="164" height="170" rx="14" fill="#e5f4f0"/><rect x="176" width="164" height="170" rx="14" fill="#fff1d7"/>
 <g font-size="14" font-weight="600" text-anchor="middle" fill="#183b3a"><text x="82" y="25">一台目</text><text x="258" y="25">二台目</text><text x="82" y="151">残り 1 席</text><text x="258" y="151">3 時 30 分</text></g>
 <rect x="22" y="39" width="120" height="88" rx="19" stroke="#31776c" stroke-width="2" fill="#fff"/>
 <path d="M38 55h17v18H38zM73 55h17v18H73zM108 55h17v18h-17zM38 92h17v18H38zM73 92h17v18H73z" fill="#31776c"/>
 <rect x="108" y="92" width="17" height="18" rx="2" fill="#fff1d7" stroke="#b54a16" stroke-width="2.5" stroke-dasharray="4 2"/>
 <circle cx="258" cy="83" r="46" fill="white" stroke="#a14b28" stroke-width="3"/>
 <path d="M258 40v6M301 83h-6M258 126v-6M215 83h6" stroke="#a14b28" stroke-width="3"/>
 <path d="M258 116V83l23 6.16" fill="none" stroke="#183b3a" stroke-width="5" stroke-linecap="round"/></svg>
 <p>点線の席を指でふさぐと満席。二台目の時計は乗客が何人増えても同じです。座席配置と時刻は練習用です。</p></details>
 ${repeat(phrase(372,10),'一台目を指して、自分が乗ればすぐ出発するか聞いてください。')}
 ${link('lesson/54/0','逆方向の移動を復習','textbtn')}${link('talk/366','係員と話す','textbtn')}${link('travellisten/372','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音をあと何回聞く？</summary>
 <p>協力者と録音を再生する架空の場面です。ここで話すのは調査連絡用のカイロ口語です。ノビーン語の発話や実際の調査録音は含みません。</p>
 ${repeat(phrase(10,446),'まず、再生前に「分かりました。何回ですか」と尋ねます。')}
 ${repeat(a,'途中で残りの回数を聞きます。最初に「残っている」を足しましょう。')}
 ${pick(b,'① 返事を聞いて、残りの回数を選びます。',['2回','1回','0回'],0,'marra の双数形 marratēn。語尾の ē を伸ばして n で閉じます。')}
 ${pick(c,'② 一度再生しました。今の返事の意味は？',['最初から','さらに1回','さらに2回'],1,'指を一本だけ残して marra kamān。kām「いくつ」と kamān「さらに」は長い母音の位置が違います。')}
 ${repeat(d,'続けてもよいか相手に確認します。「録音をもう一度聞いてもいいですか」。返事を待ってから再生します。')}
 ${i===10?link('lesson/372/2','旅行129で残席を尋ねる','textbtn'):link('lesson/10/446','調査編で回数を復習','textbtn')}</details>`;
}
const handExamples431=[{"ar":"أوّل الكلمة واضح.","lat":"awwil il-kilma wāḍiḥ.","ja":"語頭ははっきり聞こえます。","wg":["初め","語の","明瞭だ"],"gloss":"初め / 語の / 明瞭だ"},{"ar":"آخر الكلمة مش واضح.","lat":"āḫir il-kilma miš wāḍiḥ.","ja":"語末ははっきり聞こえません。","wg":["終わり","語の","否定","明瞭だ"],"gloss":"終わり / 語の / 否定 / 明瞭だ"},{"ar":"ممكن نسمع آخر الكلمة تاني؟","lat":"mumkin nismaʕ āḫir il-kilma tāni?","ja":"語末をもう一度聞いてもいいですか。","wg":["可能か","私たちが聞く","終わり","語の","もう一度"],"gloss":"可能か / 私たちが聞く / 終わり / 語の / もう一度"}];
const handPhrases431=new Set(["law samaḥt, di ṣūrit iḍ-ḍahr?","aywa, il-waraʔa raʔm talattāšar.","fīh kitāba fi l-hāmiš?","da nafs ḫaṭṭ in-naṣṣ walla ḫaṭṭ tāni?","yimkin yikūn ḫaṭṭ tāni.","da ʔakīd?","niʔārin ēh?","lāzim niʔārin šakl il-ḥurūf.","aktib ēh ʕan il-ḫaṭṭ?","āḫir il-kilma miš wāḍiḥ.","mumkin nismaʕ āḫir il-kilma tāni?","law samaḥti, di ṣūrit iḍ-ḍahr?"]);
function handDrill431(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=handExamples431;
 const desk=i===371?`<details class="detail"><summary>図で確認｜調査メモの「観察」と「推測」を埋める</summary>
 <svg viewBox="0 0 332 172" width="100%" style="display:block;max-width:440px;margin:auto" role="img" aria-label="第13葉の裏。中央の本文と、右の余白の短い書き込みの位置を示す模式図。筆跡の異同は未判定。">
 <rect x="2" y="2" width="328" height="168" rx="12" fill="#f3f6f3"/>
 <path d="M26 13H195V149L176 158H26Z" fill="#fff2d7" stroke="#aa8753" stroke-width="1.5"/>
 <path d="M48 40H139M48 52H133M48 64H139M48 76H124M48 88H137M48 100H132M48 112H139M48 124H90" stroke="#735b44" stroke-width="4" stroke-linecap="round"/>
 <rect x="149" y="56" width="38" height="45" rx="4" fill="#cef1e7" stroke="#147262"/>
 <path d="M156 66H181M156 75H177M156 84H180M156 93H168" stroke="#735b44" stroke-width="3"/>
 <path d="M94 40V26H210M187 76H210" stroke="#147262" stroke-width="1.6" fill="none"/>
 <g font-size="14" font-weight="600" fill="#154d47"><text x="218" y="31">本文</text><text x="218" y="73">余白の</text><text x="218" y="92">書き込み</text><text x="218" y="145">13v（裏）</text></g></svg>
 <p>図は文字の位置だけを示します。音声を聞き、観察できたことと、まだ判断できないことを一行ずつメモしましょう。</p>
 ${pick(phrase(371,3),'① 「観察」の欄に書けることは？',['本文が欠けている','余白の文字が読める','書き手が二人いる'],1,'wāḍiḥ は文字が明瞭ということです。人数は分かりません。')}
 ${pick(phrase(371,5),'② 「担当者の推測」の欄に残すのは？',['同じ手かもしれない','別の葉かもしれない','別の手かもしれない'],2,'yimkin で推測と分かります。tāni が修飾するのは ḫaṭṭ です。')}
 ${repeat(phrase(371,10),'担当者に、筆跡についてどう書くか聞いてみましょう。')}
 ${repeat(phrase(371,11),'今度は担当者として、断定を避けるように伝えます。')}
 ${link('lesson/369/6','訪問128で表裏を復習','textbtn')}${link('talk/365','図書室で相談','textbtn')}${link('copticlisten/371','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜語頭と語末、どこをもう一度聞く？</summary>
 <p>協力者と録音を確認する架空の場面です。音声はすべて調査用のカイロ口語です。調査対象のノビーン語の音や語形は提示しません。</p>
 ${repeat(phrase(10,209),'録音を聞いたあと「でも語末はまだはっきりしません」と伝えてください。')}
 ${pick(a,'① 聞き取れたのはどこですか。',['語頭','語末','語全体'],0,'awwil の w を少し長く保ちます。最初を表す語です。')}
 ${pick(b,'② 記録にどう残しますか。',['語末音なし','語末が不明瞭','語頭が不明瞭'],1,'āḫir では長い ā の後に ḫ が続きます。miš wāḍiḥ は不明瞭という判断です。音の有無は保留します。')}
 ${repeat(c,'指で語の終わりを示し、そこをもう一度聞いてよいか尋ねてください。文末の tāni は「もう一度」、名詞 ḫaṭṭ の後では「別の」です。')}
 ${i===10?link('lesson/371/5','訪問129で推測の言い方を復習','textbtn'):link('lesson/10/209','調査編で語末の聞き取りを復習','textbtn')}</details>`;
}
const museumExamples430=[{"ar":"التسجيل رقم تلاتة.","lat":"it-tasgīl raʔm talāta.","ja":"録音は3番です。","wg":["録音","番号","3"],"gloss":"録音 / 番号 / 3"},{"ar":"الجزء رقم تلاتين.","lat":"il-guzʔ raʔm talatīn.","ja":"区間は30番です。","wg":["区間","番号","30"],"gloss":"区間 / 番号 / 30"},{"ar":"تلاتة رقم التسجيل ولّا رقم الجزء؟","lat":"talāta raʔm it-tasgīl walla raʔm il-guzʔ?","ja":"3は録音番号ですか、それとも区間番号ですか。","wg":["3","番号","録音の","それとも","番号","区間の"],"gloss":"3 / 番号 / 録音の / それとも / 番号 / 区間の"},{"ar":"رقم التسجيل تلاتة، ورقم الجزء تلاتين.","lat":"raʔm it-tasgīl talāta, wi-raʔm il-guzʔ talatīn.","ja":"録音番号は3で、区間番号は30です。","wg":["番号","録音の","3","そして・番号","区間の","30"],"gloss":"番号 / 録音の / 3 / そして・番号 / 区間の / 30"}];
const museumPhrases430=new Set(["law samaḥt, il-ʔiṭʕa di maʕrūḍa walla fi l-maḫzan?","raʔm talatīn.","aywa, maʕrūḍa dilwaʔti.","fi anhi ʔāʕa?","buṣṣ ʕala l-ḫarīṭa. ʔāʕa raʔm talāta.","wi-raʔm ṣandūʔ il-ʕarḍ kām?","ṣandūʔ raʔm sabʕa.","yaʕni il-ʔāʕa sabʕa?","laʔ, sabʕa raʔm iṣ-ṣandūʔ.","ʔāʕa talāta, ṣandūʔ sabʕa, ʔiṭʕa talatīn, ṣaḥḥ?","biẓ-ẓabṭ. rāgiʕ raʔm il-ʔiṭʕa ʕala l-biṭāʔa.","it-tasgīl raʔm talāta.","il-guzʔ raʔm talatīn.","talāta raʔm it-tasgīl walla raʔm il-guzʔ?","raʔm it-tasgīl talāta, wi-raʔm il-guzʔ talatīn.","law samaḥti, il-ʔiṭʕa di maʕrūḍa walla fi l-maḫzan?","buṣṣi ʕala l-ḫarīṭa. ʔāʕa raʔm talāta.","biẓ-ẓabṭ. rāgiʕi raʔm il-ʔiṭʕa ʕala l-biṭāʔa."]);
function museumDrill430(i){
 const {pick,repeat}=listeningTools426();
 const [file,part,which,both]=museumExamples430;
 const desk=i===370?`<details class="detail"><summary>案内図を見て、資料までの順路を言う</summary>
 <p>博物館の受付で二つの数字を聞き取ります。まず音だけで、メモに書く欄と数字を組み合わせてください。</p>
 ${pick(phrase(370,2),'① 目録で示した資料の番号は？',['٣（3）','٣٠（30）','٧（7）'],1,'talatīn の後ろで ī が伸び、n で閉じます。')}
 ${pick(phrase(370,5),'② 地図で探す場所は？',['第7室','第30室','第3室'],2,'ʔāʕa に続く番号は talāta。真ん中の ā が長く、最後は短い a です。')}
 <details class="detail"><summary>図を開いて、外側から順に復唱する</summary>
 <svg viewBox="0 0 330 195" width="100%" style="display:block;max-width:430px;margin:auto" role="img" aria-label="架空の第3展示室の中にケース7番。その中に資料30番。">
 <rect width="330" height="195" rx="15" fill="#f9edd4"/>
 <path d="M66 175H17V19H313V175H121" fill="none" stroke="#774829" stroke-width="6"/>
 <path d="M67 175V123A52 52 0 0 1 119 175" stroke="#855e41" stroke-width="1.8" fill="none"/>
 <rect x="100" y="55" width="193" height="103" rx="5" fill="#e1f3f1" stroke="#186b66" stroke-width="3"/>
 <g fill="#1c514e" font-weight="bold" font-size="15"><text x="32" y="43">展示室　٣</text><text x="114" y="79">ケース　٧</text></g>
 <path d="M168 90l30 4-4 12q30 30-1 39h-29q-24-17 7-39Z" fill="#bf6e42" stroke="#763d26" stroke-width="2"/>
 <path d="M160 121q21 6 43 3m-46 5q23 6 48 3" stroke="#ffdf93" stroke-width="3" fill="none"/>
 <rect x="215" y="113" width="68" height="30" fill="#fff8e9" stroke="#866143"/><text x="249" y="133" text-anchor="middle" font-size="14" fill="#663e22">資料 ٣٠</text>
 </svg><p>地図で部屋、室内でケース、ケース内で資料のラベルを指します。図の数字は架空です。</p>
 ${repeat(phrase(370,10),'展示室、ケース、資料の順で、名詞の直後に番号を添えて確認しましょう。')}</details>
 ${repeat(phrase(66,2),'もし展示が見当たらなければ、今は収蔵庫にあるかと尋ねてみましょう。')}
 ${link('lesson/75/4','資料の登録番号と展示室を復習','textbtn')}${link('talk/364','受付と話す','textbtn')}${link('travellisten/370','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音番号と区間番号を聞き直す</summary>
 <p>再生の許可を得た録音の一部を共同で聞く設定です。区間には調査用の番号を付けています。会話は連絡用のカイロ口語の作例です。調査対象のノビーン語や実際の録音は使いません。</p>
 ${pick(part,'① 最初に聞こえた番号はどの欄に書きますか。',['録音3番','区間3番','区間30番'],2,'guzʔ は部分。語末で声を止めます。続く番号は ī が長い talatīn。')}
 ${pick(file,'② もう一方の欄に何と書きますか。',['録音3番','録音30番','区間30番'],0,'tasgīl が録音です。talāta の真ん中の ā を聞いて3と書きます。')}
 <p>覚え方は「3は真ん中、30は後ろ」。ta-lā-ta では真ん中で手を伸ばし、ta-la-tīn では最後で手を伸ばして n で閉じます。</p>
 ${repeat(which,'3が録音か区間か、walla で二択にして聞き返してください。')}
 ${repeat(both,'手帳を見ず、録音と区間の両方を番号付きで復唱してください。')}
 ${repeat(phrase(10,326),'再生位置を指して、この部分をもう一度一緒に聞いてよいか尋ねてください。')}
 ${link('lesson/10/211','2番目と番号2を復習','textbtn')}
 ${i===10?link('lesson/370/5','旅行128の案内図で復習','textbtn'):link('lesson/10/326','調査編で再生を依頼','textbtn')}</details>`;
}
const sideExamples429=[{"ar":"التسجيل التاني؟","lat":"it-tasgīl it-tāni?","ja":"2番目の録音ですか。","wg":["その録音","2番目の"],"gloss":"その録音 / 2番目の"},{"ar":"التسجيل رقم اتنين؟","lat":"it-tasgīl raʔm itnēn?","ja":"録音番号2ですか。","wg":["録音","番号","2"],"gloss":"録音 / 番号 / 2"},{"ar":"التسجيل التاني رقمه تلاتاشر.","lat":"it-tasgīl it-tāni raʔmu talattāšar.","ja":"2番目の録音の番号は13です。","wg":["その録音","2番目の","その番号","13"],"gloss":"その録音 / 2番目の / その番号 / 13"},{"ar":"ممكن نسمع آخر الكلمة تاني؟","lat":"mumkin nismaʕ āḫir il-kilma tāni?","ja":"語末をもう一度聞けますか。","wg":["できる","私たちが聞く","末尾","語の","もう一度"],"gloss":"できる / 私たちが聞く / 末尾 / 語の / もう一度"}];
const sidePhrases429=new Set(["law samaḥt, mumkin niʔārin iṣ-ṣūritēn?","aywa, rāgiʕ raʔm il-waraʔa l-ʔawwil.","il-waraʔa raʔm talattāšar, ṣaḥḥ?","aywa, raʔm il-ḥifẓ talatīn.","iṣ-ṣūra raʔm talattāšar lil-wišš walla liḍ-ḍahr?","liḍ-ḍahr, miš lil-wišš.","wiṣ-ṣūra raʔm arbaʕtāšar?","yaʕni arbaʕtāšar lil-wišš, talattāšar liḍ-ḍahr?","biẓ-ẓabṭ.","it-tasgīl it-tāni?","it-tasgīl raʔm itnēn?","it-tasgīl it-tāni raʔmu talattāšar.","mumkin nismaʕ āḫir il-kilma tāni?","law samaḥti, mumkin niʔārin iṣ-ṣūritēn?","aywa, rāgiʕi raʔm il-waraʔa l-ʔawwil."]);
function sideDrill429(i){
 const {pick,repeat}=listeningTools426();
 const [order,id,pair,again]=sideExamples429;
 const desk=i===369?`<details class="detail"><summary>図書室の照合票｜第13葉の写真を選ぶ</summary>
 <p>この手帳では一枚の葉の表を r（recto）、裏を v（verso）で記します。二つの記号は書誌用の略号です。画像一覧には写真13番・14番があります。担当者の答えを聞いて、手帳の各欄に入る写真を選びましょう。</p>
 ${pick(phrase(369,7),'① 写真13番についての返答です。どの欄に入れますか。',['13r','13v','14v'],1,'liḍ-ḍahr で裏面。写真を替えても葉番号は13のままです。')}
 ${pick(phrase(369,9),'② 写真14番を指して答えています。どの欄に入れますか。',['14r','13v','13r'],2,'lil-wišš は表面。14は画像の番号です。')}
 ${repeat(phrase(369,10),'番号の小さい順に読まず、表を先に、裏を後にして復唱してください。')}
 <details class="detail"><summary>図で照合する</summary>
 <svg viewBox="0 0 328 188" width="100%" style="display:block;max-width:450px;margin:auto" role="img" aria-label="第13葉一枚を裏返す。表13rは写真14番、裏13vは写真13番。見開きではない。">
 <rect width="328" height="188" fill="#faf4e7" rx="15"/>
 <g fill="#fffcf4" stroke="#885831" stroke-width="1.6"><path d="M26 19h77l15 15v93H26Z"/><path d="M210 34l15-15h77v108h-92Z"/></g>
 <path d="M103 19v15h15m92 0h15V19" stroke="#885831" fill="#ead1a4"/>
 <g fill="none" stroke="#ac8c67" stroke-width="3"><path d="M41 74h62m-62 11h50m-50 11h62m-62 11h29M226 74h61m-61 11h61m-61 11h32"/></g>
 <path d="M133 72q31-51 62 0l-15-5m15 5-1-15" fill="none" stroke="#296354" stroke-width="3"/>
 <g text-anchor="middle" font-size="16" font-weight="bold" fill="#164e48"><text x="72" y="56">13r　表</text><text x="256" y="56">13v　裏</text><text x="164" y="94" font-size="12">裏返す</text>
 <text x="72" y="155">写真 14</text><text x="256" y="155">写真 13</text></g>
 <text x="164" y="179" text-anchor="middle" font-size="12" fill="#714321">請求記号 30　同じ一葉の両面</text></svg>
 <p>図は同じ紙の両面を別々に描いたものです。写真13番だけを見て「13r」と推測せず、面の情報も確かめます。実際の記号は所蔵先の目録に合わせます。</p></details>
 ${link('lesson/367/6','訪問127で請求記号を復習','textbtn')}${link('talk/363','担当者と照合する','textbtn')}${link('copticlisten/369','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜2番目と録音番号2を区別する</summary>
 <p>調査用カイロ口語の架空の作例です。再生に同意を得た録音を、番号2、13の順に並べています。調査対象のノビーン語や実際の録音は含みません。</p>
 ${pick(order,'① 確認しているのはどちらの録音ですか。',['番号2','番号13','両方'],1,'it-tāni は一覧の2番目。順に指を滑らせると13で止まります。')}
 ${pick(id,'② 今度はどちらですか。',['番号2','番号13','両方'],0,'raʔm の後の itnēn は番号の値。並べ替えてもこの番号を探します。')}
 ${repeat(pair,'2番目の録音が何番か、順番と番号の両方を言ってください。')}
 ${repeat(phrase(10,211),'どの録音のどこが聞き取りにくいか、「2番目」「語末」を使って伝えます。')}
 ${repeat(again,'もう一度、語末を聞きたいと申し出ましょう。')}
 <p>名詞に続く it-tāni は「2番目の」。最後の依頼では文末の tāni が「もう一度」です。語末が不鮮明なら、音がなかったと決めずに聞き直します。</p>
 ${i===10?link('lesson/369/6','写真の番号でも練習','textbtn'):link('lesson/10/211','調査編で語末の聞き取りに戻る','textbtn')}</details>`;
}
const rideExamples428=[{"ar":"ممكن تستنّى شوية؟","lat":"mumkin tistanna šuwayya?","ja":"少し待っていただけますか。","wg":["できる","待つ〈男〉","少し"],"gloss":"できる / 待つ〈男〉 / 少し"},{"ar":"ممكن ترجع بعدين؟","lat":"mumkin tirgaʕ baʕdēn?","ja":"後でまた来ていただけますか。","wg":["できる","戻る〈男〉","後で"],"gloss":"できる / 戻る〈男〉 / 後で"},{"ar":"نستنى شوية ولّا نرجع للكلمة دي بعدين؟","lat":"nistanna šuwayya walla nirgaʕ lil-kilma di baʕdēn?","ja":"少し待ちましょうか。それとも後でこの語に戻りましょうか。","wg":["私たちが待つ","少し","それとも","私たちが戻る","～へ・語","この〈女単〉","後で"],"gloss":"私たちが待つ / 少し / それとも / 私たちが戻る / ～へ・語 / この〈女単〉 / 後で"},{"ar":"استنّي شوية، لو سمحتي.","lat":"istanni šuwayya, law samaḥti.","ja":"少し待ってください。","wg":["待って〈女〉","少し","もし","許してくれたら〈女〉"],"gloss":"待って〈女〉 / 少し / もし / 許してくれたら〈女〉"},{"ar":"ارجعي بعدين، لو سمحتي.","lat":"irgaʕi baʕdēn, law samaḥti.","ja":"後で戻ってきてください。","wg":["戻って〈女〉","後で","もし","許してくれたら〈女〉"],"gloss":"戻って〈女〉 / 後で / もし / 許してくれたら〈女〉"}];
const ridePhrases428=new Set(["rāyiḥ gāy, law samaḥt.","tiḥibb is-sawwāʔ yistanna hināk?","laʔ, mumkin il-ʕarabiyya tirgaʕ tāḫudni?","aywa, baʕd sāʕa?","laʔ, baʕd saʕtēn.","min waʔt il-wuṣūl li-bani ḥasan.","tamām, min nafs il-makān?","aywa, il-ʕarabiyya hatirgaʕ baʕd saʕtēn min waʔt il-wuṣūl.","biẓ-ẓabṭ, ʔuddām il-bāb.","mumkin tirgaʕ baʕdēn?","nistanna šuwayya walla nirgaʕ lil-kilma di baʕdēn?","istanni šuwayya, law samaḥti.","irgaʕi baʕdēn, law samaḥti.","rāyiḥ gāy, law samaḥti.","tiḥibbi is-sawwāʔ yistanna hināk?"]);
function rideDrill428(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c,d,e]=rideExamples428;
 const drive=i===368?`<details class="detail"><summary>配車メモを完成する｜待機と迎え、何時にどこで？</summary>
 <p>架空の行程です。宿を8時に出て、9時に現地で車を降りました。受付の最初の提案と、客の希望を聞き分けましょう。</p>
 ${pick(phrase(368,4),'① 客の希望をメモすると？',['片道に変更','車は一度離れて戻る','運転手が待機'],1,'laʔ は待機案への返事。tirgaʕ と tāḫudni で迎えを頼みます。')}
 ${pick(phrase(368,8),'② 2時間を数え始めるのは？',['8時の出発','予約時','9時の到着'],2,'il-wuṣūl が到着。出発時刻から計算すると1時間ずれます。')}
 ${repeat(phrase(368,10),'受付に、車がいつ戻るかを「到着から」と起点も含めて復唱してください。')}
 <details class="detail"><summary>図で答え合わせ</summary>
 <svg viewBox="0 0 320 160" width="100%" style="display:block;max-width:440px;margin:auto" role="img" aria-label="8時に宿を出発。9時に現地着。車は一度離れ、2時間後の11時に同じ門に戻る。">
 <rect width="320" height="160" rx="14" fill="#fcf4e4"/>
 <g fill="#174e4e" text-anchor="middle" font-size="12" font-weight="600"><text x="38" y="24">8:00</text><text x="124" y="24">9:00</text><text x="277" y="24">11:00</text><text x="38" y="94">宿を出る</text><text x="124" y="94">門で降りる</text><text x="277" y="94">同じ門で乗る</text><text x="200" y="143">到着から2時間</text></g>
 <g fill="#d9a55e" stroke="#70472c" stroke-width="2"><path d="M20 74V36h36v38H43V61H33v13Z"/><path d="M106 74V36h36v38h-9V59a9 9 0 0 0-18 0v15Z M259 74V36h36v38h-9V59a9 9 0 0 0-18 0v15Z"/></g>
 <path stroke="#70472c" stroke-width="5" d="M28 45h6m8 0h6M28 53h6m8 0h6"/>
 <g fill="none" stroke="#146d6a" stroke-width="2.5"><path d="M64 59h33m-7-7 7 7-7 7M124 105v15h153v-15"/><path stroke-dasharray="4 4" d="M150 65Q200 5 250 65"/><path d="M239 61l11 4-1-11"/></g>
 <path fill="#bd562a" d="M180 64v-9l7-3 5-8h17l6 8 7 3v9Z"/><path fill="#fff" d="M191 52l3-6h13l4 6Z"/><g fill="#243d43"><circle cx="189" cy="64" r="5"/><circle cx="213" cy="64" r="5"/></g></svg>
 <p>迎えは11時。往復を頼んでも、運転手が2時間待つとは限りません。門を指して「同じ場所」と念を押しましょう。</p></details>
 ${link('lesson/366/6','旅行126で合流時刻を復習','textbtn')}${link('talk/362','宿で車を相談','textbtn')}${link('travellisten/368','聞き取り5問','textbtn')}</details>`:'';
 return drive+`<details class="detail"><summary>ノビーン語調査｜その場で待つ・後で来る・語に戻る</summary>
 <p>調査の準備がまだ整っていない場面です。やり取りはすべて連絡用のカイロ口語の作例です。調査対象のノビーン語は収録していません。</p>
 ${pick(a,'① 男性の協力者に頼んだことは？',['少し待つ','今すぐ話す','後で来る'],0,'tistanna はその場で待つこと。指を机に置いたまま、重なる n を保ちます。')}
 ${pick(b,'② 今度はどうしてもらいますか。',['すぐに録音する','後で戻る','その場で待つ'],1,'tirgaʕ の最後は ʕ。baʕdēn で後の時点を示します。')}
 ${repeat(d,'今度は女性の協力者に「少し待ってください」と依頼形で言ってみましょう。')}
 ${repeat(e,'同じ相手に、後で戻ってほしいと頼みましょう。語末の -i と、丁寧に添える samaḥti に注意。')}
 <p>面談中に難しい語が出てきました。今度は人の移動から、話題を戻す提案に切り替えます。指を該当語に戻しながら nirgaʕ lil-kilma と言いましょう。</p>
 ${repeat(c,'少し待つか、この語に後で戻るか、walla で二つの案をつないでください。')}
 ${repeat(phrase(10,273),'「後で」を「最後に」に絞り、この語に戻ることを提案してください。')}
 ${i===10?link('lesson/368/4','旅行127で車が戻る表現を復習','textbtn'):link('lesson/10/273','調査編で語に戻る提案を復習','textbtn')}</details>`;
}
const folioExamples427=[{"ar":"ده رقم التسجيل ولّا رقم السطر؟","lat":"da raʔm it-tasgīl walla raʔm is-saṭr?","ja":"これは録音番号ですか、それとも行番号ですか。","wg":["これ","番号","録音の","それとも","番号","行の"],"gloss":"これ / 番号 / 録音の / それとも / 番号 / 行の"},{"ar":"ده رقم السطر، مش رقم التسجيل.","lat":"da raʔm is-saṭr, miš raʔm it-tasgīl.","ja":"これは行番号です。録音番号ではありません。","wg":["これ","番号","行の","～ではない","番号","録音の"],"gloss":"これ / 番号 / 行の / ～ではない / 番号 / 録音の"},{"ar":"التسجيل تلاتاشر، والسطر تلاتين.","lat":"it-tasgīl talattāšar, wis-saṭr talatīn.","ja":"録音は13番、行は30行目です。","wg":["録音","13","そして＋行","30"],"gloss":"録音 / 13 / そして＋行 / 30"},{"ar":"يعني رقم التسجيل تلاتاشر، ورقم السطر تلاتين؟","lat":"yaʕni raʔm it-tasgīl talattāšar, wi-raʔm is-saṭr talatīn?","ja":"つまり、録音番号は13で、行番号が30ですね？","wg":["つまり","番号","録音の","13","そして＋番号","行の","30"],"gloss":"つまり / 番号 / 録音の / 13 / そして＋番号 / 行の / 30"}];
const folioPhrases427=new Set(["law samaḥt, il-mulaḫḫaṣ wiṣil?","aywa, bass fīh ġalaṭ.","aywa, iktib talatīn fi ḫānit raʔm il-ḥifẓ.","talattāšar, miš talatīn.","yaʕni raʔm il-ḥifẓ talatīn, wi-raʔm il-waraʔa talattāšar?","biẓ-ẓabṭ.","aywa, ir-raʔmēn bass.","aywa, šukran.","da raʔm it-tasgīl walla raʔm is-saṭr?","da raʔm is-saṭr, miš raʔm it-tasgīl.","it-tasgīl talattāšar, wis-saṭr talatīn.","yaʕni raʔm it-tasgīl talattāšar, wi-raʔm is-saṭr talatīn?","law samaḥti, il-mulaḫḫaṣ wiṣil?","aywa, iktibi talatīn fi ḫānit raʔm il-ḥifẓ."]);
function folioDrill427(i){
 const {pick,repeat}=listeningTools426();
 const [which,line,pair,confirm]=folioExamples427;
 const desk=i===367?`<details class="detail"><summary>電話を聞いて要旨の二欄を訂正する</summary>
 <p>送付済みの要旨では請求記号が13、葉番号が30です。担当者の返事を一つずつ聞き、新しい数字を選んでください。</p>
 ${pick(phrase(367,3),'① 請求記号の欄に入れるのは？',['13（١٣）','30（٣٠）','3（٣）'],1,'talatīn の長い ī を聞き取りましょう。')}
 ${pick(phrase(367,5),'② 葉番号の欄に入れるのは？',['30（٣٠）','3（٣）','13（١٣）'],2,'talattāšar の š が目印。後ろの数字は否定されています。')}
 ${repeat(phrase(367,6),'今選んだ二つを、請求記号から欄名と一緒に復唱しましょう。')}
 <details class="detail"><summary>答えを図で確認する</summary>
 <svg viewBox="0 0 320 126" width="100%" style="max-width:420px;display:block;margin:auto" role="img" aria-label="左は請求記号30の写本。右はその写本の第13葉。">
 <g stroke="#70472c" stroke-width="2"><rect x="26" y="9" width="89" height="91" rx="4" fill="#b46d41"/><path fill="#fff2cc" d="M32 88h80v9H32q-8-4 0-9"/><path d="M47 10v77M26 23h21M26 74h21" fill="none"/><rect x="56" y="30" width="49" height="34" fill="#fff2cc"/>
 <path d="M203 8h81v93h-81z" fill="#fff5df"/><path d="M214 38h57m-57 10h51m-51 10h57m-57 10h45m-45 10h56" opacity=".45"/></g>
 <path d="M132 52h53m-9-8 9 8-9 8" fill="none" stroke="#147064" stroke-width="3"/>
 <g text-anchor="middle" fill="#352416" font-size="23"><text x="80" y="54">٣٠</text><text x="265" y="29">١٣</text></g>
 <g font-size="13" fill="currentColor" text-anchor="middle"><text x="71" y="120">請求記号 30</text><text x="244" y="120">第13葉</text></g></svg>
 <p>一冊を指定して、その中の葉を指定します。表と裏で葉番号は同じです。必要な面は所蔵先の表記に合わせて別に確認しましょう。</p></details>
 ${link('lesson/365/10','訪問126で送付条件を復習','textbtn')}${link('talk/361','図書室に電話する','textbtn')}${link('copticlisten/367','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音番号と書き起こしの行番号</summary>
 <p>録音と書き起こしを照合する架空の作業です。音声は調査班で使うカイロ口語です。調査対象のノビーン語の発話や実際の記録は含みません。</p>
 ${repeat(phrase(10,192),'まず、どのファイルを確認したのか尋ねましょう。')}
 ${repeat(which,'次に、手帳の数字が録音番号か行番号かを尋ねます。')}
 ${pick(line,'手帳の数字は何を指していますか。',['行番号','録音番号','電話番号'],0,'is-saṭr が行です。録音番号のほうを miš で退けます。')}
 ${pick(pair,'二つの番号を照合します。どの箇所を開きますか。',['録音30・13行目','録音13・30行目','録音13・13行目'],1,'it-tasgīl の次は -tāšar、wis-saṭr の次は -tīn です。')}
 ${repeat(confirm,'耳を指して録音番号、指先で行をなぞって行番号。欄名を両方付けて確認してください。')}
 ${i===10?link('lesson/367/6','訪問127で二つの番号を復唱','textbtn'):link('lesson/10/192','調査編で対象ファイルを確認','textbtn')}</details>`;
}
const pickupExamples426=[{"ar":"الساعة تلاتة إلّا ربع.","lat":"is-sāʕa talāta illa rubʕ.","ja":"3時15分前です。","wg":["～時","3","～を引いて","15分"],"gloss":"～時 / 3 / ～を引いて / 15分"},{"ar":"الساعة تلاتة وربع.","lat":"is-sāʕa talāta wi-rubʕ.","ja":"3時15分です。","wg":["～時","3","＋15分"],"gloss":"～時 / 3 / ＋15分"},{"ar":"قدّام مدخل المكتبة، الساعة تلاتة وربع بعد الضهر، صحّ؟","lat":"ʔuddām madḫal il-maktaba, is-sāʕa talāta wi-rubʕ baʕd iḍ-ḍuhr, ṣaḥḥ?","ja":"図書館の入口の前で、午後3時15分ですね？","wg":["～の前に","入口","図書館の","～時","3","＋15分","～の後","正午","正しい"],"gloss":"～の前に / 入口 / 図書館の / ～時 / 3 / ＋15分 / ～の後 / 正午 / 正しい"},{"ar":"الساعة تمانية إلّا ربع.","lat":"is-sāʕa tamānya illa rubʕ.","ja":"8時15分前（7時45分）です。","wg":["～時","8","～を引いて","15分"],"gloss":"～時 / 8 / ～を引いて / 15分"},{"ar":"الساعة تمانية وربع.","lat":"is-sāʕa tamānya wi-rubʕ.","ja":"8時15分です。","wg":["～時","8","＋15分"],"gloss":"～時 / 8 / ＋15分"}];
const pickupPhrases426=new Set(["ḥaḍritak fēn dilwaʔti?","ana ʕand il-marsa.","ana ʕand bāb il-funduʔ. āgi l-marsa?","laʔ, istanna hināk.","yaʕni ʕand bāb il-funduʔ?","wil-mīʕād? is-sāʕa tamānya illa rubʕ?","laʔ, is-sāʕa tamānya wi-rubʕ.","aywa, hāgi ana.","yibʔa ʕand bāb il-funduʔ, is-sāʕa tamānya wi-rubʕ, ṣaḥḥ?","aywa, biẓ-ẓabṭ.","is-sāʕa talāta illa rubʕ.","ʔuddām madḫal il-maktaba, is-sāʕa talāta wi-rubʕ baʕd iḍ-ḍuhr, ṣaḥḥ?","ḥaḍritik fēn dilwaʔti?","laʔ, istanni hināk."]);
function quarterClock426(hour,minute,label){
 const angle=30*hour+minute/2;
 const color=minute===45?'#ae4323':'#00695d';
 return `<svg viewBox="-52 -52 104 104" width="104" height="104" role="img" aria-label="${label}">
 <circle r="49" fill="#fffcf4" stroke="#52666a"/>
 <path d="M0 -46 A46 46 0 0 ${minute===45?0:1} ${minute===45?-46:46} 0" fill="none" stroke="${color}" stroke-width="5"/>
 ${Array.from({length:12},(_,k)=>'<path transform="rotate('+k*30+')" d="M0 -42v4" stroke="#425562" stroke-width="2"/>').join('')}
 <g fill="#17364b" text-anchor="middle" font-size="11"><text y="-27">12</text><text x="31" y="4">3</text><text y="35">6</text><text x="-31" y="4">9</text></g>
 <path d="M0 0V-22" transform="rotate(${angle})" stroke="#17364b" stroke-width="5" stroke-linecap="round"/>
 <path d="M0 0V-39" transform="rotate(${minute*6})" stroke="${color}" stroke-width="2.4"/><circle r="3" fill="#17364b"/></svg>`;
}
function pickupDrill426(i,j){
 const {hear,show,pick,repeat}=listeningTools426();
 const [early,late,confirm,minus,plus]=pickupExamples426;
 const face=(c,h,m,label)=>`<div style="flex:1 1 230px;min-width:0;text-align:center">${quarterClock426(h,m,label)}<p><b>${label}</b></p>${show(c)}<div class="line middle">${hear(c,'聞く')}</div></div>`;
 const travel=i===366?`<details class="detail" ${j===7?'open':''}><summary>時計で比べる｜15分前と15分過ぎ</summary>
 <p>長針だけを見てみましょう。左なら12まであと四分の一周、右なら12から四分の一周進んでいます。短針はどちらも8の近くです。</p>
 <div style="display:flex;flex-wrap:wrap;gap:12px">${face(minus,7,45,'07:45　8時 − 15分')}${face(plus,8,15,'08:15　8時 ＋ 15分')}</div>
 ${pick(phrase(366,3),'旅行者はどう動きますか。',['船着き場へ行く','今いる玄関で待つ','ホテルに戻る'],1,'電話の向こうから見た「そちら」が、旅行者にとっての「ここ」です。')}
 ${pick(phrase(366,7),'手帳の7時45分から何分ずらしますか。',['15分早く','15分遅く','30分遅く'],2,'8時までの15分と8時からの15分を合わせて30分です。')}
 ${repeat(phrase(366,10),'手帳を閉じ、合流場所と新しい時刻を一緒に言ってください。')}
 ${link('talk/360','運転手と話す','textbtn')}${link('travellisten/366','聞き取り5問','textbtn')}${link('time','時間の表現へ','textbtn')}</details>`:'';
 return travel+`<details class="detail"><summary>ノビーン語調査｜図書館前での約束を15分ずらす</summary>
 <p>面談の約束は午後3時、図書館の入口前です。協力者から来た二通りの変更案を聞き分けましょう。音声は調査の連絡に使うカイロ口語で、ノビーン語の資料は含みません。架空の練習です。</p>
 ${repeat(phrase(10,402),'まず元の約束を復唱します。')}
 ${pick(late,'変更案Aは何時ですか。',['14:45','15:15','15:30'],1,'wi- で15分を足します。')}
 ${pick(early,'変更案Bは何時ですか。',['14:45','15:15','15:30'],0,'illa なら3時まであと15分です。')}
 ${repeat(confirm,'Aに決まりました。入口の前という場所を残し、新しい時刻を入れて聞き返します。')}
 ${i===10?link('lesson/366/7','旅行126の時計で復習','textbtn'):link('lesson/10/402','調査編で面談の約束を復習','textbtn')}</details>`;
}
const mailExamples425=[{"ar":"الملاحظة بسّ، مش التسجيل.","lat":"il-mulāḥẓa bass, miš it-tasgīl.","ja":"メモだけです。録音は含めません。","wg":["そのメモ","だけ","～ではない","その録音"],"gloss":"そのメモ / だけ / ～ではない / その録音"},{"ar":"حاضر، مش هبعت التسجيل.","lat":"ḥāḍir, miš habʕat it-tasgīl.","ja":"分かりました。録音は送りません。","wg":["了解","否定","私が送る予定だ","その録音"],"gloss":"了解 / 否定 / 私が送る予定だ / その録音"},{"ar":"العنوان غلط؟ طب مش هبعت دلوقتي.","lat":"il-ʕinwān ġalaṭ? ṭab miš habʕat dilwaʔti.","ja":"宛先が違いますか。では今は送りません。","wg":["その宛先","間違い","では","否定","私が送る予定だ","今"],"gloss":"その宛先 / 間違い / では / 否定 / 私が送る予定だ / 今"}];
const mailPhrases425=new Set(["il-ʕafw.","aywa, il-mulaḫḫaṣ bass.","ʕala anhi īmēl?","ʕala īmēl il-maktaba, miš il-īmēl bitāʕi.","aywa, da īmēl il-maktaba.","habʕat il-mulaḫḫaṣ min ġēr ṣuwar.","il-mulāḥẓa bass, miš it-tasgīl.","šukran ʕala waʔtik."]);
function listeningTools426(){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const pick=(c,label,choices,answer,why)=>`<div class="notebox" data-consent="${answer}" data-why="${esc(why)}"><b>${label}</b>
 <div class="line">${hear(c,'聞く')}</div><div class="line">${choices.map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>読みと意味</summary>${show(c)}</details></div>`;
 const repeat=(c,prompt)=>`<p>${prompt}</p><details class="detail"><summary>発話例と音声</summary>${show(c)}<div class="line">${hear(c,'復唱')}</div></details>`;
 return {hear,show,pick,repeat};
}
function mailDrill425(i){
 const {hear,show,pick,repeat}=listeningTools426();
 const [memo,exclude,hold]=mailExamples425;
 return (i===365?`<details class="detail"><summary>送信前に宛先と添付を選ぶ</summary>
 ${pick(phrase(365,7),'宛先を一つだけ残しましょう。',['担当者個人','図書室','学会事務局'],1,'miš より前の īmēl il-maktaba が指定先です。')}
 ${pick(phrase(365,10),'添付するのはどれですか。',['写真入りの要旨','写本の写真','文字だけの要旨'],2,'min ġēr が後ろの写真を除きます。')}
 ${link('lesson/363/4','写真の配布条件を復習','textbtn')}${link('talk/359','担当者と話す','textbtn')}${link('copticlisten/365','聞き取り5問','textbtn')}</details>`:'')+
 `<details class="detail"><summary>ノビーン語調査｜メモだけを送る、宛先が違えば保留する</summary>
 <p>調査協力者と送信前に確認する架空の会話です。ここで話すのは調査用のカイロ口語です。調査対象のノビーン語の発話は含みません。</p>
 ${repeat(phrase(10,242),'送信ボタンに触れる前に、宛先を一緒にもう一度確認したいと伝えましょう。')}
 ${pick(memo,'協力者が受け取りたいものは？',['録音だけ','メモだけ','メモと録音'],1,'bass の直前だけを残し、miš の直後を外します。宛先は別に確認します。')}
 ${repeat(exclude,'添付欄から音声を外し、「了解しました。録音は送りません」と答えてください。')}
 ${pick(hold,'宛先が違うと分かりました。今どうしますか。',['送信を保留','メモだけすぐ送る','別の人へ転送'],0,'miš ＋未来形は「送らない」。dilwaʔti は「今」です。')}
 <p>記憶の手がかりは二つの欄です。添付欄では bass で範囲を絞り、宛先欄に誤りがあれば miš habʕat でいったん止めます。</p>
 ${i===10?link('lesson/365/0','訪問126で送付先を復習','textbtn'):link('lesson/10/242','調査編で宛先確認を復習','textbtn')}</details>`;
}
const printExamples424=[{"ar":"نسختين، كلّ نسخة صفحة واحدة.","lat":"nusḫitēn, kull nusḫa ṣafḥa waḥda.","ja":"2部で、各部は1ページです。","wg":["控え・双数","それぞれの","控え","ページ","1・女単"],"gloss":"控え・双数 / それぞれの / 控え / ページ / 1・女単"},{"ar":"نسخة واحدة، صفحتين.","lat":"nusḫa waḥda, ṣafḥitēn.","ja":"1部で、2ページです。","wg":["控え","1・女単","ページ・双数"],"gloss":"控え / 1・女単 / ページ・双数"},{"ar":"يعني سطرين، مش صفحتين؟","lat":"yaʕni saṭrēn, miš ṣafḥitēn?","ja":"つまり2行で、2ページではないのですね。","wg":["つまり","行・双数","否定","ページ・双数"],"gloss":"つまり / 行・双数 / 否定 / ページ・双数"}];
const printPhrases424=new Set(["ʕišrīn nusḫa, law samaḥt.","ism il-malaff il-mulaḫḫaṣ.","ṣafḥa waḥda, min ġēr ṣuwar.","talatīn nusḫa?","laʔ, ʕišrīn, miš talatīn.","il-mulaḫḫaṣ, ʕišrīn nusḫa. aṭbaʕ dilwaʔti?","aywa, il-mulaḫḫaṣ bass, ʕišrīn nusḫa.","nusḫitēn, kull nusḫa ṣafḥa waḥda.","nusḫa waḥda, ṣafḥitēn.","yaʕni saṭrēn, miš ṣafḥitēn?","ʕišrīn nusḫa, law samaḥti."]);
function printDrill424(i){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const pick=(c,label,choices,answer,why)=>`<div class="notebox" data-consent="${answer}" data-why="${esc(why)}"><b>${label}</b>
 <div class="line">${hear(c,'聞く')}</div><div class="line">${choices.map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>読みと意味</summary>${show(c)}</details></div>`;
 const [copies,pages,check]=printExamples424;
 const labels=['2部','2ページ','2行'];
 const order=i===364?`<details class="detail"><summary>注文票を選び、声に出して確認する</summary>
 <p>店員が最後に読み上げた注文を選びます。投影用の写真は手元に残します。</p>
 ${pick(phrase(364,9),'印刷してよいのはどれ？',['投影資料 × 20部','要旨 × 20部','要旨 × 30部'],1,'ファイル名は「要旨」。20の出だしの ʕ と30の t を聞き分けます。')}
 <p>「はい、要旨だけを20部」と店員に答えましょう。</p><details class="detail"><summary>復唱例</summary>${show(phrase(364,10))}<div class="line">${hear(phrase(364,10),'復唱')}</div></details>
 ${link('lesson/363/4','訪問125で配布条件を復習','textbtn')}${link('talk/358','印刷店で話す','textbtn')}${link('travellisten/364','聞き取り5問','textbtn')}</details>`:'';
 return order+`<details class="detail"><summary>ノビーン語調査｜2部・2ページ・2行を聞き分ける</summary>
 <p>調査メモの控えを二人で確認する架空の場面です。音声は調査用のカイロ口語で、ノビーン語の発話は含みません。</p>
 <p>三つの返事で「二つ」あるのは何でしょう。語末の -ēn が聞こえたら、すぐ前の音に戻りましょう。</p>
 ${pick(pages,'A　控えをどうまとめた？',labels,1,'ṣafḥa → ṣafḥitēn。1部の中でページを一度めくります。')}
 ${pick(phrase(10,323),'B　文言は同じですか、と尋ねたら？',labels,2,'saṭr → saṭrēn。同じ文言が途中で折り返されています。')}
 ${pick(copies,'C　何を二人で一つずつ持てる？',labels,0,'nusḫa → nusḫitēn。各自が1ページ分の控えを1部ずつ持てます。')}
 <p>手のひらを二つ並べて「2部」、めくって「2ページ」、指で横線を二本引いて「2行」。Bの返事を聞き直し、「つまり2行で、2ページではないですね」と確認しましょう。</p>
 <details class="detail"><summary>発話例と次の質問</summary>${show(check)}<div class="line">${hear(check,'復唱')}</div>
 ${show(phrase(10,318))}<div class="line">${hear(phrase(10,318),'箇所を照合する')}</div></details>
 ${i===10?link('lesson/364/0','旅行125で部数を復習','textbtn'):link('lesson/10/318','調査編で控えを照合','textbtn')}</details>`;
}
const sharingExamples423=[{"ar":"حاضر، مش هبعت الملخّص لحدّ تاني.","lat":"ḥāḍir, miš habʕat il-mulaḫḫaṣ li-ḥadd tāni.","ja":"承知しました。ほかの人には要約を送りません。","wg":["承知しました","否定","未来・送る・1単","定・要約","〜に＋人","ほかの"],"gloss":"承知しました / 否定 / 未来・送る・1単 / 定・要約 / 〜に＋人 / ほかの"},{"ar":"ممكن نراجع الملخّص مع بعض؟","lat":"mumkin nirāgiʕ il-mulaḫḫaṣ maʕ baʕḍ?","ja":"一緒に要約を確認してもいいですか。","wg":["許可を求める","確認する・1複","定・要約","一緒に①","一緒に②"],"gloss":"許可を求める / 確認する・1複 / 定・要約 / 一緒に① / 一緒に②"}];
const sharingPhrases423=new Set(["aywa, ʕala š-šāša bass.","mumkin abʕat ṣūrit il-maḫṭūṭ li-kull il-mušārikīn?","ṭab abʕat il-mulaḫḫaṣ li-waḥdu?","aywa, min ġēr ṣūra.","asʔal mīn ʕan izn in-našr?","yaʕni ṣ-ṣūra ʕala š-šāša bass?","ḥāḍir, miš habʕat il-mulaḫḫaṣ li-ḥadd tāni.","mumkin nirāgiʕ il-mulaḫḫaṣ maʕ baʕḍ?","laʔ, līki inti bass."]);
function sharing423(i){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const step=(q,c,options,correct,why,alt)=>`<div class="notebox" data-consent="${correct}" data-why="${esc(why)}"><b>${q}</b>
 <div class="line">${hear(c,alt?'男性宛て':'返事')}${alt?hear(alt,'女性宛て'):''}</div>
 <div class="line">${options.map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>返事の読みと意味</summary>${show(c)}${alt?show(alt):''}</details></div>`;
 const [confirm,ask]=sharingExamples423;
 const choices=['今の条件で可','断られた','別の承認が必要'];
 const visit=i===363?`<p>同じ写真でも、用途ごとに返事が違います。三つの返事を聞いて使い道を決めましょう。</p>
 ${step('会場のスクリーンに映す',phrase(363,1),choices,0,'会場で映すことだけに限定されています。')}
 ${step('参加者全員に写真を送る',phrase(363,3),choices,1,'balāš を聞いたら、写真を外します。')}
 ${step('写真をウェブに掲載する',phrase(363,7),choices,2,'いまの許可は及びません。別の承認を得るまで掲載は控えます。')}
 ${link('lesson/361/8','訪問124で最初の返事を聞く','textbtn')}${link('talk/357','担当者と会話する','textbtn')}`:'';
 return `<details class="detail"><summary>${i===363?'写真の用途を聞き分ける・':''}ノビーン語調査で要約の送り先を確認</summary>${visit}
 <p>ここからは別の架空の調査です。質問と返事はカイロ口語です。調査対象のノビーン語の発話は含みません。</p>
 ${show(phrase(10,466))}<div class="line">${hear(phrase(10,466),'質問')}</div>
 ${step('協力者の返事です。要約は誰が使えますか。',phrase(10,467),['学会の参加者全員','調査者本人だけ','研究室全員'],1,'līk / līki は目の前の調査者を指します。最後の bass がその一人に限定します。',recipientForms(phrase(10,467))[1])}
 <p>「ほかの人には送りません」と約束してから、一緒に内容を確認してよいか尋ねましょう。</p>
 <details class="detail"><summary>発話例と協力者の返事</summary>
 ${show(confirm)}<div class="line">${hear(confirm,'約束')}</div><p>「送る」の前に miš と未来の ha- を置きます。送り先は li-ḥadd tāni です。</p>
 ${show(ask)}<div class="line">${hear(ask,'提案')}</div>${show(phrase(10,471))}<div class="line">${hear(phrase(10,471),'返事')}</div>
 <p>一緒に確認する合意を得ても、第三者に送る許可は得ていません。</p></details>
 ${i===10?link('lesson/363/4','訪問125で要旨の配布を復習','textbtn'):link('lesson/10/466','調査編で送り先を復習','textbtn')}</details>`;
}
const keyExamples422=[{"ar":"ممكن أسيب ميكروفون هنا؟","lat":"mumkin asīb mīkrōfōn hina?","ja":"ここにマイクを置いていってもいいですか。","wg":["許可を求める","置いていく・1単","マイク","ここ"],"gloss":"許可を求める / 置いていく・1単 / マイク / ここ"},{"ar":"أيوه، بس من غير تسجيل.","lat":"aywa, bass min ġēr tasgīl.","ja":"ええ、ただし録音はしないでください。","wg":["はい","ただし","〜なしで①","〜なしで②","録音"],"gloss":"はい / ただし / 〜なしで① / 〜なしで② / 録音"},{"ar":"حاضر، مش هسجّل.","lat":"ḥāḍir, miš hasaggil.","ja":"わかりました。録音はしません。","wg":["承知しました","否定","未来・録音する・1単"],"gloss":"承知しました / 否定 / 未来・録音する・1単"}];
const keyPhrases422=new Set(["aywa. asībha fēn?","fi l-ʔōḍa di.","maʕāya. wi-da waṣl iš-šanṭa.","yaʕni agīb il-waṣl, miš muftāḥ il-ʔōḍa?","mumkin astalim iš-šanṭa?","ādi l-waṣl. di šanṭiti?","aywa, di illi fīha l-mīkrōfōn.","mumkin asīb mīkrōfōn hina?","aywa, bass min ġēr tasgīl."]);
function keys422(i){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const [ask,reply,confirm]=keyExamples422;
 return `<details class="detail"><summary>ノビーン語調査｜マイクを置く許可と録音の許可</summary>
 <p>調査先での架空の会話です。機材の電源は切ってあります。やり取りはカイロ口語で、調査対象のノビーン語の発話は含みません。</p>
 <b>鞄の代わりにマイクを置いていきたいと尋ねます。</b>
 ${show(ask)}<div class="line">${hear(ask,'依頼')}</div>
 <div class="notebox" data-consent="1" data-why="最初の肯定は機材を置くことだけ。bass の先の min ġēr tasgīl が録音を除きます。">
 <b>返事を聞き、できることを選びましょう。</b><div class="line">${hear(reply,'返事')}</div>
 <div class="line">${['置いて録音する','置くだけにする','録音を公開する'].map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>返事の読みと意味</summary>${show(reply)}</details></div>
 <p>録音ボタンから手を離して、「承知しました。録音しません」と声に出しましょう。</p>
 <details class="detail"><summary>復唱例</summary>${show(confirm)}<div class="line">${hear(confirm,'復唱')}</div>
 <p>miš の次の ha- に注目。これからしないことを伝えます。既存の録音を保管する場合は、それも別に確認します。</p></details>
 ${i===10?link('lesson/362/0','旅行124で預け方を復習','textbtn'):link('lesson/10/95','調査編で元の録音の保管を確認','textbtn')}</details>`;
}
const consentExamples421=[{"ar":"أيوه، بس من غير اسمي.","lat":"aywa, bass min ġēr ismi.","ja":"はい、ただし私の名前は入れないでください。","wg":["はい","ただし","〜なしで①","〜なしで②","名前＝私の"],"gloss":"はい / ただし / 〜なしで① / 〜なしで② / 名前＝私の"},{"ar":"لأ، بلاش.","lat":"laʔ, balāš.","ja":"いいえ、やめておいてください。","wg":["いいえ","やめておこう"],"gloss":"いいえ / やめておこう"},{"ar":"حاضر، مش هنشر التسجيل.","lat":"ḥāḍir, miš hanšur it-tasgīl.","ja":"承知しました。録音は公開しません。","wg":["承知しました","否定","未来・公開する・1単","定・録音"],"gloss":"承知しました / 否定 / 未来・公開する・1単 / 定・録音"}];
const consentPhrases421=new Set(["mumkin aʔaddim il-ʔirāya di fi ʕarḍ il-muʔtamar?","aywa, bass il-ʔirāya miš akīda.","yaʕni aʔūl inn da iqtirāḥ?","mumkin aktib ismak il-ḥaʔīʔi?","il-ʔirāya bass, min ġēr ism wi-min ġēr ṣūra?","aywa, bass min ġēr ismi.","mumkin aktib ismik il-ḥaʔīʔi?","ḥāḍir, miš haktib ismik."]);
function consentAnswer421(b){
 const box=b.closest('[data-consent]'),out=box.querySelector('[role="status"]');
 const ok=b.dataset.answer===box.dataset.consent;
 out.textContent=ok?'正解。'+box.dataset.why:'もう一度、返事の最後まで聞いてみましょう。';
 box.querySelectorAll('[data-answer]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
}
function consent421(i){
 const [yes,no,promise]=consentExamples421;
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const item=(label,c,answer,why)=>`<div class="notebox" data-consent="${answer}" data-why="${esc(why)}"><b>${label}</b>
 <div class="line">${hear(c,'返事')}</div><div class="line">${['可（条件を守る）','不可','確認待ち'].map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>返事の読みと意味</summary>${show(c)}</details></div>`;
 const visit=`<details class="detail"><summary>発表前の確認｜可・不可・確認待ち</summary>
 <p>項目ごとに返事を聞き、発表用のスライドに何を残せるか選びます。</p>
 ${item('写真を投影する',phrase(361,9),2,'まず責任者に尋ねます。返事が来るまで画像は外します。')}
 ${item('読みの案を紹介する',phrase(361,1),0,'未確定の提案と明示します。')}
 ${item('提案者の実名を出す',phrase(361,5),1,'本人は名前を出さないように希望しています。')}
 <p>「読みだけ」と先に絞り、続けて除くものを二つ言ってみましょう。</p>
 <details class="detail"><summary>復唱例</summary>${show(phrase(361,10))}<div class="line">${hear(phrase(361,10),'復唱')}</div></details>
 ${link('lesson/359/0','訪問123で補読の根拠に戻る','textbtn')}${link('talk/355','役を演じる','textbtn')}${link('copticlisten/361','5問で復習','textbtn')}</details>`;
 const field=`<details class="detail"><summary>ノビーン語調査｜書き起こしと音声を別々に尋ねる</summary>
 <p>協力者に公開の希望を尋ねる架空の会話です。ここで聞くのは調査用のカイロ口語です。ノビーン語の録音は含みません。</p>
 <p>まず書き起こしだけを公開してよいか、声に出して尋ねます。次に音声についても確認します。</p>
 ${[65,66].map((j,n)=>`<details class="detail"><summary>${n?'音声についての':'本文についての'}質問例</summary>${show(phrase(10,j))}<div class="line">${hear(phrase(10,j),'質問')}</div></details>
 ${item(n?'音声を公開する':'書き起こしを公開する',n?no:yes,n?1:0,n?'balāš で辞退しています。録音は公開しません。':'名前を出さないことが条件です。本文から個人が分かる場合は改めて相談します。')}`).join('')}
 <p>返事を受け、「録音は公開しません」と約束してください。続けて、本文から話者が分かりそうか相談します。</p>
 <details class="detail"><summary>約束と再確認の例</summary>${[promise,phrase(10,71)].map((c,n)=>show(c)+'<div class="line">'+hear(c,n?'再確認':'約束')+'</div>').join('')}
 <p>min ġēr ismi は「私の名前を出さずに」。氏名を省いても内容が手がかりになる場合があります。min ġēr の二語をひと息で言い、最後の -i を聞き落とさないようにしましょう。</p></details>
 ${i===10?link('lesson/361/0','訪問124で実名と写真を確認','textbtn'):link('lesson/10/65','調査編で公開の相談を復習','textbtn')}</details>`;
 return i===10?field:visit+field;
}
const numberExamples420=[{"ar":"التسجيل رقم اتنين.","lat":"it-tasgīl raʔm itnēn.","ja":"録音番号は2です。","wg":["定・録音","番号","二"],"gloss":"定・録音 / 番号 / 二"},{"ar":"التسجيل التاني.","lat":"it-tasgīl it-tāni.","ja":"二つ目の録音です。","wg":["定・録音","定・二番目の"],"gloss":"定・録音 / 定・二番目の"},{"ar":"ممكن نسمع التسجيل مرّتين؟","lat":"mumkin nismaʕ it-tasgīl marratēn?","ja":"その録音を2回聞いてもいいですか。","wg":["可能か","聞く・1複","定・録音","回・双数"],"gloss":"可能か / 聞く・1複 / 定・録音 / 回・双数"},{"ar":"رصيف اتناشر، كرسي اتنين.","lat":"raṣīf itnāšar, kursi itnēn.","ja":"12番ホーム、2番の席です。","wg":["ホーム","十二","座席","二"],"gloss":"ホーム / 十二 / 座席 / 二"}];
const numberPhrases420=new Set(["il-ʔoṭr da rāyiḥ fēn?","min raṣīf itnēn.","ṭabb itnāšar da raʔm ēh?","da kursi raʔm itnāšar.","yaʕni raṣīf itnēn, kursi itnāšar?","il-ʔoṭr da rāyiḥ ʔaswān, ṣaḥḥ?","da kursi raʔm itnāšar?","it-tasgīl raʔm itnēn.","it-tasgīl it-tāni.","mumkin nismaʕ it-tasgīl marratēn?","raṣīf itnāšar, kursi itnēn.","aywa, itfaḍḍali."]);
function numbers420(i){
 const [id,order,count,swap]=numberExamples420;
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const train=phrase(360,6),field=phrase(10,325);
 const ticket=`<details class="detail"><summary>聞き比べ｜切符と一致するのはどちら？</summary>
 <p>練習用の切符と案内表示を見て、A と B を聞きます。乗り場と席が両方とも合う方を選び、行き先まで言ってみましょう。</p>
 <div class="notebox"><strong>ルクソール発　アスワン行き</strong><div class="line"><b>ホーム　<bdi lang="ar-EG">٢</bdi></b><b>座席　<bdi lang="ar-EG">١٢</bdi></b></div></div>
 <div class="line">${hear(swap,'A')}${hear(train,'B')}</div>
 <details class="detail"><summary>答えと復唱例</summary><h4>B が一致</h4>${show(train)}<p>A は数字が逆です。٢ は 2、١٢ は十の位に 1 がある 12 です。</p>${show(swap)}
 <h4>次は乗車口で行き先を確認</h4>${show(phrase(360,8))}<div class="line">${hear(phrase(360,8),'行き先')}</div></details>
 ${link('travellisten/360','聞き取り5問','textbtn')}${link('talk/354','係員との会話に挑戦','textbtn')}</details>`;
 const contrast=`<details class="detail"><summary>ノビーン語調査｜番号・順番・回数の「2」</summary>
 <p>録音を 12 → 2 の順で並べました。ファイル番号と再生順が偶然重なっています。並べ替えても同じファイルを指定できるのはどの言い方でしょう。</p>
 <p>音声は調査用カイロ口語です。A〜C は男女それぞれの単語音声を連結します。ノビーン語の発話は含みません。</p>
 ${[[order,'A','順番','it-tāni で再生リストの二つ目。並べ替えると別の録音になり得ます。'],[count,'B','回数','marratēn は marra「回」の双数形。一つの録音を聞くたびに指で机をたたき、二度で止めます。'],[id,'C','番号','正解は C。raʔm の後の数字はファイルに付けた札です。再生順が変わっても同じ札を探せます。']].map(([c,k,title,why])=>`<div class="line">${hear(c,k)}</div><details class="detail"><summary>${k} の意味を確認</summary><h4>${title}</h4>${show(c)}<p>${why}</p></details>`).join('')}
 <p><b>自分で依頼する</b>　今度は番号 2 → 12 の順です。先頭のファイルを番号で指定し、二度聞いてよいか尋ねてください。</p>
 <details class="detail"><summary>発話例と、もう一つの「2回」</summary>${show(id)}${show(count)}
 <div class="line">${hear(field,'調査者の報告')}</div>${show(field)}<p>ここで二度なのは、録音内で表現が出てくる回数です。依頼文の「聞く」と報告文の「言われる」を聞き分けましょう。</p></details>
 ${i===10?link('lesson/360/0','旅行123で番号を復習','textbtn'):link('lesson/10/325','調査編で出現回数を復習','textbtn')}</details>`;
 return i===10?contrast:ticket+contrast;
}
function report419(i){
 const cases=[{"ar":"ده اقتراح من المسؤول.","lat":"da iqtirāḥ min il-masʔūl.","ja":"これは担当者の提案です。","wg":["これ・男単","提案","〜から","定・担当者"],"gloss":"これ・男単 / 提案 / 〜から / 定・担当者","answer":"補読案","why":"「誰の案か」を min 以下で残します。写真で確認できた文字数は、この一言からは分かりません。"},{"ar":"آخر كلمة مش واضحة في الصورة.","lat":"āḫir kilma miš wāḍḥa fi ṣ-ṣūra.","ja":"最後の語は写真でははっきりしません。","wg":["最後の","語","否定","明瞭な・女単","〜で","定・写真"],"gloss":"最後の / 語 / 否定 / 明瞭な・女単 / 〜で / 定・写真","answer":"写真での観察","why":"ピントや陰影の影響かもしれません。原本に欠損があるかどうかは保留します。"},{"ar":"أوّل كلمة باينة في الصورة.","lat":"awwil kilma bāyna fi ṣ-ṣūra.","ja":"最初の語は写真に写っています。","wg":["最初の","語","見えている・女単","〜で","定・写真"],"gloss":"最初の / 語 / 見えている・女単 / 〜で / 定・写真","answer":"写真での観察","why":"写っていることと、全字が読めることは別です。確認できた字だけを転写します。"}];
 const hear=(c,label,join=false)=>[1,0.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"${join?' data-parts="'+esc(c.lat.slice(0,-1))+'"':''}`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const field=[208,209,54].map(n=>phrase(10,n));
 return `<details class="detail"><summary>耳で仕分ける｜写真で見たこと、担当者の案</summary>
 <p>報告用の三文です。一つずつ聞き、「観察」か「補読案」かを声に出しましょう。通常・低速ともカイロ口語の単語音声をつないでいます。</p>
 ${cases.map((c,n)=>`<div class="line">${hear(c,'報告 '+(n+1),true)}</div><details class="detail"><summary>報告 ${n+1} の答え</summary><h4>${c.answer}</h4>${show(c)}<p>${c.why}</p></details>`).join('')}
 <p><b>自分で報告する</b>　写真の最初の一語は見えます。末語は不鮮明です。手元の末語の読みは担当者の案です。この順で三文を言ってみましょう。</p>
 <details class="detail"><summary>順序と記録例</summary><p>報告 3 → 2 → 1。写真欄には「冒頭語は校訂本と一致。末語は写真では不鮮明」、補読欄には「担当者案。根拠は同じ行の字形。原本未照合」と記します。</p></details>
 ${link('talk/353','担当者との会話を練習','textbtn')}${link('copticlisten/359','聞き取りで復習','textbtn')}</details>
 <details class="detail"><summary>ノビーン語調査へ｜一語と語頭を聞き分ける</summary>
 <p>録音を聞き直した場面です。再生されるのは調査用のカイロ口語だけです。ノビーン語の音や綴りは補っていません。</p>
 <div class="line">${hear(field[0],'A')}${hear(cases[2],'B',true)}${hear(field[1],'A の続き')}</div>
 <p>語の一部を話題にしたのはどちらですか。A の続きを聞き、転写できない範囲を特定しましょう。B は写真の報告を単語音声でつないだものです。</p>
 <details class="detail"><summary>答えと語ごとの読み</summary>
 <h4>A　その語の始め</h4>${show(field[0])}${show(field[1])}
 <h4>B　最初の一語</h4>${show(cases[2])}
 <p>A では il- が聞こえます。awwil il-kilma は「その語の始め」で、wāḍiḥ は awwil を説明します。B の awwil kilma は語を丸ごと一つ数えます。bāyna の -a は kilma に対応します。</p>
 <p>指先で一語を囲み、今度はその先頭だけを指して、二つの言い方を交互に発音しましょう。wāḍiḥ の語末の ḥ は母音を足さず、wāḍḥa では ḥ のあとに a を出します。</p></details>
 <p>語末が聞き取れません。該当箇所を空けておくか、カイロ口語で相談してください。</p>
 <details class="detail"><summary>相談の一例</summary>${show(field[2])}<div class="line">${hear(field[2],'相談')}</div><p>空欄にした場合も録音の位置と理由を控え、後の聞き直しで確認します。</p></details>
 ${i===10?link('lesson/359/0','訪問123で写真の例を練習','textbtn'):link('lesson/10/208','調査編で語頭と語末を復習','textbtn')}</details>`;
}
function visitNotes416(i){
 const hear=(j,label,group=i)=>[1,0.68].map(rate=>{
  const c=phrase(group,j);
  return btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',`data-rate="${rate}" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)
 }).join('');
 return `<details class="detail"><summary>写本室の確認メモを完成させる</summary>
 <p>予約を変更し、木曜日に来室しました。写本9番の閲覧と撮影について、順に質問したところです。返事から許可の範囲を判断してください。</p>
 <div class="line">${hear(3,'閲覧の返事')}${hear(5,'撮影の返事')}</div>
 <p>続いて、見せられた資料の種類と、原本を見たいという希望への返事を聞きます。</p>
 <div class="line">${hear(7,'資料の種類')}${hear(9,'原本の返事')}</div>
 <details class="detail"><summary>判断を口に出してから照合する</summary>
 <dl><dt>閲覧</dt><dd>可。手元にあるのは写真複製。</dd><dt>撮影</dt><dd>不可。この日の返答は閲覧だけ。</dd><dt>原本</dt><dd>責任者への確認待ち。まだ実見していない。</dd></dl>
 <p>今度は自分が調査者です。「写真は見ましたが、原本は見ていません」と報告しましょう。</p>
 <details class="detail"><summary>発話例と、二つの bass を比べる</summary>
 ${[10,5].map((j,n)=>'<p><strong>'+(n?'限定　閲覧だけ':'対比　見たけれど')+'</strong></p>'+lineWords(phrase(i,j),'exwords',true)+'<div class="line">'+hear(j,'再生')+'</div>').join('')}
 </details></details>
 <details class="detail"><summary>ノビーン語調査に応用　何を「だけ」にする？</summary>
 <p>調査者がカイロ口語で録音を相談します。最後の bass は何を限定していますか。</p>
 <div class="line">${hear(284,'依頼を聞く',10)}</div>
 <details class="detail"><summary>用途を答えてから確認</summary>
 ${lineWords(phrase(10,284),'exwords',true)}
 <p>${phrase(10,284).ja}</p><p>「この研究」に使用目的を限定します。閲覧だけのときと同じく、bass のすぐ前に注目。これは同意を求める質問です。保存方法や期間も説明し、明確な同意を得るまで録音しません。公開や別の研究への利用は含みません。</p>
 ${link('lesson/10/283','録音せずメモを取る場合も練習する','textbtn')}</details></details></details>`;
}
function pickupRecall(i){
 const player=(j,label)=>{
  const c=phrase(i,j);
  return btn('play',ic('speaker',16)+label,'voice soft',`data-rate="1" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)
 };
 return `<details class="detail"><summary>電話メモを直す練習</summary>
 <p>最初のメモは「朝9時・入口」です。返事を2つ聞き、時刻と場所を声に出して訂正してください。</p>
 <div class="line">${player(5,'時刻を聞く')}${player(7,'場所を聞く')}</div>
 <details class="detail"><summary>復唱したらメモを開く</summary>
 <p>集合時刻　<del>09:00</del> → <strong>10:00</strong><br>集合場所　<del>入口</del> → <strong>出口の外</strong></p>
 ${[4,6].map(j=>lineWords(phrase(i,j),'exwords',true)+player(j,'復唱例を聞く')).join('')}
 <p>出口の外まで指定したのは相手の返答です。最後に、時刻を文字でも送ってもらいましょう。</p>${link('lesson/'+i+'/8','メッセージを頼む','textbtn')}</details></details>`;
}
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
function frictionLesson(t){
 const scene=DATA.dialogues[4].turns;
 const line=a=>({ar:a[0],lat:a[1],wg:a[2].split('|'),ja:a[3]});
 const request=line(scene[0].alternative.reply),reply=line(scene[1].alternative.ask);
 return `<h3>同じ ā で比べる</h3><p class="fine">三つとも発音練習用の音節です。下の日本語は発音のコツです。無印のハは h、上付きの ḥ と ḫ はそれぞれ別の子音を示します。</p>
 <div class="hSounds">${t.examples.slice(0,3).map(c=>`<div>${lineWords(c,'exwords',true)}<div class="line middle">${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div></div>`).join('')}</div>
 <div class="earTask"><h3>音だけで選ぶ</h3><p class="fine">最初の3問は音節、後半は調査で使う単語です。合成音で迷ったら、ゆっくり再生してみましょう。</p><div id="frictionTrial" aria-live="polite">${frictionTurn(t)}</div></div>
 <h3>協力者からの依頼</h3>${examples([request])}
 <p>imsaḥ-u は男性一人への命令形に「それを」を付けた形。min faḍlak で「お願いします」と添えます。</p>
 <h3>調査者の返事</h3>${examples([reply])}
 <p>ḥāḍir で受けてから、h-amsaḥ-u と続けます。未来の h を外しても、語根 m–s–ḥ の ḥ は残ります。ㇺ は唇を閉じるだけで、ムと読まずに s へ進みます。</p>
 <h3>別の返答なら</h3><p>研究用に残すことに同意し、コピーを希望するか確認する場合の例です。削除を希望されたら、ここには進みません。</p>
 ${examples([line(scene.at(-1).ask)])}
 <p>nusḫa の ㇲ は母音なし。そのまま舌の奥で ḫ を作ります。</p>
 <details class="detail"><summary>復習と出典</summary><div class="line">${link('sounds/1','h と ḥ','textbtn')}${link('sounds/3','ḫ と ġ','textbtn')}${link('listen/7','大学教材の数詞で ḥ と ḫ を聞く','textbtn')}</div>
 <p>会話は学習用の作例です。合成音声の聞こえ方には限界があります。大学教材では wāḥid「1」と ḫamsa「5」を比べてください。</p>
 <ul><li>${ext('https://linguistics.ucla.edu/wp-content/uploads/2021/08/Xu_MA_EgyptianArabic_final.pdf#page=12','UCLA・Xu 第2.1節 表4（子音の調音位置）')}</li>
 <li>${ext('https://eu.lisaanmasry.org/online/verb.php?cn=541&id=10635&ui=','Lisaan Masry・masaḥ の命令形と未来形')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html','未来形')}　${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/068.html','目的語の接尾代名詞')}</li></ul></details>`
}
const mediaAxes=[['listener','誰に尋ねた？',['男性','女性']],['item','何について？',['録音','写真']]];
const attributionKinds=['特定の人の証言','資料目録の記述','調査報告書の記述'];
const attributionContexts=[
 '直前に「彼」が協力者 C17 を指すと確認してから、この発言を聞きました。',
 '資料目録 CAT-04 の該当項目を開いて、この要約を聞きました。',
 '調査報告書 REP-12 の該当ページを開いて、この要約を聞きました。',
 '「彼」が誰を指すか未確認のまま、この発言だけを聞きました。',
 'どの資料目録・版か未確認のまま、この発言だけを聞きました。',
 'どの調査報告書・頁か未確認のまま、この発言だけを聞きました。'
];
const attributionSafe=[
 '人物出所：C17／文書出所：空欄／確認日：証言を聞いた日',
 '人物出所：空欄／文書出所：CAT-04・該当箇所／確認日：目録を照合した日',
 '人物出所：空欄／文書出所：REP-12・該当頁／確認日：報告書を照合した日',
 '人物出所：未特定／文書出所：空欄／確認日：人物を同定するまで空欄',
 '人物出所：空欄／文書出所：目録名・版を確認するまで未特定／確認日：照合日を後で記入',
 '人物出所：空欄／文書出所：報告書名・頁を確認するまで未特定／確認日：照合日を後で記入'
];
function attributionChoices(k){return [attributionSafe[k],'人物出所と文書出所の両方に同じ主張を書き、確認済みにする','出所の種類を省き、内容だけを調査者の確認済み事実として書く']}
const inferenceContexts=['録音の照合場面。','録音の照合場面。','ページの照合場面。','ページの照合場面。','調査票の照合場面。','調査票の照合場面。'];
const inferenceNotes=['観察：無音がある。タイムコードを記録する。','推量：録音の欠落の可能性。原録音と照合する。','観察：末行が不明瞭。対象ページと箇所を記録する。','推量：ページの欠落の可能性。別画像・現物と照合する。','観察：欄が空。欄名・対象票を記録する。','推量：記入不足の可能性。必須欄か任意欄か確認する。'];
function inferenceChoices(k){const a=[inferenceNotes[k],inferenceNotes[k^1],'観察と推量を区別せず欠落確定と記録する'];return a.map((_,i)=>a[(i-k%3+3)%3])}
function inferenceStart(){return {order:mix([0,1,2,3,4,5]),at:0,step:0,miss:new Set(),score:[0,0]}}

// Fieldwork: keep the original recording, paraphrase, explanation and translations distinct.
function translationReviewStart(t){
 return {order:mix(t.examples.map((_,k)=>k)),choices:t.cases.map(d=>mix(d.options.map((_,j)=>j))),at:0,miss:new Set(),solved:false,score:0}
}
function translationReviewLesson(t){
 attempt.translationReview??=translationReviewStart(t);
 const article=t.fieldFocus==='articleLinkReview',voicing=t.fieldFocus==='voicingReview',vowel=t.fieldFocus==='vowelLengthReview',geminate=t.fieldFocus==='geminateReview',emphatic=t.fieldFocus==='emphaticReview',throat=t.fieldFocus==='throatReview',wordEnd=t.fieldFocus==='wordEndReview',prompt=t.fieldFocus==='promptReview',choice=t.fieldFocus==='languageChoice',n=t.examples.length;
 const evidence=article?'定冠詞の音節化・同化と変異を東外大の文法教材で確かめます。連結形と単独形、語境界と音節境界を分けます。':voicing?'子音体系と辞書により有声・無声と語義を確認します。最小対と非最小対、合成音と実録音の違いを分けます。':vowel?'カイロ口語の辞書の語義と母音体系・強勢の研究を比較します。引用形と文中の発音、合成音の限界を分けます。':geminate?'Davis & Ragheb のカイロ口語の最小対と辞書の派生動詞を比較します。子音の長さ・母音長・語義・合成音の限界を分けます。':emphatic?'t・ṭ、s・ṣ の音素対立と周辺への強調の波及を区別する。合成音では近似的な手がかりのみで、母語話者の実発話とは別に確認する。':throat?'声門・咽頭・口の奥の調音の違いを、資料請求の語と依頼文で確認します。母語の音韻を推測で決めず、再発話の条件も記録します。':wordEnd?'カイロ口語の語末二子音と、文中の挿入母音を区別します。再発話の条件と、聞き取れた音・判断を保留した箇所を別々に記録します。':prompt?'自発発話・語りの依頼・質問・非言語的なきっかけ・言語例を区別し、記録上できっかけと応答を対応づけます。':choice?'話者の自己報告・実際の観察・研究者の分析は別の欄に記録します。切替と借用を同一視せず、録音・筆記・公開の意向を別々に確かめます。':'逐語訳は形態素グロスと同一ではありません。ELAN の階層例を参考に、原発話と訳の対応を別々に管理します。';
 const review=article?link('sounds/9','定冠詞の同化','textbtn')+link('sounds/7','子音の長さ','textbtn')+link('sounds/22','単独と文の中','textbtn')+link('sounds/26','同じ速さで再発話','textbtn'):voicing?link('sounds/42','強調音との対立','textbtn')+link('sounds/44','母音の長さ','textbtn')+link('sounds/26','同じ速さで再発話','textbtn'):vowel?link('sounds/6','長母音 ē・ō','textbtn')+link('sounds/8','語の強勢','textbtn')+link('sounds/26','同じ速さで再発話','textbtn')+link('sounds/43','子音の長さ','textbtn'):geminate?link('sounds/7','子音の長さ','textbtn')+link('sounds/26','同じ速さで再発話','textbtn')+link('lesson/77/0','アスワンの資料返却','textbtn'):emphatic?link('sounds/5','t・ṭ の復習','textbtn')+link('sounds/41','喉・口の奥の子音','textbtn')+link('lesson/75/0','博物館の資料番号','textbtn'):throat?link('sounds/1','h・ḥ','textbtn')+link('sounds/3','ḫ の復習','textbtn')+link('sounds/2','ʔ・ʕ','textbtn')+link('lesson/73/0','旅行編の資料請求','textbtn'):wordEnd?link('sounds/25','語の位置','textbtn')+link('sounds/26','同じ速さ','textbtn')+link('sounds/22','単独と文の中','textbtn'):prompt?link('sounds/38','言語選択と切替の復習','textbtn')+link('sounds/37','言い換え・翻訳の復習','textbtn'):choice?link('sounds/37','言い換え・翻訳の復習','textbtn')+link('lesson/8/0','言語歴の復習','textbtn'):link('sounds/36','情報源の総復習','textbtn')+link('sounds/23','再発話の条件','textbtn')+link('sounds/38','言語選択と切替','textbtn');
 return `<div class="earTask"><h3>${n}つの確認：${article?'語境界と定冠詞の同化':voicing?'有声・無声の子音と聞き返し':vowel?'母音の長さと意味':geminate?'単子音・重子音と資料の登録':emphatic?'普通音と強調音・資料照合':throat?'子音の聞き分け・聞き返し':wordEnd?'語末の子音・聞き返し':'音声だけで依頼の種類を選ぶ'}</h3><p>${article?'4語と6つの前置詞句はカイロ口語の作例。k の前の二通りの発音を認めます。文中の部分音のクリックと句全体の発音を区別しましょう。ノビーン語の音声ではありません。':voicing?'6語と4表現はカイロ口語の作例。tīn/dīn だけが最小対。ノビーン語の音声ではありません。':vowel?'6語と4表現はカイロ口語の作例。母音長と強勢、文中での発音を区別します。ノビーン語の音声ではありません。':geminate?'5語と5表現はカイロ口語の作例。kasar / kassar は最小対ですが、rigiʕ / raggaʕ は母音も異なります。ノビーン語の音声ではありません。':emphatic?'5語と5表現はカイロ口語の作例。最小対ではありません。強調音の合成は近似なので、聞き分けが難しいときは文字で確認します。ノビーン語音声ではありません。':throat?'5語はカイロ口語の単独語（最小対ではありません）、続く5表現は調査者役の架空の発話。ノビーン語の音声ではありません。':wordEnd?'最初の3語はカイロ口語の単独語、続く8表現は調査者役の架空の発話です。ノビーン語の音声ではありません。':'カイロ口語の調査者役の問いかけ・提案です。'}正解後、日本語を見て自分で声に出してから見本を開きます。</p><div id="translationReviewTask" aria-live="polite">${translationReviewTurn(t)}</div></div><details class="detail"><summary>${n}つの表現と逐語4段表示</summary>${examples(t.examples)}</details><details class="detail"><summary>文法・辞書・調査方法の根拠</summary><ul>${t.sources.map(([url,title])=>'<li>'+ext(url,esc(title))+'</li>').join('')}</ul><p>${evidence} 学習用の特殊カタカナは発音の補助です。</p></details><div class="line">${review}${link('talk/4','録音の同意','textbtn')}${link('lesson/10/0','ノビーン語の調査例','textbtn')}</div>`;
}
function translationReviewTurn(t){
 const r=attempt.translationReview??=translationReviewStart(t);
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解　${r.score} / ${r.order.length}</b><p>${t.fieldFocus==='articleLinkReview'?'単独形と連結形、語境界と聞こえた音の違い、発話条件を分けて記録しましょう。':t.fieldFocus==='voicingReview'?'聞こえた音と語義、発話条件、不確実な箇所を分けて記録しましょう。':t.fieldFocus==='vowelLengthReview'?'母音長と意味の関係を同じ発話条件で確かめ、強勢や調査対象言語の違いを記録しましょう。':t.fieldFocus==='geminateReview'?'単子音と重子音を同じ再生速度で比べ、意味と聞き取りの不確実性を記録しましょう。':t.fieldFocus==='emphaticReview'?'強調音の音素対立と実際に聞こえた音質を区別し、判断の根拠と不確実性を記録しましょう。':t.fieldFocus==='throatReview'?'音を決めつけず、聞こえた特徴と不確実性、再発話の条件を分けましょう。':t.fieldFocus==='wordEndReview'?'語末を決めつけず、聞こえた音・不確実な箇所・再発話の条件を分けて記録しましょう。':t.fieldFocus==='promptReview'?'質問・画像・例示と応答の順序、対象言語、本人の同意を別々に記録しましょう。':t.fieldFocus==='languageChoice'?'相手・場面・話題・切替の自己報告、実際の観察、記録の可否を区別しましょう。':'原発話・言い換え・説明・逐語訳・自由訳を区別して記録しましょう。'}</p></div>${btn('translationReviewReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],c=t.examples[k],d=t.cases[k],title=`<p><b>確認 ${r.at+1} / ${r.order.length}</b><br>${esc(d.context)}</p>`;
 if(r.solved)return title+`<div class="result ok"><b>${esc(d.options[0])}</b><p>${esc(d.why)}</p></div><p><b>声に出す：</b>${esc(c.ja)}</p><details class="detail"><summary>発話の見本・逐語4段・通常／低速音声</summary>${examples([c])}<div class="line">${pacePlay(c.lat,'カイロ口語の見本')}</div></details>${btn('translationReviewNext',r.at===r.order.length-1?'結果を見る':'次の確認へ')}`;
 return title+`<div class="line">${pacePlay(c.lat,(t.fieldFocus==='articleLinkReview'&&k<4||['voicingReview','vowelLengthReview'].includes(t.fieldFocus)&&k<6||t.fieldFocus==='wordEndReview'&&k<3||['throatReview','emphaticReview','geminateReview'].includes(t.fieldFocus)&&k<5)?'カイロ口語の単語':t.fieldFocus==='articleLinkReview'?'カイロ口語の前置詞句':'調査者役の発話')}</div><p>${esc(d.question)}</p><div class="choices">${r.choices[k].map(j=>btn('translationReviewPick',esc(d.options[j]),'choice',`data-i="${j}" ${r.miss.has(j)?'disabled':''}`)).join('')}</div>${r.miss.size?'<p class="error">音や依頼の内容をもう一度聞いてみましょう。</p>':''}<details class="detail"><summary>文字で確認</summary>${examples([c])}</details>`;
}
function translationReviewAction(action,i){
 const t=sounds[idx],r=attempt?.translationReview;
 if(page!=='sounds'||!['translationReview','languageChoice','promptReview','wordEndReview','throatReview','emphaticReview','geminateReview','vowelLengthReview','voicingReview','articleLinkReview'].includes(t?.fieldFocus)||!r)return;
 if(action==='translationReviewReset'&&r.at===r.order.length)delete attempt.translationReview;
 else if(action==='translationReviewPick'&&!r.solved&&r.at<r.order.length&&Number.isInteger(i)&&i>=0&&i<3&&!r.miss.has(i)){
  if(i!==0)r.miss.add(i);else{if(!r.miss.size)r.score++;r.solved=true}
 }else if(action==='translationReviewNext'&&r.solved){r.at++;r.solved=false;r.miss.clear()}
 else return;
 stop();const el=$('#translationReviewTask');el.innerHTML=translationReviewTurn(t);applyKana();
 $('button:not(:disabled)',el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}

const sourceReviewKinds=['直接見た・聞いたこと','協力者の報告','手がかりからの推量'];
function sourceReviewStart(t){return {order:mix(t.examples.map((_,k)=>k)),at:0,step:0,miss:new Set(),score:[0,0]}}
function sourceReviewOptions(t,k){
 const c=t.cases[k],a=c.wrong.slice();a.splice(Math.floor(k/3),0,c.safe);return a
}
function sourceReviewLesson(t){
 const trio=(i)=>`<h3>${['録音を確認するとき','資料画像を確認するとき','調査票を確認するとき'][i]}</h3>${examples(t.examples.slice(i*3,i*3+3))}`;
 return `<div class="earTask"><h3>三欄ノート：音声で情報源を判定</h3><p>9場面をランダムな順で練習します。研究者役の発話を聞き、情報源と記録の仕方を選択。最後に日本語だけから発話を再現してください。</p><div id="sourceReviewTask" aria-live="polite">${sourceReviewTurn(t)}</div></div>
 <details class="detail"><summary>三つの対象と9例文をまとめて確認</summary>${[0,1,2].map(trio).join('')}</details>
 <details class="detail"><summary>出典と文法</summary><p>${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=87','Zaza-Gain & Cabon：samaʕ（聞く）')}、${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97','šāf（見る）')}、${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=150','ʔāl（言う）')}、${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=96','šakl（様子）')}、${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/055.html','東京外国語大学：過去形の作り方2')}、${ext('https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/en_18.html','東京外国語大学：ʔūl と内容節の会話例')} で語彙・活用・内容節を確認。<i>ʔāl</i> / <i>ʔālit</i> は男性／女性の完了形。<i>ʔāl li inn …</i> は「私に〜と言った」。直接聴取・伝聞・推量は、ここでは情報源を明示する構文の区別です。</p><p>${ext('https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71','Linguistic Fieldwork: A Practical Guide・Data Organization')} の項目ID、資料の種別、調査対象言語、調査用の言語、関連資料へのリンク、利用条件を踏まえた架空の記録練習です。実際の協力者や資料の情報は含みません。</p></details>
 <div class="line">${link('sounds/33','直接聴取と伝聞','textbtn')}${link('sounds/34','出所の帰属','textbtn')}${link('sounds/35','観察と推量','textbtn')}${link('grammar/183','直接聴取と伝聞の文法','textbtn')}${link('grammar/184','出所の文法','textbtn')}${link('grammar/185','šakl の文法','textbtn')}</div>`
}
function sourceReviewTurn(t){
 const r=attempt.sourceReview??=sourceReviewStart(t);
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解</b><p>情報源　${r.score[0]} / 9<br>記録の選択　${r.score[1]} / 9</p></div>${btn('sourceReviewReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],c=t.examples[k],d=t.cases[k],title=`<p><b>調査ノート ${r.at+1} / ${r.order.length}</b><br>${r.step?esc(d.context):["録音の照合場面。","資料画像の照合場面。","調査票の照合場面。"][Math.floor(k/3)]}</p>`;
 if(r.step===2)return title+`<div class="result ok"><b>${esc(d.safe)}</b><p>今度は声に出してみましょう。${esc(c.ja)}</p></div><details class="detail"><summary>発話の見本・逐語4段・通常と低速音声</summary>${examples([c])}</details>${btn('sourceReviewNext',r.at===r.order.length-1?'結果を見る':'次の場面へ')}`;
 const opts=r.step?sourceReviewOptions(t,k):sourceReviewKinds;
 return title+`<div class="line">${pacePlay(c.lat,'研究者役の発話')}</div><p>${r.step?'記録に残すのは？':'発話が示す情報源は？'}</p><div class="choices">${opts.map((v,i)=>btn('sourceReviewPick',esc(v),'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>${r.miss.size?'<p class="error">発話の主語・情報源をよく聞いて、確認した対象と確認していない内容を分けましょう。</p>':''}<details class="detail"><summary>文字で確認</summary>${examples([c])}</details>`
}
function sourceReviewAction(action,i){
 const t=sounds[idx],r=attempt?.sourceReview;
 if(page!=='sounds'||t?.fieldFocus!=='sourceReview'||!r)return;
 if(r.at===r.order.length){if(action!=='sourceReviewReset')return;delete attempt.sourceReview}
 else if(action==='sourceReviewPick'&&r.step<2&&Number.isInteger(i)&&i>=0&&i<3&&!r.miss.has(i)){
  const k=r.order[r.at],correct=r.step?Math.floor(k/3):k%3;
  if(i!==correct)r.miss.add(i);else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='sourceReviewNext'&&r.step===2){r.at++;r.step=0}
 else return;
 stop();const el=$('#sourceReviewTask');el.innerHTML=sourceReviewTurn(t);
 $(r.step===2?'[data-act="sourceReviewNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}

function inferenceLesson(t){
 return `<h3>観察 → 推量 → 照合</h3>${examples(t.examples)}
 <p>録音 <i>it-tasgīl</i> は男性、ページ <i>iṣ-ṣafḥa</i> と調査票 <i>il-istimāra</i> は女性。男性対象に <i>šaklu</i>、女性対象に <i>šaklaha</i> を使い、形容詞も一致させます。<i>šakl</i> は視覚だけでなく状況からの推量にも使えます。直接観察の文であっても、話者の報告を聞いた側が自ら確認したとは限りません。</p>
 <div class="earTask"><h3>宮川先生の観察・推量ノート</h3><p>六つの架空場面の音声を聞き、観察か推量かを選んでから、記録内容を選びます。選んだら答えを声に出し、文字で確認します。</p><div id="inferenceTask" aria-live="polite">${inferenceTurn(t)}</div></div>
 <details class="detail"><summary>辞書・文法・現場ノート</summary><p>${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=96','Zaza-Gain & Cabon・Lexique（šakl）')} の形・外見、所有接尾辞付きの推量表現と、${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/023.html','東京外国語大学言語モジュール・接尾代名詞')} を照合。Chelliah &amp; de Reuse の ${ext('https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71','Linguistic Fieldwork: A Practical Guide（Data Organization）')} を参照し、観察と解釈を分けて対象ID・位置・照合予定を残す練習にしました。無音は休止、空欄は任意欄、見づらさは撮影条件によることもあり、欠落とは限りません。</p></details>
 <div class="line">${link('grammar/185','šakl の文法を組み立てる','textbtn')}${link('sounds/34','証言と文書の出所を復習','textbtn')}${link('sounds/36','三欄ノート総復習','textbtn')}</div>`
}
function inferenceTurn(t){
 const r=attempt.inference??=inferenceStart();
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解</b><p>観察・推量　${r.score[0]} / 6<br>記録の選択　${r.score[1]} / 6</p></div>${btn('inferenceReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],c=t.examples[k],title=`<p><b>調査ノート　${r.at+1} / 6</b><br>${inferenceContexts[k]}</p>`;
 if(r.step===2)return title+`<div class="result ok"><b>${inferenceNotes[k]}</b><p>確認できた事実と解釈を別欄にし、未確認の原因を断定しません。</p></div>${examples([c])}${btn('inferenceNext',r.at===5?'結果を見る':'次の場面へ')}`;
 const opts=r.step?inferenceChoices(k):['観察の報告','手がかりからの推量'];
 return title+`<div class="line">${pacePlay(c.lat,'場面の発話を聞く')}</div><p>${r.step?'安全な記録は？':'聞こえた文はどちら？'}</p><div class="choices">${opts.map((v,i)=>btn('inferencePick',v,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>${r.miss.size?'<p class="error">šaklu / šaklaha が聞こえるか、文の根拠を確認しましょう。</p>':''}<details class="detail"><summary>文字で確認</summary>${examples([c])}</details>`
}
function inferenceAction(action,i){
 const t=sounds[idx],r=attempt?.inference;
 if(page!=='sounds'||t?.fieldFocus!=='inference'||!r)return;
 if(r.at===r.order.length){if(action!=='inferenceReset')return;delete attempt.inference}
 else if(action==='inferencePick'&&r.step<2&&Number.isInteger(i)&&i>=0&&i<(r.step?3:2)){
  const correct=r.step?r.order[r.at]%3:r.order[r.at]%2;
  if(i!==correct)r.miss.add(i);else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='inferenceNext'&&r.step===2){r.at++;r.step=0}
 else return;
 stop();const el=$('#inferenceTask');el.innerHTML=inferenceTurn(t);
 $(r.step===2?'[data-act="inferenceNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}
function attributionLesson(t){
 const a=t.examples;
 return `<h3>吹き出し・紙のタブ・カレンダー</h3>
 ${examples(a)}
 <p><i>ʕala ḥasab kalāmu</i> は「彼の話に基づけば」で、人物の証言を指します。<i>ḥasab il-fihris</i> と <i>ḥasab it-taʔrīr</i> は文書を指します。どの形も、述べた内容を調査者が独立に確認したという印にはしません。</p>
 <div class="earTask"><h3>宮川先生の出所カード</h3>
 <p>六つの練習場面で、まず人物証言・資料目録・調査報告書を選びます。次に人物出所・文書出所・確認日の三欄を埋めます。欠けたIDや日付は推測しません。練習内容は実際のノビーン語調査記録には書き込みません。</p>
 <div id="attributionTask" aria-live="polite">${attributionTurn(t)}</div></div>
 <details class="detail"><summary>ʕ・ḥ・ʔ と長い ā</summary>
 ${examples([a[0],a[2]])}
 <p><i>ʕala</i> は語頭で声を保ち、<i>ḥasab</i> は ḥ で喉を狭めます。<i>kalām</i> は ā を長く。<i>taʔrīr</i> の ق はこのカイロ口語音声では ʔ です。カナでも ʕ・ḥ・ʔ と長音を別々に残します。</p></details>
 <details class="detail"><summary>辞書・文法書とフィールドノート</summary>
 <p>${ext('https://www.lisaanmasry.org/grammar/prepositions.html','Lisaan Masry・Prepositions')} で <i>ḥasab</i> の「〜によれば」という用法を確認できます。本課の作例では、<i>ḥasab il-fihris</i>「目録によれば」に続くのはコピーの点数、<i>ḥasab it-taʔrīr</i>「報告書によれば」に続くのはページの欠落です。<i>ḥasab</i> の直後に、どの資料を根拠にするかを置きます。${ext('https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=46','Zaza-Gain & Cabon・Lexique')} は <i>ḥasab</i> が <i>ʕala</i> を伴う場合と名詞を後置する場合を示します。したがって <i>ʕala ḥasab kalām …</i> は可能ですが、ʕala を必須とはしません。</p>
 <p>Chelliah &amp; de Reuse, ${ext('https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71','Linguistic Fieldwork: A Practical Guide, Data Organization')} の item metadata（固有ID・話者・記録日・相互参照）に沿い、人物と文書を別欄にし、実際に確認した日を残します。三文と六場面は教材用の作例です。</p></details>
 <div class="line">${link('grammar/184','証言と文書の出所を組み立てる','textbtn')}${link('sounds/33','直接聴取と伝聞を復習','textbtn')}${link('sounds/35','観察と推測の聞き分け','textbtn')}${link('sounds/36','三欄ノート総復習','textbtn')}</div>`
}
function attributionStart(){return {order:mix([0,1,2,3,4,5]),at:0,step:0,miss:new Set(),score:[0,0]}}
function attributionTurn(t){
 const r=attempt.attribution??=attributionStart(),a=t.examples;
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解</b><p>出所の種類　${r.score[0]} / 6<br>三欄の記録　${r.score[1]} / 6</p></div>${btn('attributionReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],ex=k%3,c=a[ex],title=`<p><b>出所カード　${r.at+1} / 6</b><br>${attributionContexts[k]}</p>`;
 if(r.step===2){
  const why=k<3?'確認できたIDと実際の照合日だけを該当欄に残します。出所を示しても、内容を独立に実見したことにはなりません。':'出所の種類は分かっても、固有ID・版・頁・確認日を推測で補いません。未特定のまま次の確認事項に残します。';
  return title+`<div class="result ok"><b>${attributionSafe[k]}</b><p>${why}</p></div>${examples([c])}${btn('attributionNext',r.at===5?'結果を見る':'次の出所へ')}`
 }
 const opts=r.step?attributionChoices(k):attributionKinds,prompt=r.step?'人物出所・文書出所・確認日の安全な記録は？':'この文が指す出所は？';
 return title+`<div class="line">${pacePlay(c.lat,'出所発言を聞く')}</div><p>${prompt}</p>
 <div class="choices">${opts.map((v,i)=>btn('attributionPick',v,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${r.step?'未確認のID・頁・日付を埋めず、人物欄と文書欄を分けます。':'kalām の人か、fihris・taʔrīr の文書かを聞き直しましょう。'}</p>`:''}
 <details class="detail"><summary>文字で確認</summary>${examples([c])}</details>`
}
function attributionAction(action,i){
 const t=sounds[idx],r=attempt?.attribution;
 if(page!=='sounds'||t?.fieldFocus!=='attribution'||!r)return;
 if(r.at===r.order.length){if(action!=='attributionReset')return;delete attempt.attribution}
 else if(action==='attributionPick'&&r.step<2&&Number.isInteger(i)&&i>=0&&i<3){
  const correct=r.step?0:r.order[r.at]%3;
  if(i!==correct)r.miss.add(i);else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='attributionNext'&&r.step===2){r.at++;r.step=0}
 else return;
 stop();const el=$('#attributionTask');el.innerHTML=attributionTurn(t);
 $(r.step===2?'[data-act="attributionNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}
const evidenceKinds=['自分で聞いた対象を述べる','命題を聞いたが、情報源は未提示','発信者を特定しない流布情報'];
const evidenceNotes=['録音ID・再生位置・確認者を記録','伝聞と明記し、話者・日時は確認まで空欄','流布情報と明記し、発信者不明のまま保留'];
function evidenceLesson(t){
 const a=t.examples;
 return `<h3>耳・吹き出し・人だかり</h3>
 ${examples(a)}
 <p><i>simiʕt it-tasgīl bi-nafsi</i> は、話し手自身が録音を聞いたという記録です。録音内の主張が真だと直接観察した、という意味にはしません。<i>simiʕt inn …</i> は聞いた命題、<i>biyʔūlu inn …</i> は発信者を特定しない流布情報です。</p>
 <div class="earTask"><h3>宮川先生の出所ノート</h3>
 <p>六つの練習場面で、まず情報へのアクセスの仕方を選びます。次に、その文だけから記入できる出所欄を選びます。練習結果は実際のノビーン語調査記録には書き込みません。</p>
 <div id="evidenceTask" aria-live="polite">${evidenceTurn(t)}</div></div>
 <details class="detail"><summary>ʕ・ʔ と語末 t を耳で分ける</summary>
 ${examples([a[0],a[2]])}
 <p><i>simiʕt</i> の ʕ は声を保ち、最後の t は母音を足さずに閉じます。<i>biyʔūlu</i> は y から ʔ で一度声門を閉じ、ū を長くします。上付きの ʕ・ʔ と小さい ㇳで違いを残します。</p></details>
 <details class="detail"><summary>辞書・文法書とフィールドノート</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 431 の <i>simiʕ</i>「聞く」と p. 723 の <i>bi-yʔūlu</i>「人々が言う」の例を照合しました。${ext('https://ci.nii.ac.jp/ncid/BA12313379','CiNiiで書誌・所蔵館を見る')}</p>
 <p>${ext('https://eu.lisaanmasry.org/online/verb.php?cn=64&id=4814&ui=','Lisaan Masry・simiʕ の活用')} と ${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=53','Lisaan Masry Grammar・inn 内容節')} でも形を確認しました。Chelliah &amp; de Reuse, ${ext('https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71','Linguistic Fieldwork: A Practical Guide, Data Organization')} に従い、録音の固有番号、話者、日付、相互参照を残します。三例と出所場面は教材用の作例です。</p></details>
 <div class="line">${link('grammar/183','直接聴取と伝聞を組み立てる','textbtn')}${link('sounds/32','条件範囲の記録を復習','textbtn')}${link('sounds/36','三欄ノート総復習','textbtn')}</div>`
}
function evidenceStart(){return {order:mix([0,1,2,0,1,2]),at:0,step:0,miss:new Set(),score:[0,0]}}
function evidenceTurn(t){
 const r=attempt.evidence??=evidenceStart(),a=t.examples;
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解</b><p>出所の種類　${r.score[0]} / 6<br>記録できる範囲　${r.score[1]} / 6</p></div>${btn('evidenceReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],opts=r.step?evidenceNotes:evidenceKinds;
 const title=`<p><b>出所メモ　${r.at+1} / 6</b></p>`;
 if(r.step===2){
  const why=k===0?'自分で聞いた対象は録音です。内容の真偽まで直接観察したとは記しません。':k===1?'inn 以下は聞いた命題です。誰から聞いたかは、この文だけでは分かりません。':'biyʔūlu は発信者を特定しない伝聞です。実在や真偽は別に確認します。';
  return title+`<div class="result ok"><b>${evidenceNotes[k]}</b><p>${why}</p></div>${examples([a[k]])}${btn('evidenceNext',r.at===5?'結果を見る':'次の出所へ')}`
 }
 const prompt=r.step?'調査ノートへ記入できるのは？':'情報へのアクセスはどれですか？';
 return title+`<div class="line">${pacePlay(a[k].lat,'出所発言を聞く')}</div><p>${prompt}</p>
 <div class="choices">${opts.map((v,i)=>btn('evidencePick',v,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${r.step?'録音ID・話者・発信者不明を推測で埋めません。':'名詞を聞いたのか、inn 以下の命題を聞いたのか確かめましょう。'}</p>`:''}
 <details class="detail"><summary>文字で確認</summary>${examples([a[k]])}</details>`
}
function evidenceAction(action,i){
 const t=sounds[idx],r=attempt?.evidence;
 if(page!=='sounds'||t?.fieldFocus!=='evidence'||!r)return;
 if(r.at===r.order.length){if(action!=='evidenceReset')return;delete attempt.evidence}
 else if(action==='evidencePick'&&r.step<2&&Number.isInteger(i)&&i>=0&&i<3){
  const correct=r.order[r.at];
  if(i!==correct)r.miss.add(i);else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='evidenceNext'&&r.step===2){r.at++;r.step=0}
 else return;
 stop();const el=$('#evidenceTask');el.innerHTML=evidenceTurn(t);
 $(r.step===2?'[data-act="evidenceNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}
const conditionKinds=['条件の幅を開いている（mahma）','一つの条件を極端な例として挙げる（ḥatta law）','条件を述べていない'];
const conditionNotes=['文中で指定された範囲に限り、一般方針として記録','挙げられた一条件だけを記録し、他の条件は未確認','すべての条件に同じ方針だと記録'];
function conditionLesson(t){
 const a=t.examples;
 return `<h3>扇を開くか、一点に旗を立てるか</h3>
 ${examples([a[2],a[4]])}
 <p><i>mahma kān ṭūl it-tasgīl</i> は、短い・長いなど録音の長さの値を開いたままにします。ただし、共有や保存など別の条件まで含みません。<i>ḥatta law ʔuṣayyara</i> は「短い」という一条件を挙げます。他の長さや事情は、この一文だけでは未確認です。</p>
 <div class="earTask"><h3>宮川先生の条件メモ</h3>
 <p>六つの発言を聞き、まず条件の示し方を選びます。次に、調査ノートへ一般方針として残せる範囲を決めます。練習結果は実際のノビーン語調査記録には書き込みません。</p>
 <div id="conditionTask" aria-live="polite">${conditionTurn(t)}</div></div>
 <details class="detail"><summary>h・ḥ と tt を耳で分ける</summary>
 ${examples([a[0],a[5]])}
 <p><i>mahma</i> の h は無印のハです。<i>ḥatta</i> の ḥ は喉の奥を狭め、tt は一度の閉鎖を長く保ちます。カタカナでは上付きの ḥ と小さい ㇳで区別します。</p></details>
 <details class="detail"><summary>辞書・文法研究と調査上の注意</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 839 は <i>mahma</i> を “no matter how much” とし、値を変えても結論が続く実例を挙げます。p. 189 の <i>ḥatta</i> と p. 803 の <i>law</i> の譲歩条件用法も照合しました。${ext('https://ci.nii.ac.jp/ncid/BA12313379','CiNiiで書誌・所蔵館を見る')}</p>
 <p>${ext('https://scholarsarchive.byu.edu/etd/4440/','Bentley, Conditional Sentences in Egyptian Colloquial and Modern Standard Arabic（BYU, 2015）')} はエジプト口語コーパスで <i>law</i> 条件節を検討しています。${ext('https://resources.lingualism.com/egyptian-arabic/16-of-the-most-common-conjunctions-in-egyptian-arabic/','Lingualism の ḥatta law')} でもカイロ口語の形を確認しました。六例と調査メモは教材用の作例です。発言を一般化するときも、文中で変数として示された範囲だけに限定します。</p></details>
 <div class="line">${link('grammar/182','mahma の範囲を組み立てる','textbtn')}${link('grammar/168','ḥatta law の一条件を組み立てる','textbtn')}${link('sounds/31','否定の作用域を復習','textbtn')}</div>`
}
function conditionStart(){return {order:mix([0,1,2,3,4,5]),at:0,step:0,miss:new Set(),score:[0,0]}}
function conditionTurn(t){
 const r=attempt.condition??=conditionStart(),a=t.examples;
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解</b><p>条件の示し方　${r.score[0]} / 6<br>記録の範囲　${r.score[1]} / 6</p></div>${btn('conditionReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],broad=k<3,correct=broad?0:1,opts=r.step?conditionNotes:conditionKinds;
 const title=`<p><b>条件メモ　${r.at+1} / 6</b></p>`;
 if(r.step===2){
  const why=broad?'mahma が開くのは、文中に示された出来事・理由・長さの範囲です。別の条件には広げません。':'ḥatta law は挙げられた一条件でも結論が保たれると述べます。ほかの条件は未確認です。';
  return title+`<div class="result ok"><b>${conditionNotes[correct]}</b><p>${why}</p></div>${examples([a[k]])}${btn('conditionNext',r.at===5?'結果を見る':'次の条件へ')}`
 }
 const prompt=r.step?'調査ノートへ残せる範囲は？':'条件はどう示されていますか？';
 return title+`<div class="line">${pacePlay(a[k].lat,'条件発言を聞く')}</div><p>${prompt}</p>
 <div class="choices">${opts.map((v,i)=>btn('conditionPick',v,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${r.step?'文にある条件の範囲だけを記録します。':'mahma と ḥatta law のどちらを聞いたか確かめましょう。'}</p>`:''}
 <details class="detail"><summary>文字で確認</summary>${examples([a[k]])}</details>`
}
function conditionAction(action,i){
 const t=sounds[idx],r=attempt?.condition;
 if(page!=='sounds'||t?.fieldFocus!=='condition'||!r)return;
 if(r.at===r.order.length){if(action!=='conditionReset')return;delete attempt.condition}
 else if(action==='conditionPick'&&r.step<2&&Number.isInteger(i)&&i>=0&&i<3){
  const correct=r.order[r.at]<3?0:1;
  if(i!==correct)r.miss.add(i);else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='conditionNext'&&r.step===2){r.at++;r.step=0}
 else return;
 stop();const el=$('#conditionTask');el.innerHTML=conditionTurn(t);
 $(r.step===2?'[data-act="conditionNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}
const scopeMeaning=['少なくとも一人は当てはまらない。該当人数は未確定','当てはまる人はゼロ','全員が当てはまる'];
const scopeRecord=['発言者・時刻と集計発言だけ記録し、個人欄は空白','個人名に「はい」を推定記入','個人名に「いいえ」を推定記入'];
function scopeLesson(t){
 const a=t.examples;
 return `<h3>輪に斜線か、丸がゼロか</h3>
 ${examples(a.slice(0,3))}
 <p>miš kull は「全員」という一般化を退けます。該当者が一人以上いるとは、この形だけでは言っていません。wala wāḥid は極小量の一人さえ否定します。複数の集合を受ける wāfiʔu・ʔālu と、wāḥid を受ける単数の wāfiʔ も聞き分けましょう。</p>
 <div class="earTask"><h3>宮川先生の集計ノート</h3>
 <p>六つの練習場面で、まず集計発言が保証する範囲を選びます。次に、その発言だけから個人別の欄を埋めてよいかを判断します。練習結果は実際の調査記録には書き込みません。</p>
 <div id="scopeTask" aria-live="polite">${scopeTurn(t)}</div></div>
 <details class="detail"><summary>wala と walla を耳で分ける</summary>
 ${examples([a[1],a[3]])}
 <p>否定の wala は l を一つ、選択の walla「それとも」は l を長くします。アラビア文字では後者を ولّا として重子音を示しました。長い l を二つの候補を結ぶ橋として覚えます。</p></details>
 <details class="detail"><summary>辞書・大学教材と調査上の注意</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 927 は <i>walla tneen</i>「それとも二つ」と <i>wala wāḥid</i>「一つもない」を同じ項目で対照し、p. 954 は wala の「極端な最小例すら否定する」用法を説明します。${ext('https://ci.nii.ac.jp/ncid/BA12313379','CiNiiで書誌・所蔵館を見る')}</p>
 <p>${ext('https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/815/2/From%20MSA%20to%20CA_%20A%20Beginners%20Guide%20for%20Transitioning%20into%20Colloqu.pdf#page=67','Lina Gomaa, From MSA to CA, p. 67')} のエジプト口語の miš の説明とも照合しました。例文と集計場面は本教材用の作例です。集計発言の出所を残し、個人別回答は本人ごとの記録で確認します。</p></details>
 <div class="line">${link('grammar/181','否定の作用域を組み立てる','textbtn')}${link('sounds/30','訳と本文の未確認欄','textbtn')}</div>`
}
function scopeStart(){return {order:mix([0,1,2,0,1,2]),at:0,step:0,miss:new Set(),score:[0,0]}}
function scopeTurn(t){
 const r=attempt.scope??=scopeStart(),a=t.examples;
 if(r.at===r.order.length)return `<div class="result ok"><b>初回正解</b><p>意味の範囲　${r.score[0]} / 6<br>記録の範囲　${r.score[1]} / 6</p></div>${btn('scopeReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.at],semantic=k===1?1:0,correct=r.step?0:semantic,opts=r.step?scopeRecord:scopeMeaning;
 const title=`<p><b>集計メモ　${r.at+1} / 6</b></p>`;
 if(r.step===2){
  const why=k===1?'wala wāḥid は「一人さえ〜ない」。集計上の該当者数はゼロです。':'miš kull は全員への一般化を退けますが、該当人数は決めません。';
  return title+`<div class="result ok"><b>${scopeMeaning[semantic]}</b><p>${why} 発言者と時刻を添えて集計発言として残し、個人別の欄は本人ごとの回答を確認するまで空白にします。</p></div>${examples([a[k]])}${btn('scopeNext',r.at===5?'結果を見る':'次の集計へ')}`
 }
 const prompt=r.step?'この集計発言だけを聞いた段階で、個人別の欄は？':'この発言が保証するのは？';
 return title+`<div class="line">${pacePlay(a[k].lat,'集計発言を聞く')}</div><p>${prompt}</p>
 <div class="choices">${opts.map((v,i)=>btn('scopePick',v,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${r.step?'集計発言の出所と、個々の回答の出所を分けます。':'miš kull と wala wāḥid のどちらを聞いたか確かめましょう。'}</p>`:''}
 <details class="detail"><summary>文字で確認</summary>${examples([a[k]])}</details>`
}
function scopeAction(action,i){
 const t=sounds[idx],r=attempt?.scope;
 if(page!=='sounds'||t?.fieldFocus!=='scope'||!r)return;
 if(r.at===r.order.length){if(action!=='scopeReset')return;delete attempt.scope}
 else if(action==='scopePick'&&r.step<2&&Number.isInteger(i)&&i>=0&&i<3){
  const correct=r.step?0:r.order[r.at]===1?1:0;
  if(i!==correct)r.miss.add(i);else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='scopeNext'&&r.step===2){r.at++;r.step=0}
 else return;
 stop();const el=$('#scopeTask');el.innerHTML=scopeTurn(t);
 $(r.step===2?'[data-act="scopeNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}
const revisionNotes=['修正済み','変更なし','未確認'];
const revisionKeys=[[0,1],[1,0],[0,2],[2,0],[1,2],[2,1],[0,0],[1,1]];
function revisionLesson(t){
 const a=t.examples;
 return `<h3>どちらも「本文はそのまま」。訳は？</h3>
 ${examples([a[0],a[5]])}
 <p>上の文では「訳を直した」と明言しています。下の文で分かるのは本文のことだけです。訳まで「修正済み」と記入すると、元の発言に情報を足してしまいます。</p>
 <div class="earTask"><h3>宮川先生の修正記録</h3>
 <p>各場面で返答を聞き、訳と本文の順に記入してください。片方が未確認ならその欄だけを聞き返し、両方分かったらお礼で終えます。練習の選択は実際の調査資料には書き込まれません。</p>
 <div id="revisionTask" aria-live="polite">${revisionTurn(t)}</div></div>
 <details class="detail"><summary>語末を聞く　ㇽㇳ と ㇽティㇱ</summary>
 ${examples(a.slice(13,15))}
 <p>最初の ʕ では声を保ちます。dd は舌先の閉鎖を少し長く保ち、一度だけ離します。小さい「ド」にウやオを足しません。上付きの L は舌の脇に息を通す音です。</p>
 <p>ʕaddil-t に否定の -š を直接足すと、l・t・š が並びます。そこで t と š の間に i を入れ、ma ʕaddil-t-i-š と言います。最後の š は子音だけです。</p></details>
 <details class="detail"><summary>聞き返す相手を変える</summary>
 <p>誰が作業したか分かっている場面です。男性一人には ʕaddilt、女性一人には ʕaddilti。返答の「私が直した」も ʕaddilt なので、話し手と聞き手の交替に注目します。</p>
 <p class="waitSpeaker">男性一人へ</p>${examples(a.slice(8,10))}<p class="waitSpeaker">女性一人へ</p>${examples(a.slice(10,12))}
 <p>一方を直したと分かっていて、どちらかだけ聞き逃したときは短く尋ねられます。walla の後では in-naṣṣ の i が落ち、n が長く続きます。両方やどちらでもない可能性があるときは、二択を前提にせず、別々に確かめましょう。</p>${examples([a[15]])}</details>
 <details class="detail"><summary>辞書と文法書で確認した点</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）pp. 125, 567, 866 の targama、ʕaddil、naṣṣ、p. 918 の miš による対照例、p. 956 の walla を参照しました。</p>
 <p>${ext('https://media.lingualism.com/wp-content/uploads/SAMPLE-Egyptian-Colloquial-Arabic-Verbs-Lingualism.pdf','Egyptian Colloquial Arabic Verbs')} の完了形の否定例 ma-katábtiš と同じ仕組みで練習します。会話は調査場面に合わせた作例です。</p></details>
 <div class="line">${link('grammar/7','否定の基本','textbtn')}${link('grammar/180','事実の一部だけを訂正する','textbtn')}${link('sounds/29','写真と筆跡の対照','textbtn')}</div>`
}
function revisionStart(){
 const pairs=mix([0,1,2,3,4,5,6,7]),who=Math.random()<.5?0:1;
 return {pairs,who,at:0,step:0,miss:new Set(),score:[0,0,0],orders:pairs.map(()=>mix([0,1,2]))}
}
function revisionRound(r){
 if(r.at===8)return null;
 const k=r.pairs[r.at],notes=revisionKeys[k],other=notes.indexOf(2),female=(Math.floor(k/2)+r.who)%2;
 const clips=r.orders[r.at].map(n=>n===2?12:8+2*female+n);
 const key=r.step<2?notes[r.step]:r.orders[r.at].indexOf(other<0?2:other);
 return {k,notes,other,female,clips,key}
}
function revisionTurn(t){
 const r=attempt.revision??=revisionStart(),q=revisionRound(r),a=t.examples;
 if(!q)return `<div class="result ok"><b>初回正解</b><p>訳　${r.score[0]} / 8<br>本文　${r.score[1]} / 8<br>次の一言　${r.score[2]} / 8</p></div>${btn('revisionReset','順を替えて再挑戦','outline')}`;
 const {k,notes,other,female,clips,key}=q;
 const title=`<p><b>場面　${r.at+1} / 8</b>　協力者は${female?'女性':'男性'}一人</p>`;
 const memo=`<div class="line">${['訳','本文'].map((name,i)=>`<b>${name}　${r.step>i?revisionNotes[notes[i]]:'＿＿'}</b>`).join('')}</div>`;
 const pick=(i,label)=>btn('revisionPick',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 if(r.step===3){
  const why=other>=0?`${other?'本文':'訳'}についてはまだ発言がありません。${female?'女性一人への -ti':'男性一人への -t'} で尋ね、答えを聞くまで未確認のままにします。`:k<2?'miš の後の候補だけが退けられました。両欄が埋まったので、ここでお礼を言います。':k===6?'il-itnēn は「両方」。訳も本文も修正済みです。':'否定文の ḥāga はここでは「何も」。両方とも変更なしです。';
  return title+`<div class="result ok">${memo}<p>${why}</p></div><p class="waitSpeaker">協力者</p>${examples([a[k]])}<p class="waitSpeaker">宮川先生</p>${examples([a[clips[key]]])}${btn('revisionNext',r.at===7?'結果を見る':'次の場面へ')}`
 }
 if(r.step===2)return title+memo+`<p>次の一言を音声で選んでください。</p>
 <div class="rowClips">${clips.map((id,i)=>`<div>${pacePlay(a[id].lat,'候補 '+(i+1))}${pick(i,(i+1)+' を選ぶ')}</div>`).join('')}</div>
 ${r.miss.size?'<p class="error">未確認の欄がなければお礼、あればその欄だけを尋ねます。</p>':''}
 <details class="detail"><summary>候補を文字で確認</summary>${examples(clips.map(i=>a[i]))}</details>`;
 const hint=k<2?'miš の後ろにあるのは、手を加えなかったほうです。':k<6?'言及されなかった欄は未確認です。動詞が ma と š に挟まれているかも聞いてください。':'il-itnēn「両方」と、否定文の ḥāga「何も」に注目しましょう。';
 return title+memo+`<p>${r.step?'本文':'訳'}の欄には何と記入しますか？</p>
 <div class="line">${pacePlay(a[k].lat,'返答を聞く')}</div>
 <div class="choices">${revisionNotes.map((v,i)=>pick(i,v)).join('')}</div>
 ${r.miss.size?`<p class="error">${hint}</p>`:''}<details class="detail"><summary>文字で確認</summary>${examples([a[k]])}</details>`
}
function revisionAction(action,i){
 const t=sounds[idx],r=attempt?.revision;
 if(page!=='sounds'||t?.fieldFocus!=='revision'||!r)return;
 const q=revisionRound(r);
 if(action==='revisionReset'&&!q)delete attempt.revision;
 else if(q&&r.step<3&&action==='revisionPick'&&Number.isInteger(i)&&i>=0&&i<3){
  if(i!==q.key)r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(q&&r.step===3&&action==='revisionNext'){r.at++;r.step=0}
 else return;
 stop();const el=$('#revisionTask');el.innerHTML=revisionTurn(t);
 $(r.step===3?'[data-act="revisionNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}


const contrastNames=['録音','写真','筆跡','本文'];
function contrastLesson(t){
 return `<p>再生するのは調査用のカイロ口語の合成音声です。ノビーン語の発話は含みません。ここでは書き起こしたテキストを naṣṣ「本文」と呼びます。</p>
 <div class="earTask"><h3>資料を指して短く答える</h3>
 <div id="contrastPair" aria-live="polite">${contrastPair(t)}</div></div>
 <div class="earTask"><h3>二つの評価を聞き分ける</h3>
 <p>八つの独立した場面です。まず amma の直後に来る資料を選び、次に、協力者が不明瞭だと言った資料を選びます。</p>
 <div id="contrastTask" aria-live="polite">${contrastTurn(t)}</div></div>
 <details class="detail"><summary>写真と筆跡を入れ替えて復唱する</summary>
 <p>次の二文では、どちらも写真は鮮明で、筆跡は読み取りにくいままです。話す順序を変えると否定の miš はどこに移りますか？</p>
 ${examples([t.examples[10],t.examples[13]])}
 <p>最初の文では amma で筆跡に移り、fa-miš と続けます。二つ目では最初から筆跡の話なので、miš に fa- は付きません。写真の評価は fa-wāḍiḥa の一語です。</p></details>
 <details class="detail"><summary>辞書で確かめた形と教材の読み方</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 37 の amma の第2義と fa- を伴う用例、pp. 256, 400, 514, 866, 944 の ḫaṭṭ・tasgīl・ṣūra・naṣṣ・wāḍiḥ を参照。調査場面の文は練習用の作例です。</p>
 <p>${ext('https://www.lisaanmasry.org/online/dictionary.php?coll=1&amp;language=EN&amp;rowid=6745&amp;ui=','Lisaan Masry の男女両形')}に合わせ、ここでは女性形でも ā を伸ばし、ḍ と ḥ の間の i を発音します。合成音声の強調音は近似です。</p></details>
 <div class="line">${link('grammar/11','形容詞の一致','textbtn')}${link('grammar/179','二つの話題を対照させる','textbtn')}${link('sounds/30','訳と本文を聞き返す','textbtn')}${link('sounds/28','録音と聞こえ方','textbtn')}</div>`
}
function contrastPair(t){
 const i=attempt.material??=1,a=t.examples;
 return `<div class="line">${contrastNames.map((v,k)=>btn('contrastMaterial',v,k===i?'primary':'outline',`data-i="${k}" aria-pressed="${i===k}"`)).join('')}</div>
 <p class="waitSpeaker">資料に付ける見出し</p>${examples([a[16+i]])}
 <p class="waitSpeaker">その資料について答える</p>${examples([a[2*i],a[2*i+1]])}
 <p>名詞だけに定冠詞を付けると「その${contrastNames[i]}は〜だ」という文になります。否定するときは形容詞の直前に miš を入れます。</p>
 <p>${['tasgīl の g はガ行。語末の ㇽ は舌先を付けて息を横から逃がす L です。','ṣūra は女性名詞。wāḍiḥa の最後は ḥ から a へ。ḍ は舌の奥も引く d です。','ḫaṭṭ の ḫ は舌の奥で摩擦を作り、最後の ṭṭ は閉鎖を保ちます。wāḍiḥ の ḥ はもっと喉の奥で息を通し、ㇵ で止めます。','naṣṣ は最後の ṣ の摩擦を長く保ちます。本文が読み取れても、転写が正確かどうかは、別途録音と照合します。'][i]}</p>`
}
function contrastTurn(t){
 const r=attempt.contrast??={order:mix([0,1,2,3,4,5,6,7]),pos:0,step:0,miss:new Set(),score:[0,0]};
 if(r.pos===8)return `<div class="result ok"><b>初回正解</b><p>話題の切り替え　${r.score[0]} / 8<br>否定のかかる対象　${r.score[1]} / 8</p></div>${btn('contrastReset','順を替えて再挑戦','outline')}`;
 const k=r.order[r.pos],card=t.examples[8+k],i=Math.floor(k/2),j=3-i;
 const title=`<p><b>場面　${r.pos+1} / 8</b>　`;
 if(r.step===2)return title+'調査メモ</p>'+`<div class="result ok"><b>${card.ja}</b><p>${k%2?'miš は amma より前。初めの話題「'+contrastNames[i]+'」が不明瞭で、後半は肯定です。':'後半の fa-miš が手がかり。「'+contrastNames[j]+'」の明瞭さを否定しています。'}</p></div>
 ${examples([card])}<details class="detail"><summary>同じ内容を短い二文で聞く</summary>${examples([t.examples[k],t.examples[2*j+1-k%2]])}</details>${btn('contrastNext',r.pos===7?'結果を見る':'次の場面へ')}`;
 const hint=r.step?'miš は amma の前にありましたか、後にありましたか？':'amma のすぐ後の名詞だけを拾ってみましょう。';
 return title+(r.step?'不明瞭なのはどちらですか？':'amma の後、何の話に移りましたか？')+`</p>
 <div class="line">${pacePlay(card.lat,'協力者の説明を聞く')}</div>
 <div class="choices">${contrastNames.map((v,h)=>r.step&&h!==i&&h!==j?'':btn('contrastPick',v,'choice',`data-i="${h}" ${r.miss.has(h)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${hint}</p>`:''}
 <details class="detail"><summary>文字で確認</summary>${examples([card])}</details>`
}
function contrastAction(action,h){
 const t=sounds[idx],r=attempt?.contrast;
 if(page!=='sounds'||t?.fieldFocus!=='contrast'||!r)return;
 if(action==='contrastMaterial'&&Number.isInteger(h)&&contrastNames[h]){
  stop();attempt.material=h;const box=$('#contrastPair');box.innerHTML=contrastPair(t);$('[aria-pressed="true"]',box)?.focus({preventScroll:true});return
 }
 if(r.pos===8){if(action!=='contrastReset')return;delete attempt.contrast}
 else{
  const k=r.order[r.pos],i=Math.floor(k/2),j=3-i;
  if(action==='contrastPick'&&r.step<2&&Number.isInteger(h)&&contrastNames[h]&&(!r.step||[i,j].includes(h))){
   if(h!==(r.step&&k%2?i:j))r.miss.add(h);
   else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
  }else if(action==='contrastNext'&&r.step===2){r.pos++;r.step=0}
  else return
 }
 stop();const el=$('#contrastTask');el.innerHTML=contrastTurn(t);
 $(r.step===2?'[data-act="contrastNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}


const clarityTopics=['録音の状態','違いの知覚','意味','訳'];
const clarityNotes=[
 ['音が弱く聞こえる','音がはっきりしない'],
 ['違いは聞き取れなかった','判断はまだ保留している'],
 ['自分には意味がわかる','意味について質問がある'],
 ['訳について提案がある','訳について質問がある'],
 ['この一組を一度だけ再生する','再生せず、お礼を言って終える']
];
const clarityWhy=[
 'ḍaʕīf は「弱い」。音量の数値や機材の故障まではわかりません。',
 'miš wāḍiḥ は「はっきりしない」。音量を上げれば解決するかは未確認です。',
 'sāmiʕ は男性話者の形。今回の聞き取りを記録し、音韻対立の判断は残しておきます。',
 'samʕa は女性話者の形。「わからない」なら miš ʕarfa。ここでは farʔ「違い」が聞こえなかったと答えています。',
 'bin-nisbā li で自分の立場を示しています。ほかの人の理解度はわかりません。',
 'lil-maʕna で話題を意味に絞り、suʔāl「質問」と続けました。',
 'lit-targama で話題を訳に絞り、iqtirāḥ「提案」と続けました。',
 'suʔāl だけでは何についての質問かわかりません。冒頭の lit-targama が決め手です。',
 '提案に対する了解です。今回尋ねた一組だけを、もう一度聞きます。',
 '「今はやめておく」という返事です。ここで終了し、再開するときは改めて意向を確認します。'
];
function clarityLesson(t){
 const a=t.examples;
 return `<h3>音を説明する二つの言い方</h3>${examples(a.slice(0,2))}
 <p>ṣ と ḍ は、s と d を作るときより舌の奥を後ろに引きます。ḍaʕīf の途中の ʕ は声を保ち、farʔ の最後の ʔ は声門で切ります。ㇳ と ㇷ は子音だけです。</p>
 <p>カイロ口語の合成音声では強調音を近似しています。舌の位置は調音の説明と照らし合わせてください。</p>
 <details class="detail"><summary>録音・意味・訳を指して尋ねる</summary>
 <p>同じ資料を見ながら、欄を一つ指して「こちらのほうは？」と尋ねる練習です。bin-nisba の n、lit-tasgīl と lit-targama の t は定冠詞の l が次の子音に同化して重なります。lil-maʕna は m の前に l が残ります。</p>${examples(a.slice(13))}
 <p>一度話題が決まれば「音がはっきりしません」だけでも通じます。続けて「違いが聞こえません」と比べましょう。</p>${examples([a[12],a[2],a[3]])}</details>
 <div class="earTask"><h3>聞いて書く調査ノート</h3>
 <p>八つの返答を一つずつ聞き、記入する欄とメモを選びます。最後の二場面では、返事に合わせて次の行動を決めます。ノビーン語の録音は再生されません。</p>
 <div id="clarityTask" aria-live="polite">${clarityTurn(t)}</div></div>
 <details class="detail"><summary>語形と発音の出典</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）pp. 437, 601, 859 の bin-nisba li- と一人称の bin-nisbā li、pp. 522, 944 の ḍaʕīf と wāḍiḥ を参照。翻字は教材の表記に統一しました。会話は調査場面を想定した作例です。</p>
 <p>${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/031.html','エジプトのアラビア語・定冠詞の同化')} ／ ${ext('https://www.coelang.tufs.ac.jp/mt/ar/pmod2/1-8-3/1.html','アラビア語の強勢音の調音')}</p></details>
 <div class="line">${link('sounds/24','聞いた後の返事','textbtn')}${link('sounds/27','考える時間を取る','textbtn')}${link('grammar/178','録音・意味・訳を話題にする','textbtn')}${link('grammar/187','それなら、もう一度？','textbtn')}${link('sounds/29','写真と筆跡の対照','textbtn')}</div>`
}
function clarityRound(r){
 const k=r.list[r.at],group=k>=8?4:Math.floor(k/2);
 const first=group<4&&r.step===0,notes=clarityNotes[group],key=group===1?0:k%2;
 return {k,group,first,done:r.step===(group<4?2:1),note:notes[key],answer:first?group:key,options:first?clarityTopics:notes}
}
function clarityTurn(t){
 const r=attempt.clarity??={list:[...mix([0,1,2,3,4,5,6,7]),...mix([8,9])],at:0,step:0,miss:new Set(),order:mix([0,1]),score:[0,0,0]};
 if(r.at===10)return `<div class="result ok"><b>初回正解</b><p>記入欄　${r.score[0]} / 8<br>メモ　${r.score[1]} / 8<br>再生の判断　${r.score[2]} / 2</p></div>${btn('clarityReset','順を替えて再挑戦','outline')}`;
 const {k,group,first,done,note,options}=clarityRound(r),a=t.examples,replay=k>=8,card=a[replay?k+1:k];
 const title=replay?`<p><b>再生の判断　${r.at-7} / 2</b></p><p>宮川先生が「この一組をもう一度聞きますか」と提案しました。</p>${examples([a[8]])}`:`<p><b>返答　${r.at+1} / 8</b>　${done?clarityTopics[group]:first?'どの欄に記入しますか？':clarityTopics[group]+'の欄に何と書きますか？'}</p>`;
 if(done)return title+`<div class="result ok"><b>${note}</b><p>${clarityWhy[k]}</p></div>${examples([card])}${k===9?'<p class="waitSpeaker">宮川先生</p>'+examples([a[11]]):''}${btn('clarityNext',r.at===9?'結果を見る':r.at===7?'再生の判断へ':'次の場面へ')}`;
 const order=first?[0,1,2,3]:r.order;
 const hint=replay?'aywa と laʔ のどちらで始まりましたか？':first?'音そのもの、聞く人、意味、訳のどれについて話していますか？':'文末の語に注目してもう一度聞きましょう。';
 return title+`<div class="line">${pacePlay(card.lat,'返答を聞く')}</div>
 <div class="choices">${order.map(i=>btn('clarityPick',options[i],'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${hint}</p>`:''}<details class="detail"><summary>文字で確認</summary>${examples([card])}</details>`
}
function clarityAction(action,i){
 const t=sounds[idx],r=attempt?.clarity;
 if(page!=='sounds'||t?.fieldFocus!=='clarity'||!r)return;
 if(r.at===10){if(action!=='clarityReset')return;delete attempt.clarity}
 else{
  const q=clarityRound(r);
  if(action==='clarityPick'&&!q.done&&Number.isInteger(i)&&q.options[i]&&!r.miss.has(i)){
   if(i!==q.answer)r.miss.add(i);
   else{if(!r.miss.size)r.score[q.k>=8?2:r.step]++;r.step++;r.miss.clear()}
  }else if(action==='clarityNext'&&q.done){r.at++;r.step=0;r.order=mix([0,1])}
  else return
 }
 stop();const el=$('#clarityTask');el.innerHTML=clarityTurn(t);
 $(r.at<10&&clarityRound(r).done?'[data-act="clarityNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}


const easeNotes=[
 ['考える時間がほしい','afakkar は「私が考える」。速さを変える依頼はせず、話し始めるまで待ちます。'],
 ['判断がつかない','ʕārif / ʕarfa を miš で否定。答えは保留のままです。同じだったとは記録しません。'],
 ['違いを聞き取れない','sāmiʕ / samʕa は聞こえ方の報告です。この一組についての返答をそのまま記し、音韻対立の有無は保留します。'],
 ['答えを控えたい','ʕāyiz / ʕayza の後の agāwib は「私が答える」。理由は聞かず、辞退としてここで終了します。']
];
const easeClips=[[2,1,0],[3,1,0],[5,2,0],[5,3,1],[9,1,1],[12,1,1]];
function easeLesson(t){
 const a=t.examples;
 return `<h3>「ゆっくり」を二つに分ける</h3>
 <p>ここで聞くのは、ノビーン語の調査中に交わすカイロ口語の合成音声です。調査対象のノビーン語の音声や判断は含みません。</p>
 <div class="earTask"><h3>同じ相手に言い分ける</h3><div id="easePair" aria-live="polite">${easePair(t)}</div></div>
 <div class="earTask"><h3>返事を聞いて、調査票に残す</h3>
 <p>八つの独立した場面です。相手の返事を聞いてメモを選び、次に宮川先生の一言を選びます。最後に六つの単語で ʔ と ʕ を聞き分けます。</p>
 <div id="easeTask" aria-live="polite">${easeTurn(t)}</div></div>
 <details class="detail"><summary>「差なし」と「保留」を分ける理由</summary>
 ${examples([a[9],a[11],a[13]])}
 <p>三つとも否定の miš で始まります。続く語で、判断・聞こえ方・答える意思のどれについて話しているかを聞き取ります。沈黙だけでは、この三つのどれかは決められません。</p>
 <p>次の一言は、差がなくてもよいことを伝える例です。先に候補を示したくないときは、お礼だけで終えても構いません。</p>${examples([a[5]])}</details>
 <details class="detail"><summary>ʔ は声を切る。ʕ は声を保つ</summary>
 <p>waʔtak は wa の直後で声門を閉じ、母音を挟まず t へ。farʔ は最後で声を切ります。ʕādi は咽頭を軽く狭め、声を保ったまま長い ā に入ります。上付き記号は発音の手がかりです。</p>
 ${examples([a[2],a[5]])}
 <p>女性一人に説明の仕方を任せるときは、動詞末の i と所有の -ik を一緒に思い出します。</p>${examples([a[4]])}</details>
 <details class="detail"><summary>発音と語形の出典</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 357 の bi-raḥt-ak と bir-raaḥa を教材の綴りに統一。pp. 10, 180, 608, 666, 950 の ḫud / ḫudi、gāwib、ʕādi、fakkar、waʔt も参照。ʕādi の基本義は「普通の」。ここでは相手を安心させる場面に合わせて訳しました。</p>
 <p>${ext('https://www.coelang.tufs.ac.jp/mt/ar/pmod2/1-8-1/1.html','子音一覧')} ／ ${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/026.html','女性形の作り方')} ／ ${ext('https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/en_14_p.html','会話例の 9arfa')}。場面と返答の組み合わせは練習用です。</p></details>
 <div class="line">${link('sounds/26','同じ速さでもう一度','textbtn')}${link('sounds/28','録音と聞こえ方','textbtn')}${link('grammar/177','答え方を相手にゆだねる','textbtn')}${link('sounds/2','ʔ と ʕ の復習','textbtn')}</div>`
}
function easePair(t){
 const who=attempt.easeWho??=0,a=t.examples;
 return `<div class="line">${['男性一人','女性一人'].map((v,i)=>btn('easeWho',v,i===who?'primary':'outline',`data-i="${i}" aria-pressed="${i===who}"`)).join('')}</div>
 <p class="waitSpeaker">聞き取れないので、話す速さを落としてほしい</p>${examples([a[who]])}
 <p>bir-rāḥa は r が重なり、ā を伸ばします。</p>
 <p class="waitSpeaker">相手が考えているので、急がなくてよいと伝える</p>${examples([a[2+who]])}
 <p>bi-raḥt${who?'ik':'ak'} は r が一つで a は短く、ḥ から直接 t へ。${who?'ḫudi の i と二つの -ik':'ḫud の語末 d と二つの -ak'} に注目しましょう。話す速度は相手に任せます。</p>`
}
function easeStart(){
 return {orders:Array.from({length:8},()=>mix([0,1,2,3])),list:[...mix([0,1,2,3,4,5,6,7]),...mix([8,9,10,11,12,13])],at:0,step:0,miss:new Set(),score:[0,0,0]}
}
function easeRound(t,r){
 const k=r.list[r.at],a=t.examples;
 if(k===undefined)return null;
 if(k>=8){
  const [line,pos,key]=easeClips[k-8],w=wordParts(a[line])[pos];
  return {lat:w.lat,card:{ar:w.ar,lat:w.lat,wg:[w.gloss],ja:w.gloss},key,opts:['ʔ　声門で切る','ʕ　声を保つ'],hint:'上付きの記号がどこに来るか、文字でも確かめましょう。'}
 }
 const who=k%2,n=Math.floor(k/2),card=a[n===0?8:7+2*n+who];
 return {who,n,card,lat:card.lat,key:r.step?r.orders[r.at].indexOf(n===0?who:2):n,opts:r.step?['男性に時間をゆだねる','女性に時間をゆだねる','お礼を言って終了','少しゆっくりと頼む']:easeNotes.map(e=>e[0]),hint:r.step?'考える時間を求められたときだけ、相手に合わせて時間をゆだねます。':'miš の後の語、または mumkin の後の動詞が手がかりです。'}
}
function easeTurn(t){
 const r=attempt.ease??=easeStart(),s=easeRound(t,r),a=t.examples;
 if(!s)return `<div class="result ok"><b>初回正解</b><p>返答の記録　${r.score[0]} / 8<br>次の一言　${r.score[1]} / 8<br>ʔ と ʕ　${r.score[2]} / 6</p></div>${btn('easeReset','順を替えて再挑戦','outline')}`;
 const word=r.at>=8,done=r.step===(word?1:2);
 const title=word?`<p><b>一語　${r.at-7} / 6</b>　どちらの子音ですか？</p>`:`<p><b>場面　${r.at+1} / 8</b>　${s.who?'女性':'男性'}一人に「何に気づきましたか」と尋ねました。</p>`;
 const next=btn('easeNext',r.at===13?'結果を見る':r.at===7?'一語の聞き分けへ':word?'次の語へ':'次の場面へ');
 if(done){
  if(word)return title+`<div class="result ok">${s.opts[s.key]}</div><p>元の文で確認</p>${examples([a[easeClips[r.list[r.at]-8][0]]])}`+next;
  return title+`<div class="result ok"><b>${easeNotes[s.n][0]}</b><p>${easeNotes[s.n][1]}</p></div><p class="waitSpeaker">協力者</p>${examples([s.card])}<p class="waitSpeaker">宮川先生</p>${examples([a[s.n===0?2+s.who:15]])}`+next
 }
 const pick=(i,label)=>btn('easePick',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 const hint=r.miss.size?`<p class="error">${s.hint}</p>`:'';
 if(!word&&r.step===1){
  const ids=r.orders[r.at].map(i=>[2,3,15,s.who][i]);
  return title+`<p>メモ　<b>${easeNotes[s.n][0]}</b></p><p>${s.n===0?'この相手に、考える時間を取ってよいと伝えましょう。':'ここではお礼だけ伝えて、質問を終えましょう。'}</p>
  <div class="rowClips">${ids.map((id,i)=>`<div>${pacePlay(a[id].lat,'候補 '+(i+1))}${pick(i,(i+1)+' を選ぶ')}</div>`).join('')}</div>${hint}<details class="detail"><summary>候補を文字で確認</summary>${examples(ids.map(i=>a[i]))}</details>`
 }
 return title+(word?'':`<details class="detail"><summary>質問を聞く</summary>${examples([a[6+s.who]])}</details>`)+`<div class="line">${pacePlay(s.lat,word?'一語を聞く':'返事を聞く')}</div><div class="choices">${s.opts.map((v,i)=>pick(i,v)).join('')}</div>${hint}<details class="detail"><summary>文字で確認</summary>${examples([s.card])}</details>`
}
function easeAction(action,i){
 const t=sounds[idx],r=attempt?.ease;
 if(page!=='sounds'||t?.fieldFocus!=='ease'||!r)return;
 if(action==='easeWho'&&[0,1].includes(i)){
  stop();attempt.easeWho=i;const box=$('#easePair');box.innerHTML=easePair(t);$('[aria-pressed="true"]',box)?.focus({preventScroll:true});return
 }
 const s=easeRound(t,r),limit=r.at>=8?1:2;
 if(action==='easePick'&&s&&r.step<limit&&Number.isInteger(i)&&i>=0&&i<s.opts.length){
  if(i!==s.key)r.miss.add(i);
  else{if(!r.miss.size)r.score[r.at>=8?2:r.step]++;r.step++;r.miss.clear()}
 }else if(action==='easeNext'&&s&&r.step===limit){r.step=0;r.at++}
 else if(action==='easeReset'&&!s)delete attempt.ease;
 else return;
 stop();const el=$('#easeTask');el.innerHTML=easeTurn(t);
 $(r.step===limit?'[data-act="easeNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}


const paceCues=[
 [0,0,'h','anhi の n から息を軽く通して hi へ。次の語の ḥ と違い、咽頭を狭めません。'],
 [0,1,'ḥ','ḥitta は咽頭を軽く狭めて始めます。途中の ㇳ は閉鎖を保ち、母音を足さずに ta へ。'],
 [1,1,'ḫ','āḫir は長い ā の後で、舌の奥と口蓋垂の付近に摩擦を作ります。'],
 [2,1,'l','awwil の上付き L の ㇽ は舌先を上の歯茎につけ、側面から息を流して終えます。'],
 [1,1,'r','āḫir の ㇽ は舌先を軽く弾くか震わせます。「ル」と伸ばさず、ここで止めます。'],
 [6,5,'f','tuʔaf は tu の直後で声を切り、最後は上の歯と下唇の間で息を通します。ㇷ にウを足しません。']
];
const paceGoals=[
 ['同じ速さで（前置詞句）・男性に','tiʔulha の l から h に直結します。bi-nafs is-surʕa は同じ速さを指定します。'],
 ['同じ速さで（前置詞句）・女性に','tiʔulīha の ī に注目。女性一人に頼んでいます。最後の -ha はどちらの相手でも「その文を」です。'],
 ['少しゆっくり','bir-rāḥa šuwayya は聞き取り用に速さを落としてもらう依頼です。別の試行として記録します。'],
 ['途中で止まらずに','tuʔaf は「あなたが止まる」。間を置かないよう頼んでも、速さはまだ指定していません。'],
 ['訳を付けずに','min ġēr に名詞 targama が直結しています。訳を省く依頼です。'],
 ['速さを変えずに（節）・男性に','min ġēr ma の後の tiġayyar は「あなたが変える」。目的語は is-surʕa。bi-nafs is-surʕa と同じ条件を動詞で伝えました。']
];
function paceLesson(t){
 const a=t.examples;
 return `<h3>語末の指摘から、文の再発話へ</h3>
 <p>練習の音声はすべて調査に使うカイロ口語です。協力者がノビーン語で言い直す文は、ご本人の発話を待つ箇所です。</p>
 <p class="waitSpeaker">宮川先生　どこが長く聞こえたか尋ねる</p>${examples([a[0]])}
 <p class="waitSpeaker">協力者　位置を答える</p>${examples([a[1]])}
 <p>ここで分かったのは語末という位置まで。どの母音や子音かは保留し、先ほどの自然な発話と同じ速さで文全体をお願いします。</p>
 <div class="earTask"><h3>依頼する相手を選ぶ</h3><div id="paceTalk" aria-live="polite">${paceTalk(t)}</div></div>
 <div class="earTask"><h3>耳で確かめる　子音と依頼</h3>
 <p>前半は一語、後半は依頼の全文を再生できます。後半では、同じ意味でも前置詞句で頼んだか、動詞を含む節で頼んだかを聞き分けます。</p>
 <div id="paceTask" aria-live="polite">${paceTurn(t)}</div></div>
 <details class="detail"><summary>同じ速さを二通りの言い方で</summary>
 ${examples([a[3],a[8]])}
 <p>まず bi-nafs「同じ〜で」を覚え、次に min ġēr ma「〜せずに」から動詞を続けます。ma に否定の -š は呼応しません。</p></details>
 <details class="detail"><summary>間・翻訳・速さのどれを変える？</summary>
 ${examples([a[6],a[7],a[5]])}
 <p>tuʔaf のときは途中の間、targama のときは訳の有無、bir-rāḥa のときは速さを記録します。教材の「ゆっくり」ボタンは自習用です。</p></details>
 <details class="detail"><summary>辞書と大学教材で確かめる</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 635 の min ġēr、min ġēr ma、ġayyar、p. 952 の wiʔif。複数ある未完了形のうち、同頁の二人称の用例に合わせて tuʔaf を採用しました。</p>
 <p>${ext('https://www.coelang.tufs.ac.jp/mt/ar/pmod2/1-8-1/1.html','エジプトアラビア語の子音一覧')} ／ ${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html','「できる」と依頼の表現')}。同大学の表で χ と示される音は、この教材の翻字では ḫ です。会話は練習用の作例です。</p></details>
 <div class="line">${link('sounds/27','ご自分のペースで','textbtn')}${link('sounds/25','語の位置を聞き取る','textbtn')}${link('grammar/176','「〜せずに」を組み立てる','textbtn')}${link('sounds/21','聞き手と語尾','textbtn')}</div>`
}
function pacePlay(lat,label){
 return [false,true].map(slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':label),'soft voice',`data-lat="${esc(lat)}" data-rate="${slow?0.68:1}" aria-label="${label}${slow?'・ゆっくり':''}"`)).join('')
}
function paceTalk(t){
 const a=t.examples,p=attempt.paceTalk??={who:0,reply:Math.floor(Math.random()*2),pick:null};
 const done=p.pick!==null;
 return `<div class="line">${['男性一人','女性一人'].map((label,i)=>btn('paceWho',label,i===p.who?'primary':'outline',`data-i="${i}" aria-pressed="${i===p.who}"`)).join('')}</div>
 ${examples([a[3+p.who]])}
 <p class="waitSpeaker">協力者の返事を聞く</p><div class="line">${pacePlay(a[9+p.reply].lat,'返事を聞く')}</div>
 ${done?`<div class="result ${p.pick===p.reply?'ok':'no'}"><b>${p.pick===p.reply?'正解':'もう一度確認しましょう'}</b><p>${p.reply?'今は難しいとのこと。ここで終えてお礼を言います。':'引き受けてくれました。ここで話すのをやめ、ノビーン語の文を待ちます。'}</p></div>
 ${examples([a[9+p.reply]])}${p.reply?'<p class="waitSpeaker">宮川先生</p>'+examples([a[11]]):'<p>調査票には「同じ速さで依頼」と書き、実際の速さや母音の長さの欄は測定まで空けます。</p>'}
 ${btn('paceOther','もう一つの返事を聞く','outline')}`:
 `<div class="choices">${['発話を待つ','お礼を言って終える'].map((v,i)=>btn('paceRespond',v,'choice',`data-i="${i}"`)).join('')}</div><details class="detail"><summary>返事を文字で確認</summary>${examples([a[9+p.reply]])}</details>`}`
}
function paceTurn(t){
 const r=attempt.pace??={list:[...mix([0,1,2,3,4,5]),...mix([6,7,8,9,10,11])],at:0,miss:new Set(),score:[0,0],done:false};
 if(r.at===12)return `<div class="result ok"><b>初回正解</b><p>子音　${r.score[0]} / 6　依頼　${r.score[1]} / 6</p></div>${btn('paceReset','順を替えて再挑戦','outline')}`;
 const k=r.list[r.at],c=paceCues[k],x=t.examples[c?c[0]:k-3],lat=c?wordParts(x)[c[1]].lat:x.lat;
 const q=k<3?'h・ḥ・ḫ のどれが聞こえますか？':k<6?'語末に聞こえる子音は？':'どの表現で頼みましたか？';
 const choices=k<3?[0,1,2]:k<6?[3,4,5]:[6,7,8,9,10,11];
 return `<p><b>${r.at+1} / 12</b>　${q}</p><div class="line">${pacePlay(lat,c?'一語を聞く':'依頼を聞く')}</div>
 ${r.done?`<div class="result ok"><b>${c?c[2]:paceGoals[k-6][0]}</b><p>${c?c[3]:paceGoals[k-6][1]}</p></div>${examples([x])}${btn('paceNext',r.at===11?'結果を見る':'次へ')}`:
 `<div class="choices">${choices.map(i=>btn('pacePick',c?paceCues[i][2]:paceGoals[i-6][0],'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('')}</div>
 ${r.miss.size?`<p class="error">${c?c[3]:'tiʔulha と tiʔulīha を区別してから、後半に ma と動詞が続くか聞き直しましょう。'}</p>`:''}
 <details class="detail"><summary>文を見て確認</summary>${examples([x])}</details>`}`
}
function paceAction(action,i){
 const t=sounds[idx],r=attempt?.pace,p=attempt?.paceTalk;
 if(page!=='sounds'||t?.fieldFocus!=='pace'||!r||!p)return;
 let talk=true;
 if(action==='paceWho'&&[0,1].includes(i))p.who=i;
 else if(action==='paceRespond'&&p.pick===null&&[0,1].includes(i))p.pick=i;
 else if(action==='paceOther'&&p.pick!==null){p.reply=1-p.reply;p.pick=null}
 else{
  talk=false;
  const k=r.list[r.at];
  if(action==='pacePick'&&!r.done&&Number.isInteger(i)&&i>=0&&i<12&&k!=null&&Math.min(2,Math.floor(i/3))===Math.min(2,Math.floor(k/3))){
   if(k!==i)r.miss.add(i);
   else{r.done=true;if(!r.miss.size)r.score[Number(k>=6)]++}
  }else if(action==='paceNext'&&r.done){r.at++;r.done=false;r.miss.clear()}
  else if(action==='paceReset'&&r.at===12)delete attempt.pace;
  else return
 }
 stop();const el=$(talk?'#paceTalk':'#paceTask');el.innerHTML=talk?paceTalk(t):paceTurn(t);
 const focus=talk?(action==='paceWho'?'[aria-pressed="true"]':p.pick===null?'.line .voice':'[data-act="paceOther"]'):r.done?'[data-act="paceNext"]':'button:not(:disabled)';
 $(focus,el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}


const whereParts=['語の最初','語の真ん中','語の最後','文全体','語全体','位置は未確認'];
function whereLesson(t){
 const a=t.examples;
 return `<h3>文の番号と語の位置を分ける</h3>
 <p>再生を了承してもらい、二つの文で比べる語も一緒に確認した場面です。A と B はノビーン語の録音を表す仮の記号です。聞こえるのは調査に使うカイロ口語の合成音声だけです。</p>
 <div class="earTask"><h3>聞き取りメモを作る</h3>
 <p>一つ目か二つ目かを聞いて録音を選び、続いてどの部分かを聞き取ります。12通りの場面はそれぞれ独立しています。</p>
 <div id="whereTask" aria-live="polite">${whereTurn(t)}</div></div>
 <details class="detail"><summary>再生順を表す二つの返事</summary>
 <p>ここでは gumla「文」を指すので、どちらも女性形です。二番目という返事だけでは、長く聞こえたのが文全体か、語の一部かは分かりません。</p>${examples(a.slice(0,2))}</details>
 <h3>「どの部分？」から始める</h3>${examples([a[2]])}
 <p>anhi の h は軽く息を通します。ḥitta の ḥ は咽頭を狭め、ㇳ で舌をつけたまま次の ta へ。相手の返事を待ってから、必要なら該当箇所を一緒に指しましょう。</p>
 <details class="detail"><summary>語の最初・真ん中・最後を聞き比べる</summary>
 ${examples(a.slice(3,6))}
 <p>awwil の ww は唇を丸めたまま保ちます。nuṣṣ は舌の奥を引いて ㇲ の摩擦を長めに。āḫir の ḫ はドイツ語 Bach の ch が手がかりです。語末の ㇽ は上付き L があれば l、なければ r。どちらにも「ル」の母音を足しません。</p></details>
 <details class="detail"><summary>「その真ん中」と「その全部」の -ha</summary>
 <p>直前に「語」が話題になっているとき、il-kilma を -ha で受けられます。nuṣṣ-a-ha は「その真ん中」。ここでの a は重子音と -ha の間をつなぐ短い母音です。</p>
 ${examples([a[4],a[9]])}
 <p>kull-a-ha は「その全部」。文も語も女性名詞なので、どちらを指すかは前の名詞で聞き分けます。</p>
 ${examples(a.slice(6,8))}</details>
 <details class="detail"><summary>判断を保留する返事と調査の記録</summary>${examples([a[8]])}
 <p>ここでは「どの部分か分からない」という返事です。最初の比較は残し、位置は未確認と書いて終えます。どの例でも母音の持続時間やノビーン語の音韻的な長短は別途調べる項目です。</p></details>
 <details class="detail"><summary>辞書と文法教材</summary><p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）pp. 11, 44, 190, 678, 866 で āḫir、awwil、ḥitta、fi、nuṣṣ を、p. 213 で kull-a-ha の用例を参照。${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/096.html','東京外国語大学「1番目、最後の、2番目」')}。発話の組み合わせとメモは練習用の作例です。</p></details>
 <div class="line">${link('sounds/26','同じ速さでもう一度','textbtn')}${link('sounds/24','気づきを尋ねる','textbtn')}${link('grammar/175','語の位置を組み立てる','textbtn')}${link('talk/3','調査会話に戻る','textbtn')}</div>`
}
function whereStart(){
 const parts=mix(whereParts.map((_,i)=>i));
 const rounds=mix(parts.flatMap((part,i)=>[0,1].map(rank=>({
  rank,part,order:i%2?['A','B']:['B','A']
 }))));
 return {rounds,at:0,step:0,score:[0,0],miss:new Set()}
}
function whereTurn(t){
 const r=attempt.where??=whereStart(),s=r.rounds[r.at],a=t.examples;
 if(!s)return `<div class="result ok"><b>初回正解</b><p>録音の特定　${r.score[0]} / 12<br>部分の特定　${r.score[1]} / 12</p></div>${btn('whereReset','順番を替えて再挑戦','outline')}`;
 const {rank,part,order}=s,file=order[rank],reply=a[rank],area=a[part+3];
 const title=`<p><b>${r.at+1} / 12</b>　再生順　① 文 ${order[0]}　② 文 ${order[1]}</p>`;
 const pick=(i,label)=>btn(r.step?'wherePart':'whereHear',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 const hear=x=>`<div class="line">${[false,true].map(slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'返事を聞く'),'soft voice',`data-lat="${esc(x.lat)}" data-rate="${slow?0.68:1}"`)).join('')}</div>`;
 const reveal=x=>`<details class="detail"><summary>返事を文字で確認</summary>${examples([x])}</details>`;
 const note=`${rank?'二':'一'}番目に聞いた文 ${file} のほうが少し長く聞こえた。`;
 if(!r.step)return title+'<p>長く聞こえたのはどちらですか？</p>'+hear(reply)+
 `<div class="choices">${pick(0,'文 A')}${pick(1,'文 B')}</div>${r.miss.size?'<p class="error">ūla は①、tānya は②。上の再生順と照らしてみましょう。</p>':''}${reveal(reply)}`;
 if(r.step===1)return title+`<p>${note}</p><p class="waitSpeaker">宮川先生</p>${examples([a[2]])}
 <p>協力者の答えをどう記録しますか？</p>${hear(area)}
 <div class="choices">${whereParts.map((v,i)=>pick(i,v)).join('')}</div>
 ${r.miss.size?'<p class="error">fi の後の位置、kullaha の前の名詞、miš の有無を聞き取ってみましょう。</p>':''}${reveal(area)}`;
 return title+`<div class="result ok"><b>聞き取りメモ　文 ${file} ／ ${whereParts[part]}</b><p>${note}${part===5?'どの部分かは分からないとのこと。ここで終了。':part===3?'文全体についての判断。特定の語や母音については未確認。':part===4?'語全体についての判断。語内の位置や母音については未確認。':'語内の位置まで確認。母音か子音かは未確認。'}</p></div>
 ${examples([reply,area])}${btn('whereNext',r.at===11?'結果を見る':'次の場面へ')}`
}
function whereAction(action,i){
 const t=sounds[idx],r=attempt?.where;
 if(page!=='sounds'||t?.fieldFocus!=='location'||!r)return;
 const s=r.rounds[r.at];
 if(s&&action===['whereHear','wherePart'][r.step]&&Number.isInteger(i)&&i>=0&&i<(r.step?6:2)){
  if(r.step?i!==s.part:['A','B'][i]!==s.order[s.rank])r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='whereNext'&&r.step===2){r.step=0;r.at++}
 else if(action==='whereReset'&&!s)delete attempt.where;
 else return;
 stop();const el=$('#whereTask');el.innerHTML=whereTurn(t);
 $(r.step===2?'[data-act="whereNext"]':r.step===1?'.line .voice':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}


const noticeCases=[
 {label:'違いを感じる',goal:'どこに違いを感じたか、本人のことばで説明してもらう。',answer:9,why:'fīh farʔ で違いに触れました。まだ高さとも長さとも言っていません。'},
 {label:'違いが聞こえない',goal:'この比較をここで終え、お礼を言う。',answer:10,why:'miš が否定するのは「違いが聞こえる」こと。この一組への返事だけを記し、音韻対立の有無は保留します。'},
 {label:'音が不明瞭',goal:'音量や雑音を確かめた後、再び聞くか相談する。',answer:11,why:'wāḍiḥ は明瞭さの話。聞き取りにくさを「違いなし」に数えません。再生するのは相手が応じたときだけです。'},
 {label:'判断を保留',goal:'答えを求めず、お礼を言って終える。',answer:10,why:'miš ʕārif は判断がつかないという返事。「同じ」「違う」のどちらにも振り分けません。'},
 {label:'高さは同じ',goal:'追加確認に同意を得ました。まだ聞いていない長さだけを尋ねる。',answer:13,why:'nafs ṭabaʔit iṣ-ṣōt は知覚した高さについての報告です。長さは別の欄に記録します。'},
 {label:'長さは同じ',goal:'追加確認に同意を得ました。まだ聞いていない高さだけを尋ねる。',answer:12,why:'nafs iṭ-ṭūl は長さについての報告です。声の高さが同じとは限りません。'}
];
function noticeLesson(t){
 const a=t.examples;
 return `<h3>比べる一組を選ぶ</h3>
 <p>文 A と文 B から一つずつ選びます。番号は各文の反復順。選んだ番号は下の聞き取りメモに入ります。六通りの返事は互いに独立した想定です。</p>
 <div id="noticePair">${noticePair()}</div>
 <p class="waitSpeaker">宮川先生　再生を提案する</p>${examples([a[0]])}
 <p class="waitSpeaker">二つを順に聞いた後　男性一人に</p>${examples([a[1]])}
 <p>相手が話し始めるまで待ちます。比較したい箇所を指さしたり、先に高低や長短の候補を挙げたりせず、返答をそのまま書き留めましょう。</p>
 <div class="earTask"><h3>返事を聞いて、次の一言を選ぶ</h3>
 <p>同じ質問への六通りの返答を練習します。まず調査票に残す内容を選び、次に目的に合う音声を選んでください。</p>
 <div id="noticeTask" aria-live="polite">${noticeTurn(t)}</div></div>
 <h3>聞き手の性と、名詞の性を分ける</h3>
 <p>女性一人に尋ねるときは、laḥiẓt の最後の ㇳ を ti に替えます。小さいズは上付きの ẓ に合わせ、舌の奥を引き、母音を足さずに次へ進みます。</p>
 ${examples([a[2]])}
 <p>次の二問は、本人が追加の比較に応じたときの例です。語尾を決めるのは「高さ」「長さ」に当たる名詞です。</p>
 <p class="waitSpeaker">高さ　ṭabaʔa は女性名詞</p>${examples([a[12]])}
 <p>ṭabaʔit の ʔ で声を一瞬切ります。hiyya hiyya は「同じ」。muḫtalif<b>a</b> の最後に a が聞こえます。</p>
 <p class="waitSpeaker">長さ　ṭūl は男性名詞</p>${examples([a[13]])}
 <p>ṭūl は ū を伸ばし、上付き L の ㇽ で止めます。muḫtalif の語末は f だけです。</p>
 <details class="detail"><summary>返答例を調査票に転記する</summary>
 ${examples([a[14]])}<p>ここでは二つの文を指しているので、it-tānya は二番目に再生した文。再生順が B、A なら「A のほうが少し長く聞こえた」と記します。対象母音だけの長さを指したかは未確認です。</p>
 <p>知覚判断の欄には本人の表現を残します。持続時間（ms）と基本周波数（Hz）は、別途測った値だけを記入します。声調の分析は、この返答一つからは決められません。</p></details>
 <details class="detail"><summary>辞書と調査法の資料</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 782 の lāḥiẓ と活用例 laḥiẓt、pp. 531–532 の ṭabaʔa（声域・調子）、p. 551 の ṭūl、p. 262 の muḫtalif。ここでは ṭabaʔit iṣ-ṣōt を聞こえの高さについて尋ねる表現として使います。</p>
 <p>${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/002.html','主語と述語の一致')} ／ ${ext('https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/054.html','過去形の人称語尾')} ／ ${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/057.html','能動分詞')}</p>
 <p>${ext('https://people.umass.edu/scable/LING748-FA23/Materials/LING748-ElicitationAdvice.pdf','Seth Cable・マサチューセッツ大学の聞き取り調査教材')}。録音番号、返答と質問の組み合わせは練習用の作例です。</p></details>
 <div class="line">${link('sounds/25','再生順と語の位置','textbtn')}${link('sounds/23','六発話の調査票','textbtn')}${link('sounds/28','録音と聞こえ方','textbtn')}${link('grammar/163','違いの尋ね方','textbtn')}${link('grammar/174','同じ長さと高さ','textbtn')}${link('talk/3','会話で練習','textbtn')}</div>`
}
function noticePair(){
 const p=attempt.noticePair??=[0,3];
 return ['A','B'].map((name,j)=>`<div class="repPicks">${[0,1,2].map(i=>{
  const k=3*j+i;
  return btn('noticePair',name+(i+1),p[j]===k?'primary':'outline',`data-i="${k}" aria-pressed="${p[j]===k}"`)
 }).join('')}</div>`).join('')+`<p aria-live="polite">選択中の一組　<b>A${p[0]+1}・B${p[1]-2}</b></p>`
}
function noticeStart(){
 const rounds=mix(noticeCases.map(({answer},k)=>({
  k,notes:mix(k<3?[0,1,2,3]:[1,3,4,5]),
  options:mix([answer,...mix([9,10,11,12,13].filter(v=>v!==answer)).slice(0,2)])
 })));
 return {rounds,at:0,step:0,score:[0,0],miss:new Set()}
}
function noticeTurn(t){
 const r=attempt.notice??=noticeStart(),s=r.rounds[r.at],a=t.examples;
 if(!s)return `<div class="result ok"><b>初回正解</b><p>返事の記録　${r.score[0]} / 6<br>次の一言　${r.score[1]} / 6</p></div>${btn('noticeReset','順番を替えて再挑戦','outline')}`;
 const {k,notes,options}=s,c=noticeCases[k],reply=a[k+3];
 const pair=attempt.noticePair;
 const title=`<p>文 A${pair[0]+1}・文 B${pair[1]-2}　<b>${r.at+1} / 6　${['何と記録しますか？','次の一言は？','聞き取りメモ'][r.step]}</b></p>`;
 const play=(x,label)=>[false,true].map(slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':label),'soft voice',`data-lat="${esc(x.lat)}" data-rate="${slow?0.68:1}" aria-label="${label}${slow?'をゆっくり再生':'を再生'}"`)).join('');
 const pick=(i,label)=>btn(r.step?'noticeSay':'noticeHear',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 if(r.step===0)return title+`<div class="line">${play(reply,'返事を聞く')}</div>
 <div class="choices">${notes.map((v,i)=>pick(i,noticeCases[v].label)).join('')}</div>
 ${r.miss.size?'<p class="error">miš の後ろの語や、nafs の後ろの名詞に注意しましょう。</p>':''}
 <details class="detail"><summary>文字で確認する</summary>${examples([reply])}</details>`;
 if(r.step===1)return title+`<p><b>${c.label}</b>　${c.goal}</p>
 <div class="rowClips">${options.map((v,i)=>`<div>${play(a[v],'候補 '+(i+1))}${pick(i,(i+1)+' を選ぶ')}</div>`).join('')}</div>
 ${r.miss.size?`<p class="error">${c.why}</p>`:''}
 <details class="detail"><summary>候補を文字で比べる</summary>${examples(options.map(v=>a[v]))}</details>`;
 return title+`<div class="result ok"><b>${c.label}</b><p>${c.why}</p></div>
 <p class="waitSpeaker">協力者</p>${examples([reply])}<p class="waitSpeaker">宮川先生</p>${examples([a[c.answer]])}
 ${btn('noticeNext',r.at===5?'結果を見る':'別の返答を聞く')}`
}
function noticeAction(action,i){
 const t=sounds[idx],r=attempt?.notice;
 if(page!=='sounds'||t?.fieldFocus!=='noticing'||!r)return;
 if(action==='noticePair'&&Number.isInteger(i)&&i>=0&&i<6){
  attempt.noticePair[Math.floor(i/3)]=i;
  const el=$('#noticePair');el.innerHTML=noticePair();
  $('#noticeTask').innerHTML=noticeTurn(t);
  $('button[data-i="'+i+'"]',el)?.focus({preventScroll:true});return
 }
 const s=r.rounds[r.at];
 if(s&&action===['noticeHear','noticeSay'][r.step]&&Number.isInteger(i)&&i>=0&&i<(r.step?3:4)){
  if(r.step?s.options[i]!==noticeCases[s.k].answer:s.notes[i]!==s.k)r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='noticeNext'&&r.step===2){r.at++;r.step=0}
 else if(action==='noticeReset'&&!s)delete attempt.notice;
 else return;
 stop();const el=$('#noticeTask');el.innerHTML=noticeTurn(t);
 $(r.step===2?'[data-act="noticeNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

function repLesson(t){
 const a=t.examples;
 return `<h3>語を替えて、回数と速さを相談する</h3>
 <p>一つ目の文はすでに教えてもらいました。もう一方の語に替えても自然か確かめてから、回数を相談します。A・B は記録用のラベルです。ノビーン語の発話は協力者から聞き取ります。</p>
 ${[10,11,5,12,6].map((k,i)=>`<p class="waitSpeaker">${i%2?'協力者':'宮川先生'}</p>${examples([a[k]])}`).join('')}
 ${repGrid(2,3)}
 <p>この表は必要な発話数を示します。実際には A と B を交ぜて録り、録音順も別に記録します。</p>
 <div class="earTask"><h3>依頼を聞いて調査票を作る</h3>
 <p>まず文の数、次に一文あたりの回数を聞き取ります。最後に、指定された相手に同じ速さを頼む音声を選びます。聞き直しは何度でもできます。</p>
 <div id="repTask" aria-live="polite">${repTurn(t)}</div></div>
 <h3>二文と二回は、語頭から聞く</h3>
 <p>gum-li-<b>tēn</b> は ㇺ で唇を閉じ、母音を挟まず L のリへ。mar-ri-<b>tēn</b> は ッリ をひと続きの長い r として発音。両方とも最後の ē を長く強く読みます。</p>
 ${examples([a[1],a[4]])}
 <details class="detail"><summary>一つ・三つの言い方を聞き比べる</summary>
 <p>一つなら名詞の後ろに waḥda。三つなら前に talat を置き、文は gumla から gumal、回は marra から marrāt に替えます。marrāt の ㇳ は母音なし。kull gumla「各文」の gumla は単数のままです。</p>
 ${examples([a[0],a[3],a[2],a[5]])}</details>
 <details class="detail"><summary>同じ速さと、もう少しゆっくり</summary>
 <p>bi-nafs is-surʕa なら今の速さを保ちます。ʕ は喉の奥を軽く狭めて声を出します。bir-rāḥa šuwayya は速度を落としてほしいとき。ḥ では声を出さず息を通します。</p>
 ${examples([a[6],a[8],a[7],a[9]])}</details>
 <details class="detail"><summary>出典と翻字について</summary>
 <p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 172 の gumla とその複数形、p. 816 の marra と「三回」、pp. 509・935 の「二回」の用例を参照。辞書の marriteen を本教材では marritēn と記します。会話は練習用の作例です。</p>
 <p>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html','029 双数形')} ／ ${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/089.html','089 数詞の名詞修飾用')}</p></details>
 <div class="line">${link('sounds/24','録音を聞いて気づきを尋ねる','textbtn')}${link('sounds/22','単独形と文中の用例','textbtn')}${link('grammar/75','回数と時間','textbtn')}${link('lesson/10/1','語を入れ替える','textbtn')}${link('talk/3','声調と母音長の会話','textbtn')}</div>`
}
function repGrid(n,m){
 const range=k=>Array.from({length:k},(_,i)=>i+1);
 return `<table class="repGrid"><caption>${n}文 × 各${m}回 ＝ 計${n*m}発話</caption><thead><tr><th scope="col">文</th>${range(m).map(i=>`<th scope="col">${i}回目</th>`).join('')}</tr></thead><tbody>${range(n).map(i=>`<tr><th scope="row">${'ABC'[i-1]}</th>${range(m).map(j=>`<td>${'ABC'[i-1]}${j}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function repStart(){
 const rounds=mix(Array.from({length:9},(_,k)=>{
  const who=k%2;
  return {n:1+Math.floor(k/3),m:1+k%3,who,options:mix([6,7,8+who])}
 }));
 return {rounds,at:0,step:0,miss:new Set(),score:[0,0,0]}
}
function repTurn(t){
 const a=t.examples,r=attempt.reps??=repStart(),s=r.rounds[r.at];
 if(!s)return `<div class="result ok"><b>初回正解</b><p>文の数　${r.score[0]} / 9<br>各文の回数　${r.score[1]} / 9<br>速度の依頼　${r.score[2]} / 9</p></div>${btn('repReset','順番を替えてもう一度','outline')}`;
 const {n,m,who,options}=s;
 const title=`<p><b>${r.at+1} / 9　${['何文を頼みましたか？',n+'文です。各文を何回ずつ？','同じ速さを頼む','調査票を確認'][r.step]}</b></p>`;
 const clips=(k,label)=>[false,true].map(slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':label),'soft voice',`data-lat="${esc(a[k].lat)}" data-rate="${slow?0.68:1}" aria-label="${label}${slow?'をゆっくり再生':'を再生'}"`)).join('');
 const pick=(i,label)=>btn(['repRows','repCols','repSpeed'][r.step],label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 if(r.step<2){
  const k=r.step?m+2:n-1;
  return title+`<div class="line">${clips(k,'依頼を聞く')}</div>
  <div class="repPicks">${[0,1,2].map(i=>pick(i,(i+1)+(r.step?'回':'文'))).join('')}</div>
  ${r.miss.size?`<p class="error">${r.step?'kull gumla の後で marra waḥda、marritēn、talat marrāt を聞き分けます。':'gumla waḥda は一文、gumlitēn は二文、talat gumal は三文。'}</p>`:''}
  <details class="detail"><summary>文字でも確認する</summary>${examples([a[k]])}</details>`
 }
 if(r.step===2)return title+repGrid(n,m)+`<p>${who?'女性':'男性'}一人に「同じ速さでお願いします」。</p>
 <div class="rowClips">${options.map((k,i)=>`<div>${clips(k,'候補 '+(i+1))}${pick(i,(i+1)+' を選ぶ')}</div>`).join('')}</div>
 ${r.miss.size?'<p class="error">bi-nafs で始めて、男性には samaḥt、女性には samaḥti で終えます。</p>':''}
 <details class="detail"><summary>候補を文字でも確認する</summary>${examples(options.map(k=>a[k]))}</details>`;
 return title+repGrid(n,m)+`<p>文の数、各文の回数、速さの順にもう一度声に出しましょう。</p>${examples([a[n-1],a[m+2],a[6+who]])}${btn('repNext',r.at===8?'結果を見る':'次の調査票へ','primary')}`
}
function repAction(action,i){
 const t=sounds[idx],r=attempt?.reps;
 if(page!=='sounds'||t?.fieldFocus!=='repetitions'||!r)return;
 const s=r.rounds[r.at];
 if(s&&action===['repRows','repCols','repSpeed'][r.step]&&Number.isInteger(i)&&i>=0&&i<3){
  const target=[s.n-1,s.m-1,s.options.indexOf(6+s.who)][r.step];
  if(i!==target)r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.miss.clear();r.step++}
 }else if(action==='repNext'&&r.step===3){r.at++;r.step=0}
 else if(action==='repReset'&&!s)delete attempt.reps;
 else return;
 stop();
 const el=$('#repTask');el.innerHTML=repTurn(t);
 $(r.step===3?'[data-act="repNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

const takeLabels=['単独形','文中の用例'];
function takeLesson(t){
 const a=t.examples;
 return `<p class="waitSpeaker">協力者からの確認</p>${examples([a[12]])}
 <p>ノビーン語の回答は「語 A」として記録します。ここでは語形や声調を仮定しません。</p>
 <p class="waitSpeaker">宮川先生からの依頼（男性一人に）</p>${examples([a[0]])}
 <p><b>marra</b> の直後が一回目の条件、<b>wi-marra</b> の直後がもう一回の条件です。wi- は「そして」。依頼で挙げた順と録音順が違っても、録れた内容で分類しましょう。</p>
 <div class="earTask"><h3>調査票の空欄を埋める</h3>
 <p>依頼を聞いて、先に挙げた条件を選びます。次に、届いた録音のメモを読み、残る一つだけを頼んでください。</p>
 <div id="takeTask" aria-live="polite">${takeTurn(t)}</div></div>
 <h3>語だけと、文の中を聞き比べる</h3>
 <p><b>li-waḥ-da-ha</b> の ḥ は咽頭を軽く狭める音。小さい ㇵ に母音を足さず d へ。最後の ha は息を通す普通の h です。次の依頼の二つの -ha はどちらも女性名詞 kilma「語」を指します。</p>
 ${examples([a[2]])}
 <p><b>fi gum-la</b> は fi を短く添えます。g はガ行の音。ㇺ で唇を閉じ、舌先を上の歯茎に付けて L の音に移ります。間に「ウ」を入れません。</p>
 ${examples([a[3]])}
 <details class="detail"><summary>相手と順番を替えて頼む</summary>
 <p>動詞は聞き手によって変わります。指している語は同じなので liwaḥdaha はそのままです。marra の ッラ は r を二つ分、続けて発音します。</p>
 ${[0,1,2].map(i=>`<p class="waitSpeaker">${addressWho[i]}に</p>${examples(a.slice(4*i,4*i+2))}`).join('')}</details>
 <details class="detail"><summary>用法と出典</summary><p>Hinds &amp; Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）の gumla（p. 172）、fi-（p. 678）、marra（p. 816）、waḥd（p. 926）と照合。連続した発話を意識し、ここでは前置詞を fi と記します。marra … wi-marra … は別の文脈では「ある時は…、別の時は…」にもなります。</p>
 <p>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/084.html','東京外国語大学・エジプトのアラビア語 084（状況語）')}。会話は調査用の作例です。二つの録音欄は練習用で、実際の音声ファイルは保存しません。</p></details>
 <div class="line">${link('sounds/23','文の数と回数を聞く','textbtn')}${link('sounds/21','相手を替えて練習','textbtn')}${link('grammar/173','依頼を組み立てる','textbtn')}${link('talk/2','島の写真で会話','textbtn')}</div>`
}
function takeStart(){
 const flips=mix([0,1,mix([0,1])[0]]);
 const recorded=flips.flatMap(i=>[i,1-i]);
 const rounds=recorded.map((got,k)=>{
  const base=4*Math.floor(k/2),prompt=base+k%2;
  return {got,prompt,options:mix([base+2,base+3,prompt]),need:base+2+(1-got)}
 });
 return {rounds:mix(rounds),at:0,step:0,miss:new Set(),score:[0,0]}
}
function takeTurn(t){
 const r=attempt.takes??=takeStart(),s=r.rounds[r.at],a=t.examples;
 if(!s)return `<div class="result ok"><b>初回正解</b><p>順番の聞き取り　${r.score[0]} / 6<br>追加の依頼　${r.score[1]} / 6</p></div>${btn('takeReset','もう一度練習','outline')}`;
 const {got,prompt,options,need}=s;
 const listen=(k,label)=>[false,true].map(slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':label),'soft voice',`data-lat="${esc(a[k].lat)}" data-rate="${slow?0.68:1}" aria-label="${label}${slow?'をゆっくり再生':'を再生'}"`)).join('');
 const pick=(i,label)=>btn(r.step?'takeSay':'takeHear',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 const title=`<p><b>${r.at+1} / 6　${['先に挙げたのは？','残り一つを頼むには？','両方の欄が埋まりました'][r.step]}</b></p>`;
 if(!r.step)return title+`<div class="line">${listen(prompt,'依頼')}</div><div class="rowPicks">${takeLabels.map((l,i)=>pick(i,l)).join('')}</div>
 ${r.miss.size?'<p class="error">最初の marra の次で止めるつもりで、liwaḥdaha か fi gumla かを聞きましょう。</p>':''}`;
 const ledger=`<div class="rowLedger">${takeLabels.map((l,i)=>`<div class="${i===got?'':'rowCurrent'}"><small>語 A</small><b>${l}</b><span>${i===got?'収録済み':r.step===1?'未収録':'追加分'}</span></div>`).join('')}</div>`;
 if(r.step===1)return title+`<p>先に頼んだのは${takeLabels[prompt%2]}。${addressWho[Math.floor(prompt/4)]}から届いた録音には、${got?'語 A を含む文':'語 A だけ'}が入っています。</p>${ledger}
 <div class="rowClips">${options.map((k,i)=>`<div>${listen(k,'候補 '+(i+1))}${pick(i,(i+1)+' を選ぶ')}</div>`).join('')}</div>
 ${r.miss.size?'<p class="error">両方を頼む必要はありません。未収録の条件だけが聞こえる候補を探してください。</p>':''}
 <details class="detail"><summary>候補を文字でも確認する</summary>${examples(options.map(i=>a[i]))}</details>`;
 return title+ledger+`<p class="waitSpeaker">最初の依頼</p>${examples([a[prompt]])}
 <p class="waitSpeaker">追加の依頼　${takeLabels[1-got]}だけ</p>${examples([a[need]])}
 ${btn('takeNext',r.at===5?'結果を見る':'次の録音へ','primary')}`
}
function takeAction(action,i){
 const t=sounds[idx],r=attempt?.takes;
 if(page!=='sounds'||t?.fieldFocus!=='takes'||!r)return;
 const s=r.rounds[r.at];
 if(s&&action===['takeHear','takeSay'][r.step]&&Number.isInteger(i)&&i>=0&&i<(r.step?3:2)){
  if(r.step?s.options[i]!==s.need:i!==s.prompt%2)r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.miss.clear();r.step++}
 }else if(action==='takeNext'&&r.step===2){r.at++;r.step=0}
 else if(action==='takeReset'&&!s)delete attempt.takes;
 else return;
 stop();
 const el=$('#takeTask');el.innerHTML=takeTurn(t);
 $(r.step===2?'[data-act="takeNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

const addressWho=['男性一人','女性一人','二人以上'];
const addressAccent=['ti-<b>ʔūl</b>','ti-<b>ʔū</b>-li','ti-<b>ʔū</b>-lu','ti-<b>ʔul</b>-ha','ti-ʔu-<b>lī</b>-ha','ti-ʔu-<b>lū</b>-ha'];
function addressLesson(t){
 return `<p class="waitSpeaker">聞くのは宮川先生の依頼です。音声はカイロ口語。調査対象のノビーン語は「語 A」として扱い、発音は協力者に確認します。</p>
 <h3>同じ人に、二通りで頼む</h3>
 <p>調査票の語 A をはっきり示すときは il-kilma。どの語か共有できたら、動詞の末尾で -ha「それを」と受けます。太字が強勢のある音節です。</p>
 <div id="addressCompare">${addressCompare(t,0)}</div>
 <div class="earTask"><h3>声を聞いて、相手を替える</h3>
 <p>依頼の相手を聞き分けます。次に、別の相手への言い方を声に出し、使った動詞を選んでください。</p>
 <div id="addressTask" aria-live="polite">${addressTurn(t)}</div></div>
 <details class="detail"><summary>音の手がかりと照合資料</summary>
 <p>ʔ は声門を一度閉じる音。ㇽ は舌先を上の歯茎に付け、母音を足さない l です。tiʔulha では l から h へ直接移ります。-ha の h は喉を強く狭める ḥ と区別します。</p>
 <p>例文は活用表と母音の規則を組み合わせた調査用の作例です。ここでは語を区切って il-kilma と読みます。母音の後でつなげると、冠詞の i が落ちて l-kilma と聞こえます。</p>
 <ul><li>Woidich &amp; Heinen-Nasr, <i>Kullu Tamām!</i> 第III・VII・VIII課（接尾辞、依頼、母音長）</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/023.html','東京外国語大学・エジプトのアラビア語 023（接尾代名詞）')}</li>
 <li>${ext('https://resources.lingualism.com/wp-content/uploads/Egyptian-Arabic-Pronunciation-Linguallism.pdf#page=4','Lingualism, Egyptian Arabic Pronunciation, pp. 4–5（母音の交替）')}</li>
 <li>${ext('https://en.wiktionary.org/wiki/قال#Egyptian_Arabic','Wiktionary・「言う」のエジプト口語活用表（補助資料）')}</li></ul></details>
 <div class="line">${link('sounds/22','単独形と文中の用例を頼む','textbtn')}${link('sounds/20','どの語か確かめる','textbtn')}${link('grammar/5','mumkin で頼む','textbtn')}${link('grammar/166','別の語も頼む','textbtn')}</div>`
}
function addressCompare(t,i){
 const a=t.examples;
 const note=['l と h が並ぶ前で ū が短くなります。強勢のある ʔul は短いまま、舌先を l で止めます。','女性一人への -i が -ha の前で長くなり、強勢が lī に移ります。最初の ū は短くなります。','複数への -u が -ha の前で長くなり、強勢が lū に移ります。最初の ū は短くなります。'][i];
 return `<div class="line">${addressWho.map((w,k)=>btn('addressCompare',w,k===i?'primary':'outline',`data-i="${k}" aria-pressed="${k===i}"`)).join('')}</div>
 <div aria-live="polite">${[i,i+3].map(k=>`<p class="waitSpeaker">${k<3?'その語を':'それを'}　${addressAccent[k]}</p>${examples([a[k]])}`).join('')}
 <p>${note}</p></div>`
}
function addressTurn(t){
 const r=attempt.address??={order:mix([0,1,2,3,4,5]),at:0,step:0,miss:new Set(),score:[0,0]},k=r.order[r.at],a=t.examples;
 if(k==null)return `<div class="result ok"><b>初回正解</b><p>聞き分け　${r.score[0]} / 6<br>言い換え　${r.score[1]} / 6</p></div>${btn('addressReset','順番を替えてもう一度','outline')}`;
 const title=`<p><b>${r.at+1} / 6　${['誰に頼んでいますか？','同じ語を別の人に頼む','動詞の音を聞き比べる'][r.step]}</b></p>`;
 const play=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'依頼を聞く'),'soft voice',`data-lat="${esc(a[k].lat)}" data-rate="${slow?0.68:1}"`);
 const pick=(i,label)=>btn(r.step?'addressSay':'addressHear',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 const listen=`<div class="line">${play(false)}${play(true)}</div>`;
 if(!r.step)return title+listen+`<div class="choices">${addressWho.map((w,i)=>pick(i,w)).join('')}</div>${r.miss.size?'<p class="error">l で止まるか、l の後に i 系か u 系の母音が聞こえるか、もう一度聞きましょう。</p>':''}`;
 const target=r.target;
 if(r.step===1)return title+`<p>今の相手は${addressWho[k%3]}。次は <b>${addressWho[target%3]}</b> に、${target<3?'il-kilma「その語」を明示して':'-ha「それを」を使って'}頼みましょう。</p>
 <div class="choices">${r.choices.map((v,i)=>pick(i,esc(a[v].lat.split(' ')[1]))).join('')}</div>
 ${r.miss.size?'<p class="error">聞き手に合わせるのは l の直後です。-ha は「語」を指します。</p>':''}`;
 return title+`<div class="result ok"><b>${addressWho[k%3]} → ${addressWho[target%3]}</b><p>${addressAccent[k]} → ${addressAccent[target]}</p></div>
 ${examples([a[k],a[target]])}${btn('addressNext',r.at===5?'結果を見る':'次の依頼へ','primary')}`
}
function addressAction(action,i){
 const t=sounds[idx],r=attempt?.address;
 if(page!=='sounds'||t?.fieldFocus!=='address'||!r)return;
 const k=r.order[r.at],valid=Number.isInteger(i)&&i>=0&&i<3;
 if(action==='addressCompare'&&valid){
  stop();const box=$('#addressCompare');box.innerHTML=addressCompare(t,i);
  $('[aria-pressed="true"]',box)?.focus({preventScroll:true});return
 }
 if(k!=null&&action===['addressHear','addressSay'][r.step]&&valid){
  if(r.step?r.choices[i]!==r.target:i!==k%3)r.miss.add(i);
  else{
   if(!r.step){
    const base=k<3?3:0;
    r.target=base+(k+(k<3?1:2))%3;r.choices=mix([base,base+1,base+2])
   }
   if(!r.miss.size)r.score[r.step]++;
   r.miss.clear();r.step++
  }
 }else if(action==='addressNext'&&r.step===2){r.at++;r.step=0}
 else if(action==='addressReset'&&k==null)delete attempt.address;
 else return;
 stop();const el=$('#addressTask');el.innerHTML=addressTurn(t);
 $(r.step===2?'[data-act="addressNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

const rowRequests=[
 ['順番を明示して、最初の語を頼む','一番目を指定','l-ūla は kilma に合わせた女性形です。'],
 ['順番を明示して、二番目の語を頼む','二番目を指定','il-kilma t-tānya は二語とも定形。ここでは二番目の語を指します。'],
 ['今特定した語を、番号を言わずにもう一度頼む','同じ行に発話を追加','il-kilma は今の語です。tāni は「言う」という動作を繰り返す副詞です。'],
 ['番号を指定せず、別の語を一つ頼む','新しい行を用意','kilma tānya はこの依頼では「別の語」。実際にどの語が出るかは返事を待ちます。']
];
function rowLesson(t){
 const a=t.examples;
 return `<h3>調査票のどの行に書く？</h3>
 <p>ノビーン語の語彙調査で二つの語を順に聞きました。A・B は調査票の仮ラベルです。ここで再生するのは調査に使うカイロ口語だけで、ノビーン語の語形や録音は含みません。</p>
 <p class="waitSpeaker">宮川先生　どちらを指しているか確かめる</p>${examples(a.slice(0,2))}
 <div class="earTask"><h3>聞き取って、次の依頼を選ぶ</h3>
 <p>最初に協力者の返事を聞き、該当する行を選びます。次に、目的に合う宮川先生の一言を音声で選びましょう。各場面で発話の順番を確認してください。</p>
 <div id="rowTask" aria-live="polite">${rowTurn(t)}</div></div>
 <h3>語末を聞いてから、定冠詞を確認</h3>
 <p>男性一人への依頼を比べます。tāni のニは i で終わります。tānya の「ンヤ」は舌先を n に付けたら、間に母音を入れずに ya へ移ります。</p>
 ${[2,3,1].map(i=>`<p class="waitSpeaker">${rowRequests[i][1]}</p>${examples([a[6+i]])}`).join('')}
 <p>t-tānya の最初の ㇳ は、舌先で一度閉じたまま少し長く待つ合図です。定冠詞の l が t に同化します。定形でも文脈によって「もう一方」を指すので、順番を共有しておきます。</p>
 <details class="detail"><summary>「その語」を -ha で受ける</summary>${examples([a[14]])}
 <p>-ha は女性名詞 kilma を受ける「それを」です。話し相手は男性一人。女性に頼むときの tiʔūli の -i とは役割が違います。</p></details>
 <details class="detail"><summary>女性一人に頼む四つの言い方</summary>${examples(a.slice(10,14))}<p>tiʔūl が tiʔūli に変わります。語の順番を言うときの形は、話し相手にかかわらず女性名詞 kilma に合わせます。</p></details>
 <details class="detail"><summary>練習用の作例と照合資料</summary><p>転写は本教材の方式です。定冠詞が先行母音に続くときは、例文中で l- や t- と表します。</p><ul>
 <li>${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=82','Lisaan Masry・序数表と女性名詞の用例')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html','東京外国語大学・エジプトのアラビア語 037（定名詞と修飾語）')}</li>
 <li>Hinds &amp; Badawi, A Dictionary of Egyptian Arabic, p. 140, tāni（序数・別の・再び）</li>
 <li>${ext('https://mywce.org/egyptian-dialect/Basic_Egyptian_Dialect_Revised_2026.pdf#page=7','Basic Egyptian Dialect・再発話の依頼')}</li></ul></details>
 <div class="line">${link('sounds/21','相手を替えて頼む','textbtn')}${link('sounds/19','「どの」の使い方','textbtn')}${link('grammar/71','序数を組み立てる','textbtn')}${link('grammar/164','候補を絞る','textbtn')}${link('grammar/166','別の語を頼む','textbtn')}</div>`
}
function rowStart(){
 const rounds=[],orders=mix([0,1,0,1,0,1,0,1]);
 for(let who=0;who<2;who++)for(let goal=0;goal<4;goal++){
  const pos=goal<2?1-goal:who===0?goal-2:3-goal;
  const order=orders.pop()?['A','B']:['B','A'];
  rounds.push({who,goal,pos,order,reply:2+pos+2*((goal+who)%2),choices:mix([1-pos,2,3])})
 }
 return {rounds:mix(rounds),at:0,step:0,miss:new Set(),score:[0,0]}
}
function rowTurn(t){
 const r=attempt.elicit??=rowStart(),s=r.rounds[r.at],a=t.examples;
 if(!s)return `<div class="result ok"><b>初回正解</b><p>語の特定　${r.score[0]} / 8<br>依頼の選択　${r.score[1]} / 8</p></div>${btn('rowReset','順番を替えてもう一度','outline')}`;
 const {who,goal,pos,order,reply,choices}=s,base=6+4*who;
 const title=`<p><b>${r.at+1} / 8　${['協力者が指した語は？','どの依頼を使う？','調査票を確認'][r.step]}</b></p>`;
 const board=`<div class="rowLedger">${order.map((x,i)=>`<div class="${r.step&&pos===i?'rowCurrent':''}"><small>${i+1}番目</small><b>語 ${x}</b>${r.step&&pos===i?'<span>話題の語</span>':''}</div>`).join('')}</div>`;
 const playRow=(clip,slow,label)=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':label),'soft voice',`data-lat="${esc(clip.lat)}" data-rate="${slow?0.68:1}" aria-label="${label}${slow?'（ゆっくり）':''}"`);
 const pair=(c,label)=>playRow(c,false,label)+playRow(c,true,label);
 const pick=(i,label)=>btn(r.step?'rowSay':'rowHear',label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 if(!r.step)return title+board+`<div class="line">${pair(a[reply],'返事を聞く')}</div>
 <div class="rowPicks">${order.map((x,i)=>pick(i,'語 '+x)).join('')}</div>${r.miss.size?'<p class="error">ūla は最初、tānya は二番目。今回はどちらのラベルが先に並んでいますか？</p>':''}`;
 const request=`<p class="waitSpeaker">${who?'女性':'男性'}一人に、${rowRequests[goal][0]}</p>`;
 if(r.step===1)return title+board+request+`<div class="rowClips">${choices.map((k,i)=>`<div>${pair(a[base+k],'候補 '+(i+1))}${pick(i,(i+1)+' を選ぶ')}</div>`).join('')}</div>
 ${r.miss.size?'<p class="error">語の前の il- と、最後が ni か nya かを組み合わせて聞いてみましょう。</p>':''}
 <details class="detail"><summary>文字を見て聞き比べる</summary>${choices.map((k,i)=>`<b>候補 ${i+1}</b>${examples([a[base+k]])}`).join('')}</details>`;
 const note=goal===3?'別の語のために空行を用意。まだ語の内容は未確定です。':goal===2?'語 '+order[pos]+' の行に、次の発話欄を用意します。':'語 '+order[goal]+' の行を指定しました。';
 return title+board+`<div class="result ok"><b>${note}</b><p>${rowRequests[goal][2]}</p></div>
 <p class="waitSpeaker">協力者の返事</p>${examples([a[reply]])}${request}${examples([a[base+goal]])}
 ${btn('rowNext',r.at===7?'結果を見る':'次の組へ')}`
}
function rowAction(action,i){
 const t=sounds[idx],r=attempt?.elicit;
 if(page!=='sounds'||t?.fieldFocus!=='elicitation'||!r)return;
 const s=r.rounds[r.at];
 if(s&&action===['rowHear','rowSay'][r.step]&&Number.isInteger(i)&&i>=0&&i<(r.step?3:2)){
  if(r.step?s.choices[i]!==s.goal:i!==s.pos)r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.miss.clear();r.step++}
 }else if(action==='rowNext'&&r.step===2){r.at++;r.step=0}
 else if(action==='rowReset'&&!s)delete attempt.elicit;
 else return;
 stop();
 const el=$('#rowTask');el.innerHTML=rowTurn(t);
 $(r.step===2?'[data-act="rowNext"]':'button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

function gateLesson(t){
 const a=t.examples;
 return `<h3>入口は二つ。どちらで待つ？</h3>
 <p>ノビーン語調査の再訪前、協力者と同じ駅の正面を外から見ています。ここでの打ち合わせはカイロ口語です。</p>
 ${examples([a[0]])}
 <p>「どの」は名詞の直前に置きます。入口を選んでほしいので、madḫal に定冠詞を付けずに尋ねます。</p>
 <div class="earTask"><h3>聞き取って、待つ場所を決める</h3>
 <p>それぞれ別の駅を想定した練習です。左右や目印がわかれば入口を選び、まだ一つに絞れなければ聞き返してください。</p>
 <div id="gateTask" aria-live="polite">${gateTurn(t)}</div></div>
 <h3>駅から調査机へ　名詞を入れ替える</h3>
 <p>候補が駅なら maḥaṭṭa、ノビーン語の調査票に並ぶ単語なら kilma。二つの質問自体はどちらもエジプト・アラビア語です。</p>
 ${examples(a.slice(2,4))}
 <details class="detail"><summary>anhi と anhu の両方を聞く</summary>
 <p>男性名詞に anhu、女性名詞に anhi を使い分ける言い方と、男性名詞にも anhi を使う言い方があります。男性名詞 madḫal で聞き比べてください。ここでは先に習った anhi で練習します。</p>
 ${examples(a.slice(0,2))}</details>
 <details class="detail"><summary>「右のほう？　左のほう？」と候補を示す</summary>
 ${examples([a[14]])}
 <p>illi はここでは「〜のほう」。二つの候補を walla「それとも」でつなぎます。右の l-yamīn では定冠詞の l が残り、左の š-šimāl では次の š に同化します。小さいㇱで息を止めず、シまで摩擦を長く続けます。</p>
 ${examples([a[11],a[10]])}</details>
 <details class="detail"><summary>目印を聞く　銀行とホテル</summary>
 <p>il-madḫal「その入口」の後に illi を置き、どの入口かを説明します。il-bank は最後の ㇰ で舌の奥を閉じ、il-funduʔ は声門で切ります。</p>
 ${examples(a.slice(8,10))}</details>
 <details class="detail"><summary>作例と照合した資料</summary><p>架空の配置を使ったカイロ口語の作例と合成音声です。ノビーン語の発話や現地録音は含みません。転写は教材の表記にそろえ、右は yamīn を採用しました。yimīn という発音もあります。</p>
 <ul><li>${ext('https://www.egypt.edu/pdf/arabe/lexiquextrait.pdf#page=12','Zaza-Gain &amp; Cabon・エジプト口語アラビア語仏語辞典抜粋（anhu と anhi）')}</li>
 <li>${ext('https://www.getyallamasry.com/lessons/alexandria/the-train','Yalla Masry・anhi と無冠詞の名詞')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html','東京外国語大学・エジプトのアラビア語 037（定名詞の修飾と関係詞）')}</li>
 <li>${ext('https://yaanieh.com/topic/city/','Yaani Eh・左右の表現')} ／ ${ext('https://www.lisaanmasry.org/online/thesaurus.php?cat=501&language=MS','Lisaan Masry・左と北の対照')} ／ ${ext('https://products.innovativelanguage.com/books/findaway_PDFs/Arabic/arabic_egyptian_survival_phrases_2_audiobook.pdf#page=36','Asking Directions・yamīn の例')}</li></ul></details>
 <div class="line">${link('sounds/20','調査票で「どの語？」を練習','textbtn')}${link('sounds/18','駅での待ち合わせ','textbtn')}${link('grammar/127','どの路線・どの駅か','textbtn')}${link('grammar/164','どれが言いやすいか','textbtn')}</div>`
}
function gateStart(){
 // Each direction and each landmark occurs both directly and after clarification.
 const flip=mix([0,1])[0];
 const order=mix(Array.from({length:8},(_,n)=>{
  const clue=n%4,ask=n>=4,bank=(flip+Number(ask)+Number(clue>=2))%2;
  return {clue,ask,bank,side:clue<2?clue:clue===2?bank:1-bank,first:ask?4+n%2:6+clue}
 }));
 return {order,at:0,step:0,miss:new Set(),score:[0,0,0],questions:mix([0,2,3])}
}
function gateTurn(t){
 const r=attempt.gate??=gateStart(),s=r.order[r.at],a=t.examples;
 if(!s)return `<div class="result ok"><b>初回正解</b><p>最初の判断　${r.score[0]} / 8<br>聞き返し　${r.score[1]} / 4<br>返事の聞き取り　${r.score[2]} / 4</p></div>${btn('gateReset','もう一度練習する','outline')}`;
 const title=`<p><b>${r.at+1} / 8　${['どこで待ちますか？','どの質問で絞りますか？','聞き返した後の返事は？','調査ノート'][r.step]}</b></p>`;
 const sides=['左','右'],marks=s.bank?['ホテル','銀行']:['銀行','ホテル'];
 const memo=`<div class="stationMemo">明日　08:30　<b>${r.step===3?sides[s.side]+'の入口（'+marks[s.side]+'の隣）':'入口は未確定'}</b></div>`;
 const first=examples([a[s.first]]);
 if(r.step===3){
  const clue=['šimāl は左','yamīn は右','il-bank は銀行','il-funduʔ はホテル'][s.clue];
  return title+memo+`<p>${clue}。この図では${marks[s.side]}の隣が${sides[s.side]}の入口です。</p>
  <p class="waitSpeaker">協力者</p>${first}${s.ask?`<p class="waitSpeaker">宮川先生</p>${examples([a[0]])}<p class="waitSpeaker">協力者</p>${examples([a[10+s.clue]])}`:''}
  ${btn('gateNext',r.at===7?'結果を見る':'次の駅へ')}`
 }
 const pick=(i,label)=>btn(['gatePick','gateAsk','gateFinish'][r.step],label,'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`);
 if(r.step===1)return title+memo+first+`<p>どちらの入口にも当てはまります。入口だけを尋ねましょう。</p>
 <div class="choices">${r.questions.map(i=>pick(i,lineWords(a[i],'choicewords',false,true))).join('')}</div>${r.miss.size?'<p class="error">駅は maḥaṭṭa、単語は kilma。入口は madḫal です。</p>':''}`;
 const clip=a[r.step===2?10+s.clue:s.first];
 const playCue=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'協力者の声を聞く'),'soft voice',`data-lat="${esc(clip.lat)}" data-rate="${slow?0.68:1}"`);
 const hint=s.ask&&!r.step?'「入口」の後に説明が続きましたか？　二つとも候補に残るときは聞き返します。':'長い īn と āl、あるいは銀行とホテルのどちらかを聞き取って、もう一度図を見てください。';
 return title+memo+(r.step===2?`<p class="waitSpeaker">宮川先生</p>${examples([a[0]])}`:'')+`
 <div class="line gatePlay">${playCue(false)}${playCue(true)}</div>
 <div class="gateMap" dir="ltr" role="group" aria-label="駅の外から正面を見た図">
 ${sides.map((side,i)=>pick(i,`<span>${marks[i]}</span><b>${side}の入口</b>`)).join('')}
 ${r.step===0?pick(2,'まだ決めずに聞き返す'):''}</div>
 ${r.miss.size?`<p class="error">${hint}</p>`:''}`
}
function gateAction(action,i){
 const t=sounds[idx],r=attempt?.gate;
 if(page!=='sounds'||t?.fieldFocus!=='gate'||!r)return;
 const s=r.order[r.at];
 if(s&&action===['gatePick','gateAsk','gateFinish'][r.step]&&[[0,1,2],r.questions,[0,1]][r.step].includes(i)){
  const goal=r.step===1?0:r.step===0&&s.ask?2:s.side;
  if(i!==goal)r.miss.add(i);
  else{
   if(!r.miss.size)r.score[r.step]++;
   r.miss.clear();r.step=s.ask?r.step+1:3
  }
 }else if(action==='gateNext'&&r.step===3){r.step=0;r.at++;r.questions=mix([0,2,3])}
 else if(action==='gateReset'&&!s)delete attempt.gate;
 else return;
 stop();
 const el=$('#gateTask');el.innerHTML=gateTurn(t);
 $('.gatePlay button,.choices button:not(:disabled),[data-act="gateNext"],[data-act="gateReset"]',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

const stationNames=['駅の前','駅の中','入口の横','出口の横'];
const stationHints=[
 'ʔuddām は最初に声門を閉じ、dd を長く保ちます。続く駅を目印に、その前で待ちます。',
 'guwwa は g で始まり、唇を丸めて ww を長く。駅の建物の内側です。',
 'gamb の後に madḫal。ḫ の前で d が聞こえ、最後は舌先を付ける l です。',
 'gamb の後に maḫrag。ma のすぐ後が ḫ で、最後は舌の奥を閉じる g です。'
];
const stationRounds=[[0,1],[1,0],[2,3],[3,2],[0,0],[3,3],[1,1],[2,2]];
function stationLesson(t){
 const a=t.examples;
 return `<h3>再訪の時刻は明朝8時半。場所は？</h3>
 <p>ノビーン語の調査を再開する前に、協力者と駅で落ち合います。二人が打ち合わせに使うのはエジプト・アラビア語（カイロ口語）です。</p>
 <p class="waitSpeaker">宮川先生</p>${examples([a[0]])}
 <div class="earTask"><h3>見取り図で集合場所を選ぶ</h3>
 <p>まず、宮川先生が復唱した場所を選びます。次に、協力者の返事を聞いて場所を確定します。合っていたら同じ場所をもう一度選びましょう。</p>
 <div id="stationTask" aria-live="polite">${stationTurn(t)}</div></div>
 <h3>場所を伝える二つの組み立て方</h3>
 <p>「駅」を残して、その前を ʔuddām「前で」から guwwa「中で」に替えます。今度は gamb「横で」を残して、後ろの目印を入口から出口に替えてみましょう。</p>
 ${examples(a.slice(13))}
 <details class="detail"><summary>耳と口で確かめる　ㇺ と小さいブ</summary>
 <p>gamb は <span class="ik">${Kana.html("gamb")}</span>。ㇺ で唇を閉じて鼻に響かせ、唇を閉じたまま鼻への息を止めて b に移ります。小さいブの後にウを足しません。綴りの ن が次の ب に引かれ、発音では m に近づきます。</p>
 <p>駅の maḥaṭṭa の ḥ は喉で息をこすります。入口と出口の ḫ はドイツ語 Bach の ch を思い出して、舌の奥で摩擦を作ります。小さいドは d の閉鎖だけ。ṭṭ は一度の閉鎖を長めに保ちます。</p></details>
 <details class="detail"><summary>作例と照合した資料</summary><p>練習用の見取り図とカイロ口語の作例です。入口と出口の配置は架空です。ノビーン語の発話や実地録音は含みません。転写は本教材の方式です。</p>
 <ul><li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/instances/001.html','東京外国語大学・エジプトのアラビア語 001「駅前」の例文')}</li>
 <li>${ext('https://www.lisaanmasry.org/grammar/prepositions.html','Lisaan Masry・Prepositions（横と中）')}</li>
 <li>Jane Wightwick &amp; Mahmoud Gaafar, Colloquial Arabic of Egypt, madkhal と makhrag の語彙解説</li>
 <li>${ext('https://elon.io/grammar/egyptian-arabic/word-formation/prefix-ma','Elon.io・場所を表す名詞と入口の横の用例')}</li></ul></details>
 <div class="line">${link('sounds/19','どの入口ですか？','textbtn')}${link('sounds/17','時刻を聞く','textbtn')}${link('grammar/36','空間を示す語','textbtn')}${link('lesson/7/6','待ち合わせの問いに戻る','textbtn')}</div>`
}
function stationTurn(t){
 const r=attempt.station??={order:mix(stationRounds.map((_,i)=>i)),at:0,step:0,miss:new Set(),score:[0,0]};
 const pair=stationRounds[r.order[r.at]];
 if(!pair)return `<div class="result ok"><b>初回正解</b><p>復唱　${r.score[0]} / 8　　確定　${r.score[1]} / 8</p></div>${btn('stationReset','順番を替えてもう一度','outline')}`;
 const [first,last]=pair,a=t.examples,ask=a[1+first],reply=a[(first===last?9:5)+last],clip=r.step?reply:ask;
 const title=`<p><b>${r.at+1} / 8　${['宮川先生の復唱は？','協力者の返事を聞いて確定','調査ノートを確認'][r.step]}</b></p>`;
 const memo=`<div class="stationMemo">明日　08:30　<b>${r.step===0?'場所未定':r.step===1?'仮記入　'+stationNames[first]:stationNames[last]}</b></div>`;
 if(r.step===2)return title+memo+`<p>${first===last?'aywa で確認できました。場所はそのままです。':'laʔ で訂正されました。'+stationNames[first]+' から '+stationNames[last]+' に直します。'}${stationHints[last]}</p>
 <p class="waitSpeaker">宮川先生の復唱</p>${examples([ask])}<p class="waitSpeaker">協力者の返事</p>${examples([reply])}
 ${btn('stationNext',r.at===7?'結果を見る':'次の場面へ')}`;
 const playClip=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':r.step?'返事を聞く':'復唱を聞く'),'soft voice',`data-lat="${esc(clip.lat)}" data-rate="${slow?0.68:1}"`);
 const pins=[1,2,3,0].map(i=>btn(r.step?'stationWrite':'stationHear',stationNames[i],'choice',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('');
 const hint=r.step?'aywa ならそのまま。laʔ ならその後の場所を聞き直します。':'最初の音に注目。ʔuddām なら前、guwwa なら中。gamb なら次の語の最後が l か g かを聞きます。';
 return title+memo+`<div class="line stationPlay">${playClip(false)}${playClip(true)}</div>
 <div class="stationMap" role="group" aria-label="練習用の駅の見取り図">${pins}</div>
 ${r.miss.size?`<p class="error">${hint}</p>`:''}`
}
function stationAction(action,i){
 const t=sounds[idx],r=attempt?.station;
 if(page!=='sounds'||t?.fieldFocus!=='station'||!r)return;
 const pair=stationRounds[r.order[r.at]];
 if(pair&&action===['stationHear','stationWrite'][r.step]&&stationNames[i]){
  if(i!==pair[r.step])r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='stationNext'&&r.step===2){r.step=0;r.at++}
 else if(action==='stationReset'&&!pair)delete attempt.station;
 else return;
 stop();
 const el=$('#stationTask');el.innerHTML=stationTurn(t);
 const focus=$('.stationPlay button,[data-act="stationNext"],[data-act="stationReset"]',el);
 focus?.focus({preventScroll:true});el.scrollIntoView({block:el.getBoundingClientRect?.().height>window.innerHeight?'start':'nearest'})
}

const clockCases=[
 {time:465,ask:5,reply:6,final:465,other:495,why:'illa で8時から15分戻します。朝とわかったので、07:45 と記入します。'},
 {time:480,ask:5,reply:7,final:1200,other:510,why:'tamānya で止まったら8時ちょうど。夜の8時は、24時間表記で20:00 です。'},
 {time:495,ask:8,reply:9,final:1215,other:465,why:'訂正されたのは朝か夜かだけです。wi-rubʕ の15分は残し、08:15 を20:15 に直します。'},
 {time:510,ask:10,reply:11,final:510,other:480,why:'復唱で抜けた wi-nuṣṣ「と半分」を戻します。朝のままで、08:00 を08:30 に直します。'}
];
const clockLabel=m=>pad(Math.floor(m/60))+':'+pad(m%60);
function clockFace(m){
 const hand=(len,angle,width,color)=>`<path d="M50 50v-${len}" transform="rotate(${angle} 50 50)" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
 return `<div class="fieldClock"><svg aria-hidden="true" viewBox="0 0 100 100" width="72" height="72">
 <circle cx="50" cy="50" r="47" fill="white" stroke="currentColor" stroke-width="2"/>
 ${Array.from({length:12},(_,n)=>`<path d="M50 6v${n%3?4:8}" transform="rotate(${n*30} 50 50)" stroke="currentColor" stroke-width="${n%3?2:3}"/>`).join('')}
 ${hand(23,m%720/2,6,'currentColor')}${hand(36,m%60*6,4,'#ab4b2d')}<circle cx="50" cy="50" r="4" fill="currentColor"/></svg><b>${clockLabel(m)}</b></div>`
}
function clockLesson(t){
 const a=t.examples;
 return `<h3>再訪の約束を取る</h3>
 <p>ノビーン語の調査を明日も続けることになりました。ここでの相談はすべてエジプト・アラビア語（カイロ口語）です。</p>
 <p class="waitSpeaker">宮川先生</p>${examples([a[0]])}
 <div class="earTask"><h3>調査ノートに何時と書く？</h3>
 <p>まず時刻を聞きます。次に、聞き返しや復唱に対する返事を聞いて、24時間表記で記録しましょう。</p>
 <div id="clockTask" aria-live="polite">${clockTurn(t)}</div></div>
 <h3>「四分の一」と「半分」の語末</h3>
 <p>rubʕ の小さい「ブ」は唇を閉じる合図。ウを足さず、声を保って喉を狭めて ʕ へ。nuṣṣ では舌の奥を引き、ṣ の摩擦を長く続けます。合成音の ṣ と s の差は近似です。</p>
 <details class="detail"><summary>時計と音を比べる　15分前・定時・15分後・半</summary>
 ${clockCases.map((c,k)=>clockFace(c.time)+examples([a[k+1]])).join('')}</details>
 <details class="detail"><summary>朝か夜かを聞き返す</summary>
 <p>walla は二つの選択肢の間に置きます。bil-lēl は「夜に」。午後全般を表す語ではありません。iṣ-ṣubḥ の最後の ḥ は声を出さず、喉を狭めて息を通します。</p>
 ${examples(a.slice(5,8))}</details>
 <details class="detail"><summary>作例と照合した資料</summary>
 <p>調査日程を相談するための作例と合成音声です。ノビーン語の実例や現地録音は含みません。転写は本教材の方式にそろえました。</p>
 <ul><li>${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=101','Lisaan Masry・Time（8時15分前）')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/094.html','東京外国語大学・エジプトのアラビア語 094（時刻）')}</li>
 <li>${ext('https://www.getyallamasry.com/lessons/taxi-metro/time','Yalla Masry・15分過ぎと15分前')}</li>
 <li>${ext('https://vle.pce.edu.bt/pluginfile.php/32283/mod_page/content/8/From%20MSA%20to%20CA-%20A%20Beginners%20Guide%20for%20Transitioning%20into%20Colloqu.pdf#page=34','Lina Gomaa, From MSA to CA, p. 34（朝と夜）')}</li></ul></details>
 <div class="line">${link('sounds/16','日程の相談に戻る','textbtn')}${link('grammar/72','時計の言い方','textbtn')}${link('grammar/77','選択疑問文','textbtn')}${link('sounds/18','集合場所を聞き取る','textbtn')}${link('lesson/7/6','集合場所を聞く','textbtn')}</div>`
}
function clockTurn(t){
 const r=attempt.clock??={order:mix([0,1,2,3]),at:0,step:0,miss:new Set(),score:[0,0]};
 const k=r.order[r.at],a=t.examples,c=clockCases[k];
 if(!c)return `<div class="result ok"><b>初回正解</b><p>時刻の聞き取り　${r.score[0]} / 4　　記録　${r.score[1]} / 4</p></div>${btn('clockReset','順番を替えてもう一度','outline')}`;
 const title=`<p><b>${r.at+1} / 4　${['聞こえた時刻は？','最後の返事を聞いて記録','記録を確認'][r.step]}</b></p>`;
 const transcript=r.step?`<p class="waitSpeaker">協力者</p>${examples([a[k+1]])}<p class="waitSpeaker">宮川先生の${c.ask===5?'聞き返し':'復唱'}</p>${examples([a[c.ask]])}`:'';
 if(r.step===2)return title+transcript+`<p class="waitSpeaker">協力者の返事</p>${examples([a[c.reply]])}<div class="result ok"><b>調査ノート　明日</b>${clockFace(c.final)}<p>${c.why}</p></div>${btn('clockNext',r.at===3?'結果を見る':'次の場面へ')}`;
 const clip=a[r.step?c.reply:k+1];
 const playReply=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'返事を聞く'),'soft voice',`data-lat="${esc(clip.lat)}" data-rate="${slow?0.68:1}"`);
 const times=r.step?[c.time,c.other,c.time+720,c.other+720].sort((a,b)=>a-b):clockCases.map(x=>x.time);
 const choices=times.map(m=>btn(r.step?'clockWrite':'clockHear',clockLabel(m),'choice',`data-i="${m}" ${r.miss.has(m)?'disabled':''}`)).join('');
 const hint=r.step?'朝か夜かを聞きます。laʔ が聞こえたら、その後の訂正を優先しましょう。':'8の後をもう一度。何も続かないか、illa で戻るか、wi- で進むかを聞きます。';
 return title+transcript+`<p class="waitSpeaker">協力者の返事</p><div class="line clockPlay">${playReply(false)}${playReply(true)}</div><div class="choices">${choices}</div>${r.miss.size?`<p class="error">${hint}</p>`:''}`
}
function clockAction(action,i){
 const t=sounds[idx],r=attempt?.clock;
 if(page!=='sounds'||t?.fieldFocus!=='clock'||!r)return;
 const c=clockCases[r.order[r.at]];
 if(c&&action===['clockHear','clockWrite'][r.step]){
  if(i!==(r.step?c.final:c.time))r.miss.add(i);
  else{if(!r.miss.size)r.score[r.step]++;r.step++;r.miss.clear()}
 }else if(action==='clockNext'&&r.step===2){r.at++;r.step=0}
 else if(action==='clockReset'&&!c)delete attempt.clock;
 else return;
 stop();
 const el=$('#clockTask');el.innerHTML=clockTurn(t);
 const focus=$('.clockPlay button,[data-act="clockNext"],[data-act="clockReset"]',el);
 focus?.focus({preventScroll:true});(r.miss.size?focus:el)?.scrollIntoView({block:'nearest'})
}


const visitCases=[
 {day:'明日なら都合がつく',ear:'yinfaʕ の最後を聞きます。喉を狭めた ʕ で終わるか、さらに ㇱ が続くか。',say:'明日でよいので、残る空欄は時刻です。',memo:'日付　明日　／　時刻　返事を待つ',why:'is-sāʕa kām は「何時」。ここでは先頭の bukra で、明日の何時かを尋ねています。'},
 {day:'明日は難しいので別の日がよい',ear:'bukra の後の ma と語末の ㇱ を探しましょう。続く yōm は「日」です。',say:'先に別の日を相談しましょう。「いつ」を文末に置きます。',memo:'日付　別日を相談　／　時刻　未定',why:'ma … š で「都合がつかない」。yōm tāni は「別の日」で、具体的な日付はまだ出ていません。nitʔābil の後ろの imta が答えの入る位置です。'},
 {day:'日程の相談はあとにしたい',ear:'語末の長い ē と n に注目。baʕdēn は「あとで」です。',say:'今は日付も時刻も尋ねず、相手の希望を受けてお礼を伝えます。',memo:'日付　保留　／　時刻　保留',why:'「あとで話そう」から再訪日は決まりません。今回はここでお礼を言い、日付を空欄のままにします。'}
];
function visitLesson(t){
 const a=t.examples;
 return `<h3>自分の希望と相手の都合</h3>
 <p>宮川先生は明日も調査を続けたいと思っています。まず希望を伝え、それから相手に都合を尋ねます。</p>
 ${examples(a.slice(0,2))}
 <p>yā rēt は二語で「〜だといいな」。yinfaʕ は「都合がつく」。どちらを言っても、相手の返事を待つところまでが一組です。</p>
 <div class="earTask"><h3>返事を聞いて、次の一言を選ぶ</h3>
 <p>同じ「明日で大丈夫ですか？」への三通りの返事です。まず相手の希望を聞き取り、次に宮川先生の役で答えましょう。</p>
 <div id="visitTask" aria-live="polite">${visitTurn(t)}</div></div>
 <h3>ㇰ と ㇺ で一瞬止める</h3>
 <p>bukra はブㇰラ。ㇰ で舌の奥を上げ、ウを挟まず舌先で r を弾きます。imta はイㇺタ。ㇺ で唇を閉じたまま舌先を t の位置へ。どちらも母音は二つです。</p>
 ${examples([a[5],a[6]])}
 <details class="detail"><summary>三つの会話を並べて復習</summary>${visitCases.map((c,i)=>`<h3>${c.day}</h3>${visitPair(a,i)}`).join('')}</details>
 <details class="detail"><summary>作例と照合した資料</summary><p>ノビーン語調査のために作ったカイロ口語の会話です。ノビーン語の語形や現地録音は含みません。転写は本教材の表記に統一しています。</p>
 <ul><li>${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=40','Lisaan Masry・時の副詞 bukra、baʕdēn')} ／ ${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=92','疑問詞 imta と文末位置')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/005.html','東京外国語大学・エジプトのアラビア語 005 疑問文')}</li>
 <li>${ext('https://www.getyallamasry.com/lessons/mohandessin/plans-in-the-group','Yalla Masry・日程の相談と yinfaʕ の否定')}</li>
 <li>DK『15-Minute Arabic』招待への返答での yōm tāni「別の日」</li></ul></details>
 <div class="line">${link('sounds/17','明日は何時に？','textbtn')}${link('sounds/15','休憩後の会話に戻る','textbtn')}${link('grammar/144','希望を伝える語順','textbtn')}${link('grammar/145','都合を聞く語順','textbtn')}</div>`
}
function visitPair(a,k){
 const c=visitCases[k];
 return `<p class="waitSpeaker">協力者</p>${examples([a[2+k]])}<p class="waitSpeaker">宮川先生の応答例</p>${examples([a[5+k]])}<p>${c.why}</p><p><b>調査ノートの例</b><br>${c.memo}</p>`
}
function visitTurn(t){
 const r=attempt.visit??={order:mix([0,1,2]),at:0,step:0,miss:new Set(),score:[0,0],choices:mix([0,1,2])};
 const a=t.examples,k=r.order[r.at],c=visitCases[k];
 if(!c)return `<div class="result ok"><b>最初の答えで正解した数</b><p>聞き取り　${r.score[0]} / 3　　応答　${r.score[1]} / 3</p></div>${btn('visitReset','順番を替えてもう一度','outline')}`;
 const title=`<p><b>${r.at+1} / 3　${['協力者の希望は？','続けて何と言う？','二人の会話を確認'][r.step]}</b></p>`;
 if(r.step===2)return title+`<div class="result ok"><b>正解</b>${visitPair(a,k)}</div>${btn('visitNext',r.at===2?'結果を見る':'次の場面へ')}`;
 const playReply=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'返事を聞く'),'soft voice',`data-lat="${esc(a[k+2].lat)}" data-rate="${slow?0.68:1}"`);
 const cue=r.step?`<p>正解　${c.day}</p>${examples([a[k+2]])}`:`<div class="line">${playReply(false)}${playReply(true)}</div>`;
 const choices=r.choices.map(j=>btn(r.step?'visitSay':'visitHear',r.step?esc(a[5+j].lat):visitCases[j].day,r.step?'choice latin':'choice',`data-i="${j}" ${r.miss.has(j)?'disabled':''}`)).join('');
 return title+cue+`<div class="choices">${choices}</div>${r.miss.size?`<p class="error">${r.step?c.say:c.ear}</p>`:''}`
}
function visitAction(action,i){
 const t=sounds[idx],r=attempt?.visit;
 if(page!=='sounds'||t?.fieldFocus!=='visit'||!r)return;
 if(action===['visitHear','visitSay'][r.step]&&r.at<3&&r.choices.includes(i)){
  if(i!==r.order[r.at])r.miss.add(i);
  else{
   if(!r.miss.size)r.score[r.step]++;
   r.step++;r.miss.clear();r.choices=mix([0,1,2])
  }
 }else if(action==='visitNext'&&r.step===2){r.at++;r.step=0}
 else if(action==='visitReset'&&r.at===3)delete attempt.visit;
 else return;
 stop();
 const el=$('#visitTask');el.innerHTML=visitTurn(t);
 $(r.step===0?'button:not(:disabled)':'.choices button:not(:disabled),[data-act="visitNext"]',el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}


const resumeCases=[
 ['一枚目から始める','最後は daʔ。まだ写真を見せていない場面です。','「一枚目」の ʔūla は ṣūra「写真」に合わせた女性形です。'],
 ['中断したところから続ける','yalla の後で唇を閉じて mm を保ちます。続く条件はありますか？','休憩前の写真に戻ります。会話の再開だけが決まりました。録音は止めたままです。'],
 ['録音しないと明言して続ける','nikammil の後に続く三語が条件です。','min ġēr は二語で「〜なしで」。録音しないことを言葉でも確認してから続けます。'],
 ['お礼を言って今日は終える','最初の語の真ん中で ā が伸びます。「十分」という意味です。','kifāya kida は「これで十分」。この場では次の写真を出さず、お礼を言って終えます。「今日」は文脈で補っています。']
];
function resumeLesson(t){
 const a=t.examples;
 return `<h3>最初の一枚か、途中の一枚か</h3>
 ${examples(a.slice(0,2))}
 <p>どちらも n- は「私たち」。一緒にすることを尋ねています。nibdaʔ の小さなブは唇を閉じ、ウを足さずに da へ。da の後は声門を閉じて切ります。nikammil の ッミ は唇を閉じたまま鼻に長く響かせ、最後の ㇽ は舌先をつけて L で止めます。</p>
 <div class="earTask"><h3>協力者の声を聞いて応じる</h3><p>四つの別々の場面です。最後まで聞いて、希望にいちばん合う行動を選んでください。</p><div id="resumeTask" aria-live="polite">${resumeTurn(t)}</div></div>
 <details class="detail"><summary>四つのやりとりを見比べる</summary>${resumeCases.map(([label],k)=>`<h3>${label}</h3>${resumePair(a,k)}`).join('')}</details>
 <details class="detail"><summary>発音の揺れと出典</summary>
 <p>会話は調査用の作例で、ノビーン語の発話は含みません。ここでは語末の閉鎖を練習するため nibdaʔ に統一しました。「始める」の辞書形には語末に閉鎖を置かない発音もあります。実際の聞き取りでは bd と mm にも注目しましょう。</p>
 <ul><li>${ext('https://kratylos.org/~raphael/arabicProject/wp-content/uploads/2017/11/Othman-2011.pdf#page=130','Othman（2011）エジプト口語の yibdaʔ')} ／ ${ext('https://www.parallel-arabic.com/egyptian-arabic/conjugations/bada2','Parallel Arabic・語末のハムザ')} ／ ${ext('https://en.wiktionary.org/wiki/بدا#Egyptian_Arabic','Wiktionary・辞書形の異音（補助資料）')}</li>
 <li>${ext('https://www.lisaanmasry.org/online/word.php?id=16756','Lisaan Masry・kammil')} ／ ${ext('https://m.lisaanmasry.org/help/online/en/arabic.html','重子音とシャッダ')}</li>
 <li>${ext('https://yaanieh.com/word/kifaya-kida/','Yaani Eh・kifāya kida の語義')}</li></ul></details>
 <div class="line">${link('sounds/16','次はいつ会いましょうか？','textbtn')}${link('sounds/14','少し待ってください','textbtn')}${link('grammar/'+grammar.findIndex(g=>g.title==='提案と控えめな依頼'),'提案の文法を復習','textbtn')}</div>`
}
function resumePair(a,k){
 return `<p class="waitSpeaker">協力者</p>${examples([a[k+2]])}<p class="waitSpeaker">宮川先生の応答例</p>${examples([a[k+6]])}<p>${resumeCases[k][2]}</p>`
}
function resumeTurn(t){
 const r=attempt.resume??={order:mix([0,1,2,3]),at:0,miss:new Set(),score:0,done:false};
 const k=r.order[r.at];
 if(k===undefined)return `<div class="result ok"><b>一度で聞き取れた場面　${r.score} / 4</b><p>「続ける」が聞こえても、後ろに条件があるか最後まで聞きます。</p></div>${btn('resumeReset','順番を替えてもう一度','outline')}`;
 const title=`<p><b>${r.at+1} / 4　${r.done?resumeCases[k][0]:'協力者の希望は？'}</b></p>`;
 if(r.done)return title+`<div class="result ok"><b>正解</b>${resumePair(t.examples,k)}</div>${btn('resumeNext',r.at===3?'結果を見る':'次の場面へ')}`;
 const playReply=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'協力者の声を聞く'),'soft voice',`data-lat="${esc(t.examples[k+2].lat)}" data-rate="${slow?0.68:1}"`);
 return title+`<div class="line">${playReply(false)}${playReply(true)}</div><div class="choices">${resumeCases.map(([label],j)=>btn('resumePick',label,'choice',`data-i="${j}" ${r.miss.has(j)?'disabled':''}`)).join('')}</div>${r.miss.size?`<p class="error">${resumeCases[k][1]}</p>`:''}`
}
function resumeAction(action,i){
 const t=sounds[idx],r=attempt?.resume;
 if(page!=='sounds'||t?.fieldFocus!=='resume'||!r)return;
 if(action==='resumePick'&&!r.done&&r.at<4&&Number.isInteger(i)&&resumeCases[i]){
  if(i===r.order[r.at]){r.done=true;if(!r.miss.size)r.score++}
  else r.miss.add(i)
 }else if(action==='resumeNext'&&r.done){r.at++;r.done=false;r.miss.clear()}
 else if(action==='resumeReset'&&r.at===4)delete attempt.resume;
 else return;
 stop();
 const el=$('#resumeTask');el.innerHTML=resumeTurn(t);
 $('button:not(:disabled)',el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}


function waitLesson(t){
 const a=t.examples;
 return `<h3>相手を替えて、二つの語尾を比べる</h3>
 <div class="line waitWho" role="group" aria-label="話しかける相手">${a.slice(0,3).map((c,i)=>btn('waitWho',c.who,'outline',`data-i="${i}" aria-pressed="${i===0}"`)).join('')}</div>
 <div id="waitScene" aria-live="polite">${waitScene(t,0)}</div>
 <p>law samaḥt は直訳すると「もし許してくれたら」。依頼に添えると「すみませんが」になります。istanna の ㇲ には母音を足さず、続く nn は舌先をつけたまま長く保ちます。šuwayya は「少し」で、三通りとも同じです。</p>
 <div class="earTask"><h3>半分聞いて、依頼を完成させる</h3><p>前半は呼びかけを聞き、「待って」を選びます。後半は「少し待って」を聞き、呼びかけを補います。</p><div id="waitTask" aria-live="polite">${waitTurn(t)}</div></div>
 <details class="detail"><summary>三通りを並べて復習・出典</summary>${examples(a.slice(0,3))}
 <p>調査用の作例です。聞き取り用に前半と後半を分けて合成しています。続けて言うときの音のつながりは、文全体の再生で確かめてください。</p>
 <ul><li>${ext('https://www.lisaanmasry.org/online/search.php?action=s&key=please&language=EN&ui=en','Lisaan Masry・please の三つの形')} ／ ${ext('https://www.lisaanmasry.org/online/word.php?cn=4&id=10410','istanna の意味と語形')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/053.html','東京外国語大学・エジプトのアラビア語 053 命令形')}</li>
 <li>${ext('https://www.parallel-arabic.com/grammar/egyptian-arabic/imperative','Parallel Arabic・wait の命令形と複数の用例')}</li></ul></details>
 <div class="line">${link('sounds/15','休憩のあと、続けますか？','textbtn')}${link('grammar/143','「日付を書いてください」に応用','textbtn')}${link('sounds/13','録音と写真の指し分け','textbtn')}</div>`
}
function waitScene(t,i){
 const a=t.examples;
 return `<p class="waitSpeaker">宮川先生から${a[i].who}へ</p>${examples([a[i]])}
 <p>${a[i].tip}</p><p class="waitSpeaker">協力者の返事</p>${examples([a[9]])}
 <p class="waitSpeaker">ファイルを確認した後、宮川先生から同じ相手へ</p>${examples([a[i+10]])}
 <p>「待つ」のは相手なので、命令形は相手に合わせます。「残す」のは私なので、aḫallīh は変わりません。ここでの ḥāḍir は「待って」への返事です。録音を残してよいかは、この後の返事で確かめます。</p>`
}
function waitTurn(t){
 const r=attempt.wait??={order:[...mix([0,1,2]),...mix([0,1,2])],at:0,miss:new Set(),scores:[0,0],done:false};
 const a=t.examples,k=r.order[r.at],back=r.at>=3;
 if(k===undefined)return `<div class="result ok"><b>最初の答えで正解した数</b><p>命令形　${r.scores[0]} / 3　　呼びかけ　${r.scores[1]} / 3</p></div>${btn('waitReset','順番を替えてもう一度','outline')}`;
 const part=a[3+2*k+Number(back)],title=`<p><b>${r.at+1} / 6　${back?'どの呼びかけを前に置く？':'どの「待って」を続ける？'}</b></p>`;
 if(r.done)return title+`<div class="result ok"><b>正解　${a[k].who}に</b>${examples([a[k]])}<p>${a[k].tip}</p></div>${btn('waitNext',r.at===5?'結果を見る':'次の問題')}`;
 const playPart=slow=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'問題を聞く'),'soft voice',`data-lat="${esc(part.lat)}" data-rate="${slow?0.68:1}"`);
 const options=a.slice(0,3).map((c,i)=>btn('waitPick',back?c.lat.split(',')[0]:c.lat.split(' ')[2],'outline latin',`data-i="${i}" ${r.miss.has(i)?'disabled':''}`)).join('');
 return title+`<div class="line">${playPart(false)}${playPart(true)}</div><div class="line recordPicks">${options}</div>${r.miss.size?`<p class="error">${back?'šuwayya の直前、nn の後の母音を聞きましょう。':'t で止まるか、i か u が続くかを聞きましょう。'}</p>`:''}`
}
function waitAction(action,i){
 const t=sounds[idx],r=attempt?.wait;
 if(page!=='sounds'||t?.fieldFocus!=='wait'||!r)return;
 if(action==='waitWho'&&[0,1,2].includes(i)){
  stop();
  $$('[data-act="waitWho"]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===i)));
  $('#waitScene').innerHTML=waitScene(t,i);return
 }
 if(action==='waitPick'&&!r.done&&r.at<6&&[0,1,2].includes(i)){
  if(i===r.order[r.at]){r.done=true;if(!r.miss.size)r.scores[Number(r.at>=3)]++}
  else r.miss.add(i)
 }else if(action==='waitNext'&&r.done){r.at++;r.done=false;r.miss.clear()}
 else if(action==='waitReset'&&r.at===6)delete attempt.wait;
 else return;
 stop();
 const el=$('#waitTask');el.innerHTML=waitTurn(t);
 $('button:not(:disabled)',el)?.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})
}

function mediaLesson(t){
 const lesson=grammar.findIndex(g=>g.title==='残すか消すか、対象を言い直す');
 const pair=t.examples.slice(8);
 return `<h3>相手は同じ。資料を替える</h3>
 ${examples(grammar[lesson].examples.slice(1))}
 <p>録音は男性名詞 tasgīl。da と、動詞の末尾の -h または -u が対応します。写真は女性名詞 ṣūra。di と -ha が対応します。どちらの質問でも、残したり消したりするのは「私」です。</p>
 <h3>同じ写真。相手を替える</h3>
 ${examples(t.examples.slice(2,4))}
 <p>law samaḥt は男性一人に、law samaḥti は女性一人に「すみませんが」。小さい ㇳ は母音を付けずに止める t、ティは ti です。後ろの aḫallī-ha は変わりません。</p>
 <h3>写真を「消す」ときの ḥ と h</h3>
 <div class="mediaPair">${pair.map((c,i)=>`<div><b>${i?'同化した読み':'形を確かめる読み'}</b>${lineWords(c,'exwords',true)}<div class="line middle">${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div></div>`).join('')}</div>
 <p>amsaḥ-ha は「私が消す」と「それを」の境目で ḥ と h が接します。上付きの ḥ が付く ㇵ は咽頭の摩擦だけ。次のハまで ḥ にそろうと、摩擦を長く保つ amsaḥḥa になります。間に母音を入れません。どちらの読みでも写真を指します。</p>
 <div class="earTask"><h3>耳で調査票を埋める</h3>
 <p>録音と写真が一つずつある場面です。質問を聞き、相手と資料を一つずつ選びます。各欄の初答を別々に採点します。</p>
 <div id="mediaRound" aria-live="polite">${mediaTurn(t)}</div></div>
 <details class="detail"><summary>転写と出典</summary>
 <p>調査会話は学習用の作例です。文法課は接尾辞の形が見える amsaḥha、聞き取りでは同化を反映した amsaḥḥa を使います。二つの音声は Youssef の同化規則をこの語に応用した合成例で、自然発話での頻度は示しません。</p>
 <ul><li>${ext('https://munin.uit.no/bitstream/handle/10037/5347/thesis.pdf?isAllowed=y&sequence=2#page=53','Youssef (2013), Place Assimilation in Arabic, §2.2.2.6, (24b)')}</li>
 <li>${ext('https://www.lisaanmasry.org/grammar/pronouns.html','Lisaan Masry・指示詞と人称代名詞')} ／ ${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=32','動詞と目的語')}</li>
 <li>${ext('https://d2fahduf2624mg.cloudfront.net/pre_purchase_docs/BK_INNO_001875/2020-06-24-04-27-33/bk_inno_001875.pdf#page=16','ArabicPod101・エジプト口語での呼びかけ（第3課）')}</li></ul></details>
 <div class="line">${link('grammar/'+lesson,'録音と写真の語順練習','textbtn')}${link('sounds/12','録音の保存条件を復習','textbtn')}${link('sounds/14','相手に合わせて「待って」と頼む','textbtn')}</div>`
}
function mediaTurn(t){
 const r=attempt.media??={order:mix(t.examples.filter(c=>c.item)),at:0,score:{listener:0,item:0},tried:{},ok:{}};
 const c=r.order[r.at],n=r.order.length;
 if(!c)return `<div class="result ok"><b>初答の正解数</b><p>相手　${r.score.listener} / ${n}　　資料　${r.score.item} / ${n}</p><p>${r.score.listener<r.score.item?'次は samaḥt の後に i があるかに集中しましょう。':r.score.item<n?'次は動詞の最後に a が聞こえるかに集中しましょう。':'同じ質問を自分の声で下の録音欄に吹き込んでみましょう。'}</p></div>${btn('mediaReset','順番を替えてもう一度','outline')}`;
 const title=`<p><b>質問 ${r.at+1} / ${n}</b></p>`;
 if(r.ok.listener&&r.ok.item)return title+`<div class="result ok"><b>正解　${c.listener}に・${c.item}について</b>${examples([c])}<p>${c.lat.split(',')[0]} は${c.listener}一人への呼びかけ。末尾の ${c.analysis} は${c.item}を指す接尾辞を含みます。${c.lat.includes('ḥḥ')?'ここでは ḥh が同化しています。':''}</p></div>${btn('mediaNext',r.at===n-1?'結果を見る':'次の質問')}`;
 const hear=slow=>btn('play',ic(slow?'turtle':'speaker',18)+(slow?'ゆっくり':'質問を聞く'),'soft voice',`data-rate="${slow?0.68:1}" data-lat="${esc(c.lat)}"`);
 return title+`<div class="line">${hear(false)}${hear(true)}</div>`+mediaAxes.map(([axis,label,opts])=>{
  const hint=axis==='listener'?'最初の二語を聞き直しましょう。t で止まるか、ti まで続くか。':'最後の動詞を聞き直しましょう。写真なら a で終わります。';
  return `<div class="mediaAxis" role="group" aria-label="${label}"><b>${label}</b><div class="line">${opts.map(x=>btn('mediaPick',(r.ok[axis]&&c[axis]===x?ic('check',16):'')+x,r.ok[axis]&&c[axis]===x?'primary':'outline',`data-id="${axis}" data-value="${x}" ${r.ok[axis]||r.tried[axis]===x?'disabled':''}`)).join('')}</div>${!r.ok[axis]&&r.tried[axis]?`<p class="error">${hint}</p>`:''}</div>`
 }).join('')
}
function mediaAction(action,axis,value){
 const t=sounds[idx],r=attempt?.media;
 if(page!=='sounds'||t?.fieldFocus!=='media'||!r)return;
 const c=r.order[r.at];
 if(action==='mediaReset'&&!c)delete attempt.media;
 else if(action==='mediaNext'&&c&&r.ok.listener&&r.ok.item){r.at++;r.tried={};r.ok={}}
 else if(action==='mediaPick'&&c&&mediaAxes.some(([a,,opts])=>axis===a&&opts.includes(value))&&!r.ok[axis]){
  if(c[axis]===value){r.ok[axis]=true;if(!r.tried[axis])r.score[axis]++}
  r.tried[axis]=value
 }else return;
 stop();
 const el=$('#mediaRound');el.innerHTML=mediaTurn(t);
 $('.mediaAxis button:not(:disabled),[data-act="mediaNext"],[data-act="mediaReset"]',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:'nearest'})
}

function recordingLesson(t){
 const ask=DATA.dialogues[4].turns[0].ask;
 return `<h3>まず、こちらから尋ねる</h3>
 ${examples([{ar:ask[0],lat:ask[1],wg:ask[2].split('|'),ja:ask[3]}])}
 <p>自分の動作を尋ねる aḫallī-h「私がそれを残す」と amsaḥ-u「私がそれを消す」。協力者の返事では、男性一人に向けた命令形になります。</p>
 <h3>同じ「それを」、違う語尾</h3>
 <div class="hSounds">${t.examples.slice(0,3).map((c,i)=>`<div><b>${['長母音の後に -h','同じ語で h が脱落','子音の後に -u'][i]}</b>${lineWords(c,'exwords',true)}<div class="line middle">${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div></div>`).join('')}</div>
 <p>どれも最後の文字は同じです。男性名詞 tasgīl を受ける三人称男性単数の接尾代名詞です。ḫallī-h の h はゆっくり、または強調して言うときに現れやすく、落ちても最後の ī に強勢が残ります。ㇵ は息だけ。imsaḥ-u の ḥ は語根 m–s–ḥ の一部です。</p>
 <p class="fine">音声はカイロ口語の合成例です。最初の二つは h の有無を指定して合成しました。低速ボタンは同じ音声を引き伸ばします。</p>
 <div class="earTask"><h3>協力者の返事を聞く</h3><p>前半は動作、後半は発話全体の意味を選びます。後半の返事はそれぞれ別の設問です。</p><div id="frictionTrial" aria-live="polite">${frictionTurn(t)}</div></div>
 <details class="detail"><summary>答えを復習する・条件を聞き返す</summary>
 ${examples(t.examples.slice(3))}<p>目的と聞き手を分けて記録します。研究用の保存が認められたら、次のように聞ける人を尋ねます。削除の依頼なら保存手続きに進みません。</p>
 ${examples([DATA.dialogues[4].turns[1].ask].map(([ar,lat,g,ja])=>({ar,lat,wg:g.split('|'),ja})))}</details>
 <details class="detail"><summary>根拠と復習</summary><p>会話は調査用の作例です。資料によっては子音後の形を -uh とも記します。この課では -u で示します。</p>
 <ul><li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/023.html','東京外国語大学・接尾代名詞 023')} ／ ${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/068.html','動詞と目的語 068')}</li>
 <li>${ext('https://pure.mpg.de/rest/items/item_401166_4/component/file_401165/content#page=115','McCarthy, Formal Problems in Semitic Phonology and Morphology（規則16・語末の h と強勢）')}</li>
 <li>${ext('https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=32','Lisaan Masry・目的語の接尾辞')}</li></ul>
 ${link('sounds/11','h・ḥ・ḫ を聞き分ける','textbtn')}</details>`
}
function frictionTurn(t){
 const r=attempt.friction??={order:[...mix([0,1,2]),...mix([3,4,5])],at:0,miss:new Set(),score:0,done:false};
 const c=t.examples[r.order[r.at]],field=t.fieldFocus==='recording';
 if(!c)return `<p>最初の答えで ${r.score} / 6 問正解。${field?'次は下の復習欄で保存の条件を確認しましょう。':'次は下の会話で同じ音を探しましょう。'}</p>${btn('frRestart','順番を替えてもう一度','outline')}`;
 const title=field?`<p><b>${r.at+1} / 6　${r.at<3?"何をしてほしい？":"調査者としてどう受け取る？"}</b></p>`:`<p><b>${r.at+1} / 6　${c.cue}</b>はどの音ですか？</p>`;
 if(r.done)return title+`<div class="result ok"><b>正解　${c.target}</b>${examples([c])}<p>${c.note||Kana.legend[c.target]}</p></div>${btn('frNext',r.at===5?'結果を見る':'次の音')}`;
 const hear=(slow)=>btn('play',ic(slow?'turtle':'speaker',17)+(slow?'ゆっくり':'問題音を聞く'),'soft voice',`data-lat="${esc(c.lat)}" data-rate="${slow?0.68:1}" aria-label="${slow?'問題音をゆっくり再生':'問題音を聞く'}"`);
 const choices=field?(r.at<3?['残して','消して']:['研究用に限る','聞き手は私だけ','削除を希望']):['h','ḥ','ḫ'];
 const pick=choices.map(x=>btn('frPick',x,'outline',`data-id="${x}" ${r.miss.has(x)?'disabled':''}`)).join('');
 return title+`<div class="line">${hear(false)}${hear(true)}</div><div class="line ${field?'recordPicks':'frPicks'}">${pick}</div>${r.miss.size?`<p class="error">もう一度。${c.hint||t.examples.find(e=>e.target===c.target).ja+'音です。'}</p>`:''}`
}
function frictionAction(action,x){
 const r=attempt?.friction,t=sounds[idx];
 if(!r||page!=='sounds'||!['friction','recording'].includes(t?.fieldFocus))return;
 stop();
 if(action==='frRestart')delete attempt.friction;
 else if(action==='frNext'&&r.done){r.at++;r.done=false;r.miss.clear()}
 else if(action==='frPick'&&!r.done&&r.at<6){
  if(t.examples[r.order[r.at]].target===x){r.done=true;if(!r.miss.size)r.score++}
  else r.miss.add(x)
 }
 const el=$('#frictionTrial');
 el.innerHTML=frictionTurn(t);
 $('button:not(:disabled)',el)?.focus({preventScroll:true});
 el.scrollIntoView({block:'nearest'})
}

function recipientItem(c){
 const target=wordParts(c)[c.word];
 const row=lineWords(c,'exwords',true).replace('>'+target.lat+'</bdi>','>'+target.lat.slice(0,-c.ending.length+1)+'<strong class="heardEnd">'+c.ending.slice(1)+'</strong></bdi>');
 return `<div class="suffixItem"><div><b>${c.to}</b><span>${c.ending}</span></div><div class="grow">${row}</div><div class="line">${sound(c)}${sound(c,true)}${inlineVoicePicker(c)}</div></div>`
}
function recipientLesson(t){
 const a=t.examples;
 return `<div class="suffixLab">
 <h3>名札　<span>誰の名前？</span></h3><p>${a[0].ja}</p>
 ${a.slice(0,2).map(recipientItem).join('')}
 <h3>封筒　<span>誰に送る？</span></h3><p>${a[2].ja}</p>
 ${a.slice(2).map(recipientItem).join('')}
 <p class="fine">色の付いた語尾を比べてください。各語を押すと一語ずつ確認できます。合成音声では母音の違いが聞き取りにくいことがあります。</p>
 <div class="earTask"><h3>相手を替えて言う</h3><p>上の例を見ずに一度言ってから、語尾を選びましょう。</p>
 <div id="endingTrial" aria-live="polite">${recipientTurn(t)}</div></div>
 <details class="detail"><summary>大学教材の音声で a と i を比べる</summary>
 <p>オレゴン大学の挨拶の会話です。冒頭の「元気？」の最後に注目。k の直前に聞こえる母音を、名札の ismak と ismik に移して言ってみましょう。コピーの依頼文は本教材の作例です。</p>
 <div class="line">${link('listen/1',ic('phones',16)+'ユースフへの挨拶','outline')}${link('listen/2',ic('phones',16)+'アミーラへの挨拶','outline')}</div>
 </details>
 <details class="detail"><summary>文法と語彙の参照先</summary><ul>
 <li>${ext('https://opentext.uoregon.edu/introarabic/back-matter/useful-vocabulary/','オレゴン大学・Useful Vocabulary（名前の所有者）')}</li>
 <li>${ext('https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/069.html','東京外国語大学・接尾代名詞間接目的語（語順）')}</li>
 <li>${ext('https://www.lisaanmasry.org/online/verb.php?id=8483&ui=en','Lisaan Masry・「送る」の活用')}　${ext('https://www.lisaanmasry.org/grammar/verbs.html','動詞に付く人称形')}</li>
 </ul></details>
 </div>`
}
function recipientTurn(t){
 const a=t.examples;
 const round=attempt.recipient??={ids:mix(a.map((_,i)=>i)),pos:0,miss:new Set(),score:0,solved:false};
 if(round.pos===round.ids.length)return `<p>5問のうち、最初の答えで ${round.score} 問正解。</p>${btn('endReset','順番を替えてもう一度','outline')}`;
 const c=a[round.ids[round.pos]];
 const targets=a.filter(v=>v.word===c.word);
 const prompt=`<p><b>${round.pos+1} / ${a.length}　${c.to}に</b><br>${c.ja}</p>`;
 if(round.solved)return prompt+`<div class="result ok"><b>正解　${c.ending}</b>${recipientItem(c)}</div>${btn('endNext',round.pos===a.length-1?'結果を見る':'次の場面')}`;
 const wrong=round.miss.size>0;
 const cue=c.to==='複数の人'?'最後は u まで発音します。':c.to==='男性一人'?'最後の k の前は a です。':'最後の k の前は i です。';
 return prompt+`<div class="line">${targets.map(v=>btn('endPick',v.ending,'outline',`data-ending="${v.ending}" ${round.miss.has(v.ending)?'disabled':''}`)).join('')}</div>${wrong?'<p class="error">'+cue+' もう一度。</p>':''}`
}
function handleRecipient(action,ending){
 const round=attempt.recipient,t=sounds[idx];
 if(!round||!t?.fieldFocus)return;
 stop();
 if(action==='endReset')delete attempt.recipient;
 if(action==='endNext'&&round.solved){round.pos++;round.solved=false;round.miss.clear()}
 if(action==='endPick'&&!round.solved){
  if(t.examples[round.ids[round.pos]].ending===ending){
   round.solved=true;
   if(!round.miss.size)round.score++;
  }else round.miss.add(ending)
 }
 const area=$('#endingTrial');
 area.innerHTML=recipientTurn(t);applyKana();
 $('button:not(:disabled)',area)?.focus({preventScroll:true});
 area.scrollIntoView({block:'nearest'})
}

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

