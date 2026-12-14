'use strict';
const {pathways}=DATA;
const tierChapters=p=>p.units.map(u=>chapters[u.chapter]);
const unitPath=c=>`levels/${c.tier}/${c.unit}`;
const tierName=c=>c.tier==null?'基礎文法':pathways[c.tier].name;
const unitCards=c=>vocab.filter(v=>c.groups.includes(v.group));
function unitForGroup(g){
 return chapters.find(c=>c.groups?.slice(0,pathways[c.tier].units[c.unit].topics).includes(g))
}
function levelsStrip(which=-1){
 return `<div class="stageBar">${pathways.map((p,k)=>{
   const set=tierChapters(p),done=set.reduce((n,c)=>n+doneIn(c),0),max=set.reduce((n,c)=>n+c.size,0);
   return `<a href="#levels/${k}" ${k===which?'aria-current="page"':''}>${pic(p.spot)}<span><strong>${p.name}</strong><small>${p.title}</small>${done?bar(done,max):''}</span></a>`
 }).join('')}</div>`
}
function homeStages(){
 return `<section class="homeStages"><div class="sectionrow">${lead('レベル別に学ぶ','compass')}${link('grammar','文法全'+chapters.length+'章'+ic('list',17),'textbtn')}</div>${levelsStrip()}</section>`
}
function groupLink(g,isReview){
 const j=collections.findIndex(r=>g>=r.start&&g<r.start+r.size);
 return link(`words/${j}/${g}`,`<span>${isReview?'<em>復習</em>':''}${groups[g]}</span><small>${words[groups[g]].length} 語</small>`,'unitWord')
}
function levelPage(n,k){
 const p=pathways[n],set=tierChapters(p),c=set[k],u=p.units[k],current=u.chapter;
 const list=lessonList(c),next=list.find(i=>!state.grammar.includes(i))??c.start;
 const more=chapters[current+1],lessonCount=set.reduce((a,x)=>a+x.size,0);
 const newCount=lessonList(collections[p.collection]).reduce((a,i)=>a+words[groups[i]].length,0);
 const nextUnit=more?.tier!=null?link(unitPath(more),`${more.tier!==n?tierName(more)+'へ':'次の章へ'}　${more.title}`,'textbtn'):link('review','復習へ進む','textbtn');
 return `<div class="sectionrow stagesTop"><h1>レベル別に学ぶ</h1>${link('grammar',ic('list',17)+'文法の目次','outline')}</div>
 ${levelsStrip(n)}
 <div class="stageBanner"><div class="grow"><div class="over">${p.name}　${p.units.length} 章 ・ ${lessonCount} 課 ・ ${newCount} 語</div><h2>${p.title}</h2><p>${p.description}</p></div>
 <div class="line">${n===0?link('letters',ic('note',17)+'アラビア文字28字','outline'):''}${link('words/'+p.collection,ic('vocab',17)+p.name+'の単語帳','outline')}</div></div>
 <div class="stageLayout"><aside class="stageNav panel">${set.map((ch,j)=>`<a href="#levels/${n}/${j}" ${j===k?'aria-current="step"':''}><span><small>${p.name}　${pad(j+1)}</small><b>${doneIn(ch)===ch.size?ic('check',16):doneIn(ch)+' / '+ch.size}</b></span><strong>${ch.title}</strong>${bar(doneIn(ch),ch.size)}</a>`).join('')}</aside>
 <div class="stageBody"><div class="sectionrow stageTitle">${pic(c.spot)}<div class="grow"><div class="over">${p.name} ${pad(k+1)}　/　文法 第${current+1}章</div><h2>${c.title}</h2><p>${c.description}</p></div></div>
 <div class="stageSplit"><section class="panel stageLessons"><h3>${ic('book')}文法<span>${c.size} 課</span></h3>
 ${list.map((i,j)=>link('grammar/'+i,`<span class="courseNumber">${pad(j+1)}</span><span class="grow"><b>${grammar[i].title}</b><small>${grammar[i].pattern}</small></span>${state.grammar.includes(i)?ic('check',18):ic('play',12)}`,'chapterLink')).join('')}
 <div class="stageActions">${link('grammar/'+next,ic('play',14)+(doneIn(c)===c.size?'初めから復習':doneIn(c)?'続きから学ぶ':'この章を始める'))}</div></section>
 <div class="stack"><section class="panel stageVocab"><h3>${ic('cards')}語彙<span>${unitCards(c).length} 語</span></h3>
 ${c.groups.map((g,i)=>groupLink(g,i>=u.topics)).join('')}
 <div class="stageActions">${btn('unitWords',ic('target',17)+'10問テスト','outline',`data-i="${current}"`)}</div></section>
 <section class="panel connections"><h3>${ic('compass')}関連する練習</h3>${n===0&&k===0?link('sounds/0','発音ラボで練習','sidelink'):link(u.related,u.link,'sidelink')}${n===2&&k===3?link('talk/4','録音後の会話を練習','sidelink')+link('sounds/10','相手に合わせて語尾を替える','sidelink'):''}${btn('practice',ic('cards',15)+'例文'+c.size*3+'枚を復習','textbtn',`data-set="unit" data-i="${current}"`)}</section></div></div>
 <section class="panel rehearsal"><div class="over">章末練習</div><h3>自分のことばで話してみる</h3><p>${u.task}</p>
 <div class="line">${btn('recallUnit',ic('shuffle',17)+'日本語から3問','outline',`data-i="${current}"`)}${btn('modelUnit',ic('speaker',17)+'この章の例を聞く','textbtn',`data-i="${current}"`)}</div><div id="modelHere"></div>
 ${recorder()}${note({id:'chapter'+current})}</section>
 <div class="sectionrow stageEnd">${k?link(unitPath(set[k-1]),'前の章へ','textbtn'):link('home','ホーム','textbtn')}${nextUnit}</div></div></div>
 <p class="fine">難度はこの教材内の目安です。各章の進捗には語順問題に正解した課を数えます。語彙の「復習」は既習分野を再掲しています。</p>`;
}
function chapterList(){
 const base=chapters.filter(c=>c.tier==null);
 return `<div class="panel chapterJump">${[base,...pathways.map(tierChapters)].map((set,i)=>`<div class="jumpRow"><b>${i?link('levels/'+(i-1),pathways[i-1].name,'textbtn'):'基礎文法'}</b><div class="chapterTabs">${set.map(c=>btn('expandChapter',c.title,'chip',`data-i="${chapters.indexOf(c)}"`)).join('')}</div></div>`).join('')}</div>`
}
function tierLink(c,style='outline'){
 return c?.tier==null?'':link(unitPath(c),ic('compass',17)+tierName(c)+'の章に戻る',style)
}
function wordBack(){
 const c=unitForGroup(category),p=collections[range]?.tier;
 if(c)return tierLink(c,'textbtn');
 return link(p!=null?'levels/'+p:'levels',ic('compass',17)+(p!=null?pathways[p].name+'の章一覧':'レベル別に学ぶ'),'textbtn')
}
function syncWordPath(){
 if(page!=='words')return;
 const value=range<0?'#words':'#words/'+range+(category>=0?'/'+category:'');
 if(location.hash!==value)history.replaceState(null,'',value);
 const back=$('#wordBack');if(back)back.innerHTML=wordBack()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const act=b.dataset.act;
 if(!['unitWords','recallUnit','modelUnit'].includes(act))return;
 const c=chapters[+b.dataset.i];
 if(act==='unitWords'){startRound(unitCards(c));return}
 const ids=mix(lessonList(c)).slice(0,3);
 const selected=ids.map(i=>usageCards[i*3+Math.floor(Math.random()*3)]);
 if(act==='recallUnit'){
  session={cards:selected,index:0,front:true,retry:[],success:0,returnTo:unitPath(c)};location.hash='train';return
 }
 stop();const area=$('#modelHere'),show=!area.hasChildNodes();
 area.innerHTML=show?`<div class="models">${readingButtons()}${selected.map(x=>`<article>${lineWords(x,'exwords',true)}<p>${x.ja}</p><div class="line middle">${sound(x)}${sound(x,true)}${mark(x)}${link('grammar/'+x.grammarNo,x.tag,'textbtn')}</div></article>`).join('')}</div>`:'';
 b.innerHTML=ic(show?'close':'speaker',17)+(show?'例を閉じる':'この章の例を聞く');
 b.setAttribute('aria-expanded',show);applyKana()
});
