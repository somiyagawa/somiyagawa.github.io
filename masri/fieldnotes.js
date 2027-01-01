'use strict';
// The illustrated courses use the same cards, role indicators, interlinear
// renderer, word modal and player as the numbered lessons.
const MasriScenes=(()=>{
let source,current,x,progress,storage,minutes=405;
const voices=()=>[currentVoice(),['cairo-f','cairo-m'].includes(state.scenePartner)?state.scenePartner:currentVoice()];
function form(c,i=c.role||0){
 const pair=voices(),voice=pair[i],entry=c.change;
 let part=c,genderLabel='';
 if(entry){
  const listener=entry.by==='listener',sex=pair[listener?1-i:i].slice(-1);
  if(sex!==entry.base)part={...c,...entry.other};
  genderLabel=(sex==='f'?'女性':'男性')+(listener?'への発話':'話者');
 }
 return {...part,sceneRole:i,voice,genderLabel}
}
function picker(i,name=x.roles[i]){
 return inlineVoicePicker(null,false,{i,name:esc(name),voice:voices()[i]})
}
function choose(b){
 const id=b.dataset.id,i=+b.dataset.role;
 if(!Talk.ready()||!['cairo-m','cairo-f'].includes(id)||![0,1].includes(i)||id===voices()[i])return;
 if(recording?.state==='recording'){toast('録音を止めてから操作してください。');return}
 stop();pauseMedia();
 const index=$$('[data-act="sceneVoice"]',main).indexOf(b);
 const pair=voices();pair[i]=id;
 state.voice=pair[0];state.scenePartner=pair[1];save();
 refresh();applyKana();updateVoice();
 $$('[data-act="sceneVoice"]',main)[index]?.focus({preventScroll:true})
}
 const notes={
  izzayyak:'izzayy「どう」＋ -ak「あなた・男性単数」。女性には izzayyik。',
  izzayyik:'izzayy「どう」＋ -ik「あなた・女性単数」。男性には izzayyak。',
  kuwayyis:'形容詞・男性単数。女性単数は kuwayyisa、複数は kuwaysīn。',
  kuwayyisa:'形容詞・女性単数。男性単数は kuwayyis、複数は kuwaysīn。',
  itfaḍḍal:'男性一人に勧める命令形。女性には itfaḍḍali。',
  itfaḍḍali:'女性一人に勧める命令形。語末の -i に注目。',
  isʔal:'「尋ねる」の命令形。男性一人には isʔal、女性一人には isʔali。',
  isʔali:'女性単数への命令形。後ろに定冠詞が続くときは isʔali l-… とつながります。',
  tiḥibb:'未完了形。男性一人に好みを尋ねるときに使います。女性一人には tiḥibbi。',
  tiḥibbi:'未完了形・二人称女性単数。語末の -i が聞き手に対応します。',
  'ʕalēkum':'ʕalē-「〜の上に」＋ -kum「あなたがた」。定型の挨拶では一人にも使います。',
  'wi-ʕalēkum':'wi-「そして」＋ ʕalēkum「あなたがたの上に」。相手へ挨拶を返す形です。',
  'il-ḥamdu':'定冠詞 il- ＋ ḥamd「称賛」。定型句に古い語尾 -u が残ります。',
  lillāh:'前置詞 li-「〜に」＋ Allāh「神」。二つの l を短くしないようにします。',
  tinfaʕ:'未完了形。時刻の提案では女性名詞 sāʕa に対応し、「都合がよい」の意味です。',
  masmūḥa:'受動分詞・女性単数。ziyāra「訪問」など女性名詞に合わせます。',
  'maʕāk':'前置詞 maʕa ＋ 男性単数の相手。「手元にある」ことも表します。女性には maʕāki。',
  'maʕāki':'前置詞 maʕa ＋ 女性単数の相手。男性には maʕāk。',
  inta:'独立人称代名詞・二人称男性単数。女性には inti。',
  inti:'独立人称代名詞・二人称女性単数。男性には inta。',
  'w-inta':'w-「そして」＋ inta「あなた・男性単数」。',
  'w-inti':'w-「そして」＋ inti「あなた・女性単数」。',
  fāḍi:'男性単数形。人に使うと「時間が空いている」。女性単数は fāḍya。',
  fāḍya:'女性単数形。人に使うと「時間が空いている」。男性単数は fāḍi。',
  timši:'「行く」の未完了形。二人称単数では男性・女性に同じ形を使います。',
  tigīš:'ma … -š で否定。ma tigīš「来ないで」は男女どちらにも使う形です。',
  lak:'前置詞 l- と二人称男性単数の接尾代名詞。女性には lik。',
  lik:'前置詞 l- と二人称女性単数の接尾代名詞。男性には lak。',
  hakallimak:'ha-「これから」＋ kallim「電話する」＋ -ak「あなたに・男性」。女性には -ik。',
  hakallimik:'ha-「これから」＋ kallim「電話する」＋ -ik「あなたに・女性」。男性には -ak。',
  'is-sāʕa':'女性名詞 sāʕa「時・時間」。定冠詞の l が後ろの s に同化します。',
  's-sāʕa':'is-sāʕa の語頭の母音が直前の母音の後で落ちた形です。',
  'ʔadd':'量や程度を表します。ʔadd ēh で「どれくらい」。',
  rubʕ:'1時間の4分の1で15分。時刻の後で wi-rubʕ は15分過ぎ、illa rubʕ は15分前。',
  tilt:'1時間の3分の1で20分。illa tilt なら次の正時の20分前です。',
  nuṣṣ:'1時間の半分で30分。nuṣṣ sāʕa は「30分間」です。',
  'ʕāyiz':'欲求を表す男性単数形。女性単数は ʕāyza、複数は ʕāyzīn。',
  'ʕāyza':'欲求を表す女性単数形。男性単数は ʕāyiz、複数は ʕāyzīn。'
 };
 const note=w=>notes[w]||'';

function plan(lat){
 const plain=lat.replace(/[.?!,؟،]/gu,'').trim(),words=plain.split(/\s+/u);
 const has=k=>source.ids[k]?.every(Boolean);
 const clip=[lat,plain,plain+(lat.endsWith('?')?'?':'.')].find(has);
 return {clip,words:words.every(has)?words:null}
}
function listen(c){
 const {clip,words}=plan(c.lat);
 if(!clip&&!words)return '';
 const attr=clip?'data-clip="'+esc(clip)+'"':'data-parts="'+esc(words.join(' '))+'"';
 const normal=slow=>sound(c,slow,true).replace('data-act="play"','data-act="play" '+attr);
 const split=words?.length>1?btn('play','分かち読み','voice outline','data-spaced="1" data-parts="'+esc(words.join(' '))+'" data-voice="'+c.voice+'" data-lat="'+esc(c.lat)+'" data-rate="1"'):'';
 return normal(false)+normal(true)+split
}
function controls(c){
 const audio=listen(c);
 const other=1-c.sceneRole;
 const selector=c.sceneRole==null?'':picker(c.sceneRole)+(c.change?.by==='listener'?picker(other,'聞き手・'+x.roles[other]):'');
 return '<div class="line middle">'+(audio||'<small class="fine">音声未収録・文字で練習</small>')+selector+'</div>'
}
function block(c){
 return '<div class="fnExample">'+genderTag(c)+lineWords(c,'exwords',true)+'<p>'+esc(c.ja)+'</p>'+controls(c)+'</div>'
}
function chart(items){
 return '<div class="fnGrid">'+items.map(c=>{
  const a=form(c),clip=plan(c.lat).clip;
  return '<div>'+lineWords(a,'exwords',true)+(clip?'<div class="line middle">'+[false,true].map(s=>sound(a,s).replace('data-act="play"','data-act="play" data-clip="'+esc(clip)+'"')).join('')+'</div>':'<small class="fine">文字で練習</small>')+'</div>'
 }).join('')+'</div>'
}
function tell(minutes,hrs,nums){
 const hr=Math.floor(minutes/60),m=minutes%60,minus=m>30,h=(hr+(minus?1:0))%12||12,n=minus?60-m:m;
 const a=[['الساعة','is-sāʕa','時刻'],[hrs[h-1].ar,hrs[h-1].lat,h+'時']];
 if(minus)a.push(['إلا','illa','引く']);
 const frac={1:['دقيقة','diʔīʔa','1分'],2:['دقيقتين','diʔiʔtēn','2分'],15:['ربع','rubʕ','15分'],20:['تلت','tilt','20分'],30:['نص','nuṣṣ','半分']};
 if(n){
  let part=frac[n];
  if(!part){const u=nums[(n>20?n-20:n)-1];part=[u.ar,u.lat,u.ja+(n>20?'':'分')]}
  if(!minus)part=['و'+part[0],(/^[aiueo]/.test(part[1])?'w-':'wi-')+part[1],'と'+part[2]];
  a.push(part);
  if(n>20&&n<30)a.push(['وعشرين','w-ʕišrīn','と20分']);
 }
 const display=[hr,m].map(v=>('0'+v).slice(-2)).join(':');
 return {ar:a.map(x=>x[0]).join(' '),lat:a.map(x=>x[1]).join(' '),wg:a.map(x=>x[2]),ja:display+'　'+(m===0?h+'時ちょうど':minus?h+'時の'+n+'分前':h+'時＋'+m+'分'),display,hr,m,h,n,minus}
}

function dial(t){
 function point(n,r){const a=n*Math.PI/30;return [110+r*Math.sin(a),110-r*Math.cos(a)]}
 function hand(value,len,width,color){const [x,y]=point(value,len);return '<line x1="110" y1="110" x2="'+x+'" y2="'+y+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>'}
 let svg='<svg viewBox="0 0 220 220" role="img" aria-label="'+t.display+'"><circle cx="110" cy="110" r="106" fill="#f6faf6" stroke="#145b55" stroke-width="3"/>';
 if(t.m){let [x,y]=point(t.m,99);svg+='<path d="M110 110 L110 11 A99 99 0 0 '+(t.minus?0:1)+' '+x+' '+y+' Z" fill="'+(t.minus?'#f6dfc7':'#c5e8df')+'"/>'}
 for(let i=0;i<60;i++){let [x,y]=point(i,98);svg+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%5?1:2.3)+'" fill="#57827d"/>';if(i%5===0){let [x1,y1]=point(i,81);svg+='<text x="'+x1+'" y="'+(y1+5)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#143e3c">'+(i/5||12)+'</text>'}}
 return svg+hand((t.hr%12)*5+t.m/12,51,7,'#104740')+hand(t.m,72,4,'#b84e26')+'<circle cx="110" cy="110" r="5" fill="#104740"/></svg>'
}
function clockAudio(t){
 const voice=currentVoice(),full=listen({...t,voice});
 if(full)return '<div class="line middle">'+full+picker(0,'時刻')+'</div>';
 const words=t.lat.split(' '),hour=words.slice(0,2),minute=words.slice(2);
 const link=minute[0]?.match(/^(wi?-)/);
 if(!link)return '<small class="fine">この時刻の音声は未収録です。</small>';
 minute[0]=minute[0].slice(link[0].length);
 const chunk=(a,label)=>'<div class="line middle"><b>'+label+'</b>'+listen({ar:'',lat:a.join(' '),voice})+'</div>';
 return '<p class="fine">この時刻は部分練習です。時と分の間に <bdi>'+link[0]+'</bdi> を入れて読んでみましょう。</p>'+chunk(hour,'時')+chunk(minute,'分')+picker(0,'時刻')
}
const reading=t=>lineWords({...t,voice:currentVoice()},'major',true)+'<h3>'+t.ja+'</h3>'+clockAudio(t);
function clock(){
 const t=tell(minutes,source.hours,source.nums);
 return '<section class="panel study" id="fnClock"><h2>時計を動かして読む</h2><p>短針は緑、長針は朱色です。右半分は今の時に足し、左半分は次の時から引いてみましょう。</p>'+
 '<div class="fnClock"><div id="fnFace">'+dial(t)+'</div><div><label>時刻 <input id="fnTime" type="time" value="'+t.display+'" step="60"></label><input id="fnMinutes" type="range" min="0" max="59" value="'+t.m+'" aria-label="分"></div></div>'+
 '<div class="line middle">'+[0,5,10,15,20,25,30,35,40,45,50,55].map(n=>'<button class="chip '+(n===t.m?'on':'')+'" data-min="'+n+'" aria-pressed="'+(n===t.m)+'">'+n+'分</button>').join('')+'</div><div class="cardtext" id="fnReading">'+reading(t)+'</div>'+
 '<p class="fine">1分刻みで指定できます。時計の答えは12時間制の一例です。日付や昼夜は必要に応じて付けます。21〜29分の数は一の位から読みます。</p><details class="detail"><summary>1時から12時を聞き比べる</summary>'+chart(source.hours)+'</details></section>'
}
function updateClock(m){
 const val=$('#fnTime').value;if(!val)return;
 stop();
 let [h,n]=val.split(':').map(Number);if(m!=null)n=Number(m);
 minutes=60*h+n;
 const t=tell(minutes,source.hours,source.nums);
 $('#fnMinutes').value=n;$('#fnTime').value=t.display;$('#fnFace').innerHTML=dial(t);
 $('#fnReading').innerHTML=reading(t);
 for(const el of $$('#fnClock [data-min]')){
  el.setAttribute('aria-pressed',String(+el.dataset.min===n));el.classList.toggle('on',+el.dataset.min===n)
 }
 applyKana()
}
function nav(){
 return source.menu.map((s,i)=>tab(source.kind+'/'+i,(i+1)+'　'+s+(progress[i]?' ✓':''),i===current)).join('')
}
const count=()=>source.lessons.filter((_,i)=>progress[i]).length+' / '+source.lessons.length+' 場面を復習済み';
const caption=()=>progress[current]?'復習済みを取り消す':'この場面を復習済みにする';
function render(kind,i){
 source=window.MasriScenesData[kind];current=source.lessons[i]?i:0;x=source.lessons[current];
 for(const [w,pair] of Object.entries(source.ids))window.CairoAudio[w]??=pair;
 storage='masri.illustrated.'+kind+'.1';progress={};
 try{const saved=JSON.parse(localStorage.getItem(storage));if(saved&&typeof saved==='object')progress=saved}catch{}
 return layout()
}
function layout(){
 const {kind,label,intro,lessons}=source,q=x.quiz,talk=x.talk.map((c,i)=>form(c,i%2)),next=(current+1)%lessons.length;
 const extras=x.sections.map(([title,desc,items],i)=>'<details class="detail" '+(!i?'open':'')+'><summary>'+title+'</summary><p>'+desc+'</p>'+(items.every(c=>c.wg.length===1&&!c.change)?chart(items):items.map(c=>block(form(c))).join(''))+'</details>').join('');
 let ribbon=kind==='time'&&current===2?'<div class="timeline"><b>過去　min</b><b>今　dilwaʔti</b><b>未来　kamān</b></div>':kind==='islam'&&current===3?'<div class="timeline"><b>夜明け前の食事</b><b>夜明け</b><b>日没の食事</b></div>':'';

 const jump=(id,label)=>'<button class="textbtn" data-jump="'+id+'">'+label+'</button>';
 const time=kind==='time'&&current===0;
 return head('現地で話す',label,intro,link('catalog','教材目次','outline'))+
 '<div class="fnCourse stack"><div class="line" id="fnNav" aria-label="場面を選択">'+nav()+'</div>'+
 '<div class="columns"><div class="stack"><section class="panel study"><div class="over">場面 '+(current+1)+' / '+lessons.length+'</div><h2>'+x.title+'</h2><p>'+x.lead+'</p>'+
 '<div class="line">'+(time?jump('fnClock','時計を動かす'):'')+jump('fnNotes','表現と解説')+jump('fnPractice','練習')+'</div>'+
 '<div class="line middle fnPair">'+picker(0)+picker(1)+'</div><p class="fine">役ごとに声を選ぶと、話し手と聞き手に合わせて例文も変わります。上の「音声」で二人をまとめて切り替えられます。</p>'+
 '<p class="fine">「発音を聞く」で文全体を聞いてから、「分かち読み」で一語ずつ確認できます。文の音声がない場合は、同じ声の単語音声をつないで再生します。</p>'+
 talk.map((c,i)=>'<article class="fnTurn"><div class="over">'+esc(x.roles[i%2])+'</div>'+viewCard(c)+'</article>').join('')+
 memory(x.tip,'先生のヒント')+'</section>'+(time?clock():'')+
 '<section class="panel study" id="fnNotes"><h2>表現と解説</h2>'+readingButtons()+ribbon+extras+'</section>'+
 '<section id="fnPractice" class="panel study stack"><h2>耳で選ぶ</h2><p>'+q[1]+'</p>'+controls(talk[q[0]])+'<div class="line">'+q[2].map((s,i)=>'<button class="outline" data-pick="'+i+'">'+s+'</button>').join('')+'</div><div id="fnAnswer" aria-live="polite"></div>'+
 '<h2>自分で言う</h2><p>'+x.say[1]+'</p><details class="detail"><summary>言ってから答えを確認</summary>'+block(talk[x.say[0]])+'</details>'+
 '<div class="line"><button id="fnComplete" class="primary">'+caption()+'</button><span id="fnCount">'+count()+'</span></div></section>'+
 '<div class="line">'+(current?link(kind+'/'+(current-1),'前の場面','outline'):'')+link(kind+'/'+next,next?'次の場面　'+lessons[next].title:'最初の場面へ')+'</div></div>'+
 '<aside class="stack fnAside"><section class="panel sidebox"><img class="fnImage" src="'+kind+'-'+(x.image??current)+'.jpg" alt="'+esc(x.alt)+'"><h3>'+x.title+'</h3><p>'+x.lead+'</p></section><div class="panel sidebox stack">'+source.links+'</div></aside></div>'+
 '<div class="panel sidebox fnSources">'+source.sources+'</div></div>'
}
function refresh(){
 const details=$$('.fnCourse details').map(el=>el.open),answer=$('#fnAnswer')?.textContent||'';
 main.innerHTML=layout();
 $$('.fnCourse details').forEach((el,i)=>{el.open=details[i]});
 $('#fnAnswer').textContent=answer
}
document.addEventListener('click',e=>{
 const el=e.target.closest('.fnCourse button');if(!el||!main.contains(el))return;
 const d=el.dataset;
 if(d.jump){$('#'+d.jump)?.scrollIntoView({block:'start'});return}
 if(d.min!=null){updateClock(d.min);return}
 if(d.pick!=null){const q=x.quiz;$('#fnAnswer').textContent=+d.pick===q[3]?'正解です。'+q[4]:'もう一度、ゆっくり聞いてみましょう。';return}
 if(el.id==='fnComplete'){
  progress[current]=!progress[current];
  el.textContent=caption();$('#fnCount').textContent=count();$('#fnNav').innerHTML=nav();
  try{localStorage.setItem(storage,JSON.stringify(progress))}catch{toast('この端末では記録を保存できません。')}
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='fnMinutes')updateClock(e.target.value);
 if(e.target.id==='fnTime'&&e.target.value)updateClock()
});
return {render,refresh,choose,controls,note}
})();
