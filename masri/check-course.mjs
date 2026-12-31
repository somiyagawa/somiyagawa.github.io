import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const bundle=['content','cairo-index','kana','reading','course','levels','letters','quest','field-review','talk','reference-tables','app'].map(n=>readFileSync('dist/'+n+'.js','utf8')).join('\n').replace(/\nroute\(\);\s*$/,'\n')
const dummy={setAttribute(){},addEventListener(){},querySelector:()=>dummy,focus(){},scrollIntoView(){},classList:{toggle(){}}}
const dialog={...dummy,events:{},addEventListener(name,fn){this.events[name]=fn},showModal(){this.open=true}}
const context={console,clearTimeout,assert,location:{hash:'#words'},window:dummy,document:{...dummy,body:{append(){}},documentElement:dummy,querySelector:key=>key==='#modal'?dialog:dummy,querySelectorAll:()=>[]},localStorage:{getItem(){return '{"stars":["w2-0","p1-0"],"grammar":[0],"levels":{"w2-0":{"stage":3,"due":0}}}'}}}
const checks=`
for(const j of [17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90]){
 const tip=DATA.lessons[10].tip, c=DATA.lessons[10].cards[j]
 assert(tip.includes('#lesson/10/'+j+'"'))
 for(const rate of [1,0.68])assert(tip.includes('data-lat="'+c.lat+'" data-rate="'+rate+'"'))
}
assert.equal(get('w2-0').ar,'قبطي')
assert.equal(get('p1-0').lat,'ismi Sō Miyagawa.')
assert.equal(due()[0].id,'w2-0')
assert.equal(new Set(all.map(a=>a.id)).size,all.length)
const htmlCheck=html=>{assert(html.length);assert(!html.includes('undefined'));assert(!html.includes('NaN'))}
page='letters';htmlCheck(letters())
for(let i=0;i<28;i++){
 const sample=letterLesson.detail(i);htmlCheck(sample)
 assert(sample.includes('data-abc-index=')&&!sample.includes('abcInk'))
 assert.match(sample,/<bdi [^>]*class="ia"[^>]+>[^<]+<[/]bdi>/)
}
page='levels';htmlCheck(homeStages())
assert.equal(pathways.length,5)
for(const [n,p] of pathways.entries()){
 const units=tierChapters(p)
 assert.equal(units.length,4)
 assert.equal(units.reduce((acc,c)=>acc+c.size,0),n<2?16:20)
 const collection=collections[p.collection]
 assert.equal(lessonList(collection).reduce((acc,g)=>acc+words[groups[g]].length,0),n<2?80:120)
 for(const [j,c] of units.entries()){
  assert.equal(c.unit,j)
  assert.equal(c.tier,n)
  assert(unitCards(c).length>=10)
  assert(c.groups.every(g=>groups[g]))
  const h=levelPage(n,j)
  htmlCheck(h)
  assert(h.includes(c.title)&&h.includes('href="#grammar/'+c.start+'"'))
  assert(h.includes('日本語から3問'))
  for(const g of c.groups.slice(0,p.units[j].topics))assert.equal(unitForGroup(g),c)
 }
}
page='sounds'
for(let j=0;j<sounds.length;j++){
 idx=j
 const html=lab(page,j)
 htmlCheck(html)

 if(j===0){
  for(const txt of ['il-qāhira','ʔaṭr lil-qāhira','wi-fil-qāhira biyʔūlu ēh?','<sup>q</sup>','<sup>ʔ</sup>','#lesson/6/3','#lesson/58/9'])assert(html.includes(txt),txt)
  assert(!html.includes('ʔāhira'))
 }
 if(sounds[j].fieldFocus==='languageChoice'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,38);assert.equal(a.length,9);assert.equal(t.cases.length,9);
  for(const route of ['sounds/37','lesson/8/0','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5,6,7,8]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,8);assert(translationReviewTurn(t).includes('8 / 9'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Language choice: 9 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='promptReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,39);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/38','sounds/37','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Prompt provenance: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='wordEndReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,40);assert.equal(a.length,11);assert.equal(t.cases.length,11);
  for(const route of ['sounds/25','sounds/26','sounds/22','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9,10]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,10);assert(translationReviewTurn(t).includes('10 / 11'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Word-final clusters: 11 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='throatReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,41);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/1','sounds/2','sounds/3','lesson/73/0','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Pharyngeal, glottal and uvular contrasts: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='emphaticReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,42);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/5','sounds/41','lesson/75/0','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Emphatic and plain coronal consonants: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='geminateReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,43);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/7','sounds/26','lesson/77/0','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Geminate and singleton consonants: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='vowelLengthReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,44);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/6','sounds/8','sounds/26','sounds/43','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(esc(t.cases[k].why))&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Vowel length and lexical meaning: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='voicingReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,45);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/42','sounds/44','sounds/26','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(esc(t.cases[k].why))&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Voicing contrasts: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='articleLinkReview'){
  const t=sounds[j], a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state);
  assert.equal(j,46);assert.equal(a.length,10);assert.equal(t.cases.length,10);
  for(const route of ['sounds/9','sounds/7','sounds/22','sounds/26','talk/4'])assert(html.includes('#'+route));
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1);
   assert.equal(cells.length,x.wg.length);
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2);
  }
  assert.deepEqual(r.order.slice().sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-rate="0.68"')&&h.includes('data-lat="'+a[k].lat+'"'));
   assert.equal(new Set(r.choices[k]).size,3);assert(!r.solved);
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);
   const result=translationReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(esc(t.cases[k].why))&&result.includes('発話の見本'));
   translationReviewAction('translationReviewNext');
  }
  assert.equal(r.score,9);assert(translationReviewTurn(t).includes('9 / 10'));
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved);
  console.log('Article and preposition linking: 10 questions, normal/slow, aligned rows, scoring, repeat, consent, and saved state passed')
 }
 if(sounds[j].fieldFocus==='translationReview'&&j===37){
  const t=sounds[j],a=t.examples,r=attempt.translationReview,saved=JSON.stringify(state)
  assert.equal(j,37);assert.equal(a.length,8);assert.equal(t.cases.length,8)
  for(const id of [36,23])assert(html.includes('#sounds/'+id))
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5,6,7])
  for(const [turn,k] of r.order.slice().entries()){
   const h=translationReviewTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
   assert.equal(new Set(r.choices[k]).size,3)
   assert(!r.solved)
   if(!turn){translationReviewAction('translationReviewPick',1);assert(!r.solved);assert(translationReviewTurn(t).includes('disabled'))}
   translationReviewAction('translationReviewPick',0);assert(r.solved);const result=translationReviewTurn(t);htmlCheck(result)
   assert(result.includes(a[k].ja)&&result.includes(t.cases[k].why)&&result.includes('発話の見本'))
   translationReviewAction('translationReviewNext')
  }
  assert.equal(r.score,7);assert(translationReviewTurn(t).includes('7 / 8'))
  translationReviewAction('translationReviewReset');assert.equal(attempt.translationReview.at,0);assert.equal(JSON.stringify(state),saved)
  console.log('Translation review: 8 requests, independent score, retry, four rows, links, both speeds and preserved state passed')
 }
 if(sounds[j].fieldFocus==='sourceReview'){
  const t=sounds[j],a=t.examples,r=attempt.sourceReview,saved=JSON.stringify(state)
  assert.equal(j,36);assert.equal(a.length,9);assert.equal(t.cases.length,9);
  for(const id of [33,34,35])assert(html.includes('#sounds/'+id))
  for(const id of [183,184,185])assert(grammarExamples(id).includes('#sounds/36'))
  for(const [k,n] of [[2,1],[5,3],[8,5]])assert.deepEqual(a[k],sounds[35].examples[n])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5,6,7,8])
  for(const [turn,k] of r.order.slice().entries()){
   const h=sourceReviewTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
   assert(!h.includes(t.cases[k].context));assert(sourceReviewOptions(t,k)[Math.floor(k/3)]===t.cases[k].safe)
   assert.equal(new Set(sourceReviewOptions(t,k)).size,3)
   if(turn===0){sourceReviewAction('sourceReviewPick',(k+1)%3);assert(sourceReviewTurn(t).includes('disabled'))}
   sourceReviewAction('sourceReviewPick',k%3);assert.equal(r.step,1);assert(sourceReviewTurn(t).includes(t.cases[k].context))
   if(turn===1){sourceReviewAction('sourceReviewPick',(Math.floor(k/3)+1)%3);assert(sourceReviewTurn(t).includes('disabled'))}
   sourceReviewAction('sourceReviewPick',Math.floor(k/3));assert.equal(r.step,2)
   const result=sourceReviewTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(t.cases[k].safe)&&result.includes('発話の見本'))
   sourceReviewAction('sourceReviewNext')
  }
  assert.deepEqual(r.score,[8,8]);assert(sourceReviewTurn(t).includes('再挑戦'))
  sourceReviewAction('sourceReviewReset');assert.equal(attempt.sourceReview.at,0);assert.equal(JSON.stringify(state),saved)
  console.log('Source review: nine cases, eighteen decisions, active recall, four rows, links, both speeds, retry and saved state passed')
 }
 if(sounds[j].fieldFocus==='inference'){
  const t=sounds[j],a=t.examples,r=attempt.inference,saved=JSON.stringify(state)
  assert.equal(j,35);assert.equal(a.length,6);assert(html.includes('#grammar/185')&&html.includes('#sounds/34'))
  assert(grammarExamples(185).includes('#sounds/35'))
  assert.deepEqual(a[1],grammar[185].examples[0]);assert.deepEqual(a[3],grammar[185].examples[1])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'));assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))}
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5])
  for(const [turn,k] of r.order.slice().entries()){
   const h=inferenceTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
   if(turn===0){inferenceAction('inferencePick',1-k%2);assert(inferenceTurn(t).includes('disabled'))}
   inferenceAction('inferencePick',k%2);assert.equal(r.step,1)
   if(turn===1){inferenceAction('inferencePick',(k%3+1)%3);assert(inferenceTurn(t).includes('disabled'))}
   inferenceAction('inferencePick',k%3);assert.equal(r.step,2)
   const result=inferenceTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(inferenceNotes[k]))
   inferenceAction('inferenceNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(inferenceTurn(t).includes('再挑戦'))
  inferenceAction('inferenceReset');assert.equal(attempt.inference.at,0);assert.equal(JSON.stringify(state),saved)
  console.log('Inference: six cases, twelve decisions, audio, alignment, retry and state passed')
 }
 if(sounds[j].fieldFocus==='attribution'){
  const t=sounds[j],a=t.examples,r=attempt.attribution,saved=JSON.stringify(state)
  assert.equal(j,34);assert.equal(a.length,3);assert(html.includes('#grammar/184')&&html.includes('#sounds/33'))
  assert(grammarExamples(184).includes('#sounds/34'))
  for(let n=0;n<3;n++)assert.deepEqual(a[n],grammar[184].examples[n])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('ʕala ḥasab').includes('<sup>ʕ</sup>')&&Kana.html('ʕala ḥasab').includes('<sup>ḥ</sup>'))
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5])
  for(const [turn,k] of r.order.slice().entries()){
   const ex=k%3,h=attributionTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[ex].lat+'"')&&h.includes('data-rate="0.68"'))
   if(turn===0){attributionAction('attributionPick',(ex+1)%3);assert(attributionTurn(t).includes('disabled'))}
   attributionAction('attributionPick',ex);assert.equal(r.step,1)
   if(turn===1){attributionAction('attributionPick',1);assert(attributionTurn(t).includes('disabled'))}
   attributionAction('attributionPick',0);assert.equal(r.step,2)
   const result=attributionTurn(t);htmlCheck(result);assert(result.includes(a[ex].ja)&&result.includes(attributionSafe[k]))
   attributionAction('attributionNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(attributionTurn(t).includes('再挑戦'))
  attributionAction('attributionReset');assert.equal(attempt.attribution.at,0)
  assert.equal(JSON.stringify(state),saved)
  console.log('Attribution: 6 provenance cards, 12 source decisions, both voices, alignment, retry and state passed')
 }
 if(sounds[j].fieldFocus==='evidence'){
  const t=sounds[j],a=t.examples,r=attempt.evidence,saved=JSON.stringify(state)
  assert.equal(j,33);assert.equal(a.length,3);assert(html.includes('#grammar/183'))
  assert(grammarExamples(183).includes('#sounds/33'))
  for(let n=0;n<3;n++)assert.deepEqual(a[n],grammar[183].examples[n])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert.notEqual(Kana.plain('simiʕt'),Kana.plain('biyʔūlu'))
  assert(Kana.html('simiʕt').includes('<sup>ʕ</sup>'))
  assert.deepEqual(r.order.slice().sort(),[0,0,1,1,2,2])
  for(const [turn,k] of r.order.slice().entries()){
   const h=evidenceTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
   if(turn===0){evidenceAction('evidencePick',(k+1)%3);assert(evidenceTurn(t).includes('disabled'))}
   evidenceAction('evidencePick',k);assert.equal(r.step,1)
   if(turn===1){evidenceAction('evidencePick',(k+2)%3);assert(evidenceTurn(t).includes('disabled'))}
   evidenceAction('evidencePick',k);assert.equal(r.step,2)
   const result=evidenceTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(k===0?'内容の真偽':k===1?'誰から':'発信者'))
   evidenceAction('evidenceNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(evidenceTurn(t).includes('再挑戦'))
  evidenceAction('evidenceReset');assert.equal(attempt.evidence.at,0)
  assert.equal(JSON.stringify(state),saved)
  console.log('Evidence: 6 source reports, 12 provenance decisions, both voices, alignment, retry and state passed')
 }
 if(sounds[j].fieldFocus==='condition'){
  const t=sounds[j],a=t.examples,r=attempt.condition,saved=JSON.stringify(state)
  assert.equal(j,32);assert.equal(a.length,6);assert(html.includes('#grammar/182')&&html.includes('#grammar/168'))
  assert(grammarExamples(182).includes('#sounds/32'));assert(grammarExamples(168).includes('#sounds/32'))
  for(let n=0;n<3;n++)assert.deepEqual(a[n],grammar[182].examples[n])
  for(let n=0;n<3;n++)assert.deepEqual(a[n+3],grammar[168].examples[n])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert.notEqual(Kana.plain('mahma'),Kana.plain('ḥatta'))
  assert(Kana.html('ḥatta').includes('<sup>ḥ</sup>'))
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5])
  for(const [turn,k] of r.order.slice().entries()){
   const h=conditionTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
   const correct=k<3?0:1
   if(turn===0){conditionAction('conditionPick',(correct+1)%3);assert(conditionTurn(t).includes('disabled'))}
   conditionAction('conditionPick',correct);assert.equal(r.step,1)
   if(turn===1){conditionAction('conditionPick',2);assert(conditionTurn(t).includes('disabled'))}
   conditionAction('conditionPick',correct);assert.equal(r.step,2)
   const result=conditionTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes(k<3?'別の条件':'ほかの条件'))
   conditionAction('conditionNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(conditionTurn(t).includes('再挑戦'))
  conditionAction('conditionReset');assert.equal(attempt.condition.at,0)
  assert.equal(JSON.stringify(state),saved)
  console.log('Condition: 6 statements, 12 scope decisions, both voices, alignment, retry and state passed')
 }
 if(sounds[j].fieldFocus==='scope'){
  const t=sounds[j],a=t.examples,r=attempt.scope,saved=JSON.stringify(state)
  assert.equal(j,31);assert.equal(a.length,4);assert(html.includes('#grammar/181'))
  assert(grammarExamples(181).includes('#sounds/31'))
  for(let n=0;n<3;n++)assert.deepEqual(a[n],grammar[181].examples[n])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert.notEqual(Kana.plain('wala'),Kana.plain('walla'))
  assert(Kana.html('wāḥid').includes('<sup>ḥ</sup>'))
  assert.deepEqual(r.order.slice().sort(),[0,0,1,1,2,2])
  for(const [turn,k] of r.order.slice().entries()){
   const h=scopeTurn(t);htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
   const semantic=k===1?1:0
   if(turn===0){scopeAction('scopePick',(semantic+1)%3);assert(scopeTurn(t).includes('disabled'))}
   scopeAction('scopePick',semantic);assert.equal(r.step,1)
   if(turn===1){scopeAction('scopePick',2);assert(scopeTurn(t).includes('disabled'))}
   scopeAction('scopePick',0);assert.equal(r.step,2)
   const result=scopeTurn(t);htmlCheck(result);assert(result.includes(a[k].ja)&&result.includes('個人別の欄'))
   scopeAction('scopeNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(scopeTurn(t).includes('再挑戦'))
  scopeAction('scopeReset');assert.equal(attempt.scope.at,0)
  assert.equal(JSON.stringify(state),saved)
  console.log('Scope: 6 aggregate reports, 12 decisions, both voices, alignment, retry and state passed')
 }
 if(sounds[j].fieldFocus==='revision'){
  const t=sounds[j],a=t.examples,saved=JSON.stringify(state)
  assert.equal(j,30);assert.equal(a.length,16);assert(html.includes('#grammar/180'))
  for(const id of [7,45,180])assert(grammarExamples(id).includes('#sounds/30'))
  assert.deepEqual(a[0],grammar[180].examples[2])
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  const kana=Kana.html('ʕaddilt')
  for(const s of ['<sup>ʕ</sup>ア゛','ッ','<sup>L</sup>ㇽ','ㇳ'])assert(kana.includes(s))
  assert(Kana.plain('ʕaddiltiš').endsWith('ㇽティㇱ'))
  for(const who of [0,1]){
   const r=attempt.revision;r.who=who
   assert.deepEqual(r.pairs.slice().sort(),[0,1,2,3,4,5,6,7])
   for(const k of r.pairs){
    const h=revisionTurn(t)
    htmlCheck(h);assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes('data-rate="0.68"'))
    revisionAction('revisionNext');assert.equal(r.step,0)
    const notes=[[0,1],[1,0],[0,2],[2,0],[1,2],[2,1],[0,0],[1,1]][k]
    for(const [step,key] of notes.entries()){
     if(k===step){revisionAction('revisionPick',(key+1)%3);assert(revisionTurn(t).includes('disabled'))}
     revisionAction('revisionPick',key);assert.equal(r.step,step+1)
    }
    const prompt=revisionTurn(t),opt=revisionRound(r).clips
    assert.equal(new Set(opt).size,3)
    const follow=[2,2,1,0,1,0,2,2][k],id=follow===2?12:8+2*Number(prompt.includes('女性一人'))+follow
    assert(prompt.includes('data-lat="'+a[id].lat+'"'))
    const correct=opt.indexOf(id);assert(correct>=0)
    if(k===5){revisionAction('revisionPick',(correct+1)%3);assert(revisionTurn(t).includes('disabled'))}
    revisionAction('revisionPick',correct);assert.equal(r.step,3)
    const res=revisionTurn(t);htmlCheck(res);assert(res.includes(a[k].ja)&&res.includes(a[id].ja))
    revisionAction('revisionNext')
   }
   assert.deepEqual(r.score,[7,7,7]);assert(revisionTurn(t).includes('再挑戦'))
   revisionAction('revisionReset');assert.equal(attempt.revision.at,0)
  }
  assert.equal(JSON.stringify(state),saved)
  console.log('Revision: 8 replies x 2 addressee assignments, 24 decisions, both voices, alignment, retry and state passed')
 }
 if(sounds[j].fieldFocus==='contrast'){
  const t=sounds[j],a=t.examples,r=attempt.contrast,saved=JSON.stringify(state)
  assert.equal(j,29);assert.equal(a.length,20);assert(html.includes('#grammar/179'))
  for(const id of [11,179])assert(grammarExamples(id).includes('#sounds/29'))
  assert(grammar[179].examples[1].lat.endsWith('wāḍiḥa.'))
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('wāḍiḥ').includes('<sup>ḍ</sup>ディ')&&Kana.html('wāḍiḥ').includes('<sup>ḥ</sup>ㇵ'))
  assert(Kana.html('wāḍiḥa').includes('<sup>ḥ</sup>ハ')&&Kana.html('wāḍiḥa').includes('ワー'))
  assert.equal(Kana.plain('ḫaṭṭ'),'ハッㇳ');assert(Kana.html('ḫaṭṭ').includes('<sup>ṭ</sup>ㇳ'))
  for(let i=0;i<4;i++){
   contrastAction('contrastMaterial',i)
   for(const n of [2*i,2*i+1,16+i])assert(contrastPair(t).includes(a[n].ja))
  }
  assert.deepEqual(r.order.slice().sort(),[0,1,2,3,4,5,6,7])
  const names=['it-tasgīl','iṣ-ṣūra','il-ḫaṭṭ','in-naṣṣ']
  for(const k of r.order){
   const card=a[8+k],h=contrastTurn(t),[first,last]=card.lat.split(', amma ')
   const A=names.indexOf(first.split(' ')[0]),B=names.indexOf(last.split(' ')[0])
   assert(A>=0&&B>=0&&A!==B)
   assert.notEqual(first.includes('miš'),last.includes('fa-miš'))
   const neg=first.includes('miš')?A:B
   htmlCheck(h);assert(h.includes('data-lat="'+card.lat+'"')&&h.includes('data-rate="0.68"'))
   contrastAction('contrastNext');assert.equal(r.step,0)
   if(k===1){contrastAction('contrastPick',A);assert(contrastTurn(t).includes('disabled'))}
   contrastAction('contrastPick',B);assert.equal(r.step,1)
   assert.equal(contrastTurn(t).split('data-act="contrastPick"').length,3)
   if(k===6){contrastAction('contrastPick',A);assert(contrastTurn(t).includes('disabled'))}
   contrastAction('contrastPick',neg);assert.equal(r.step,2)
   const res=contrastTurn(t);htmlCheck(res);assert(res.includes(card.ja))
   for(const n of [A,B])assert(res.includes(a[n*2+Number(n===neg)].lat))
   contrastAction('contrastNext')
  }
  assert.deepEqual(r.score,[7,7]);assert(contrastTurn(t).includes('再挑戦'))
  contrastAction('contrastReset');assert.equal(attempt.contrast.pos,0)
  assert.equal(JSON.stringify(state),saved)
  console.log('Contrast: 4 materials, 8 contrasts, 16 decisions, 20 examples, audio, retry and records passed')
 }
 if(sounds[j].fieldFocus==='clarity'){
  const t=sounds[j],a=t.examples,r=attempt.clarity,saved=JSON.stringify(state)
  assert.equal(j,28);assert.equal(a.length,16);assert(html.includes('#grammar/178'))
  assert(grammarExamples(178).includes('#sounds/28'))
  assert.equal(a[4].lat,'bin-nisbā li, il-maʕna wāḍiḥ.')
  assert(grammar[187].examples[2].lat.endsWith('tāni?'))
  for(const x of a){
   const cells=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(cells.length,x.wg.length)
   for(const w of cells){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  for(const [w,sym] of [['ḍaʕīf','ḍ'],['ḍaʕīf','ʕ'],['iṣ-ṣōt','ṣ'],['farʔ','ʔ']])assert(Kana.html(w).includes('<sup>'+sym+'</sup>'))
  assert(Kana.html('ḍaʕīf').includes('ㇷ')&&Kana.html('iṣ-ṣōt').includes('ㇳ'))
  assert.deepEqual(r.list.slice(0,8).sort(),[0,1,2,3,4,5,6,7])
  assert.deepEqual(r.list.slice(8).sort(),[8,9])
  for(const k of r.list){
   const card=a[k>=8?k+1:k],h=clarityTurn(t)
   htmlCheck(h);assert(h.includes('data-lat="'+card.lat+'"')&&h.includes('data-rate="0.68"'))
   clarityAction('clarityNext');assert.equal(r.step,0)
   if(k<8){
    if(k===2){clarityAction('clarityPick',0);assert(clarityTurn(t).includes('disabled'))}
    clarityAction('clarityPick',Math.floor(k/2));assert.equal(r.step,1)
   }
   const key=[0,1,0,0,0,1,0,1,0,1][k]
   assert.equal(new Set(r.order).size,2)
   if(k===7||k===9){clarityAction('clarityPick',1-key);assert(clarityTurn(t).includes('disabled'))}
   clarityAction('clarityPick',key)
   const res=clarityTurn(t);htmlCheck(res);assert(res.includes(card.ja))
   assert.equal(res.includes(a[11].ja),k===9)
   clarityAction('clarityNext')
  }
  assert.deepEqual(r.score,[7,7,1]);assert(clarityTurn(t).includes('再挑戦'))
  clarityAction('clarityReset');assert.equal(attempt.clarity.at,0)
  console.log('Clarity: 8 notes, 2 replay decisions, retries, reset, 16 lines and both voices passed')
  assert.equal(JSON.stringify(state),saved)
 }
 if(sounds[j].fieldFocus==='ease'){
  const t=sounds[j],a=t.examples,r=attempt.ease,saved=JSON.stringify(state)
  assert.equal(j,27);assert.equal(a.length,16);assert(html.includes('#grammar/177'))
  assert(grammarExamples(177).includes('#sounds/27'))
  assert.equal(a[4].lat,grammar[177].drill.lat)
  assert.equal(a[2].lat,'ḫud waʔtak bi-raḥtak.')
  for(const key of ['bi-rāḥtak','bi-rāḥtik'])assert(!window.CairoAudio[key])
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('waʔtak').includes('<sup>ʔ</sup>')&&Kana.html('ʕādi').includes('<sup>ʕ</sup>'))
  assert(Kana.html('bir-rāḥa').includes('ラー')&&!Kana.html('bi-raḥtak').includes('ー'))
  assert(Kana.html('bi-raḥtik').includes('<sup>ḥ</sup>ㇵ')&&Kana.html('bi-raḥtik').includes('ㇰ'))
  assert.deepEqual(r.list.slice(0,8).sort(),[0,1,2,3,4,5,6,7])
  assert.deepEqual(r.list.slice(8).sort((x,y)=>x-y),[8,9,10,11,12,13])
  for(const who of [1,0]){
   easeAction('easeWho',who)
   assert(easePair(t).includes(a[who].lat)&&easePair(t).includes(a[2+who].lat))
  }
  for(const k of r.list){
   const q=easeTurn(t).split('<summary>文字で確認')[0],word=k>=8,who=k%2,reply=[8,8,9,10,11,12,13,14][k]
   const key=word?['waʔtak','waʔtik','farʔ','ʕādi','ʕārif','samʕa'][k-8]:a[reply].lat
   htmlCheck(q);assert(q.includes('data-lat="'+key+'"')&&q.includes('data-rate="0.68"'))
   const correct=word?Number(k>=11):Math.floor(k/2)
   easeAction('easeNext');assert.equal(r.step,0)
   if([1,13].includes(k)){easeAction('easePick',1-correct);assert(easeTurn(t).includes('disabled'))}
   easeAction('easePick',correct);assert.equal(r.step,1)
   if(!word){
    const opts=r.orders[r.at],ans=opts.indexOf(k<2?who:2),h=easeTurn(t)
    assert.equal(new Set(opts).size,4)
    const clips=h.split('<details')[0].split('data-rate="1"').length-1
    assert.equal(clips,4)
    assert(h.includes(a[k<2?2+who:15].lat))
    if(k===2){easeAction('easePick',(ans+1)%4);assert(easeTurn(t).includes('disabled'))}
    easeAction('easePick',ans);assert.equal(r.step,2)
    const res=easeTurn(t);assert(res.includes(a[reply].ja)&&res.includes(a[k<2?2+who:15].ja))
    if(k>=2)assert(!res.includes(a[2+who].ja))
   }
   assert(easeTurn(t).includes('easeNext'));easeAction('easeNext')
  }
  assert.deepEqual(r.score,[7,7,5]);assert(easeTurn(t).includes('初回正解'))
  easeAction('easeReset');assert.equal(attempt.ease.at,0);assert.equal(JSON.stringify(state),saved)
  console.log('Ease: 8 replies, 16 decisions, 6 sound prompts, both voices, kana, retry, scores, state and reset passed')
 }
 if(sounds[j].fieldFocus==='pace'){
  const t=sounds[j],a=t.examples,r=attempt.pace,p=attempt.paceTalk,saved=JSON.stringify(state)
  assert.equal(j,26);assert.equal(a.length,12)
  assert(grammarExamples(176).includes('#sounds/26'))
  assert.equal(a[6].lat,grammar[176].drill.lat)
  assert.equal(a[6].lat,'mumkin tiʔulha min ġēr ma tuʔaf?')
  assert(!window.CairoAudio['tiʔaf'])
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('tuʔaf').includes('トゥ')&&Kana.html('tuʔaf').includes('<sup>ʔ</sup>')&&Kana.html('tuʔaf').includes('ㇷ'))
  assert(Kana.html('awwil').includes('<sup>L</sup>ㇽ')&&!Kana.html('āḫir').includes('<sup>L</sup>'))
  assert(Kana.html('āḫir').includes('<sup>ḫ</sup>')&&Kana.html('ḥitta').includes('<sup>ḥ</sup>'))
  for(const who of [1,0]){
   paceAction('paceWho',who);assert.equal(p.who,who)
   const initial=p.reply
   for(const answer of [initial,1-initial]){
    const q=paceTalk(t);htmlCheck(q);assert(q.includes(a[3+who].lat)&&q.includes(a[9+answer].lat))
    paceAction('paceRespond',answer);const result=paceTalk(t)
    assert(result.includes('正解'));assert.equal(result.includes(a[11].ja),!!answer)
    assert.equal(result.includes('ノビーン語の文を待ちます'),!answer)
    paceAction('paceOther');assert.equal(p.reply,1-answer);assert.equal(p.pick,null)
   }
  }
  assert.deepEqual(r.list.slice(0,6).sort(),[0,1,2,3,4,5])
  assert.deepEqual(r.list.slice(6).sort((x,y)=>x-y),[6,7,8,9,10,11])
  for(const k of r.list){
   const q=paceTurn(t).split('<details')[0],key=['anhi','ḥitta','āḫir','awwil','āḫir','tuʔaf'][k]||a[k-3].lat
   htmlCheck(q);assert(q.includes('data-lat="'+key+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   if([2,11].includes(k)){paceAction('pacePick',k-1);assert(!r.done&&paceTurn(t).includes('disabled'))}
   paceAction('pacePick',k);assert(r.done)
   assert(paceTurn(t).includes(a[[0,0,1,2,1,6][k]??k-3].ja))
   paceAction('paceNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(paceTurn(t).includes('初回正解'))
  paceAction('paceReset');assert.equal(attempt.pace.at,0);assert.equal(JSON.stringify(state),saved)
  console.log('Pace: both addressees and both replies, 12 cues, both voices, retry, kana, alignment, reset and state passed')
 }
 if(sounds[j].fieldFocus==='location'){
  const t=sounds[j],a=t.examples,r=attempt.where,saved=JSON.stringify(state)
  assert.equal(j,25);assert.equal(a.length,10)
  assert(grammarExamples(175).includes('#sounds/25'))
  assert.equal(a[1].lat,sounds[24].examples[14].lat)
  assert.equal(a[9].lat,'fi nuṣṣaha.')
  assert(grammar[175].examples[1].lat.includes('fi nuṣṣaha'))
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.plain('awwil')==='アウウィㇽ'&&Kana.html('awwil').includes('<sup>L</sup>ㇽ'))
  assert(Kana.html('āḫir').includes('<sup>ḫ</sup>')&&Kana.html('āḫir').includes('ㇽ'))
  assert(Kana.html('ḥitta').includes('ッ')&&Kana.html('ḥitta').includes('<sup>ḥ</sup>'))
  assert.equal(Kana.plain('nuṣṣ'),'ヌッㇲ');assert(Kana.html('nuṣṣ').includes('<sup>ṣ</sup>ㇲ'))
  assert.equal(r.rounds.length,12)
  assert.equal(new Set(r.rounds.map(s=>s.rank+'-'+s.part)).size,12)
  for(const file of ['A','B'])for(const rank of [0,1])assert.equal(r.rounds.filter(s=>s.rank===rank&&s.order[rank]===file).length,3)
  for(const {rank,order,part} of r.rounds){
   const key=order[rank]==='A'?0:1
   let q=whereTurn(t).split('<details')[0]
   htmlCheck(q);assert(q.includes('data-lat="'+a[rank].lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   whereAction('wherePart',part);assert.equal(r.step,0)
   if(!rank&&!part){whereAction('whereHear',1-key);assert(whereTurn(t).includes('disabled'))}
   whereAction('whereHear',key);assert.equal(r.step,1)
   q=whereTurn(t);htmlCheck(q);assert(q.includes('data-lat="'+a[part+3].lat+'"')&&q.includes(a[2].ja))
   if(rank&&part===5){whereAction('wherePart',0);assert(whereTurn(t).includes('disabled'))}
   whereAction('wherePart',part);assert.equal(r.step,2)
   q=whereTurn(t);htmlCheck(q);assert(q.includes('文 '+order[rank]+' ／ '+whereParts[part]))
   assert(q.includes(a[rank].ja)&&q.includes(a[part+3].ja))
   if(part===5)assert(q.includes('ここで終了'))
   whereAction('whereNext')
  }
  assert.deepEqual(r.score,[11,11]);assert(whereTurn(t).includes('初回正解'))
  whereAction('whereReset');assert.equal(attempt.where.at,0);assert.equal(JSON.stringify(state),saved)
 }
 if(sounds[j].fieldFocus==='noticing'){
  const t=sounds[j],a=t.examples,r=attempt.notice,saved=JSON.stringify(state)
  assert.equal(j,24);assert.equal(a.length,15)
  for(const g of [163,174])assert(grammarExamples(g).includes('#sounds/24'))
  assert(repLesson(sounds[23]).includes('#sounds/24'))
  assert.equal(t.options[t.correct],a[10].lat)
  for(const [k,i] of [[0,4],[1,5],[12,6],[13,7]]){
   assert.equal(a[k].ar,less[10].cards[i].ar);assert.equal(a[k].lat,less[10].cards[i].lat)
  }
  assert.equal(a[9].lat,grammar[163].examples[2].lat)
  assert.equal(a[1].lat,'laḥiẓt ēh?');assert.equal(a[2].lat,'laḥiẓti ēh?')
  assert(a[12].lat.endsWith('muḫtalifa?')&&a[13].lat.endsWith('muḫtalif?'))
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('laḥiẓt').includes('ㇳ')&&Kana.html('laḥiẓt').includes('<sup>ẓ</sup>'))
  assert(Kana.html('laḥiẓti').includes('ティ')&&!Kana.html('laḥiẓti').includes('ㇳ'))
  assert(Kana.html('ṭūl').includes('<sup>L</sup>ㇽ')&&Kana.html('ṭabaʔit').includes('<sup>ʔ</sup>'))
  for(let i=0;i<3;i++)for(let b=3;b<6;b++){
   noticeAction('noticePair',i);noticeAction('noticePair',b)
   assert.deepEqual(attempt.noticePair,[i,b])
   assert(noticeTurn(t).includes('文 A'+(i+1)+'・文 B'+(b-2)))
  }
  assert.deepEqual(r.rounds.map(s=>s.k).sort(),[0,1,2,3,4,5])
  for(const {k,notes,options} of r.rounds){
   const reply=a[k+3],q=noticeTurn(t).split('<details')[0],target=[9,10,11,10,13,12][k]
   htmlCheck(q);assert(q.includes('data-lat="'+reply.lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   assert.equal(new Set(notes).size,4);assert.equal(new Set(options).size,3)
   assert(notes.includes(k)&&options.includes(target))
   noticeAction('noticeSay',0);assert.equal(r.step,0)
   if(k===1){noticeAction('noticeHear',(notes.indexOf(k)+1)%4);assert(noticeTurn(t).includes('disabled'))}
   noticeAction('noticeHear',notes.indexOf(k));assert.equal(r.step,1)
   const h=noticeTurn(t)
   for(const x of options)assert(h.includes('data-lat="'+a[x].lat+'"')&&h.includes(a[x].ja))
   if(k===3){noticeAction('noticeSay',(options.indexOf(target)+1)%3);assert(noticeTurn(t).includes('disabled'))}
   noticeAction('noticeSay',options.indexOf(target));assert.equal(r.step,2)
   const done=noticeTurn(t);assert(done.includes(reply.ja)&&done.includes(a[target].ja))
   if(k===1||k===3)assert(!done.includes(a[12].lat)&&!done.includes(a[13].lat))
   noticeAction('noticeNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(noticeTurn(t).includes('5 / 6'))
  noticeAction('noticeReset');assert.deepEqual(attempt.notice.score,[0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#talk/3'))
  console.log('Noticing: nine pairs, six independent replies, 12 decisions, no-difference and uncertain stops, both voices, kana, gloss and records passed')
 }
 if(sounds[j].fieldFocus==='repetitions'){
  const t=sounds[j],a=t.examples,r=attempt.reps,saved=JSON.stringify(state)
  assert.equal(j,23);assert.equal(a.length,13)
  for(const g of [64,65,75])assert(grammarExamples(g).includes('#sounds/23'))
  assert(takeLesson(sounds[22]).includes('#sounds/23'))
  for(const [k,idx] of [[10,1],[5,2],[6,3]]){
   assert.equal(a[k].lat,less[10].cards[idx].lat)
   assert.equal(a[k].ar,less[10].cards[idx].ar)
  }
  assert.equal(t.options[t.correct],a[5].lat)
  assert.equal(a[4].lat,'mumkin kull gumla marritēn?')
  assert(grammar[75].drill.lat.includes('marritēn'))
  assert.equal(a[1].lat,'mumkin gumlitēn?')
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('gumlitēn').includes('ㇺ')&&Kana.html('gumlitēn').includes('<sup>L</sup>'))
  assert(Kana.html('marritēn').includes('ッ')&&Kana.html('marritēn').includes('テー'))
  assert(Kana.html('marrāt').includes('ㇳ')&&Kana.html('is-surʕa').includes('<sup>ʕ</sup>'))
  assert.deepEqual(r.rounds.map(s=>3*(s.n-1)+s.m).sort(),[1,2,3,4,5,6,7,8,9])
  assert.equal(new Set(r.rounds.map(s=>s.who)).size,2)
  const actions=['repRows','repCols','repSpeed']
  for(const {n,m,who,options} of r.rounds){
   assert.equal(new Set(options).size,3)
   assert(options.includes(6)&&options.includes(7)&&options.includes(8+who))
   repAction('repNext');repAction('repSpeed',0);assert.equal(r.step,0)
   for(const [step,answer] of [n-1,m-1,options.indexOf(6+who)].entries()){
    const h=repTurn(t),blind=h.split('<details')[0];htmlCheck(h)
    assert(!blind.includes('class="ia"')&&blind.includes('data-rate="0.68"'))
    assert.equal(blind.split('data-act="'+actions[step]+'"').length,4)
    for(const k of step===2?options:[step===0?n-1:m+2])assert(blind.includes('data-lat="'+a[k].lat+'"')&&h.includes(a[k].ja))
    if(step===2){
     assert.equal(blind.split('<td>').length-1,n*m)
     assert.equal(blind.split('scope="row"').length-1,n)
     assert(blind.includes(who?'女性一人':'男性一人'))
    }
    if(n===2&&m===3){repAction(actions[step],(answer+1)%3);assert.equal(r.step,step);assert(repTurn(t).includes('disabled'))}
    repAction(actions[step],answer);assert.equal(r.step,step+1)
   }
   const done=repTurn(t)
   assert(done.includes(a[n-1].ja)&&done.includes(a[m+2].ja)&&done.includes(a[6+who].ja))
   assert(done.includes(n+'文 × 各'+m+'回 ＝ 計'+n*m+'発話'))
   repAction('repNext')
  }
  assert.deepEqual(r.score,[8,8,8]);assert(repTurn(t).includes('8 / 9'))
  repAction('repReset');assert.deepEqual(attempt.reps.score,[0,0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#talk/3'))
  console.log('Repetitions: 3 x 3 grids, 27 decisions, speed and addressee, 13 lines, two voices, alignment, retry, reset and state passed')
 }
 if(sounds[j].fieldFocus==='takes'){
  const t=sounds[j],a=t.examples,r=attempt.takes,saved=JSON.stringify(state)
  assert.equal(j,22);assert.equal(a.length,13)
  assert(grammarExamples(173).includes('#sounds/22')&&addressLesson(sounds[21]).includes('#sounds/22'))
  assert.equal(t.options[t.correct],a[2].lat)
  for(const [x,y] of [[a[0],grammar[173].examples[2]],[a[2],grammar[173].examples[0]]]){
   assert.equal(x.lat,y.lat);assert.equal(x.ar,y.ar)
  }
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('liwaḥdaha').includes('<sup>ḥ</sup>ㇵ')&&Kana.html('liwaḥdaha').includes('ハ'))
  assert(Kana.html('gumla').includes('ㇺ')&&Kana.html('gumla').includes('<sup>L</sup>'))
  assert(Kana.html('marra').includes('ッ'))
  assert.deepEqual(r.rounds.map(s=>s.prompt).sort(),[0,1,4,5,8,9])
  assert.deepEqual(r.rounds.map(s=>s.need).sort((a,b)=>a-b),[2,3,6,7,10,11])
  assert(r.rounds.some(s=>s.got!==s.prompt%2)&&r.rounds.some(s=>s.got===s.prompt%2))
  for(const {prompt,got,need,options} of r.rounds){
   const q=takeTurn(t),first=Number(a[prompt].lat.includes('marra fi gumla wi-'))
   htmlCheck(q);assert(q.includes('data-lat="'+a[prompt].lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   takeAction('takeSay',0);assert.equal(r.step,0)
   if(prompt===0){takeAction('takeHear',1-first);assert(takeTurn(t).includes('disabled'))}
   takeAction('takeHear',first);assert.equal(r.step,1)
   const h=takeTurn(t)
   htmlCheck(h);assert(h.includes('未収録')&&h.includes('収録済み')&&h.includes(got?'語 A を含む文':'語 A だけ'))
   assert.equal(new Set(options).size,3)
   for(const k of options){
    assert(h.includes('data-lat="'+a[k].lat+'"')&&h.includes(a[k].ja))
    assert.equal(a[k].lat.split(' ')[1],a[prompt].lat.split(' ')[1])
   }
   const right=options.indexOf(need)
   assert(right>=0&&a[need].lat.endsWith(got?'liwaḥdaha?':'fi gumla?')&&!a[need].lat.includes('marra'))
   if(prompt===8){takeAction('takeSay',(right+1)%3);assert(takeTurn(t).includes('disabled'))}
   takeAction('takeSay',right);assert.equal(r.step,2)
   assert(takeTurn(t).includes(a[need].ja)&&takeTurn(t).includes('追加分'))
   takeAction('takeNext')
  }
  assert.deepEqual(r.score,[5,5]);assert(takeTurn(t).includes('5 / 6'))
  takeAction('takeReset');assert.deepEqual(attempt.takes.score,[0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#grammar/173'))
  console.log('Takes: 13 lines, both orders, 12 decisions, missing clip, retry, reset, gloss, audio and state passed')
 }
 if(sounds[j].fieldFocus==='address'){
  const t=sounds[j],a=t.examples,r=attempt.address,saved=JSON.stringify(state)
  assert.equal(j,21);assert.equal(a.length,6)
  const verbs=['tiʔūl','tiʔūli','tiʔūlu','tiʔulha','tiʔulīha','tiʔulūha']
  assert.equal(t.options[t.correct],verbs[5])
  for(const g of [5,166])assert(grammarExamples(g).includes('#sounds/21'))
  assert(rowLesson(sounds[20]).includes('#sounds/21'))
  for(const [k,y] of [[0,grammar[5].examples[1]],[1,grammar[5].examples[2]],[3,grammar[166].examples[1]],[3,less[3].cards[3]],[4,less[3].cards[4]]]){
   assert.equal(a[k].lat,y.lat);assert.equal(a[k].ar,y.ar)
  }
  for(const [k,x] of a.entries()){
   assert.equal(x.lat,'mumkin '+verbs[k]+(k<3?' il-kilma':'')+' tāni?')
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   const kana=Kana.html(verbs[k])
   assert(kana.includes('<sup>ʔ</sup>')&&kana.includes('<sup>L</sup>'))
   assert(kana.includes(['ㇽ','リ','ル','ㇽ','リー','ルー'][k]))
   assert.equal(kana.includes('ウー'),k<3)
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
   addressAction('addressCompare',k%3)
   const h=addressCompare(t,k%3);htmlCheck(h)
   assert(h.includes(x.ja)&&h.includes('data-lat="'+x.lat+'"'))
  }
  assert.deepEqual([...r.order].sort(),[0,1,2,3,4,5])
  const targets=[]
  for(const k of r.order){
   const q=addressTurn(t);htmlCheck(q)
   assert(q.includes('data-lat="'+a[k].lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   addressAction('addressSay',0);assert.equal(r.step,0)
   if(k===0){addressAction('addressHear',1);assert(addressTurn(t).includes('disabled'))}
   addressAction('addressHear',k%3);assert.equal(r.step,1)
   const h=addressTurn(t),v=r.target,answer=r.choices.indexOf(v);htmlCheck(h)
   assert.notEqual(k%3,v%3);assert.notEqual(k<3,v<3);targets.push(v)
   assert(h.includes(addressWho[v%3])&&answer>=0&&new Set(r.choices).size===3)
   for(const u of r.choices)assert(h.includes(verbs[u])&&((u<3)===(v<3)))
   if(k===4){addressAction('addressSay',(answer+1)%3);assert.equal(r.step,1);assert(addressTurn(t).includes('disabled'))}
   addressAction('addressSay',answer);assert.equal(r.step,2)
   const done=addressTurn(t)
   assert(done.includes(a[k].ja)&&done.includes(a[v].ja))
   addressAction('addressNext')
  }
  assert.deepEqual(targets.sort(),[0,1,2,3,4,5])
  assert.deepEqual(r.score,[5,5]);assert(addressTurn(t).includes('5 / 6'))
  addressAction('addressReset');assert.deepEqual(attempt.address.score,[0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#lesson/3/3'))
  console.log('Address: all 6 requests, 12 decisions, comparisons, gloss, kana, both voices, retry, reset and retained state passed')
 }
 if(sounds[j].fieldFocus==='elicitation'){
  const t=sounds[j],a=t.examples,r=attempt.elicit,saved=JSON.stringify(state)
  assert.equal(j,20);assert.equal(a.length,15)
  for(const g of [5,71,164,166])assert(grammarExamples(g).includes('#sounds/20'))
  assert(gateLesson(sounds[19]).includes('#sounds/20'))
  for(const [x,y] of [[a[0],sounds[19].examples[3]],[a[8],grammar[5].examples[1]],[a[12],grammar[5].examples[2]],[a[14],grammar[166].examples[1]],[a[9],grammar[166].examples[2]]]){
   assert.equal(x.lat,y.lat);assert.equal(x.ar,y.ar)
  }
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('t-tānya').includes('ッ')&&!Kana.html('tānya').includes('ッ'))
  assert(Kana.html('tiʔūl').includes('<sup>ʔ</sup>')&&Kana.html('tiʔūl').includes('ㇽ'))
  assert.equal(Kana.plain('tāni'),'ターニ');assert.equal(Kana.plain('tānya'),'ターンヤ')
  assert.deepEqual(r.rounds.map(s=>s.who*4+s.goal).sort(),[0,1,2,3,4,5,6,7])
  assert.equal(r.rounds.filter(s=>s.order[0]==='A').length,4)
  for(const s of r.rounds){
   const {who,goal,reply,order,choices}=s,q=rowTurn(t),pos=a[reply].lat.includes('ūla')?0:1
   const base=6+who*4
   htmlCheck(q);assert(q.includes('data-lat="'+a[reply].lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   assert(q.indexOf('語 '+order[0])<q.indexOf('語 '+order[1]))
   assert.equal(s.pos,pos);assert.equal(new Set(choices).size,3);assert(choices.includes(goal))
   rowAction('rowSay',0);assert.equal(r.step,0)
   if(goal===1){rowAction('rowHear',1-pos);assert(rowTurn(t).includes('disabled'))}
   rowAction('rowHear',pos);assert.equal(r.step,1)
   const h=rowTurn(t),clips=h.split('<details')[0]
   assert(clips.includes('話題の語')&&!clips.includes('class="ia"')&&clips.includes(who?'女性一人':'男性一人'))
   assert.equal(clips.split('data-act="rowSay"').length,4)
   for(const k of choices){
    const x=a[base+k];assert(clips.includes('data-lat="'+x.lat+'"')&&h.includes(x.ja))
    assert.equal(x.lat.split(' ')[1],who?'tiʔūli':'tiʔūl')
   }
   const correct=choices.indexOf(goal)
   if(goal===3&&!who){rowAction('rowSay',(correct+1)%3);assert.equal(r.step,1);assert(rowTurn(t).includes('disabled'))}
   rowAction('rowSay',correct);assert.equal(r.step,2)
   const done=rowTurn(t)
   assert(done.includes(a[reply].ja)&&done.includes(a[base+goal].ja))
   assert(done.includes(goal===3?'まだ語の内容は未確定':'語 '+order[goal===2?pos:goal]+' の行'))
   rowAction('rowNext')
  }
  assert.deepEqual(r.score,[6,7]);assert(rowTurn(t).includes('7 / 8'))
  rowAction('rowReset');assert.deepEqual(attempt.elicit.score,[0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#grammar/166'))
  console.log('Elicitation: 8 scenarios, 16 decisions, both genders, A/B orders, repeat vs new vs ordinal, retry and records passed')
 }
 if(sounds[j].fieldFocus==='gate'){
  const t=sounds[j],a=t.examples,r=attempt.gate,saved=JSON.stringify(state)
  assert.equal(j,19);assert.equal(a.length,15)
  assert(grammarExamples(127).includes('#sounds/19')&&grammarExamples(164).includes('#sounds/19')&&stationLesson(sounds[18]).includes('#sounds/19'))
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((v,n)=>v>0&&(!n||v>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('š-šimāl').includes('ッ')&&Kana.html('š-šimāl').includes('<sup>L</sup>'))
  assert(Kana.html('il-funduʔ').includes('<sup>ʔ</sup>')&&Kana.html('il-bank').includes('ㇰ'))
  assert.equal(r.order.length,8)
  for(const ask of [true,false]){
   const cases=r.order.filter(s=>s.ask===ask)
   assert.deepEqual(cases.map(s=>s.clue).sort(),[0,1,2,3])
   assert.deepEqual(cases.map(s=>s.bank).sort(),[0,0,1,1])
   assert.deepEqual(cases.map(s=>s.side).sort(),[0,0,1,1])
  }
  for(const s of r.order){
   const first=a[s.first],last=a[s.ask?10+s.clue:s.first]
   const q=gateTurn(t);htmlCheck(q)
   assert(q.includes('08:30')&&!q.includes('class="ia"')&&q.includes('data-lat="'+first.lat+'"')&&q.includes('data-rate="0.68"'))
   assert.equal(q.split('data-act="gatePick"').length,4)
   assert.equal(!first.lat.includes('illi'),s.ask)
   const side=last.lat.includes('šimāl')?0:last.lat.includes('yamīn')?1:last.lat.includes('bank')?s.bank:1-s.bank
   assert.equal(s.side,side)
   const mark=s.bank===side?'銀行':'ホテル',dir=side?'右':'左'
   assert(q.includes('<span>'+mark+'</span><b>'+dir+'の入口</b>'))
   gateAction('gateFinish',side);assert.equal(r.step,0)
   if(s.clue===0){
    gateAction('gatePick',s.ask?side:2);assert.equal(r.step,0);assert(gateTurn(t).includes('disabled'))
   }
   gateAction('gatePick',s.ask?2:side)
   if(s.ask){
    assert.equal(r.step,1)
    const mid=gateTurn(t)
    assert(mid.includes(first.ja)&&mid.includes('入口は未確定')&&!mid.includes(last.ja))
    assert.equal(mid.split('data-act="gateAsk"').length,4)
    if(s.clue===1){gateAction('gateAsk',2);assert.equal(r.step,1)}
    gateAction('gateAsk',0);assert.equal(r.step,2)
    const answer=gateTurn(t)
    assert(answer.includes(a[0].ja)&&!answer.includes(last.ja)&&answer.includes('data-lat="'+last.lat+'"'))
    if(s.clue===2){gateAction('gateFinish',1-side);assert.equal(r.step,2)}
    gateAction('gateFinish',side)
   }
   assert.equal(r.step,3)
   const h=gateTurn(t)
   assert(h.includes(first.ja)&&h.includes(last.ja)&&h.includes('08:30　<b>'+dir+'の入口（'+mark+'の隣）'))
   gateAction('gateNext')
  }
  assert.deepEqual(r.score,[6,3,3]);assert(gateTurn(t).includes('6 / 8'))
  gateAction('gateReset');assert.deepEqual(attempt.gate.score,[0,0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#grammar/164'))
  console.log('Gate: 8 balanced scenes, 16 choices, clarification, both layouts and voices, time, score, retry and reset passed')
 }
 if(sounds[j].fieldFocus==='station'){
  const t=sounds[j],a=t.examples,r=attempt.station,saved=JSON.stringify(state)
  assert.equal(j,18);assert.equal(a.length,17)
  assert.equal(a[0].lat,less[7].cards[6].lat)
  assert.equal(a[13].ar,grammar[36].examples[2].ar)
  assert.equal(a[13].lat,grammar[36].examples[2].lat)
  assert(grammarExamples(36).includes('#sounds/18')&&clockLesson(sounds[17]).includes('#sounds/18'))
  for(const x of a){
   const words=lineWords(x,'exwords',true).split('class="iw"').slice(1)
   assert.equal(words.length,x.wg.length)
   for(const w of words){
    const pos=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(pos.every((p,n)=>p>0&&(!n||p>pos[n-1])))
   }
   for(const key of [x.lat,...wordParts(x).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
  }
  assert(Kana.html('gamb').includes('ㇺ')&&Kana.html('gamb').includes('miniC'))
  assert(Kana.html('madḫal').includes('miniC')&&Kana.html('madḫal').includes('<sup>ḫ</sup>'))
  assert(Kana.html('maḫrag').includes('<sup>ḫ</sup>')&&Kana.html('maḥaṭṭa').includes('<sup>ḥ</sup>'))
  assert.deepEqual([...r.order].sort(),[0,1,2,3,4,5,6,7])
  const seen=new Set()
  for(const k of r.order){
   const [first,last]=stationRounds[k],ask=a[first+1],reply=a[(first===last?9:5)+last]
   seen.add(reply.lat)
   assert(reply.ja.includes(stationNames[last])&&reply.lat.startsWith(first===last?'aywa':'laʔ'))
   assert(ask.ja.includes(stationNames[first]))
   stationAction('stationWrite',last);assert.equal(r.step,0)
   for(const [step,goal,clip,action] of [[0,first,ask,'stationHear'],[1,last,reply,'stationWrite']]){
    const h=stationTurn(t)
    htmlCheck(h);assert(h.includes('08:30')&&h.includes('data-lat="'+clip.lat+'"')&&h.includes('data-rate="0.68"'))
    assert(!h.includes('class="ia"')&&!h.includes(clip.ja))
    assert.equal(h.split('data-act="'+action+'"').length,5)
    if(step)assert(h.includes('仮記入　'+stationNames[first]))
    if(k===step||step===1&&k===5){
     stationAction(action,(goal+1)%4);assert.equal(r.step,step);assert(stationTurn(t).includes('disabled'))
    }
    stationAction(action,goal);stationAction(action,goal);assert.equal(r.step,step+1)
   }
   const h=stationTurn(t)
   assert(h.includes(ask.ja)&&h.includes(reply.ja)&&h.includes('08:30　<b>'+stationNames[last]+'</b>'))
   stationAction('stationNext')
  }
  assert.equal(seen.size,8);assert.deepEqual(r.score,[7,6]);assert(stationTurn(t).includes('6 / 8'))
  stationAction('stationReset');assert.deepEqual(attempt.station.score,[0,0]);assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#lesson/7/7'))
  console.log('Station: 8 exchanges, 16 decisions, 17 aligned examples and both voices, retained time, retry, reset, progress passed')
 }
 if(sounds[j].fieldFocus==='clock'){
  const t=sounds[j],r=attempt.clock,a=t.examples
  assert.equal(j,17);assert.equal(a[0].lat,less[7].cards[4].lat)
  assert(visitLesson(sounds[16]).includes('#sounds/17'))
  for(const g of [72,77])assert(grammarExamples(g).includes('#sounds/17'))
  assert.equal(a.length,12)
  for(const x of a){
   const line=lineWords(x,'exwords',true)
   assert.equal(line.split('data-act="wordInfo"').length-1,x.wg.length)
   for(const w of line.split('class="iw"').slice(1)){
    const positions=['ia','ir','ik','ig'].map(c=>w.indexOf('class="'+c+'"'))
    assert(positions.every((p,n)=>p>0&&(!n||p>positions[n-1])))
   }
   assert.equal(window.CairoAudio[x.lat].length,2)
  }
  assert(Kana.html('rubʕ').includes('miniC')&&Kana.html('rubʕ').includes('<sup>ʕ</sup>'))
  assert.equal(Kana.plain('nuṣṣ'),'ヌッㇲ');assert(Kana.html('nuṣṣ').includes('<sup>ṣ</sup>'))
  assert(Kana.html('iṣ-ṣubḥ').includes('<sup>ḥ</sup>'))
  assert.deepEqual([...r.order].sort(),[0,1,2,3])
  const saved=JSON.stringify(state)
  for(const k of r.order){
   const first=[465,480,495,510][k],final=[465,1200,1215,510][k],last=a[[6,7,9,11][k]]
   const q=clockTurn(t)
   assert(q.includes('data-lat="'+a[k+1].lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   clockAction('clockWrite',final);assert.equal(r.step,0)
   if(k===0){clockAction('clockHear',495);assert(clockTurn(t).includes('disabled'))}
   clockAction('clockHear',first);clockAction('clockHear',first)
   assert.equal(r.step,1)
   const second=clockTurn(t)
   assert(second.includes(a[k+1].ja)&&second.includes(a[[5,5,8,10][k]].ja)&&!second.includes('>'+last.ja+'<'))
   assert(second.includes('data-lat="'+last.lat+'"')&&second.includes('data-i="'+final+'"'))
   if(k===2){clockAction('clockWrite',495);assert(clockTurn(t).includes('disabled'))}
   if(k===3){clockAction('clockWrite',480);assert(clockTurn(t).includes('disabled'))}
   clockAction('clockWrite',final);clockAction('clockWrite',final)
   const h=clockTurn(t)
   assert.equal(r.step,2);assert(h.includes(last.ja)&&h.includes('<b>'+['07:45','20:00','20:15','08:30'][k]+'</b>'))
   assert(h.includes('rotate('+[232.5,240,247.5,255][k]+' 50 50)'))
   assert(h.includes('rotate('+[270,0,90,180][k]+' 50 50)'))
   clockAction('clockNext')
  }
  assert.deepEqual(r.score,[3,2]);assert(clockTurn(t).includes('2 / 4'))
  clockAction('clockReset');assert.deepEqual(attempt.clock.score,[0,0])
  assert.equal(JSON.stringify(state),saved)
  attempt.pass=true;assert(drill(page,j).includes('#lesson/7/6'))
  console.log('Clock: four times, correction, retry, score, reset, hands, 12 aligned lines and voices, progress passed')
 }
 if(sounds[j].fieldFocus==='visit'){
  const t=sounds[j],r=attempt.visit,a=t.examples
  assert.equal(j,16)
  assert(html.includes('#sounds/15')&&resumeLesson(sounds[15]).includes('#sounds/16'))
  for(const g of [144,145])assert(grammarExamples(g).includes('#sounds/16'))
  for(const [x,y] of [[a[0],grammar[144].examples[2]],[a[1],grammar[145].examples[0]],[a[5],less[7].cards[4]],[a[6],less[7].cards[3]]]){
   assert.equal(x.lat,y.lat);assert.equal(x.ar,y.ar)
  }
  assert.equal(Kana.plain('bukra'),'ブㇰラ')
  assert.equal(Kana.plain('imta'),'イㇺタ')
  assert(Kana.html('yinfaʕš').includes('ㇱ')&&Kana.html('yinfaʕš').includes('<sup>ʕ</sup>'))
  assert.deepEqual([...r.order].sort(),[0,1,2])
  for(const k of r.order){
   const q=visitTurn(t)
   assert(q.includes('data-lat="'+a[k+2].lat+'"')&&q.includes('data-rate="0.68"')&&!q.includes('class="ia"'))
   visitAction('visitSay',k);assert.equal(r.step,0)
   if(k===1){visitAction('visitHear',0);assert(visitTurn(t).includes(visitCases[k].ear))}
   visitAction('visitHear',k);visitAction('visitHear',k)
   assert.equal(r.step,1)
   assert(visitTurn(t).includes(a[k+2].ja)&&!visitTurn(t).includes(a[k+5].ja))
   if(k===2){visitAction('visitSay',1);assert(visitTurn(t).includes(visitCases[k].say))}
   visitAction('visitSay',k);visitAction('visitSay',k)
   const h=visitTurn(t)
   assert(h.includes(a[k+5].ja)&&h.includes(visitCases[k].memo)&&h.includes('class="ig"'))
   if(k===2)assert(h.includes('保留')&&!h.includes('imta?')&&!h.includes('bukra'))
   visitAction('visitNext')
  }
  assert.deepEqual(r.score,[2,2]);assert(visitTurn(t).includes('2 / 3'))
  visitAction('visitReset');assert.deepEqual(attempt.visit.score,[0,0])
  attempt.pass=true
  assert(drill(page,j).includes('#lesson/7/3'))
  console.log('Visit: 3 responses, 6 decisions, retry, no implicit booking, word cues and review passed')
 }
 if(sounds[j].fieldFocus==='resume'){
  const t=sounds[j],a=t.examples,r=attempt.resume
  assert.equal(j,15)
  assert(html.includes('#sounds/14')&&waitLesson(sounds[14]).includes('#sounds/15'))
  for(const title of ['提案と控えめな依頼','録音を断られたら']){
   assert(grammarExamples(grammar.findIndex(g=>g.title===title)).includes('#sounds/15'))
  }
  assert(Kana.html('nibdaʔ').includes('<sup>ʔ</sup>'))
  assert(Kana.plain('nikammil').endsWith('ッミㇽ'))
  assert.deepEqual([...r.order].sort(),[0,1,2,3])
  for(const k of r.order){
   const audio=resumeTurn(t)
   assert(audio.includes('data-lat="'+a[k+2].lat+'"')&&audio.includes('data-rate="0.68"')&&!audio.includes('class="ia"'))
   if(k===2){resumeAction('resumePick',1);assert(resumeTurn(t).includes(resumeCases[k][1])&&!r.done)}
   resumeAction('resumePick',k);resumeAction('resumePick',k)
   const pair=resumeTurn(t)
   assert(pair.includes(a[k+2].ja)&&pair.includes(a[k+6].ja)&&pair.includes('class="ig"'))
   if(k===3)assert(pair.includes('tamām, šukran.')&&!pair.includes('nikammil'))
   if(k===2)assert(pair.includes('miš hasaggil.'))
   resumeAction('resumeNext')
  }
  assert.equal(r.score,3)
  assert(resumeTurn(t).includes('3 / 4'))
  resumeAction('resumeReset')
  assert.equal(attempt.resume.at,0)
  attempt.pass=true
  assert(drill(page,j).includes('href="#talk/1"'))
  console.log('Resume: four audio choices, conditional consent, closing, scoring, reset and links passed')
 }
 if(sounds[j].fieldFocus==='wait'){
  const t=sounds[j],r=attempt.wait,a=t.examples
  assert(html.includes('grammar/143')&&grammarExamples(143).includes('sounds/14'))
  for(let i=0;i<3;i++){
   waitAction('waitWho',i)
   assert(waitScene(t,i).includes(a[i].who))
   assert.equal(a[i].lat,a[3+2*i].lat+', '+a[4+2*i].lat+'.')
   assert.equal(a[i+10].lat,a[3+2*i].lat+', aḫallīh?')
   assert.equal(a[4+2*i].lat.split(' ')[0],['istanna','istanni','istannu'][i])
   assert.equal(a[3+2*i].lat,['law samaḥt','law samaḥti','law samaḥtu'][i])
  }
  assert(Kana.plain('samaḥt').endsWith('ㇳ'))
  assert(Kana.plain('samaḥti').endsWith('ティ'))
  assert(Kana.plain('samaḥtu').endsWith('トゥ'))
  assert.equal(new Set(r.order.slice(0,3)).size,3)
  assert.equal(new Set(r.order.slice(3)).size,3)
  for(const [n,k] of r.order.entries()){
   const q=waitTurn(t)
   assert(q.includes('data-lat="'+a[3+2*k+Number(n>=3)].lat+'"')&&!q.includes('class="ia"'))
   if(n===1){waitAction('waitPick',(k+1)%3);assert(waitTurn(t).includes('class="error"'))}
   waitAction('waitPick',k);waitAction('waitPick',k)
   assert(waitTurn(t).includes(a[k].tip)&&waitTurn(t).includes('class="ig"'))
   waitAction('waitNext')
  }
  assert.deepEqual(r.scores,[2,3])
  waitAction('waitReset')
  assert.equal(attempt.wait.at,0)
  attempt.pass=true
  assert(drill(page,j).includes('href="#grammar/143"'))
  console.log('Wait: 3 dialogues, 6 audio prompts, kana, first response scoring, reset passed')
 }
 if(sounds[j].fieldFocus==='media'){
  const t=sounds[j],r=attempt.media
  assert(html.includes('grammar/155')&&html.includes('amsaḥḥa')&&html.includes('amsaḥha'))
  assert.equal(new Set(r.order.map(c=>c.lat)).size,8)
  assert.notEqual(Kana.html('amsaḥha'),Kana.html('amsaḥḥa'))
  assert(Kana.html('amsaḥha').includes('ㇵ')&&Kana.html('samaḥt').includes('ㇳ'))
  for(const [n,c] of r.order.entries()){
   const h=mediaTurn(t)
   assert(h.includes('data-lat="'+c.lat+'"')&&!h.includes('class="ia"'))
   assert.equal(c.item,c.lat.endsWith('a?')?'写真':'録音')
   assert.equal(c.listener,c.lat.includes('samaḥti')?'女性':'男性')
   if(n===2){
    mediaAction('mediaPick','item',c.item==='写真'?'録音':'写真')
    assert(mediaTurn(t).includes('聞き直しましょう'))
   }
   for(const a of n%2?['listener','item']:['item','listener']){
    mediaAction('mediaPick',a,c[a]);mediaAction('mediaPick',a,c[a])
   }
   assert(mediaTurn(t).includes('正解')&&mediaTurn(t).includes('class="ig"'))
   mediaAction('mediaNext')
  }
  assert.deepEqual(r.score,{listener:8,item:7})
  assert(mediaTurn(t).includes('初答の正解数'))
  mediaAction('mediaReset')
  assert.equal(attempt.media.at,0)
  assert.equal(attempt.media.score.item,0)
  attempt.pass=true
  assert(drill(page,j).includes('href="#talk/4"'))
  console.log('Media: all 8 combinations, independent first scores, retry, kana and reset passed')
 }
 if(sounds[j].fieldFocus==='recording'){
  const t=sounds[j],r=attempt.friction
  assert.deepEqual(t.examples.map(e=>e.target),['残して','残して','消して','研究用に限る','聞き手は私だけ','削除を希望'])
  assert.equal(new Set(r.order).size,6)
  assert(Kana.plain('ḫallīh').endsWith('ーㇵ')&&Kana.plain('ḫallī').endsWith('ー')&&Kana.plain('imsaḥu').includes('ㇺ'))
  for(let i=0;i<6;i++){
   const c=t.examples[r.order[i]],q=frictionTurn(t)
   assert(q.includes('data-lat="'+c.lat+'"')&&!q.includes('class="ia"')&&q.includes('data-id="'+c.target+'"'))
   assert.equal(!!c.wg,i>=3)
   if(i===4){frictionAction('frPick',c.target==='研究用に限る'?'削除を希望':'研究用に限る');assert(frictionTurn(t).includes(c.hint))}
   frictionAction('frPick',c.target)
   assert(r.done&&frictionTurn(t).includes(c.note)&&frictionTurn(t).includes('class="ig"'))
   frictionAction('frNext')
  }
  assert(frictionTurn(t).includes('5 / 6'))
  frictionAction('frRestart')
  assert.equal(attempt.friction.at,0)
  assert.equal(attempt.friction.score,0)
  attempt.pass=true
  assert(drill(page,j).includes('href="#talk/4"'))
  console.log('Recording: suffixes, 3 conditions, replay, scoring and role play passed')
 }
 if(sounds[j].fieldFocus==='friction'){
  const t=sounds[j],r=attempt.friction
  assert(html.includes('imsaḥu')&&html.includes('hamsaḥu')&&html.includes('nusḫa'))
  assert.equal(new Set(r.order).size,6)
  for(let i=0;i<6;i++){
   const c=t.examples[r.order[i]]
   const q=frictionTurn(t)
   assert.equal(c.target,i<3||c.lat==='hamsaḥu'?c.lat[0]:c.lat.at(-2))
   assert(q.includes('data-lat="'+c.lat+'"')&&!q.includes('aria-label="'+c.lat))
   if(i===3){frictionAction('frPick',c.target==='h'?'ḥ':'h');assert(frictionTurn(t).includes('もう一度'))}
   frictionAction('frPick',c.target)
   assert(r.done&&frictionTurn(t).includes('正解'))
   frictionAction('frNext')
  }
  assert(frictionTurn(t).includes('5 / 6'))
  frictionAction('frRestart')
  assert.equal(attempt.friction.at,0)
  assert.equal(attempt.friction.score,0)
  console.log('Friction: six blind prompts, answer key, retry, score and reset passed')
  continue
 }
 if(sounds[j].fieldFocus!=='recipient')continue
 assert.equal((html.match(/class="heardEnd"/g)||[]).length,5)
 assert(html.includes('href="#listen/1"')&&html.includes('href="#listen/2"'))
 const t=sounds[j],trial=attempt.recipient
 assert.equal(new Set(trial.ids).size,5)
 for(const example of t.examples){
  const target=wordParts(example)[example.word]
  assert(target.lat.endsWith(example.ending.slice(1)))
  assert.equal(Kana.parse(target.lat).at(-1).closed,example.ending!=='-luku')
  assert(window.CairoAudio[target.lat]?.length===2 && window.CairoAudio[example.lat]?.length===2)
  assert(recipientItem(example).includes('class="heardEnd">'+example.ending.slice(1)))
 }
 for(let pos=0;pos<5;pos++){
  const row=t.examples[trial.ids[pos]]
  if(pos===0){
   handleRecipient('endPick',t.examples.find(x=>x.word===row.word&&x.ending!==row.ending).ending)
   assert(!trial.solved)
   assert(recipientTurn(t).includes('もう一度'))
  }
  handleRecipient('endPick',row.ending)
  assert(trial.solved)
  assert(recipientTurn(t).includes('正解'))
  handleRecipient('endNext')
 }
 assert.equal(trial.score,4)
 assert(recipientTurn(t).includes('4 問正解'))
 handleRecipient('endReset')
 assert.equal(attempt.recipient.pos,0)
 assert.equal(attempt.recipient.score,0)
 attempt.pass=true
 assert(drill(page,j).includes('href="#talk/4"'))
}
console.log('Sound lessons, five suffixes, retry, score and dialogue handoff passed')
page='grammar';htmlCheck(courseMenu())
for(let j=0;j<grammar.length;j++){
 idx=j
 const lesson=grammar[j]
 htmlCheck(lab(page,j))
 assert(chapterOf(j))
 assert.equal(usageCards.filter(c=>c.grammarNo===j).length,3)
 attempt.chosen=lesson.drill.tokens.map((_,k)=>k)
 attempt.pass=true
 const ok=drill(page,j)
 assert(ok.includes('正解'))
 htmlCheck(ok)
}
for(let i=0;i<forms.length+actor.length;i++)htmlCheck(compareForms(i))
for (const f of formCards){assert.equal(wordParts(f).length,1);assert(Kana.html(f.lat))}
page='words'
for(let j=0;j<collections.length;j++){
 range=j;category=-1;htmlCheck(finder())
 for(const k of lessonList(collections[j])){
  category=k;assert.equal(filtered().length,words[groups[k]].length)
 }
}
range=-1;category=-1
for(let i=0;i<Math.ceil(vocab.length/pageSize);i++){wordPage=i;htmlCheck(results())}
for(const w of vocab){
 const options=distractors(w)
 assert.equal(options.length,4)
 assert.equal(options.filter(o=>o.id===w.id).length,1)
 assert.equal(new Set(options.map(o=>o.ja)).size,4)
}
for(const term of ['kitāb','كتاب','キターブ','同意','写本','ʕ']){query=term;assert(filtered().length>0,term)}
query='kitāb';assert.equal(filtered()[0].ar,'كتاب')
assert(cardConnections(filtered()[0]).includes('例文'))
page='saved';query='';htmlCheck(finder())
// Step through an open card in the same order as the filtered results.
const press=(key,editing=false)=>{
 let prevented=false
 modal.events.keydown({key,target:{closest:()=>editing},preventDefault(){prevented=true}})
 return prevented
}
const beforeNav=JSON.stringify(state)
page='words';wordPage=0;category=-1;range=-1;query=''
cardModal(vocab[pageSize-1])
assert(modal.innerHTML.includes('前の単語')&&modal.innerHTML.includes('次の単語'))
assert(modal.innerHTML.includes('data-i="-1" aria-keyshortcuts="ArrowLeft"'))
assert(!press('ArrowRight',true))
assert.equal(detailNav.at,pageSize-1)
assert(press('ArrowRight'))
assert.equal(detailNav.at,pageSize)
assert(modal.innerHTML.includes('data-note="'+vocab[pageSize].id+'"'))
assert(modal.innerHTML.includes('data-lat="'+esc(vocab[pageSize].lat)+'"'))
modal.open=false;modal.events.close()
assert.equal(wordPage,1)
assert.equal(detailNav,null)
cardModal(vocab[pageSize])
stepDetail(-1)
assert.equal(detailNav.at,pageSize-1)
modal.open=false;modal.events.close()
assert.equal(wordPage,0)
query='写本'
const hits=filtered()
assert(hits.length>1)
cardModal(hits[0]);stepDetail(-1);assert.equal(detailNav.at,0)
assert(modal.innerHTML.includes('title="前の単語（←）" disabled'))
stepDetail(1);assert.equal(detailNav.items[detailNav.at],hits[1])
cardModal(hits.at(-1));stepDetail(1);assert.equal(detailNav.at,hits.length-1)
assert(modal.innerHTML.includes('title="次の単語（→）" disabled'))
category=vocab[0].group;query=''
cardModal(vocab[0]);assert(detailNav.items.every(c=>c.group===category))
category=-1;starOnly=true;cardModal(get('w2-0'));assert(!modal.innerHTML.includes('class="detailSteps"'))
starOnly=false;page='saved'
cardModal(get('p1-0'));stepDetail(1);assert.equal(detailNav.items[detailNav.at].id,'w2-0')
page='field';cardModal(phrases[1]);press('ArrowLeft');assert.equal(detailNav.at,0)
page='lesson'
const wordsInLine=wordParts(phrase(7,4)).map(w=>({
 dataset:{ar:w.ar,lat:w.lat,gl:w.gloss},closest:()=>({querySelectorAll:()=>wordsInLine})
}))
const audioLine=lineWords(phrase(7,4),'exwords','audio')
assert.equal((audioLine.match(/data-act="wordAudio"/g)||[]).length,wordsInLine.length)
for(const w of wordsInLine)assert(audioLine.includes('data-lat="'+w.dataset.lat+'"'))
assert(lineWords(phrase(7,4),'exwords',true).includes('data-act="wordInfo"'))
wordDetails(wordsInLine[1])
assert(modal.innerHTML.includes('data-i="1" aria-keyshortcuts="ArrowLeft"'))
press('ArrowLeft');assert.equal(detailNav.at,2)
assert(modal.innerHTML.includes('data-lat="kām"'))
press('ArrowRight');assert.equal(detailNav.at,1)
press('ArrowRight');assert.equal(detailNav.at,0)
assert(modal.innerHTML.includes('data-lat="bukra"'))
openModal('使い方','');assert.equal(detailNav,null);assert(!press('ArrowRight'))
assert.equal(JSON.stringify(state),beforeNav)
console.log('Detail arrows: both directions, pagination, filters, RTL words, notes and keyboard passed')
assert(copticHome().includes('href="#lesson/11/0"'))
assert(copticHome().includes('href="#talk/5"'))
assert(copticHome().includes('聞き取り：教会？ 修道院？ 左？'))
assert(!listLessons(true).includes('lesson/11/'))
assert(!listLessons(false).includes('lesson/11/'))
assert.equal(endlink(11),'coptic')
assert.equal(endlink(10),'nubia')
assert.equal(less[11].cards.length,10)
page='field';category=-3;query='';starOnly=false
assert.equal(filtered().length,less.filter(l=>l.series==='coptic').reduce((sum,l)=>sum+l.cards.length,0))
category=-2;assert.equal(filtered().length,536);for(const id of [519,518,517,516,515,514,513,512,511,510,509,508,507,506,505,504,503,502,501,500,499,498,497,496,495,494,493,492,491,490,489,488,487,486,485,484,483,482,481,480,479,478,477,476,475,474,473,472,471,470,469,468,467,466,465,464,463,462,461,460,459,458,457,456,455,454,453,452,451,450,449,448,447,446,445,444,443,442,441,440,439,438,437,436,435,434,433,432,431,430,429,428,427,426,425,424,423,422,421,420,419,418,417,416,415,414,413,412,411,410,409,408,407,406,405,404,403,402,401,400,399,398,397,396,395,394,393,392,391,390,389,388,387,386,385,384,383,382,381,380,379,378,377,376,375,374,373,372,371,370,369,368,367,366,365,364,363,362,361,360,359,358,357,356,355,354,353,352,351,350,349,348,347,346,345,344,343,342,341,340,339,338,337,336,335,334,333,332,331,330,329,328,327,326,325,324,323,322,321,320,319,318,317,316,315,314,313,312,311,310,309,308,307,306,305,304,303,302,301,300,299,298,297,296,295,294,293,292,291,290,289,288,287,286,285,284,283,282,281,280,279,278,277,276,275,274,273,272,271,270,269,268,267,266,265,264,263,262,261,260,259,258,257,256,255,254,253,252,251,250,249,248,247,246,245,244,243,242,241,240,239,238,237,236,235,234,233,232,231,230,229,228,227,226,225,224,223,222,221,220,219,218,217,216,215,214,213,212,211,210,209,208,207,206,205,204,203,202,201,200,199,198,197,196,195,194,193,192,191,190,189,188,187,186,185,184,183,182,181,180,179,178,177,176,175,174,173,172,171,170,169,168,167,166,165,164,163,162,161,160,159,158,157,156,155,154,153,152,151,150,149,148,147,146,145,144,143,140,137,134,131,128,125,122,119,116,113,110,107,104,101,98,96,94,90,86,82,78,74,70,66,62,58,54,50,46,42,38,34,30,26,22,19,13])assert(filtered().some(c=>c.id==="p10-"+id))
assert.equal(JSON.stringify(state),beforeNav)
console.log('Coptic lesson menu, listening and separate categories passed')
{
 const original=JSON.stringify(state),i=15,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),9);assert.equal(DATA.dialogues[9].partner,'初対面の信徒（男性）')
 htmlCheck(html)
 for(const route of ['lesson/15/0','talk/9','copticlisten/15'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/15/'));assert(!digHome().includes('lesson/15/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/9"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
 console.log('Coptic 02: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=16,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),10);assert.equal(DATA.dialogues[10].partner,'教会の司祭（架空）')
 htmlCheck(html);assert(html.includes('司祭への敬称 Abouna・Odsak'));assert(html.includes('コプト正教会公式：司祭の呼称の使用例'))
 for(const route of ['lesson/16/0','talk/10','copticlisten/16'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/16/'));assert(!digHome().includes('lesson/16/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/10"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 03: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=17,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),11);assert.equal(DATA.dialogues[11].partner,'修道院の修道士（架空）')
 htmlCheck(html);assert(html.includes('コプト正教会公式：修道士の呼称の使用例'));assert(html.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 初めてを表す口語'))
 for(const route of ['lesson/17/0','talk/11','copticlisten/17'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/17/'));assert(!digHome().includes('lesson/17/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/11"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 04: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=18,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),12);assert.equal(DATA.dialogues[12].partner,'修道院の電話受付（架空）')
 htmlCheck(html);assert(html.includes('コプト正教会公式：修道院運営指針'));assert(html.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可を求めるカイロ口語'))
 for(const route of ['lesson/18/0','talk/12','copticlisten/18'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/18/'));assert(!digHome().includes('lesson/18/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/12"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 05: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=19,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),13);assert.equal(DATA.dialogues[13].partner,'教会の案内係（架空）')
 htmlCheck(html);assert(html.includes('アレクサンドリア・聖タクラ教会'));assert(html.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ カイロ口語の時刻表現'))
 for(const route of ['lesson/19/0','talk/13','copticlisten/19'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/19/'));assert(!digHome().includes('lesson/19/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/13"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 06: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=20,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),14);assert.equal(DATA.dialogues[14].partner,'修道院の案内係（架空）')
 htmlCheck(html);assert(html.includes('聖アントニオス修道院公式'));assert(html.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定命令と禁止表現'))
 for(const route of ['lesson/20/0','talk/14','copticlisten/20'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/20/'));assert(!digHome().includes('lesson/20/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/14"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 07: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=21,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),15);assert.equal(DATA.dialogues[15].partner,'教会の案内係（架空・撮影相談）')
 htmlCheck(html);assert(html.includes('聖マリア・聖モーセ修道院公式'));assert(html.includes('オレゴン大学：エジプト口語入門'))
 for(const route of ['lesson/21/0','talk/15','copticlisten/21'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/21/'));assert(!digHome().includes('lesson/21/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/15"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 08: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=22,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),16);assert.equal(DATA.dialogues[16].partner,'教会の案内係（架空・聖堂内部）')
 htmlCheck(html);assert(html.includes('米国南部コプト正教会教区の教会建築教材'));assert(html.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプト口語の指示詞'))
 for(const route of ['lesson/22/0','talk/16','copticlisten/22'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/22/'));assert(!digHome().includes('lesson/22/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/16"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 09: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=23,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),17);assert.equal(DATA.dialogues[17].partner,'教会・修道院の案内係（架空・由緒）')
 htmlCheck(html);assert(html.includes('コプト正教会公式：聖マカリオス修道院の名称'));assert(html.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ カイロ口語の疑問文'))
 for(const route of ['lesson/23/0','talk/17','copticlisten/23'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/23/'));assert(!digHome().includes('lesson/23/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/17"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 10: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=24,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),18);assert.equal(DATA.dialogues[18].partner,'教会の案内係（架空・典礼語）')
 htmlCheck(html);assert(html.includes('コプト正教会公式：コプト聖歌と音楽'));assert(html.includes('米国南部コプト正教会教区：Agpeya'))
 for(const route of ['lesson/24/0','talk/18','copticlisten/24'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/24/'));assert(!digHome().includes('lesson/24/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/18"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 11: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=25,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),19);assert.equal(DATA.dialogues[19].partner,'教会の案内係（架空・発音伝承）')
 htmlCheck(html);assert(html.includes('James P. Allen：Coptic Phonology'));assert(html.includes('コプト正教会公式：聖歌の口頭伝承と指導者'))
 for(const route of ['lesson/25/0','talk/19','copticlisten/25'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/25/'));assert(!digHome().includes('lesson/25/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/19"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 12: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=26,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),20);assert.equal(DATA.dialogues[20].partner,'図書館の案内係（架空・閲覧相談）')
 htmlCheck(html);assert(html.includes('コプト正教会公式：中央教皇図書館'));assert(html.includes('Hill Museum & Manuscript Library'))
 for(const route of ['lesson/26/0','talk/20','copticlisten/26'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/26/'));assert(!digHome().includes('lesson/26/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/20"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 13: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=27,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),21);assert.equal(DATA.dialogues[21].partner,'写本担当者（架空・年代と来歴）')
 htmlCheck(html);assert(html.includes('Oxford Handbook：Issues and Methodologies'));assert(html.includes('PAThs研究：コプト写本'))
 for(const route of ['lesson/27/0','talk/21','copticlisten/27'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/27/'));assert(!digHome().includes('lesson/27/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/21"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 14: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=28,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),22);assert.equal(DATA.dialogues[22].partner,'教会の案内係（架空・碑文と壁画）')
 htmlCheck(html);assert(html.includes('Claremont Coptic Encyclopedia：Inscriptions'));assert(html.includes('ARCE：聖アントニオス修道院'))
 for(const route of ['lesson/28/0','talk/22','copticlisten/28'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/28/'));assert(!digHome().includes('lesson/28/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/22"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 15: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=29,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),23);assert.equal(DATA.dialogues[23].partner,'写本担当者（架空・写真と利用条件）')
 htmlCheck(html);assert(html.includes('画像複製と出版許可の別申請'));assert(html.includes('ARCE：アーカイブの利用条件'))
 for(const route of ['lesson/29/0','talk/23','copticlisten/29'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/29/'));assert(!digHome().includes('lesson/29/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/23"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 16: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=30,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),24);assert.equal(DATA.dialogues[24].partner,'研究案内担当者（架空・協力と連絡）')
 htmlCheck(html);assert(html.includes('教皇写本センター'));assert(html.includes('研究協力の自発性・プライバシー'))
 for(const route of ['lesson/30/0','talk/24','copticlisten/30'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/30/'));assert(!digHome().includes('lesson/30/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/24"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 17: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=31,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),25);assert.equal(DATA.dialogues[25].partner,'修道院の案内係（架空・日課と歴史）')
 htmlCheck(html);assert(html.includes('修道生活の背景'));assert(html.includes('修道士のプライバシー'))
 for(const route of ['lesson/31/0','talk/25','copticlisten/31'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/31/'));assert(!digHome().includes('lesson/31/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/25"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 18: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=32,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),26);assert.equal(DATA.dialogues[26].partner,'修道院の案内係（架空・飲食と帰路）')
 htmlCheck(html);assert(html.includes('黙想施設の用途・予約条件'));assert(html.includes('アラビア語の予約案内'))
 for(const route of ['lesson/32/0','talk/26','copticlisten/32'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/32/'));assert(!digHome().includes('lesson/32/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/26"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 19: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=33,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),27);assert.equal(DATA.dialogues[27].partner,'修道院の案内係（架空・感謝と再訪）')
 htmlCheck(html);assert(html.includes('感謝する（mutšakkir'));assert(html.includes('感謝・別れの口語表現'))
 for(const route of ['lesson/33/0','talk/27','copticlisten/33'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/33/'));assert(!digHome().includes('lesson/33/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/27"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 20: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=34,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),28);assert.equal(DATA.dialogues[28].partner,'写本担当者（架空・番号照合）')
 htmlCheck(html);assert(html.includes('raʔm（番号）'));assert(html.includes('Vat.copt. の請求記号'))
 for(const route of ['lesson/34/0','talk/28','copticlisten/34'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/34/'));assert(!digHome().includes('lesson/34/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/28"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 21: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=35,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),29);assert.equal(DATA.dialogues[29].partner,'写本担当者（架空・判読相談）')
 htmlCheck(html);assert(html.includes('TEI P5 unclear'));assert(html.includes('TEI P5 rdg'))
 for(const route of ['lesson/35/0','talk/29','copticlisten/35'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/35/'));assert(!digHome().includes('lesson/35/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/29"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 22: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=37,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),31);assert.equal(DATA.dialogues[31].partner,'聖歌担当者（架空・区間調査）')
 htmlCheck(html);assert(html.includes('laḥn（旋律）'));assert(html.includes('会衆・奉仕者・応唱の役割'))
 for(const route of ['lesson/37/0','talk/31','copticlisten/37'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/37/'));assert(!digHome().includes('lesson/37/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/31"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 23: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=43,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),37);assert.equal(DATA.dialogues[37].partner,'教会の案内係（架空・暦と祭日）')
 htmlCheck(html);assert(html.includes('ṣōm（斎・断食）'));assert(html.includes('祭日・斎の用語と典礼暦'))
 for(const route of ['lesson/43/0','talk/37','copticlisten/43'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/43/'));assert(!digHome().includes('lesson/43/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/37"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 24: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=46,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),40);assert.equal(DATA.dialogues[40].partner,'訪問案内係（架空・聖ミーナ）')
 htmlCheck(html);assert(html.includes('dēr（修道院、辞書の宗教語彙）'));assert(html.includes('マルユートの聖ミーナ修道院（現代の沿革）'))
 for(const route of ['lesson/46/0','talk/40','copticlisten/46'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/46/'));assert(!digHome().includes('lesson/46/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/40"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 25: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=51,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),45);assert.equal(DATA.dialogues[45].partner,'教会の朗読担当者（架空・聖書参照）')
 htmlCheck(html);assert(html.includes('sifr（聖書の一書）'));assert(html.includes('聖書朗読箇所・書名・章節番号とコプト語版・アラビア語版'))
 for(const route of ['lesson/51/0','talk/45','copticlisten/51'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/51/'));assert(!digHome().includes('lesson/51/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/45"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 26: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=53,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),47);assert.equal(DATA.dialogues[47].partner,'教会の資料担当者（架空・沿革調査）')
 htmlCheck(html);assert(html.includes('binā（建設）'));assert(html.includes('教会の建設・奉献・修復年、寄進者の銘文と口承'))
 for(const route of ['lesson/53/0','talk/47','copticlisten/53'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/53/'));assert(!digHome().includes('lesson/53/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/47"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 27: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=55,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),49);assert.equal(DATA.dialogues[49].partner,'修道院の写本担当者（架空・材質と保存）')
 htmlCheck(html);assert(html.includes('riqq（羊皮紙・専門語）'));assert(html.includes('写本の材質・製本・欠葉・破損と安全な閲覧'))
 for(const route of ['lesson/55/0','talk/49','copticlisten/55'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/55/'));assert(!digHome().includes('lesson/55/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/49"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 28: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=59,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),53);assert.equal(DATA.dialogues[53].partner,'修道院の写本担当者（架空・欄外注記と筆跡）')
 htmlCheck(html);assert(html.includes('hāmiš（欄外・書誌語）'));assert(html.includes('写本の欄外注記・訂正・筆跡を見分ける根拠'))
 for(const route of ['lesson/59/0','talk/53','copticlisten/59'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/59/'));assert(!digHome().includes('lesson/59/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/53"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 29: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=61,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),55);assert.equal(DATA.dialogues[55].partner,'修道院の写本担当者（架空・筆写と所蔵の記録）')
 htmlCheck(html);assert(html.includes('nāsiḫ（筆写者・書誌語）'));assert(html.includes('写本の筆写者・寄進者・所蔵印・旧蔵者を区別する'))
 for(const route of ['lesson/61/0','talk/55','copticlisten/61'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/61/'));assert(!digHome().includes('lesson/61/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/55"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 30: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=64,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),58);assert.equal(DATA.dialogues[58].partner,'修道院の写本担当者（架空・対訳調査）')
 htmlCheck(html);assert(html.includes('ʕamūdēn（二欄）'));assert(html.includes('コプト語・アラビア語併記写本：翻訳元・対訳の対応・相違点を尋ねる'))
 for(const route of ['lesson/64/0','talk/58','copticlisten/64'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/64/'));assert(!digHome().includes('lesson/64/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/58"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 31: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=67,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),61);assert.equal(DATA.dialogues[61].partner,'写本研究の相談相手（架空）')
 htmlCheck(html);assert(html.includes('nusḫitēn（二写本）'));assert(html.includes('別写本の所在・同一箇所の比較・異同の記録'))
 for(const route of ['lesson/67/0','talk/61','copticlisten/67'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/67/'));assert(!digHome().includes('lesson/67/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/61"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 32: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=72,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),66);assert.equal(DATA.dialogues[66].partner,'教会の資料担当者（架空・訪問記録の確認）')
 htmlCheck(html);assert(html.includes('rāgiʕ（見直す）'));assert(html.includes('補足：訪問記録の読み合わせ・聞き返し・訂正'))
 for(const route of ['lesson/72/0','talk/66','copticlisten/72'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/72/'));assert(!digHome().includes('lesson/72/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/66"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 33: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=74,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),68);assert.equal(DATA.dialogues[68].partner,'教会の資料担当者（架空・追加資料と再訪）')
 htmlCheck(html);assert(html.includes('risāla（メッセージ）'));assert(html.includes('補足：訪問後の追加資料の依頼と再訪日時の調整'))
 for(const route of ['lesson/74/0','talk/68','copticlisten/74'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/74/'));assert(!digHome().includes('lesson/74/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/68"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 34: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=76,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),70);assert.equal(DATA.dialogues[70].partner,'教会の資料担当者（架空・画像対応表と利用条件）')
 htmlCheck(html);assert(html.includes('malaff（ファイル）'));assert(html.includes('補足：資料画像のファイル名・原資料との対応表・利用範囲の確認'))
 for(const route of ['lesson/76/0','talk/70','copticlisten/76'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/76/'));assert(!digHome().includes('lesson/76/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/70"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 35: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=78,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),72);assert.equal(DATA.dialogues[72].partner,'教会の聖歌担当者（架空・録音条件の確認）')
 htmlCheck(html);assert(html.includes('laḥn（聖歌）'));assert(html.includes('補足：聖歌の録音停止・再開の合図と話者名の記載'))
 for(const route of ['lesson/78/0','talk/72','copticlisten/78'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/78/'));assert(!digHome().includes('lesson/78/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/72"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 36: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=80,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),74);assert.equal(DATA.dialogues[74].partner,'教会の聖歌担当者（架空・伝承経路と資料比較）')
 htmlCheck(html);assert(html.includes('laḥn（聖歌）'));assert(html.includes('補足：聖歌を習った時期・教本・録音・口伝の比較'))
 for(const route of ['lesson/80/0','talk/74','copticlisten/80'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/80/'));assert(!digHome().includes('lesson/80/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/74"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 37: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=82,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),76);assert.equal(DATA.dialogues[76].partner,'修道院の資料担当者（架空・資料返却と番号確認）')
 htmlCheck(html);assert(html.includes('raggaʕ（返す）'));assert(html.includes('補足：閲覧資料の返却・未確認の所蔵番号と出典の確認'))
 for(const route of ['lesson/82/0','talk/76','copticlisten/82'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/82/'));assert(!digHome().includes('lesson/82/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/76"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 38: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=86,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),80);assert.equal(DATA.dialogues[80].partner,'修道院の資料担当者（架空・女性調査者への応答）')
 htmlCheck(html);assert(html.includes('aṣl（原物）'));assert(html.includes('補足：写本の原物・写真複製・校訂刊本・目録記述を区別する'))
 for(const route of ['lesson/86/0','talk/80','copticlisten/86'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/86/'));assert(!digHome().includes('lesson/86/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/80"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 39: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=89,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),83);assert.equal(DATA.dialogues[83].partner,'修道院の資料担当者（架空・女性調査者への応答）')
 htmlCheck(html);assert(html.includes('dawwar ʕala（探す）'));assert(html.includes('補足：電子目録の検索・画像リンクの確認と照会'))
 for(const route of ['lesson/89/0','talk/83','copticlisten/89'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/89/'));assert(!digHome().includes('lesson/89/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/83"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 40: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=92,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),86);assert.equal(DATA.dialogues[86].partner,'教会の案内担当者（架空・女性調査者への応答）')
 htmlCheck(html);assert(html.includes('maʕmūdiyya（洗礼）'));assert(html.includes('補足：洗礼・婚配礼儀の見学と招待・撮影の同意'))
 for(const route of ['lesson/92/0','talk/86','copticlisten/92'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/92/'));assert(!digHome().includes('lesson/92/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/86"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 41: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=95,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),89);assert.equal(DATA.dialogues[89].partner,'女子修道院の受付係（男性）')
 htmlCheck(html);assert(html.includes('rāhba（修道女）'));assert(html.includes('補足：女子修道院で修道女・院長・訪問担当者を区別して面会を頼む'))
 for(const route of ['lesson/95/0','talk/89','copticlisten/95'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/95/'));assert(!digHome().includes('lesson/95/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/89"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 42: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=98,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),92);assert.equal(DATA.dialogues[92].partner,'教会の案内係（架空・方位と見取図）')
 htmlCheck(html);assert(html.includes('šamāl（北）'));assert(html.includes('補足：聖堂の方位と見取図を確認する'))
 for(const route of ['lesson/98/0','talk/92','copticlisten/98'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/98/'));assert(!digHome().includes('lesson/98/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/92"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 43: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}

{
 const original=JSON.stringify(state),i=101,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),95);assert.equal(DATA.dialogues[95].partner,'洞窟教会の案内係（架空・岩壁の彫刻）')
 htmlCheck(html);assert(html.includes('naʔš bāriz（浮彫り）'));assert(html.includes('補足：モカッタムの洞窟教会で岩壁の彫刻と聖書の場面を尋ねる'))
 for(const route of ['lesson/101/0','talk/95','copticlisten/101'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/101/'));assert(!digHome().includes('lesson/101/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/95"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 44: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}

{
 const original=JSON.stringify(state),i=104,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),98);assert.equal(DATA.dialogues[98].partner,'教会の案内係（架空・教会史の冊子）')
 htmlCheck(html);assert(html.includes('ṣafḥit il-ʕinwān（表題紙）'));assert(html.includes('補足：教会史の小冊子を入手し、著者・刊行年・翻訳の出所を確認する'))
 for(const route of ['lesson/104/0','talk/98','copticlisten/104'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/104/'));assert(!digHome().includes('lesson/104/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/98"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 45: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}

{
 const original=JSON.stringify(state),i=107,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),101);assert.equal(DATA.dialogues[101].partner,'教会の聖歌案内係（架空・伴奏楽器）')
 htmlCheck(html);assert(html.includes('musallas（トライアングル）'));assert(html.includes('補足：聖歌に伴うシンバルとトライアングル、シストルムの史料を尋ねる'))
 for(const route of ['lesson/107/0','talk/101','copticlisten/107'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/107/'));assert(!digHome().includes('lesson/107/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/101"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 46: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=110,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),104);assert.equal(DATA.dialogues[104].partner,'教会の案内係（架空・シナクサリオン）')
 htmlCheck(html);assert(html.includes('seneksār（シナクサリオン）'));assert(html.includes('補足：シナクサリオンの聖人伝・記念日と史料の出典を尋ねる'))
 for(const route of ['lesson/110/0','talk/104','copticlisten/110'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/110/'));assert(!digHome().includes('lesson/110/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/104"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 47: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=113,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),107);assert.equal(DATA.dialogues[107].partner,'教会の案内係（架空・献香と香炉）')
 htmlCheck(html);assert(html.includes('šūriyya（香炉の教会語）'));assert(html.includes('補足：香炉・献香の典礼名称と象徴について尋ねる'))
 for(const route of ['lesson/113/0','talk/107','copticlisten/113'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/113/'));assert(!digHome().includes('lesson/113/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/107"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 48: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=116,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),110);assert.equal(DATA.dialogues[110].partner,'教会の案内係（架空・三つの聖体礼儀）')
 htmlCheck(html);assert(html.includes('ḫūlāgi（典礼書）'));assert(html.includes('補足：バシレイオス・グレゴリオス・キュリロスの聖体礼儀と典礼書の版を尋ねる'))
 for(const route of ['lesson/116/0','talk/110','copticlisten/116'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/116/'));assert(!digHome().includes('lesson/116/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/110"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 49: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=119,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),113);assert.equal(DATA.dialogues[113].partner,'教会の案内係（架空・時課祈祷書）')
 htmlCheck(html);assert(html.includes('agbiyya（時課祈祷書）'));assert(html.includes('補足：アガビヤ（時課祈祷書）と時課・詩編の箇所を尋ねる'))
 for(const route of ['lesson/119/0','talk/113','copticlisten/119'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/119/'));assert(!digHome().includes('lesson/119/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/113"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 50: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=122,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),116);assert.equal(DATA.dialogues[116].partner,'修道院の案内係（架空・歴史的建物と僧房）')
 htmlCheck(html);assert(html.includes('ḥiṣn（城塞）'));assert(html.includes('補足：ワディ・ナトルーンの修道院で旧城塞・共同食堂・製粉所・僧房を尋ねる'))
 for(const route of ['lesson/122/0','talk/116','copticlisten/122'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/122/'));assert(!digHome().includes('lesson/122/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/116"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 51: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=125,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),119);assert.equal(DATA.dialogues[119].partner,'教会の案内係（架空・奉仕と位階）')
 htmlCheck(html);assert(html.includes('šammās（執事・奉仕者）'));assert(html.includes('補足：執事・朗読者・聖歌指導者の役割と位階を尋ねる'))
 for(const route of ['lesson/125/0','talk/119','copticlisten/125'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/125/'));assert(!digHome().includes('lesson/125/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/119"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 52: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=128,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),122);assert.equal(DATA.dialogues[122].partner,'教会の案内係（架空・典礼衣装）')
 htmlCheck(html);assert(html.includes('tūnya（典礼用長衣）'));assert(html.includes('補足：奉仕者の典礼衣装（トゥニヤと帯）・着方・名称を尋ねる'))
 for(const route of ['lesson/128/0','talk/122','copticlisten/128'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/128/'));assert(!digHome().includes('lesson/128/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/122"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 53: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=131,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),125);assert.equal(DATA.dialogues[125].partner,'教会の案内係（架空・聖人の記念と逝去者の祈り）')
 htmlCheck(html);assert(html.includes('tarḥīm（逝去者の祈り）'));assert(html.includes('補足：聖人の記念と逝去者の祈り（タルヒーム）・名前の記録'))
 for(const route of ['lesson/131/0','talk/125','copticlisten/131'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/131/'));assert(!digHome().includes('lesson/131/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/125"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 54: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=136,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),130);assert.equal(DATA.dialogues[130].partner,'教会の案内係（架空・枝の主日の行列）')
 htmlCheck(html);assert(html.includes('dōra（行列）'));assert(html.includes('補足：枝の主日の行列と福音朗読の場所を尋ねる'))
 for(const route of ['lesson/136/0','talk/130','copticlisten/136'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/136/'));assert(!digHome().includes('lesson/136/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/130"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 55: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=139,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),133);assert.equal(DATA.dialogues[133].partner,'教会の案内係（架空・聖月曜日の朗読表）')
 htmlCheck(html);assert(html.includes('kitāb il-baṣḫa（聖週間の典礼書）'));assert(html.includes('補足：聖週間の朗読箇所を典礼書で探す'))
 for(const route of ['lesson/139/0','talk/133','copticlisten/139'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/139/'));assert(!digHome().includes('lesson/139/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9]);assert(less[i].cards[7].lat.includes('itnāšar li-ḥadd arbaʕa w-ʕišrīn'));assert(less[i].cards[11].lat.startsWith('tisaʕtāšar.'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/133"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 56: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 for(const i of [10,143,146,149,152,155,156,158,159,162]) for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 const original=JSON.stringify(state),i=142,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),136);assert.equal(DATA.dialogues[136].partner,'教会の案内係（架空・聖木曜日の洗足）')
 htmlCheck(html);assert(html.includes('ṣalāt il-laqqān（ラッカーンの祈り）'));assert(html.includes('補足：聖木曜日の洗足をどこから見学できますか'))
 for(const route of ['lesson/142/0','talk/136','copticlisten/142'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/142/'));assert(!digHome().includes('lesson/142/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,11]);assert(less[i].cards[9].lat.includes('sībi l-mamarr'));assert(less[10].cards[6].memo.includes('縦軸'));assert(less[10].cards[7].memo.includes('横軸'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/136"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 57: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=145,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),139);assert.equal(DATA.dialogues[139].partner,'教会の案内係（架空・聖金曜日の行列）')
 htmlCheck(html);assert(html.includes('id-dafna（埋葬の儀式）'));assert(html.includes('補足：聖金曜日の行列と埋葬の儀式を聞き分ける'))
 for(const route of ['lesson/145/0','talk/139','copticlisten/145'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/145/'));assert(!digHome().includes('lesson/145/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9]);assert(less[i].cards[11].lat.includes('šūfi ṣ-ṣafḥa'));assert(less[10].cards[16].lat.includes('fi l-mawʔif'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/139"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 58: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=148,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),142);assert.equal(DATA.dialogues[142].partner,'教会の案内係（架空・聖土曜日の朗読）')
 htmlCheck(html);assert(html.includes('sifr ir-ruʔya（黙示録）'));assert(html.includes('補足：聖土曜日の黙示録朗読を式次第で探す'))
 for(const route of ['lesson/148/0','talk/142','copticlisten/148'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/148/'));assert(!digHome().includes('lesson/148/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,9,11]);assert(less[i].cards[5].lat.includes('šūfi ṣ-ṣafḥa'));assert(less[10].cards[25].lat.includes('ṭabīʕiyya'));assert.equal(DATA.dialogues[142].turns.length,6)
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/142"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 59: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=151,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),145);assert.equal(DATA.dialogues[145].partner,'教会の案内係（架空・復活祭の挨拶）')
 htmlCheck(html);assert(html.includes('it-taḥiyya（挨拶）'));assert(html.includes('補足：復活祭の挨拶と応答を聞き分ける'))
 for(const route of ['lesson/151/0','talk/145','copticlisten/151'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/151/'));assert(!digHome().includes('lesson/151/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert(less[i].cards[5].lat.includes('fi t-taḥiyya'));assert(less[10].cards[36].lat.includes('mīn radd ʕalēh'));assert.equal(DATA.dialogues[145].turns.length,6)
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/145"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 60: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=154,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),148);assert.equal(DATA.dialogues[148].partner,'教会の案内係（架空・二つの祭）')
 htmlCheck(html);assert(html.includes('ʕīd il-ʕanṣra（聖霊降臨祭）'));assert(html.includes('補足：昇天祭と聖霊降臨祭を教会暦で確かめる'))
 for(const route of ['lesson/154/0','talk/148','copticlisten/154'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/154/'));assert(!digHome().includes('lesson/154/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert(less[i].cards[9].lat.includes('šūfi s-saṭr'));assert(less[10].cards[49].lat.includes('it-tartīb'));assert.equal(DATA.dialogues[148].turns.length,6)
 for(const j of [3,7])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/148"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 61: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=157,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),151);assert.equal(DATA.dialogues[151].partner,'教会の案内係（架空・使徒の断食）')
 htmlCheck(html);assert(html.includes('ṣōm ir-rusul（使徒の断食）'));assert(html.includes('補足：使徒の断食はいつまで？｜教会暦で使徒祭を探す'))
 for(const route of ['lesson/157/0','talk/151','copticlisten/157'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/157/'));assert(!digHome().includes('lesson/157/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,9,11]);assert(less[i].cards[3].lat.includes('fi t-taʔwīm'));assert(less[10].cards[62].lat.includes('zayy ma huwwa'));assert.equal(DATA.dialogues[151].turns.length,6)
 for(const j of [1,9])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/151"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 62: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=160,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),154);assert.equal(DATA.dialogues[154].partner,'教会の案内係（架空・使徒祭のラッカーン）')
 htmlCheck(html);assert(html.includes('laqqān ʕīd ir-rusul（使徒祭のラッカーン）'));assert(html.includes('補足：使徒祭のラッカーン｜典礼書の見出しと祈りの言語'))
 for(const route of ['lesson/160/0','talk/154','copticlisten/160'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/160/'));assert(!digHome().includes('lesson/160/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert(less[i].cards[7].lat.includes('fi t-tartīb'));assert(less[10].cards[73].lat.includes('ṣilit il-ʔarāba'));assert.equal(DATA.dialogues[154].turns.length,6)
 for(const j of [7,9,11])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/154"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 63: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=163,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),157);assert.equal(DATA.dialogues[157].partner,'教会の案内係（架空・対訳の行と会衆の応答）')
 htmlCheck(html);assert(html.includes('maradd iš-šaʕb（会衆の応答）'));assert(html.includes('補足：対訳の典礼書｜会衆の応答はどこから、どこをもう一度？'))
 for(const route of ['lesson/163/0','talk/157','copticlisten/163'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/163/'));assert(!digHome().includes('lesson/163/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,9,11]);assert(less[i].cards[5].lat.includes('šūfi t-targama'));assert(less[10].cards[86].lat.includes('abʕathāš'));assert.equal(DATA.dialogues[157].turns.length,6)
 for(const j of [0,6,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/157"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 64: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=166,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,10);assert.equal(digTalk(i),160);assert.equal(DATA.dialogues[160].partner,'教会の案内係（架空・音写と訳の区別）')
 htmlCheck(html);assert(html.includes('in-nuṭʔ（発音）'));assert(html.includes('補足：典礼書の三行｜アラビア文字の行は訳ですか？'))
 for(const route of ['lesson/166/0','talk/160','copticlisten/166'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/166/'));assert(!digHome().includes('lesson/166/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,9]);assert(less[i].cards[5].lat.includes('miš it-targama'));assert(less[10].cards[93].lat.includes('masaḥt'));assert.equal(DATA.dialogues[160].turns.length,5)
 for(const j of [2,5,6])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/160"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 65: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=169,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),163);assert.equal(DATA.dialogues[163].partner,'教会の案内係（架空・欄外指示と応答）')
 htmlCheck(html);assert(html.includes('il-maradd nafsu（応答句そのもの）'));assert(html.includes('補足：典礼書の欄外指示｜声に出すのはどの行？'))
 for(const route of ['lesson/169/0','talk/163','copticlisten/169'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/169/'));assert(!digHome().includes('lesson/169/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,11]);assert(less[i].cards[5].lat.includes('ʕala š-šammās'));assert(less[10].cards[101].lat.includes('mafīš radd'));assert.equal(DATA.dialogues[163].turns.length,6)
 for(const j of [0,4,6])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [99,100,101])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/163"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 66: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=172,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),166);assert.equal(DATA.dialogues[166].partner,'教会の案内係（架空・参照先と再開位置）')
 htmlCheck(html);assert(html.includes('ṣafḥa tānya（別のページ）'));assert(html.includes('補足：典礼書の参照先｜本文の何行目に戻る？'))
 for(const route of ['lesson/172/0','talk/166','copticlisten/172'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/172/'));assert(!digHome().includes('lesson/172/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert(less[i].cards[5].lat.includes('iftaḥi ʕala ṣafḥa'));assert(less[10].cards[109].lat.includes('amsaḥha kamān'));assert.equal(DATA.dialogues[166].turns.length,6)
 for(const j of [4,8,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [108,109,110])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['別のページの番号','最初の行だけ','数字の後の3行目'])
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/166"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 67: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=175,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),169);assert.equal(DATA.dialogues[169].partner,'教会の案内係（架空・異なる版の照合）')
 htmlCheck(html);assert(html.includes('nafs il-ʕinwān（同じ見出し）'));assert(html.includes('補足：版の違う典礼書｜同じ書き出しが二つある'))
 for(const route of ['lesson/175/0','talk/169','copticlisten/175'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/175/'));assert(!digHome().includes('lesson/175/'))
 assert.equal(endlink(i),'coptic')
 for(const c of less[i].cards){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[7,9,11]);assert(less[i].cards[5].lat.includes('hiyya hiyya'));assert(less[10].cards[118].lat.includes('hina dilwaʔti'));assert.equal(DATA.dialogues[169].turns.length,6)
 for(const j of [0,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [117,118,119])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['晩の献香式にも同じ祈りがある','上の大見出し','8ページと12ページ'])
 assert.equal(less[i].tip.split('fa-l-naškur').length,3);assert(!window.CairoAudio['fa-l-naškur'])
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/169"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 68: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=178,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),172);assert.equal(DATA.dialogues[172].partner,'教会の案内係（架空・応答の照合）')
 htmlCheck(html);assert(html.includes('marratēn（2回）'));assert(html.includes('補足：同じ応答が二度出たら｜直前の呼びかけを探す'))
 for(const route of ['lesson/178/0','talk/172','copticlisten/178'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/178/'));assert(!digHome().includes('lesson/178/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(126)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,3,11]);assert(less[i].cards[5].lat.includes('fi l-marratēn'));assert(less[10].cards[127].lat.includes('ḫamsa, talāta'));assert.equal(DATA.dialogues[172].turns.length,6)
 for(const j of [0,2,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [126,127,128])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['この部分で2回','2回目の応答の上','教皇についての話の後'])
 assert.equal(less[i].tip.split('主よ、あわれんでください').length,3);assert(less[i].tip.includes('#lesson/175/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/172"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 69: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=181,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),175);assert.equal(DATA.dialogues[175].partner,'教会の案内係（架空・改行の照合）')
 htmlCheck(html);assert(html.includes('saṭrēn（二行）'));assert(html.includes('補足：改行の違う連祷｜助祭と司祭の間を探す'))
 for(const route of ['lesson/181/0','talk/175','copticlisten/181'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/181/'));assert(!digHome().includes('lesson/181/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(135)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,11]);assert(less[i].cards[5].lat.includes('wi-saṭrēn'));assert(less[10].cards[135].lat.includes('ḥadd tāni'));assert.equal(DATA.dialogues[175].turns.length,6)
 for(const j of [0,4,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [135,136,137])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['助祭','最初の版で1行、次の版で2行','助祭と司祭の間'])
 assert.equal(less[i].tip.split('会衆　あわれみを求める').length,3);assert(less[i].tip.includes('#lesson/178/0'));assert(less[10].cards[137].lat.endsWith('di tāni?'));assert(less[i].cards[4].lat.includes('wāḫid')&&less[i].cards[5].lat.includes('wāḥid'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/175"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 70: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=199,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),193);assert.equal(DATA.dialogues[193].partner,'教会の案内係（架空・連祷の二版の照合）')
 htmlCheck(html);assert(html.includes('niʔārin（照合しよう）'));assert(html.includes('連祷の二版を照合する｜改行か、指示の欠落か'))
 for(const route of ['lesson/199/0','talk/193','copticlisten/199'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/199/'));assert(!digHome().includes('lesson/199/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(162)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9]);assert(less[i].cards[5].lat.includes('ʕala saṭrēn'));assert(less[10].cards[162].lat.includes('akallimak'));assert.equal(DATA.dialogues[193].turns.length,6)
 for(const j of [2,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [162,163,164])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['次の行','最初の版だけ','指示だけ'])
 assert(less[i].tip.includes('#lesson/196/0'));assert(less[10].cards[163].lat.includes('miš hakallimak'));assert(less[10].cards[164].lat.includes('niḥaddid'));assert(less[i].cards[4].lat.includes('nafs il-kalām')&&less[i].cards[8].lat.includes('l-kalām nafsu'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/193"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 73: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=202,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),196);assert.equal(DATA.dialogues[196].partner,'教会の案内係（架空・奥付の年記）')
 htmlCheck(html);assert(html.includes('iʕādit ṭabʕ（再印刷）'));assert(html.includes('奥付の二つの年｜初版の発行と再印刷'))
 for(const route of ['lesson/202/0','talk/196','copticlisten/202'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/202/'));assert(!digHome().includes('lesson/202/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(171)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9]);assert(less[i].cards[5].lat.includes('iʕādit iṭ-ṭabʕ'));assert(less[10].cards[171].lat.includes('tikallimni'));assert.equal(DATA.dialogues[196].turns.length,6)
 for(const j of [2,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [171,172,173])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['2000年','2010年','再印刷とだけある'])
 assert(less[i].tip.includes('#lesson/199/0'));assert(less[10].cards[172].lat.includes('raʔmi maʕāh'));assert(less[10].cards[173].lat.includes('miš hasīb'));assert(less[i].cards[4].lat.includes('it-tāni da')&&less[i].cards[8].lat.includes('t-tānya'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/196"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 74: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=205,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),199);assert.equal(DATA.dialogues[199].partner,'教会図書室の案内係（架空・刊記の読み分け）')
 htmlCheck(html);assert(html.includes('maṭbaʕa（印刷所）'));assert(html.includes('刊記の二つの欄｜印刷所と発行者を分ける'))
 for(const route of ['lesson/205/0','talk/199','copticlisten/202'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/205/'));assert(!digHome().includes('lesson/205/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(180)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,9]);assert(less[i].cards[5].lat.includes('miš šarṭ'));assert(less[10].cards[180].lat.includes('timsaḥ raʔmi'));assert.equal(DATA.dialogues[199].turns.length,6)
 for(const j of [2,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [180,181,182])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['印刷所名','日付の上','名前が不鮮明'])
 assert(less[i].tip.includes('#lesson/202/0'));assert(less[10].cards[181].lat.includes('hamsaḥ raʔmak'));assert(less[10].cards[182].lat.includes('lit-tasgīl'));assert(less[i].cards[4].lat.includes('ism in-nāšir')&&less[i].cards[8].lat.includes('ḫānit in-nāšir'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/199"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 75: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=208,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),202);assert.equal(DATA.dialogues[202].partner,'修道院図書室の案内係（架空・蔵書印と署名）')
 htmlCheck(html);assert(html.includes('tawʔīʕ（署名）'));assert(html.includes('蔵書印の下の署名｜寄贈者のものですか？'))
 for(const route of ['lesson/208/0','talk/202','copticlisten/208'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/208/'));assert(!digHome().includes('lesson/208/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(189)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,9]);assert(less[i].cards[5].lat.includes('miš šarṭ'));assert(less[10].cards[189].lat.includes('da fīh raʔmi'));assert.equal(DATA.dialogues[202].turns.length,6)
 for(const j of [2,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [189,190,191])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['修道院図書室','別人の可能性もある','印の下に署名あり'])
 assert(less[i].tip.includes('#lesson/205/0'));assert(less[10].cards[190].lat.includes('ma rāgiʕnāš'));assert(less[10].cards[191].lat.includes('miš mawgūd'));assert(less[i].cards[4].lat.includes('illi itbarraʕ')&&less[i].cards[8].lat.includes('fi l-mulāḥẓāt'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/202"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 76: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=211,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),205);assert.equal(DATA.dialogues[205].partner,'修道院図書室の案内係（架空・受入日と書写日）')
 htmlCheck(html);assert(html.includes('istilām（受入れ）'));assert(html.includes('台帳の受入日と写本の書写日'))
 for(const route of ['lesson/211/0','talk/205','copticlisten/211'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/211/'));assert(!digHome().includes('lesson/211/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(198)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,9]);assert(less[i].cards[5].lat.includes('miš tārīḫ'));assert(less[10].cards[198].lat.includes('liwaḥdak'));assert.equal(DATA.dialogues[205].turns.length,6)
 for(const j of [0,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [198,199,200])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['写本の受入日','書写日だという解釈','不鮮明'])
 assert(less[i].tip.includes('#lesson/208/0'));assert(less[10].cards[199].lat.includes('liwaḥdi'));assert(less[10].cards[200].lat.includes('sawa'));assert(less[i].cards[4].lat.includes('in-nasḫ')&&less[i].cards[8].lat.includes('fi ḫānit'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/205"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 77: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=214,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),208);assert.equal(DATA.dialogues[208].partner,'修道院図書室の案内係（架空・請求記号）')
 htmlCheck(html);assert(html.includes('raʔmēn（番号二つ）'));assert(html.includes('写本の旧請求記号と現請求記号'))
 for(const route of ['lesson/214/0','talk/208','copticlisten/214'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/214/'));assert(!digHome().includes('lesson/214/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(207)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,7,9]);assert(less[i].cards[5].lat.includes('nafs il-maḫṭūṭ'));assert(less[10].cards[207].lat.includes('min ēh'));assert.equal(DATA.dialogues[208].turns.length,6)
 for(const j of [0,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [207,208,209])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['旧番号','修道院図書室の台帳','新しい番号'])
 assert(less[i].tip.includes('#lesson/211/0'));assert(less[10].cards[208].lat.includes('awwil'));assert(less[10].cards[209].lat.includes('lissa miš wāḍiḥ'));assert(less[i].cards[4].lat.includes('li-nafs')&&less[i].cards[8].lat.includes('anhi raʔm'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/208"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 78: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=217,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),211);assert.equal(DATA.dialogues[211].partner,'修道院図書室の案内係（架空・葉番号）')
 htmlCheck(html);assert(html.includes('raʔm il-waraʔa（葉番号）'));assert(html.includes('写本の葉番号と画像の通し番号'))
 for(const route of ['lesson/217/0','talk/211','copticlisten/217'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/217/'));assert(!digHome().includes('lesson/217/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(216)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,11]);assert(less[i].cards[5].lat.includes('raʔm tamānya'));assert(less[10].cards[216].lat.includes('biyitġayyar fēn'));assert.equal(DATA.dialogues[211].turns.length,6)
 for(const j of [0,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [216,217,218])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['画像番号','第8葉','備考欄'])
 assert(less[i].tip.includes('#lesson/214/0'));assert(less[10].cards[217].lat.includes('āḫirha'));assert(less[10].cards[218].lat.includes('nafs il-gumla tāni'));assert(less[i].cards[4].lat.includes('wi-raʔm')&&less[i].cards[8].lat.includes('ḫānit raʔm'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/211"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 79: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=220,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),214);assert.equal(DATA.dialogues[214].partner,'修道院図書室の案内係（架空・欄外注）')
 htmlCheck(html);assert(html.includes('ṣūrit il-maḫṭūṭ（写本の画像）'));assert(html.includes('写本画像を拡大して欄外注と本文を分ける'))
 for(const route of ['lesson/220/0','talk/214','copticlisten/220'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/220/'));assert(!digHome().includes('lesson/220/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(225)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,7]);assert(less[i].cards[5].lat.includes('gamb is-saṭr'));assert(less[10].cards[225].lat.includes('illi katabtu'));assert.equal(DATA.dialogues[214].turns.length,6)
 for(const j of [0,4,6])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [225,226,227])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['どの部分か','2行目の横','欄外の注'])
 assert(less[i].tip.includes('#lesson/217/0'));assert(less[10].cards[226].lat.includes('aʕaddil'));assert(less[10].cards[227].lat.includes('baʕd it-taʕdīl'));assert(less[i].cards[4].lat.includes('l-yimīn')&&less[i].cards[8].lat.includes('miš min'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/214"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 80: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=223,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),217);assert.equal(DATA.dialogues[217].partner,'修道院図書室の男性係員（架空・見開き）')
 htmlCheck(html);assert(html.includes('waraʔtēn（二葉）'));assert(html.includes('写本の見開きで左右の葉と記入順を確かめる'))
 for(const route of ['lesson/223/0','talk/217','copticlisten/223'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/223/'));assert(!digHome().includes('lesson/223/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(234)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert(less[i].cards[5].lat.includes('raʔm sabʕa'));assert(less[10].cards[234].lat.includes('walla balāš'));assert.equal(DATA.dialogues[217].turns.length,6)
 for(const j of [2,4,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [234,235,236])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['第8葉','逆の順にする','別々の欄に書く'])
 assert(less[i].tip.includes('#lesson/220/0'));assert(less[10].cards[235].lat.includes('aktibu izzāy'));assert(less[10].cards[236].lat.includes('miš haktib ismak'));assert(less[i].cards[4].lat.includes('willi ʕala')&&less[i].cards[8].lat.includes('min iš-šimāl'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/217"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 81: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=226,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),220);assert.equal(DATA.dialogues[220].partner,'修道院図書館の担当者（架空・写本画像）')
 htmlCheck(html);assert(html.includes('iṣ-ṣūritēn（画像2枚）'));assert(html.includes('写本の第12葉｜目録の記号で表裏を確かめる'))
 for(const route of ['lesson/226/0','talk/220','copticlisten/226'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/226/'));assert(!digHome().includes('lesson/226/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(243)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert(less[i].cards[2].lat.includes('liḍ-ḍahr'));assert(less[10].cards[243].lat.includes('mulāḥẓa bass'));assert.equal(DATA.dialogues[220].turns.length,6)
 for(const j of [0,2,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [243,244,245])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['12v','第12葉の表','番号の後'])
 assert(less[i].tip.includes('#lesson/223/0'));assert(less[10].cards[244].lat.includes('tasgīl kamān'));assert(less[10].cards[245].lat.includes('miš habʕat'));assert(less[i].tip.includes('12v')&&less[i].tip.includes('12r'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/220"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 82: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=229,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),223);assert.equal(DATA.dialogues[223].partner,'修道院図書館の担当者（架空・閲覧申請）')
 htmlCheck(html);assert(html.includes('katabt（書いた）'));assert(html.includes('写本の閲覧申請｜旧番号を現番号に直す'))
 for(const route of ['lesson/229/0','talk/223','copticlisten/229'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/229/'));assert(!digHome().includes('lesson/229/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(252)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,7,9]);assert(less[i].cards[2].lat.includes('il-ḥāli'));assert(less[10].cards[252].lat.includes('anhi guzʔ'));assert.equal(DATA.dialogues[223].turns.length,6)
 for(const j of [2,4,8])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [252,253,254])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['旧番号','番号欄のみ','9'])
 assert(less[i].tip.includes('#lesson/214/0'));assert(less[10].cards[253].lat.includes('il-guzʔ da bass'));assert(less[10].cards[254].lat.includes('miš habʕat'));assert(less[i].tip.includes('旧台帳')&&less[i].tip.includes('現台帳'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/223"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 83: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=232,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),226);assert.equal(DATA.dialogues[226].partner,'修道院図書館の担当者（架空・申請後の照会）')
 htmlCheck(html);assert(html.includes('raʔmu（その番号）'));assert(html.includes('写本の閲覧申請｜受付番号と写本番号を聞き分ける'))
 for(const route of ['lesson/232/0','talk/226','copticlisten/232'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/232/'));assert(!digHome().includes('lesson/232/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(261)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,11]);assert(less[i].cards[4].lat.includes('alāʔi'));assert(less[10].cards[261].lat.includes('inta l-awwil'));assert.equal(DATA.dialogues[226].turns.length,6)
 for(const j of [4,8,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [261,262,263])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['写本番号','受付票の上の方','受付番号の5'])
 assert(less[i].tip.includes('#lesson/229/0'));assert(less[10].cards[262].lat.includes('asmaʕ bass'));assert(less[10].cards[263].lat.includes('tismaʕni'));assert(less[i].tip.includes('写本9')&&less[i].tip.includes('受付票5'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/226"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 84: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=253,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),247)
 assert.equal(DATA.dialogues[247].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/253/0','talk/247','copticlisten/253'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/253/'));assert(!digHome().includes('lesson/253/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(324,327)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["右上","見えるが不鮮明","対応はまだ不明"])
 for(const [id,j] of [[i,1],[i,3],[i,5],[i,7],[i,9],[i,11],[10,324],[10,325],[10,326]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[253,"fīh nafs il-ʕalāma fi n-naṣṣ kamān"],[10,"mumkin nismaʕ il-marra t-tānya bass"],[253,"il-ʕalāma di gamb it-taʕlīʔ walla gamb in-naṣṣ"],[10,"ʔabl is-suʔāl walla baʕdu"],[10,"il-marra l-ʔūla walla t-tānya"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('data-sign290'));assert(less[10].tip.includes('録音内の位置'))
 assert(less[i].tip.includes('#lesson/250/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/247"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}

{
 const original=JSON.stringify(state),i=250,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),244)
 assert.equal(DATA.dialogues[244].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/250/0','talk/244','copticlisten/250'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/250/'));assert(!digHome().includes('lesson/250/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(315,318)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['ページの中央','備考欄','文字の形を比べる'])
 for(const [id,j] of [[i,1],[i,3],[i,5],[i,7],[i,9],[i,11],[10,315],[10,316],[10,317]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[i,"aktib it-taʕlīʔ fi ḫāna tānya walla maʕ in-naṣṣ"],[10,"yaʕni di n-nusḫa lli ʔabl it-taʕdīl walla baʕd it-taʕdīl"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('data-margin287'));assert(less[10].tip.includes('日付で新旧'))
 assert(less[i].tip.includes('#lesson/247/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/244"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}

{
 const original=JSON.stringify(state),i=247,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),241)
 assert.equal(DATA.dialogues[241].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/247/0','talk/241','copticlisten/247'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/247/'));assert(!digHome().includes('lesson/247/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(306,309)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,7])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['画像番号だけ','第８葉','裏（v）'])
 for(const [id,j] of [[i,3],[i,5],[i,7],[i,11],[10,306],[10,307],[10,308]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[i,"yaʕni iṣ-ṣūra raʔm ʕišrīn wi-raʔm il-waraʔa tamānya"],[10,"nirāgiʕ il-guzʔ da sawa baʕdēn walla addīk in-nusḫa kida"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('data-folio284'));assert(less[10].tip.includes('空欄を後で'))
 assert(less[i].tip.includes('#lesson/226/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/241"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=244,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),238)
 assert.equal(DATA.dialogues[238].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/244/0','talk/238','copticlisten/244'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/244/'));assert(!digHome().includes('lesson/244/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(297,300)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,10])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['閲覧申請','写本の写真複製','写真を確認・原本未見'])
 for(const [id,j] of [[i,4],[i,6],[i,9],[i,10],[10,297],[10,298],[10,299]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[10,'is-saṭr da bass walla ṣ-ṣafḥa kullaha'],[10,'min in-nigma laḥadd il-faṣla bass'],[i,'da aṣl il-maḫṭūṭ walla nusḫa miṣawwara']]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].cards[4].lat.includes('raʔmu'));assert(less[i].cards[10].lat.includes('ma šuftiš'))
 assert(less[i].tip.includes('#lesson/241/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/238"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=241,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),235);assert.equal(DATA.dialogues[235].partner,'修道院図書館の担当者（架空・閲覧予約の変更）')
 htmlCheck(html);assert(html.includes('alġēna（取り消した）'));assert(html.includes('写本閲覧の予約変更｜日曜9時から木曜10時へ'))
 for(const route of ['lesson/241/0','talk/235','copticlisten/241'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/241/'));assert(!digHome().includes('lesson/241/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(288)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,7,11]);assert(less[i].cards[1].lat.includes('tisʕa ṣ-ṣubḥ'));assert(less[10].cards[288].lat.includes('ʕaddilt'));assert.equal(DATA.dialogues[235].turns.length,6)
 for(const j of [2,4,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [288,289,290])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['日曜9時','取消の提案','木曜10時'])
 assert(less[i].tip.includes('#lesson/238/0'));assert(less[10].cards[289].lat.includes('walla nuʔaf'));assert(less[10].cards[290].lat.includes('kifāya kida'));assert(less[i].tip.includes('写本9')&&less[i].tip.includes('受付票5'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/235"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 87: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=238,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),232);assert.equal(DATA.dialogues[232].partner,'修道院図書館の担当者（架空・閲覧日時の調整）')
 htmlCheck(html);assert(html.includes('lissa miš akīd（まだ未確定）'));assert(html.includes('写本閲覧の日時を決める｜候補日と確定日'))
 for(const route of ['lesson/238/0','talk/232','copticlisten/238'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/238/'));assert(!digHome().includes('lesson/238/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(279)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,11]);assert(less[i].cards[1].lat.includes('miš akīd'));assert(less[10].cards[279].lat.includes('nikammil mawḍūʕ'));assert.equal(DATA.dialogues[232].turns.length,6)
 for(const j of [2,4,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [279,280,281])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['まだ候補','午前10時','日曜の閲覧'])
 assert(less[i].tip.includes('#lesson/235/0'));assert(less[10].cards[280].lat.includes('walla nibdaʔ'));assert(less[10].cards[281].lat.includes('ʕan ēh'));assert(less[i].tip.includes('写本9')&&less[i].tip.includes('受付票5'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/232"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,0)
 console.log('Coptic 86: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state),i=235,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),229);assert.equal(DATA.dialogues[229].partner,'修道院図書館の担当者（架空・審査状況の照会）')
 htmlCheck(html);assert(html.includes('binrāgiʕ（確認中）'));assert(html.includes('閲覧申請の進み具合を聞く｜受領・審査中・閲覧可'))
 for(const route of ['lesson/235/0','talk/229','copticlisten/235'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/235/'));assert(!digHome().includes('lesson/235/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(270)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,3,11]);assert(less[i].cards[3].lat.includes('binrāgiʕ'));assert(less[10].cards[270].lat.includes('billi baʕdaha'));assert.equal(DATA.dialogues[229].turns.length,6)
 for(const j of [2,6,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const j of [270,271,272])for(const rate of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['申請の受領','審査中','閲覧のみ'])
 assert(less[i].tip.includes('#lesson/232/0'));assert(less[10].cards[271].lat.includes('aʔra l-kilma'));assert(less[10].cards[272].lat.includes('asīb di'));assert(less[i].tip.includes('写本9')&&less[i].tip.includes('受付票5'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/229"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original);assert.equal(less[i].listen[2].correct,2)
 console.log('Coptic 85: stable IDs, audio, listening scoring and links, four rows, and saved state passed')
}
{
 const original=JSON.stringify(state)
 assert.equal(digTalk(196),190);assert.equal(DATA.dialogues[190].turns.length,6);assert.deepEqual(less[196].listen.map(q=>q.answers[q.correct]),["司祭","挿入の条件","コンマ"]);for(const [id,j] of [[196,0],[196,4],[196,8],[10,153],[10,154],[10,155]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 const ids=digList()
 assert.deepEqual(ids,[12,13,14,36,41,49,57,66,69,84,85,88,91,94,97,100,103,106,109,112,115,118,121,124,127,130,133,134,135,138,141,144,147,150,153,156,159,162,165,168,171,174,177,180,183,184,185,186,187,188,189,190,191,192,195,197,200,203,206,209,212,215,218,221,224,227,230,233,236,239,242,245,248,251,254,257,260,263,266,269,272,275,278,281,284,287,290,293,296,299,302,305,308,311,314,317,320,323,326,329,332,336,339,342]);assert.equal(digTalk(165),159);assert.equal(less[165].cards.length,10);assert.equal(digTalk(69),63);assert.equal(less[69].cards.length,12);assert.equal(DATA.dialogues[63].turns.length,6);assert.equal(digTalk(66),60);assert.equal(less[66].cards.length,12);assert.equal(DATA.dialogues[60].turns.length,6);assert.equal(digTalk(57),51);assert.equal(less[57].cards.length,12);assert.equal(DATA.dialogues[51].turns.length,6);assert.equal(digTalk(49),43);assert.equal(less[49].cards.length,12);assert.equal(DATA.dialogues[43].turns.length,6);assert.equal(digTalk(41),35);assert.equal(less[41].cards.length,12);assert.equal(DATA.dialogues[35].turns.length,6);assert.equal(digTalk(36),30);assert.equal(less[36].cards.length,12);assert.equal(DATA.dialogues[30].turns.length,6)
 assert.equal(digTalk(94),88);assert.equal(less[94].cards.length,12);assert.equal(DATA.dialogues[88].turns.length,6);assert(less[94].cards.every(c=>c.protagonist==='female'));
 assert.equal(digTalk(97),91);assert.equal(less[97].cards.length,12);assert.equal(DATA.dialogues[91].turns.length,6);assert(less[97].cards.every(c=>c.protagonist==='female'));assert.equal(DATA.dialogues[91].partner,"発掘現場の担当者（架空・保存修復担当者への連絡）");
 assert.equal(digTalk(100),94);assert.equal(less[100].cards.length,12);assert.equal(DATA.dialogues[94].turns.length,6);assert(less[100].cards.every(c=>c.protagonist==='female'));assert.equal(DATA.dialogues[94].partner,"発掘チームの記録担当者（架空・日報と翌日の予定）");
 assert.equal(digTalk(103),97);assert.equal(less[103].cards.length,12);assert.equal(DATA.dialogues[97].turns.length,6);assert(less[103].cards.every(c=>c.protagonist==='female'));assert.equal(DATA.dialogues[97].partner,"発掘チームの写真記録担当者（架空・原画像と作業用コピー）");
 assert.equal(digTalk(106),100);assert.equal(DATA.dialogues[100].turns.length,6);assert(less[106].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[100].partner,"発掘チームの図面担当者（架空・断面図と基準線）");
 assert.equal(digTalk(109),103);assert.equal(DATA.dialogues[103].turns.length,6);assert(less[109].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[103].partner,"発掘チームの担当者（架空・ふるい分けと微小資料）");
 assert.equal(digTalk(112),106);assert.equal(DATA.dialogues[106].turns.length,6);assert(less[112].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[106].partner,"発掘チームの資料記録担当者（架空・材質と専門的同定）");
 assert.equal(digTalk(115),109);assert.equal(DATA.dialogues[109].turns.length,6);assert(less[115].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[109].partner,"発掘チームの資料担当者（架空・梱包と引渡し）");
 assert.equal(digTalk(118),112);assert.equal(DATA.dialogues[112].turns.length,6);assert(less[118].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[112].partner,"発掘チームの現場係員（架空・作業範囲と立入許可）");
 assert.equal(digTalk(121),115);assert.equal(DATA.dialogues[115].turns.length,6);assert(less[121].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[115].partner,"発掘チームの共同校訂者（架空・文字資料の記録）");
 assert.equal(digTalk(124),118);assert.equal(DATA.dialogues[118].turns.length,6);assert(less[124].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[118].partner,"発掘チームの層位記録担当者（架空）");
 assert.equal(digTalk(127),121);assert.equal(DATA.dialogues[121].turns.length,6);assert(less[127].cards.every(c=>c.protagonist==="female"));assert.equal(DATA.dialogues[121].partner,"発掘チームの写真記録担当者（架空・照明と判読）");
 assert.equal(digTalk(130),124);assert.equal(DATA.dialogues[124].turns.length,6);assert(less[130].cards.every(c=>c.protagonist==='female'));assert.equal(DATA.dialogues[124].partner,"発掘チームの測量記録担当者（架空）");
 for(const i of [133,134,135,138,141,144,147,150,153,156,159,162]){assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),i-6);assert.equal(DATA.dialogues[digTalk(i)].turns.length,6);assert(less[i].sources.length>=5)}
 assert.equal(digTalk(138),132);assert.deepEqual(less[138].listen.map(q=>q.n),[5,7,10]);assert(less[138].cards[10].lat.includes('ṣūra ḫamsa fīha l-ḥēṭa raʔm sabʕa'))
 assert.equal(digTalk(141),135);assert.deepEqual(less[141].listen.map(q=>q.n),[6,8,11]);assert.deepEqual(less[141].listen.map(q=>q.answers[q.correct]),['4 cm','80％','5 cm'])
 assert(less[141].cards[3].lat.startsWith('ʔīsi l-ḫaṭṭ'));assert(less[141].cards[8].lat.includes('tamanīn fi l-miyya'));assert(less[141].cards[11].lat.includes('ḫamsa santi'))
 assert.equal(digTalk(144),138);assert.deepEqual(less[144].listen.map(q=>q.n),[2,5,11]);assert.deepEqual(less[144].listen.map(q=>q.answers[q.correct]),['口縁の残存率','約20 cm','担当者に聞く'])
 assert(less[144].cards[3].lat.includes('iktibi n-nisba'));assert(less[144].cards[2].lat.includes('ḫamsa w-ʕišrīn fi l-miyya'));assert(less[144].cards[5].lat.includes('ʕišrīn santi'))
 assert(less[144].tip.includes("M78 22A57 57 0 0 1 135 79"));assert(less[144].tip.includes("M21 79H135"))
 assert.equal(digTalk(147),141);assert.deepEqual(less[147].listen.map(q=>q.n),[3,7,11]);assert.deepEqual(less[147].listen.map(q=>q.answers[q.correct]),['影がある','根拠が足りない','不明'])
 assert(less[147].cards[1].lat.includes('šūfi ṣ-ṣūra'));assert(less[147].tip.includes('影で見えない'));assert(less[147].tip.includes('明るい面が見える'))
 assert.equal(digTalk(150),144);assert.deepEqual(less[150].listen.map(q=>q.n),[3,7,11]);assert.deepEqual(less[150].listen.map(q=>q.answers[q.correct]),['15番','写真では判断できない','可能性あり'])
 assert(less[150].tip.includes('12</text>'));assert(less[150].tip.includes('15</text>'));assert(less[10].cards[32].lat.startsWith('huwwa'))
 assert.equal(digTalk(153),147);assert.deepEqual(less[153].listen.map(q=>q.n),[3,5,11]);assert.deepEqual(less[153].listen.map(q=>q.answers[q.correct]),['外面の下','小さな一部だけ','外面の黒い斑点'])
 assert(less[153].tip.includes('内面</text>'));assert(less[153].tip.includes('外面</text>'));assert(less[10].cards[45].lat.includes('iṣ-ṣōtēn'))
 assert.equal(digTalk(156),150);assert.deepEqual(less[156].listen.map(q=>q.n),[3,6,9]);assert.deepEqual(less[156].listen.map(q=>q.answers[q.correct]),['長い線と短い線が一本ずつ','焼成','時期はまだ不明'])
 assert(less[156].tip.includes('焼成</text>'));assert(less[10].cards[57].lat.includes('ʔabl il-guzʔ'));assert(less[10].cards[58].lat.includes('baʕdu'))
 assert.equal(digTalk(159),153);assert.deepEqual(less[159].listen.map(q=>q.n),[3,5,9]);assert.deepEqual(less[159].listen.map(q=>q.answers[q.correct]),['口縁片が3点','語尾の -ēn で2点','同じ器に属する破片があり得るため'])
 assert(less[159].tip.includes('底部片</text>'));assert(less[10].cards[69].lat.includes('ism mustaʕār'));assert(less[10].cards[70].lat.includes('min ġēr ism'))
 for(const j of [3,5,11]) for(const rate of [1,0.68]) assert(less[159].tip.includes('data-lat="'+less[159].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(162),156);assert.deepEqual(less[162].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[162].listen.map(q=>q.answers[q.correct]),['丸印まで','破線で描く','形が分からない'])
 assert(less[162].tip.includes('B　破線・推定</text>'));assert(less[10].cards[80].lat.endsWith('bass?'));assert(less[10].cards[82].lat.includes('nistaʔzin'))
 for(const j of [2,6,10]) for(const rate of [1,0.68]) assert(less[162].tip.includes('data-lat="'+less[162].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(168),162);assert.equal(DATA.dialogues[162].turns.length,6)
 assert.deepEqual(less[168].listen.map(q=>q.n),[3,9,11]);assert.deepEqual(less[168].listen.map(q=>q.answers[q.correct]),['まだ未確認','昨日','A・Bだけ'])
 for(const [id,j] of [[168,2],[168,8],[168,10],[10,97],[10,98]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(171),165);assert.equal(DATA.dialogues[165].turns.length,6)
 assert.deepEqual(less[171].listen.map(q=>q.n),[1,5,11]);assert.deepEqual(less[171].listen.map(q=>q.answers[q.correct]),['出土層が同じこと','5番の層','12と15'])
 for(const [id,j] of [[171,2],[171,4],[171,10],[10,105],[10,106],[10,107]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(174),168);assert.equal(DATA.dialogues[168].turns.length,6)
 assert.deepEqual(less[174].listen.map(q=>q.n),[1,5,9]);assert.deepEqual(less[174].listen.map(q=>q.answers[q.correct]),['各片を元の袋に戻す','用紙の備考欄','12番'])
 for(const [id,j] of [[174,0],[174,4],[174,6],[10,114],[10,115],[10,116]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert(less[10].cards[114].lat.includes('min ġēr ismak'));assert(less[10].cards[115].lat.includes('ayy tafāṣīl'));assert(less[10].cards[116].lat.includes('inni masaḥt'))
 assert.equal(digTalk(177),171);assert.equal(DATA.dialogues[171].turns.length,6)
 assert.deepEqual(less[177].listen.map(q=>q.n),[5,7,9]);assert.deepEqual(less[177].listen.map(q=>q.answers[q.correct]),['番号を書くこと','元のノート','経過記録に確認中'])
 for(const [id,j] of [[177,4],[177,6],[177,8],[10,123],[10,124],[10,125]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert(less[10].cards[123].lat.includes('miš nafs'));assert(less[10].cards[124].lat.includes('miš haniftaḥ'));assert(less[10].cards[125].lat.includes('il-margaʕ tāni'))
 assert.equal(digTalk(180),174);assert.equal(DATA.dialogues[174].turns.length,6)
 assert.deepEqual(less[180].listen.map(q=>q.n),[6,9,11]);assert.deepEqual(less[180].listen.map(q=>q.answers[q.correct]),['15番','番号を照合した人','照合日'])
 for(const [id,j] of [[180,0],[180,6],[180,10],[10,132],[10,133],[10,134]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert(less[10].cards[132].lat.includes('di bass fi'));assert(less[10].cards[133].lat.endsWith('ʔablaha.'));assert(less[10].cards[134].lat.endsWith('baʕdaha.'))
 for(let i=183;i<=192;i++){
  assert.equal(digTalk(i),i-6);assert.equal(DATA.dialogues[i-6].turns.length,4)
  assert.equal(less[i].cards.length,8)
  for(const j of [0,2,i===184?4:6])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
 }
 assert.equal(digTalk(195),189);assert.equal(DATA.dialogues[189].turns.length,6);assert.equal(less[195].cards.length,12)
 assert.deepEqual(less[195].listen.map(q=>q.n),[3,7,11]);assert.deepEqual(less[195].listen.map(q=>q.answers[q.correct]),['くぼんだ線','紐の痕かもしれない','印章の痕がある粘土の小片'])
 assert(less[195].cards[3].lat.includes('mumkin yikūn ʔasar ḫēṭ'));assert(less[195].cards[11].lat.includes('ʔiṭʕit ṭīna'))
 for(const [id,j] of [[195,0],[195,4],[195,10],[10,150],[10,151],[10,152]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert(less[10].cards[150].lat.includes('ʔabl ma aḥfaẓu'));assert(less[10].cards[152].lat.includes('min ġēr tasgīl'))
 assert.equal(digTalk(197),191);assert.equal(DATA.dialogues[191].turns.length,6);assert.equal(less[197].cards.length,12)
 assert.deepEqual(less[197].listen.map(q=>q.answers[q.correct]),['未撮影','見えるが不鮮明','小片を裏返すこと'])
 for(const [id,j] of [[197,0],[197,6],[197,10],[10,156],[10,157],[10,158]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(200),194);assert.equal(DATA.dialogues[194].turns.length,6);assert.equal(less[200].cards.length,12)
 assert.deepEqual(less[200].listen.map(q=>q.n),[1,3,11]);assert.deepEqual(less[200].listen.map(q=>q.answers[q.correct]),['24番','42番','元の番号の隣'])
 assert.equal(less[200].cards[1].lat,'arbaʕa w-ʕišrīn.');assert.equal(less[200].cards[3].lat,'itnēn w-arbiʕīn.')
 assert(less[10].cards[166].lat.includes('ḥadd tāni radd'));assert(less[10].cards[167].lat.includes('miš hasīb'))
 for(const [id,j] of [[200,0],[200,6],[200,10],[10,165],[10,166],[10,167]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(203),197);assert.equal(DATA.dialogues[197].turns.length,6);assert.equal(less[203].cards.length,12)
 assert.deepEqual(less[203].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[203].listen.map(q=>q.answers[q.correct]),['右上','北から南へ','南'])
 assert(less[203].cards[7].lat.includes('min iš-šamāl nāḥyit il-ganūb'));assert(less[203].cards[9].lat.includes('miš iš-šamāl'))
 assert(less[10].cards[174].lat.includes('imta'));assert(less[10].cards[175].lat.includes('walla'));assert(less[10].cards[176].lat.includes('law ana ma raddētš'))
 for(const [id,j] of [[203,2],[203,6],[203,8],[10,174],[10,175],[10,176]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(206),200);assert.equal(DATA.dialogues[200].turns.length,6);assert.equal(less[206].cards.length,12)
 assert.deepEqual(less[206].listen.map(q=>q.n),[1,5,9]);assert.deepEqual(less[206].listen.map(q=>q.answers[q.correct]),['20センチ','60センチ','物差し'])
 assert(less[206].tip.includes('3 × 20 ＝ 60 cm'));assert(less[206].cards[5].lat.includes('sittīn santi'));assert(less[206].cards[9].lat.includes('ṭūl il-masṭara'))
 assert(less[10].cards[183].lat.includes('hamsaḥ'));assert(less[10].cards[184].lat.includes('bass'));assert(less[10].cards[185].lat.includes('ana masaḥt'))
 for(const [id,j] of [[206,2],[206,5],[206,10],[10,183],[10,184],[10,185]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(209),203);assert.equal(DATA.dialogues[203].turns.length,6);assert.equal(less[209].cards.length,12)
 assert.deepEqual(less[209].listen.map(q=>q.n),[1,5,11]);assert.deepEqual(less[209].listen.map(q=>q.answers[q.correct]),['割れ口の位置','欠損部の形の推定','底部は残存しない'])
 assert(less[209].tip.includes('割れ口を探す'));assert(less[209].cards[5].lat.includes('taʔdīr'));assert(less[209].cards[11].lat.includes('miš mawgūd'))
 assert(less[10].cards[192].lat.includes('anhi malaff'));assert(less[10].cards[193].lat.includes('da bass'));assert(less[10].cards[194].lat.includes('it-tāni'))
 for(const [id,j] of [[209,1],[209,6],[209,11],[10,192],[10,193],[10,194]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 assert.equal(digTalk(212),206);assert.equal(DATA.dialogues[206].turns.length,6);assert.equal(less[212].cards.length,12)
 assert.deepEqual(less[212].listen.map(q=>q.n),[3,5,7]);assert.deepEqual(less[212].listen.map(q=>q.answers[q.correct]),['幅だけ','6を8に','図に書いた数字'])
 assert(less[212].tip.includes('図で照合'));assert(less[212].cards[5].lat.includes('tamānya badal sitta'));assert(less[212].cards[7].lat.includes('il-ʔiyās ṣaḥḥ'))
 assert(less[10].cards[201].lat.includes('il-farʔ'));assert(less[10].cards[202].lat.includes('āḫir il-kilma'));assert(less[10].cards[203].lat.includes('tāni sawa'))
 for(const [id,j] of [[212,3],[212,5],[212,7],[10,201],[10,202],[10,203]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[212].cards,...less[10].cards.slice(201)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 61 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert.equal(digTalk(215),209);assert.equal(DATA.dialogues[209].turns.length,6);assert.equal(less[215].cards.length,12)
 assert.deepEqual(less[215].listen.map(q=>q.n),[3,7,11]);assert.deepEqual(less[215].listen.map(q=>q.answers[q.correct]),['8 cm','照合に使うため','訂正後'])
 assert(less[215].tip.includes('A を送る'));assert(less[215].cards[9].lat.includes('ʔabl it-taʕdīl'));assert(less[215].cards[11].lat.includes('baʕd it-taʕdīl'))
 assert(less[10].cards[210].lat.includes('tasgīl tāni'));assert(less[10].cards[211].lat.includes('it-tasgīl it-tāni'));assert(less[10].cards[212].lat.includes('ʔablaha willi baʕdaha'))
 for(const [id,j] of [[215,0],[215,6],[215,10],[10,210],[10,211],[10,212]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[215].cards,...less[10].cards.slice(210)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 62 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert.equal(digTalk(218),212);assert.equal(DATA.dialogues[212].turns.length,6);assert.equal(less[218].cards.length,12)
 assert.deepEqual(less[218].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[218].listen.map(q=>q.answers[q.correct]),['10番','図面の受領日','1月7日'])
 assert(less[218].tip.includes('訂正版 A'));assert(less[218].cards[9].lat.includes('sabʕa yanāyir'));assert(less[218].cards[10].lat.includes('tārīḫ it-taʕdīl'))
 assert(less[10].cards[219].lat.includes('simiʕt ēh'));assert(less[10].cards[220].lat.includes('zayy baʕḍ'));assert(less[10].cards[221].lat.includes('il-itnēn tāni'))
 for(const [id,j] of [[218,0],[218,6],[218,10],[10,219],[10,220],[10,221]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[218].cards,...less[10].cards.slice(219)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 63 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert.equal(digTalk(221),215);assert.equal(DATA.dialogues[215].turns.length,6);assert.equal(less[221].cards.length,12)
 assert.deepEqual(less[221].listen.map(q=>q.n),[3,5,9]);assert.deepEqual(less[221].listen.map(q=>q.answers[q.correct]),['7番','8番','9番'])
 assert(less[221].tip.includes('台帳クイズ'));assert(less[221].cards[9].lat.includes('raʔm tisʕa'));assert(less[221].cards[10].lat.includes('wiṣ-ṣūra tisʕa'))
 assert(less[10].cards[228].lat.includes('walla amsaḥha'));assert(less[10].cards[229].lat.includes('l-gidīda bass'));assert(less[10].cards[230].lat.includes('l-itnēn'))
 for(const [id,j] of [[221,0],[221,6],[221,10],[10,228],[10,229],[10,230]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[221].cards,...less[10].cards.slice(228)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 64 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert.equal(digTalk(224),218);assert.equal(DATA.dialogues[218].turns.length,6);assert.equal(less[224].cards.length,12)
 assert.deepEqual(less[224].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[224].listen.map(q=>q.answers[q.correct]),['撮影済み','12番','まだ撮っていない'])
 assert(less[224].tip.includes('台帳クイズ'));assert(less[224].cards[9].lat.includes('di lissa'));assert(less[224].cards[10].lat.includes('nisīb il-ḫāna'))
 assert(less[10].cards[237].lat.includes('ʕinwān il-īmēl'));assert(less[10].cards[238].lat.includes('min ġēr ma'));assert(less[10].cards[239].lat.includes('iṣ-ṣaḥḥ'))
 for(const [id,j] of [[224,2],[224,4],[224,10],[10,237],[10,238],[10,239]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[224].cards,...less[10].cards.slice(237)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 65 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/224/0') && digHome().includes('#talk/218') && digHome().includes('#diglisten/224'))
 assert.equal(digTalk(227),221);assert.equal(DATA.dialogues[221].turns.length,6);assert.equal(less[227].cards.length,12)
 assert.deepEqual(less[227].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[227].listen.map(q=>q.answers[q.correct]),['裏','二つの番号を入れ替える','遺物番号'])
 assert(less[227].tip.includes('台帳クイズ'));assert(less[227].cards[9].lat.includes('sīb raʔm'));assert(less[227].cards[10].lat.includes('tamānya lil-wišš'))
 assert(less[10].cards[246].lat.includes('ašīl ismak'));assert(less[10].cards[247].lat.includes('ʔabl ma abʕatha'));assert(less[10].cards[248].lat.includes('miš haktib'))
 for(const [id,j] of [[227,2],[227,6],[227,10],[10,246],[10,247],[10,248]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[227].cards,...less[10].cards.slice(246)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 66 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/227/0') && digHome().includes('#talk/221') && digHome().includes('#diglisten/227'))
 assert.equal(digTalk(230),224);assert.equal(DATA.dialogues[224].turns.length,6);assert.equal(less[230].cards.length,12)
 assert.deepEqual(less[230].listen.map(q=>q.n),[1,7,9]);assert.deepEqual(less[230].listen.map(q=>q.answers[q.correct]),['手前の遺物','6番','各遺物の位置'])
 assert(less[230].tip.includes('写真を読むゲーム'));assert(less[230].cards[9].lat.includes('makān kull'));assert(less[230].cards[10].lat.includes('arbaʕa ʔuddām'))
 assert(less[10].cards[255].lat.includes('baʕd it-taʕdīl'));assert(less[10].cards[256].lat.includes('abʕatlak il-bāʔi'));assert(less[10].cards[257].lat.includes('miš habʕat'))
 for(const [id,j] of [[230,0],[230,4],[230,10],[10,255],[10,256],[10,257]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[230].cards,...less[10].cards.slice(255)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 67 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/230/0') && digHome().includes('#talk/224') && digHome().includes('#diglisten/230'))
 assert.equal(digTalk(233),227);assert.equal(DATA.dialogues[227].turns.length,6);assert.equal(less[233].cards.length,12)
 assert.deepEqual(less[233].listen.map(q=>q.n),[3,5,9]);assert.deepEqual(less[233].listen.map(q=>q.answers[q.correct]),['印だけ','右上','写真7'])
 assert(less[233].tip.includes('写真台帳の照合'));assert(less[233].cards[9].lat.includes('takbīr lil-ʕalāma min'));assert(less[233].cards[10].lat.includes('arbaʕa fi ṣ-ṣūritēn'))
 assert(less[10].cards[264].lat.includes('baʕd kull saṭr'));assert(less[10].cards[265].lat.includes('aʔaf hina'));assert(less[10].cards[266].lat.includes('kifāya kida'))
 for(const [id,j] of [[233,0],[233,4],[233,10],[10,264],[10,265],[10,266]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[233].cards,...less[10].cards.slice(264)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 68 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/233/0') && digHome().includes('#talk/227') && digHome().includes('#diglisten/233'))
 assert.equal(digTalk(236),230);assert.equal(DATA.dialogues[230].turns.length,6);assert.equal(less[236].cards.length,12)
 assert.deepEqual(less[236].listen.map(q=>q.n),[3,5,7]);assert.deepEqual(less[236].listen.map(q=>q.answers[q.correct]),['近くから撮ったこと','別の角度','写真7'])
 assert(less[236].tip.includes('写真台帳の照合'));assert(less[236].cards[3].lat.includes('ṣawwartaha min ʔurayyib'));assert(less[236].cards[11].lat.includes('min zāwiya tānya'))
 assert(less[10].cards[273].lat.includes('nirgaʕ lil-kilma'));assert(less[10].cards[274].lat.includes('nisībha l-marra'));assert(less[10].cards[275].lat.includes('wi-nkammil'))
 for(const [id,j] of [[236,2],[236,4],[236,8],[10,273],[10,274],[10,275]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[236].cards,...less[10].cards.slice(273)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 69 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/236/0') && digHome().includes('#talk/230') && digHome().includes('#diglisten/236'))
 assert.equal(digTalk(239),233);assert.equal(DATA.dialogues[233].turns.length,6);assert.equal(less[239].cards.length,12)
 assert.deepEqual(less[239].listen.map(q=>q.n),[1,5,11]);assert.deepEqual(less[239].listen.map(q=>q.answers[q.correct]),['北','物差しの左','印が右'])
 assert(less[239].tip.includes('写真台帳の照合'));assert(less[239].cards[3].lat.includes('ʕala š-šimāl'));assert(less[239].cards[1].lat.includes('nāḥyit iš-šamāl'))
 assert(less[10].cards[282].lat.includes('kitāba wala tasgīl'));assert(less[10].cards[283].lat.includes('min ġēr ma asaggil'));assert(less[10].cards[284].lat.includes('ṣōtak lil-baḥs da bass'))
 for(const [id,j] of [[239,0],[239,4],[239,10],[10,282],[10,283],[10,284]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[239].cards,...less[10].cards.slice(282)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 70 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/239/0') && digHome().includes('#talk/233') && digHome().includes('#diglisten/239'))
 assert.equal(digTalk(251),245);assert.equal(DATA.dialogues[245].turns.length,6);assert.equal(less[251].cards.length,12)
 assert.deepEqual(less[251].listen.map(q=>q.n),[3,9,11]);assert.deepEqual(less[251].listen.map(q=>q.answers[q.correct]),["写真台帳","１月７日","再照合日"])
 assert(digHome().includes('#lesson/251/0') && digHome().includes('#talk/245') && digHome().includes('#diglisten/251'))
 for(const [id,j] of [[251,1],[251,3],[251,7],[251,9],[251,11],[10,318],[10,319],[10,320]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[251].cards,...less[10].cards.slice(318,321)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 for(const [id,seq] of [[251,'tārīḫ il-murāgʕa tamānya yanāyir walla sabʕa yanāyir'],[10,'mumkin niʔārin is-saṭr it-tāni fi n-nusḫitēn']]){
   for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+seq+'" data-rate="'+rate+'"'))
   for(const lat of seq.split(' '))assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.equal(digTalk(248),242);assert.equal(DATA.dialogues[242].turns.length,6);assert.equal(less[248].cards.length,12)
 assert.deepEqual(less[248].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[248].listen.map(q=>q.answers[q.correct]),['似ている','確認が取れるまで','備考欄'])
 assert(digHome().includes('#lesson/248/0') && digHome().includes('#talk/242') && digHome().includes('#diglisten/248'))
 for(const [id,j] of [[248,3],[248,7],[248,9],[248,11],[10,309],[10,310],[10,311]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[248].cards,...less[10].cards.slice(309,312)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 for(const [id,seq] of [[248,'yaʕni raʔm iṣ-ṣūra l-aṣliyya lissa miš maʕrūf'],[10,'tiḥibb aʕaddil is-saṭr da fi n-nusḫa lli ʕandak kamān']]){
   for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+seq+'" data-rate="'+rate+'"'))
   for(const lat of seq.split(' '))assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.equal(digTalk(245),239);assert.equal(DATA.dialogues[239].turns.length,6);assert.equal(less[245].cards.length,12)
 assert.deepEqual(less[245].listen.map(q=>q.n),[5,9,11]);assert.deepEqual(less[245].listen.map(q=>q.answers[q.correct]),['写真７番','遺物番号','７番から印を拡大'])
 assert(less[245].tip.includes('data-ledger-check'));assert(less[10].tip.includes('ʔablaha'))
 for(const [id,j] of [[245,5],[245,7],[245,9],[245,11],[10,300],[10,301],[10,302]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[245].cards,...less[10].cards.slice(300)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row[0]>=0&&row[0]<row[1]&&row[1]<row[2]&&row[2]<row[3])}
 }
 assert.equal(digTalk(242),236);assert.equal(DATA.dialogues[236].turns.length,6);assert.equal(less[242].cards.length,12)
 assert.deepEqual(less[242].listen.map(q=>q.n),[1,7,11]);assert.deepEqual(less[242].listen.map(q=>q.answers[q.correct]),['一枚目','物差しの右','二枚目は反転'])
 assert(less[242].tip.includes('写真台帳の照合'));assert(less[242].cards[3].lat.includes('ragiʕt'));assert(less[242].cards[8].lat.includes('maʕkūsa'))
 assert(less[10].cards[291].lat.includes('tāḫud nusḫa'));assert(less[10].cards[292].lat.includes('addīk in-nusḫa di'));assert(less[10].cards[293].lat.includes('miš lāzim tāḫud'))
 for(const [id,j] of [[242,0],[242,4],[242,8],[10,291],[10,292],[10,293]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const c of [...less[242].cards,...less[10].cards.slice(291)]){
   const words=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(words.length,c.wg.length)
   for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 console.log('Dig 71 and Nobiin review: new audio, answers, diagram, turns, 4 rows passed')
 assert(digHome().includes('#lesson/242/0') && digHome().includes('#talk/236') && digHome().includes('#diglisten/242'))
 assert.equal(digTalk(254),248);assert.equal(DATA.dialogues[248].turns.length,6);assert.equal(less[10].cards.length,520);assert(less[254].tip.includes('写真９番のどこ'));assert(less[10].tip.includes('36–39秒'));
 const digHtml=digHome();htmlCheck(digHtml);assert(!digHtml.includes('教会・修道院訪問編'))
 for(const m of [0,1])for(const side of [0,1]){
  const html=digGallery(m,side);htmlCheck(html);assert(html.includes('met-09.184.'+(m?'205':'707')+'-'+(side?'b':'a')+'.jpg'))
 }
 page='field';category=-4;query='';starOnly=false;assert.equal(filtered().length,ids.reduce((a,b)=>a+less[b].cards.length,0))
 assert(filtered().every(c=>less[c.group].series==='dig'))
 for(const i of ids){
  assert(digHtml.includes('href="#lesson/'+i+'/0"'))
  assert(digHtml.includes('href="#talk/'+digTalk(i)+'"'))
  assert(digHtml.includes('href="#diglisten/'+i+'"'))
  assert.equal(endlink(i),'dig');assert.equal(DATA.dialogues[digTalk(i)].series,'dig')
  for(const c of less[i].cards){
   const cells=lineWords(c,'major',true).split('class="iw"').slice(1)
   assert.equal(cells.length,c.wg.length)
   for(const cell of cells){const order=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(order.every((v,j)=>v>0&&(!j||v>order[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
  }
  page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3)
  for(const [k,q] of digRun.order.entries()){
   assert.equal(digRun.at,k);const markup=digQuestion();htmlCheck(markup)
   assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'));assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
   assert(new Set(q.answers).size===3)
   if(!k){digAction('digAnswer',(q.correct+1)%3);assert(digQuestion().includes('disabled'));assert(!digRun.passed)}
   digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
  }
  assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(digRun.at,0)
 }
 assert.equal(JSON.stringify(state),original)
 console.log('Excavation: lesson & dialogue routes, collection separation, 4 views, '+(ids.length*3)+' listening checks, scoring, audio, 4 rows & saved state OK')
}
{
 const original=JSON.stringify(state),ids=travelList(),html=travelHome()
 assert.deepEqual(ids,[38,39,40,42,44,45,47,48,50,52,54,56,58,60,62,63,65,68,70,71,73,75,77,79,81,83,87,90,93,96,99,102,105,108,111,114,117,120,123,126,129,132,137,140,143,146,149,152,155,158,161,164,167,170,173,176,179,182,194,198,201,204,207,210,213,216,219,222,225,228,231,234,237,240,243,246,249,252,255,258,261,264,267,270,273,276,279,282,285,288,291,294,297,300,303,306,309,312,315,318,321,324,327,330,333,334,337,340,343,344,345,346,347,348,349,350,351,352,353,355]);const began=state.began;state.began=day();assert(home().includes('href="#travel"'));if(began===undefined)delete state.began;else state.began=began;htmlCheck(html)
 page='field';category=-5;query='';starOnly=false;assert.equal(filtered().length,ids.reduce((n,i)=>n+less[i].cards.length,0));assert(filtered().every(c=>less[c.group].series==='travel'))
 for(const [k,i] of ids.entries()){
  const talk=[32,33,34,36,38,39,41,42,44,46,48,50,52,54,56,57,59,62,64,65,67,69,71,73,75,77,81,84,87,90,93,96,99,102,105,108,111,114,117,120,123,126,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,176,188,192,195,198,201,204,207,210,213,216,219,222,225,228,231,234,237,240,243,246,249,252,255,258,261,264,267,270,273,276,279,282,285,288,291,294,297,300,303,306,309,312,315,318,321,324,327,328,331,334,337,338,339,340,341,342,343,344,345,346,347,349][k],turns=k>=3?6:5;assert.equal(less[i].cards.length,2*turns);assert.equal(digTalk(i),talk);assert.equal(DATA.dialogues[talk].turns.length,turns)
  for(const route of ['lesson/'+i+'/0','talk/'+talk,'travellisten/'+i])assert(html.includes('href="#'+route+'"'))
  if(i===258){
   assert.equal(talk,252);assert(html.includes(less[i].title))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['列車番号','空きがあるか','１番ホーム'])
   assert(less[i].tip.includes('data-station295')&&less[i].tip.includes('#travellisten/258'))
   assert(less[10].tip.includes('紙と電子版を別々に確認'))
   for(const [id,j] of [[i,3],[i,5],[i,11],[10,336],[10,337],[10,338]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   for(const c of less[10].cards.slice(336,339)){
     for(const key of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
     const cells=lineWords(c,'major',true).split('class="iw"').slice(1);assert.equal(cells.length,c.wg.length)
     for(const cell of cells){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   }

   for(const [id,keys] of [[258,"iḥna fi maḥaṭṭit bani swēf"],[258,"šibbāk it-tazākir fēn"],[258,"awarrīk tazkarit ir-rugūʕ"],[258,"awarrīk it-tazkara di walla t-tānya"],[258,"warri l-muwaẓẓaf it-tazkara l-gidīda"],[258,"raʔm il-ʔaṭr kām"],[258,"il-ʔaṭr da rāyiḥ il-qāhira"],[258,"yaʕni arkab min raṣīf wāḥid"],[10,"il-mīʕād kān yōm tisʕa yanāyir"],[10,"yaʕni li-ḥadd yōm sabʕa yanāyir miš tisʕa"],[10,"araggaʕ in-nusḫa l-waraʔ yōm sabʕa yanāyir"],[10,"amsaḥ il-malaff fi nafs il-yōm"]]){
     for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
     for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
   }
   assert(less[i].cards[0].lat.includes('il-qāhira'));assert(less[i].cards[3].lat.includes('raʔm il-ʔaṭr'))
  }
  if(i===255){
   assert.equal(talk,249);assert(html.includes(less[i].title))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['銀行の前','木の所','番号を確認する場所'])
   assert(less[i].tip.includes('data-map292')&&less[i].tip.includes('#travellisten/255'))
   assert(less[10].tip.includes('どこまで書いていいですか'))
   for(const [id,j] of [[i,3],[i,5],[i,9],[10,330],[10,331],[10,332]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   for(const c of less[10].cards.slice(330,333)){
     for(const key of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[key].length,2)
     const cells=lineWords(c,'major',true).split('class="iw"').slice(1);assert.equal(cells.length,c.wg.length)
     for(const cell of cells){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   }
   for(const [id,n] of [[255,8],[10,4]]){
     const lines=less[id].tip.split('data-sequence="').slice(1,1+2*n)
     assert.equal(lines.length,n*2)
     for(const line of lines)for(const key of line.split('"')[0].split(' '))assert.equal(window.CairoAudio[key].length,2)
   }
  }
  if(i===252){
   assert.equal(talk,246);assert(html.includes(less[i].title))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["調査者が持つ","鞄を降ろす","市場の前"])
   for(const [id,j] of [[i,5],[i,7],[i,8],[i,9],[i,11],[10,321],[10,322],[10,323]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[i].tip.includes('data-choose283')&&less[i].tip.includes('#travellisten/252'))
   assert(less[10].tip.includes('改行の位置が違う控え'))
   for(const [id,seq] of [[i,'lamma aġayyar ʕarabiyya lāzim āḫud iš-šanṭa maʕāya bi-nafsi'],[10,'mumkin niʔārin il-kilma illi ʔablaha willi baʕdaha']]){
     for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+seq+'" data-rate="'+rate+'"'))
     for(const word of seq.split(' '))assert.equal(window.CairoAudio[word].length,2)
   }
   for(const c of [...less[i].cards,...less[10].cards.slice(321,324)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
  }
  if(i===249){
   assert.equal(talk,243);assert(html.includes(less[i].title))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['受取場所','扉の横の事務所','鞄の９番'])
   for(const [id,j] of [[i,1],[i,5],[i,7],[i,10],[i,11],[10,312],[10,313],[10,314]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[i].tip.includes('data-choose283')&&less[i].tip.includes('#travellisten/249'))
   assert(less[10].tip.includes('訂正前の控え'))
   for(const [id,seq] of [[i,'yaʕni astalim iš-šanṭa min il-maktab illi gamb il-bāb'],[10,'tiḥibb tiraggaʕ in-nusḫa l-ʔadīma walla asībha maʕāk']]){
     for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+seq+'" data-rate="'+rate+'"'))
     for(const word of seq.split(' '))assert.equal(window.CairoAudio[word].length,2)
   }
   for(const c of [...less[i].cards,...less[10].cards.slice(312,315)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
  }
  if(i===246){
   assert.equal(talk,240);assert(html.includes(less[i].title))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['看板の所','薬局の隣、通り側','٧٢٥（725）'])
   for(const [id,j] of [[i,3],[i,5],[i,7],[i,9],[i,10],[10,303],[10,304],[10,305]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[i].tip.includes('data-choose283')&&less[i].tip.includes('#travellisten/246'))
   assert(less[10].tip.includes('清書を再開する位置'))
   for(const [id,seq] of [[i,'astanna ʕand bāb is-sūʔ walla ʕand il-yāfṭa'],[10,'mumkin akammil min il-kilma lli baʕdaha']]){
     for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+seq+'" data-rate="'+rate+'"'))
     for(const word of seq.split(' '))assert.equal(window.CairoAudio[word].length,2)
   }
   for(const c of [...less[i].cards,...less[10].cards.slice(303,306)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
  }
  if(i===243){
   assert.equal(talk,237);assert(html.includes(less[i].title))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['入口の左手','扉の横の窓口','٦（６）'])
   for(const [id,j] of [[i,1],[i,7],[i,11],[i,0],[i,6],[i,10],[10,294],[10,295],[10,296]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[i].tip.includes('#lesson/137/8')&&less[i].tip.includes('#travellisten/243'))
   assert(less[i].cards[10].lat.includes('ir-raʔm'));assert(less[10].tip.includes('控えを渡す前に'))
   for(const w of ['is-saṭr','da','bass','walla','ṣ-ṣafḥa','kullaha']){
    assert(less[10].tip.includes('data-act="wordAudio" data-lat="'+w+'"'));assert.equal(window.CairoAudio[w].length,2)
   }
   for(const c of [...less[i].cards,...less[10].cards.slice(294,297)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
  }
  if(i===240){
   assert.equal(talk,234);assert(html.includes('サッカラで帰りの車を頼む｜降りた四角と迎えの星'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['四角','星','木の所'])
   for(const [id,j] of [[i,0],[i,6],[i,10],[10,285],[10,286],[10,287]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[285].lat.includes('aʔra lak'));assert(less[10].cards[286].lat.includes('walla amsaḥha'));assert(less[10].cards[287].lat.includes('bāʔi l-gumla'))
   assert(less[i].tip.includes('#lesson/152/0')&&less[i].tip.includes('#travellisten/240'));assert(less[i].cards[7].lat.includes('istannāni')&&less[i].cards[11].lat.includes('min ʕand iš-šagara'))
   for(const c of [...less[i].cards,...less[10].cards.slice(285)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   assert(less[i].cards[0].lat.includes('saʔʔāra')&&less[i].cards[2].lat.includes('lil-qāhira'))
   assert(less[i].cards[0].lat.includes('ana nizilt')&&less[i].cards[1].lat.includes('inta nizilt'))
   console.log('Travel 74: Saqqara pickup map, audio, four rows, review links and Nobiin passed')
  }
  if(i===237){
   assert.equal(talk,231);assert(html.includes('モカッタムで迎えを頼む｜車の現在地と合流地点'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['坂の下','運転手が上がる','坂の上'])
   for(const [id,j] of [[i,6],[i,8],[i,10],[10,276],[10,277],[10,278]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[276].lat.includes('nirgaʕ lil-kilma'));assert(less[10].cards[277].lat.includes('hanisībha'));assert(less[10].cards[278].lat.includes('waʔtak'))
   assert(less[i].tip.includes('#lesson/158/0')&&less[i].tip.includes('#travellisten/237'));assert(less[i].cards[7].lat.includes('haṭlaʕ lak')&&less[i].cards[11].lat.includes('fōʔ, miš taḥt'))
   for(const c of [...less[i].cards,...less[10].cards.slice(276)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 73: Mokattam pickup, audio, four rows, review links and Nobiin passed')
  }
  if(i===234){
   assert.equal(talk,228);assert(html.includes('ベニハサンで見学を終えたら｜集合と出発の時刻'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['3時15分','3時15分','3時半'])
   for(const [id,j] of [[i,2],[i,4],[i,10],[10,267],[10,268],[10,269]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[267].lat.includes('nafs is-saṭr'));assert(less[10].cards[268].lat.includes('illi ʔablu'));assert(less[10].cards[269].lat.includes('min awwil'))
   assert(less[i].tip.includes('#lesson/231/0')&&less[i].tip.includes('#travellisten/234'));assert(less[i].cards[7].lat.includes('taʕāla talāta wi-rubʕ')&&less[i].cards[11].lat.includes('hanitḥarrak talāta wi-nuṣṣ'))
   for(const c of [...less[i].cards,...less[10].cards.slice(267)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 72: Beni Hasan clocks, audio, four rows, review links and Nobiin passed')
  }
  if(i===231){
   assert.equal(talk,225);assert(html.includes('アシュートで帰りの車と合流する｜入口と出口'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['入口','その場にいる','出口'])
   for(const [id,j] of [[i,2],[i,6],[i,10],[10,258],[10,259],[10,260]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[258].lat.includes('awarrīk in-nusḫa'));assert(less[10].cards[259].lat.includes('niʔra n-nusḫa'));assert(less[10].cards[260].lat.includes('miš hawarrīk'))
   assert(less[i].tip.includes('#lesson/228/0')&&less[i].tip.includes('#travellisten/231'));assert(less[i].cards[7].lat.includes('ḫallīk makānak')&&less[i].cards[11].lat.includes('hāgi lil-maḫrag'))
   for(const c of [...less[i].cards,...less[10].cards.slice(258)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 71: Asyut pickup, audio, four rows, review links and Nobiin passed')
  }
  if(i===228){
   assert.equal(talk,222);assert(html.includes('ギザからアシュートへ｜乗車駅・停車駅と列車の行き先'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['ギザ','アスワン','アシュート'])
   for(const [id,j] of [[i,2],[i,6],[i,10],[10,249],[10,250],[10,251]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[249].lat.includes('min ġēr ismak'));assert(less[10].cards[250].lat.includes('niʔra n-nusḫa'));assert(less[10].cards[251].lat.includes('ʔabl ma abʕatha'))
   assert(less[i].tip.includes('#lesson/198/0')&&less[i].tip.includes('#travellisten/228'));assert(less[i].cards[7].lat.includes('hayuʔaf')&&less[i].cards[11].lat.includes('miš ʔaswān'))
   for(const c of [...less[i].cards,...less[10].cards.slice(249)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 70: Giza to Asyut, audio, four rows, review links and Nobiin passed')
  }
  if(i===225){
   assert.equal(talk,219);assert(html.includes('ギザの宿｜深夜の到着を伝え、入口とフロントを探す'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['午前1時','左','中の右'])
   for(const [id,j] of [[i,0],[i,4],[i,10],[10,240],[10,241],[10,242]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[240].lat.includes('miš habʕat'));assert(less[10].cards[241].lat.includes('aʕaddil'));assert(less[10].cards[242].lat.includes('ʔabl ma abʕat'))
   assert(less[i].tip.includes('#lesson/143/0')&&less[i].tip.includes('#travellisten/225'));assert(less[i].cards[7].lat.includes('š-šimāl')&&less[i].cards[11].lat.includes('kallimna'))
   for(const c of [...less[i].cards,...less[10].cards.slice(240)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 69: night arrival, audio, four rows, review links and Nobiin passed')
  }
  if(i===222){
   assert.equal(talk,216);assert(html.includes('サッカラ｜地図で墓を指し、別券の窓口を探す'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['全部の墓に入れる','別の券','右'])
   for(const [id,j] of [[i,2],[i,4],[i,8],[10,231],[10,232],[10,233]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[231].lat.includes('nusḫa'));assert(less[10].cards[232].lat.includes('lak izzāy'));assert(less[10].cards[233].lat.includes('walla ʕala waraʔ'))
   assert(less[i].tip.includes('#lesson/87/0')&&less[i].tip.includes('#lesson/152/0'));assert(less[i].cards[7].lat.includes('ʕand il-madḫal')&&less[i].cards[11].lat.includes('huwwa da'))
   for(const c of [...less[i].cards,...less[10].cards.slice(231)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 68: ticket scope, audio, four rows, review links and Nobiin passed')
  }
  if(i===219){
   assert.equal(talk,213);assert(html.includes('アレクサンドリア｜図書館で預ける物と持ち込む物'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['入口の左','鉛筆だけ','預かり証'])
   for(const [id,j] of [[i,2],[i,4],[i,10],[10,222],[10,223],[10,224]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[222].lat.includes('hanwaʔʔaf'));assert(less[10].cards[223].lat.includes('mulāḥẓa bass'));assert(less[10].cards[224].lat.includes('miš haktib ḥāga'))
   assert(less[i].tip.includes('#lesson/73/0')&&less[i].tip.includes('#lesson/161/0'));assert(less[i].cards[7].lat.includes('ʔalam ruṣāṣ bass')&&less[i].cards[11].lat.includes('l-waṣl'))
   for(const c of [...less[i].cards,...less[10].cards.slice(222)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 67: item permissions, audio, four rows, review links and Nobiin passed')
  }
  if(i===216){
   assert.equal(talk,210);assert(html.includes('ミニヤ・ベニハサン｜降りる場所と帰りの迎え'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['窓口の前','出口のところ','3時'])
   for(const [id,j] of [[i,0],[i,4],[i,8],[10,213],[10,214],[10,215]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[213].lat.includes('liwaḥdaha'));assert(less[10].cards[214].lat.includes('fi gumla'));assert(less[10].cards[215].lat.includes('biyitġayyar'))
   assert(less[i].tip.includes('B・大きな木'));assert(less[i].cards[9].lat.includes('il-maḫrag, miš ʕand il-madḫal')&&less[i].cards[11].lat.includes('talāta'))
   for(const c of [...less[i].cards,...less[10].cards.slice(213)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 66: pickup contrast, audio, four rows, links and Nobiin review passed')
  }
  if(i===213){
   assert.equal(talk,207);assert(html.includes('ベニ・スエフ｜宿に預ける荷物'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['小さいバッグ','預かりは5時まで','預かりの控え'])
   for(const [id,j] of [[i,2],[i,8],[i,10],[10,204],[10,205],[10,206]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[205].lat.includes('nisību'));assert(less[10].cards[206].lat.includes('l-marra l-gāya'))
   assert(less[i].tip.includes('A・4時'));assert(less[i].cards[9].lat.includes('ḫamsa')&&less[i].cards[10].lat.includes('arbaʕa'))
   for(const c of [...less[i].cards,...less[10].cards.slice(204)]){
    const words=lineWords(c,'major',true).split('class="iw"').slice(1)
    assert.equal(words.length,c.wg.length)
    for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   console.log('Travel 65: time contrast, audio, four rows, links and Nobiin review passed')
  }
  if(i===210){
   assert.equal(talk,204);assert(html.includes('ファイユーム｜市場の門'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['門の外の正面','銀行前','隣の薬局'])
   for(const [id,j] of [[i,2],[i,4],[i,11],[10,195],[10,196],[10,197]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[196].lat.includes('hanrāgiʕ'));assert(less[10].cards[197].lat.includes('bukra ṣ-ṣubḥ'))
   assert(less[i].tip.includes('A から C へ'));assert(less[i].cards[5].lat.includes('ʔuddām il-bank'))
  }
  if(i===207){
   assert.equal(talk,201);assert(html.includes('ポートサイド｜下船専用'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['下船専用','人が降りること','看板のそば'])
   for(const [id,j] of [[i,0],[i,7],[i,10],[10,186],[10,187],[10,188]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[187].lat.includes('lissa binrāgiʕ'));assert(less[10].cards[188].lat.includes('itʔakkadna. mafīš'))
  }
  if(i===204){
   assert.equal(talk,198);assert(html.includes('タンタ｜鞄を一つだけ'))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['札二枚','23 → 32','手元に残す'])
   for(const [id,j] of [[i,0],[i,4],[i,10],[10,177],[10,178],[10,179]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[178].lat.includes('ma tikallimnīš'));assert(less[10].cards[179].lat.includes('miš hattiṣil'))
  }
  if(i===201){
   assert.equal(talk,195);assert(html.includes('ラシード｜市場で乗り換え'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['市場で乗り換える','市場の前','橋の手前'])
   for(const [id,j] of [[i,2],[i,8],[i,10],[10,168],[10,169],[10,170]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[168].lat.includes('ismi'));assert(less[10].cards[169].lat.includes('lēh'));assert(less[10].cards[170].lat.includes('ismi bass'))
   assert(less[i].cards[10].lat.includes('walla baʕdu'));assert(less[i].tip.includes('#lesson/198/0'))
  }
  if(i===198){
   assert.equal(talk,192);assert(html.includes('アレクサンドリア｜帰りの列車'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['列車の始発はミスル駅','気にしないで','スィーディ・ガーベル駅'])
   for(const [id,j] of [[i,2],[i,4],[i,8],[10,159],[10,160],[10,161]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[159].lat.includes('liḥadd ma'));assert(less[10].cards[160].lat.includes('liḥadd imta'));assert(less[10].cards[161].lat.includes('asʔalak tāni'))
   assert(less[i].cards[8].lat.includes('walla min'));assert(less[i].cards[9].lat.includes('miš min'));assert(less[i].tip.includes('#lesson/194/0'))
  }
  if(i===194){
   assert.equal(talk,188);assert(html.includes('ケナ・デンデラ｜見学後の再集合地点'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[2,6,9]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['入口横の標識A','725','標識で待つ'])
   for(const [id,j] of [[i,0],[i,4],[i,8],[10,147],[10,148],[10,149]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[147].lat.includes('niktib innina'));assert(less[10].cards[148].lat.includes('nirgaʕ lu'));assert(less[10].cards[149].lat.includes('min ġēr tafāṣīl'))
   assert(less[i].cards[5].lat.includes('sabʕa itnēn ḫamsa'));assert(less[i].cards[9].lat.includes('ma timšīš'));assert(less[i].tip.includes('#lesson/182/0'))
  }
  if(i===182){
   assert.equal(talk,176);assert(html.includes('ソハーグ｜アビドスの帰り'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[2,8,9]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['駅の前','大きい鞄だけ','鞄を降ろす'])
   for(const [id,j] of [[i,2],[i,8],[i,10],[10,138],[10,139],[10,140]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[138].lat.includes('miš hasaggil'));assert(less[10].cards[139].lat.includes('min ġēr'));assert(less[10].cards[140].lat.includes('kifāya'))
   assert(less[i].cards[4].lat.includes('anzil'));assert(less[i].cards[9].lat.includes('anazzil'));assert(less[i].tip.includes('#lesson/48/0'));assert(less[i].tip.includes('#lesson/176/0'))
  }
  if(i===179){
   assert.equal(talk,173);assert(html.includes('ミニヤ｜ベニハサン行きの車'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,9]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['待ち合わせ場所','青い看板','通り側の薬局の隣'])
   for(const [id,j] of [[i,2],[i,4],[i,10],[10,129],[10,130],[10,131]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[129].lat.includes('fi n-nuṣṣ'));assert(less[10].cards[130].lat.includes('huwwa huwwa, bass'));assert(less[10].cards[131].lat.endsWith('bass?'))
   for(const c of less[10].cards.slice(129)){
    const cells=lineWords(c,'major',true).split('class="iw"').slice(1);assert.equal(cells.length,c.wg.length)
    for(const cell of cells){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
    for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
   }
   assert(less[i].tip.includes('#lesson/149/0'));assert(less[i].tip.includes('#lesson/146/0'))
  }
  if(i===176){
   assert.equal(talk,170);assert(html.includes('ベニ・スエフ｜機材'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[2,5,7]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['12番','13番','12番'])
   for(const [id,j] of [[i,0],[i,6],[i,10],[10,120],[10,121],[10,122]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[120].lat.endsWith('bass?'));assert(less[10].cards[121].lat.includes('min ġēr ma'));assert(less[10].cards[122].lat.endsWith('nuʔaf hina.'))
  }
  if(i===173){
   assert.equal(talk,167);assert(html.includes('ファイユームの宿'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,7]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['ドアのそばの事務室','午後3時から5時半まで','15分遅い'])
   for(const [id,j] of [[i,4],[i,6],[i,10],[10,111],[10,112],[10,113]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[111].lat.includes('lamma amsaḥ'));assert(less[10].cards[112].lat.includes('walla'));assert(less[10].cards[113].lat.endsWith('yināsibak?'))
  }
  if(i===170){
   assert.equal(talk,164);assert(html.includes('ポートサイドの渡し船'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[1,7,9]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['ポートフアード','下船専用','3番・青い看板'])
   for(const [id,j] of [[i,2],[i,6],[i,10],[10,102],[10,103],[10,104]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
   assert(less[10].cards[102].lat.endsWith('bass?'));assert(less[10].cards[103].lat.endsWith('kamān?'));assert(less[10].cards[104].lat.endsWith('ig-gāy?'))
  }
  if(i===167){
   assert.equal(talk,161);assert(html.includes('タンタの印刷店で地図を両面印刷する'))
   assert.deepEqual(less[i].listen.map(q=>q.n),[4,9,10]);assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['1枚','2部','追加1部、計2部'])
   for(const [id,j] of [[i,2],[i,6],[i,10],[10,95],[10,96]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
  }
  if(i===164){
   assert(html.includes("ラシードの市場でナツメヤシの実を二袋に分けてもらう"));assert.equal(DATA.dialogues[talk].partner,"市場の店員（架空・二袋に小分け）");assert.equal(digTalk(i),158);assert.deepEqual(less[i].listen.map(q=>q.n),[5,6,11])
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["500グラム","二袋で500グラム","250グラム"])
   assert(less[i].tip.includes('250 g</text>'));assert(less[10].cards[89].lat.includes('amsaḥ il-malaff'));assert(less[10].cards[90].lat.includes('araggaʕha'))
   for(const j of [4,6,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
  }
  if(i===161){
   assert(html.includes("アレクサンドリアの宿で退室後に鞄を一つだけ預ける"));assert.equal(DATA.dialogues[talk].partner,"宿の受付係（架空・退室後の荷物）");assert.equal(digTalk(i),155);assert.deepEqual(less[i].listen.map(q=>q.n),[2,8,9])
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["大きい方だけ","4時半","5時より前に引換証を持参"])
   for(const j of [2,6,10])for(const rate of [1,0.68])assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
  }
  if(i===158){
   assert(html.includes("モカッタムで降りる場所を伝える｜坂の上下と薬局の手前・先"));assert.equal(DATA.dialogues[talk].partner,"車の運転手（架空・降車位置の相談）");assert.equal(digTalk(i),152)
   assert.deepEqual(less[i].listen.map(q=>q.n),[3,4,8]);assert(less[i].cards[6].lat.includes("di ṣ-ṣaydaliyya"))
   assert(less[10].cards[65].lat.includes("in-naṣṣ"));assert(less[10].cards[66].lat.includes("liṣ-ṣōt"))
   assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["上と下に一軒ずつ","坂の上","少し通り過ぎる"])
   for(const j of [4,8,10]) for(const rate of [1,0.68]) assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))
  }
  if(i===155){assert(html.includes("ワディ・ナトルーンで運転手と二つの修道院の訪問順を入れ替える"));assert.equal(DATA.dialogues[talk].partner,"車の運転手（架空・訪問順の変更）");assert.equal(digTalk(i),149);assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9]);assert(less[i].cards[0].lat.includes("wādi n-naṭrūn"));assert(less[10].cards[54].lat.includes("miš wāḍiḥ"));assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["シリア人修道院","シリア人修道院","出発前"]);for(const j of [1,6,11]) for(const rate of [1,0.68]) assert(less[i].tip.includes('data-lat="'+less[i].cards[j].lat+'" data-rate="'+rate+'"'))}
  if(i===152){assert(html.includes("サッカラで帰りの車に乗る：出口と看板の色を確認する"));assert.equal(DATA.dialogues[talk].partner,"車の運転手（架空・乗車地点の確認）");assert.equal(digTalk(i),146);assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,7]);assert(less[i].tip.includes('C</text>'));assert(less[10].cards[42].lat.includes('bid-dōr'))}
  if(i===149){assert(html.includes("ミニヤからベニハサンへ：車の待機時間と帰りの集合時刻"));assert.equal(DATA.dialogues[talk].partner,"車の運転手（架空・待機と再集合）");assert.equal(digTalk(i),143);assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,11])}
  if(i===146){assert(html.includes("アレクサンドリアの待ち合わせで海側と通り側の入口を区別する"));assert.equal(DATA.dialogues[talk].partner,"調査先の連絡担当者（架空・二つの入口）");assert.equal(digTalk(i),140);assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9])}
  if(i===143){assert(html.includes("ギザの宿で早朝出発用の朝食を前夜に頼む"));assert.equal(DATA.dialogues[talk].partner,"宿のフロント係（架空・早朝の朝食）");assert.equal(digTalk(i),137);assert.deepEqual(less[i].listen.map(q=>q.n),[1,7,11])}
  if(i===140){assert(html.includes("ギザの市場：果物のキロ単価・量った分の値段・合計を聞き分ける"));assert.equal(DATA.dialogues[talk].partner,"市場の果物店の店員（架空・量り売り）");assert.equal(digTalk(i),134);assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,9])}
  if(i===137){assert(html.includes("アスワン：荷物預かり所で引換証と鞄の番号が違ったら"));assert.equal(DATA.dialogues[talk].partner,"荷物預かり所の係員（架空・番号照合）");assert.equal(digTalk(i),131);assert.deepEqual(less[i].listen.map(q=>q.n),[5,8,9])}
  if(i===132){assert(html.includes("カイロ：地下鉄でマール・ギルギス駅へ・路線と方向・乗換・出口の確認"));assert.equal(DATA.dialogues[talk].partner,"地下鉄で移動を相談する同行者（架空）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),126);assert(less[i].sources.some(s=>s[0].includes('cairo.gov.eg/ar/governorate-services')))}
  if(i===129){assert(html.includes("アレクサンドリア：郵便局で研究書を送る・梱包・重量・追跡番号の確認"));assert.equal(DATA.dialogues[talk].partner,"郵便局の窓口係（架空）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),123)}
  if(i===126){assert(html.includes("ギザ：宿のお湯・水漏れ・修理の相談"));assert.equal(DATA.dialogues[talk].partner,"宿の受付係（架空）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),120)}
  if(i===123){assert(html.includes("カイロ：配車の待ち合わせ・車の識別・番号の照合"));assert.equal(DATA.dialogues[talk].partner,"配車の運転手（架空）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),117)}
  if(i===120){assert(html.includes("アレクサンドリア：コピー店で資料の両面コピー・縮尺・ページ順を確認する"));assert.equal(DATA.dialogues[talk].partner,"コピー店の店員（架空・複写サービス）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),114)}
  if(i===117){assert(html.includes("ギザ：宿で充電・コンセントの不具合・充電器の借用を相談する"));assert.equal(DATA.dialogues[talk].partner,"宿の受付係（架空・充電と設備）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),111)}
  if(i===114){assert(html.includes("カイロ：両替窓口で通貨・レート・手数料・受取額を確認する"));assert.equal(DATA.dialogues[talk].partner,"両替窓口の係員（架空・通貨と受取額）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),108)}
  if(i===111){assert(html.includes("ギザ：宿の精算・宿泊費の明細と領収書を確認する"));assert.equal(DATA.dialogues[talk].partner,"宿の受付係（架空・精算と明細）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),105)}
  if(i===108){assert(html.includes("カイロ：空港で預け荷物の未着を伝え、申告番号と連絡先を確認する"));assert.equal(DATA.dialogues[talk].partner,"空港の手荷物窓口係（架空・荷物未着）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),102)}
  if(i===105){assert(html.includes("カイロ：携帯のSIM・データ容量・有効期間と接続を確認する"));assert.equal(DATA.dialogues[talk].partner,"携帯通信店の店員（架空・SIMとデータ通信）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),99)}
  if(i===102){assert(html.includes("ミニヤ・ベニハサン：墓の入口と壁画・文字の位置を尋ねる"));assert.equal(DATA.dialogues[talk].partner,"遺跡の案内係（架空・墓の壁面位置）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),96)}
  if(i===99){assert(html.includes("ルクソール：食堂で食材・注文・会計を確認する"));assert.equal(DATA.dialogues[talk].partner,"食堂の店員（架空・料理と会計）");assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),93)}
  if(i===96){assert(html.includes("ギザ：宿に忘れた調査ノートを問い合わせ、受け取りを相談する"));assert.equal(DATA.dialogues[talk].partner,'宿の受付係（架空・忘れ物）');assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),90)}
  if(i===93){assert(html.includes('アレクサンドリア：文具店で調査用ノートを買い、領収書とお釣りを確認する'));assert.equal(DATA.dialogues[talk].partner,'文具店の店員（架空・研究旅行の買い物）');assert(less[i].cards.every(c=>c.protagonist==='female'));assert.equal(digTalk(i),87)}
  if(i===73){assert(html.includes('アレクサンドリア：研究図書館の閲覧予約と資料請求'));assert.equal(DATA.dialogues[talk].partner,'図書館の資料担当者（架空）');assert(less[i].sources.some(s=>s[0].includes('bibalex.org')))}
  if(i===75){assert(html.includes('カイロ・ギザ：博物館の展示室・資料番号・再入場条件'));assert.equal(DATA.dialogues[talk].partner,'博物館の案内係（架空・資料番号と再入場）');assert(less[i].sources.some(s=>s[0].includes('gem.eg')))}
  if(i===79){assert(html.includes('ルクソール：遺跡でのノート・スケッチ・撮影許可と帰りの集合場所'));assert.equal(DATA.dialogues[talk].partner,'遺跡の案内係（架空・記録と帰路）');assert(less[i].sources.some(s=>s[0].includes('egymonuments.gov.eg/monuments/luxor-temple')))}
  if(i===87){assert(html.includes("サッカラ：入場券の対象範囲と見学順・最終入場を確認する"));assert.equal(DATA.dialogues[talk].partner,"遺跡訪問を相談する同行者（架空・女性訪問者への応答）");assert(less[i].cards.every(c=>c.protagonist==="female"));assert(less[i].sources.some(s=>s[0].includes("egymonuments.gov.eg/ar/archaeological-sites/saqqara")))}
  if(i===83){assert(html.includes('アスワン：船から車への乗換・帰路の予約変更と確認'));assert.equal(DATA.dialogues[talk].partner,'現地で移動を相談する同行者（架空・船と車の乗換）');assert(less[i].sources.some(s=>s[0].includes('egymonuments.gov.eg/en/archaeological-sites/aswan')))}
  if(i===81){assert(html.includes('ミニヤ：宿で翌日の訪問連絡・朝食・荷物保管と帰路を確認'));assert.equal(DATA.dialogues[talk].partner,'宿の受付係（架空・翌日の訪問と荷物保管）');assert(less[i].sources.some(s=>s[0].includes('egymonuments.gov.eg/ar/archaeological-sites/beni-hasan')))}
  if(i===77){assert(html.includes('アスワン：ヌビア博物館の目録閲覧・資料番号・返却条件'));assert.equal(DATA.dialogues[talk].partner,'博物館の案内係（架空・目録閲覧と返却）');assert(less[i].sources.some(s=>s[0].includes('egymonuments.gov.eg/ar/museums/nubia-museum')))}
  assert.equal(endlink(i),'travel');assert(!copticHome().includes('lesson/'+i+'/'));assert(!digHome().includes('lesson/'+i+'/'))
  for(const c of less[i].cards){
   const cells=lineWords(c,'major',true).split('class="iw"').slice(1);assert.equal(cells.length,c.wg.length)
   for(const cell of cells){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
   for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
  }
  page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3)
  for(const [j,q] of digRun.order.entries()){
    const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'));assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
    if(!j){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
    digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
  }
  assert.equal(digRun.right,2);assert(digQuestion().includes('href="#travel"'));digAction('digRetry');assert.equal(digRun.right,0)
 }
 assert.equal(JSON.stringify(state),original)
 console.log('Travel: '+ids.length+' lessons, stable IDs, four rows, voice, scoring, filter, navigation, and saved state passed')
}
{
 const original=JSON.stringify(state),i=256,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),250)
 assert.equal(DATA.dialogues[250].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/256/0','talk/250','copticlisten/256'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/256/'));assert(!digHome().includes('lesson/256/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(333,336)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["右上","左側","似ているだけでは判定できない"])
 for(const [id,j] of [[i,5],[i,7],[i,9],[10,333],[10,334],[10,335]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[256,"fīh nafs il-ʕalāma fi l-waraʔa t-tānya"],[256,"fīh ʕalāma zayy di hina"],[256,"mumkin niʔārin iṣ-ṣūritēn"],[256,"il-ʕalāma fi nafs il-makān"],[256,"iš-šakl wāḥid"],[256,"il-ʕalāma ʕala š-šimāl walla ʕala l-yimīn"],[256,"il-ʕalāma di gamb is-saṭr"],[256,"aktib il-makān bass"],[10,"mumkin aʔra lak il-kilma di bass"],[10,"aʕaddil il-ḥarf da bass"],[10,"mumkin aḫalli n-nusḫa di ʕandi"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('第７葉裏'));assert(less[10].tip.includes('１文字だけ'))
 assert(less[i].tip.includes('#lesson/253/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/250"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const snapshot=JSON.stringify(state),i=257
 assert.equal(digTalk(i),251);assert.equal(less[i].series,'dig');assert.equal(DATA.dialogues[251].turns.length,6)
 for(const r of ['lesson/257/0','talk/251','diglisten/257'])assert(digHome().includes('href="#'+r+'"'))
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),['元写真の番号','わずかに差がある','写真番号の隣の別欄'])
 for(const [id,j] of [[i,3],[i,5],[i,7],[i,8],[10,87],[10,88],[10,89],[10,90]]){
   const card=less[id].cards[j]
   for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+card.lat+'" data-rate="'+rate+'"'))
   const cells=lineWords(card,'major',true).split('class="iw"').slice(1)
   assert.equal(cells.length,card.wg.length)
   for(const cell of cells){const order=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(order.every((v,j)=>v>0&&(!j||v>order[j-1])))}
   for(const k of [card.lat,...wordParts(card).map(w=>w.lat)])assert.equal(window.CairoAudio[k].length,2)
 }
 for(const [id,keys] of [[257,"mumkin niʔārin ṭūl il-masṭara fi ṣ-ṣūritēn"],[257,"il-masṭara bāyna fi ṣ-ṣūritēn"],[257,"il-ʕalāma fi nafs il-makān fi ṣ-ṣūritēn"],[257,"anhi ṣūra fīha t-takbīr akbar"],[257,"il-ʕalāma bāyna akbar fi ṣ-ṣūra t-tānya"],[257,"il-ʕalāma hina akbar min hināk"],[257,"ṭūl il-masṭara kām santi"],[257,"nisaggil il-farʔ fi ḫāna tānya"],[10,"aḫallīha li-ḥadd āḫir l-usbūʕ da"],[10,"araggaʕha imta"],[10,"araggaʕha li-mīn lamma l-mudda tiḫlaṣ"],[10,"amsaḥ il-malaff dilwaʔti walla baʕdēn"]]){
   for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
   for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('data-board294')&&less[i].tip.includes('#lesson/254/0'))
 assert(less[10].tip.includes('#lesson/10/333')&&less[10].tip.includes('紙の受取人'))
 assert.equal(JSON.stringify(state),snapshot)
}
{
 const original=JSON.stringify(state),i=259,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),253)
 assert.equal(DATA.dialogues[253].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/259/0','talk/253','copticlisten/259'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/259/'));assert(!digHome().includes('lesson/259/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(339,342)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["右上","写真からは判定できない","見えるが不鮮明"])
 for(const [id,j] of [[i,5],[i,7],[i,9],[10,339],[10,340],[10,341]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[259,"il-ʕalāma bāyna kullaha"],[259,"guzʔ min il-ʕalāma miš bāyin"],[259,"ḥāfit il-waraʔa fēn"],[259,"il-waraʔa nafsaha miʔaṭṭaʕa"],[259,"mumkin nišūf ṣūra tānya"],[259,"il-ḥāfa bāyna fi ṣ-ṣūra l-ūla walla t-tānya"],[259,"fi ṣ-ṣūra t-tānya il-ʕalāma bāyna kullaha"],[259,"il-ḥāfa miš wāḍḥa kifāya"],[10,"ana sallimt il-waraʔa"],[10,"il-malaff lissa"],[10,"hamsaḥ il-malaff dilwaʔti"],[10,"masaḥt il-malaff"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('第７葉裏'));assert(less[10].tip.includes('削除前'))
 assert(less[i].tip.includes('#lesson/256/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/253"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=260,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),254)
 assert.equal(DATA.dialogues[254].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/260/0','talk/254','diglisten/260'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/260/'));assert(!copticHome().includes('lesson/260/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(342,345)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["始点","この点","３センチ"])
 for(const [id,j] of [[i,5],[i,7],[i,9],[10,342],[10,343],[10,344]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[260,"iṣ-ṣifr miš bāyin fi ṣ-ṣūra"],[260,"nibdaʔ il-ʔiyās minēn"],[260,"aʔīs min ḫamsa"],[260,"wi-aʔaf ʕand tamānya"],[260,"min ḫamsa li-ḥadd tamānya"],[260,"il-farʔ kām santi"],[260,"min talāta li-ḥadd tamānya"],[260,"il-farʔ ḫamsa santi"],[10,"aktib ēh fi r-risāla"],[10,"min ġēr ism"],[10,"min ġēr ayy tafāṣīl"],[10,"masaḥt in-nusḫa l-iḥtiyāṭiyya"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('８−５＝３'));assert(less[10].tip.includes('削除対象'))
 assert(less[i].tip.includes('#lesson/257/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/254"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=261,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),255)
 assert.equal(DATA.dialogues[255].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/261/0','talk/255','travellisten/261'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/261/'));assert(!copticHome().includes('lesson/261/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(345,348)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["出口","出口と念を押した","白い車体"])
 for(const [id,j] of [[i,5],[i,7],[i,9],[10,345],[10,346],[10,347]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[261,"il-ʕarabiyya rāyḥa li-bani ḥasan"],[261,"anzil fēn"],[261,"hatinazzilna ʕand il-madḫal"],[261,"hanitʔābil fēn baʕd iz-ziyāra"],[261,"ʕand il-madḫal walla ʕand il-maḫrag"],[261,"hanitʔābil ʕand il-maḫrag miš hina"],[261,"il-ʕarabiyya di bēḍa"],[261,"ir-rugūʕ lil-minya is-sāʕa kām"],[10,"da it-tasgīl il-aṣli"],[10,"it-tasgīl il-aṣli aḫallīh"],[10,"walla amsaḥu"],[10,"mumkin niʔarrar baʕdēn"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('ベニハサン'));assert(less[10].tip.includes('元録音'))
 assert(less[i].tip.includes('#lesson/216/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/255"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=262,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),256)
 assert.equal(DATA.dialogues[256].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/262/0','talk/256','copticlisten/262'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/262/'));assert(!digHome().includes('lesson/262/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(348,351)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,9,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["別の画像の有無を尋ねる","画像がより鮮明だった","画面での閲覧"])
 for(const [id,j] of [[i,5],[i,9],[i,11],[10,348],[10,349],[10,350]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[262,"il-waraʔa di raʔm tamānya"],[262,"di ṣūra liḍ-ḍahr"],[262,"fīh ṣūra tānya liḍ-ḍahr"],[262,"fīh ṣūra awḍaḥ min di"],[262,"mumkin ašūf iṣ-ṣūra t-tānya"],[262,"iṣ-ṣūra t-tānya awḍaḥ"],[262,"il-ḫaṭṭ bāyin aktar"],[262,"yaʕni il-iṭṭilāʕ bass"],[10,"nitkallim imta"],[10,"mumkin nitkallim yōm il-ḫamīs"],[10,"il-mīʕād itġayyar"],[10,"il-mudda zayy ma hiyya"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('第８葉裏'));assert(less[10].tip.includes('保存期限'))
 assert(less[i].tip.includes('#lesson/259/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/256"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=263,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),257)
 assert.equal(DATA.dialogues[257].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/263/0','talk/257','diglisten/263'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/263/'));assert(!copticHome().includes('lesson/263/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(351,354)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["数値を記入する","担当者に尋ねる","別の角度から"])
 for(const [id,j] of [[i,5],[i,7],[i,9],[10,351],[10,352],[10,353]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[263,"il-masṭara bāyna"],[263,"il-arʔām wāḍḥa"],[263,"aʔīs il-ḫaṭṭ da walla nistanna"],[263,"ma tiktibš ir-raʔm dilwaʔti"],[263,"mumkin niṣawwar min fōʔ"],[263,"niṣawwar il-ḥāfa bil-masṭara"],[263,"min nafs iz-zāwiya walla min zāwiya tānya"],[263,"niṣawwar tāni min zāwiya tānya"],[10,"bukra yinfaʕ"],[10,"mumkin yōm tāni"],[10,"ma tikallimnīš tāni"],[10,"miš hattiṣil bīk tāni"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('再撮影'));assert(less[10].tip.includes('再連絡'))
 assert(less[i].tip.includes('#lesson/260/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/257"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=264,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),258)
 assert.equal(DATA.dialogues[258].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/264/0','talk/258','travellisten/264'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/264/'));assert(!copticHome().includes('lesson/264/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(354,358)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["紙の札","12番","鞄２個"])
 for(const [id,j] of [[i,5],[i,7],[i,9],[10,354],[10,355],[10,356],[10,357]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[264,"iḥna fi ʔasyūṭ"],[264,"maʕāk il-waṣl"],[264,"kām šanṭa"],[264,"šanṭa waḥda bass"],[264,"ana sibt šanṭitēn hina"],[264,"it-tānya fēn"],[264,"nafs ir-raʔm"],[264,"mumkin astalim iš-šanṭitēn"],[10,"ana akallimak"],[10,"inta tikallimni"],[10,"hakallimak bukra"],[10,"kallimni bukra"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('預かり証１枚'));assert(less[10].tip.includes('電話Ａ'))
 assert(less[i].tip.includes('#lesson/204/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/258"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=265,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),259)
 assert.equal(DATA.dialogues[259].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/265/0','talk/259','copticlisten/265'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/265/'));assert(!digHome().includes('lesson/265/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(358,362)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,9,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["インクの色","下の行","画像内の印の位置"])
 for(const [id,j] of [[i,5],[i,9],[i,11],[10,358],[10,359],[10,360],[10,361]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[265,"il-ʕalāma di ʕala ḍ-ḍahr"],[265,"il-ḫaṭṭ da guzʔ min in-naṣṣ"],[265,"ḥadd katabha baʕdēn"],[265,"nafs il-kātib"],[265,"niʔārin šakl il-ḥurūf"],[265,"is-saṭr it-tāni walla is-saṭr it-tālit"],[265,"lissa miš mitʔakkid"],[265,"aktib makān il-ʕalāma bass"],[10,"law ana ma raddētš akallimak tāni"],[10,"walla astanna"],[10,"law ana ma raddētš kallimni baʕdēn"],[10,"ḥāḍir hakallimak bukra"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('第８葉裏'));assert(less[10].tip.includes('折り返し'))
 assert(less[i].tip.includes('#lesson/262/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/259"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=266,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),260)
 assert.equal(DATA.dialogues[260].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/266/0','talk/260','diglisten/266'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/266/'));assert(!copticHome().includes('lesson/266/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(166,171)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["12番","15番","角度も変えた"])
 for(const [id,j] of [[i,1],[i,3],[i,5],[i,9],[10,166],[10,167],[10,168],[10,169],[10,170]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[266,"di ṣ-ṣūra l-ʔadīma"],[266,"raʔm tisʕa walla itnāšar"],[266,"ṣawwarnāha min ʔuddām"],[266,"iṣ-ṣūra raʔm itnāšar min ʔuddām"],[266,"di ṣūra min ʔurayyib"],[266,"raʔm ḫamastāšar min zāwiya tānya"],[266,"nafs il-ʔiṭʕa walla ʔiṭʕa tānya"],[266,"aktib ir-raʔmēn fi s-sigill"],[10,"laʔ balāš risāla"],[10,"aywa ismak bass"],[10,"aʔūl is-sabab kamān"],[10,"laʔ min ġēr tafāṣīl"],[10,"asīb raʔmi"],[10,"ismi bass ṣaḥḥ"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('再撮影'));assert(less[10].tip.includes('伝言用紙'))
 assert(less[i].tip.includes('#lesson/263/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/260"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=267,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),261)
 assert.equal(DATA.dialogues[261].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/267/0','talk/261','travellisten/267'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/267/'));assert(!copticHome().includes('lesson/267/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(362,368)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[4,7,10])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["男性の同僚","どの鞄を降ろすか","同僚の所に残す"])
 for(const [id,j] of [[i,2],[i,4],[i,8],[10,362],[10,363],[10,364],[10,365],[10,366],[10,367]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,keys] of [[267,"anzil hina"],[267,"anazzil iš-šanṭa hina"],[267,"ana hakammil lil-funduʔ"],[267,"huwwa hayinzil ʔuddām il-maḥaṭṭa"],[267,"nazzil iṣ-ṣuġayyara bass"],[267,"sīb il-kibīra maʕāya"],[10,"astanna walla attiṣil baʕdēn"],[10,"hattiṣil tāni baʕdēn"]]){
  for(const rate of [1,0.68])assert(less[id].tip.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  for(const key of keys.split(' '))assert.equal(window.CairoAudio[key].length,2)
 }
 assert(less[i].tip.includes('降ろすのは'));assert(less[10].tip.includes('取り次ぎ'))
 assert(less[i].tip.includes('#lesson/182/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/261"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=268,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),262)
 assert.equal(DATA.dialogues[262].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/268/0','talk/262','copticlisten/268'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/268/'));assert(!digHome().includes('lesson/268/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(368,374)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["短い線","提案にとどめる","読みの後"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,368],[10,369],[10,370],[10,371],[10,372],[10,373]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[268,{"ar":"أنا شايف خطّ قصيّر.","lat":"ana šāyif ḫaṭṭ ʔuṣayyar.","ja":"短い線が見えます。","wg":["私","見えている・男単","線","短い・男単"]}],[268,{"ar":"ده وصف ولّا اقتراح؟","lat":"da waṣf walla iqtirāḥ?","ja":"これは記述ですか、それとも提案ですか。","wg":["これ・男単","記述","それとも","提案"]}],[268,{"ar":"دي قراية ممكنة.","lat":"di ʔirāya mumkina.","ja":"これは考えられる読みの一つです。","wg":["これ・女単","読み","可能な・女単"]}],[268,{"ar":"هكتبها في خانة تانية.","lat":"haktibha fi ḫāna tānya.","ja":"それは別の欄に書きます。","wg":["未来・書く・私＝それ女単を","～に","欄","別の・女単"]}],[10,{"ar":"ينفع نتكلّم دلوقتي؟","lat":"yinfaʕ nitkallim dilwaʔti?","ja":"今、お話ししてもいいですか。","wg":["差し支えない","話す・私たち","今"]}],[10,{"ar":"أكلّمك بكرة الساعة كام؟","lat":"akallimak bukra s-sāʕa kām?","ja":"明日は何時にお電話しましょうか。","wg":["話す・私＝あなた男単に","明日","定・時","いくつ"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('第８葉裏'));assert(less[10].tip.includes('今、話せますか'))
 assert(less[i].tip.includes('#lesson/265/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/262"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=269,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),263)
 assert.equal(DATA.dialogues[263].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/269/0','talk/263','diglisten/269'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/269/'));assert(!copticHome().includes('lesson/269/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(374,380)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["２の目盛り","約３センチ","物差しが写っていない"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,374],[10,375],[10,376],[10,377],[10,378],[10,379]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[269,{"ar":"من اتنين لخمسة.","lat":"min itnēn li-ḫamsa.","ja":"２から５までです。","wg":["～から","二","～まで・五"]}],[269,{"ar":"خمسة ناقص اتنين كام؟","lat":"ḫamsa nāʔiṣ itnēn kām?","ja":"５から２を引くといくつですか。","wg":["五","引く","二","いくつ"]}],[269,{"ar":"الطول مش خمسة سنتي.","lat":"iṭ-ṭūl miš ḫamsa santi.","ja":"長さは５センチではありません。","wg":["定・長さ","否定","五","センチ"]}],[269,{"ar":"المسطرة في صورة رقم اتناشر.","lat":"il-masṭara fi ṣūra raʔm itnāšar.","ja":"物差しは写真12番に写っています。","wg":["定・物差し","～に","写真","番号","十二"]}],[10,{"ar":"عندك دقيقة دلوقتي؟","lat":"ʕandak diʔīʔa dilwaʔti?","ja":"今、１分だけ時間がありますか。","wg":["手元に＝あなた男単","一分","今"]}],[10,{"ar":"ممكن نغيّر الميعاد؟","lat":"mumkin niġayyar il-mīʕād?","ja":"約束の時間を変えられますか。","wg":["可能","変える・私たち","定・約束の時間"]}],[10,{"ar":"بعد ساعة ولّا بكرة؟","lat":"baʕd sāʕa walla bukra?","ja":"１時間後ですか、それとも明日ですか。","wg":["～の後","一時間","それとも","明日"]}],[10,{"ar":"هكلّمك الساعة عشرة.","lat":"hakallimak is-sāʕa ʕašara.","ja":"10時にこちらからお電話します。","wg":["未来・話す・私＝あなた男単に","定・時","十"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('目盛り'));assert(less[10].tip.includes('１時間後'))
 assert(less[i].tip.includes('#lesson/266/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/263"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=270,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),264)
 assert.equal(DATA.dialogues[264].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/270/0','talk/264','travellisten/270'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/270/'));assert(!copticHome().includes('lesson/270/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(380,386)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["駅前","銀行の入口前","８時のまま"])
 for(const [id,j] of [[i,3],[i,7],[i,9],[10,380],[10,381],[10,382],[10,383],[10,384],[10,385]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[270,{"ar":"المكان بس اتغيّر.","lat":"il-makān bass itġayyar.","ja":"変わったのは場所だけです。","wg":["定・場所","だけ","変わった・三男単"]}],[270,{"ar":"نتقابل عند البنك بدل المحطّة.","lat":"nitʔābil ʕand il-bank badal il-maḥaṭṭa.","ja":"駅の代わりに銀行で会いましょう。","wg":["会う・私たち","～の所で","定・銀行","～の代わりに","定・駅"]}],[270,{"ar":"الصيدلية جنب البنك.","lat":"iṣ-ṣaydaliyya gamb il-bank.","ja":"薬局は銀行の隣です。","wg":["定・薬局","～の隣","定・銀行"]}],[270,{"ar":"هستنى قدّام الباب.","lat":"hastanna ʔuddām il-bāb.","ja":"私は入口の前で待ちます。","wg":["未来・待つ・私","～の前","定・入口"]}],[10,{"ar":"عندك وقت دلوقتي؟","lat":"ʕandak waʔt dilwaʔti?","ja":"今、時間がありますか。","wg":["あなた男単の所に","時間","今"]}],[10,{"ar":"ممكن أسألك سؤال واحد؟","lat":"mumkin asʔalak suʔāl wāḥid?","ja":"一つだけお聞きしてもいいですか。","wg":["可能","尋ねる・私＝あなた男単に","質問","一つ"]}],[10,{"ar":"نحدّد الميعاد بس.","lat":"niḥaddid il-mīʕād bass.","ja":"日時だけ決めましょう。","wg":["決める・私たち","定・日時","だけ"]}],[10,{"ar":"تمام، نخلي السؤال لبكرة.","lat":"tamām, niḫalli s-suʔāl li-bukra.","ja":"わかりました。質問は明日に回しましょう。","wg":["了解","取っておく・私たち","定・質問","～に・明日"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('電話メモ'));assert(less[10].tip.includes('５分あるとき'))
 assert(less[i].tip.includes('#lesson/267/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/264"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=271,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),265)
 assert.equal(DATA.dialogues[265].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/271/0','talk/265','copticlisten/271'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/271/'));assert(!digHome().includes('lesson/271/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(386,392)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["３行目","各写本の読みを別々に","空けておく"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,386],[10,387],[10,388],[10,389],[10,390],[10,391]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[271,{"ar":"السطر التاني فين؟","lat":"is-saṭr it-tāni fēn?","ja":"２行目はどこですか。","wg":["定・行","定・第２の","どこ"]}],[271,{"ar":"دوّر على أوّل كلمة.","lat":"dawwar ʕala awwil kilma.","ja":"最初の語を探してください。","wg":["探して・男単","～を","最初の","語"]}],[271,{"ar":"هنا الكلمة مختلفة.","lat":"hina l-kilma muḫtalifa.","ja":"ここは語が違います。","wg":["ここ","定・語","異なる・女単"]}],[271,{"ar":"الجزء ده ناقص من الورقة.","lat":"il-guzʔ da nāʔiṣ min il-waraʔa.","ja":"この部分は紙ごと欠けています。","wg":["定・部分","この","欠けた・男単","～から","定・紙葉"]}],[10,{"ar":"بكرة يناسبك؟","lat":"bukra yināsibak?","ja":"明日はご都合いかがですか。","wg":["明日","都合が合う・それ＝あなた男単に"]}],[10,{"ar":"أنا فاضي بعد بكرة.","lat":"ana fāḍi baʕd bukra.","ja":"私はあさってなら空いています。","wg":["私","空いている・男単","～の後","明日"]}],[10,{"ar":"نحدّد الميعاد بعدين؟","lat":"niḥaddid il-mīʕād baʕdēn?","ja":"日時はあとで決めますか。","wg":["決める・私たち","定・日時","あとで"]}],[10,{"ar":"حضرتك هتكلّمني؟","lat":"ḥaḍritak hatkallimni?","ja":"そちらからお電話くださいますか。","wg":["あなた・敬称男単","未来・電話する・あなた男単＝私に"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('第８葉裏'));assert(less[10].tip.includes('候補日の６枚'))
 assert(less[i].tip.includes('#lesson/268/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/265"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=272,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),266)
 assert.equal(DATA.dialogues[266].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/272/0','talk/266','diglisten/272'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/272/'));assert(!copticHome().includes('lesson/272/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(392,398)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["現物の上","ミリ","答えた担当者"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,392],[10,393],[10,394],[10,395],[10,396],[10,397]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[272,{"ar":"تلاتة وعشرين ولّا اتنين وتلاتين؟","lat":"talāta w-ʕišrīn walla itnēn wi-talatīn?","ja":"23ですか、それとも32ですか。","wg":["三","と・二十","それとも","二","と・三十"]}],[272,{"ar":"حوالي تلاتين ملّي.","lat":"ḥawāli talatīn milli.","ja":"約30ミリです。","wg":["約","三十","ミリ"]}],[272,{"ar":"ممكن أقيس الخطّ تاني؟","lat":"mumkin aʔīs il-ḫaṭṭ tāni?","ja":"もう一度、線を測ってもいいですか。","wg":["可能","測る・私","定・線","もう一度"]}],[272,{"ar":"اكتب الوحدة جنب الرقم.","lat":"iktib il-wiḥda gamb ir-raʔm.","ja":"単位を数値の横に書いてください。","wg":["書いて・男単","定・単位","～の横に","定・数値"]}],[10,{"ar":"الخميس ولّا الجمعة؟","lat":"il-ḫamīs walla l-gumʕa?","ja":"木曜ですか、それとも金曜ですか。","wg":["定・木曜","それとも","定・金曜"]}],[10,{"ar":"الساعة كام يوم الخميس؟","lat":"is-sāʕa kām yōm il-ḫamīs?","ja":"木曜の何時ですか。","wg":["定・時","いくつ","日","定・木曜"]}],[10,{"ar":"الساعة عشرة الصبح.","lat":"is-sāʕa ʕašara ṣ-ṣubḥ.","ja":"午前10時です。","wg":["定・時","十","定・朝"]}],[10,{"ar":"ينفع نتقابل بعد الضهر؟","lat":"yinfaʕ nitʔābil baʕd iḍ-ḍuhr?","ja":"午後に会っても大丈夫ですか。","wg":["差し支えない","会う・私たち","～の後","定・正午"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('目盛り'));assert(less[10].tip.includes('折り返しの６枚'))
 assert(less[i].tip.includes('#lesson/269/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/266"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=273,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),267)
 assert.equal(DATA.dialogues[267].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/273/0','talk/267','travellisten/273'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/273/'));assert(!copticHome().includes('lesson/273/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(398,404)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["東岸","別の運転手","青い売店の前"])
 for(const [id,j] of [[i,3],[i,7],[i,9],[10,398],[10,399],[10,400],[10,401],[10,402],[10,403]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[273,{"ar":"أنزل قبل ما أعدّي؟","lat":"anzil ʔabl ma aʕaddi?","ja":"渡る前に降りますか。","wg":["降りる・私","～の前","節を導く","渡る・私"]}],[273,{"ar":"بعد ما تعدّي، كلّمني.","lat":"baʕd ma tiʕaddi, kallimni.","ja":"渡ったら私に電話してください。","wg":["～の後","節を導く","渡る・あなた男単","電話して・男単＝私に"]}],[273,{"ar":"السوّاق التاني فين؟","lat":"is-sawwāʔ it-tāni fēn?","ja":"もう一人の運転手はどこですか。","wg":["定・運転手","定・別の","どこ"]}],[273,{"ar":"أنا قدّام الكشك الأزرق.","lat":"ana ʔuddām il-kušk il-azraʔ.","ja":"私は青い売店の前にいます。","wg":["私","～の前","定・売店","定・青い"]}],[10,{"ar":"أستنى جوّه ولّا برّه؟","lat":"astanna guwwa walla barra?","ja":"中で待ちますか、それとも外ですか。","wg":["待つ・私","中","それとも","外"]}],[10,{"ar":"مدخل المكتبة فين؟","lat":"madḫal il-maktaba fēn?","ja":"図書館の入口はどこですか。","wg":["入口","定・図書館","どこ"]}],[10,{"ar":"أنا برّه، مش جوّه.","lat":"ana barra, miš guwwa.","ja":"私は外です。中にはいません。","wg":["私","外","否定","中"]}],[10,{"ar":"هستنّاك قدّام المدخل.","lat":"hastannāk ʔuddām il-madḫal.","ja":"入口の前でお待ちします。","wg":["未来・待つ・私＝あなた男単を","～の前","定・入口"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('二つの岸'));assert(less[10].tip.includes('面談場所の６枚'))
 assert(less[i].tip.includes('#lesson/270/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/267"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=274,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),268)
 assert.equal(DATA.dialogues[268].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/274/0','talk/268','copticlisten/274'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/274/'));assert(!digHome().includes('lesson/274/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(404,410)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["同じ紙葉の上下２行","見積もりにとどめる","推定とその理由"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,404],[10,405],[10,406],[10,407],[10,408],[10,409]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[274,{"ar":"حرف واحد ولّا حرفين؟","lat":"ḥarf wāḥid walla ḥarfēn?","ja":"１字ですか、２字ですか。","wg":["文字","一つ","それとも","文字・双数"]}],[274,{"ar":"تلات حروف تقريبًا.","lat":"talat ḥurūf taʔrīban.","ja":"およそ３字です。","wg":["三","文字・複","およそ"]}],[274,{"ar":"عرض الحروف مش ثابت.","lat":"ʕarḍ il-ḥurūf miš sābit.","ja":"文字の幅は一定ではありません。","wg":["幅","定・文字・複","否定","一定の"]}],[274,{"ar":"أكتب السبب فين؟","lat":"aktib is-sabab fēn?","ja":"根拠はどこに書きますか。","wg":["書く・私","定・理由","どこ"]}],[10,{"ar":"فيه كام مدخل؟","lat":"fīh kām madḫal?","ja":"入口はいくつありますか。","wg":["ある","いくつ","入口"]}],[10,{"ar":"فيه مدخلين.","lat":"fīh madḫalēn.","ja":"入口は二つあります。","wg":["ある","入口・双数"]}],[10,{"ar":"المدخل اللي جنب الصيدلية؟","lat":"il-madḫal illi gamb iṣ-ṣaydaliyya?","ja":"薬局の隣の入口ですか。","wg":["定・入口","関係詞","～の隣","定・薬局"]}],[10,{"ar":"لأ، اللي جنب البنك.","lat":"laʔ, illi gamb il-bank.","ja":"いえ、銀行の隣の方です。","wg":["いいえ","～のもの","～の隣","定・銀行"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('上下の行末'));assert(less[10].tip.includes('入口を選ぶ６枚'))
 assert(less[i].tip.includes('#lesson/271/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/268"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=275,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),269)
 assert.equal(DATA.dialogues[269].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/275/0','talk/269','diglisten/275'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/275/'));assert(!copticHome().includes('lesson/275/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(410,416)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["前と同じ２点","31ミリ","残して横に新しい値を書く"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,410],[10,411],[10,412],[10,413],[10,414],[10,415]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[275,{"ar":"نقيس منين لفين؟","lat":"niʔīs minēn li-fēn?","ja":"どこからどこまで測りましょうか。","wg":["測る・私たち","どこから","～まで・どこ"]}],[275,{"ar":"من أوّل الخطّ لآخره.","lat":"min awwil il-ḫaṭṭ li-āḫru.","ja":"線の始めから終わりまでです。","wg":["～から","始め","定・線","～まで・終わり＝その"]}],[275,{"ar":"الفرق ملّي واحد.","lat":"il-farʔ milli wāḥid.","ja":"差は１ミリです。","wg":["定・差","ミリ","一"]}],[275,{"ar":"ما مسحتش الرقم الأوّل.","lat":"ma masaḥtiš ir-raʔm il-awwil.","ja":"最初の値は消しませんでした。","wg":["否定の始め","消した・私・否定末尾","定・数値","定・最初の"]}],[10,{"ar":"فيه مكان هادي قريب؟","lat":"fīh makān hādi ʔurayyib?","ja":"近くに静かな場所はありますか。","wg":["ある","場所","静かな","近い"]}],[10,{"ar":"نتكلّم هنا ولّا هناك؟","lat":"nitkallim hina walla hināk?","ja":"ここで話しますか、それともあちらで？","wg":["話す・私たち","ここ","それとも","あそこ"]}],[10,{"ar":"معاك وقت قدّ إيه؟","lat":"maʕāk waʔt ʔadd ēh?","ja":"どれくらいお時間がありますか。","wg":["手元に＝あなた・男単","時間","程度","何"]}],[10,{"ar":"خلاص، نتكلّم وقت تاني.","lat":"ḫalāṣ, nitkallim waʔt tāni.","ja":"では、また別の時に話しましょう。","wg":["了解","話す・私たち","時","別の"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('消しゴム'));assert(less[10].tip.includes('合流後の６枚'))
 assert(less[i].tip.includes('#lesson/272/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/269"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=276,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),270)
 assert.equal(DATA.dialogues[270].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/276/0','talk/270','travellisten/276'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/276/'));assert(!copticHome().includes('lesson/276/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(416,422)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["市場の前","市場の向かい","銀行の前"])
 for(const [id,j] of [[i,3],[i,7],[i,9],[10,416],[10,417],[10,418],[10,419],[10,420],[10,421]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[276,{"ar":"هتنزل فين في إدفو؟","lat":"hatinzil fēn fi idfu?","ja":"エドフでどこで降りる予定ですか。","wg":["未来・降りる・あなた男単","どこ","～で","エドフ"]}],[276,{"ar":"هركب من قدّام الصيدلية.","lat":"harkab min ʔuddām iṣ-ṣaydaliyya.","ja":"薬局の前から乗る予定です。","wg":["未来・乗る・私","～から","～の前","定・薬局"]}],[276,{"ar":"البنك قصاد الصيدلية؟","lat":"il-bank ʔuṣād iṣ-ṣaydaliyya?","ja":"銀行は薬局の向かいですか。","wg":["定・銀行","～の向かい","定・薬局"]}],[276,{"ar":"لأ، البنك جنب الصيدلية.","lat":"laʔ, il-bank gamb iṣ-ṣaydaliyya.","ja":"いいえ、銀行は薬局の隣です。","wg":["いいえ","定・銀行","～の隣","定・薬局"]}],[10,{"ar":"ممكن أشرح الفكرة؟","lat":"mumkin ašraḥ il-fikra?","ja":"考えていることを説明してもいいですか。","wg":["可能","説明する・私","定・考え"]}],[10,{"ar":"مش لازم تردّ دلوقتي.","lat":"miš lāzim tirudd dilwaʔti.","ja":"今すぐ答える必要はありません。","wg":["否定","必要","返事する・あなた男単","今"]}],[10,{"ar":"ممكن أفكّر شوية؟","lat":"mumkin afakkar šuwayya?","ja":"少し考えてもいいですか。","wg":["可能","考える・私","少し"]}],[10,{"ar":"شكراً على وقتك.","lat":"šukran ʕala waʔtak.","ja":"お時間をありがとうございました。","wg":["ありがとう","～に対して","時間＝あなたの・男単"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('乗り継ぎメモ'));assert(less[10].tip.includes('訪問目的の６枚'))
 assert(less[i].tip.includes('#lesson/273/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/270"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=277,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),271)
 assert.equal(DATA.dialogues[271].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/277/0','talk/271','copticlisten/277'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/277/'));assert(!digHome().includes('lesson/277/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(422,428),...less[10].cards.filter(c=>c.lat.includes("nuʔaf"))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["５行目","紙が切れている","字数が不確かだという判断と理由"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,422],[10,423],[10,424],[10,425],[10,426],[10,427]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[277,{"ar":"آخر السطر الخامس فاضي.","lat":"āḫir is-saṭr il-ḫāmis fāḍi.","ja":"５行目の末尾は空いています。","wg":["末尾","定・行","定・第５","空いた・男単"]}],[277,{"ar":"الورقة مقطوعة في السطر التالت.","lat":"il-waraʔa maʔṭūʕa fi s-saṭr it-tālit.","ja":"紙は３行目で切れています。","wg":["定・紙葉","切れた・女単","～で","定・行","定・第３"]}],[277,{"ar":"مش كلّ السطور نفس الطول.","lat":"miš kull is-suṭūr nafs iṭ-ṭūl.","ja":"全ての行が同じ長さとは限りません。","wg":["否定","全て","定・行・複数","同じ","定・長さ"]}],[277,{"ar":"عشان كده العدد مش أكيد.","lat":"ʕašān kida l-ʕadad miš akīd.","ja":"だから字数は確かではありません。","wg":["～のため","こう","定・数","否定","確か"]}],[10,{"ar":"أستنى ردّ؟","lat":"astanna radd?","ja":"返事を待ちましょうか。","wg":["待つ・私","返事"]}],[10,{"ar":"لأ، بلاش.","lat":"laʔ, balāš.","ja":"いいえ、結構です。","wg":["いいえ","その必要はない"]}],[10,{"ar":"مش هكلّمك تاني.","lat":"miš hakallimak tāni.","ja":"こちらからもうお電話しません。","wg":["否定","未来・話す・私＝あなたに・男単","再び"]}],[10,{"ar":"لو حبيت، هتّصل بيك.","lat":"law ḥabbēt, hattiṣil bīk.","ja":"もし気が向いたら、私から電話します。","wg":["もし","望んだ・私","未来・電話する・私","～に＝あなた・男単"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('紙が残る所'));assert(less[10].tip.includes('会話を閉じる６枚'))
 assert(less[i].tip.includes('#lesson/274/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/271"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=278,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),272)
 assert.equal(DATA.dialogues[272].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/278/0','talk/272','diglisten/278'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/278/'));assert(!copticHome().includes('lesson/278/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(428,434)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["担当者だけ","一緒に測った","担当者と調査者"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,428],[10,429],[10,430],[10,431],[10,432],[10,433]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[278,{"ar":"إنت قست لوحدك؟","lat":"inta ʔist liwaḥdak?","ja":"あなた一人で測ったんですか。","wg":["あなた・男単","測った・あなた男単","あなた一人で・男単"]}],[278,{"ar":"أيوه، أنا قست لوحدي.","lat":"aywa, ana ʔist liwaḥdi.","ja":"ええ、私一人で測りました。","wg":["はい","私","測った・私","私一人で"]}],[278,{"ar":"قسنا بإيه؟","lat":"ʔisna bi-ēh?","ja":"私たちは何を使って測りましたか。","wg":["測った・私たち","～で・何"]}],[278,{"ar":"قِسنا بنفس المسطرة.","lat":"ʔisna bi-nafs il-maṣṭara.","ja":"同じ定規で測りました。","wg":["測った・私たち","～で・同じ","定・定規"]}],[10,{"ar":"ممكن تشرح لي البحث بسّ؟","lat":"mumkin tišraḥ li l-baḥs bass?","ja":"調査の説明だけお願いできますか。","wg":["可能","説明する・あなた男単","～に・私","定・調査","だけ"]}],[10,{"ar":"طبعاً، من غير تسجيل.","lat":"ṭabʕan, min ġēr tasgīl.","ja":"もちろん、録音はしません。","wg":["もちろん","～から","～なしで","録音"]}],[10,{"ar":"عندك سؤال تاني؟","lat":"ʕandak suʔāl tāni?","ja":"ほかにご質問はありますか。","wg":["～にある・あなた男単","質問","別の"]}],[10,{"ar":"لأ، كده كفاية. شكراً.","lat":"laʔ, kida kifāya. šukran.","ja":"いいえ、これで十分です。ありがとう。","wg":["いいえ","これで","十分","ありがとう"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('測定メモ'));assert(less[10].tip.includes('問い合わせの６枚'))
 assert(less[i].tip.includes('#lesson/275/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/272"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=279,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),273)
 assert.equal(DATA.dialogues[273].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/279/0','talk/273','travellisten/279'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/279/'));assert(!copticHome().includes('lesson/279/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(434,440)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["図書館船着き場","西岸","東岸の学校船着き場"])
 for(const [id,j] of [[i,3],[i,7],[i,9],[10,434],[10,435],[10,436],[10,437],[10,438],[10,439]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[279,{"ar":"هترجع من أنهي مرسى؟","lat":"hatirgaʕ min anhi marsa?","ja":"どの船着き場から戻りますか。","wg":["未来・戻る・あなた男単","～から","どの","船着き場"]}],[279,{"ar":"هرجع من مرسى المكتبة.","lat":"hargaʕ min marsa l-maktaba.","ja":"図書館船着き場から戻ります。","wg":["未来・戻る・私","～から","船着き場","定・図書館"]}],[279,{"ar":"هتنزل في أنهي برّ؟","lat":"hatinzil fi anhi barr?","ja":"どちらの岸で降りますか。","wg":["未来・降りる・あなた男単","～で","どの","岸"]}],[279,{"ar":"هنزل في البرّ الشرقي.","lat":"hanzil fi l-barr iš-šarqi.","ja":"東岸で降ります。","wg":["未来・降りる・私","～に","定・岸","定・東の"]}],[10,{"ar":"ممكن تكمّل الشرح؟","lat":"mumkin tikammil iš-šarḥ?","ja":"説明を続けてもらえますか。","wg":["可能","続ける・あなた男単","定・説明"]}],[10,{"ar":"حاضر، هكمّل من غير تسجيل.","lat":"ḥāḍir, hakammil min ġēr tasgīl.","ja":"分かりました。録音せずに続けます。","wg":["承知した・男単","未来・続ける・私","～から","～なしで","録音"]}],[10,{"ar":"كفاية كده، شكراً.","lat":"kifāya kida, šukran.","ja":"これで十分です。ありがとう。","wg":["十分","これで","ありがとう"]}],[10,{"ar":"تمام، نقفل دلوقتي.","lat":"tamām, niʔfil dilwaʔti.","ja":"分かりました。ここで電話を切りましょう。","wg":["了解","切る・私たち","今"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('帰りの船'));assert(less[10].tip.includes('通話終了の６枚'))
 assert(less[i].tip.includes('#lesson/276/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/273"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=280,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),274)
 assert.equal(DATA.dialogues[274].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/280/0','talk/274','copticlisten/280'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/280/'));assert(!digHome().includes('lesson/280/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(440,446),...less[10].cards.filter(c=>c.lat.includes("nuʔaf"))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[5,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["９番","５行目の末尾","字数が不確かだという判断と理由"])
 for(const [id,j] of [[i,5],[i,7],[i,11],[10,440],[10,441],[10,442],[10,443],[10,444],[10,445]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[280,{"ar":"الورقة مقطوعة في السطر التالت.","lat":"il-waraʔa maʔṭūʕa fi s-saṭr it-tālit.","ja":"紙葉が３行目の所で破れています。","wg":["定・紙葉","切れた・女単","～で","定・行","定・３番目の"]}],[280,{"ar":"عشان كده العدد مش أكيد.","lat":"ʕašān kida l-ʕadad miš akīd.","ja":"だから字数は不確かです。","wg":["～のため","こう","定・数","否定","確かな"]}],[280,{"ar":"أكتب السبب فين؟","lat":"aktib is-sabab fēn?","ja":"理由はどこに書きましょうか。","wg":["書く・私","定・理由","どこ"]}],[280,{"ar":"اكتب الملاحظة في خانة لوحدها.","lat":"iktib il-mulāḥẓa fi ḫāna li-waḥdaha.","ja":"注記は独立した欄に書いてください。","wg":["書け・男単","定・注記","～に","欄","それだけで・女単"]}],[10,{"ar":"ممكن تقول الكلمة دي لوحدها؟","lat":"mumkin tiʔūl il-kilma di liwaḥdaha?","ja":"「この語だけ言っていただけますか」と頼む例です。","wg":["可能","言う・あなた男単","定・語","この・女単","それだけで・女単"]}],[10,{"ar":"ممكن تقول نفس الكلمة في جملة؟","lat":"mumkin tiʔūl nafs il-kilma fi gumla?","ja":"「同じ語を文の中で言っていただけますか」と頼む例です。","wg":["可能","言う・あなた男単","同じ","定・語","～で","文"]}],[10,{"ar":"بسمع تاني عشان أفهم.","lat":"basmaʕ tāni ʕašān afham.","ja":"理解するためにもう一度聞きます。","wg":["聞く・私","再び","～するため","理解する・私"]}],[10,{"ar":"تحبّ نتكلّم بسّ، من غير كتابة ولا تسجيل؟","lat":"tiḥibb nitkallim bass, min ġēr kitāba wala tasgīl?","ja":"メモも録音もせず、お話だけにしますか。","wg":["望む・あなた男単","話す・私たち","だけ","～から","～なしで","書くこと","～もなく","録音"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 for(const [id,c] of [[280,{"ar":"الصورة التانية رقم تسعة.","lat":"iṣ-ṣūra t-tānya raʔm tisʕa.","ja":"２枚目は画像９番です。","wg":["定・画像","定・２番目の","番号","９"]}],[280,{"ar":"العدد مش أكيد.","lat":"il-ʕadad miš akīd.","ja":"字数は確かではありません。","wg":["定・数","否定","確かな"]}],[10,{"ar":"أنا عايز أفهم النطق.","lat":"ana ʕāyiz afham in-nuṭʔ.","ja":"私は発音を理解したいのです。","wg":["私","望む・男単","理解する・私","定・発音"]}],[10,{"ar":"بسمع الكلمة لوحدها.","lat":"basmaʕ il-kilma liwaḥdaha.","ja":"その語を単独で聞きます。","wg":["聞く・私","定・語","それだけで・女単"]}],[10,{"ar":"بسمع نفس الكلمة في جملة.","lat":"basmaʕ nafs il-kilma fi gumla.","ja":"同じ語を文の中で聞きます。","wg":["聞く・私","同じ","定・語","～で","文"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('旧注記を読み直す'));assert(less[10].tip.includes('説明を続ける６枚'))
 assert(less[i].tip.includes('#lesson/277/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/274"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=281,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),275)
 assert.equal(DATA.dialogues[275].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/281/0','talk/275','diglisten/281'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/281/'));assert(!copticHome().includes('lesson/281/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...less[10].cards.slice(446,452)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["およそ","値ごとに別の欄","測定単位"])
 for(const [id,j] of [[i,3],[i,7],[i,11],[10,446],[10,447],[10,448],[10,449],[10,450],[10,451]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[281,{"ar":"الطول مش خمسة سنتي.","lat":"iṭ-ṭūl miš ḫamsa santi.","ja":"横線の長さは５センチではありません。","wg":["定・長さ","否定","５","センチ"]}],[281,{"ar":"من أوّل الخطّ لآخره.","lat":"min awwil il-ḫaṭṭ li-āḫru.","ja":"線の始まりからその終わりまでです。","wg":["～から","始め","定・線","～まで・末尾・その"]}],[281,{"ar":"اتأكّد من وحدة القياس الأوّل.","lat":"itʔakkid min wiḥdit il-ʔiyās il-awwil.","ja":"先に測定単位を確認してください。","wg":["確かめよ・男単","～を","単位・連語形","定・測定","先に"]}],[281,{"ar":"لأ، ملّي، مش سنتي.","lat":"laʔ, milli, miš santi.","ja":"いいえ、ミリです。センチではありません。","wg":["いいえ","ミリ","否定","センチ"]}],[10,{"ar":"ممكن تقولها مرّة في جملة ومرّة لوحدها؟","lat":"mumkin tiʔulha marra fi gumla wi-marra liwaḥdaha?","ja":"文の中で１回、それから単独で１回言ってもらえますか。","wg":["可能","言う・あなた男単・それを","１回","～で","文","と・１回","それだけで・女単"]}],[10,{"ar":"ومرّة في جملة؟","lat":"wi-marra fi gumla?","ja":"それから文の中でもう１回ですか。","wg":["と・１回","～で","文"]}],[10,{"ar":"لأ، كده كفاية. شكراً.","lat":"laʔ, kida kifāya. šukran.","ja":"いいえ、これだけで十分です。ありがとうございます。","wg":["いいえ","このように","十分","ありがとう"]}],[10,{"ar":"ماشي، فهمت.","lat":"māši, fihimt.","ja":"はい、分かりました。","wg":["了解","理解した・私"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 for(const [id,c] of [[281,{"ar":"عرض القطعة كلّها كام؟","lat":"ʕarḍ il-ʔiṭʕa kullaha kām?","ja":"資料片全体の幅はいくつですか。","wg":["幅","定・資料片","全体・それの女単","いくつ"]}],[281,{"ar":"عرض القطعة خمسة سنتي.","lat":"ʕarḍ il-ʔiṭʕa ḫamsa santi.","ja":"資料片の幅は５センチです。","wg":["幅","定・資料片","５","センチ"]}],[281,{"ar":"طول الخطّ واحد وتلاتين ملّي.","lat":"ṭūl il-ḫaṭṭ wāḥid wi-talatīn milli.","ja":"線の長さは31ミリです。","wg":["長さ","定・線","１","と・30","ミリ"]}],[281,{"ar":"عرض القطعة خمسين ملّي.","lat":"ʕarḍ il-ʔiṭʕa ḫamsīn milli.","ja":"資料片の幅は50ミリです。","wg":["幅","定・資料片","50","ミリ"]}],[10,{"ar":"أقول نفس الكلمة كام مرّة؟","lat":"aʔūl nafs il-kilma kām marra?","ja":"同じ語を何回言えばいいですか。","wg":["言う・私","同じ","定・語","いくつ","回"]}],[10,{"ar":"مرّة واحدة بسّ، لوحدها.","lat":"marra waḥda bass, liwaḥdaha.","ja":"１回だけ、語を単独でお願いします。","wg":["回","一つ・女単","だけ","それだけで・女単"]}],[10,{"ar":"مرّة واحدة في جملة.","lat":"marra waḥda fi gumla.","ja":"文の中で１回です。","wg":["回","一つ・女単","～で","文"]}],[10,{"ar":"أقول نفس الكلمة مرّتين؟","lat":"aʔūl nafs il-kilma marratēn?","ja":"同じ語を２回言うのですか。","wg":["言う・私","同じ","定・語","回・双数"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('下書きを直す'));assert(less[10].tip.includes('回数を相談する６枚'))
 assert(less[i].tip.includes('#lesson/278/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/275"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=282,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),276)
 assert.equal(DATA.dialogues[276].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/282/0','talk/276','travellisten/282'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/282/'));assert(!copticHome().includes('lesson/282/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...less[10].cards.slice(452,458)]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["外で会い、車は少し離れて待つ","星","７・２・５"])
 for(const [id,j] of [[i,3],[i,5],[i,11],[10,452],[10,453],[10,454],[10,455],[10,456],[10,457]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[282,{"ar":"عند المدخل ولّا عند المخرج؟","lat":"ʕand il-madḫal walla ʕand il-maḫrag?","ja":"入口のところですか、出口のところですか。","wg":["～で","定・入口","それとも","～で","定・出口"]}],[282,{"ar":"أيوه، استنّى برّه عند المخرج.","lat":"aywa, istanna barra ʕand il-maḫrag.","ja":"はい、出口の外で待ってください。","wg":["はい","待て・男単","外","～で","定・出口"]}],[282,{"ar":"ممكن تقول لي رقم اللوحة؟","lat":"mumkin tiʔūl li raʔm il-lōḥa?","ja":"ナンバープレートの番号を教えていただけますか。","wg":["可能","言う・あなた男単","私に","番号","定・プレート"]}],[282,{"ar":"أكتبهم عندي، سبعة اتنين خمسة.","lat":"aktibhum ʕandi, sabʕa itnēn ḫamsa.","ja":"手元に控えますね。７、２、５。","wg":["書く・私・それらを","私の手元に","７","２","５"]}],[10,{"ar":"ممكن تحكي لي من غير ما أقول لك مثال؟","lat":"mumkin tiḥki li min ġēr ma aʔūl lak misāl?","ja":"私が例を挙げずに、お話しいただけますか。","wg":["可能","話す・あなた男単","私に","～から","～なしで","接続","言う・私","あなたに・男単","例"]}],[10,{"ar":"قلت الكلمة دي بعد ما قلت لك المثال؟","lat":"ʔult il-kilma di baʕd ma ʔult lak il-misāl?","ja":"私が例を言った後に、この語を言いましたか。","wg":["言った・あなた男単","定・語","この・女単","～の後","接続","言った・私","あなたに・男単","定・例"]}],[10,{"ar":"ممكن نكتب إنّك سمعت المثال منّي الأوّل؟","lat":"mumkin niktib innak simiʕt il-misāl minni l-awwil?","ja":"先に私の例を聞いたことを書いてもいいですか。","wg":["可能","書く・私たち","～ということ・あなた男単","聞いた・あなた男単","定・例","私から","先に"]}],[10,{"ar":"مش عايز أجاوب.","lat":"miš ʕāyiz agāwib.","ja":"答えるのは控えたいです。","wg":["否定","望む・男単","答える・私"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 for(const [id,c] of [[282,{"ar":"في أبو سمبل، هنتقابل فين؟","lat":"fi ʔabū simbel, hanitʔābil fēn?","ja":"アブシンベルでは、どこで会いますか。","wg":["～で","アブ","シンベル","未来・会う・私たち","どこ"]}],[282,{"ar":"أركب من نفس المكان؟","lat":"arkab min nafs il-makān?","ja":"同じ場所から乗りますか。","wg":["乗る・私","～から","同じ","定・場所"]}],[282,{"ar":"نتقابل عند المربّع.","lat":"nitʔābil ʕand il-murabbaʕ.","ja":"四角い印のところで会いましょう。","wg":["会う・私たち","～で","定・四角"]}],[282,{"ar":"أركب من عند النجمة.","lat":"arkab min ʕand in-nigma.","ja":"星印のところから乗ります。","wg":["乗る・私","～から","～のところ","定・星"]}],[10,{"ar":"تحبّ تقول جملة من عندك ولّا أقول لك مثال؟","lat":"tiḥibb tiʔūl gumla min ʕandak walla aʔūl lak misāl?","ja":"ご自分で文を作って言いますか、それとも私が例を挙げましょうか。","wg":["望む・あなた男単","言う・あなた男単","文","～から","あなたのところ・男単","それとも","言う・私","あなたに・男単","例"]}],[10,{"ar":"أقول جملة من عندي.","lat":"aʔūl gumla min ʕandi.","ja":"自分で文を作って言います。","wg":["言う・私","文","～から","私のところ"]}],[10,{"ar":"عايز أسمع مثال الأوّل.","lat":"ʕāyiz asmaʕ misāl il-awwil.","ja":"先に例を聞きたいです。","wg":["望む・男単","聞く・私","例","先に"]}],[10,{"ar":"جملة واحدة، مرّة واحدة.","lat":"gumla waḥda, marra waḥda.","ja":"１文を、１回だけです。","wg":["文","一つ・女単","回","一つ・女単"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('出口から帰りの車まで'));assert(less[10].tip.includes('例の出し方を相談する６枚'))
 assert(less[i].tip.includes('#lesson/279/0'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/276"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=283,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),277)
 assert.equal(DATA.dialogues[277].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/283/0','talk/277','copticlisten/283'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/283/'));assert(!digHome().includes('lesson/283/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...less[10].cards.slice(458,464),...less[10].cards.filter(c=>c.lat.includes("nuʔaf"))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,3,7])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["目録","目録にそうあると聞いた","まだ判断できない"])
 for(const [id,j] of [[i,1],[i,3],[i,7],[10,458],[10,459],[10,460],[10,461],[10,462],[10,463]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[283,{"ar":"الوصف ده من الفهرس ولّا من المخطوط نفسه؟","lat":"il-waṣf da min il-fihris walla min il-maḫṭūṭ nafsu?","ja":"この記述は目録に基づきますか、それとも写本そのものに基づきますか。","wg":["定-記述","この.男","〜から","定-目録","それとも","〜から","定-写本","自身.3男単"]}],[283,{"ar":"ده من الفهرس، لسه ما شفناش الأصل.","lat":"da min il-fihris, lissa ma šufnāš il-aṣl.","ja":"目録からです。私たちはまだ原物を見ていません。","wg":["これ.男","〜から","定-目録","まだ","否定","見る.完了.1複-否定","定-原物"]}],[283,{"ar":"شفت رقم الصفحة في الصورة.","lat":"šuft raʔm iṣ-ṣafḥa fi ṣ-ṣūra.","ja":"画像でページ番号を見ました。","wg":["見た・私","番号","定・ページ","～で","定・画像"]}],[283,{"ar":"أكتب التعليق في خانة تانية ولّا مع النصّ؟","lat":"aktib it-taʕlīʔ fi ḫāna tānya walla maʕ in-naṣṣ?","ja":"注釈は別の欄に書きますか、それとも本文と一緒に書きますか。","wg":["書く・私","定・注釈","～に","欄","別の・女単","それとも","～と","定・本文"]}],[10,{"ar":"لأ، بلاش تسجيل.","lat":"laʔ, balāš tasgīl.","ja":"いいえ、録音はやめてください。","wg":["いいえ","やめよう","録音"]}],[10,{"ar":"حاضر، مش هسجّل.","lat":"ḥāḍir, miš hasaggil.","ja":"承知しました。録音しません。","wg":["承知した","否定","未来・録音する・私"]}],[10,{"ar":"ما تكتبش الاسم.","lat":"ma tiktibš il-ism.","ja":"名前は書かないでください。","wg":["否定","書く・あなた男単・否定","定・名前"]}],[10,{"ar":"مش هكتب الاسم.","lat":"miš haktib il-ism.","ja":"名前は書きません。","wg":["否定","未来・書く・私","定・名前"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 for(const [id,c] of [[283,{"ar":"الكلام ده من الفهرس.","lat":"il-kalām da min il-fihris.","ja":"この文言は目録から引きました。","wg":["定・文言","この・男単","～から","定・目録"]}],[283,{"ar":"أنا شايف خطّ في الصورة.","lat":"ana šāyif ḫaṭṭ fi ṣ-ṣūra.","ja":"私には画像に線が見えます。","wg":["私","見えている・男単","線","～に","定・画像"]}],[283,{"ar":"الخطّ ده من النصّ ولّا لأ؟","lat":"il-ḫaṭṭ da min in-naṣṣ walla laʔ?","ja":"この線は本文に属しますか、違いますか。","wg":["定・線","この・男単","～の","定・本文","それとも","いいえ"]}],[283,{"ar":"أكتب مصدر المعلومة فين؟","lat":"aktib maṣdar il-maʕlūma fēn?","ja":"情報の出所はどこに書きますか。","wg":["書く・私","出所","定・情報","どこ"]}],[10,{"ar":"بلاش كتابة، لو سمحت.","lat":"balāš kitāba, law samaḥt.","ja":"書き取らないでください。","wg":["やめて","書くこと","もし","許した・あなた男単"]}],[10,{"ar":"حاضر، مش هكتب حاجة.","lat":"ḥāḍir, miš haktib ḥāga.","ja":"承知しました。何も書き留めません。","wg":["承知した","否定","未来・書く・私","何か"]}],[10,{"ar":"بلاش كتابة ولا تسجيل.","lat":"balāš kitāba wala tasgīl.","ja":"書き取りも録音もやめてください。","wg":["やめて","書くこと","～もなし","録音"]}],[10,{"ar":"هنوقّف هنا، شكرًا ليك.","lat":"hanwaʔʔaf hina, šukran līk.","ja":"ここで止めます。ありがとうございます。","wg":["未来・止める・私たち","ここで","ありがとう","あなたに・男単"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('３枚のメモに出所を付ける'));assert(less[10].tip.includes('書かずに終える６枚'))
 assert(less[i].tip.includes('#lesson/280/0'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/277"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=284,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),278)
 assert.equal(DATA.dialogues[278].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/284/0','talk/278','diglisten/284'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/284/'));assert(!copticHome().includes('lesson/284/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...([282,433,440].map(k=>less[10].cards[k]))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[1,5,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["線の太さだけ","中央","１ミリ"])
 for(const [id,j] of [[i,1],[i,3],[i,5],[i,7],[i,9],[10,282],[10,433],[10,440]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[284,{"ar":"عرض الحتّة دي كام؟","lat":"ʕarḍ il-ḥitta di kām?","ja":"この資料片の幅はいくつですか。","wg":["幅","定-破片","この.女単","いくつ"]}],[284,{"ar":"وسمك الحتّة كام؟","lat":"wi-somk il-ḥitta kām?","ja":"では、資料片の厚さはいくつですか。","wg":["と-厚さ.連語","定-破片","いくつ"]}],[284,{"ar":"فيه فرق بين الرقمين، أراجع القياس؟","lat":"fīh farʔ bēn ir-raʔmēn, arāgiʕ il-ʔiyās?","ja":"二つの数値に差があります。測定を見直しましょうか。","wg":["ある","差","〜の間","定-数値.双数","照合する.1単","定-測定"]}],[284,{"ar":"اتأكّد من وحدة القياس الأوّل.","lat":"itʔakkid min wiḥdit il-ʔiyās il-awwil.","ja":"まず測定単位を確認してください。","wg":["確かめて・男単","～を","単位","定・測定","まず"]}],[10,{"ar":"أهلاً، تحبّ أشرح لك البحث، ولّا عندك سؤال؟","lat":"ahlan, tiḥibb ašraḥ lak il-baḥs, walla ʕandak suʔāl?","ja":"こんにちは。調査の説明をお聞きになりますか。それともご質問ですか。","wg":["こんにちは","望む・あなた男単","説明する・私","～に・あなた男単","定・調査","それとも","～にある・あなた男単","質問"]}],[10,{"ar":"ممكن نكمّل من غير تسجيل؟","lat":"mumkin nikammil min ġēr tasgīl?","ja":"録音なしで続けてもいいですか。","wg":["可能","続ける・私たち","～から","～なしで","録音"]}],[10,{"ar":"طبعًا، من غير تسجيل.","lat":"ṭabʕan, min ġēr tasgīl.","ja":"もちろん、録音なしで。","wg":["もちろん","～から","～なしで","録音"]}],[10,{"ar":"خلاص، نتكلّم وقت تاني.","lat":"ḫalāṣ, nitkallim waʔt tāni.","ja":"では、また別のときにお話ししましょう。","wg":["それでは","話す・私たち","時","別の"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split(c.ja)[1].split('</details>')[0]
  for(const rate of [1,0.68])for(const attr of ['data-sequence="'+keys+'"','data-lat="'+c.lat+'"'])assert(h.includes(attr+' data-rate="'+rate+'"'))
  assert.equal(window.CairoAudio[c.lat].length,2)
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 for(const [id,c] of [[284,{"ar":"عرض الخطّ كام؟","lat":"ʕarḍ il-ḫaṭṭ kām?","ja":"線の太さはいくつですか。","wg":["幅","定・線","いくつ"]}],[284,{"ar":"أقيس في النُصّ؟","lat":"aʔīs fi n-nuṣṣ?","ja":"中央で測りますか。","wg":["測る・私","～で","定・中央"]}],[284,{"ar":"عرض الخطّ على الشِّمال ملّي واحد.","lat":"ʕarḍ il-ḫaṭṭ ʕala š-šimāl milli wāḥid.","ja":"左側の線の太さは１ミリです。","wg":["幅","定・線","～側で","定・左","ミリ","１・男単"]}],[284,{"ar":"عرض القطعة خمسة سنتي.","lat":"ʕarḍ il-ʔiṭʕa ḫamsa santi.","ja":"資料片の幅は５センチです。","wg":["幅","定・資料片","５","センチ"]}],[10,{"ar":"تحبّ نتكلّم كلام عادي ولّا عن البحث؟","lat":"tiḥibb nitkallim kalām ʕādi walla ʕan il-baḥs?","ja":"雑談にしますか、それとも調査の話をしますか。","wg":["望む・あなた男単","話す・私たち","話","普通の","それとも","～について","定・調査"]}],[10,{"ar":"خلّينا نتكلّم كلام عادي بسّ.","lat":"ḫallīna nitkallim kalām ʕādi bass.","ja":"雑談だけにしましょう。","wg":["～しよう","話す・私たち","話","普通の","だけ"]}],[10,{"ar":"عندي سؤال عن البحث.","lat":"ʕandi suʔāl ʕan il-baḥs.","ja":"調査について質問があります。","wg":["私にある","質問","～について","定・調査"]}],[10,{"ar":"مش عايز نتكلّم عن البحث دلوقتي.","lat":"miš ʕāyiz nitkallim ʕan il-baḥs dilwaʔti.","ja":"今は調査の話をしたくありません。","wg":["否定","望む・男単","話す・私たち","～について","定・調査","今"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split(c.ja)[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('横線の太さを３点で比べる'));assert(less[10].tip.includes('再連絡 ｜ 雑談ですか'))
 assert(less[i].tip.includes('#lesson/281/0'))
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/278"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=285,html=travelHome()
 assert.equal(less[i].series,'travel');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),279)
 assert.equal(DATA.dialogues[279].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/285/0','talk/279','travellisten/285'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/285/'));assert(!copticHome().includes('lesson/285/'))
 assert.equal(endlink(i),'travel')
 for(const c of [...less[i].cards,...([431,432,433,434,435,436,437].map(k=>less[10].cards[k]))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,7,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["青い売店の前","小さい鞄だけ","最初の車の運転手のもとに残す"])
 for(const [id,j] of [[i,4],[i,7],[i,9],[10,431],[10,432],[10,433],[10,434],[10,435],[10,436],[10,437]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[285,{"ar":"من الخارجة للداخلة، هنغيّر عربيّة؟","lat":"min il-ḫārga lid-dāḫla, haniġayyar ʕarabiyya?","ja":"ハルガからダハラまでに車を乗り換えますか。","wg":["～から","定・ハルガ","～へ・定・ダハラ","未来・替える・私たち","車"]}],[285,{"ar":"أنزّل الشنطة الصغيّرة هنا؟","lat":"anazzil iš-šanṭa ṣ-ṣuġayyara hina?","ja":"小さい鞄をここで降ろしましょうか。","wg":["降ろす・私","定・鞄","定・小さい・女単","ここで"]}],[285,{"ar":"آخد الشنطة معايا في العربيّة التانية؟","lat":"āḫud iš-šanṭa maʕāya fi l-ʕarabiyya t-tānya?","ja":"鞄を次の車に持っていきますか。","wg":["持っていく・私","定・鞄","私と一緒に","～に","定・車","定・２番目・女単"]}],[285,{"ar":"الكبيرة معاه، والصغيّرة معايا.","lat":"il-kibīra maʕāh, wiṣ-ṣuġayyara maʕāya.","ja":"大きいほうは彼と、小さいほうは私と一緒です。","wg":["定・大きい・女単","彼と一緒","そして・定・小さい・女単","私と一緒"]}],[10,{"ar":"عندي سؤال عن التسجيل.","lat":"ʕandi suʔāl ʕan it-tasgīl.","ja":"録音について質問があります。","wg":["私にある","質問","～について","定・録音"]}],[10,{"ar":"لازم أقرّر دلوقتي؟","lat":"lāzim aʔarrar dilwaʔti?","ja":"今、決めなければいけませんか。","wg":["必要","決める・私","今"]}],[10,{"ar":"لأ، مش لازم. خد وقتك.","lat":"laʔ, miš lāzim. ḫud waʔtak.","ja":"いいえ、その必要はありません。ゆっくり考えてください。","wg":["いいえ","否定","必要","取って・男単","時間・あなたの男単"]}],[10,{"ar":"كده كفاية، شكرًا.","lat":"kida kifāya, šukran.","ja":"ここまでで十分です。ありがとう。","wg":["これで","十分","ありがとう"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split(c.ja)[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('#lesson/65/2'));assert(less[65].tip.includes('#lesson/285/0'))
 assert(less[10].tip.includes('説明の電話'))
 page='travellisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#travel"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/279"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=286,html=copticHome()
 assert.equal(less[i].series,'coptic');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),280)
 assert.equal(DATA.dialogues[280].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/286/0','talk/280','copticlisten/286'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/286/'));assert(!digHome().includes('lesson/286/'))
 assert.equal(endlink(i),'coptic')
 for(const c of [...less[i].cards,...([391,422,423,424,425,426].map(k=>less[10].cards[k]))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,11])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["42","画像","目録42・画像９にする"])
 for(const [id,j] of [[i,3],[i,5],[i,7],[i,11],[10,391],[10,422],[10,423],[10,424],[10,425],[10,426]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[286,{"ar":"رقم المخطوطة في الفهرس اتنين وأربعين.","lat":"raʔm il-maḫṭūṭa fi l-fihris itnēn w-arbiʕīn.","ja":"写本の目録項目は42番です。","wg":["番号","定・写本","～で","定・目録","２","と・40"]}],[286,{"ar":"رقم الفهرس اتنين وأربعين، ورقم الصورة تسعة.","lat":"raʔm il-fihris itnēn w-arbiʕīn, wi-raʔm iṣ-ṣūra tisʕa.","ja":"目録番号は42、画像番号は９です。","wg":["番号","定・目録","２","と・40","そして・番号","定・画像","９"]}],[286,{"ar":"الخطّ القصير فوق السطر الخامس.","lat":"il-ḫaṭṭ il-ʔuṣayyar fōʔ is-saṭr il-ḫāmis.","ja":"短い線は５行目の上にあります。","wg":["定・線","定・短い","～の上","定・行","定・５番目"]}],[286,{"ar":"ده رقم الفهرس، مش رقم الحفظ.","lat":"da raʔm il-fihris, miš raʔm il-ḥifẓ.","ja":"これは目録の番号です。所蔵記号とは別です。","wg":["これ","番号","定・目録","否定","番号","定・保管"]}],[10,{"ar":"إنت هتكلّمني ولّا أنا أكلّمك؟","lat":"inta hatkallimni walla ana akallimak?","ja":"そちらから電話しますか、それとも私からかけましょうか。","wg":["あなた男単","未来・電話する・あなた男単・私に","それとも","私","電話する・私・あなた男単に"]}],[10,{"ar":"لو أنا حبّيت، هكلّمك.","lat":"law ana ḥabbēt, hakallimak.","ja":"私がそうしたくなったら、そちらに電話します。","wg":["もし","私","望んだ・私","未来・電話する・私・あなた男単に"]}],[10,{"ar":"حاضر، مش هتّصل بيك.","lat":"ḥāḍir, miš hattiṣil bīk.","ja":"分かりました。私からはお電話しません。","wg":["承知・男単","否定","未来・電話する・私","あなた男単に"]}],[10,{"ar":"شكرًا على وقتك، مع السلامة.","lat":"šukran ʕala waʔtak, maʕa s-salāma.","ja":"お時間をありがとうございました。さようなら。","wg":["ありがとう","～に対して","時間・あなたの男単","～とともに","定・無事"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split(c.ja)[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('#lesson/283/0'));assert(less[283].tip.includes('#lesson/286/0'))
 assert(less[10].tip.includes('折り返し ｜ 誰が誰にかける？'))
 page='copticlisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#coptic"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/280"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}
{
 const original=JSON.stringify(state),i=287,html=digHome()
 assert.equal(less[i].series,'dig');assert.equal(less[i].cards.length,12);assert.equal(digTalk(i),281)
 assert.equal(DATA.dialogues[281].turns.length,6)
 htmlCheck(html);assert(html.includes(less[i].title))
 for(const route of ['lesson/287/0','talk/281','diglisten/287'])assert(html.includes('href="#'+route+'"'))
 assert(!listLessons(true).includes('lesson/287/'));assert(!copticHome().includes('lesson/287/'))
 assert.equal(endlink(i),'dig')
 for(const c of [...less[i].cards,...([428,429,430,431,432,433,440,441].map(k=>less[10].cards[k]))]){
  const words=lineWords(c,'major',true).split('class="iw"').slice(1)
  assert.equal(words.length,c.wg.length)
  for(const cell of words){const row=['ia','ir','ik','ig'].map(cls=>cell.indexOf('class="'+cls+'"'));assert(row.every((v,j)=>v>0&&(!j||v>row[j-1])))}
  for(const lat of [c.lat,...wordParts(c).map(w=>w.lat)])assert.equal(window.CairoAudio[lat].length,2)
 }
 assert.deepEqual(less[i].listen.map(q=>q.n),[3,5,9])
 assert.deepEqual(less[i].listen.map(q=>q.answers[q.correct]),["撮影角度","右上","左右が入れ替わった"])
 for(const [id,j] of [[i,3],[i,7],[i,9],[10,428],[10,429],[10,430],[10,431],[10,432],[10,433],[10,440],[10,441]])for(const rate of [1,0.68])assert(less[id].tip.includes('data-lat="'+less[id].cards[j].lat+'" data-rate="'+rate+'"'))
 for(const [id,c] of [[287,{"ar":"العلامة فوق على اليمين في صورة رقم اتناشر.","lat":"il-ʕalāma fōʔ ʕala l-yimīn fi ṣūra raʔm itnāšar.","ja":"12番の写真では星印は右上です。","wg":["定・印","上","～の側に","定・右","～の中に","写真","番号","12"]}],[287,{"ar":"العلامة تحت على الشمال في صورة رقم خمستاشر.","lat":"il-ʕalāma taḥt ʕala š-šimāl fi ṣūra raʔm ḫamastāšar.","ja":"15番の写真では星印は左下です。","wg":["定・印","下","～の側に","定・左","～の中に","写真","番号","15"]}],[287,{"ar":"على اليمين، ملّي واحد؟","lat":"ʕala l-yimīn, milli wāḥid?","ja":"右側は１ミリですか。","wg":["～の側に","定・右","ミリ","１"]}],[287,{"ar":"أيوه، على اليمين في الصورة التانية.","lat":"aywa, ʕala l-yimīn fi ṣ-ṣūra t-tānya.","ja":"はい、２枚目では右です。","wg":["はい","～の側に","定・右","～の中に","定・写真","定・２番目の・女単"]}],[10,{"ar":"عندك سؤال بسّ، ولّا تحبّ نتكلّم عن البحث كمان؟","lat":"ʕandak suʔāl bass, walla tiḥibb nitkallim ʕan il-baḥs kamān?","ja":"ご質問だけですか。それとも調査のこともお話ししましょうか。","wg":["あなた男単にある","質問","だけ","それとも","望む・あなた男単","話す・私たち","～について","定・調査","～も"]}],[10,{"ar":"دلوقتي عندي سؤال بسّ.","lat":"dilwaʔti ʕandi suʔāl bass.","ja":"今は質問だけです。","wg":["今","私にある","質問","だけ"]}],[10,{"ar":"ممكن نتكلّم عن البحث كمان؟","lat":"mumkin nitkallim ʕan il-baḥs kamān?","ja":"調査についてもお話しできますか。","wg":["可能","話す・私たち","～について","定・調査","～も"]}],[10,{"ar":"ممكن نتكلّم عن البحث من غير تسجيل؟","lat":"mumkin nitkallim ʕan il-baḥs min ġēr tasgīl?","ja":"録音せずに調査の話をしてもいいですか。","wg":["可能","話す・私たち","～について","定・調査","～から","～なし","録音"]}]]){
  const words=wordParts(c),keys=words.map(w=>w.lat).join(' ')
  const h=less[id].tip.split(c.ja)[1].split('</details>')[0]
  for(const rate of [1,0.68])assert(h.includes('data-sequence="'+keys+'" data-rate="'+rate+'"'))
  const cells=h.split('class="iw"').slice(1)
  assert.equal(cells.length,c.wg.length)
  words.forEach((w,k)=>{
   assert.equal(window.CairoAudio[w.lat].length,2)
   for(const t of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(t))
  })
 }
 assert(less[i].tip.includes('#lesson/284/0'));assert(less[284].tip.includes('#lesson/287/0'))
 assert(less[10].tip.includes('再連絡 ｜ 質問だけですか、相談もしますか'))
 assert(less[i].tip.includes('data-rotate324'));assert(less[i].tip.includes('rotate(180 160 58)'));assert(less[i].tip.includes('２・２・１'));
 page='diglisten';const h=startDigListen(i);htmlCheck(h);assert(h.includes('href="#dig"'));assert.equal(digRun.order.length,3)
 for(const [k,q] of digRun.order.entries()){
  const markup=digQuestion();assert(!markup.includes('class="ia"'));assert(markup.includes('data-rate="0.68"'))
  assert(markup.includes('data-lat="'+phrase(i,q.n).lat+'"'))
  if(!k){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext')
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));assert(digQuestion().includes('href="#talk/281"'));digAction('digRetry');assert.equal(digRun.right,0)
 assert.equal(JSON.stringify(state),original)
}

{
 const before=JSON.stringify(state);
 const n=MasriReference.nouns.flatMap(g=>g[2]);
 assert.equal(n.length,47);assert.equal(new Set(n.map(r=>r[0])).size,47);
 const plist=MasriReference.pluralPage();htmlCheck(plist);
 assert.equal((plist.match(/data-reference-noun=/g)||[]).length,47);
 assert(MasriReference.match(n[0],"kutub"));assert(MasriReference.match(n[0],"本"));assert(!MasriReference.match(n[0],"病院"));
 const v=MasriReference.verbList;
 assert.equal(v.length,24);
 for(let i=0;i<v.length;i++){
  assert.equal(v[i].forms.length,8);
  assert(v[i].forms.every(row=>row.length===4));assert.equal(v[i].cmd.length,3);
  const h=MasriReference.verbPage(i);htmlCheck(h);assert(h.includes('id="referenceVerb"'));assert.equal((h.match(/<td>/g)||[]).length,32);
  for(const [ar,lat] of [...v[i].forms.flat(),...v[i].cmd]){
   assert(ar&&lat);assert(h.includes(esc(ar)));assert(h.includes(esc(lat)));assert(Kana.html(lat).length>0);
   if(MasriReference.have(lat)){assert(h.includes('data-lat="'+lat+'" data-cairo-only="1" data-rate="1"'),'normal '+lat+' '+i);assert(h.includes('data-lat="'+lat+'" data-cairo-only="1" data-rate="0.68"'),'slow '+lat+' '+i)}
  }
 }
 assert.equal(v[0].forms[0][0][1],'katabt');
 assert.equal(v.find(x=>x.slug==='shaf').forms[0][0][1],'šuft');
 assert.equal(v.find(x=>x.slug==='geh').cmd[0][1],'taʕāla');
 for(const key of ['nubia','coptic','dig','travel']){
  const all=DATA.dialogues.map((s,i)=>[s,i]).filter(([s])=>Talk.seriesKey(s)===key);
  const options=Talk.sceneOptions(key,all[0][1]);
  assert.equal((options.match(/<option /g)||[]).length,all.length);
  assert(options.includes('value="'+all[0][1]+'" selected'));
  for(const [,i] of all)assert(options.includes('value="'+i+'"'));
 }
 page='talk';
 for(let i=0;i<DATA.dialogues.length;i++){
  const h=Talk.start(i);htmlCheck(h);
  if(i<48){
   const art=Talk.scenePainting(DATA.dialogues[i].lesson,i===4);
   assert(art&&h.includes(art));
   assert(art.includes('assets/skits-'+(Math.floor(i/16)+1)+'.webp'));
   assert(art.includes('viewBox="'+(i%4*100+2)+' '+(Math.floor(i/4)%4*100+2)+' 96 96"'));
  }
  assert(h.includes('id="talkSeries"')&&h.includes('id="talkScene"')&&h.includes('id="talkMethod"'));
  assert(!h.includes('class="talkNav"')&&h.includes('class="talk-options"'));
  assert(h.includes('data-act="respond"')&&h.includes('data-act="againTurn"'));
 }
 page='grammar';assert(courseMenu().includes('href="#verbs"')&&courseMenu().includes('href="#plurals"'));
 for(let i=0;i<forms.length+actor.length;i++){const h=compareForms(i);htmlCheck(h);assert(h.includes('id="formType"')&&h.includes('id="formPerson"'));}
 page='words';const wordHtml=finder();assert(wordHtml.includes('href="#plurals"')&&wordHtml.includes('href="#verbs"'));
 
 for(const [fn,count,series] of [[copticHome,121,'coptic'],[digHome,104,'dig'],[travelHome,120,'travel']]){
  const h=fn();htmlCheck(h);
  const links=h.match(/<a [^>]*href="https:[/][/](?:www[.])?coelang[.]tufs[.]ac[.]jp[/][^>]+>.*?<[/]a>/g)||[];
  assert(links.length>0 && links.every(a=>a.includes('TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）')));
  assert(!h.includes('guidetoarabic.net/') && !h.includes('djvu.online/'));
  const ids=DATA.lessons.map((l,i)=>i).filter(i=>DATA.lessons[i].series===series);
  assert.equal((h.match(/data-series-item=/g)||[]).length,count);
  assert.equal((h.match(/data-series-number="\\d+" hidden/g)||[]).length,count-12);
  assert(h.includes('id="seriesOrder"')&&h.includes('id="seriesMore"')&&h.includes('id="seriesQuery"'));
  assert.deepEqual(MasriReference.seriesMatches(ids,'','new',[]),ids.slice().reverse());
  assert.deepEqual(MasriReference.seriesMatches(ids,'','unfinished',[ids[0]]),ids.slice(1));
  assert(MasriReference.seriesMatches(ids,DATA.lessons[ids.at(-1)].title,'old',[]).includes(ids.at(-1)));
  assert.equal(MasriReference.seriesMatches(ids,'存在しない検索語123','old',[]).length,0);
  for(const id of ids)assert(h.includes('href="#lesson/'+id+'/'));
 }
 for(const [ja,parts] of MasriReference.fieldSentences){for(const [ar,lat,gloss] of parts){assert(ar&&lat&&gloss);assert(Kana.html(lat));}assert(plist.includes(ja));}
 assert.equal(JSON.stringify(state),before);
}


{
 const saved=JSON.stringify(state),i=288,l=less[i];
 assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),282);assert.equal(DATA.dialogues[282].turns.length,6);
 const html=travelHome();for(const link of ['lesson/288/0','talk/282','travellisten/288'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){
  const parts=wordParts(c);assert.equal(parts.length,c.wg.length);
  assert.equal(window.CairoAudio[c.lat].length,2);
  for(const w of parts)assert.equal(window.CairoAudio[w.lat].length,2);
  const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);
  assert.equal(cells.length,parts.length);
  for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}
 }
 const ps=[{"ar":"ممكن العربية تيجي تاخدني من المحطّة؟","lat":"mumkin il-ʕarabiyya tīgi tāḫudni min il-maḥaṭṭa?","ja":"駅まで迎えに来てもらえますか。","wg":["可能・依頼","定・車","来る・3女単","連れていく・3女単・私を","～から","定・駅"]},{"ar":"هستنّى قدّام الفندق.","lat":"hastanna ʔuddām il-funduʔ.","ja":"ホテルの前で待ちます。","wg":["未来・待つ・私","～の前","定・ホテル"]},{"ar":"هتنزّلنا عند المدخل اللي على الشمال؟","lat":"hatinazzilna ʕand il-madḫal illi ʕala š-šimāl?","ja":"左側の入口で私たちを降ろしてもらえますか。","wg":["未来・降ろす・2男単/3女単・私たちを","～のところ","定・入口","関係詞","～の側","定・左"]},{"ar":"هبعت لك رسالة لما أتأكد.","lat":"habʕat lak risāla lamma atʔakkid.","ja":"確認できたらメッセージを送ります。","wg":["未来・送る・私","あなた男単に","メッセージ","～したら","確かめる・私"]},{"ar":"عندك سؤال تاني؟","lat":"ʕandak suʔāl tāni?","ja":"ほかにご質問はありますか。","wg":["あなた男単にある","質問","もう一つの"]},{"ar":"لأ، كده كفاية. شكرًا.","lat":"laʔ, kida kifāya. šukran.","ja":"いいえ、これで十分です。ありがとうございます。","wg":["いいえ","こうして・これで","十分","ありがとう"]},{"ar":"ماشي، نكمّل.","lat":"māši, nikammil.","ja":"分かりました、続けましょう。","wg":["了解","続ける・私たち"]},{"ar":"تمام، نقفل دلوقتي.","lat":"tamām, niʔfil dilwaʔti.","ja":"分かりました、今ここで電話を切りましょう。","wg":["了解","切る・私たち","今"]}];
 for(const [j,c] of ps.entries()){
  const rows=wordParts(c);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  if(j<4){for(const r of [1,0.68])assert(l.tip.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'))}
  else{for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'))}
 }
 assert(l.tip.includes('#lesson/68/0'));assert(less[68].tip.includes('#lesson/288/0'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){
  const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));
  if(!j){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext');
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}


{
 const saved=JSON.stringify(state),i=289,l=less[i];
 assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),283);assert.equal(DATA.dialogues[283].turns.length,6);
 const html=copticHome();for(const link of ['lesson/289/0','talk/283','copticlisten/289'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){
  const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);
  for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);
  assert.equal(cells.length,rows.length);
  for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}
 }
 const ps=[{"ar":"ده رقم الحفظ؟","lat":"da raʔm il-ḥifẓ?","ja":"これは所蔵記号ですか。","wg":["これ・男単","番号","定・保管"]},{"ar":"لازم نراجع السجل.","lat":"lāzim nirāgiʕ is-sigill.","ja":"台帳を照合する必要があります。","wg":["必要","照合する・私たち","定・台帳"]},{"ar":"الخانة فاضية دلوقتي.","lat":"il-ḫāna fāḍya dilwaʔti.","ja":"今のところ欄は空白です。","wg":["定・欄","空の・女単","今"]},{"ar":"لسه مش متأكدين من الرقم.","lat":"lissa miš mitʔakkidīn min ir-raʔm.","ja":"私たちはまだ番号が確かではありません。","wg":["まだ","否定","確信している・複","～について","定・番号"]},{"ar":"تحبّ نسخة من الملاحظات؟","lat":"tiḥibb nusḫa min il-mulāḥẓāt?","ja":"メモの控えをご希望ですか。","wg":["望む・2男単","写し","～の","定・メモ・複"]},{"ar":"أيوه، عايز نسخة.","lat":"aywa, ʕāyiz nusḫa.","ja":"はい、控えが欲しいです。","wg":["はい","欲しい・男単","写し"]},{"ar":"أبعت لك الملاحظة من غير اسمك؟","lat":"abʕat lak il-mulāḥẓa min ġēr ismak?","ja":"お名前なしでメモをお送りしましょうか。","wg":["送る・私","あなた男単に","定・メモ","～から","～以外","名前・あなた男単の"]},{"ar":"حاضر، مش هبعت رسالة.","lat":"ḥāḍir, miš habʕat risāla.","ja":"承知しました。メッセージは送りません。","wg":["承知","否定","未来・送る・私","メッセージ"]}];
 for(const [j,c] of ps.entries()){
  const rows=wordParts(c);assert.equal(rows.length,c.wg.length);
  for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  const h=j<4?l.tip:less[10].tip;
  for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
  const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0];const cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
  for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 assert(l.tip.includes('#lesson/286/0'));assert(less[286].tip.includes('#lesson/289/0'));
 for(const j of [231,308,234,293])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('書面の要点を希望するか尋ねる'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){
  const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));
  if(!j){digAction('digAnswer',(q.correct+1)%3);assert(!digRun.passed)}
  digAction('digAnswer',q.correct);assert(digRun.passed);assert(digQuestion().includes(q.why));digAction('digNext');
 }
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}


{
 const saved=JSON.stringify(state),i=290,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),284);assert.equal(DATA.dialogues[284].turns.length,6);
 const html=digHome();for(const link of ['lesson/290/0','talk/284','diglisten/290'])assert(html.includes('href="#'+link+'"'));
 assert(l.tip.includes('180度回転'));assert(l.tip.includes('★')&&l.tip.includes('△'));assert(l.tip.includes('#lesson/242/0'));assert(l.tip.includes('#lesson/287/0'));assert(less[287].tip.includes('#lesson/290/0'));
 const ps=[{"ar":"العلامة تحت على الشمال.","lat":"il-ʕalāma taḥt ʕala š-šimāl.","ja":"印は左下です。","wg":["定・印","下","～の側に","定・左"]},{"ar":"أكتب مكان العلامة في الصورة الأصلية؟","lat":"aktib makān il-ʕalāma fi ṣ-ṣūra l-aṣliyya?","ja":"元画像での印の位置を書きますか。","wg":["書く・私","位置・～の","定・印","～の中に","定・画像","定・元の・女単"]},{"ar":"اكتب فوق على اليمين في الصورة الأصلية.","lat":"iktib fōʔ ʕala l-yimīn fi ṣ-ṣūra l-aṣliyya.","ja":"元画像では右上と書いてください。","wg":["書いて・2男単","上","～の側に","定・右","～の中に","定・画像","定・元の・女単"]},{"ar":"أكتب إنّ دي نسخة للشغل؟","lat":"aktib inn di nusḫa liš-šuġl?","ja":"これは作業用コピーだと書きますか。","wg":["書く・私","～ということ","これ・女単","写し","作業用"]},{"ar":"ممكن نقرا الملاحظة سوا؟","lat":"mumkin niʔra l-mulāḥẓa sawa?","ja":"このメモを一緒に読んでもいいですか。","wg":["可能・依頼","読む・私たち","定・メモ","一緒に"]},{"ar":"نراجع الملاحظة قبل ما أبعتها؟","lat":"nirāgiʕ il-mulāḥẓa ʔabl ma abʕatha?","ja":"メモを送る前に確認しませんか。","wg":["確認する・私たち","定・メモ","～の前","補文標識","送る・私＝それ女単を"]},{"ar":"لأ، الملاحظة بسّ.","lat":"laʔ, il-mulāḥẓa bass.","ja":"いいえ、メモだけで結構です。","wg":["いいえ","定・メモ","だけ"]},{"ar":"أبعتلك الملاحظات بالإيميل؟","lat":"abʕatlak il-mulāḥẓāt bil-īmēl?","ja":"メモをメールでお送りしましょうか。","wg":["送る・私＝あなた男単に","定・メモ・複","～で・定・メール"]}];
 for(const [j,c] of ps.entries()){
  const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
  const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
  for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [243,245,250,251,340,341])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('要点メモを希望された後'));
 assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=291,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),285);assert.equal(DATA.dialogues[285].turns.length,6);
 const html=travelHome();for(const link of ['lesson/291/0','talk/285','travellisten/291'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('旧予約')&&l.tip.includes('朝９時')&&l.tip.includes('朝10時')&&l.tip.includes('まだ連絡待ち'));assert(less[70].tip.includes('#lesson/291/0'));
 const ps=[{"ar":"الميعاد القديم الساعة تسعة.","lat":"il-mīʕād il-ʔadīm is-sāʕa tisʕa.","ja":"元の予約は９時です。","wg":["定・予約時刻","定・古い","定・時","九"]},{"ar":"الميعاد الجديد الساعة عشرة.","lat":"il-mīʕād il-gidīd is-sāʕa ʕašara.","ja":"新しい予約は10時です。","wg":["定・予約時刻","定・新しい","定・時","十"]},{"ar":"المكان زيّ ما هوّ؟","lat":"il-makān zayy ma huwwa?","ja":"場所はそのままですか。","wg":["定・場所","～と同じ","補文標識","それ・男単"]},{"ar":"نتأكد من الميعاد الجديد مع السواق؟","lat":"nitʔakkid min il-mīʕād il-gidīd maʕ is-sawwāʔ?","ja":"新しい時刻を運転手と確認しましょうか。","wg":["確認する・私たち","～について","定・約束日時","定・新しい","～と","定・運転手"]},{"ar":"أبعت الملاحظة إمتى؟","lat":"abʕat il-mulāḥẓa imta?","ja":"メモをいつ送ればいいですか。","wg":["送る・私","定・メモ","いつ"]},{"ar":"آخر ميعاد إمتى؟","lat":"āḫir mīʕād imta?","ja":"期限はいつですか。","wg":["最後の","日時","いつ"]},{"ar":"أبعتها قبل يوم الخميس؟","lat":"abʕatha ʔabl yōm il-ḫamīs?","ja":"木曜より前にそれ（メモ）を送ればいいですか。","wg":["送る・私＝それ女単を","～より前","日","定・木曜"]},{"ar":"مش هبعت دلوقتي.","lat":"miš habʕat dilwaʔti.","ja":"今は送りません。","wg":["否定","未来・送る・私","今"]}];
 for(const [j,c] of ps.entries()){
  const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
  const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
  for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [237,238,239,240,241,242])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('希望の時刻・期限'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=292,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),286);assert.equal(DATA.dialogues[286].turns.length,6);
 const html=copticHome();for(const link of ['lesson/292/0','talk/286','copticlisten/292'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('42（確認済み）')&&l.tip.includes('9（確認済み）')&&l.tip.includes('空欄・未確認')&&l.tip.includes('紹介・連絡方法を確認待ち'));assert(less[289].tip.includes('#lesson/292/0'));
 const ps=[{"ar":"رقم الفهرس اتنين وأربعين.","lat":"raʔm il-fihris itnēn w-arbiʕīn.","ja":"目録項目は42番です。","wg":["番号","定・目録","２","と・40"]},{"ar":"رقم الصورة تسعة.","lat":"raʔm iṣ-ṣūra tisʕa.","ja":"画像番号は９です。","wg":["番号","定・画像","９"]},{"ar":"رقم الحفظ لسه مش مؤكّد.","lat":"raʔm il-ḥifẓ lissa miš muʔakkad.","ja":"所蔵記号はまだ確認されていません。","wg":["番号","定・保管","まだ","否定","確認済み・男単"]},{"ar":"مين المسؤول عن السجل؟","lat":"mīn il-masʔūl ʕan is-sigill?","ja":"台帳の担当者はどなたですか。","wg":["誰","定・担当者","～について","定・台帳"]},{"ar":"ده العنوان الجديد؟","lat":"da l-ʕinwān il-gidīd?","ja":"これが新しい宛先ですか。","wg":["これ・男単","定・宛先","定・新しい・男単"]},{"ar":"يعني بكرة بدل النهارده؟","lat":"yaʕni bukra badal in-nahārda?","ja":"つまり今日ではなく明日ですね。","wg":["つまり","明日","～の代わりに","今日"]},{"ar":"مش هبعت الملاحظة دلوقتي.","lat":"miš habʕat il-mulāḥẓa dilwaʔti.","ja":"今はメモを送りません。","wg":["否定","未来・送る・私","定・メモ","今"]},{"ar":"نتأكد من العنوان تاني؟","lat":"nitʔakkid min il-ʕinwān tāni?","ja":"宛先をもう一度確認しましょうか。","wg":["確認する・私たち","～について","定・宛先","再び"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [232,240,241,242,337,341])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('宛先と期限の復唱'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=293,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),287);assert.equal(DATA.dialogues[287].turns.length,6);
 const html=digHome();for(const link of ['lesson/293/0','talk/287','diglisten/293'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('１〜２行、３〜４列')&&l.tip.includes('★：Ａ（２行３列）→Ｂ（２行１列）')&&l.tip.includes('△：Ａ（１行４列）→Ｂ（１行２列）'));assert(less[290].tip.includes('#lesson/293/0'));
 const ps=[{"ar":"تكبير من الصورة رقم اتناشر.","lat":"takbīr min iṣ-ṣūra raʔm itnāšar.","ja":"写真12番からの拡大です。","wg":["拡大","～から","定・写真","番号","12"]},{"ar":"العلامة فوق على اليمين في الصورة الأصلية.","lat":"il-ʕalāma fōʔ ʕala l-yimīn fi ṣ-ṣūra l-aṣliyya.","ja":"元画像では印は右上です。","wg":["定・印","上","～の側に","定・右","～の中に","定・画像","定・元の・女単"]},{"ar":"العلامة تحت على الشمال في الصورة التانية.","lat":"il-ʕalāma taḥt ʕala š-šimāl fi ṣ-ṣūra t-tānya.","ja":"２枚目では印は左下です。","wg":["定・印","下","～の側に","定・左","～の中に","定・画像","定・２番目の・女単"]},{"ar":"أكتب رقم الصورة الأصلية؟","lat":"aktib raʔm iṣ-ṣūra l-aṣliyya?","ja":"元画像の番号を書きますか。","wg":["書く・私","番号","定・画像","定・元の・女単"]},{"ar":"خلّينا نستنى.","lat":"ḫallīna nistanna.","ja":"待ちましょう。","wg":["～しよう・私たち","待つ・私たち"]},{"ar":"مش هبعت النسخة دلوقتي.","lat":"miš habʕat in-nusḫa dilwaʔti.","ja":"今は控えを送りません。","wg":["否定","未来・送る・私","定・控え","今"]},{"ar":"بلاش رسالة دلوقتي.","lat":"balāš risāla dilwaʔti.","ja":"今はメッセージをやめてください。","wg":["よして","メッセージ","今"]},{"ar":"حاضر، مش هبعت الملاحظة.","lat":"ḥāḍir, miš habʕat il-mulāḥẓa.","ja":"承知しました。メモは送りません。","wg":["承知した・男単","否定","未来・送る・私","定・メモ"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [240,242,422,459,341,364])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('再確認できない場合の保留と取り消し'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=294,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),288);assert.equal(DATA.dialogues[288].turns.length,6);
 const html=travelHome();for(const link of ['lesson/294/0','talk/288','travellisten/294'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('昨日確認済み')&&l.tip.includes('旧予約')&&l.tip.includes('木曜朝10時')&&l.tip.includes('ホテル前・通り側'));assert(less[291].tip.includes('#lesson/294/0'));
 const ps=[{"ar":"اتأكدتوا من الميعاد الجديد؟","lat":"itʔakkadtu min il-mīʕād il-gidīd?","ja":"皆さん、新しい予約日時を確認しましたか。","wg":["確認する・完了・２複","～について","定・予約時刻","定・新しい"]},{"ar":"الميعاد الجديد أكيد؟","lat":"il-mīʕād il-gidīd akīd?","ja":"新しい日時は確定していますか。","wg":["定・予約日時","定・新しい","確かな・男単"]},{"ar":"نفس المكان، صح؟","lat":"nafs il-makān, ṣaḥḥ?","ja":"同じ場所ですね。","wg":["同じ","定・場所","正しい"]},{"ar":"قدّام الفندق الساعة عشرة الصبح؟","lat":"ʔuddām il-funduʔ is-sāʕa ʕašara ṣ-ṣubḥ?","ja":"ホテルの前、午前10時ですね。","wg":["～の前","定・ホテル","定・時","十","定・朝"]},{"ar":"بلاش الملاحظة.","lat":"balāš il-mulāḥẓa.","ja":"メモは要りません。","wg":["不要・よして","定・メモ"]},{"ar":"مش هتصل تاني.","lat":"miš hattiṣil tāni.","ja":"こちらからもう電話はしません。","wg":["否定","未来・電話する・私","再び"]},{"ar":"مش هبعت رسالة تاني.","lat":"miš habʕat risāla tāni.","ja":"もうメッセージは送りません。","wg":["否定","未来・送る・私","メッセージ","再び"]},{"ar":"خلّينا نقف هنا. شكرًا.","lat":"ḫallīna nuʔaf hina. šukran.","ja":"ここまでにしましょう。ありがとう。","wg":["～しよう・私たち","止める・私たち","ここ","ありがとう"]}];
 for(const [j,c] of ps.entries()){
  const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
  const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
  for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [459,341,424,425,426,427])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('受け取りを取り消した相手に再連絡せず終える'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=295,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),289);assert.equal(DATA.dialogues[289].turns.length,6);
 const html=copticHome();for(const link of ['lesson/295/0','talk/289','copticlisten/295'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('42：前回の目録')&&l.tip.includes('9：前回の画像照合')&&l.tip.includes('保留：台帳の番号の意味'));assert(less[292].tip.includes('#lesson/295/0'));
 const ps=[{"ar":"مصدر الرقم إيه؟","lat":"maṣdar ir-raʔm ēh?","ja":"番号の出典は何ですか。","wg":["出典","定・番号","何"]},{"ar":"الرقم في السجل؟","lat":"ir-raʔm fi s-sigill?","ja":"番号は台帳にありますか。","wg":["定・番号","～に","定・台帳"]},{"ar":"رقم الحفظ لسه مش أكيد.","lat":"raʔm il-ḥifẓ lissa miš akīd.","ja":"所蔵記号はまだ確かではありません。","wg":["番号","定・保管","まだ","否定","確かな"]},{"ar":"أكتب المصدر؟","lat":"aktib il-maṣdar?","ja":"出典を書けばいいですか。","wg":["書く・私","定・出典"]},{"ar":"عندي سؤال عن البحث.","lat":"ʕandi suʔāl ʕan il-baḥs.","ja":"研究について質問があります。","wg":["私にある","質問","～について","定・研究"]},{"ar":"ممكن أشرح لحضرتك؟","lat":"mumkin ašraḥ li-ḥaḍritak?","ja":"ご説明してもよろしいですか。","wg":["可能","説明する・私","～へ・あなた敬称"]},{"ar":"من غير تسجيل.","lat":"min ġēr tasgīl.","ja":"録音なしで。","wg":["～から","～なし","録音"]},{"ar":"نقفل دلوقتي؟","lat":"niʔfil dilwaʔti?","ja":"今ここで電話を切りましょうか。","wg":["閉じる・私たち","今"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [430,431,432,433,434,437])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('相手から新しい質問があったとき'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=296,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),290);assert.equal(DATA.dialogues[290].turns.length,6);
 const html=digHome();for(const link of ['lesson/296/0','talk/290','diglisten/296'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('１〜２行・３〜４列')&&l.tip.includes('Ａ（２行３列）→Ｂ（２行１列）')&&l.tip.includes('Ａ（１行４列）→Ｂ（１行２列）')&&l.tip.includes('誤った範囲の例'));assert(less[293].tip.includes('#lesson/296/0'));
 const ps=[{"ar":"ممكن نقارن الصور؟","lat":"mumkin niʔārin iṣ-ṣuwar?","ja":"写真を比較してよいですか。","wg":["可能","比較する・私たち","定・写真・複数"]},{"ar":"تكبير من نفس الصورة؟","lat":"takbīr min nafs iṣ-ṣūra?","ja":"拡大は同じ画像からですか。","wg":["拡大","～から","同じ","定・画像"]},{"ar":"العلامة الأولى تحت على الشمال.","lat":"il-ʕalāma l-ūla taḥt ʕala š-šimāl.","ja":"最初の印は左下です。","wg":["定・印","定・最初の・女単","下","～の側に","定・左"]},{"ar":"العلامة التانية فوق على اليمين.","lat":"il-ʕalāma t-tānya fōʔ ʕala l-yimīn.","ja":"２番目の印は右上です。","wg":["定・印","定・２番目の・女単","上","～の側に","定・右"]},{"ar":"ممكن أكمل الشرح؟","lat":"mumkin akammil iš-šarḥ?","ja":"説明を続けてもよいですか。","wg":["可能","続ける・私","定・説明"]},{"ar":"عندك سؤال تاني؟","lat":"ʕandak suʔāl tāni?","ja":"もう一つ、ご質問はありますか。","wg":["あなたにある・男単","質問","別の"]},{"ar":"كفاية كده، شكرًا.","lat":"kifāya kida, šukran.","ja":"これで十分です、ありがとう。","wg":["十分","このように","ありがとう"]},{"ar":"حاضر، نقفل دلوقتي.","lat":"ḥāḍir, niʔfil dilwaʔti.","ja":"承知しました、今電話を終えます。","wg":["承知した・男単","閉じる・私たち","今"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [434,435,436,437,438,439])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('追加説明か終了か'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=297,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),291);assert.equal(DATA.dialogues[291].turns.length,6);
 const html=travelHome();for(const link of ['lesson/297/0','talk/291','travellisten/297'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('末尾725')&&l.tip.includes('車は752')&&l.tip.includes('乗らずに元の予約経路で再確認'));assert(less[294].tip.includes('#lesson/297/0'));
 const ps=[{"ar":"دي مش نفس العربية.","lat":"di miš nafs il-ʕarabiyya.","ja":"これは予約したのと同じ車ではありません。","wg":["これ・女単","否定","同じ","定・車"]},{"ar":"رقم اللوحة مش صحّ.","lat":"raʔm il-lōḥa miš ṣaḥḥ.","ja":"プレートの番号が合っていません。","wg":["番号","定・プレート","否定","正しい"]},{"ar":"مش هركب.","lat":"miš harkab.","ja":"この状況では乗車しません。","wg":["否定","未来・乗る・私"]},{"ar":"هستنى هنا.","lat":"hastanna hina.","ja":"確認の連絡までここで待ちます。","wg":["未来・待つ・私","ここ"]},{"ar":"ممكن مثال تاني؟","lat":"mumkin misāl tāni?","ja":"説明の別の例をもう一ついただけますか。","wg":["可能","例","もう一つの"]},{"ar":"ممكن تشرح لي تاني؟","lat":"mumkin tišraḥ li tāni?","ja":"もう一度私に説明していただけますか。","wg":["可能","説明する・あなた男単","私に","再び"]},{"ar":"ممكن تقول لي بالراحة؟","lat":"mumkin tiʔūl li bir-rāḥa?","ja":"説明をゆっくり話していただけますか。","wg":["可能","言う・あなた男単","私に","ゆっくり"]},{"ar":"مثال واحد بسّ؟","lat":"misāl wāḥid bass?","ja":"例は一つだけでよいですか。","wg":["例","一つの","だけ"]}];
 for(const [j,c] of ps.entries()){
  const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
  const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
  const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
  for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [443,444,445,446,447,448])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('説明の例を尋ね直す'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=298,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),292);assert.equal(DATA.dialogues[292].turns.length,6);
 const html=copticHome();for(const link of ['lesson/298/0','talk/292','copticlisten/298'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('目録で確認')&&l.tip.includes('画像で確認')&&l.tip.includes('台帳・Ｂとの対応未確認')&&l.tip.includes('未確認・保留'));assert(less[295].tip.includes('#lesson/298/0'));
 const ps=[{"ar":"اسم الخانة إيه؟","lat":"ism il-ḫāna ēh?","ja":"この欄の名称は何ですか。","wg":["名称","定・欄","何"]},{"ar":"الرقم ده معناه إيه؟","lat":"ir-raʔm da maʕnāh ēh?","ja":"この番号は何を表しますか。","wg":["定・番号","これ","意味＝それの","何"]},{"ar":"ده رقم الحفظ؟","lat":"da raʔm il-ḥifẓ?","ja":"これは現在の所蔵記号を指しますか。","wg":["これ","番号","定・保管"]},{"ar":"لسه مش أكيد.","lat":"lissa miš akīd.","ja":"対応はまだ確かではありません。","wg":["まだ","否定","確かな"]},{"ar":"المعنى مش واضح.","lat":"il-maʕna miš wāḍiḥ.","ja":"説明の意味がはっきりしません。","wg":["定・意味","否定","明瞭な"]},{"ar":"ممكن تشرح الجملة؟","lat":"mumkin tišraḥ il-gumla?","ja":"その文を説明してもらえますか。","wg":["可能","説明する・あなた男単","定・文"]},{"ar":"الشرح بسّ، من غير تسجيل.","lat":"iš-šarḥ bass, min ġēr tasgīl.","ja":"説明だけ、録音はしないで。","wg":["定・説明","だけ","～から","～なし","録音"]},{"ar":"ممكن سؤال عن الطريقة؟","lat":"mumkin suʔāl ʕan iṭ-ṭarīʔa?","ja":"方法について質問してもいいですか。","wg":["可能","質問","～について","定・方法"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [440,441,442,455,456,457])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('説明の不明点｜何について'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=299,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),293);assert.equal(DATA.dialogues[293].turns.length,6);
 const html=digHome();for(const link of ['lesson/299/0','talk/293','diglisten/299'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('p12_crop_v01')&&l.tip.includes('p12_crop_v02')&&l.tip.includes('３行×２列')&&l.tip.includes('２行×２列')&&l.tip.includes('印の位置に加え切り出し全体の範囲'));assert(less[296].tip.includes('#lesson/299/0'));
 const ps=[{"ar":"دي نسخة للشغل.","lat":"di nusḫa liš-šuġl.","ja":"これは作業用のコピーです。","wg":["これ・女単","コピー","～用・定・作業"]},{"ar":"النسخة دي بعد التعديل.","lat":"in-nusḫa di baʕd it-taʕdīl.","ja":"この版は変更後のものです。","wg":["定・版","この・女単","～の後","定・変更"]},{"ar":"اسم الملف فيه رقم النسخة؟","lat":"ism il-malaff fīh raʔm in-nusḫa?","ja":"ファイル名には版番号がありますか。","wg":["名前","定・ファイル","その中にある","番号","定・版"]},{"ar":"سيب الصورة الأصلية.","lat":"sīb iṣ-ṣūra l-aṣliyya.","ja":"元画像はそのままにしてください。","wg":["残して・男単","定・画像","定・元の・女単"]},{"ar":"ممكن تشرح الجزء ده؟","lat":"mumkin tišraḥ il-guzʔ da?","ja":"この部分を説明していただけますか。","wg":["可能","説明する・あなた男単","定・部分","この・男単"]},{"ar":"ده مثال بسّ.","lat":"da misāl bass.","ja":"これは例示にすぎません。","wg":["これ","例","だけ"]},{"ar":"المثال ده مش من التسجيل.","lat":"il-misāl da miš min it-tasgīl.","ja":"この例は録音からのものではありません。","wg":["定・例","この・男単","否定","～から","定・録音"]},{"ar":"سمعت المثال من حضرتك.","lat":"simiʕt il-misāl min ḥaḍritak.","ja":"その例はあなた（敬称）から聞きました。","wg":["聞いた・私","定・例","～から","あなた敬称・男単"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [444,445,455,458,459,460])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('聞き返し｜説明の例と実際の言語データ'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=300,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),294);assert.equal(DATA.dialogues[294].turns.length,6);
 const html=travelHome();for(const link of ['lesson/300/0','talk/294','travellisten/300'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('取消済み')&&l.tip.includes('未確定')&&l.tip.includes('追加料金・条件'));assert(less[297].tip.includes('#lesson/300/0'));
 const ps=[{"ar":"الحجز القديم اتلغى.","lat":"il-ḥagz il-ʔadīm itlaġa.","ja":"元の予約は取り消されました。","wg":["定・予約","定・旧い","取消になる・完了・男単"]},{"ar":"عايز حجز جديد.","lat":"ʕāyiz ḥagz gidīd.","ja":"新しい予約を希望します。","wg":["欲しい・男単","予約","新しい"]},{"ar":"رقم الحجز الجديد إيه؟","lat":"raʔm il-ḥagz il-gidīd ēh?","ja":"新しい予約番号は何ですか。","wg":["番号","定・予約","定・新しい","何"]},{"ar":"الحجز الجديد لسه مش أكيد.","lat":"il-ḥagz il-gidīd lissa miš akīd.","ja":"新予約はまだ確かではありません。","wg":["定・予約","定・新しい","まだ","否定","確実"]},{"ar":"مين قال المثال ده؟","lat":"mīn ʔāl il-misāl da?","ja":"この例は誰が言いましたか。","wg":["誰","言う・完了・男単","定・例","この・男単"]},{"ar":"سمعت المثال من مين؟","lat":"simiʕt il-misāl min mīn?","ja":"その例は誰から聞きましたか。","wg":["聞いた・あなた男単","定・例","〜から","誰"]},{"ar":"المثال ده منّي أنا.","lat":"il-misāl da minni ana.","ja":"この例は私自身が示したものです。","wg":["定・例","この・男単","私から","私"]},{"ar":"ممكن نكتب المصدر؟","lat":"mumkin niktib il-maṣdar?","ja":"出所を書き留めてもよいですか。","wg":["可能","書く・私たち","定・出所"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,24,458,459,460])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('例の出所と例中の話者を分ける'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=301,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),295);assert.equal(DATA.dialogues[295].turns.length,6);
 const html=copticHome();for(const link of ['lesson/301/0','talk/295','copticlisten/301'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('対応確認済み')&&l.tip.includes('対応未確認')&&l.tip.includes('現行所蔵記号'));assert(less[298].tip.includes('#lesson/301/0'));
 const ps=[{"ar":"اتأكدنا من الفهرس.","lat":"itʔakkadna min il-fihris.","ja":"目録で確認しました。","wg":["確認する・完了・私たち","～から","定・目録"]},{"ar":"الرقم القديم لسه مش أكيد.","lat":"ir-raʔm il-ʔadīm lissa miš akīd.","ja":"旧番号はまだ確かではありません。","wg":["定・番号","定・旧い","まだ","否定","確実"]},{"ar":"نكتب مصدر كلّ معلومة.","lat":"niktib maṣdar kull maʕlūma.","ja":"情報ごとに出典を書きましょう。","wg":["書く・私たち","出典","各","情報"]},{"ar":"لازم نتأكد بعدين.","lat":"lāzim nitʔakkid baʕdēn.","ja":"あとで確認する必要があります。","wg":["必要","確認する・私たち","あとで"]},{"ar":"سمعت الكلام ده من مين؟","lat":"simiʕt il-kalām da min mīn?","ja":"この発言は誰から聞きましたか。","wg":["聞く・完了・あなた男単","定・話","この・男単","～から","誰"]},{"ar":"أنا سمعت الكلام من حدّ تاني.","lat":"ana simiʕt il-kalām min ḥadd tāni.","ja":"私は別の人からその発言を聞きました。","wg":["私","聞く・完了・私","定・話","～から","人","別の"]},{"ar":"ممكن نكتب من غير اسم؟","lat":"mumkin niktib min ġēr ism?","ja":"名前を付けずに書いてもいいですか。","wg":["可能","書く・私たち","～から","なし","名前"]},{"ar":"ممكن نكتب المصدر بسّ؟","lat":"mumkin niktib il-maṣdar bass?","ja":"出所だけを書いてもいいですか。","wg":["可能","書く・私たち","定・出所","だけ"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [23,24,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('聞いた人と実際の発話者を区別する'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=302,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),296);assert.equal(DATA.dialogues[296].turns.length,6);
 const html=digHome();for(const link of ['lesson/302/0','talk/296','diglisten/302'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('元画像を保持')&&l.tip.includes('記載あり')&&l.tip.includes('再照合未完了'));assert(less[299].tip.includes('#lesson/302/0'));
 const ps=[{"ar":"ممكن نراجع النسخة دي؟","lat":"mumkin nirāgiʕ in-nusḫa di?","ja":"この作業版を照合できますか。","wg":["可能","確認する・私たち","定・コピー","この・女単"]},{"ar":"لازم نراجع الملاحظات كمان.","lat":"lāzim nirāgiʕ il-mulāḥẓāt kamān.","ja":"備考欄も見直す必要があります。","wg":["必要","確認する・私たち","定・備考","も"]},{"ar":"الحجم ده لسه مش أكيد.","lat":"il-ḥagm da lissa miš akīd.","ja":"この大きさはまだ確かではありません。","wg":["定・大きさ","この・男単","まだ","否定","確実"]},{"ar":"سيب الصورة الأصلية.","lat":"sīb iṣ-ṣūra l-aṣliyya.","ja":"元画像をそのままにしてください。","wg":["残して・命令男単","定・画像","定・元の・女単"]},{"ar":"مش عارف المصدر.","lat":"miš ʕārif il-maṣdar.","ja":"出所が分かりません。","wg":["否定","知っている・男単","定・出所"]},{"ar":"ممكن أسأل تاني؟","lat":"mumkin asʔal tāni?","ja":"もう一度尋ねてもよいですか。","wg":["可能","聞く・私","再び"]},{"ar":"ممكن نكتب إننا مش عارفين المصدر؟","lat":"mumkin niktib innina miš ʕārfīn il-maṣdar?","ja":"出所が不明だと記録してもよいですか。","wg":["可能","書く・私たち","～と・私たち","否定","知っている・複数","定・出所"]},{"ar":"ممكن نسأل صاحب الكلام؟","lat":"mumkin nisʔal ṣāḥib il-kalām?","ja":"元の発言者に尋ねてもよいですか。","wg":["可能","尋ねる・私たち","持ち主・連語","定・話"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('伝聞の出所が不明なとき｜確認と保留'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=303,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),297);assert.equal(DATA.dialogues[297].turns.length,6);
 const html=travelHome();for(const link of ['lesson/303/0','talk/297','travellisten/303'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('取消済み')&&l.tip.includes('番号625')&&l.tip.includes('二つ目の入口')&&l.tip.includes('別途確認'));assert(less[300].tip.includes('#lesson/303/0'));
 const ps=[{"ar":"الحجز القديم اتلغى.","lat":"il-ḥagz il-ʔadīm itlaġa.","ja":"元の予約は取り消されました。","wg":["定・予約","定・旧い","取消になる・完了"]},{"ar":"رقم الحجز الجديد إيه؟","lat":"raʔm il-ḥagz il-gidīd ēh?","ja":"新しい予約番号は何ですか。","wg":["番号・連語","定・予約","定・新しい","何"]},{"ar":"الميعاد نفسه؟","lat":"il-mīʕād nafsu?","ja":"時刻は同じですか。","wg":["定・約束時刻","その同じもの"]},{"ar":"لازم نتأكد من رقم اللوحة.","lat":"lāzim nitʔakkid min raʔm il-lōḥa.","ja":"車の登録番号を確認する必要があります。","wg":["必要","確認する・私たち","～を","番号・連語","定・プレート"]},{"ar":"المصدر معروف؟","lat":"il-maṣdar maʕrūf?","ja":"出所は分かっていますか。","wg":["定・出所","知られた・男単"]},{"ar":"اتأكدنا من المصدر.","lat":"itʔakkadna min il-maṣdar.","ja":"出所を確認しました。","wg":["確認する・完了・私たち","～を","定・出所"]},{"ar":"المصدر لسه مش معروف.","lat":"il-maṣdar lissa miš maʕrūf.","ja":"出所はまだ不明です。","wg":["定・出所","まだ","否定","知られた・男単"]},{"ar":"ممكن نكتب إننا مش عارفين المصدر؟","lat":"mumkin niktib innina miš ʕārfīn il-maṣdar?","ja":"出所が不明だと記録してもよいですか。","wg":["可能","書く・私たち","～と・私たち","否定","知っている・複数","定・出所"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('出所の確認済み／未確認｜記録を分ける'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=304,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),298);assert.equal(DATA.dialogues[298].turns.length,6);
 const html=copticHome();for(const link of ['lesson/304/0','talk/298','copticlisten/304'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('位置確認済み')&&l.tip.includes('対応未確認')&&l.tip.includes('現行所蔵記号')&&l.tip.includes('空欄'));assert(less[301].tip.includes('#lesson/304/0'));
 const ps=[{"ar":"الرقم القديم مكتوب في نفس السطر؟","lat":"ir-raʔm il-ʔadīm maktūb fi nafs is-saṭr?","ja":"旧番号は同じ行に書いてありますか。","wg":["定・番号","定・旧い","書かれた・男単","～に","同じ・連語","定・行"]},{"ar":"الاسم مش واضح.","lat":"il-ism miš wāḍiḥ.","ja":"名前ははっきりしません。","wg":["定・名前","否定","明瞭・男単"]},{"ar":"ممكن نراجع الفهرس كمان؟","lat":"mumkin nirāgiʕ il-fihris kamān?","ja":"目録も見直せますか。","wg":["可能","見直す・私たち","定・目録","も"]},{"ar":"نسيب الخانة فاضية؟","lat":"nisīb il-ḫāna fāḍya?","ja":"欄は空欄のままにしましょうか。","wg":["残す・私たち","定・欄","空の・女単"]},{"ar":"اتأكدنا إزاي؟","lat":"itʔakkadna izzāy?","ja":"どうやって確認したのですか（私たちは）。","wg":["確認する・完了・私たち","どうやって"]},{"ar":"اتأكدنا من المصدر.","lat":"itʔakkadna min il-maṣdar.","ja":"出所を確認しました。","wg":["確認する・完了・私たち","～を","定・出所"]},{"ar":"ممكن نكتب المصدر بس؟","lat":"mumkin niktib il-maṣdar bass?","ja":"出所だけを記録してもよいですか。","wg":["可能","書く・私たち","定・出所","だけ"]},{"ar":"مش هكتب الاسم.","lat":"miš haktib il-ism.","ja":"個人名は記録しません。","wg":["否定","未来・書く・私","定・名前"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('出所を確認した根拠と記録範囲の許可'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=305,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),299);assert.equal(DATA.dialogues[299].turns.length,6);
 const html=digHome();for(const link of ['lesson/305/0','talk/299','diglisten/305'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('確認済み')&&l.tip.includes('位置不一致・原因未確認')&&l.tip.includes('再処理が必要')&&l.tip.includes('保持・上書きしない'));assert(less[302].tip.includes('#lesson/305/0'));
 const ps=[{"ar":"اتأكدنا من الرقمين.","lat":"itʔakkadna min ir-raʔmēn.","ja":"二つの番号を確認しました。","wg":["確認する・完了・私たち","～を","定・番号・双数"]},{"ar":"الفرق في مكان العلامة.","lat":"il-farʔ fi makān il-ʕalāma.","ja":"違いは印の位置にあります。","wg":["定・差","～に","位置・連語","定・印"]},{"ar":"لازم نعمل النسخة تاني.","lat":"lāzim niʕmil in-nusḫa tāni.","ja":"版を作り直す必要があります。","wg":["必要","作る・私たち","定・版","再び"]},{"ar":"سيبها زي ما هي.","lat":"sībha zayy ma hiyya.","ja":"それ（元画像）をそのままにしてください。","wg":["残す・命令男単＝それ女単を","～のように","従属接続","それ・女単"]},{"ar":"ممكن أعيد الكلام عشان أتأكد؟","lat":"mumkin aʕīd il-kalām ʕašān atʔakkid?","ja":"確認のためお話を復唱してよいですか。","wg":["可能","繰り返す・私","定・発言","～するため","確認する・私"]},{"ar":"يعني سمعت الكلام من حدّ تاني؟","lat":"yaʕni simiʕt il-kalām min ḥadd tāni?","ja":"つまり、その発言は別の人から聞いたのですね。","wg":["つまり","聞く・完了・あなた男単","定・発言","～から","人","別の"]},{"ar":"يعني نكتب المصدر بسّ من غير الاسم؟","lat":"yaʕni niktib il-maṣdar bass min ġēr il-ism?","ja":"つまり、名前を入れず出所だけを記録するのですね。","wg":["つまり","書く・私たち","定・出所","だけ","～から","～なしで","定・名前"]},{"ar":"فهمت كده صحّ؟","lat":"fihimt kida ṣaḥḥ?","ja":"この理解で合っていますか。","wg":["理解する・完了・私","こう","正しい"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('出所と記録範囲を復唱して確認する'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=306,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),300);assert.equal(DATA.dialogues[300].turns.length,6);
 const html=travelHome();for(const link of ['lesson/306/0','talk/300','travellisten/306'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('625（架空）・一致')&&l.tip.includes('不一致')&&l.tip.includes('未確認')&&l.tip.includes('未確定'));assert(less[303].tip.includes('#lesson/306/0'));
 const ps=[{"ar":"رقم اللوحة مش مظبوط.","lat":"raʔm il-lōḥa miš maẓbūṭ.","ja":"実車の登録番号が一致していません。","wg":["番号・連語","定・プレート","否定","合っている・男単"]},{"ar":"السواق لسه مش معروف.","lat":"is-sawwāʔ lissa miš maʕrūf.","ja":"新予約の運転手はまだ不明です。","wg":["定・運転手","まだ","否定","知られている・男単"]},{"ar":"السعر نفسه؟","lat":"is-siʕr nafsu?","ja":"新予約でも同じ料金でしょうか。","wg":["定・料金","同じもの"]},{"ar":"لازم نتأكد من المكتب.","lat":"lāzim nitʔakkid min il-maktab.","ja":"予約窓口での確認が必要です。","wg":["必要","確認する・私たち","～に","定・窓口"]},{"ar":"شكرا، فهمت.","lat":"šukran, fihimt.","ja":"訂正ありがとうございます、理解しました。","wg":["ありがとう","理解する・完了・私"]},{"ar":"فهمت كده صحّ؟","lat":"fihimt kida ṣaḥḥ?","ja":"訂正後の理解はこれで正しいですか。","wg":["理解する・完了・私","こう","正しい"]},{"ar":"ممكن نكتب المعلومة دي بسّ؟","lat":"mumkin niktib il-maʕlūma di bass?","ja":"訂正されたこの情報だけを記録してもいいですか。","wg":["可能","書く・私たち","定・情報","この・女単","だけ"]},{"ar":"ممكن نكتب المعلومة من غير الاسم؟","lat":"mumkin niktib il-maʕlūma min ġēr il-ism?","ja":"訂正情報は氏名なしで記録してもよいですか。","wg":["可能","書く・私たち","定・情報","～から","～なしで","定・名前"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('復唱を訂正されたとき｜訂正後の記録を確認する'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=307,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),301);assert.equal(DATA.dialogues[301].turns.length,6);
 const html=copticHome();for(const link of ['lesson/307/0','talk/301','copticlisten/307'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('位置確認済み')&&l.tip.includes('名前不明瞭・対応未確認')&&l.tip.includes('現行所蔵記号')&&l.tip.includes('確定欄は空欄'));assert(less[304].tip.includes('#lesson/307/0'));
 const ps=[{"ar":"ممكن نسأل المسؤول عن الرقم؟","lat":"mumkin nisʔal il-masʔūl ʕan ir-raʔm?","ja":"この番号を責任者に尋ねてよいでしょうか。","wg":["可能","尋ねる・私たち","定・担当者","～について","定・番号"]},{"ar":"الرقم في السطر اللي تحت.","lat":"ir-raʔm fi s-saṭr illi taḥt.","ja":"番号はその下の行にあります（台帳17の記載位置）。","wg":["定・番号","～に","定・行","関係詞","下"]},{"ar":"اكتب المصدر كمان.","lat":"iktib il-maṣdar kamān.","ja":"位置情報には出典も記載してください。","wg":["書く・命令男単","定・出典","も"]},{"ar":"الرقم ده لنفس المخطوط؟","lat":"ir-raʔm da li-nafs il-maḫṭūṭ?","ja":"台帳のこの番号は同じ写本を指しますか。","wg":["定・番号","この・男単","～の・同じ","定・写本"]},{"ar":"نكتب المثال بسّ؟","lat":"niktib il-misāl bass?","ja":"例だけを書きますか（訂正済みの例）。","wg":["書く・私たち","定・例","だけ"]},{"ar":"يعني من غير الاسم؟","lat":"yaʕni min ġēr il-ism?","ja":"つまり、名前を入れないということですか。","wg":["つまり","～から","～なしで","定・名前"]},{"ar":"المعلومة دي بسّ؟","lat":"il-maʕlūma di bass?","ja":"この情報だけですか（訂正後の記録範囲）。","wg":["定・情報","この・女単","だけ"]},{"ar":"خلاص، مش هكتب حاجة.","lat":"ḫalāṣ, miš haktib ḥāga.","ja":"記録は行わないことにします（承諾なしの場合）。","wg":["もう・了解","否定","書く・未来・私","何か"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('訂正後に提示する記録範囲｜書く部分・書かない部分'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=308,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),302);assert.equal(DATA.dialogues[302].turns.length,6);
 const html=digHome();for(const link of ['lesson/308/0','talk/302','diglisten/308'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('03・備考に記載')&&l.tip.includes('右上・対応位置確認')&&l.tip.includes('再照合未完了')&&l.tip.includes('送付許可未取得'));assert(less[305].tip.includes('#lesson/308/0'));
 const ps=[{"ar":"رقم النسخة الجديدة إيه؟","lat":"raʔm in-nusḫa l-gidīda ēh?","ja":"再作成した新しい版の番号は何ですか。","wg":["番号・連語","定・版","定・新しい・女単","何"]},{"ar":"العلامة فوق على اليمين.","lat":"il-ʕalāma fōʔ ʕala l-yimīn.","ja":"印は右上にあります（Ｂ03の三角）。","wg":["定・印","上","～に","定・右"]},{"ar":"الملاحظات فيها رقم النسخة؟","lat":"il-mulāḥẓāt fīha raʔm in-nusḫa?","ja":"備考欄に再作成版の番号が記載されていますか。","wg":["定・備考・複数","中にある＝それ女単に","番号・連語","定・版"]},{"ar":"لازم ناخد إذن.","lat":"lāzim nāḫud ʔizn.","ja":"送付するには許可が必要です。","wg":["必要","取る・私たち","許可"]},{"ar":"هنكتب المثال بسّ.","lat":"haniktib il-misāl bass.","ja":"（許可済みの）例だけを書きます。","wg":["書く・未来・私たち","定・例","だけ"]},{"ar":"مش هكتب الاسم.","lat":"miš haktib il-ism.","ja":"名前は書きません（許可されなかった部分）。","wg":["否定","書く・未来・私","定・名前"]},{"ar":"ممكن تشوف اللي كتبته؟","lat":"mumkin tišūf illi katabtu?","ja":"私が書いたものを見てもらえますか。","wg":["可能","見る・あなた男単","関係詞","書く・完了・私＝それを"]},{"ar":"شكرا، خلاص.","lat":"šukran, ḫalāṣ.","ja":"ありがとうございます、これで終わりです。","wg":["ありがとう","もう・終了"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('承諾済み範囲だけを再提示する｜拒否部分を再質問しない'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=309,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),303);assert.equal(DATA.dialogues[303].turns.length,6);
 const html=travelHome();for(const link of ['lesson/309/0','talk/303','travellisten/309'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('車両も一致')&&l.tip.includes('一致確認済み')&&l.tip.includes('未確定・追加費用未確認')&&l.tip.includes('未確定・照合を続ける'));assert(less[306].tip.includes('#lesson/309/0'));
 const ps=[{"ar":"رقم اللوحة مظبوط دلوقتي؟","lat":"raʔm il-lōḥa maẓbūṭ dilwaʔti?","ja":"今は車両登録番号が合っていますか。","wg":["番号・連語","定・プレート","合っている・男単","今"]},{"ar":"المبلغ ده شامل كل حاجة؟","lat":"il-mablaġ da šāmil kull ḥāga?","ja":"この金額はすべて込みですか。","wg":["定・金額","この・男単","含んでいる・男単","すべての","もの"]},{"ar":"فيه مصاريف زيادة؟","lat":"fīh maṣārīf ziyāda?","ja":"追加費用はありますか。","wg":["ある","費用・複数","追加"]},{"ar":"مش هنركب دلوقتي.","lat":"miš hanirkab dilwaʔti.","ja":"今は乗りません（まだ確認中）。","wg":["否定","未来・乗る・私たち","今"]},{"ar":"ممكن أعيد الكلام؟","lat":"mumkin aʕīd il-kalām?","ja":"お話を繰り返してよいですか。","wg":["可能","繰り返す・私","定・発言"]},{"ar":"لأ، بلاش.","lat":"laʔ, balāš.","ja":"いいえ、しなくていいです（拒否）。","wg":["いいえ","やめて"]},{"ar":"خلاص، شكرا.","lat":"ḫalāṣ, šukran.","ja":"わかりました、ありがとうございます。","wg":["もう・了解","ありがとう"]},{"ar":"خلّينا نقف هنا.","lat":"ḫallīna nuʔaf hina.","ja":"ここで終わりにしましょう。","wg":["させる＝私たちを・命令","止まる・私たち","ここ"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [22,23,458,459,460,461])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('読み返しを希望しないとき｜繰り返さず終了する'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=310,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),304);assert.equal(DATA.dialogues[304].turns.length,6);
 const html=copticHome();for(const link of ['lesson/310/0','talk/304','copticlisten/310'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes('二文字だけ')&&l.tip.includes('Ｂとの対応は保留')&&l.tip.includes('空欄を維持'));assert(less[307].tip.includes('#lesson/310/0'));assert.equal(less[307].cards[9].lat,'lissa miš akīd.');
 const ps=[{"ar":"اتأكدتوا من إيه؟","lat":"itʔakkadtu min ēh?","ja":"何を確認できましたか。","wg":["確認した・あなた方","～を","何"]},{"ar":"عرفت إزاي؟","lat":"ʕirift izzāy?","ja":"どうやって分かったんですか。","wg":["分かった・あなた男単","どうやって"]},{"ar":"لأ، أنا شايف حرفين بسّ.","lat":"laʔ, ana šāyif ḥarfēn bass.","ja":"いいえ、私に見えるのは二文字だけです。","wg":["いいえ","私","見えている・男単","文字・双数","だけ"]},{"ar":"اكتب مكان الرقم والمصدر.","lat":"iktib makān ir-raʔm wil-maṣdar.","ja":"番号の位置と出典を書いてください。","wg":["書け・男単","位置・連語","定・番号","そして＝定・出典"]},{"ar":"ممكن تمسح الجزء ده؟","lat":"mumkin timsaḥ il-guzʔ da?","ja":"協力者役で「この部分を消してもらえますか」","wg":["可能","消す・あなた男単","定・部分","この・男単"]},{"ar":"حاضر، همسحه دلوقتي.","lat":"ḥāḍir, hamsaḥu dilwaʔti.","ja":"調査者役で「承知しました。今それを消します」","wg":["承知しました","未来・消す・私＝それ男単を","今"]},{"ar":"والنسخة الاحتياطية، أمسحها كمان؟","lat":"win-nusḫa l-iḥtiyāṭiyya, amsaḥha kamān?","ja":"調査者役で「バックアップも消しましょうか」","wg":["そして＝定・コピー","定・予備の・女単","消す・私＝それ女単を","も"]},{"ar":"مسحت الجزء ده.","lat":"masaḥt il-guzʔ da.","ja":"削除後に「この部分を消しました」","wg":["消した・私","定・部分","この・男単"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [91,92,93,109])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('記録の保存許可が撤回されたら'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=311,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),305);assert.equal(DATA.dialogues[305].turns.length,6);
 const html=digHome();for(const link of ['lesson/311/0','talk/305','diglisten/311'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("星は左下")&&l.tip.includes("２行×２列")&&l.tip.includes("送付は保留"));assert(less[308].tip.includes("#lesson/311/0"));
 const ps=[{"ar":"راجعت إيه؟","lat":"ragiʕt ēh?","ja":"何を照合しましたか。","wg":["照合した・あなた男単","何"]},{"ar":"راجعت الحجم ومكان النجمة.","lat":"ragiʕt il-ḥagm wi-makān in-nigma.","ja":"大きさと星の位置を照合しました。","wg":["照合した・私","定・大きさ","そして＝位置・連語","定・星"]},{"ar":"أكتب مكان النجمة في الملاحظات؟","lat":"aktib makān in-nigma fi l-mulāḥẓāt?","ja":"備考に星の位置を書きましょうか。","wg":["書く・私","位置・連語","定・星","～に","定・備考"]},{"ar":"ممكن نبعت الصورة بعد المراجعة؟","lat":"mumkin nibʕat iṣ-ṣūra baʕd il-murāgʕa?","ja":"照合後なら画像を送ってもよいですか。","wg":["可能・許可","送る・私たち","定・画像","～の後・連語","定・照合"]},{"ar":"مسحت الجزء ده بسّ.","lat":"masaḥt il-guzʔ da bass.","ja":"この部分だけ消しました。","wg":["消した・私","定・部分","この・男単","だけ"]},{"ar":"والنسخة الاحتياطية؟","lat":"win-nusḫa l-iḥtiyāṭiyya?","ja":"相手役で「では、予備のコピーは？」","wg":["そして＝定・コピー","定・予備の・女単"]},{"ar":"لسه. تحبّ أقولّك لمّا أمسحها؟","lat":"lissa. tiḥibb aʔullak lamma amsaḥha?","ja":"まだです。消したらお知らせしましょうか。","wg":["まだ","望む・あなた男単","伝える・私＝あなた男単に","～したら","消す・私＝それ女単を"]},{"ar":"أقولّك إمتى؟","lat":"aʔullak imta?","ja":"通知を希望されたら「いつお知らせしましょうか」","wg":["伝える・私＝あなた男単に","いつ"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [93,111,113,163])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('削除の報告｜予備コピーがまだ残っていたら'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=312,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),306);assert.equal(DATA.dialogues[306].turns.length,6);
 const html=travelHome();for(const link of ['lesson/312/0','talk/306','travellisten/312'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("200ポンド")&&l.tip.includes("午前10時")&&l.tip.includes("10分だけ")&&l.tip.includes("第二入口"));assert(less[309].tip.includes("#lesson/312/0"));
 const ps=[{"ar":"المبلغ كله كام؟","lat":"il-mablaġ kullu kām?","ja":"全部でいくらですか。","wg":["定・金額","全部＝それ男単の","いくら"]},{"ar":"عشر دقايق بسّ.","lat":"ʕašar daʔāyiʔ bass.","ja":"10分だけです。","wg":["十・名詞修飾用","分・複数","だけ"]},{"ar":"الساعة عشرة الصبح.","lat":"is-sāʕa ʕašara iṣ-ṣubḥ.","ja":"午前10時です。","wg":["定・時刻","十・単独用","定・朝"]},{"ar":"عشرة الصبح عند المدخل التاني، مظبوط؟","lat":"ʕašara iṣ-ṣubḥ ʕand il-madḫal it-tāni, maẓbūṭ?","ja":"朝10時、第二入口ですね。","wg":["十・単独用","定・朝","～のところで","定・入口","定・第二","正しい"]},{"ar":"أبعت رسالة ولّا أتّصل بيك؟","lat":"abʕat risāla walla attiṣil bīk?","ja":"メッセージにしましょうか、電話にしましょうか。","wg":["送る・私","メッセージ","それとも","電話する・私","あなた男単に"]},{"ar":"ابعت رسالة بسّ.","lat":"ibʕat risāla bass.","ja":"協力者役で「メッセージだけ送ってください」","wg":["送れ・男単","メッセージ","だけ"]},{"ar":"من غير اسمك؟","lat":"min ġēr ismak?","ja":"お名前を入れずに、ですね。","wg":["～から","～以外・連語","名前＝あなた男単の"]},{"ar":"أيوه، ومن غير أيّ تفاصيل.","lat":"aywa, wi-min ġēr ayy tafāṣīl.","ja":"協力者役で「はい、詳しいことも一切入れずに」","wg":["はい","そして＝～から","～以外・連語","どんな～も","詳細・複数"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [112,114,115,116])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('削除通知｜メッセージに何を入れますか'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=313,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),307);assert.equal(DATA.dialogues[307].turns.length,6);
 const html=copticHome();for(const link of ['lesson/313/0','talk/307','copticlisten/313'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("一語目は一致")&&l.tip.includes("判読不能")&&l.tip.includes("同定は保留"));assert(less[310].tip.includes("#lesson/313/0"));
 const ps=[{"ar":"أوّل كلمة في النصّ إيه؟","lat":"awwil kilma fi n-naṣṣ ēh?","ja":"本文の最初の語は何ですか。","wg":["最初の","語","～の中","定・本文","何"]},{"ar":"وآخر كلمة؟","lat":"wi-āḫir kilma?","ja":"では、最後の語はどうですか。","wg":["そして＝最後の","語"]},{"ar":"لأ، آخر كلمة بسّ.","lat":"laʔ, āḫir kilma bass.","ja":"いいえ、最後の一語だけです。","wg":["いいえ","最後の","語","だけ"]},{"ar":"كده ممكن نقول ده نفس المخطوط؟","lat":"kida mumkin niʔūl da nafs il-maḫṭūṭ?","ja":"これで同じ写本と言えますか。","wg":["これで","可能","言う・私たち","これ・男単","同じ","定・写本"]},{"ar":"تحبّ أعدّل إيه؟","lat":"tiḥibb aʕaddil ēh?","ja":"修正の希望があれば「どこを直しましょうか」","wg":["望む・あなた男単","直す・私","何を"]},{"ar":"ممكن أقرالك الرسالة بعد التعديل؟","lat":"mumkin aʔrālak ir-risāla baʕd it-taʕdīl?","ja":"直したメッセージを読み上げてもよいですか。","wg":["許可","読む・私＝あなた男単に","定・メッセージ","～の後・連語","定・訂正"]},{"ar":"أبعت الرسالة؟","lat":"abʕat ir-risāla?","ja":"文面の確認後に「送ってもいいですか」","wg":["送る・私","定・メッセージ"]},{"ar":"حاضر، مش هبعت الرسالة.","lat":"ḥāḍir, miš habʕat ir-risāla.","ja":"送信を断られたら「承知しました。送りません」","wg":["承知","否定","未来＝送る・私","定・メッセージ"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [226,153,459,117])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('通知文を直す？　送るのをやめる？'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=314,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),308);assert.equal(DATA.dialogues[308].turns.length,6);
 const html=digHome();for(const link of ['lesson/314/0','talk/308','diglisten/314'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("１〜２行・３〜４列")&&l.tip.includes("右上に三角")&&l.tip.includes("送付は許可待ち"));assert.equal(l.tip.split("box-shadow:inset").length,5);assert(less[311].tip.includes("#lesson/314/0"));
 const ps=[{"ar":"نبدأ منين في الصورة الأصلية؟","lat":"nibdaʔ minēn fi ṣ-ṣūra l-aṣliyya?","ja":"元画像のどこから始めますか。","wg":["始める・私たち","どこから","～で","定・画像","定・元の・女単"]},{"ar":"أيوه، ده العمود التالت.","lat":"aywa, da l-ʕamūd it-tālit.","ja":"はい、ここが第３列です。","wg":["はい","これ・男単","定・列","定・第３・男単"]},{"ar":"كده الصفّ التالت جوّه؟","lat":"kida ṣ-ṣaff it-tālit guwwa?","ja":"これだと第３行も中に入りますか。","wg":["こうすると","定・行","定・第３・男単","中に"]},{"ar":"لأ، آخر صفّ هنا هوّ التاني.","lat":"laʔ, āḫir ṣaff hina huwwa t-tāni.","ja":"いいえ、ここでは第２行が最後です。","wg":["いいえ","最後の","行","ここで","それ・男単","定・第２・男単"]},{"ar":"الرسالة دي، أخلّيها ولّا أمسحها؟","lat":"ir-risāla di, aḫallīha walla amsaḥha?","ja":"このメッセージは残しましょうか、消しましょうか。","wg":["定・メッセージ","この・女単","残す・私＝それ女単を","それとも","消す・私＝それ女単を"]},{"ar":"ممكن تمسح الرسالة دلوقتي؟","lat":"mumkin timsaḥ ir-risāla dilwaʔti?","ja":"協力者役で「今メッセージを消してもらえますか」","wg":["可能・依頼","消す・あなた男単","定・メッセージ","今"]},{"ar":"مسحت الرسالة.","lat":"masaḥt ir-risāla.","ja":"削除後に「メッセージを消しました」","wg":["消した・私","定・メッセージ"]},{"ar":"التسجيل ده، أخلّيه ولّا أمسحه؟","lat":"it-tasgīl da, aḫallīh walla amsaḥu?","ja":"別の場面で「この録音は残しましょうか、消しましょうか」","wg":["定・録音","この・男単","残す・私＝それ男単を","それとも","消す・私＝それ男単を"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [117,228,157,345])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('送らないと決めた下書きはどうする？'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=315,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),309);assert.equal(DATA.dialogues[309].turns.length,6);
 const html=travelHome();for(const link of ['lesson/315/0','talk/309','travellisten/315'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("220ポンド")&&l.tip.includes("午前10時半")&&l.tip.includes("10分だけ")&&l.tip.includes("第二入口"));assert(less[312].tip.includes("#lesson/315/0"));
 const ps=[{"ar":"طبّ ينفع نغيّر الميعاد؟","lat":"ṭabb yinfaʕ niġayyar il-miʕād?","ja":"では、時刻を変更できますか。","wg":["では","可能だ","変える・私たち","定・約束の時刻"]},{"ar":"ممكن أخلّيه عشرة ونصّ؟","lat":"mumkin aḫallīh ʕašara wi-nuṣṣ?","ja":"10時半にしてもいいですか。","wg":["可能・依頼","～にする・私＝それ男単を","十・単独用","と＝半分"]},{"ar":"هدفع كام زيادة؟","lat":"hadfaʕ kām ziyāda?","ja":"追加でいくら払いますか。","wg":["払う予定・私","いくら","追加で"]},{"ar":"يعني كده كلّه كام؟","lat":"yaʕni kida kullu kām?","ja":"では、これで全部でいくらですか。","wg":["つまり","こうすると","全部＝それ男単の","いくら"]},{"ar":"أمسح رقمك من الموبايل ولّا من الكشكول؟","lat":"amsaḥ raʔmak min il-mobāyl walla min il-kaškūl?","ja":"番号を消すのは携帯からですか、ノートからですか。","wg":["消す・私","番号＝あなた男単の","～から","定・携帯電話","それとも","～から","定・ノート"]},{"ar":"من الاتنين، لو سمحت.","lat":"min il-itnēn, law samaḥt.","ja":"協力者役で「両方からお願いします」","wg":["～から","定・二つとも","もし","許した・あなた男単"]},{"ar":"مسحت رقمك من الموبايل.","lat":"masaḥt raʔmak min il-mobāyl.","ja":"端末を確認して「携帯から番号を消しました」","wg":["消した・私","番号＝あなた男単の","～から","定・携帯電話"]},{"ar":"همسح رقمك من الكشكول دلوقتي.","lat":"hamsaḥ raʔmak min il-kaškūl dilwaʔti.","ja":"紙はこれから。「今、ノートから番号を消します」","wg":["消す予定・私","番号＝あなた男単の","～から","定・ノート","今"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [180,181,183,185])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('連絡先｜携帯と紙のどちらから消しましたか'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=316,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),310);assert.equal(DATA.dialogues[310].turns.length,6);
 const html=copticHome();for(const link of ['lesson/316/0','talk/310','copticlisten/316'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("冒頭と末尾の一語ずつが一致")&&l.tip.includes("中間は未照合")&&l.tip.includes("同定は保留"));assert(less[313].tip.includes("#lesson/316/0"));
 const ps=[{"ar":"ممكن أشوف صورة تانية لنفس الجزء؟","lat":"mumkin ašūf ṣūra tānya li-nafs il-guzʔ?","ja":"同じ箇所の別の画像を見せていただけますか。","wg":["可能・許可","見る・私","画像","別の・女単","～の＝同じ","定・部分"]},{"ar":"آخر كلمة باينة دلوقتي؟","lat":"āḫir kilma bāyna dilwaʔti?","ja":"最後の語は今度は見えますか。","wg":["最後の・連語","語","見える・女単","今"]},{"ar":"هيّ نفس الكلمة اللي في السجلّ؟","lat":"hiyya nafs il-kilma illi fi s-sigill?","ja":"台帳にあるのと同じ語ですか。","wg":["それ・女単","同じ","定・語","関係詞","～に","定・台帳"]},{"ar":"ده كفاية عشان نقول ده نفس المخطوط؟","lat":"da kifāya ʕašān niʔūl da nafs il-maḫṭūṭ?","ja":"これで同じ写本だと言うには十分ですか。","wg":["これ","十分","～するために","言う・私たち","これ","同じ","定・写本"]},{"ar":"فيه نسخة تانية من الورقة دي؟","lat":"fīh nusḫa tānya min il-waraʔa di?","ja":"この紙の控えがもう一部ありますか。","wg":["ある","写し","別の・女単","～の","定・紙","この・女単"]},{"ar":"لسّه مش متأكّد.","lat":"lissa miš mitʔakkid.","ja":"未確認なら「まだ確信がありません」（男性の返答）","wg":["まだ","否定","確信している・男単"]},{"ar":"أيوه، فيه نسخة تانية.","lat":"aywa, fīh nusḫa tānya.","ja":"見つかったら「はい、もう一部あります」","wg":["はい","ある","写し","別の・女単"]},{"ar":"لأ، مفيش نسخة تانية.","lat":"laʔ, mafīš nusḫa tānya.","ja":"ないと確認したら「いいえ、ほかに控えはありません」","wg":["いいえ","ない","写し","別の・女単"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [84,186,187,188])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('紙の控え｜未確認・あり・なし'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=317,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),311);assert.equal(DATA.dialogues[311].turns.length,6);
 const html=digHome();for(const link of ['lesson/317/0','talk/311','diglisten/317'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("Ｂ03のみ、確認用に送付可")&&l.tip.includes("送付不可")&&l.tip.includes("新たな許可が必要"));assert(less[314].tip.includes("#lesson/317/0"));
 const ps=[{"ar":"ممكن أبعت النسخة دي؟","lat":"mumkin abʕat in-nusḫa di?","ja":"このコピーを送ってもいいですか。","wg":["可能・許可","送る・私","定・コピー","この・女単"]},{"ar":"لمسؤول الترميم.","lat":"li-masʔūl it-tarmīm.","ja":"修復担当者にです。","wg":["～に＝担当者・連語","定・修復"]},{"ar":"عشان يراجعها.","lat":"ʕašān yirāgiʕha.","ja":"その人にコピーを確認してもらうためです。","wg":["～するため","見直す・彼＝それ女単を"]},{"ar":"طيب، ممكن هوّ يبعت الصورة لحدّ تاني؟","lat":"ṭayyib, mumkin huwwa yibʕat iṣ-ṣūra li-ḥadd tāni?","ja":"では、その人が画像をほかの人に送ってもいいですか。","wg":["では","可能・許可","彼","送る・彼","定・画像","～に＝人","ほかの・男単"]},{"ar":"الملفّ الأوّل فيه رقمي؟","lat":"il-malaff il-awwil fīh raʔmi?","ja":"最初のファイルに私の番号は入っていますか。","wg":["定・ファイル","定・最初の","その中に","番号＝私の"]},{"ar":"اتأكّدنا. رقمك مش موجود فيه.","lat":"itʔakkadna. raʔmak miš mawgūd fīh.","ja":"確認済みです。あなたの番号は入っていません。","wg":["確認した・私たち","番号＝あなた男単の","否定","存在する・男単","その中に"]},{"ar":"طيب، الملفّ التاني؟","lat":"ṭayyib, il-malaff it-tāni?","ja":"では、二つ目のファイルは？","wg":["では","定・ファイル","定・二番目の"]},{"ar":"لسّه ما راجعناش الملفّ التاني.","lat":"lissa ma rāgiʕnāš il-malaff it-tāni.","ja":"まだ二つ目のファイルは確認していません。","wg":["まだ","否定","確認した・私たち＝否定","定・ファイル","定・二番目の"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [189,190,191,194])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('ファイルの番号｜未確認と「入っていない」を聞き分ける'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=318,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),312);assert.equal(DATA.dialogues[312].turns.length,6);
 const html=travelHome();for(const link of ['lesson/318/0','talk/312','travellisten/318'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("午前10時半から15分間")&&l.tip.includes("10時45分")&&l.tip.includes("窓口へ予約番号と現在地"));assert(less[315].tip.includes("#lesson/318/0"));
 const ps=[{"ar":"السوّاق هيستنّانا ربع ساعة؟","lat":"is-sawwāʔ hayistannāna rubʕ sāʕa?","ja":"運転手さんは私たちを15分待ってくれますか。","wg":["定・運転手","待つだろう・彼＝私たちを","四分の一","時間"]},{"ar":"يعني من الساعة عشرة ونصّ؟","lat":"yaʕni min is-sāʕa ʕašara wi-nuṣṣ?","ja":"つまり、10時半からですか。","wg":["つまり","から","定・時刻","十","と＝半"]},{"ar":"أكلّم السوّاق الأوّل؟","lat":"akallim is-sawwāʔ il-awwil?","ja":"まず運転手さんに電話するんですね。","wg":["電話する・私","定・運転手","定・最初"]},{"ar":"لو مفيش ردّ، أبعت رسالة لمين؟","lat":"law mafīš radd, abʕat risāla li-mīn?","ja":"応答がなければ、誰にメッセージを送りますか。","wg":["もし","～がない","応答","送る・私","メッセージ","誰に"]},{"ar":"طبّ مين المسؤول عن الملفّ التاني؟","lat":"ṭabb mīn il-masʔūl ʕan il-malaff it-tāni?","ja":"では、二つ目のファイルは誰が担当ですか。","wg":["では","誰","定・担当者","～について","定・ファイル","定・二番目の"]},{"ar":"أنا. هنراجع الملفّ سوا إمتى؟","lat":"ana. hanrāgiʕ il-malaff sawa imta?","ja":"私です。ファイルを一緒に確認するのはいつですか。","wg":["私","確認する予定・私たち","定・ファイル","一緒に","いつ"]},{"ar":"بكرة الصبح، الساعة عشرة.","lat":"bukra ṣ-ṣubḥ, is-sāʕa ʕašara.","ja":"明日の朝、10時に。","wg":["明日","定・朝","定・時刻","十"]},{"ar":"خلّصنا المراجعة سوا.","lat":"ḫallaṣna il-murāgʕa sawa.","ja":"二人で照合を終えました。","wg":["終えた・私たち","定・照合","一緒に"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [195,196,197,200])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('二つ目のファイル｜約束した？　もう終えた？'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=319,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),313);assert.equal(DATA.dialogues[313].turns.length,6);
 const html=copticHome();for(const link of ['lesson/319/0','talk/313','copticlisten/319'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("17は行、42は目録、請求欄は空白")&&l.tip.includes("現行請求記号は未確認"));assert(less[316].tip.includes("#lesson/319/0"));
 const ps=[{"ar":"الملاحظة فين في السجلّ؟","lat":"il-mulāḥẓa fēn fi s-sigill?","ja":"注記は台帳のどこですか。","wg":["定・注記","どこ","～の中に","定・台帳"]},{"ar":"ده رقم الفهرس ولّا رقم الحفظ؟","lat":"da raʔm il-fihris walla raʔm il-ḥifẓ?","ja":"これは目録番号ですか、それとも請求記号ですか。","wg":["これ・男単","番号","定・目録","それとも","番号","定・保管"]},{"ar":"ممكن أشوف الرقمين سوا؟","lat":"mumkin ašūf ir-raʔmēn sawa?","ja":"二つの番号を一緒に見せていただけますか。","wg":["可能","見る・私","定・番号二つ","一緒に"]},{"ar":"نسيب الخانة فاضية دلوقتي؟","lat":"nisīb il-ḫāna fāḍya dilwaʔti?","ja":"今は欄を空けておきますか。","wg":["残す・私たち","定・欄","空の・女単","今"]},{"ar":"الفرق في آخر الكلمة؟","lat":"il-farʔ fi āḫir il-kilma?","ja":"違いは語末ですか。","wg":["定・違い","～に","最後","定・語"]},{"ar":"نسمع آخر الكلمة تاني سوا؟","lat":"nismaʕ āḫir il-kilma tāni sawa?","ja":"語末を一緒にもう一度聞きますか。","wg":["聞く・私たち","最後","定・語","もう一度","一緒に"]},{"ar":"أوّل الكلمة واضح، بسّ آخر الكلمة مش واضح.","lat":"awwil il-kilma wāḍiḥ, bass āḫir il-kilma miš wāḍiḥ.","ja":"語頭は明瞭ですが、語末ははっきりしません。","wg":["最初","定・語","明瞭な","しかし","最後","定・語","～でない","明瞭な"]},{"ar":"طبّ نسيب الجزء ده دلوقتي؟","lat":"ṭabb nisīb il-guzʔ da dilwaʔti?","ja":"では、この箇所は今は保留にしますか。","wg":["では","残す・私たち","定・部分","この・男単","今"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [202,203,204,206])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('語末の再聴｜どこまで確定できた？'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=320,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),314);assert.equal(DATA.dialogues[314].turns.length,6);
 const html=digHome();for(const link of ['lesson/320/0','talk/314','diglisten/320'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("転送は許可待ち")&&l.tip.includes("提出可")&&l.tip.includes("修復担当者から同僚へ"));assert(less[317].tip.includes("#lesson/320/0"));
 const ps=[{"ar":"مين اللي عايز يبعت الصورة؟","lat":"mīn illi ʕāyiz yibʕat iṣ-ṣūra?","ja":"画像を送りたいのは誰ですか。","wg":["誰","～する人","～したい・男単","送る・彼","定・画像"]},{"ar":"عايز يبعت الصورة لمين؟","lat":"ʕāyiz yibʕat iṣ-ṣūra li-mīn?","ja":"その人は誰に画像を送りたいのですか。","wg":["～したい・男単","送る・彼","定・画像","誰に"]},{"ar":"كتبت الاسم والسبب.","lat":"katabt il-ism wis-sabab.","ja":"名前と理由を書きました。","wg":["書いた・私","定・名前","そして＝定・理由"]},{"ar":"أقدّم الطلب دلوقتي؟","lat":"aʔaddim iṭ-ṭalab dilwaʔti?","ja":"今、申請書を提出しますか。","wg":["提出する・私","定・申請書","今"]},{"ar":"نسمع التسجيل التاني تاني؟","lat":"nismaʕ it-tasgīl it-tāni tāni?","ja":"二つ目の録音をもう一度聞きますか。","wg":["聞く・私たち","定・録音","定・二番目の","もう一度"]},{"ar":"ممكن تقول الكلمة لوحدها تاني؟","lat":"mumkin tiʔūl il-kilma liwaḥdaha tāni?","ja":"もう一度、その語だけを言っていただけますか。","wg":["可能","言う・あなた男単","定・語","それ単独で","もう一度"]},{"ar":"وممكن تقول نفس الكلمة في جملة؟","lat":"wi-mumkin tiʔūl nafs il-kilma fi gumla?","ja":"では、同じ語を文の中で言っていただけますか。","wg":["そして＝可能","言う・あなた男単","同じ","定・語","～の中で","文"]},{"ar":"فيه فرق في النطق ولّا لأ؟","lat":"fīh farʔ fi n-nuṭʔ walla laʔ?","ja":"発音に違いがありますか、それともありませんか。","wg":["ある","違い","～に","定・発音","それとも","いいえ"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [212,213,214,215])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('録音２｜前後の語を聞き、単独と文中を比べる'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=321,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),315);assert.equal(DATA.dialogues[315].turns.length,6);
 const html=travelHome();for(const link of ['lesson/321/0','talk/315','travellisten/321'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("第二入口")&&l.tip.includes("wāʔfa")&&l.tip.includes("wāʔif"));assert(less[318].tip.includes("#lesson/321/0"));
 const ps=[{"ar":"إنت عند المدخل التاني جوّه ولّا برّه؟","lat":"inta ʕand il-madḫal it-tāni guwwa walla barra?","ja":"第二入口の内側と外側、どちらにいますか。","wg":["あなた男単","～の所に","定・入口","定・２番目の","内側","それとも","外側"]},{"ar":"أنا برّه جنب الصيدلية.","lat":"ana barra gamb iṣ-ṣaydaliyya.","ja":"私は外の薬局の横です。","wg":["私","外側","～の脇に","定・薬局"]},{"ar":"العربية السودة واقفة فين؟","lat":"il-ʕarabiyya s-sōda wāʔfa fēn?","ja":"その黒い車はどこに停まっていますか。","wg":["定・車","定・黒い・女単","停まっている・女単","どこ"]},{"ar":"إنت واقف تحت اليافطة؟","lat":"inta wāʔif taḥt il-yāfṭa?","ja":"あなたが看板の下に立っているんですか。","wg":["あなた男単","立っている・男単","～の下に","定・看板"]},{"ar":"ممكن تقول نفس الجملة مرّة تانية؟","lat":"mumkin tiʔūl nafs il-gumla marra tānya?","ja":"同じ文をもう一回言っていただけますか。","wg":["可能","言う・あなた男単","同じ","定・文","一回","もう一つの・女単"]},{"ar":"ممكن نسمع المرّة الأولى تاني؟","lat":"mumkin nismaʕ il-marra l-ʔūla tāni?","ja":"１回目をもう一度聞いてもいいですか。","wg":["可能","聞く・私たち","定・回","定・最初の・女単","もう一度"]},{"ar":"فيه فرق في النطق ولّا لأ؟","lat":"fīh farʔ fi n-nuṭʔ walla laʔ?","ja":"発音に違いがありますか、それともありませんか。","wg":["ある","違い","～に","定・発音","それとも","いいえ"]},{"ar":"لو فيه فرق، فين بالظبط؟","lat":"law fīh farʔ, fēn biẓ-ẓabṭ?","ja":"違いがあれば、正確にはどこですか。","wg":["もし","ある","違い","どこ","正確に"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [218,219,220,221])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('同じ文を２回｜違いがあれば、どこですか'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=322,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),316);assert.equal(DATA.dialogues[316].turns.length,6);
 const html=copticHome();for(const link of ['lesson/322/0','talk/316','copticlisten/322'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("注記末尾　19")&&l.tip.includes("用途不明")&&l.tip.includes("Ｂの現行請求記号"));assert(less[319].tip.includes("#lesson/322/0"));
 const ps=[{"ar":"الصورة التانية أوضح شوية؟","lat":"iṣ-ṣūra t-tānya awḍaḥ šuwayya?","ja":"２枚目の画像のほうが少し鮮明ですか。","wg":["定・画像","定・２番目の女単","より鮮明","少し"]},{"ar":"شايف تسعتاشر في آخر السطر.","lat":"šāyif tisaʕtāšar fi āḫir is-saṭr.","ja":"行末に19が見えます。","wg":["見えている・男単","十九","～に","末尾","定・行"]},{"ar":"الكلمة واضحة بسّ الرقم مش واضح.","lat":"il-kilma wāḍiḥa bass ir-raʔm miš wāḍiḥ.","ja":"語ははっきり読めますが、数字ははっきりしません。","wg":["定・語","明瞭な・女単","しかし","定・数字","否定","明瞭な・男単"]},{"ar":"نسأل المسؤول عن رقم الحفظ؟","lat":"nisʔal il-masʔūl ʕan raʔm il-ḥifẓ?","ja":"責任者に請求記号のことを尋ねましょうか。","wg":["尋ねる・私たち","定・責任者","～について","番号","定・保存"]},{"ar":"حاضر، هنوقّف التسجيل هنا.","lat":"ḥāḍir, hanwaʔʔaf it-tasgīl hina.","ja":"承知しました。ここで録音を止めます。","wg":["承知した・男単","止める・未来私たち","定・録音","ここで"]},{"ar":"ممكن أكتب ملاحظة من غير تسجيل؟","lat":"mumkin aktib mulāḥẓa min ġēr tasgīl?","ja":"録音せずにメモを取ってもよいですか。","wg":["可能","書く・私","メモ","～なしで①","～なしで②","録音"]},{"ar":"حاضر، مش هكتب حاجة.","lat":"ḥāḍir, miš haktib ḥāga.","ja":"承知しました。何も書きません。","wg":["承知した・男単","否定","書く・未来私","何か"]},{"ar":"خلاص، كفاية كده. شكراً على وقتك.","lat":"ḫalāṣ, kifāya kida. šukran ʕala waʔtak.","ja":"では、ここまでにします。お時間をありがとうございました。","wg":["これで","十分","このように","ありがとう","～に対し","時間・あなた男単の"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [222,223,224,278])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('聞き比べを中断｜録音とメモを分ける'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=323,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),317);assert.equal(DATA.dialogues[317].turns.length,6);
 const html=digHome();for(const link of ['lesson/323/0','talk/317','diglisten/323'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("申請書は受領済み")&&l.tip.includes("書面での承認待ち")&&l.tip.includes("大学名を返信"));assert(less[320].tip.includes("#lesson/323/0"));
 const ps=[{"ar":"أكتب اسم الجامعة بالكامل؟","lat":"aktib ism il-gāmʕa bil-kāmil?","ja":"私が大学名を省略せずに書きましょうか。","wg":["書く・私","名称","定・大学","省略せず"]},{"ar":"اكتب اسم الجامعة في الردّ.","lat":"iktib ism il-gāmʕa fi r-radd.","ja":"返信に大学名を書いてください。","wg":["書け・男単","名称","定・大学","～の中に","定・返事"]},{"ar":"أبعت الردّ دلوقتي؟","lat":"abʕat ir-radd dilwaʔti?","ja":"私が今、返事を送りましょうか。","wg":["送る・私","定・返事","今"]},{"ar":"ابعت الردّ من غير الصورة.","lat":"ibʕat ir-radd min ġēr iṣ-ṣūra.","ja":"画像なしで返事を送ってください。","wg":["送れ・男単","定・返事","～なしで①","～なしで②","定・画像"]},{"ar":"ممكن أقرا لك الملاحظة؟","lat":"mumkin aʔra lak il-mulāḥẓa?","ja":"メモを読み上げてもよいですか。","wg":["可能","読む・私","あなた男単に","定・メモ"]},{"ar":"تحبّ أعدّل أنهي كلمة؟","lat":"tiḥibb aʕaddil anhi kilma?","ja":"どの語を私に直してほしいですか。","wg":["望む・あなた男単","直す・私","どの女単","語"]},{"ar":"بعد التعديل، ممكن أقراها لك تاني؟","lat":"baʕd it-taʕdīl, mumkin aʔraha lak tāni?","ja":"訂正後にもう一度読み上げてもよいですか。","wg":["～の後","定・訂正","可能","読む・私・それ女単を","あなた男単に","もう一度"]},{"ar":"أخلّي الملاحظة القديمة ولّا أمسحها؟","lat":"aḫalli l-mulāḥẓa l-ʔadīma walla amsaḥha?","ja":"古いメモは残しますか、消しますか。","wg":["残す・私","定・メモ","定・古い女単","それとも","消す・私・それ女単を"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [225,226,227,228])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('メモの読み返し｜訂正前の一枚はどうしますか'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=324,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),318);assert.equal(DATA.dialogues[318].turns.length,6);
 const html=travelHome();for(const link of ['lesson/324/0','talk/318','travellisten/324'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("二つのバッグ")&&l.tip.includes("maʕāk"));assert(less[321].tip.includes("#lesson/324/0"));
 const ps=[{"ar":"أحطّ الشنطة الصغيرة فين؟","lat":"aḥuṭṭ iš-šanṭa ṣ-ṣuġayyara fēn?","ja":"小さいバッグはどこに置きましょうか。","wg":["置く・私","定・バッグ","定・小さい・女単","どこ"]},{"ar":"الكاميرا في الشنطة الكبيرة؟","lat":"il-kāmira fi š-šanṭa l-kibīra?","ja":"カメラは大きいバッグの中ですか。","wg":["定・カメラ","～に","定・バッグ","定・大きい・女単"]},{"ar":"لأ، في الشنطة الصغيرة.","lat":"laʔ, fi š-šanṭa ṣ-ṣuġayyara.","ja":"いいえ、小さいバッグの中です。","wg":["いいえ","～に","定・バッグ","定・小さい・女単"]},{"ar":"يعني أخلّيها معايا؟","lat":"yaʕni aḫallīha maʕāya?","ja":"つまり、私の手元に置くんですね。","wg":["つまり","残す・私＝それ女単","私の手元に"]},{"ar":"أخلّي الملاحظة الجديدة بس ولّا الاتنين؟","lat":"aḫalli l-mulāḥẓa l-gidīda bass walla l-itnēn?","ja":"訂正後のメモだけを残しましょうか、それとも両方ですか。","wg":["残す・私","定・メモ","定・新しい・女単","だけ","それとも","定・二つ"]},{"ar":"يعني الجديدة بس؟","lat":"yaʕni l-gidīda bass?","ja":"つまり、新しい方だけですね。","wg":["つまり","定・新しい方","だけ"]},{"ar":"يعني أخلّي الاتنين؟","lat":"yaʕni aḫalli l-itnēn?","ja":"つまり、両方残すんですね。","wg":["つまり","残す・私","定・二つ"]},{"ar":"الملاحظة القديمة، ممكن أمسحها؟","lat":"il-mulāḥẓa l-ʔadīma, mumkin amsaḥha?","ja":"古い方は消してもよいですか。","wg":["定・メモ","定・古い・女単","可能","消す・私＝それ女単"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [228,229,230,231])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('保存の確認｜訂正版だけ？　両方？'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=325,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),319);assert.equal(DATA.dialogues[319].turns.length,6);
 const html=copticHome();for(const link of ['lesson/325/0','talk/319','copticlisten/325'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("台帳の模式図")&&l.tip.includes("taḥtu"));assert(less[322].tip.includes("#lesson/325/0"));
 const ps=[{"ar":"أنهي سطر في السجلّ؟","lat":"anhi saṭr fi s-sigill?","ja":"台帳のどの行ですか。","wg":["どの","行","～に","定・台帳"]},{"ar":"سبعتاشر فوق الخطّ ولّا تحته؟","lat":"sabaʕtāšar fōʔ il-ḫaṭṭ walla taḥtu?","ja":"17は線の上ですか、それとも下ですか。","wg":["十七","～の上に","定・線","それとも","下に＝それ男単"]},{"ar":"تسعتاشر في خانة الملاحظات؟","lat":"tisaʕtāšar fi ḫānit il-mulāḥẓāt?","ja":"19は備考欄ですか。","wg":["十九","～に","欄","定・備考"]},{"ar":"أسيب خانة رقم الحفظ فاضية؟","lat":"asīb ḫānit raʔm il-ḥifẓ fāḍya?","ja":"請求記号欄は空けておきましょうか。","wg":["残す・私","欄","番号","定・保管","空の・女単"]},{"ar":"تحبّ نسخة بعد التعديل؟","lat":"tiḥibb nusḫa baʕd it-taʕdīl?","ja":"訂正後に控えをご希望ですか。","wg":["望む・あなた男単","控え","～の後","定・訂正"]},{"ar":"تحبّ النسخة على ورق ولّا بالإيميل؟","lat":"tiḥibb in-nusḫa ʕala waraʔ walla bil-īmēl?","ja":"控えは紙とメールのどちらがいいですか。","wg":["望む・あなた男単","定・控え","～の上に","紙","それとも","～で・定・メール"]},{"ar":"ممكن أبعتها لك بالإيميل؟","lat":"mumkin abʕatha lak bil-īmēl?","ja":"それをメールでお送りしてもいいですか。","wg":["可能","送る・私＝それ女単","あなた男単に","～で・定・メール"]},{"ar":"أكتب اسمك في النسخة ولّا بلاش؟","lat":"aktib ismak fi n-nusḫa walla balāš?","ja":"控えにお名前を書きましょうか、それともやめておきましょうか。","wg":["書く・私","名前＝あなた男単の","～に","定・控え","それとも","やめておこう"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [231,232,233,234])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('控えの相談｜要否・渡し方・記名'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=326,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),320);assert.equal(DATA.dialogues[320].turns.length,6);
 const html=digHome();for(const link of ['lesson/326/0','talk/320','diglisten/326'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("二つの bass")&&l.tip.includes("公開には新たな許可"));assert(less[323].tip.includes("#lesson/326/0"));
 const ps=[{"ar":"ممكن يبعت النسخة لمين؟","lat":"mumkin yibʕat in-nusḫa li-mīn?","ja":"彼は誰にコピーを送っていいのですか。","wg":["可能","送る・彼","定・コピー","誰に"]},{"ar":"لزميلي عشان يراجعها بسّ.","lat":"li-zamīli ʕašān yirāgiʕha bass.","ja":"私の同僚へ、本人が確認するためだけです。","wg":["～に・同僚＝私の","～するため","確認する・彼＝それ女単","だけ"]},{"ar":"فيه إذن للنشر؟","lat":"fīh ʔizn lin-našr?","ja":"公開の許可はありますか。","wg":["ある","許可","～のため・定・公開"]},{"ar":"لأ، لازم ناخد إذن جديد للنشر.","lat":"laʔ, lāzim nāḫud ʔizn gidīd lin-našr.","ja":"いいえ。公開には新たな許可を取らないといけません。","wg":["いいえ","必要","取る・私たち","許可","新しい・男単","～のため・定・公開"]},{"ar":"أكتب اسمك إزّاي في النسخة؟","lat":"aktib ismak izzāy fi n-nusḫa?","ja":"控えにお名前はどう書きましょうか。","wg":["書く・私","名前＝あなた男単の","どのように","～に","定・控え"]},{"ar":"تمام، مش هكتب اسمك في النسخة.","lat":"tamām, miš haktib ismak fi n-nusḫa.","ja":"承知しました。控えにお名前は書きません。","wg":["承知","否定","書く予定・私","名前＝あなた男単の","～に","定・控え"]},{"ar":"نراجع العنوان على الشاشة؟","lat":"nirāgiʕ il-ʕinwān ʕala š-šāša?","ja":"画面で宛先を確認しましょうか。","wg":["確認する・私たち","定・宛先","～の上で","定・画面"]},{"ar":"ممكن نراجع العنوان من غير ما نقراه بصوت عالي؟","lat":"mumkin nirāgiʕ il-ʕinwān min ġēr ma niʔrāh bi-ṣōt ʕāli?","ja":"声に出して読まずにそれを確認できますか。","wg":["可能","確認する・私たち","定・宛先","～から","～なしで","節を導く","読む・私たち＝それ男単","～で・声","高い"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [235,236,237,238])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('控えの記名と宛先｜書く場合と書かない場合'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=327,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),321);assert.equal(DATA.dialogues[321].turns.length,6);
 const html=travelHome();for(const link of ['lesson/327/0','talk/321','travellisten/327'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("指さし確認"));assert(less[324].tip.includes("#lesson/327/0"));
 const ps=[{"ar":"ممكن أعدّ الشنط؟","lat":"mumkin aʕidd iš-šunaṭ?","ja":"バッグを数えてもいいですか。","wg":["可能","数える・私","定・バッグ複数"]},{"ar":"الشنطتين معايا؟","lat":"iš-šanṭitēn maʕāya?","ja":"二つとも手元にあるかな。","wg":["定・バッグ・双数","私の手元に"]},{"ar":"نسيت حاجة ورا؟","lat":"nisīt ḥāga wara?","ja":"後ろに何か忘れたかな。","wg":["忘れた・私","何か","後ろに"]},{"ar":"ممكن أبصّ ورا تاني؟","lat":"mumkin abuṣṣ wara tāni?","ja":"後ろをもう一度見てもいいですか。","wg":["可能","見る・私","後ろを","もう一度"]},{"ar":"عنوان الإيميل غلط؟","lat":"ʕinwān il-īmēl ġalaṭ?","ja":"メールアドレスが違いますか。","wg":["宛先","定・メール","間違い"]},{"ar":"طب مش هبعت.","lat":"ṭab miš habʕat.","ja":"では、送りません。","wg":["では","否定","未来＝送る・私"]},{"ar":"أعدّل الحرف ولّا الرقم؟","lat":"aʕaddil il-ḥarf walla r-raʔm?","ja":"直すのは文字ですか、それとも数字ですか。","wg":["直す・私","定・文字","それとも","定・数字"]},{"ar":"ممكن نراجع العنوان على الشاشة بعد التعديل؟","lat":"mumkin nirāgiʕ il-ʕinwān ʕala š-šāša baʕd it-taʕdīl?","ja":"訂正後に画面で一緒に宛先を見直してもいいですか。","wg":["可能","見直す・私たち","定・宛先","～の上で","定・画面","～の後で","定・訂正"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [239,240,241,242])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('控えの宛先｜送信を止めて訂正する'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}


{
 const saved=JSON.stringify(state),i=328,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),322);assert.equal(DATA.dialogues[322].turns.length,6);
 const html=copticHome();for(const link of ['lesson/328/0','talk/322','copticlisten/328'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("一字と一語"));assert(less[325].tip.includes("#lesson/328/0"));
 const ps=[{"ar":"ممكن نقارن صفحتين؟","lat":"mumkin niʔārin ṣafḥitēn?","ja":"二ページを見比べてもよいですか。","wg":["可能","比較する・私たち","ページ・双数"]},{"ar":"نفس العنوان في الصفحة التانية؟","lat":"nafs il-ʕinwān fi ṣ-ṣafḥa t-tānya?","ja":"もう一方のページも同じ見出しですか。","wg":["同じ","定・見出し","～に","定・ページ","定・もう一方の"]},{"ar":"الكلمة كلّها ولّا أوّل حرف بس؟","lat":"il-kilma kullaha walla awwil ḥarf bass?","ja":"語全体ですか、それとも頭文字だけですか。","wg":["定・語","全部＝それ女単","それとも","最初の","文字","だけ"]},{"ar":"أنا مش متأكّد من القراءة.","lat":"ana miš mitʔakkid min il-ʔirāya.","ja":"私はこの読みに確信がありません。","wg":["私","否定","確信している・男単","～について","定・読み"]},{"ar":"أبعتلك الملاحظة بس ولّا النسخة كمان؟","lat":"abʕatlak il-mulāḥẓa bass walla n-nusḫa kamān?","ja":"メモだけお送りしましょうか、それとも控えもですか。","wg":["送る・私＝あなた男単へ","定・メモ","だけ","それとも","定・控え","～も"]},{"ar":"يعني الملاحظة بس؟","lat":"yaʕni l-mulāḥẓa bass?","ja":"つまり、メモだけですね。","wg":["つまり","定・メモ","だけ"]},{"ar":"حاضر، هبعت الاتنين.","lat":"ḥāḍir, habʕat il-itnēn.","ja":"分かりました。両方送ります。","wg":["承知","未来＝送る・私","定・二つ"]},{"ar":"مش هبعت التسجيل مع النسخة.","lat":"miš habʕat it-tasgīl maʕ in-nusḫa.","ja":"控えと一緒に録音を送ることはしません。","wg":["否定","未来＝送る・私","定・録音","～と","定・控え"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [242,243,231,245])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('送るもの｜メモだけか、控えもか'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}


{
 const saved=JSON.stringify(state),i=329,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),323);assert.equal(DATA.dialogues[323].turns.length,6);
 const html=digHome();for(const link of ['lesson/329/0','talk/323','diglisten/329'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("B03")&&l.tip.includes("_work"));assert(less[326].tip.includes("#lesson/329/0"));
 const ps=[{"ar":"ممكن نفتح النسخة تاني؟","lat":"mumkin niftaḥ in-nusḫa tāni?","ja":"コピーをもう一度開いてもいいですか。","wg":["可能","開く・私たち","定・コピー","もう一度"]},{"ar":"ده اسم الملفّ الصحّ؟","lat":"da ism il-malaff iṣ-ṣaḥḥ?","ja":"これが正しいファイル名ですか。","wg":["これ","名前","定・ファイル","定・正しい"]},{"ar":"الصورة الأصلية لسه في الرسالة؟","lat":"iṣ-ṣūra l-aṣliyya lissa fi r-risāla?","ja":"原画像がまだメールに入っていますか。","wg":["定・画像","定・元の・女単","まだ","～の中に","定・メッセージ"]},{"ar":"نراجع العنوان قبل ما تبعت النسخة؟","lat":"nirāgiʕ il-ʕinwān ʔabl ma tibʕat in-nusḫa?","ja":"コピーを送る前に一緒に宛先を確認しましょうか。","wg":["確認する・私たち","定・宛先","～の前に","接続辞","送る・あなた男単","定・コピー"]},{"ar":"أشيل اسمك من الملاحظة بس؟","lat":"ašīl ismak min il-mulāḥẓa bass?","ja":"お名前を外すのはメモだけですか。","wg":["外す・私","名前＝あなた男単の","～から","定・メモ","だけ"]},{"ar":"ومن النسخة كمان؟","lat":"wi-min in-nusḫa kamān?","ja":"控えからもですか。","wg":["そして＝～から","定・控え","～も"]},{"ar":"يعني أشيل اسمك من الاتنين؟","lat":"yaʕni ašīl ismak min il-itnēn?","ja":"つまり、両方からお名前を外すのですね。","wg":["つまり","外す・私","名前＝あなた男単の","～から","定・二つ"]},{"ar":"ممكن نراجع الاتنين قبل ما أبعت؟","lat":"mumkin nirāgiʕ il-itnēn ʔabl ma abʕat?","ja":"送る前に両方を一緒に確認してもいいですか。","wg":["可能","確認する・私たち","定・二つ","～の前に","接続辞","送る・私"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [246,247,248,249])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('記名の範囲｜本文だけ？　控えも？'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}


{
 const saved=JSON.stringify(state),i=330,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),324);assert.equal(DATA.dialogues[324].turns.length,6);
 const html=travelHome();for(const link of ['lesson/330/0','talk/324','travellisten/330'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("待ち合わせの図")&&l.tip.includes("ʔuddām"));assert(less[327].tip.includes("#lesson/330/0"));
 const ps=[{"ar":"أستنّى السوّاق فين؟","lat":"astanna s-sawwāʔ fēn?","ja":"運転手をどこで待ちましょうか。","wg":["待つ・私","定・運転手","どこ"]},{"ar":"أستنّى هنا ولّا في الناحية التانية؟","lat":"astanna hina walla fi n-nāḥya t-tānya?","ja":"ここで待ちますか、それとも反対側ですか。","wg":["待つ・私","ここ","それとも","～に","定・側","定・もう一方の・女単"]},{"ar":"يعني برّه عند الباب؟","lat":"yaʕni barra ʕand il-bāb?","ja":"つまり、外の玄関のところですね。","wg":["つまり","外で","～のところに","定・扉"]},{"ar":"هستنّى جنب المدخل بكرة الصبح.","lat":"hastanna gamb il-madḫal bukra ṣ-ṣubḥ.","ja":"明朝、入口の横で待ちます。","wg":["未来＝待つ・私","横に","定・入口","明日","定・朝"]},{"ar":"تحبّ أشيل جزء تاني من النسخة؟","lat":"tiḥibb ašīl guzʔ tāni min in-nusḫa?","ja":"控えからほかにも外してほしい部分はありますか。","wg":["希望する・あなた男単","外す・私","部分","別の・男単","～から","定・控え"]},{"ar":"أشيل السطر ده بس؟","lat":"ašīl is-saṭr da bass?","ja":"外すのはこの行だけですか。","wg":["外す・私","定・行","この・男単","だけ"]},{"ar":"والسطر اللي بعده كمان؟","lat":"wis-saṭr illi baʕdu kamān?","ja":"その次の行もですか。","wg":["そして＝定・行","関係詞","～の後＝それ男単","も"]},{"ar":"يعني أشيل السطرين من النسخة؟","lat":"yaʕni ašīl is-saṭrēn min in-nusḫa?","ja":"つまり、控えから二行とも外すのですね。","wg":["つまり","外す・私","定・行双数","～から","定・控え"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [250,251,252,253])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('控えの読み合わせ｜この行だけ？　次の行も？'));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=331,l=less[i];assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),325);assert.equal(DATA.dialogues[325].turns.length,6);
 const html=copticHome();for(const link of ['lesson/331/0','talk/325','copticlisten/331'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("別紙と画像"));assert(less[328].tip.includes("#lesson/331/0"));
 const ps=[{"ar":"شرح العلامات فين؟","lat":"šarḥ il-ʕalāmāt fēn?","ja":"記号の説明はどこですか。","wg":["説明","定・記号複数","どこ"]},{"ar":"في السجلّ ولّا في ورقة لوحدها؟","lat":"fi s-sigill walla fi waraʔa liwaḥdaha?","ja":"台帳の中ですか、それとも別紙ですか。","wg":["～に","定・台帳","それとも","～に","紙一枚","それだけで・女単"]},{"ar":"النقطة فوق الحرف ولّا تحته؟","lat":"in-nuʔṭa fōʔ il-ḥarf walla taḥtu?","ja":"点は文字の上ですか、それとも下ですか。","wg":["定・点","～の上","定・文字","それとも","下＝その男単"]},{"ar":"يمكن نفس العلامة، بسّ مش متأكّد.","lat":"yimkin nafs il-ʕalāma, bass miš mitʔakkid.","ja":"同じ記号かもしれませんが、確信はありません。","wg":["ひょっとすると","同じ","定・記号","でも","否定","確信している・男単"]},{"ar":"نشيل السطرين من النسخة؟","lat":"nišīl is-saṭrēn min in-nusḫa?","ja":"控えから二行とも外しましょうか。","wg":["外す・私たち","定・行双数","～から","定・控え"]},{"ar":"تحبّ نقرا الباقي سوا؟","lat":"tiḥibb niʔra l-bāʔi sawa?","ja":"残りを一緒に読みましょうか。","wg":["希望する・あなた男単","読む・私たち","定・残り","一緒に"]},{"ar":"ممكن أبعتلك الباقي دلوقتي؟","lat":"mumkin abʕatlak il-bāʔi dilwaʔti?","ja":"残りを今あなたに送ってもいいですか。","wg":["許可を求める","送る・私＝あなた男単に","定・残り","今"]},{"ar":"حاضر، مش هبعت النسخة دلوقتي.","lat":"ḥāḍir, miš habʕat in-nusḫa dilwaʔti.","ja":"承知しました。今は控えを送りません。","wg":["承知した","否定","未来＝送る・私","定・控え","今"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [254,255,256,257])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('修正後の控え｜誰に、いつ送る？'));
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const saved=JSON.stringify(state),i=332,l=less[i];assert.equal(l.series,'dig');assert.equal(l.cards.length,12);assert.equal(digTalk(i),326);assert.equal(DATA.dialogues[326].turns.length,6);
 const html=digHome();for(const link of ['lesson/332/0','talk/326','diglisten/332'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("B03")&&l.tip.includes("開いた"));assert(less[329].tip.includes("#lesson/332/0"));
 const ps=[{"ar":"الإيميل وصل ولّا لسّه؟","lat":"il-īmēl wiṣil walla lissa?","ja":"メールは届きましたか、それともまだですか。","wg":["定・メール","届いた・男単","それとも","まだ"]},{"ar":"الملفّ اتفتح ولّا لسّه؟","lat":"il-malaff itfataḥ walla lissa?","ja":"ファイルは開きましたか、それともまだですか。","wg":["定・ファイル","開いた・男単","それとも","まだ"]},{"ar":"ممكن أفتح الملفّ تاني؟","lat":"mumkin aftaḥ il-malaff tāni?","ja":"ファイルをもう一度開いていいですか。","wg":["許可を求める","開く・私","定・ファイル","再び"]},{"ar":"الصورة واضحة ولّا لأ؟","lat":"iṣ-ṣūra wāḍḥa walla laʔ?","ja":"画像ははっきりしていますか、どうですか。","wg":["定・画像","鮮明な・女単","それとも","いいえ"]},{"ar":"تحبّ أورّيك النسخة المرّة الجاية؟","lat":"tiḥibb awarrīk in-nusḫa l-marra g-gāya?","ja":"次回、控えをお見せしましょうか。","wg":["希望する・あなた男単","見せる・私＝あなた男単に","定・控え","定・回","定・次の女単"]},{"ar":"تحبّ تقرا لوحدك ولّا نقرا سوا؟","lat":"tiḥibb tiʔra liwaḥdak walla niʔra sawa?","ja":"一人で読みたいですか、それとも一緒に読みましょうか。","wg":["希望する・あなた男単","読む・あなた男単","一人で・あなた男単","それとも","読む・私たち","一緒に"]},{"ar":"مش لازم نقرا سوا.","lat":"miš lāzim niʔra sawa.","ja":"一緒に読む必要はありません。","wg":["否定","必要","読む・私たち","一緒に"]},{"ar":"مش هورّيك النسخة المرّة الجاية.","lat":"miš hawarrīk in-nusḫa l-marra g-gāya.","ja":"次回は控えをお見せしません。","wg":["否定","未来＝見せる・私＝あなた男単に","定・控え","定・回","定・次の女単"]}];
 for(const [j,c] of ps.entries()){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);
 const h=j<4?l.tip:less[10].tip;for(const r of [1,0.68])assert(h.includes('data-sequence="'+rows.map(w=>w.lat).join(' ')+'" data-rate="'+r+'"'));
 const markup=h.split('<summary>'+c.ja+'</summary>')[1].split('</details>')[0],cells=markup.split('class="iw"').slice(1);assert.equal(cells.length,rows.length);
 for(const [k,w] of rows.entries())for(const s of [w.ar,w.lat,Kana.html(w.lat),c.wg[k]])assert(cells[k].includes(s));
 }
 for(const j of [257,258,259,260])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes('次回の控え｜見せる・一緒に読む'));
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}


{
 const saved=JSON.stringify(state),i=333,l=less[i];assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),327);assert.equal(DATA.dialogues[327].turns.length,6);
 const html=travelHome();for(const link of ['lesson/333/0','talk/327','travellisten/333'])assert(html.includes('href="#'+link+'"'));
 for(const c of l.cards){const rows=wordParts(c);assert.equal(rows.length,c.wg.length);assert.equal(window.CairoAudio[c.lat].length,2);for(const w of rows)assert.equal(window.CairoAudio[w.lat].length,2);const cells=lineWords(c,'compactwords','audio').split('class="iw"').slice(1);assert.equal(cells.length,rows.length);for(const cell of cells){const p=['ia','ir','ik','ig'].map(k=>cell.indexOf('class="'+k+'"'));assert(p.every((v,j)=>v>=0&&(!j||v>p[j-1])))}}
 assert(l.tip.includes("迎えの車｜見つからないときの三段階")&&l.tip.includes("実際の配車"));assert(less[330].tip.includes("#lesson/333/0"));
 for(const j of [261,262,263,264])for(const r of [1,0.68])assert(less[10].tip.includes('data-lat="'+less[10].cards[j].lat+'" data-rate="'+r+'"'));
 assert(less[10].tip.includes("読み合わせの順番｜先に読む？　一行ずつ止める？"));
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const [j,q] of digRun.order.entries()){const h=digQuestion();assert(h.includes('data-rate="0.68"'));assert(h.includes('data-lat="'+phrase(i,q.n).lat+'"'));if(j===0)digAction('digAnswer',(q.correct+1)%3);digAction('digAnswer',q.correct);digAction('digNext');}
 assert.equal(digRun.right,2);assert(digQuestion().includes('2 / 3'));digAction('digRetry');assert.equal(digRun.right,0);assert.equal(JSON.stringify(state),saved);
}

{
 const snapshot=JSON.stringify(state),i=336,l=less[i];
 assert.equal(digTalk(i),330);
 assert.equal(DATA.dialogues[330].turns.length,6);
 const h=digHome();
 for(const url of ['lesson/336/0','talk/330','diglisten/336'])assert(h.includes('href="#'+url+'"'));
 assert(less[332].tip.includes('#lesson/336/0'));
 assert(h.includes('番号札と目盛り'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[336,0,[5,8,9,10]],[10,472,[472,474,476,478]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Dig 102, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=339,l=less[i];
 assert.equal(digTalk(i),333);
 assert.equal(DATA.dialogues[333].turns.length,6);
 const h=digHome();
 for(const url of ['lesson/339/0','talk/333','diglisten/339'])assert(h.includes('href="#'+url+'"'));
 assert(less[336].tip.includes('#lesson/339/0'));
 assert(h.includes('別カットの番号札'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[339,0,[0,4,6,10]],[10,496,[496,498,500,502]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='diglisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Dig 103, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=337,l=less[i];
 assert.equal(digTalk(i),331);
 assert.equal(DATA.dialogues[331].turns.length,6);
 const h=travelHome();
 for(const url of ['lesson/337/0','talk/331','travellisten/337'])assert(h.includes('href="#'+url+'"'));
 assert(less[334].tip.includes('#lesson/337/0'));
 assert(h.includes('停留所・門・降車位置'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[337,0,[0,4,8,10]],[10,480,[480,482,484,486]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Travel 107, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=340,l=less[i];
 assert.equal(digTalk(i),334);
 assert.equal(DATA.dialogues[334].turns.length,6);
 const h=travelHome();
 for(const url of ['lesson/340/0','talk/334','travellisten/340'])assert(h.includes('href="#'+url+'"'));
 assert(less[337].tip.includes('#lesson/340/0'));
 assert(h.includes('二つの門と薬局'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[340,0,[2,4,6,8]],[10,504,[504,506,508,510]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Travel 108, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=343,l=less[i];
 assert.equal(digTalk(i),337);
 assert.equal(DATA.dialogues[337].turns.length,6);
 const h=travelHome();
 for(const url of ['lesson/343/0','talk/337','travellisten/343'])assert(h.includes('href="#'+url+'"'));
 assert(less[340].tip.includes('#lesson/343/0'));
 assert(h.includes('品数と袋数'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[343,0,[]],[10,516,[516,518,520,522]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Travel 109, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=344,l=less[i];
 assert.equal(digTalk(i),338);
 assert.equal(DATA.dialogues[338].turns.length,6);
 const h=travelHome();
 for(const url of ['lesson/344/0','talk/338','travellisten/344'])assert(h.includes('href="#'+url+'"'));
 assert(less[343].tip.includes('#lesson/344/0'));
 assert(h.includes('切符と乗換ホーム'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[344,0,[]],[10,520,[520,522,524,526]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Travel 110, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
for(const pageHtml of [MasriReference.adjectivePage(),MasriReference.numberPage()]){assert(!pageHtml.includes('音声未収録'));assert(pageHtml.includes('data-cairo-only="1"'));assert(pageHtml.includes('class="ik"'));htmlCheck(pageHtml)}
{
 const snapshot=JSON.stringify(state),i=338,l=less[i];
 assert.equal(digTalk(i),332);
 assert.equal(DATA.dialogues[332].turns.length,6);
 const h=copticHome();
 for(const url of ['lesson/338/0','talk/332','copticlisten/338'])assert(h.includes('href="#'+url+'"'));
 assert(less[335].tip.includes('#lesson/338/0'));
 assert(h.includes('二行の字形と点'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[338,0,[0,4,6,10]],[10,488,[488,490,492,494]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Coptic 119, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=341,l=less[i];
 assert.equal(digTalk(i),335);
 assert.equal(DATA.dialogues[335].turns.length,6);
 const h=copticHome();
 for(const url of ['lesson/341/0','talk/335','copticlisten/341'])assert(h.includes('href="#'+url+'"'));
 assert(less[338].tip.includes('#lesson/341/0'));
 assert(h.includes('ページ・行・空欄'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const [id,begin,recall] of [[341,0,[0,4,6,10]],[10,512,[512,514,516,518]]]){
  const {cards,tip}=less[id];
  for(const [k,c] of cards.slice(begin).entries()){
   const parts=wordParts(c);
   assert.equal(parts.length,c.wg.length);
   for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
   assert.equal(window.CairoAudio[c.lat].length,2);
   if(recall.includes(k+begin)){
    const panel=tip.split('<summary>'+c.ja+'</summary>').at(-1).split('</details>')[0];
    for(const r of [1,0.68])assert(panel.includes('data-lat="'+c.lat+'" data-rate="'+r+'"'));
    const cells=panel.split('class="iw"').slice(1);
    assert.equal(cells.length,parts.length);
    for(const [j,w] of parts.entries())for(const row of [w.ar,w.lat,Kana.html(w.lat),w.gloss])assert(cells[j].includes(row));
   }
  }
 }
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Coptic 120, Nobiin memo, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=354,l=less[i];
 assert.equal(l.series,'coptic');assert.equal(l.cards.length,12);assert.equal(digTalk(i),348);assert.equal(DATA.dialogues[348].turns.length,6);
 const h=copticHome();
 for(const url of ['lesson/354/0','talk/348','copticlisten/354'])assert(h.includes('href="#'+url+'"'));
 assert(less[341].tip.includes('参照'));assert(h.includes('返却後の次の参照先'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const c of l.cards){
  const parts=wordParts(c);assert.equal(parts.length,c.wg.length);
  for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
  assert.equal(window.CairoAudio[c.lat].length,2);
 }
 page='copticlisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Coptic 121, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state),i=355,l=less[i];
 assert.equal(l.series,'travel');assert.equal(l.cards.length,12);assert.equal(digTalk(i),349);assert.equal(DATA.dialogues[349].turns.length,6);
 const h=travelHome();
 for(const url of ['lesson/355/0','talk/349','travellisten/355'])assert(h.includes('href="#'+url+'"'));
 assert(h.includes('ミニヤ・アマルナ'));
 for(const d of DATA.dialogues)assert(Talk.sceneIllustration(Talk.seriesKey(d),d.lesson).includes('<svg'));
 for(const c of l.cards){
  const parts=wordParts(c);assert.equal(parts.length,c.wg.length);
  for(const w of parts)assert(w.gloss&&Kana.html(w.lat)&&window.CairoAudio[w.lat].length===2);
  assert.equal(window.CairoAudio[c.lat].length,2);
 }
 page='travellisten';htmlCheck(startDigListen(i));assert.equal(digRun.order.length,3);
 for(const q of digRun.order){assert(digQuestion().includes('data-lat="'+phrase(i,q.n).lat+'"'));digAction('digAnswer',q.correct);digAction('digNext')}
 assert.equal(digRun.right,3);assert.equal(JSON.stringify(state),snapshot);
 console.log('Travel 120, illustration coverage, audio and four-row checks passed');
}
{
 const snapshot=JSON.stringify(state);
 for(const k of ['catalog','saidi','fusha','irregular','numbers','adjectives','dig','coptic','travel','nubia'])assert(MasriReference.hub(true).includes('href="#'+k+'"'));
 for(const [key,count] of [['saidi',7],['fusha',12]]){
  const catalog=MasriReference.comparison(key,0);
  for(let i=1;i<=count;i++){
   assert(catalog.includes('#'+key+'/'+i+'"'));
   const h=MasriReference.comparison(key,i);
   htmlCheck(h);
   assert(h.includes('class="art383')&&h.includes('先生のヒント')&&h.includes('data-choice383="yes"')&&h.includes('data-choice383="no"'));
   const [silent,spoken]=h.split('diff383 say383');
   assert(!silent.includes('data-lat=')&&!spoken.includes('音声未収録'));
   for(const panel of [silent,spoken])for(const unit of panel.split('class="ref-form">').slice(1)){
    let part=unit.split('</div>')[0];
    for(const mark of ['ia','ir','ik','ig']){const pos=part.indexOf('class="'+mark+'"');assert(pos>=0);part=part.slice(pos+3)}
    if(panel===spoken)for(const rate of [1,0.68])assert(part.includes('data-cairo-only="1" data-rate="'+rate+'"'));
   }
  }
 }
 const uneven=MasriReference.irregular();htmlCheck(uneven);assert(!uneven.includes('音声未収録'));assert.equal(uneven.split('<article>').length-1,24);
 assert.equal(JSON.stringify(state),snapshot);
 console.log('Course index, 19 illustrated comparison lessons and 24 verb contrasts OK');
}
console.log({lessons:less.length,grammar:grammar.length,chapters:chapters.length,examples:usageCards.length,words:vocab.length,topics:groups.length,forms:formCards.length,all:all.length})
`
vm.runInNewContext(bundle+'\n'+checks,context)

