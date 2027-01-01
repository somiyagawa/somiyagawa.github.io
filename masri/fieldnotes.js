'use strict';
(()=>{
const {kind,lessons,hours,nums,ids}=window.FieldNotes;
const $=s=>document.querySelector(s);
const sayKeys=new Set(Object.keys(ids));
const pick=(c,keys)=>{let t=c.lat.replace(/[.?!,]/g,'');let sentence=[c.lat,t,t+'.',t+'?'].find(k=>keys.has(k)&&!(c.lat.endsWith('?')&&k.endsWith('.'))&&!(k.endsWith('?')&&!c.lat.endsWith('?')));if(sentence)return [sentence];let a=t.split(' ');return a.every(k=>keys.has(k))?a:[]};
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
function listen(c){
 const keys=pick(c,sayKeys);
 if(!keys.length)return '';
 const clips=keys.map(k=>ids[k]).join(' ');
 return '<div class="controls"><span class="muted">'+(keys.length>1?'分かち読み':c.wg.length>1?'文音声':'語音声')+'</span><button data-clips="'+clips+'">通常</button><button data-clips="'+clips+'" data-slow>低速</button></div>';
}
function term(a,l,g,audio=''){
 return '<span class="term"><bdi class="ar" dir="rtl" lang="ar-EG">'+a+'</bdi><bdi class="lat">'+l+'</bdi><span class="kana">'+Kana.html(l)+'</span><span class="gl">'+g+'</span>'+audio+'</span>'
}
function line(c){
 const l=c.lat.replace(/[.,?!]/g,'').split(' ');
 return '<div class="words" dir="rtl">'+c.ar.split(' ').map((a,i)=>term(a,l[i],c.wg[i])).join('')+'</div>'
}
const block=(c,role='')=>'<div class="'+(role?'say':'unit')+'"><div class="row"><span class="role">'+role+'</span>'+listen(c)+'</div>'+line(c)+'<p>'+c.ja+'</p></div>';
const chart=cs=>'<div class="mini">'+cs.map(c=>term(c.ar,c.lat,c.ja,listen(c))).join('')+'</div>';
let clip=null,trigger=null,seq=0;
function stop(){
 seq++;if(trigger)trigger.removeAttribute('aria-pressed');trigger=null;
 if(clip){clip.onended=clip.onerror=null;clip.pause();clip.removeAttribute('src');clip=null}
 window.MasriAudioFile.cancel();$('#status').textContent='';
}
async function play(b){
 const toggle=b===trigger;stop();if(toggle)return;
 const token=seq,queue=b.dataset.clips.split(' '),rate=b.hasAttribute('data-slow') ? 0.7 : 1;
 trigger=b;b.setAttribute('aria-pressed','true');
 const player=clip=new Audio();
 const fail=()=>{if(token===seq){stop();$('#status').textContent='音声を再生できませんでした。通信を確認し、もう一度押してください。'}};
 async function next(){
  if(token!==seq)return;
  if(!queue.length){stop();return}
  try{
   const url=await window.MasriAudioFile.get(queue.shift());
   if(token!==seq)return;
   player.src=url;player.preservesPitch=true;player.defaultPlaybackRate=player.playbackRate=rate;
   player.onended=next;player.onerror=fail;await player.play();
  }catch(e){fail()}
 }
 await next();
}
function dial(t){
 function point(n,r){const a=n*Math.PI/30;return [110+r*Math.sin(a),110-r*Math.cos(a)]}
 function hand(value,len,width,color){const [x,y]=point(value,len);return '<line x1="110" y1="110" x2="'+x+'" y2="'+y+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>'}
 let svg='<svg viewBox="0 0 220 220" role="img" aria-label="'+t.display+'"><circle cx="110" cy="110" r="106" fill="#f6faf6" stroke="#145b55" stroke-width="3"/>';
 if(t.m){let [x,y]=point(t.m,99);svg+='<path d="M110 110 L110 11 A99 99 0 0 '+(t.minus?0:1)+' '+x+' '+y+' Z" fill="'+(t.minus?'#f6dfc7':'#c5e8df')+'"/>'}
 for(let i=0;i<60;i++){let [x,y]=point(i,98);svg+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%5?1:2.3)+'" fill="#57827d"/>';if(i%5===0){let [x1,y1]=point(i,81);svg+='<text x="'+x1+'" y="'+(y1+5)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#143e3c">'+(i/5||12)+'</text>'}}
 return svg+hand((t.hr%12)*5+t.m/12,51,7,'#104740')+hand(t.m,72,4,'#b84e26')+'<circle cx="110" cy="110" r="5" fill="#104740"/></svg>'
}
function clock(){
 return '<section class="box" id="dial"><h2>時計を動かして読む</h2><p>短針は緑、長針は朱色です。右半分は今の時に足し、左半分は次の時から引いてみましょう。</p><div class="clock"><div id="face"></div><div><label class="timepick">時刻 <input id="time" type="time" value="06:45" step="60"></label><input id="slider" type="range" min="0" max="59" value="45" aria-label="分"><div class="timeval" id="readout"></div><div id="reading"></div></div></div><div class="choices">'+[0,5,10,15,20,25,30,35,40,45,50,55].map(n=>'<button data-min="'+n+'">'+n+'分</button>').join('')+'</div><p class="muted">1分刻みで指定できます。時計の答えは12時間制の一例です。日付や昼夜は必要に応じて付けます。21〜29分の数は一の位から読みます。</p><details><summary>1時から12時を聞き比べる</summary>'+chart(hours)+'</details></section>'
}
function clockAudio(t){
 const entire=listen(t);
 if(entire)return entire;
 // Isolate the numbers for practice. Never pass off a missing conjunction as a full reading.
 const words=t.lat.split(' ');
 const chunk=(parts,label)=>'<div><b>'+label+'</b>'+listen({lat:parts.join(' '),wg:parts})+'</div>';
 const hour=words.slice(0,2),minute=words.slice(2);
 const link=minute[0].match(/^(wi?-)/);
 if(!link)return '';
 minute[0]=minute[0].slice(link[0].length);
 return '<p class="muted">部分練習です。時と分を別々に聞いて、間に <bdi>'+link[0]+'</bdi> を自分で入れてください。</p><div class="row">'+chunk(hour,'時だけ')+chunk(minute,'分だけ')+'</div>';
}
function updateClock(m){
 stop();const val=$('#time').value;if(!val)return;
 let [h,n]=val.split(':').map(Number);if(m!=null)n=Number(m);
 const t=tell(60*h+n,hours,nums);
 $('#slider').value=n;$('#time').value=t.display;$('#face').innerHTML=dial(t);
 $('#readout').textContent=t.ja;$('#reading').innerHTML=line(t)+clockAudio(t);
 for(const el of document.querySelectorAll('[data-min]'))el.setAttribute('aria-pressed',String(+el.dataset.min===n))
}
let current=0,progress={};const storage='masri.illustrated.'+kind+'.1';
try{progress=JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch{}
function reflect(){
 for(const el of document.querySelectorAll('nav a')){const n=+el.dataset.scene;el.querySelector('span').textContent=progress[n]?' ✓':'';if(n===current)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')}
 $('#complete').textContent=progress[current]?'復習済みを取り消す':'この場面を復習済みにする';
 $('#count').textContent=lessons.filter((_,i)=>progress[i]).length+' / '+lessons.length+' 場面を復習済み'
}
const nav=['one','two','three','four','five'].slice(0,lessons.length);
function render(){
 stop();current=Math.max(0,nav.indexOf(location.hash.slice(1)));const x=lessons[current],q=x.quiz;
 let extras=x.sections.map(([title,intro,items],i)=>'<details class="box" id="unit'+i+'" '+(i===0?'open':'')+'><summary>'+title+'</summary><p>'+intro+'</p>'+(items.every(c=>c.wg.length===1)?chart(items):items.map(c=>block(c)).join(''))+'</details>').join('');
 let ribbon=kind==='time'&&current===2?'<div class="timeline"><b>過去　min</b><b>今　dilwaʔti</b><b>未来　kamān</b></div>':kind==='islam'&&current===3?'<div class="timeline"><b>夜明け前の食事</b><b>夜明け</b><b>日没の食事</b></div>':'';

 $('#stage').innerHTML='<section class="scene"><img src="'+kind+'-'+(x.image??current)+'.jpg" width="528" height="'+(kind==='time'?352:396)+'" alt="'+x.alt+'"><div><div class="over">場面 '+(current+1)+' / '+lessons.length+'</div><h2>'+x.title+'</h2><p>'+x.lead+'</p><div class="tinynav"><a href="#dialog" data-jump="dialog">会話</a>'+(kind==='time'&&!current?'<a href="#dial" data-jump="dial">時計を動かす</a>':'')+'<a href="#notes" data-jump="notes">表現と解説</a><a href="#practice" data-jump="practice">練習</a></div></div></section>'+
 '<section id="dialog"><h2>会話を聞く</h2><p class="muted">右から左へ。各語は上からアラビア文字・翻字・発音カナ・日本語の順です。</p>'+x.talk.map((c,i)=>block(c,x.roles[i%2])).join('')+'<div class="tip"><strong>覚え方</strong>'+x.tip+'</div></section>'+
 (kind==='time'&&!current?clock():'')+
 '<section id="notes"><h2>表現と解説</h2>'+ribbon+extras+'</section>'+
 '<section id="practice" class="box quiz"><h2>耳で選ぶ</h2><p>'+q[1]+'</p>'+listen(x.talk[q[0]])+'<div class="choices">'+q[2].map((s,i)=>'<button data-pick="'+i+'">'+s+'</button>').join('')+'</div><div class="answer" id="answer" aria-live="polite"></div><h2>自分で言う</h2><p>'+x.say[1]+'</p><details><summary>言ってから答えを確認</summary>'+block(x.talk[x.say[0]])+'</details></section>'+
 '<div class="row"><button id="complete" class="primary"></button><span class="done" id="count"></span></div><div class="links"><a href="#dialog" data-jump="dialog">会話を復習</a><a href="#'+nav[(current+1)%lessons.length]+'">'+(current===lessons.length-1?'最初の場面':lessons[current+1].title)+'</a></div>';
 if($('#time'))updateClock();
 reflect()
}
document.addEventListener('click',e=>{
 let el=e.target.closest('button,a');if(!el)return;const d=el.dataset;
 if(d.jump){e.preventDefault();$('#'+d.jump).scrollIntoView();return}
 if(d.clips){play(el);return}
 if(d.min!=null){updateClock(d.min);return}
 if(d.pick!=null){const q=lessons[current].quiz;$('#answer').textContent=+d.pick===q[3]?'正解です。'+q[4]:'もう一度、低速で聞いてみましょう。';return}
 if(el.id==='complete'){progress[current]=!progress[current];reflect();try{localStorage.setItem(storage,JSON.stringify(progress))}catch{$('#status').textContent='この端末では記録を保存できません。'}}
});
document.addEventListener('input',e=>{if(e.target.id==='slider')updateClock(e.target.value);if(e.target.id==='time'&&e.target.value)updateClock()});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);$('#stage').focus({preventScroll:true})});
window.addEventListener('pagehide',stop);render();
})();