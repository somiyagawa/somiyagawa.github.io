/* Masri game: reuses existing lesson IDs, annotated cards and Cairo sound controls. */
'use strict';
const Quest=(()=>{
 const KEY='masri.quest.v1';
 const zones=[
  {id:'basic',title:'カイロの街角',mission:'あいさつと日常会話',image:'cairo.webp',color:'#b8663b',x:0,z:13,person:'街の案内役'},
  {id:'coptic',title:'教会・修道院',mission:'訪問・閲覧の相談',image:'spot5.webp',color:'#8261ab',x:13,z:0,person:'訪問受付役'},
  {id:'dig',title:'発掘調査区',mission:'出土文字資料の判読',image:'met-09.184.707-b.jpg',color:'#b7833d',x:0,z:-13,person:'発掘調査員役'},
  {id:'nubia',title:'ヌビア調査室',mission:'聞き取り・調査協力',image:'aswan.webp',color:'#317f99',x:-13,z:0,person:'調査協力者役'},
  {id:'travel',title:'旅の案内所',mission:'切符・道案内・移動',image:'spot3.webp',color:'#327f70',x:13,z:13,person:'交通案内役'}
 ];
 let book={best:{},stamps:{},weak:{},rounds:0,protagonist:'male'};
 try{let v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object'){for(const k of ['best','stamps','weak'])if(v[k]&&typeof v[k]==='object'&&!Array.isArray(v[k]))book[k]=v[k];if(Number.isSafeInteger(v.rounds)&&v.rounds>=0)book.rounds=v.rounds;if(['male','female'].includes(v.protagonist))book.protagonist=v.protagonist}}catch{}
 let round=null,screen='menu',mode='mixed',persisted=true;
 const safeStore=()=>{try{localStorage.setItem(KEY,JSON.stringify(book))}catch{persisted=false}};
 const setProtagonist=p=>{if(['male','female'].includes(p)){book.protagonist=p;safeStore()}};
 const actorLabel=()=>book.protagonist==='female'?'女性調査者':'男性調査者';
 const zone=z=>zones.find(x=>x.id===z);
 const norm=s=>String(s??'').normalize('NFC').replace(/[\s。、！？؟?!،,.]/g,'');
 const pool=(z='mixed')=>phrases.filter(c=>c.wg?.length&&c.ar&&c.ja&&c.lat&&window.CairoAudio?.[c.lat]?.length===2&&(z==='mixed'||(z==='basic'?c.group<8:z==='nubia'?c.group>=8&&c.group<=10:less[c.group]?.series===z)));
 function unique(arr){const seenAr=new Set(),seenJa=new Set();return arr.filter(c=>{const a=norm(c.ar),j=norm(c.ja);if(seenAr.has(a)||seenJa.has(j))return false;seenAr.add(a);seenJa.add(j);return true})}
 function questions(z,n=8,retry=null,kind='mixed',adventure=false){
  const all=pool(z),base=adventure&&['dig','coptic','travel'].includes(z)?all.filter(c=>book.protagonist==='female'?c.protagonist==='female':!c.protagonist):all, priority=c=>Math.min(20,Math.max(0,Number(book.weak[c.id])||0));
  const list=retry?retry.map(id=>base.find(c=>c.id===id)).filter(Boolean):mix(base).sort((a,b)=>priority(b)-priority(a));
  return unique(list).slice(0,n).map((c,i)=>{
   const local=base.filter(x=>x.group===c.group&&x.id!==c.id);
   const options=unique([c,...mix(local),...mix(base)]).slice(0,4);
   return {c,kind:kind==='mixed'?(i%2?'recall':'listen'):kind,options:mix(options),choice:null,hint:false};
  }).filter(q=>q.options.length>=3)
 }
 const action=(act,label,cls='qBtn',attr='')=>`<button class="${cls}" data-act="quest" data-qact="${act}" ${attr}>${label}</button>`;
 const locLabel=z=>zone(z)?.title||'全場面';
 const hear=c=>controls(c).replace(/aria-label="[^"]*"/g,(m)=>m.includes('ゆっくり')?'aria-label="問題音声・低速"':'aria-label="問題音声・通常"');
 function start(z,adventure=false,retry=null){
  const qs=questions(z,adventure?4:8,retry,adventure?'mixed':mode,adventure);
  if(!qs.length)return;
  round={z,adventure,protagonist:book.protagonist,qs,at:0,score:0,correct:0,combo:0,bestCombo:0,miss:[],finished:false};
  screen='play';
 }
 function choose(id){
  const q=round?.qs[round.at];if(!q||q.choice!==null||!q.options.some(c=>c.id===id))return;
  q.choice=id; const ok=id===q.c.id;
  if(ok&&!q.hint){round.correct++;round.combo++;round.bestCombo=Math.max(round.bestCombo,round.combo);round.score+=100+Math.min(5,round.combo-1)*20;book.weak[q.c.id]=Math.max(0,(Number(book.weak[q.c.id])||0)-1)}
  else{round.combo=0;round.miss.push(q.c.id);book.weak[q.c.id]=Math.min(20,Math.max(0,Number(book.weak[q.c.id])||0)+1)}
  safeStore();
 }
 function finish(){
  if(!round||round.finished)return;
  round.finished=true;book.rounds++;const key=(round.adventure?'adventure:':'quiz:')+round.z;
  book.best[key]=Math.max(Number(book.best[key])||0,round.score);
  if(round.adventure&&round.qs.length===4&&round.correct>=3)book.stamps[round.z]=true;
  safeStore();screen='result';
 }
 function next(){if(!round||round.qs[round.at].choice===null)return;if(round.at+1>=round.qs.length)finish();else round.at++}
 function characterChoice(){return `<div class="qHeading"><h2>主人公を選ぶ</h2><div class="qModes" aria-label="主人公">${[['male','男性調査者'],['female','女性調査者']].map(([p,l])=>action('protagonist',l,'qMode '+(book.protagonist===p?'current':''),`data-protagonist="${p}" aria-pressed="${book.protagonist===p}"`)).join('')}</div></div><p>一人称視点の調査者役です。学習記録は共通。女性調査者を選ぶと発掘区・教会と修道院・旅の案内所の冒険で女性の自己表現と女性に向けた発話を練習します。他の2区の既存表現は元の文法上の性を保ちます。${book.protagonist==='female'?' <a class="textbtn" href="#talk/78">女性調査者の発掘会話へ</a> <a class="textbtn" href="#talk/80">女性調査者の修道院会話へ</a> <a class="textbtn" href="#talk/81">女性調査者の旅行会話へ</a>':''}</p>`}
 function menu(){
  return `<div class="questShell"><section class="qHero"><div><span class="qTiny">MASRI / FIELD MISSIONS</span><h1>言葉でエジプトを旅する</h1><p>1回8問。聞く、声に出す、選ぶ。苦手な表現が次の冒険に戻ってきます。</p><div class="qFlex">${action('start','今すぐ8問','qBtn gold','data-z="mixed"')}${action('adventure','3D アドベンチャー','qBtn glass')}</div></div><div class="qMedal"><small>探索スタンプ</small><strong>${zones.filter(z=>book.stamps[z.id]).length}<span> / 5</span></strong><small>完了ラウンド ${book.rounds}</small></div></section>
   ${characterChoice()}<div class="qHeading"><h2>トレーニングを選ぶ</h2><div class="qModes" aria-label="出題形式">${[['mixed','ミックス'],['listen','聞き取り'],['recall','発話・想起']].map(([m,l])=>action('mode',l,'qMode '+(mode===m?'current':''),`data-mode="${m}" aria-pressed="${mode===m}"`)).join('')}</div></div>
   <div class="qZones">${zones.map(z=>`<button class="qZone" data-act="quest" data-qact="start" data-z="${z.id}" style="--zone:${z.color}"><img src="assets/${z.image}" alt=""><div><small>${z.mission}</small><h3>${z.title}</h3><span>${pool(z.id).length} 表現・ベスト ${Number(book.best['quiz:'+z.id])||0} 点</span></div></button>`).join('')}</div>
   <div class="qFoot">カイロ口語の既存教材を出題。ノビーン語調査室の練習言語もエジプト・アラビア語です。何問でも自分のペースで休めます。${persisted?'':' この端末でゲーム記録を保存できません。'}</div></div>`
 }
 function playScreen(){
  const r=round,q=r.qs[r.at],c=q.c,answered=q.choice!==null,correct=q.choice===c.id;
  return `<div class="questShell"><div class="qTop"><div><span class="qTiny">${r.adventure?'ADVENTURE':'TRAINING'} / ${locLabel(r.z)}${r.adventure?' / '+(r.protagonist==='female'?'女性調査者':'男性調査者'):''}</span><h1>${r.adventure?zone(r.z).person+'との会話':'フィールド・チャレンジ'}</h1></div>${action(r.adventure?'adventure':'menu','中断して戻る','qBtn light')}</div>
   <div class="qStats"><div><small>問題</small><b>${r.at+1} / ${r.qs.length}</b></div><div><small>得点</small><b>${r.score}</b></div><div><small>連続正解</small><b>${r.combo}</b></div></div><div class="qProgress" role="progressbar" aria-label="問題進行" aria-valuemin="0" aria-valuemax="${r.qs.length}" aria-valuenow="${r.at+(answered?1:0)}"><i style="width:${100*(r.at+(answered?1:0))/r.qs.length}%"></i></div>
   <section class="qQuestion" aria-live="polite"><span class="qTiny">${q.kind==='listen'?'LISTEN / 聞き取り':'SPEAK / 能動想起'}${c.protagonist==='female'?' / '+(c.speaker==='researcher'?'女性調査者の発話':'担当者から女性調査者への発話'):''}</span>
   ${q.kind==='listen'?'<h2>音声の意味を選んでください</h2>'+hear(c):'<h2>'+esc(c.ja)+'</h2><p>まず自分の声でカイロ口語を言ってみてから、答えを選びましょう。</p>'}
   ${!answered?'<div class="qOptions">'+q.options.map(x=>action('choose',q.kind==='listen'?esc(x.ja):`<bdi lang="ar-EG" dir="rtl">${esc(x.ar)}</bdi>`,'qChoice',`data-id="${x.id}"`)).join('')+'</div>'+(!q.hint?action('hint','ヒントを見る','qBtn light'):('<div class="qHint">'+(q.kind==='recall'?controls(c):`<bdi lang="ar-EG" dir="rtl">${esc(c.ar)}</bdi>`)+ '<small>ヒントを使った問題は復習に入ります。</small></div>')):`<div class="qFeedback ${correct?'good':'again'}"><strong>${correct?(q.hint?'正解・ヒントあり':'正解！'):'次は言えるようにしよう'}</strong><p>${esc(c.ja)}</p>${lineWords(c,'exwords',true)}${q.kind==='recall'?controls(c):''}<p class="qMemo">${esc(c.memo||c.note||'音声を聞き、声に出してもう一度確認しましょう。')}</p><div class="qFlex">${action('next',r.at===r.qs.length-1?'結果を見る':'次の問題','qBtn gold')}<a class="qBtn light" href="#lesson/${c.group}/${c.id.split('-')[1]}">元のカード</a></div></div>`}</section></div>`
 }
 function result(){
  const r=round,stamp=r.adventure&&r.qs.length===4&&r.correct>=3;
  return `<div class="questShell"><section class="qResult"><div class="qTiny">MISSION COMPLETE</div><h1>${stamp?'探索スタンプ獲得！':'ラウンド終了'}</h1><p>${locLabel(r.z)}・ヒントなし初回正解 ${r.correct} / ${r.qs.length}</p><div class="qScore">${r.score}<small>点</small></div><p>最高コンボ ${r.bestCombo}　・　復習対象 ${r.miss.length} 問</p>${r.adventure&&!stamp&&r.qs.length===4?'<p>4問中3問をヒントなしで正解するとスタンプを獲得します。</p>':''}<div class="qFlex">${r.miss.length?action('retry','苦手な問題をもう一度','qBtn gold'):''}${action(r.adventure?'adventure':'menu',r.adventure?'3Dの街へ戻る':'ゲームを選ぶ','qBtn gold')}</div></section>
 ${r.miss.length?`<section class="qReview"><h2>復習ノート</h2>${r.miss.map(id=>{const c=get(id);return `<div>${lineWords(c,'exwords',true)}<p>${esc(c.ja)}</p>${controls(c)}</div>`}).join('')}</section>`:''}</div>`
 }
 function adventureScreen(){
  const n=zones.filter(z=>book.stamps[z.id]).length;
  return `<div class="questShell"><div class="qTop"><div><span class="qTiny">MASRI / 3D ADVENTURE</span><h1>エジプト・フィールドキャンパス</h1><p>架空の練習街区を歩いて、5人の案内役との会話に挑戦。</p></div>${action('menu','ゲーム一覧','qBtn light')}</div>
  ${characterChoice()}<div class="q3D"><canvas id="masriWorld" width="960" height="540" tabindex="0" aria-label="3D練習街区。WASDまたは矢印キーで移動、Eで会話"></canvas><div class="qWorldHud"><div><span>${actorLabel()}・探索スタンプ</span><b>${n} / 5</b></div><div id="qCompass">北</div></div><div id="qNear" class="qNear">目印に近づいて会話</div><div class="qInteraction">${action('interact','会話する（E）','qBtn gold','id="qInteract" disabled')}</div><canvas id="qMap" width="154" height="154" aria-label="練習街区の地図"></canvas></div>
  <div class="qControlPanel"><div class="qDpad" aria-label="移動操作"><button data-move="forward" aria-label="前へ">▲</button><button data-move="left" aria-label="左へ">◀</button><button data-move="back" aria-label="後ろへ">▼</button><button data-move="right" aria-label="右へ">▶</button></div><div class="qTurn"><button data-move="turnL">⟲ 左を向く</button><button data-move="turnR">⟳ 右を向く</button></div><p>WASD：移動　← →：旋回　↑ ↓：前後　E：会話<br>スマートフォンではボタンで操作できます。</p></div>
  <div class="qHeading"><h2>ミッション地図</h2><small>3D操作なしでも挑戦できます。</small></div><div class="qDestinations">${zones.map((z,i)=>action('visit',`<span style="background:${z.color}">${i+1}</span><span><b>${z.title}</b><small>${z.mission}</small></span><strong>${book.stamps[z.id]?'✓':'挑戦'}</strong>`,'qDestination',`data-z="${z.id}"`)).join('')}</div><div class="qFoot">場所・人物は架空の練習用。実際の施設・訪問条件・地理を示すものではありません。音声は既存のカイロ口語教材です。</div></div>`
 }
 function render(){return screen==='play'&&round?playScreen():screen==='result'&&round?result():screen==='adventure'?adventureScreen():menu()}
 function refresh(){stop();World.stop();main.innerHTML=render();applyKana();if(screen==='adventure')World.mount();else main.querySelector('h1')?.scrollIntoView({block:'start'});}
 function act(b){
  const a=b.dataset.qact,z=b.dataset.z;
  if(a==='menu'){screen='menu';round=null}
  else if(a==='protagonist'){setProtagonist(b.dataset.protagonist)}
  else if(a==='mode'){if(['mixed','listen','recall'].includes(b.dataset.mode))mode=b.dataset.mode}
  else if(a==='adventure'){screen='adventure';round=null}
  else if(a==='start'){if(z==='mixed'||zone(z))start(z)}
  else if(a==='visit'){if(zone(z))start(z,true)}
  else if(a==='interact'){const near=World.nearest();if(near)start(near.id,true);else return}
  else if(a==='choose'){choose(b.dataset.id)}
  else if(a==='hint'){const q=round?.qs[round.at];if(q&&q.choice===null)q.hint=true}
  else if(a==='next'){next()}
  else if(a==='retry'){if(round?.miss.length)start(round.z,round.adventure,[...round.miss])}
  refresh()
 }
 return {zones,render,act,open(adventure=false){screen=adventure?'adventure':'menu';round=null;return render()},mount(){if(screen==='adventure')World.mount()},leave(){World.stop()},test:{pool,questions,start,choose,next,finish,setProtagonist,get round(){return round},get book(){return book}}};
})();
/* Perspective-projected 3D geometry, all coordinates are fictional. No external assets or tracking. */
const World=(()=>{
 const pos={x:0,z:0,yaw:0},faces=[],obstacles=[],keys=new Set();
 let frame=0,last=0,clean=[],canvas=null,ctx=null,map=null,near=null;
 const V=(x,y,z)=>({x,y,z});
 const poly=(vs,color,stroke=null)=>faces.push({vs,color,stroke});
 const shade=(c,k)=>{const n=parseInt(c.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(Math.min(255,v*k)).toString(16).padStart(2,'0')).join('')};
 function box(x,z,w,d,h,col,y=0,solid=false){
  let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h;
  poly([V(a,t,c),V(b,t,c),V(b,t,e),V(a,t,e)],shade(col,1.13));
  poly([V(a,y,c),V(b,y,c),V(b,t,c),V(a,t,c)],shade(col,.77));
  poly([V(b,y,c),V(b,y,e),V(b,t,e),V(b,t,c)],shade(col,.88));
  poly([V(b,y,e),V(a,y,e),V(a,t,e),V(b,t,e)],col);
  poly([V(a,y,e),V(a,y,c),V(a,t,c),V(a,t,e)],shade(col,.95));
  if(solid)obstacles.push([a-.35,b+.35,c-.35,e+.35]);
 }
 function roof(x,z,w,d,y,h,col){let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;poly([V(a,y,c),V(b,y,c),V(x,y+h,z)],shade(col,.8));poly([V(b,y,c),V(b,y,e),V(x,y+h,z)],col);poly([V(b,y,e),V(a,y,e),V(x,y+h,z)],shade(col,1.1));poly([V(a,y,e),V(a,y,c),V(x,y+h,z)],shade(col,.92))}
 function palm(x,z,h=4){box(x,z,.28,.28,h,'#94734b',0,true);for(let i=0;i<9;i++){const a=i*Math.PI*2/9; const dx=Math.sin(a),dz=Math.cos(a);poly([V(x,h,z),V(x+dx*.95-dz*.32,h+.42,z+dz*.95+dx*.32),V(x+dx*2.5,h-.65,z+dz*2.5),V(x+dx*.95+dz*.32,h+.42,z+dz*.95-dx*.32)],i%2?'#467956':'#609663')}}
 function marker(z,i){box(z.x,z.z,1.2,1.2,.18,'#d8b679');box(z.x,z.z,.65,.4,1.05,z.color,.18);box(z.x,z.z,.43,.38,.45,'#d6a67c',1.23);box(z.x,z.z,.52,.45,.15,'#483b32',1.64);box(z.x-.45,z.z,.18,.25,.72,z.color,.44);box(z.x+.45,z.z,.18,.25,.72,z.color,.44);box(z.x-.19,z.z,.24,.25,.58,'#374d52',0.15);box(z.x+.19,z.z,.24,.25,.58,'#374d52',0.15)}
 function make(){if(faces.length)return;
  // Large ground is composed of near-field tiles for stable perspective occlusion.
  for(let x=-24;x<24;x+=4)for(let z=-24;z<24;z+=4){const path=Math.abs(x+2)<4||Math.abs(z+2)<4;poly([V(x,0,z),V(x+4,0,z),V(x+4,0,z+4),V(x,0,z+4)],path?((x+z)%8?'#cab58f':'#d7c39d'):((x+z)%8?'#e1c69b':'#dfc399'))}
  // Street facades, striped awnings and shutters.
  for(let x of [-17,-9,3,11,19]){box(x,20,6,5,4.3,'#d7a97b',0,true);box(x,20,6.3,5.3,.34,'#ac7955',4.3);box(x,17.46,1.2,.06,2.35,'#664d42');box(x,17.37,1.5,.12,.15,'#edc69d',2.35);box(x-.46,17.39,.07,.05,2.1,'#9b795d',.05);box(x+.46,17.39,.07,.05,2.1,'#9b795d',.05);for(let a of [-1.8,1.8]){box(x+a,17.42,.85,.08,1.1,'#467b80',2.65);box(x+a,17.32,1.1,.26,.14,'#9a7558',2.55);box(x+a,17.34,.06,.1,1.1,'#bba27b',2.65);box(x+a,17.34,.86,.1,.055,'#bba27b',3.2)}}
  // Church school: symbolic, not a reconstruction of a real church.
  box(20,0,6,8,5,'#ead7b3',0,true);roof(20,0,6.4,8.2,5,2,'#9c6754');box(20,-4.5,2.1,2.1,7,'#e9cb9e',0,true);roof(20,-4.5,2.3,2.3,7,1.4,'#926c53');box(20,-4.5,.17,.17,1.1,'#795a48',8.4);box(20,-4.5,.85,.17,.17,'#795a48',9);box(16.95,0,.1,2.0,3.0,'#765a46');for(let z of [-2.6,2.6])box(16.9,z,.09,.85,1.7,'#397f95',2.25);
  // Excavation demonstration yard with low stepped wall, trench and worktable.
  for(let x of [-5,0,5]){box(x,-20,4.7,2.2,1.55,'#bb9872',0,true);box(x,-20,4.75,2.3,.16,'#d5b58a',1.55)}
  for(let z of [-17,-15]){box(5,z,3,.3,.45,'#b59467');box(-5,z,3,.3,.45,'#b59467')};box(-5,-16,2,1,.76,'#805f42',0,true);box(-5,-16,2.2,1.2,.12,'#b99b6d',.75);
  // Nubian-inspired painted study building, generic forms.
  box(-20,0,6,8,3.6,'#f2e3bf',0,true);box(-20,0,6.25,8.25,.28,'#52a6a4',3.6);box(-16.94,0,.09,1.6,2.25,'#347c88');for(let z of [-2.5,2.5]){box(-16.9,z,.10,.95,.95,'#428eaa',1.55);box(-16.83,z,.15,1.17,.14,'#d69c42',1.47)}
  box(-20,-9,5,4,2.9,'#e7b57d',0,true);box(-20,9,5,4,2.9,'#e4cf97',0,true);
  // Travel kiosk and awning, wayfinding plaza.
  box(18,13,3.6,4,2.65,'#3a8076',0,true);box(18,13,4,4.4,.18,'#eec27b',2.65);box(16.12,13,.06,2,1.3,'#203e46',.86);box(15.6,13,.9,3.4,.14,'#bd613b',2.32);box(16,11.4,.1,.1,2.3,'#94764b');box(16,14.6,.1,.1,2.3,'#94764b');
  for(const [x,z] of [[-8,8],[8,8],[-8,-8],[8,-8],[-15,11],[15,-10]])palm(x,z,3.6+(Math.abs(x)%4)*.3);
  for(const [x,z] of [[-7,2],[7,-2],[2,-7],[-2,7]]){box(x,z,1.2,1.2,.22,'#b48e69');box(x,z,.17,.17,2.9,'#4e5454');box(x,z,.48,.48,.45,'#ffe4a5',2.8);roof(x,z,.6,.6,3.25,.27,'#3f5354')}
  Quest.zones.forEach(marker);
 }
 function cam(v){let dx=v.x-pos.x,dz=v.z-pos.z,s=Math.sin(pos.yaw),c=Math.cos(pos.yaw);return {x:dx*c-dz*s,y:v.y-2.1,z:dx*s+dz*c}}
 function clip(vs){const out=[];for(let i=0;i<vs.length;i++){let a=vs[i],b=vs[(i+1)%vs.length];if(a.z>=.25)out.push(a);if((a.z>=.25)!==(b.z>=.25)){let t=(.25-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:.25})}}return out}
 function draw(){
  if(!ctx)return;let w=canvas.width,h=canvas.height,f=w*.66,hy=h*.46;
  const sky=ctx.createLinearGradient(0,0,0,hy);sky.addColorStop(0,'#599fb8');sky.addColorStop(1,'#d8e9da');ctx.fillStyle=sky;ctx.fillRect(0,0,w,hy);ctx.fillStyle='#e0c297';ctx.fillRect(0,hy,w,h-hy);
  ctx.fillStyle='#ffedbb';ctx.beginPath();ctx.arc(w*.83,h*.14, h*.055,0,Math.PI*2);ctx.fill();
  const visible=faces.map(face=>({face,v:clip(face.vs.map(cam))})).filter(x=>x.v.length>=3).map(o=>({...o,depth:o.v.reduce((a,v)=>a+v.z,0)/o.v.length})).sort((a,b)=>b.depth-a.depth);
  for(const {face,v} of visible){ctx.beginPath();v.forEach((p,i)=>{let x=w/2+p.x*f/p.z,y=hy-p.y*f/p.z;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.fillStyle=face.color;ctx.fill();if(face.stroke){ctx.strokeStyle=face.stroke;ctx.stroke()}}
  // Overhead mission markers with numeric badges.
  for(const [i,z] of Quest.zones.entries()){const p=cam(V(z.x,2.65,z.z));if(p.z<.5||p.z>28)continue;let x=w/2+p.x*f/p.z,y=hy-p.y*f/p.z;if(x<20||x>w-20||y<20||y>h-20)continue;let size=Math.min(26,Math.max(13,34/p.z));ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=z.color;ctx.fill();ctx.strokeStyle='#fff3d7';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='white';ctx.font='bold '+Math.round(size*1.15)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(i+1),x,y)}
  ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(w/2-8,hy);ctx.lineTo(w/2+8,hy);ctx.moveTo(w/2,hy-8);ctx.lineTo(w/2,hy+8);ctx.stroke();
 }
 const nearest=()=>Quest.zones.find(z=>Math.hypot(z.x-pos.x,z.z-pos.z)<2.7)||null;
 function drawMap(){if(!map)return;const c=map.getContext('2d'),w=map.width,scale=w/42,point=(x,z)=>[w/2+x*scale,w/2-z*scale];c.clearRect(0,0,w,w);c.fillStyle='#173741';c.fillRect(0,0,w,w);c.strokeStyle='#42616a';c.lineWidth=8;c.beginPath();c.moveTo(w/2,3);c.lineTo(w/2,w-3);c.moveTo(3,w/2);c.lineTo(w-3,w/2);c.stroke();
  for(const [i,z] of Quest.zones.entries()){const [x,y]=point(z.x,z.z);c.fillStyle=z.color;c.beginPath();c.arc(x,y,9,0,6.3);c.fill();c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='white';c.fillText(String(i+1),x,y)}
  const [x,y]=point(pos.x,pos.z);c.fillStyle='#ffeea9';c.beginPath();c.moveTo(x+Math.sin(pos.yaw)*9,y-Math.cos(pos.yaw)*9);c.lineTo(x+Math.sin(pos.yaw+2.5)*6,y-Math.cos(pos.yaw+2.5)*6);c.lineTo(x+Math.sin(pos.yaw-2.5)*6,y-Math.cos(pos.yaw-2.5)*6);c.closePath();c.fill();
 }
 function valid(x,z){return Math.abs(x)<21.5&&Math.abs(z)<21.5&&!obstacles.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)}
 function update(t){if(!canvas?.isConnected){stop();return}let dt=Math.min(.05,(t-last)/1000||.016);last=t;let speed=5*dt,turn=1.85*dt;
  if(keys.has('turnL'))pos.yaw-=turn;if(keys.has('turnR'))pos.yaw+=turn;
  let f=Number(keys.has('forward'))-Number(keys.has('back')),s=Number(keys.has('right'))-Number(keys.has('left'));if(f&&s){f*=.707;s*=.707}
  let dx=(f*Math.sin(pos.yaw)+s*Math.cos(pos.yaw))*speed,dz=(f*Math.cos(pos.yaw)-s*Math.sin(pos.yaw))*speed;
  if(valid(pos.x+dx,pos.z))pos.x+=dx;if(valid(pos.x,pos.z+dz))pos.z+=dz;
  draw();drawMap();const n=nearest(),el=document.getElementById('qNear'),inter=document.getElementById('qInteract');if(el&&inter){if(n!==near||!el.dataset.ready){el.dataset.ready='1';el.textContent=n?n.title+'・'+n.person:'目印に近づいて会話';inter.disabled=!n;near=n}}
  let d=document.getElementById('qCompass');if(d)d.textContent=['北','東','南','西'][((Math.round(pos.yaw/(Math.PI/2))%4)+4)%4];frame=requestAnimationFrame(update);
 }
 const mapping={w:'forward',ArrowUp:'forward',s:'back',ArrowDown:'back',a:'left',d:'right',ArrowLeft:'turnL',ArrowRight:'turnR'};
 function mount(){stop();make();canvas=document.getElementById('masriWorld');map=document.getElementById('qMap');ctx=canvas?.getContext('2d');if(!ctx)return;
  const on=(el,ev,fn,opts)=>{el.addEventListener(ev,fn,opts);clean.push(()=>el.removeEventListener(ev,fn,opts))};
  on(window,'keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)||document.querySelector('dialog[open]'))return;const k=mapping[e.key]||mapping[e.key.toLowerCase()];if(k){e.preventDefault();keys.add(k)}else if(e.key.toLowerCase()==='e'&&nearest()){e.preventDefault();document.getElementById('qInteract')?.click()}});
  on(window,'keyup',e=>{const k=mapping[e.key]||mapping[e.key.toLowerCase()];if(k)keys.delete(k)});on(window,'blur',()=>keys.clear());
  for(const b of document.querySelectorAll('[data-move]')){on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);keys.add(b.dataset.move)});for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(b,ev,()=>keys.delete(b.dataset.move));on(b,'keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.add(b.dataset.move)}});on(b,'keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.delete(b.dataset.move)}})}
  last=performance.now();near=null;frame=requestAnimationFrame(update)
 }
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;keys.clear();clean.forEach(fn=>fn());clean=[];canvas=ctx=map=null;near=null}
 return {mount,stop,nearest,test:{pos,valid,cam,clip,make,faces,obstacles}};
})();
