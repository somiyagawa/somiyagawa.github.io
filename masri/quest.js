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
  ${characterChoice()}<div class="q3D"><canvas id="masriWorld" width="960" height="540" tabindex="0" aria-label="3D練習街区。WASDまたは矢印キーで移動、Eで会話"></canvas><div class="qWorldHud"><div><span>${actorLabel()}・探索スタンプ</span><b>${n} / 5</b></div><div><span id="qRenderMode">描画モード</span><b id="qCompass">北</b></div></div><div id="qNear" class="qNear">目印に近づいて会話</div><div class="qInteraction">${action('interact','会話する（E）','qBtn gold','id="qInteract" disabled')}</div><canvas id="qMap" width="154" height="154" aria-label="練習街区の地図"></canvas></div>
  <div class="qControlPanel"><div class="qDpad" aria-label="移動操作"><button data-move="forward" aria-label="前へ">▲</button><button data-move="left" aria-label="左へ">◀</button><button data-move="back" aria-label="後ろへ">▼</button><button data-move="right" aria-label="右へ">▶</button></div><div class="qTurn"><button data-move="turnL">⟲ 左を向く</button><button data-move="turnR">⟳ 右を向く</button></div><p>WASD：移動　← →：旋回　↑ ↓：前後　E：会話<br>画面をドラッグ：視線移動　／　スマートフォンではボタンでも操作可能。</p></div>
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
 let frame=0,last=0,clean=[],canvas=null,ctx=null,map=null,near=null,renderer=null,worldCanvas=null,dirty=true,pitch=0,bob=0,walk=0,patterns=null,shadowLayer=null;
 const V=(x,y,z)=>({x,y,z});
 const poly=(vs,color,stroke=null,mat=0)=>faces.push({vs,color,stroke,mat});
 const shade=(c,k)=>{const n=parseInt(c.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(Math.min(255,v*k)).toString(16).padStart(2,'0')).join('')};
 function box(x,z,w,d,h,col,y=0,solid=false,mat=0){
  let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h;
  poly([V(a,t,c),V(b,t,c),V(b,t,e),V(a,t,e)],shade(col,1.13),null,mat);
  poly([V(a,y,c),V(b,y,c),V(b,t,c),V(a,t,c)],shade(col,.77),null,mat);
  poly([V(b,y,c),V(b,y,e),V(b,t,e),V(b,t,c)],shade(col,.88),null,mat);
  poly([V(b,y,e),V(a,y,e),V(a,t,e),V(b,t,e) ],col,null,mat);
  poly([V(a,y,e),V(a,y,c),V(a,t,c),V(a,t,e)],shade(col,.95),null,mat);
  if(solid)obstacles.push([a-.35,b+.35,c-.35,e+.35]);
 }
 function roof(x,z,w,d,y,h,col){let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;poly([V(a,y,c),V(b,y,c),V(x,y+h,z)],shade(col,.8));poly([V(b,y,c),V(b,y,e),V(x,y+h,z)],col);poly([V(b,y,e),V(a,y,e),V(x,y+h,z)],shade(col,1.1));poly([V(a,y,e),V(a,y,c),V(x,y+h,z)],shade(col,.92))}
 // Bounded low-poly meshes: real depth, separate physical surfaces and rounded silhouettes.
 function limb(a,b,r0,r1,col,mat=0,n=10){
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=Math.hypot(dx,dy,dz)||1,ax=dx/l,ay=dy/l,az=dz/l;
  const q=Math.abs(ay)<.9?[0,1,0]:[1,0,0],ux=ay*q[2]-az*q[1],uy=az*q[0]-ax*q[2],uz=ax*q[1]-ay*q[0],ul=Math.hypot(ux,uy,uz)||1;
  const U=[ux/ul,uy/ul,uz/ul],W=[ay*U[2]-az*U[1],az*U[0]-ax*U[2],ax*U[1]-ay*U[0]];
  function ring(p,r,i){let t=2*Math.PI*i/n;return V(p.x+r*(U[0]*Math.cos(t)+W[0]*Math.sin(t)),p.y+r*(U[1]*Math.cos(t)+W[1]*Math.sin(t)),p.z+r*(U[2]*Math.cos(t)+W[2]*Math.sin(t)))}
  for(let i=0;i<n;i++)poly([ring(a,r0,i),ring(a,r0,i+1),ring(b,r1,i+1),ring(b,r1,i)],shade(col,.89+.11*Math.cos(i*2*Math.PI/n)),null,mat);
 }
 function ellipsoid(x,y,z,rx,ry,rz,col,mat=0,n=12,m=7){
  const point=(i,j)=>{let u=i*2*Math.PI/n,v=-Math.PI/2+j*Math.PI/m;return V(x+rx*Math.cos(u)*Math.cos(v),y+ry*Math.sin(v),z+rz*Math.sin(u)*Math.cos(v))};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++)poly([point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)],shade(col,.94+.06*Math.cos(i*2*Math.PI/n)),null,mat)
 }
 function dome(x,z,y,r,h,col){
  let n=24,m=9;const p=(i,j)=>{let u=2*Math.PI*i/n,v=j*Math.PI/2/m;return V(x+r*Math.cos(v)*Math.cos(u),y+h*Math.sin(v),z+r*Math.cos(v)*Math.sin(u))};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++)poly([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],col,null,1);
 }
 function palm(x,z,h=4){
  obstacles.push([x-.42,x+.42,z-.42,z+.42]);
  let last=V(x,0,z);for(let j=1;j<=12;j++){let t=j/12,next=V(x+.17*t*t,h*t,z-.14*t*t);limb(last,next,.19-.06*(t-.083),.19-.06*t,j%2?'#99744d':'#876542',4,10);last=next}
  const top=last;
  for(let i=0;i<13;i++){let a=i*Math.PI*2/13,dx=Math.sin(a),dz=Math.cos(a),s=.7+(i%4)*.12;for(let j=0;j<9;j++){
   let t=j/9,u=(j+1)/9;const stem=k=>V(top.x+dx*2.85*k*s,top.y+.85*Math.sin(k*Math.PI)-.95*k*k,top.z+dz*2.85*k*s);
   const p=stem(t),q=stem(u),width=.34*Math.sin(Math.PI*u)*s;limb(p,q,.027,.018,'#80934c',5,5);
   for(const k of [-1,1])poly([p,V(q.x+dz*width*k-dx*.32,q.y-.16,q.z-dx*width*k-dz*.32),q],i%2?'#657e40':'#476435',null,5);
  }}
 }
 function marker(z,i){
  const x=z.x,t=z.z,c=z.color,skin=['#bc8d63','#b18161','#c79870','#96704c','#bd9877'][i],shirt=['#acb6ae','#9c9a87','#b5aa87','#83a4ae','#8e9f9f'][i];
  // Body proportions, rounded limbs, collar, trousers, shoes, face and hair; face toward plaza.
  const yaw=Math.atan2(-x,-t),f=Math.sin(yaw),g=Math.cos(yaw),X=Math.cos(yaw),Z=-Math.sin(yaw);
  const at=(a,y,b=0)=>V(x+a*X+b*f,y,t+a*Z+b*g);
  for(const k of [-1,1]){
   limb(at(k*.13,.10),at(k*.12,.54),.09,.10,'#394c50',6);
   limb(at(k*.12,.54),at(k*.12,.91),.10,.13,'#4a5559',6);
   let p=at(k*.13,.075,.055);ellipsoid(p.x,p.y,p.z,.115,.075,.14,'#403832',4,10,5);
   limb(at(k*.25,1.38),at(k*.31,1.16,.035),.085,.07,shirt,6);
   limb(at(k*.31,1.16,.035),at(k*.28,.94,.13),.068,.05,skin,7);
   let a=at(k*.28,.94,.13);ellipsoid(a.x,a.y,a.z,.055,.08,.05,skin,7,10,5)
  }
  limb(at(0,.91),at(0,1.41),.21,.235,shirt,6,16);
  limb(at(0,1.4),at(0,1.49),.075,.063,skin,7);
  ellipsoid(x,1.62,t,.133,.174,.125,skin,7,16,10);
  ellipsoid(x-.012*f,1.705,t-.012*g,.139,.10,.133,'#3e322b',4,12,6);
  for(const k of [-1,1]){let e=at(k*.051,1.65,.117);ellipsoid(e.x,e.y,e.z,.015,.012,.015,'#312820',9,6,4);let a=at(k*.13,1.62);ellipsoid(a.x,a.y,a.z,.027,.05,.031,skin,7,8,5)}
  let n=at(0,1.615,.132);ellipsoid(n.x,n.y,n.z,.024,.039,.029,shade(skin,.92),7,8,5);
  const b=at(0,1.24,.218);box(b.x,b.z,.10,.075,.10,c,1.20,false,9);
 }
 function make(){if(faces.length)return;
  // Sandy ground, continuous paving, low stone curbs.
  for(let x=-32;x<32;x+=4)for(let z=-32;z<32;z+=4){const path=Math.abs(x+2)<4||Math.abs(z+2)<4;poly([V(x,0,z),V(x+4,0,z),V(x+4,0,z+4),V(x,0,z+4)],path?'#b7a48b':'#d8bd91',null,path?2:3)}
  for(const e of [-4,4]){box(e,0,.19,34,.12,'#b49c77',0,false,1);box(0,e,34,.19,.12,'#b49c77',0,false,1)}
  // Street facades, striped awnings and shutters.
  for(let x of [-17,-9,3,11,19]){box(x,20,6,5,4.3,'#d7a97b',0,true);box(x,20,6.3,5.3,.34,'#ac7955',4.3);box(x,17.46,1.2,.06,2.35,'#664d42');box(x,17.37,1.5,.12,.15,'#edc69d',2.35);box(x-.46,17.39,.07,.05,2.1,'#9b795d',.05);box(x+.46,17.39,.07,.05,2.1,'#9b795d',.05);for(let a of [-1.8,1.8]){box(x+a,17.42,.85,.08,1.1,'#467b80',2.65);box(x+a,17.32,1.1,.26,.14,'#9a7558',2.55);box(x+a,17.34,.06,.1,1.1,'#bba27b',2.65);box(x+a,17.34,.86,.1,.055,'#bba27b',3.2)}}
  // Church school: symbolic, not a reconstruction of a real church.
  box(20,0,6,8,5,'#ead7b3',0,true);box(20,0,6.3,8.3,.24,'#c7ad8a',5,false,1);box(20,-4.5,2.1,2.1,7,'#e9cb9e',0,true);box(20,-4.5,2.25,2.25,.16,'#c1aa89',7,false,1);box(20,-4.5,.17,.17,1.1,'#795a48',8.18);box(20,-4.5,.85,.17,.17,'#795a48',8.79);box(16.95,0,.1,2.0,3.0,'#765a46');for(let z of [-2.6,2.6])box(16.9,z,.09,.85,1.7,'#397f95',2.25);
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
  // Additional street frontage: stone bases, deep lintels, balcony screens and cloth shades.
  // Architectural inspiration only, not a reconstruction of a specific building.
  for(const [i,x] of [-17,-9,3,11,19].entries()){
   box(x,20,5.8,4.8,2.75,['#c5a183','#c1b49c','#dec09b','#bd9876','#ceb395'][i],4.6,false,0);
   box(x,20,6.2,5.1,.22,'#9f8668',7.32,false,1);
   box(x,17.40,6.1,.28,.26,'#aa8969',4.37,false,1);
   box(x,17.47,5.9,.10,.65,'#b99c78',0,false,1);
   for(const u of [-1.74,1.74]){
    box(x+u,17.52,1.12,.07,1.22,'#51463c',5.38,false,4);
    box(x+u,17.32,1.34,.42,.13,'#b18d64',5.28,false,4);
    box(x+u,17.19,1.30,.10,1.26,'#66513b',5.41,false,4);
    for(let k=-4;k<=4;k++)box(x+u+k*.125,17.10,.033,.095,1.20,'#ae885a',5.42,false,4);
    for(let k=0;k<6;k++)box(x+u,17.09,1.25,.09,.035,'#ad8658',5.46+k*.225,false,4);
    box(x+u,17.21,1.45,.35,.14,'#ad8f68',6.68,false,4);
   }
   if(i%2===0){
    for(let k=0;k<10;k++)poly([V(x-2+k*.4,2.75,17.35),V(x-2+(k+1)*.4,2.75,17.35),V(x-2+(k+1)*.4,2.22,15.85),V(x-2+k*.4,2.22,15.85)],k%3===0?'#e4d2a4':'#934c3b',null,6);
    for(const u of [-1.9,1.9])limb(V(x+u,0,16),V(x+u,2.25,16),.04,.04,'#755743',4,8)
   }
   for(const u of [-2.3,2.1]){box(x+u,16.95,.52,.5,.55,'#97734d',0,false,4);box(x+u,16.95,.60,.56,.10,'#ad8459',.55,false,4)}
  }
  // Domed church cupolas, stepped porch, stone wall and arched window details.
  dome(20,0,5.15,2.5,2.30,'#bd9b78');dome(20,-4.5,7.05,1.06,1.16,'#b79b78');
  for(let k=0;k<4;k++)box(16.7-k*.28,0,.8,2.65,.15,'#b9a28a',.45-k*.13,false,1);
  for(const t of [-3.0,3.0]){box(16.83,t,.16,1.13,1.75,'#a69174',2.03,false,1);box(16.73,t,.1,.72,1.38,'#496b73',2.23,false,8);for(let k=0;k<3;k++)box(16.66,t-.25+k*.25,.08,.035,1.37,'#a78f73',2.23,false,4)}
  // Painted courtyard and vaulted roof silhouette.
  for(let i=0;i<12;i++){let a=Math.PI*i/12,b=Math.PI*(i+1)/12;poly([V(-22.8,3.88+1.18*Math.sin(a),2.8*Math.cos(a)),V(-17.2,3.88+1.18*Math.sin(a),2.8*Math.cos(a)),V(-17.2,3.88+1.18*Math.sin(b),2.8*Math.cos(b)),V(-22.8,3.88+1.18*Math.sin(b),2.8*Math.cos(b))],'#dfccaa',null,0)}
  for(let t=-3.2;t<3.3;t+=.8){poly([V(-16.87,2.9,t),V(-16.87,3.34,t+.4),V(-16.87,2.9,t+.8)],'#478c8b',null,0)}
  // Field workstation, equipment crates, shade sail and measuring poles.
  for(const [x,t] of [[-7,-16],[-7,-18],[6,-17]]){box(x,t,.85,.65,.55,'#96714c',0,true,4);box(x,t,.9,.7,.08,'#b38d5c',.55,false,4)}
  for(const x of [-7.5,-3.6])for(const t of [-18.75,-15.5])limb(V(x,0,t),V(x,2.85,t),.04,.04,'#7b6a54',4,8);
  poly([V(-7.5,2.85,-18.75),V(-3.6,2.85,-18.75),V(-3.6,2.65,-15.5),V(-7.5,2.70,-15.5)],'#d8ceb0',null,6);
  for(let i=0;i<5;i++)box(4.5+i*.22,-16,.17,.4,.16,'#b47e57',0,false,1);
  // Distant urban skyline adds parallax; low desert ridges beyond the district.
  for(let side of [-1,1]) for(let i=0;i<15;i++){
   let q=-44+i*6.1,h=3.6+((i*7+side*3+14)%9)*.48;
   box(q,side*36,4.9,5.8,h,['#bca38a','#c6b299','#bea78f','#ceb89d'][i%4],0,false,0);
   box(side*36,q,6.1,4.7,h*.87,'#c2ae95',0,false,0);
  }
  for(let i=0;i<18;i++){let x=-85+i*10;roof(x,-65,18,16,-.2,4+((i*5)%6),'#c6a983')}
  Quest.zones.forEach(marker);
 }
 function cam(v){let dx=v.x-pos.x,dz=v.z-pos.z,s=Math.sin(pos.yaw),c=Math.cos(pos.yaw);const yy=v.y-(1.66+bob),zz=dx*s+dz*c,cp=Math.cos(pitch),sp=Math.sin(pitch);return {x:dx*c-dz*s,y:yy*cp-zz*sp,z:zz*cp+yy*sp}}
 function clip(vs){const out=[];for(let i=0;i<vs.length;i++){let a=vs[i],b=vs[(i+1)%vs.length];if(a.z>=.25)out.push(a);if((a.z>=.25)!==(b.z>=.25)){let t=(.25-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:.25})}}return out}
 // Textured software fallback for devices without WebGL. Original deterministic material tiles.
 function textureTiles(){
  if(patterns)return patterns;
  const tiles=[];for(let mat=0;mat<=8;mat++){
   let tile=document.createElement('canvas');tile.width=tile.height=128;const c=tile.getContext('2d'),im=c.createImageData(128,128),d=im.data;
   const hash=(x,y)=>{let u=((x*374761393+y*668265263+mat*69069)|0);u=Math.imul(u^(u>>>13),1274126177);return ((u^(u>>>16))>>>0)/4294967295};
   for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    const grain=hash(x,y),low=hash(x>>4,y>>4),mid=hash(x>>2,y>>2);let v=216+28*grain+11*mid-23*low;
    if(mat===1||mat===2){const hh=mat===1?32:64,ww=64,yy=y%hh,xx=(x+(Math.floor(y/hh)%2)*32)%ww;v=yy<2||xx<2?155:210+25*hash(Math.floor((x+(Math.floor(y/hh)%2)*32)/ww),Math.floor(y/hh))+25*grain}
    else if(mat===3)v=208+28*grain+20*mid;
    else if(mat===4)v=190+28*hash(x,0)+20*grain+12*mid;
    else if(mat===6)v=220+((x%3===0||y%3===0)?-16:10)+15*grain;
    else if(mat===7)v=239+10*grain;
    const at=(y*128+x)*4;d[at]=d[at+1]=d[at+2]=Math.max(0,Math.min(255,v));d[at+3]=255;
   }c.putImageData(im,0,0);tiles.push(ctx.createPattern(tile,'repeat'))
  }patterns=tiles;return patterns;
 }
 function software(w,h,f,hy){
  const sky=ctx.createLinearGradient(0,0,0,h*.63);sky.addColorStop(0,'#5e9ebd');sky.addColorStop(.73,'#b1cacb');sky.addColorStop(1,'#eee0bd');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);ctx.fillStyle='#caba9a';ctx.fillRect(0,hy+80,w,h);
  // A directional sun moves with the camera, not with the viewport.
  const sp=cam(V(pos.x-70,115,pos.z-42));if(sp.z>.5){const sx=w/2+sp.x*f/sp.z,sy=hy-sp.y*f/sp.z;const glow=ctx.createRadialGradient(sx,sy,2,sx,sy,90);glow.addColorStop(0,'#fffce4');glow.addColorStop(.18,'#fff2beab');glow.addColorStop(1,'#ffe9b200');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)}
  const project=v=>[w/2+v.x*f/v.z,hy-v.y*f/v.z];
  const shape=(c,pts)=>{c.beginPath();for(const [i,[x,y]] of pts.entries())i?c.lineTo(x,y):c.moveTo(x,y);c.closePath()};
  const visible=[];for(const face of faces){const v=clip(face.vs.map(cam));if(v.length<3)continue;const pts=v.map(project),minX=Math.min(...pts.map(p=>p[0])),maxX=Math.max(...pts.map(p=>p[0])),minY=Math.min(...pts.map(p=>p[1])),maxY=Math.max(...pts.map(p=>p[1]));if(maxX<0||minX>w||maxY<0||minY>h||(maxX-minX)*(maxY-minY)<.6)continue;visible.push({face,v,pts,depth:v.reduce((a,p)=>a+p.z,0)/v.length,area:(maxX-minX)*(maxY-minY)})}
  visible.sort((a,b)=>b.depth-a.depth);
  const isGround=o=>o.face.vs.every(p=>Math.abs(p.y)<.001);
  function paint(o){
   const {face,pts,depth,area}=o;shape(ctx,pts);
   const [a,b,c]=face.vs,u=[b.x-a.x,b.y-a.y,b.z-a.z],v=[c.x-a.x,c.y-a.y,c.z-a.z],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;
   const dot=n[0]*(pos.x-a.x)+n[1]*(1.66-a.y)+n[2]*(pos.z-a.z),sg=dot<0?-1:1;
   const light=Math.max(0,sg*(-.48*n[0]+.83*n[1]-.29*n[2])/len),k=.78+.36*light,fc=parseInt(face.color.slice(1),16),fog=1-Math.exp(-Math.max(0,depth)*.014);
   const rgb=[fc>>16,(fc>>8)&255,fc&255].map((c,i)=>Math.round(Math.min(255,c*k)*(1-fog)+[205,202,185][i]*fog));
   ctx.fillStyle='rgb('+rgb.join(',')+')';ctx.fill();
   // The pattern basis follows perspective in the local plane; no screen-fixed noise.
   if(area>900&&face.mat!==9&&typeof DOMMatrix!=='undefined'&&depth<34){
    const pa=cam(a),pb=cam(b);if(pa.z>.25&&pb.z>.25){
     const [x0,y0]=project(pa),[x1,y1]=project(pb),angle=Math.atan2(y1-y0,x1-x0),scale=Math.max(.045,Math.min(1.7,f/Math.max(1.2,depth)/92));
     const mat=face.mat||0,pat=textureTiles()[mat];
     if(pat?.setTransform){pat.setTransform(new DOMMatrix().translate(x0,y0).rotate(angle*180/Math.PI).scale(scale,scale*Math.max(.23,Math.min(1,Math.abs(n[1])/len*.5+.5))));ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.55*(1-fog);ctx.fillStyle=pat;ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
    }
   }
  }
  for(const o of visible)if(isGround(o))paint(o);
  // Project occluders onto the ground into one mask, then composite a single translucent shadow.
  if(!shadowLayer){shadowLayer=document.createElement('canvas');shadowLayer.width=w;shadowLayer.height=h}
  const sc=shadowLayer.getContext('2d');sc.clearRect(0,0,w,h);sc.fillStyle='#413e35';
  for(const face of faces){if(face.vs.length<3||face.vs.every(p=>p.y<.22))continue;const pts=clip(face.vs.map(p=>cam(V(p.x+p.y*.58,.012,p.z+p.y*.35)))).map(project);if(pts.length<3)continue;if(pts.every(p=>p[0]<0)||pts.every(p=>p[0]>w)||pts.every(p=>p[1]<0)||pts.every(p=>p[1]>h))continue;shape(sc,pts);sc.fill()}
  ctx.globalAlpha=.25;ctx.drawImage(shadowLayer,0,0);ctx.globalAlpha=1;
  for(const o of visible)if(!isGround(o))paint(o);
 }
 function draw(){
  if(!ctx)return;let w=canvas.width,h=canvas.height,f=w*.66,hy=h*.46;
  if(renderer){renderer.draw(pos,pitch,bob);ctx.clearRect(0,0,w,h)}else{
  software(w,h,f,hy);
  }
  // Overhead mission markers with numeric badges.
  for(const [i,z] of Quest.zones.entries()){const p=cam(V(z.x,2.10,z.z));if(p.z<.5||p.z>28||!lineOfSight(z.x,z.z))continue;let x=w/2+p.x*f/p.z,y=hy-p.y*f/p.z;if(x<20||x>w-20||y<20||y>h-20)continue;let size=Math.min(22,Math.max(11,31/p.z));ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=z.color;ctx.fill();ctx.strokeStyle='#fff3d7';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='white';ctx.font='bold '+Math.round(size*1.15)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(i+1),x,y)}
  ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(w/2-8,hy);ctx.lineTo(w/2+8,hy);ctx.moveTo(w/2,hy-8);ctx.lineTo(w/2,hy+8);ctx.stroke();
 }
 const lineOfSight=(x,z)=>{let steps=Math.ceil(Math.hypot(x-pos.x,z-pos.z)*2);for(let i=1;i<steps;i++){let t=i/steps,xx=pos.x+(x-pos.x)*t,zz=pos.z+(z-pos.z)*t;if(obstacles.some(([a,b,c,d])=>xx>a&&xx<b&&zz>c&&zz<d))return false}return true};
 const nearest=()=>Quest.zones.find(z=>Math.hypot(z.x-pos.x,z.z-pos.z)<2.7)||null;
 function drawMap(){if(!map)return;const c=map.getContext('2d'),w=map.width,scale=w/42,point=(x,z)=>[w/2+x*scale,w/2-z*scale];c.clearRect(0,0,w,w);c.fillStyle='#173741';c.fillRect(0,0,w,w);c.strokeStyle='#42616a';c.lineWidth=8;c.beginPath();c.moveTo(w/2,3);c.lineTo(w/2,w-3);c.moveTo(3,w/2);c.lineTo(w-3,w/2);c.stroke();
  c.fillStyle='#7e8e86';for(const [a,b,l,r] of obstacles){const [x,y]=point(a,r);c.fillRect(x,y,(b-a)*scale,(r-l)*scale)}
  for(const [i,z] of Quest.zones.entries()){const [x,y]=point(z.x,z.z);c.fillStyle=z.color;c.beginPath();c.arc(x,y,9,0,6.3);c.fill();c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='white';c.fillText(String(i+1),x,y)}
  const [x,y]=point(pos.x,pos.z);c.fillStyle='#ffeea9';c.beginPath();c.moveTo(x+Math.sin(pos.yaw)*9,y-Math.cos(pos.yaw)*9);c.lineTo(x+Math.sin(pos.yaw+2.5)*6,y-Math.cos(pos.yaw+2.5)*6);c.lineTo(x+Math.sin(pos.yaw-2.5)*6,y-Math.cos(pos.yaw-2.5)*6);c.closePath();c.fill();
 }
 function valid(x,z){return Math.abs(x)<21.5&&Math.abs(z)<21.5&&!obstacles.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)}
 function update(t){if(!canvas?.isConnected){stop();return}let dt=Math.min(.15,(t-last)/1000||.016);last=t;let speed=3.5*dt,turn=1.65*dt;const prev=[pos.x,pos.z,pos.yaw,bob];
  if(keys.has('turnL'))pos.yaw-=turn;if(keys.has('turnR'))pos.yaw+=turn;
  let f=Number(keys.has('forward'))-Number(keys.has('back')),s=Number(keys.has('right'))-Number(keys.has('left'));if(f&&s){f*=.707;s*=.707}
  let dx=(f*Math.sin(pos.yaw)+s*Math.cos(pos.yaw))*speed,dz=(f*Math.cos(pos.yaw)-s*Math.sin(pos.yaw))*speed;
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));for(let i=0;i<steps;i++){if(valid(pos.x+dx/steps,pos.z))pos.x+=dx/steps;if(valid(pos.x,pos.z+dz/steps))pos.z+=dz/steps;}
  if(Math.hypot(pos.x-prev[0],pos.z-prev[1])>.0001){walk+=dt*9;bob=Math.sin(walk)*.019}else bob*=Math.max(0,1-dt*10);
  if(dirty||prev[0]!==pos.x||prev[1]!==pos.z||prev[2]!==pos.yaw||Math.abs(prev[3]-bob)>.0005){draw();drawMap();dirty=false}const n=nearest(),el=document.getElementById('qNear'),inter=document.getElementById('qInteract');if(el&&inter){if(n!==near||!el.dataset.ready){el.dataset.ready='1';el.textContent=n?n.title+'・'+n.person:'目印に近づいて会話';inter.disabled=!n;near=n}}
  let d=document.getElementById('qCompass');if(d)d.textContent=['北','東','南','西'][((Math.round(pos.yaw/(Math.PI/2))%4)+4)%4];frame=requestAnimationFrame(update);
 }
 const mapping={w:'forward',ArrowUp:'forward',s:'back',ArrowDown:'back',a:'left',d:'right',ArrowLeft:'turnL',ArrowRight:'turnR'};
 function mount(){stop();make();canvas=document.getElementById('masriWorld');map=document.getElementById('qMap');ctx=canvas?.getContext('2d');if(!ctx)return;patterns=null;shadowLayer=null;
  // Independent overlay retains the original 2D renderer if WebGL is unavailable.
  if(typeof WorldGL!=='undefined'){try{worldCanvas=document.createElement('canvas');worldCanvas.className='qGpuView';worldCanvas.width=canvas.width;worldCanvas.height=canvas.height;worldCanvas.setAttribute('aria-hidden','true');renderer=WorldGL.create(worldCanvas,faces);if(renderer)canvas.parentNode.insertBefore(worldCanvas,canvas);else worldCanvas=null}catch(e){renderer?.dispose();renderer=null;worldCanvas=null}}
  dirty=true;const modeEl=document.getElementById("qRenderMode");if(modeEl)modeEl.textContent=renderer?"立体・光影":"軽量描画";
  const on=(el,ev,fn,opts)=>{el.addEventListener(ev,fn,opts);clean.push(()=>el.removeEventListener(ev,fn,opts))};
  if(worldCanvas)on(worldCanvas,'webglcontextlost',e=>{e.preventDefault();renderer=null;worldCanvas?.remove();worldCanvas=null;dirty=true;const modeEl=document.getElementById('qRenderMode');if(modeEl)modeEl.textContent='軽量描画'});
  on(window,'keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)||document.querySelector('dialog[open]'))return;const k=mapping[e.key]||mapping[e.key.toLowerCase()];if(k){e.preventDefault();keys.add(k)}else if(e.key.toLowerCase()==='e'&&nearest()){e.preventDefault();document.getElementById('qInteract')?.click()}});
  on(window,'keyup',e=>{const k=mapping[e.key]||mapping[e.key.toLowerCase()];if(k)keys.delete(k)});on(window,'blur',()=>keys.clear());
  for(const b of document.querySelectorAll('[data-move]')){on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);keys.add(b.dataset.move)});for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(b,ev,()=>keys.delete(b.dataset.move));on(b,'keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.add(b.dataset.move)}});on(b,'keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.delete(b.dataset.move)}})}
  let drag=null;
  on(canvas,'pointerdown',e=>{if(e.button!==0)return;drag=[e.clientX,e.clientY];canvas.setPointerCapture?.(e.pointerId);canvas.focus?.()});
  on(canvas,'pointermove',e=>{if(!drag)return;pos.yaw+=(e.clientX-drag[0])*.006;pitch=Math.max(-.55,Math.min(.55,pitch-(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY];dirty=true});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(canvas,ev,()=>drag=null);
  last=performance.now();near=null;frame=requestAnimationFrame(update)
 }
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;keys.clear();clean.forEach(fn=>fn());clean=[];renderer?.dispose();renderer=null;worldCanvas?.remove();worldCanvas=null;patterns=null;shadowLayer=null;canvas=ctx=map=null;near=null}
 return {mount,stop,nearest,test:{pos,valid,cam,clip,make,faces,obstacles}};
})();
