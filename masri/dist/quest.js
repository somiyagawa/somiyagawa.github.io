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
   <div class="line vg-quest"><a class="primary" href="#vocab/dig">考古学ゲーム</a><a class="outline" href="#vocab">単語の絵札・音声ゲーム</a><a class="outline" href="#morph">動詞活用・名詞ゲーム</a></div>
   <a class="gp-invite" href="#grammar/games/${typeof resumeGrammar==='function'?chapterId(resumeGrammar()):0}">${ic('phones',26)}<span><b>文法テスト・暗記ゲーム</b><small>音声の札合わせ・穴埋め・四択・書き取り</small></span>${ic('play',16)}</a>
   <a class="pgBanner" href="#quest/pictures"><span><b>絵で覚えるカイロ口語</b><small>絵札36枚で遊ぶ10種類のゲーム</small></span><span class="pgSample">${typeof PictureArt==='undefined'?'':[0,25,19].map(i=>PictureArt.draw(PictureArt.ids[i])).join('')}</span></a>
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
  return `<div class="questShell"><div class="qTop"><div><span class="qTiny">MASRI / 3D ADVENTURE</span><h1>エジプト・フィールドキャンパス</h1><p>市場の旗をくぐると、街の案内役がいます。番号のある5人に近づいて話しかけましょう。</p></div>${action('menu','ゲーム一覧','qBtn light')}</div>
  <section id="qStage" class="qStage" aria-label="3D街区"><div class="q3D"><canvas id="masriWorld" width="960" height="540" tabindex="0" aria-label="3D練習街区。WASDまたは矢印キーで移動、Eで会話"></canvas><div class="qWorldHud"><div><span>${actorLabel()}・探索スタンプ</span><b>${n} / 5</b></div><div><span id="qRenderMode">描画モード</span><b id="qCompass">北</b></div></div><div class="qViewButtons"><button type="button" id="qMotion">動きを止める</button><button type="button" id="qExpand" aria-expanded="false">画面を広げる</button></div><div id="qNear" class="qNear" aria-live="polite">目印に近づいて会話</div><div class="qInteraction">${action('interact','会話する（E）','qBtn gold','id="qInteract" disabled')}</div><canvas id="qMap" width="154" height="154" aria-label="練習街区の地図"></canvas></div>
  <div class="qControlPanel"><div class="qDpad" aria-label="移動操作"><button data-move="forward" aria-label="前へ">▲</button><button data-move="left" aria-label="左へ">◀</button><button data-move="back" aria-label="後ろへ">▼</button><button data-move="right" aria-label="右へ">▶</button></div><div class="qTurn"><button data-move="turnL">⟲ 左を向く</button><button data-move="turnR">⟳ 右を向く</button></div><p>WASD：移動　← →：旋回　↑ ↓：前後　E：会話<br>画面をドラッグ：視線移動　／　スマートフォンではボタンでも操作可能。</p></div></section>
  ${characterChoice()}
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
/* Original fictional training district. Textures are loaded only from this site. */
const World=(()=>{
 const pos={x:0,z:0,yaw:0},faces=[],obstacles=[],keys=new Set();
 let frame=0,last=0,clean=[],canvas=null,ctx=null,map=null,near=null,renderer=null,worldCanvas=null,dirty=true,pitch=.092,bob=0,walk=0;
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
  for(let i=0;i<15;i++){let a=i*2.399+x,dx=Math.sin(a),dz=Math.cos(a),s=.52+(i%5)*.156;for(let j=0;j<12;j++){
   let t=j/12,u=(j+1)/12;const stem=k=>V(top.x+dx*2.68*k*s,top.y+(.55+.15*(i%4))*Math.sin(k*Math.PI)+(1.22-2.35*(i%5)/4)*k*k,top.z+dz*2.68*k*s);
   const p=stem(t),q=stem(u),width=.38*Math.sin(Math.PI*u)**.65*s;limb(p,q,.028-.018*t,.028-.018*u,'#88934e',5,3);
   for(const k of [-1,1])for(let v=0;v<2;v++){
    const b=stem(t+v/24),e=stem(t+v/24+.038),l=.21+width*.41;
    poly([b,V(b.x+dz*width*k+dx*l,b.y-.16-width*.45,b.z-dx*width*k+dz*l),e],['#607c37','#526935','#365334','#829344'][(i+j+v)%4],null,5);
   }
  }}
 }
 // Cast-iron lanterns with warm glass and slender shafts, kept away from the walking lanes.
 function lantern(x,z){
  obstacles.push([x-.48,x+.48,z-.48,z+.48]);
  const metal='#344545',brass='#a5834f';
  const ring=(y,h,r,R,c=metal,m=8)=>limb(V(x,y,z),V(x,y+h,z),r,R,c,m,12);
  ring(0,.12,.255,.22);ring(.12,.42,.149,.086);ring(.54,.05,.122,.12,brass);ring(.59,2.13,.078,.049);
  ring(2.62,.042,.087,.087,brass);ring(2.72,.135,.055,.182);ring(2.855,.042,.195,.196);
  ring(2.897,.42,.145,.213,'#ecd09a',9);
  for(let j=0;j<6;j++){let c=Math.cos(j*1.0472),s=Math.sin(j*1.0472);limb(V(x+.154*c,2.89,z+.154*s),V(x+.225*c,3.33,z+.225*s),.014,.014,metal,8,5)}
  ring(3.315,.034,.26,.26);ring(3.349,.145,.26,.05);ring(3.494,.09,.046,.012,brass);
 }
 function skyline(){
  // Behind the market, a recessed lane with shutters, balconies and laundry lines.
  const dark='#312e2a', teal='#427372',timber='#7c543a',trim='#e0bd92';
  const block=(x,y,z,w,h,d,c,m=0)=>box(x,z,w,d,h,c,y,false,m);
  const line=(p,q,r,c,m=4)=>limb(p,q,r,r,c,m,5);
  const wire=(x,y,z,X,Y,Z,bow,n=14)=>{
   const pt=t=>V(x+t*(X-x),y+t*(Y-y)-bow*t*(1-t)*4,z+t*(Z-z));
   for(let j=0;j<n;j++)line(pt(j/n),pt((j+1)/n),.014,'#443729',9);
   return pt;
  };
  function windowBay(x,z,y,col,balcony){
   block(x,y,z,1.13,1.68,.14,dark,4);
   block(x,y+1.66,z-.08,1.48,.115,.32,trim,1);
   block(x,y-.11,z-.07,1.44,.12,.38,trim,1);
   for(const k of [-1,1]){
    const w=x+k*.46;
    block(w,y,z-.15,.42,1.64,.12,col,4);
    for(let j=0;j<10;j++)block(w,y+.12+.15*j,z-.22,.39,.056,.036,shade(col,1.21),4)
   }
   if(!balcony)return;
   block(x,y-.14,z-.49,2.04,.15,1.19,'#c5aa85',1);
   for(const k of [-1,1])line(V(x+.69*k,y-.8,z-.05),V(x+.69*k,y-.13,z-.93),.063,timber);
   for(let i=0;i<11;i++)block(x+(i-5)*.19,y-.04,z-1.03,.034,.96,.034,'#423932',8);
   for(const h of [.09,.74,.91])block(x,y+h,z-1.03,1.96,.052,.06,dark,8);
   for(const k of [-1,1])block(x+.95*k,y+.91,z-.55,.05,.052,1,dark,8);
  }
  // Narrow recessed shops, a workshop door and an upper terrace.
  for(let j=0;j<3;j++){
   let x=-11+7*j,z=25-Math.abs(j-1)*1.4,h=[10.2,8.6,11.4][j];
   block(x,0,z+2.1,6.88,h,4.2,['#dcab86','#d4b395','#daa773'][j]);
   block(x,h-.25,z+2.1,7,.27,4.45,'#b1906c',1);
   block(x,h,z+.12,6.81,.46,.23,'#dfc3a1');
   for(const k of [-1,1]){
    block(x+k*1.62,0,z-.09,2.62,2.72,.22,'#664a39',4);
    for(let a=-3;a<=3;a++)block(x+k*1.62+.34*a,.05,z-.23,.30,2.64,.09,'#8f6951',4);
    windowBay(x+k*1.57,z-.1,3.45,j===1?teal:timber,true);
    if(j!==1)windowBay(x+k*1.57,z-.1,6.66,teal,false)
   }
  }
  // A distant tower, with a corbelled gallery, paired openings and a tapering roof.
  const x=-3.64,z=29.2;
  const shaft=(y,h,r,R,c,m=0,n=16)=>limb(V(x,y,z),V(x,y+h,z),r,R,c,m,n);
  shaft(0,10.1,1.32,1.09,'#dfc29d',1);shaft(10.1,.54,1.09,1.52,'#bc9677',1);shaft(10.64,.19,1.52,1.52,trim);
  shaft(10.83,2.58,.88,.76,'#dcc29e');shaft(10.83,.43,1.45,1.45,'#a27958',4);
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6,c=Math.cos(a),s=Math.sin(a);
   line(V(x+c*1.46,10.82,z+s*1.46),V(x+c*1.46,11.42,z+s*1.46),.04,timber);
   if(j%2===0)line(V(x+c*.812,11.72,z+s*.812),V(x+c*.80,12.85,z+s*.80),.119,'#685643')
  }
  shaft(11.4,.06,1.49,1.49,timber);shaft(13.41,.23,.77,1.04,'#ab8363');shaft(13.64,.1,1.04,1.04,trim);
  shaft(13.74,.7,.68,.56,'#c39f7c');dome(x,z,14.44,.64,.84,'#8a9c8c');shaft(15.19,.62,.037,.01,'#ad8a48');
  wire(-6,7.36,17.51,.1,7.31,17.48,.53);
  const clothes=wire(-6,5.86,17.53,.17,6.17,17.55,.40);
  for(const [i,col] of ['#f5ead1','#416573','#b25741','#b39d78','#475361'].entries()){
   let t=.08+i*.157,a=clothes(t),b=clothes(t+.133),l=i%2?.84:1.09;
   const point=(p,k)=>V(p.x,p.y-l,p.z+.15+.13*k);
   const mid=clothes(t+.066),bottom=point(mid,1);
   poly([a,mid,bottom,point(a,0)],col,null,6);poly([mid,b,point(b,.2),bottom],shade(col,.86),null,6);
  }
  // Upper storeys on the outer blocks break up the skyline in the other three directions.
  for(let k=0;k<12;k++){
   const a=k*Math.PI/6,dist=30+Math.sin(k*4),x=dist*Math.sin(a),z=dist*Math.cos(a);
   if(z>22)continue;
   const h=5+2*Math.sin(k*3.3)+1.8*Math.cos(k*1.3);
   block(x,0,z,8.8,h,6,k%2?'#cead87':'#e1c3a0');
   block(x,h,z,9,.26,6.3,'#ad9677',1);
   for(let u=-3;u<=3;u+=2)for(let y=1;y<h-1.6;y+=2.45){
    block(x+u,y,z-Math.sign(z)*3,.86,1.22,.17,teal,4);
    block(x-Math.sign(x)*4.4,y,z+u*.74,.16,1.22,.8,timber,4)
   }
  }
  for(const x of [-17,-9,3,11,19]){
   if(x===3||x===-17)continue;
   block(x-.62,7.54,19.3,3.73,1.57,3.05,'#ceac81');
   block(x-.62,9.11,19.3,4.05,.2,3.33,'#ad8665',1);
   block(x-.48,7.82,17.73,1.08,.99,.15,teal,4);
   const q=V(x+1.98,7.55,18.47);line(q,V(q.x,9.92,q.z),.017,'#63534b',8);
   for(const h of [9.46,9.8])line(V(q.x-.54,h,q.z),V(q.x+.54,h,q.z),.019,'#78614e',8)
  }
 }
// Street market. The inner posts share a suspended cord above the route to the guide.
function buildMarket({V,poly,box,limb,ellipsoid,shade,obstacles,breezes}){
 const ends=[];
 function stall(x,z,side,cloth,trim,colors){
  // Local positive u faces the lane, negative v the square.
  const p=(u,y,v)=>V(x+side*u,y,z+v);
  const wood=(u,v,w,d,h,c,y=0)=>box(x+side*u,z+v,w,d,h,c,y,false,4);
  const fabric=(vs,c)=>poly(vs,c,null,6);
  const stick=(a,b,r,c='#86583b',n=6)=>limb(a,b,r,r,c,4,n);
  const band=(u,v,y1,r1,y2,r2,c,n=10,m=0)=>limb(p(u,y1,v),p(u,y2,v),r1,r2,c,m,n);
  obstacles.push([x-1.89,x+1.89,z-1.95,z+1.33]);
  // Sloping timber frame. The narrow mast extends above the ridge.
  const lift=side>0?.12:0;
  for(const k of [-1,1]){
   const u=1.5*k;
   stick(p(u,.01,-.99),p(u,2.67+lift,-.99),.052);
   stick(p(u,.01,.92),p(u,k>0?3.96:3.27,.92),.06);
   stick(p(u,2.47+lift,-1.28),p(u,3.15,1.16),.041);
   stick(p(u,1.93,-.99),p(u,2.8+lift*.5,-.27),.036);
   for(const y of [2.43+lift,2.5+lift])band(u,-.99,y,.061,y+.049,.061,'#d4aa67',7,6);
   for(const y of [.22,.77])wood(u,.01,.10,2,.082,'#795338',y);
  }
  ends.push(p(1.5,3.85,.92));
  stick(p(-1.8,2.53+lift,-.99),p(1.8,2.53+lift,-.99),.052);
  stick(p(-1.8,3.14,.92),p(1.8,3.14,.92),.054);
  // Sewn panels sag between the battens. Alternating canvas stripes share
  // the same profile so there are no daylight gaps in the folds.
  const count=side>0?9:11;
  const edge=(i,t,dy=0,dz=0)=>{
   const a=i/count;
   const y=(2.57+lift)*(1-t)+3.33*t-.17*Math.sin(t*Math.PI)
     -.09*Math.sin(a*Math.PI)-.034*Math.pow(Math.sin(i*Math.PI),2);
   return p((a-.5)*3.68,y+dy,-1.31+t*2.54+dz);
  };
  for(let i=0;i<count;i++){
   const c=shade(i%2?'#f8e3b6':cloth,.97+.045*Math.cos(3*i));
   for(let j=0;j<4;j++){
    const a=i+j/4,b=a+.25;
    for(let s=0;s<4;s++){
     const t=s/4;
     fabric([edge(a,t),edge(b,t),edge(b,t+.25),edge(a,t+.25)],c);
    }
    const drop=j=>-.14-.084*Math.sin(j*Math.PI/4);
    const hem=(i,k,d)=>edge(i,0,drop(k)+d,-.036-.018*Math.sin(i*2.6));
    fabric([edge(a,0),edge(b,0),hem(b,j+1,.024),hem(a,j,.024)],c);
    fabric([hem(a,j,.024),hem(b,j+1,.024),hem(b,j+1,0),hem(a,j,0)],trim);
   }
  }
  for(const i of [0,count])for(let j=0;j<8;j++){
   const a=j/8,b=a+.125;
   fabric([edge(i,a),edge(i,b),edge(i,b,-.14),edge(i,a,-.14)],shade(cloth,.87));
   fabric([edge(i,a,-.14),edge(i,b,-.14),edge(i,b,-.17),edge(i,a,-.17)],trim);
  }
  // Dyed fabric panels shade the back. Leave space below the roof for air.
  const back=(u,y)=>p(u,y,.92+.055*Math.cos(u*12));
  for(let j=0;j<14;j++){
   const a=(j-7)*.21,b=a+.21;
   const ys=[.31,.46,.51,.62,2.15,2.19,2.33,2.37,2.61];
   const palette=[cloth,trim,cloth,shade(cloth,.63),trim,cloth,trim,cloth];
   for(let i=0;i<palette.length;i++){
    const y=ys[i],t=ys[i+1];
    fabric([back(a,y),back(b,y),back(b,t),back(a,t)],shade(palette[i],j%2?.79:.99));
   }
   stick(back(a,2.61),p(a,3.14,.92),.009,'#a78255',4);
  }
  // Honey glass lanterns with fluted brass caps and six ribs.
  function lamp(u,y){
   const v=-.99,brass='#c58f45',dark='#684428';
   stick(p(u,y+.47,v),p(u,2.53+lift,v),.012,dark,4);
   band(u,v,y,.016,y+.09,.117,brass,6,8);
   band(u,v,y+.09,.117,y+.12,.117,dark,6);
   band(u,v,y+.12,.104,y+.33,.142,'#ffcf72',6,8);
   for(let k=0;k<6;k++){
    const a=k*Math.PI/3,pt=(r,d)=>p(u+r*Math.sin(a),y+d,v+r*Math.cos(a));
    stick(pt(.106,.12),pt(.145,.33),.008,dark,4);
   }
   band(u,v,y+.33,.157,y+.37,.157,brass,6,8);
   band(u,v,y+.37,.157,y+.46,.042,dark,6);
   band(u,v,y+.46,.042,y+.5,.018,brass,6,8);
  }
  lamp(1.13,1.77+lift);lamp(-1.08,1.64+lift);
  // Slatted timber counter with a ledge along the aisle.
  wood(0,-.67,3,.73,.77,'#61422d');
  for(let j=0;j<15;j++)wood((j-7)*.199,-1.054,.188,.055,.74,j%3?'#ae7d54':'#996943',.02);
  for(const y of [.09,.66])wood(0,-1.095,3.03,.06,.086,'#845735',y);
  wood(0,-.68,3.16,.88,.084,'#cc995e',.76);
  const v=-.69;
  function fruit(u,color){
   wood(u,v,.87,.64,.098,'#65452e',.845);
   for(const k of [-1,1]){
    for(const h of [.853,.945]){
     wood(u,v+k*.33,.89,.038,.068,'#ddac70',h);
     wood(u+k*.43,v,.04,.64,.068,'#bd8854',h);
    }
    for(const l of [-1,1])wood(u+k*.4,v+l*.29,.058,.055,.192,'#9a603d',.845);
   }
   // Three staggered layers taper toward the top, with a few attached leaves.
   for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)for(let l=0;l<3-j;l++){
    const a=i*9+l*13+j*3+u*4,r=.099+.006*Math.sin(a);
    const h=.994+j*.14,b=u+(i-(3-j)*.5)*.193+.008*Math.sin(a),d=v+(l-(2-j)*.5)*.185;
    const q=p(b,h,d);
    ellipsoid(q.x,q.y,q.z,r,r*.94,r,shade(color,.91+.125*Math.cos(a)),0,6,3);
    if(j===2||j===1&&i===0&&l===0){
     const tip=p(b+.145,h+.133,d+.043),base=p(b,h+.08,d);
     poly([base,p(b+.069,h+.139,d-.023),tip,p(b+.047,h+.128,d+.055)],'#658339',null,5);
    }
   }
  }
  function spices(u,color){
   band(u,v,.843,.235,1.037,.346,'#bc874f',12,6);
   for(const h of [.9,.985,1.036]){
    const r=.242+(h-.843)*.56;
    band(u,v,h,r,h+.026,r+.01,h>.98?'#edd09a':'#7d5239',12,6);
   }
   band(u,v,1.06,.344,1.21,.215,color,12,3);
   band(u,v,1.21,.215,1.34,.06,shade(color,1.07),12,3);
   band(u,v,1.34,.06,1.352,0,shade(color,1.18),12,3);
   stick(p(u-.135,1.206,v),p(u-.246,1.427,v+.043),.023,'#e5c99b');
  }
  fruit(.944,colors[0]);
  if(side>0){fruit(0,colors[1]);fruit(-.944,colors[2])}
  else{spices(0,colors[1]);spices(-.944,colors[2])}
  // Glazed and unglazed water jars, with a flared dark inner lip.
  function jar(u,v,h,r,c){
   const rings=[[0,.54],[.11,.64],[.48,1],[.61,.98],[.67,.93],[.78,.48],[.91,.41],[.94,.53],[1,.53],[1,.39],[.84,.34]];
   for(let i=1;i<rings.length;i++){
    const [a,b]=rings[i-1],[e,f]=rings[i];
    const col=i===10?'#482620':i===4||i===7?'#ecc58a':c;
    // A flat top ring needs explicit vertices, since the frustum axis vanishes.
    if(a===e){
     const rim=(r1,j)=>p(u+r1*r*Math.sin(j*Math.PI/5),e*h,v+r1*r*Math.cos(j*Math.PI/5));
     for(let j=0;j<10;j++)poly([rim(b,j),rim(f,j),rim(f,j+1),rim(b,j+1)],col,null,8);
    }else band(u,v,a*h,b*r,e*h,f*r,col,10,8);
   }
   band(u,v,.84*h,.34*r,.83*h,0,'#39261d',10);
  }
  jar(1.14,-1.39,.76,.229,side>0?'#b85e38':'#267877');
  jar(side>0?1.5:.78,-1.56,.45,.156,'#d18750');
  jar(-1.29,-1.36,.56,.195,'#b56b45');
 }
 stall(-4.65,10.65,1,'#216e71','#e2ae57',['#ff8b16','#afc139','#d34427']);
 stall(4.45,9.2,-1,'#b33c29','#f5b442',['#9db932','#efa22a','#bb4225']);
 const [a,b]=ends;
 const cord=t=>V(a.x+(b.x-a.x)*t,a.y-2*t*(1-t),a.z+(b.z-a.z)*t);
 const dyes=['#b43d28','#eabb53','#398887','#f2deaa'];
 for(let i=0;i<15;i++){
  const left=cord(i/15),right=cord((i+1)/15);
  limb(left,right,.012,.012,'#584433',4,4);
  const mid=cord((i+.5)/15),tip=V(mid.x+.045,mid.y-.33-.046*Math.sin(i),mid.z+.1+.063*Math.cos(i));
  breezes.push({p:tip,x:tip.x,y:tip.y,z:tip.z});
  poly([cord((i+.09)/15),cord((i+.91)/15),tip],dyes[i%4],null,6);
 }
}
// Original articulated figures. Bind coordinates in centimetres, +z faces the visitor.
function buildPeople({V,poly,shade,faces,zones}){
 const {sin,cos,PI,atan2,hypot,min,max,acos,sqrt}=Math, tau=2*PI, actors=[], walkers=[];
 const styles=[
 // complexion, shirt, trousers, shoes, hair, height factor
 ['#b47b56','#b85a38','#364653','#543526','#302522',1.016],
 ['#ba845f','#675582','#423955','#492f27','#32231f',.953],
 ['#b47c50','#b09260','#55553e','#573624','#3a2b24',1.028],
 ['#81503b','#507588','#253741','#4b322a','#241d1d',1.047],
 ['#c68e68','#296f69','#263e48','#392e29','#30221c',.968],
 ['#996345','#eee1bf','#565758','#51372a','#3a2b25',.993],
 ['#b97951','#8e443e','#3a3e47','#492f27','#29201c',.942],
 ['#ad6f4d','#50858a','#34424a','#352a21','#28201f',1.025],
 ['#92593d','#eee1c7','#443e38','#4b3128','#29201f',.983]
 ];
 function person(zone,i){
  const [skin,shirt,pants,shoe,hair,size]=styles[i], moving=!zone, simple=i>=5, woman=i===1||i===4||i===6, scarf=i===4||i===6, robe=i===3, vest=i===2, beard=i===0||robe, n=simple?8:12;
  const start=faces.length, bones={}, eyes=[], here=zone||{x:0,z:0};
  if(moving)walkers.push(here);
  let bone;
  function part(name){bone=bones[name]=[]}
  function pt(x,y,z){const v=V(x,y,z);bone.push({v,x,y,z});return v}
  function patch(color,...points){poly(points.map(p=>pt(...p)),color,null,9)}
  // Section profile [height, half-width, half-depth, lateral, forward, tint].
  function loft(color,mat,sides,sections,warp){
   let prev;
   sections.forEach(([y,w,d,x=0,z=0,k=1],j)=>{
    const ring=Array.from({length:sides},(_,a)=>{
     const u=a*tau/sides,l=sin(u),f=cos(u),p=[x+w*l,y,z+d*f];
     const vertex=pt(...(warp?warp(p,j,l,f,a):p));
     if(mat===6||mat===7){vertex.side=l*d;vertex.front=f*w}
     return vertex
    });
    if(!prev)poly(ring.slice().reverse(),shade(color,.69),null,mat);
    else for(let a=0;a<sides;a++){
     const b=(a+1)%sides;
     poly([prev[a],prev[b],ring[b],ring[a]],shade(color,k*(.954+.046*cos(tau*(a+.5)/sides))),null,mat)
    }
    prev=ring;
   });
   poly(prev,shade(color,1.05),null,mat)
  }
  for(const s of [-1,1]){
   const x=s*(moving?8.7:10.5), side=s*(moving?8.7:12);
   part('shoe'+s);
   loft(shoe,4,simple?6:8,[[.18,5.1,13,x,5.4],[2,5.65,13.4,x,5.4,.65],[4.9,5.55,13,x,5.3],[9.4,5,8,x,1.8],[12,4.6,6,x,0,.85]],(p,j,l,f)=>{
    p[0]+=s*(p[2]-1)*.093;
    if(j<2)p[1]+=max(0,f-.55)*1.6;return p
   });
   part('shin'+s);
   loft(pants,6,simple?6:8,robe?[[7,7,7,x],[36,7,7,x]]:[[8,6.7,7.4,side],[11,7.5,8,side,0,.85],[15,6.9,7,side],[34,7.8,8,x,-1],[48,7.5,7.5,x,1.2],[54,7.1,7,x,1,.88]]);
   part('thigh'+s);
   if(!robe)loft(pants,6,simple?6:8,[[49,7.4,7.2,x,1],[55,7.6,8.2,x,1.1],[69,8.8,9.7,x],[82,10.4,11.6,s*8.1,0,.94],[94,9.7,10.3,s*8.1,-1,.87]]);
   part('arm'+s);
   const sleeve=vest?'#ece3c9':shirt,a=s*24;
   loft(sleeve,6,simple?6:8,[[109,5.8,6.1,a],[116,6.8,7,a,0,.88],[133,7.2,8.1,s*21.4],[139.7,6.4,7,s*20],[143.55,3.4,3.5,s*18.9,0,1.04]]);
   part('lower'+s);
   const rolled= i===0||vest||i===5, cuff=rolled?103:88;
   if(rolled)loft(skin,7,simple?6:7,[[81,2.8,3.9,s*26],[91,4,4.5,s*26],[100,4.9,5.2,s*25],[106,4.8,5.1,a]]);
   loft(sleeve,6,simple?6:8,[[cuff-3,rolled?6.4:4.4,rolled?6.4:5,s*25.6],[cuff,rolled?6.7:4.4,rolled?6.6:5,s*25.6,0,1.15],[cuff+1,rolled?5.7:5,rolled?5.8:5.4,s*25.5,0,.79],[109,6,6.3,a],[113,5.4,5.6,a]]);
   if(!moving&&s===-1&&rolled){
    loft('#4c3025',4,7,[[85,3.9,4.7,-26],[87.5,4.15,4.9,-26]]);
    patch('#b8ad89',[-29.9,84.5,-1.45],[-29.9,84.5,1.45],[-30.2,87.6,1.45],[-30.2,87.6,-1.45])
   }
   // Wrist taper, curled fingers and an opposed thumb.
   loft(skin,7,simple?5:6,[[67,1.1,2.2,s*24,-.7],[69.5,1.6,3.7,s*25],[74.2,2.2,4.5,s*26],[81,2.25,3.5,s*26],[86.5,3,3.9,s*26]]);
   loft(skin,7,simple?4:5,[[72,1.05,1,s*23.1,4.1],[75.5,1.55,1.7,s*24,4.7],[80.2,1.45,1.9,s*25.4,2.2]])
  }
  part('body');
  const hw=woman?16.1:18.8;
  if(robe){
   loft(shirt,6,18,[[16,24,16.8],[18,24,17,0,0,1.17],[63,21,14.4],[87,20.1,13],[103,17.9,11.9,0,0,.87]],(p,j,l,f,a)=>{p[2]*=a%2?.95:1.03;p[1]+=sin(4*a)*.47;return p})
  }else{
   loft(pants,6,n,[[83,15,10,0,-1],[91,18.8,12.7,0,-1],[99,17.5,11.9,0,-.8,.86]]);
   if(!woman&&!vest)loft('#5a3928',4,n,[[95,18,12.6,0,-.5],[99,17.9,12.6,0,-.4]])
  }
  const hem=woman?81:vest?89:robe?97:98;
  loft(shirt,6,n,[[hem,woman?20:18.8,13.6],[hem+1.7,woman?20.1:18.8,13.7,0,0,1.06],[103,18.4,13,0,0,.94],[112,woman?15.9:17.4,11.8],[128,hw+1.4,14,0,1],[137,hw+2,12.6],[143,hw+.6,9.3],[147,9,7,0,-.8,.8]],(p,j,l,f,a)=>{
   if(j===1||j===2)p[1]+=sin(a*3)*.85;
   if(j===6)p[1]-=l*l*1.3;
   return p
  });
  loft(skin,7,simple?6:8,[[138,7,7],[148,5.3,6.1,0,-.4,.8],[157,5.85,6.8,0,-.6,.82]]);
  const trim=robe?'#d2ba86':shade(shirt,1.23);
  if(!scarf){
   // Folded collar and the open V follow the same profile as the shirt.
   for(const s of [-1,1]){
    const inset=vest?'#e8e0cb':shade(skin,.82);
    patch(inset,[0,147.25,6.45],[s*5,145.6,7.6],[s*4.6,143,9.55],[0,143,9.7]);
    patch(inset,[0,143,9.7],[s*4.6,143,9.55],[s*3.2,137,12.5],[0,137,12.9]);
    patch(inset,[0,137,12.9],[s*3.2,137,12.5],[0,131.8,14.47]);
    patch(trim,[s*5,146.4,7.5],[s*9,143,8.87],[s*7.3,136.8,11.88],[s*3,137,12.67]);
    patch(trim,[s*3,137,12.67],[s*7.3,136.8,11.88],[s*(robe?1:6.3),132.4,13.54],[0,131.8,14.52]);
    if(robe)patch(trim,[s*.9,132.4,14.43],[s*.8,124,14.49],[0,124,14.49],[0,132.4,14.43]);
   }
  }
  if(vest){
   for(const s of [-1,1]){
    patch('#796342',[s*.55,132,15.3],[s*.55,91,13.7],[0,91,13.7],[0,132,15.3]);
    for(const h of [97,123]){
     const d=h===97?14:15.3;
     patch('#977b52',[s*3,h-6,d],[s*14,h-6,d-4],[s*14,h+5,d-3.8],[s*3,h+5,d+.15]);
     patch('#c1a576',[s*3,h+5,d+.5],[s*14,h+5,d-3.5],[s*14,h+2,d-3.2],[s*8.5,h+.8,d-.8],[s*3,h+2,d+.8])
    }
   }
  }else if(!moving){
   for(const [y,z] of [[125,15.15],[119,14.15],[113,12.8],[107,13.25]]){
    patch(robe?trim:'#ebe0be',[-.45,y,z],[0,y+.5,z],[.45,y,z],[0,y-.5,z])
   }
  }
  if(i===1||i===4){
   for(const s of [-1,1]){
    patch('#24343a',[s*8,146,7.5],[s*9,145,7.65],[s*6.2,137,12.6],[s*5.1,137,12.75]);
    patch('#24343a',[s*5.1,137,12.75],[s*6.2,137,12.6],[s*2.1,128,15.3],[s*.9,128,15.5]);
    patch('#24343a',[s*.9,128,15.5],[s*2.1,128,15.3],[s*1,124,14.97],[0,124,14.97])
   }
   patch('#e8e3ce',[-3.4,115,13.1],[3.4,115,13.1],[3.4,124,15],[-3.4,124,15]);
   patch(shirt,[-3.5,121.9,14.7],[3.5,121.9,14.7],[3.5,124,15.13],[-3.5,124,15.13]);
   patch('#695242',[-1.4,118,13.94],[1.35,118,13.94],[1.35,121,14.64],[-1.4,121,14.64])
  }
  const wrap=i===4?'#dfb569':'#325561';
  if(scarf)loft(wrap,6,12,[[137,14,13,0,1],[141,14.7,14.5],[148,11.4,12],[154,10.8,10.6,0,-1,.84]],(p,j,l,f)=>{p[1]+=l*2.2-min(1,f)*(j<2?4:1);return p});
  part('head');
  const lip=woman?'#914938':shade(skin,.73);
  loft(skin,7,12,[[151.5,3.6,3.9,0,4.7],[153.5,6.2,7.4,0,2.1,.91],[157.8,7.65,9,0,.9],[161.3,8.85,10.1],[163.4,8.65,9.88,0,0,.955],[165,8.9,10.35],[169.4,8.7,10.35,0,-.3,.96],[172.9,6.6,8,0,-1]],(p,j,l,f)=>{
   if(f>0)p[2]+=.44*(1-f)*3;
   if(j<=2)p[1]+=(1-f)*(j===0?1.35:.72);
   return p
  });
  for(const s of [-1,1]){
   if(!scarf)loft(shade(skin,.96),7,5,[[158.2,.9,1.16,s*8.3],[161.9,1.6,1.96,s*8.8,-.4],[164.2,1.1,1.41,s*8.65,-.3]]);
   const P=(x,y,z)=>[s*x,y,z];
   // Separate upper and lower lids fit the rounded cheeks.
   const startEye=bone.length;
   patch('#bda58a',P(1.58,162.68,9.91),P(3.22,163.4,9.63),P(4.89,162.9,8.89),P(3.22,162.26,9.68));
   patch('#271c19',P(2.55,162.8,9.93),P(3.22,163.5,9.79),P(3.95,162.88,9.58),P(3.25,162.27,9.86));
   patch(hair,P(1.55,162.75,9.96),P(3.15,163.58,9.72),P(5.34,162.98,8.44),P(3.22,163.27,9.81));
   if(!simple)patch('#ead7b4',P(3.12,162.96,9.99),P(3.28,163.12,9.99),P(3.38,162.95,9.99));
   eyes.push(...bone.slice(startEye));
   patch(shade(hair,1.22),P(1.15,164.3,10.28),P(1.38,165.07,10.28),P(3.91,165.48,9.84),P(3.89,164.8,9.82));
   patch(hair,P(3.89,164.8,9.82),P(3.91,165.48,9.84),P(6.36,164.4,7.79));
   patch(shade(skin,.94),P(0,164.2,10.1),P(1.1,160.1,9.58),P(1.63,158.95,11.24),P(0,159.28,12.85));
   patch(shade(skin,.72),P(0,159.28,12.85),P(1.63,158.95,11.24),P(1.89,158.69,9.67),P(0,158.18,9.7));
   patch(shade(skin,.81),P(1.1,160.1,9.58),P(1.63,158.95,11.24),P(1.89,158.69,9.67));
   patch(lip,P(0,156.49,9.78),P(.68,156.64,9.82),P(2.61,156.24,9.42),P(0,155.94,10.2));
   patch(shade(lip,1.16),P(0,155.94,10.2),P(2.58,156.22,9.42),P(1.31,155.36,9.58),P(0,155.25,9.61));
   patch('#492622',P(0,156.03,10.28),P(2.67,156.38,9.5),P(0,155.85,10.28));
   if(beard){
    patch(hair,P(0,157.94,9.89),P(1.84,157.63,10.05),P(3.22,156.09,9.44),P(0,156.64,10.15));
    patch(hair,P(0,151.33,8.97),P(0,154.49,9.91),P(3.87,154.95,9.38),P(4.22,151.95,8.11));
    patch(hair,P(4.22,151.95,8.11),P(3.87,154.95,9.38),P(7.14,158.7,6.69),P(6.8,154.02,6));
    patch(hair,P(6.8,154.02,6),P(7.14,158.7,6.69),P(8.74,163.42,1.35),P(8.3,155.79,-.2))
   }
  }
  // Forehead, temples and nape have distinct hairlines.
  loft(scarf?wrap:hair,scarf?6:4,n,[[160,scarf?11:9.3,scarf?12.7:11.2,0,-.47,.87],[169.3,scarf?10.9:9.5,scarf?12.6:11.4,0,-.63],[174,7.6,9.1,0,-.84],[175.72,4,4.5,0,-.8]],(p,j,l,f)=>{
   if(j===0){
    p[1]=scarf?149+21*max(0,f):155+13.7*max(0,f)+l*(i===1?3:1.1)+1.1*cos(12*l);
    if(!scarf){p[1]+=4.8*(1-f*f);if(f<0)p[2]*=.87}
    if(scarf)p[2]*=1.01
   }else if(j===1)p[1]+=2.24*f;
   return p
  });
  if(i===1)loft(hair,4,8,[[152,3,4,0,-9],[157,6.65,6,0,-11],[164,5.72,6.43,0,-9.3],[166,3.8,4,0,-8.3]]);
  if(vest||i===7){
   const hat=vest?'#d1b178':'#b6ad96';
   loft(hat,6,12,[[168,17,18],[168.77,17.1,18],[169.3,10.43,12],[176,9.7,11.74],[178,8.9,10.5]],(p,j,l,f)=>{if(j<2)p[1]+=l*l*1.46-f*f;return p});
   loft('#705035',4,12,[[169.7,10.6,12.2],[171.86,10.39,12.2]])
  }
  actors.push({i,zone,here,moving,size,bones,eyes,start,end:faces.length});
 }
 const vendors=[{x:-4.65,z:10.8},{x:4.45,z:9.35}];
 zones.forEach(person);person(null,5);person(null,6);vendors.forEach((v,j)=>person(v,j+7));
 // Two straight lanes joined by semicircles. Arc length controls both gait and travel.
 function route(t,i,target){
  const east=i===5, run=6.72,r=.49, turn=PI*r, lap=2*(run+turn);
  const d=(t*(east?1.09:.92)+(east?11.7:4.3))%lap,reverse=d>lap/2,u=d%(lap/2),a=max(0,u-run)/r;
  const lateral=2.03+(reverse?1:-1)*r*cos(a), advance=5.39+(reverse?run-min(u,run)-r*sin(a):min(u,run)+r*sin(a));
  target.x=east?lateral:-advance;target.z=east?advance:-lateral;
  return [(east?a:-a-PI/2)+(reverse?PI:0),d/lap*(east?15:16)]
 }
 function animate(seconds,pos){
  for(const {i,here,moving,size,bones,eyes} of actors){
   const phase=seconds+i*1.827, seller=i>=7, scale=size*.01;
   const [yaw,stride]=moving?route(seconds,i,here):[seller?PI:atan2(-here.x,-here.z),0];
   const dx=pos.x-here.x,dz=pos.z-here.z,distance=hypot(dx,dz);
   const angle=atan2(dx,dz)-yaw, front=max(0,min(1,cos(angle)+.48));
   const attention=moving?0:min(1,max(0,(6-distance)*.48))*front;
   const turn=sin(angle)*attention, cycle=stride*tau;
   const breathe=sin(phase*1.86),sway=sin(phase*1.02);
   const hip=moving?-4.15*cos(cycle)**2:0, rise=hip+.4*breathe;
   const twist=moving?-.091*cos(cycle):.23*turn+.025*sway;
   const shift=moving?1.6*sin(cycle):.93*sway;
   function pose(name,y0,bend,lift,offset,swivel=0,drift=0){
    const f=sin(yaw+swivel)*scale,g=cos(yaw+swivel)*scale,c=cos(bend),s=sin(bend);
    for(const p of bones[name]){
     const x=p.x+drift,y=p.y-y0,z=p.z*c-y*s+offset;
     p.v.x=here.x+g*x+f*z;p.v.z=here.z-f*x+g*z;p.v.y=(y*c+p.z*s+y0+lift)*scale;
     if(p.v.side!==undefined){
      const q=p.v.side,r=p.v.front,m=1/(sqrt(q*q+r*r)||1);
      p.v.nx=(g*q+f*r*c)*m/scale;p.v.ny=-s*r*m;p.v.nz=(g*r*c-f*q)*m/scale
     }
    }
   }
   for(const s of [-1,1]){
    let thigh=0,shin=0,lift=0,step=0;
    if(moving){
     // Keep the planted sole stationary, flex knee on the return arc.
     const p=(stride+(s<0?.5:0))%1, u=max(0,2*p-1);
     const reach=(6.72+PI*.49)/(i===5?15:16)/scale;
     step=reach*(.5-2*p+2*u*u*(3-2*u));lift=8*sin(PI*u)**2;
     const down=84+hip-lift, pitch=atan2(step,down),flex=acos(min(1,hypot(step,down)/84));
     thigh=pitch+flex;shin=pitch-flex
    }
    pose('thigh'+s,94,thigh,hip,0);
    pose('shin'+s,10,shin,lift,step);
    pose('shoe'+s,10,0,lift,step);
    const invite=(1+sin(phase*2.1))*.5, gesture=s===(i%2?1:-1)?attention:0;
    const swing=moving?-.255*s*cos(cycle-.22):0;
    const upper=swing+(seller?.19:.016*sway+.21*gesture);
    const lower=upper+(seller?.99+.3*sin(phase*1.47):moving?.19-.055*s*cos(cycle):.18+.04*breathe+gesture*(.66+.53*invite));
    pose('arm'+s,141,upper,rise,0,twist,shift);
    pose('lower'+s,111,lower,rise+30*(1-cos(upper)),30*sin(upper),twist,shift)
   }
   pose('body',94,0,rise,0,twist,shift);
   const blink=max(.075,min(1,Math.abs(((phase+.23)%4.71)-2.355)*14));
   for(const e of eyes)e.y=162.81+(e.bindY-162.81)*blink;
   const look=twist+.85*turn+(1-attention)*.17*sin(.84*phase);
   const nod=attention*(atan2(166-163*size,100*max(.8,distance))+.037*sin(2.94*phase))+.016*breathe;
   pose('head',152,nod,rise,0,look,shift)
  }
 }
 for(const {eyes} of actors)for(const e of eyes)e.bindY=e.y;
 animate.actors=actors.map(({start,end,here})=>({start,end,here}));
 animate.walkers=walkers;animate.vendors=vendors;
 animate(0,{x:0,z:0});
 return animate
}

 const tiles=[],surfaceFiles=['worn_plaster_wall','large_sandstone_blocks','cobblestone_floor_08','sandy_gravel','weathered_brown_planks','worn_plaster_wall_n','cobblestone_floor_08_n'];
 tiles.version=0;
 function loadSurfaces(){
  if(tiles.pending)return;
  tiles.pending=Promise.all(surfaceFiles.map(async(name,i)=>{
   if(tiles[i])return;
   try{
    const img=new Image();img.src='assets/street/'+name+'.webp';
    await img.decode();
    const tile=document.createElement('canvas');tile.width=tile.height=512;
    const c=tile.getContext('2d');c.drawImage(img,0,0,512,512);
    const {data,width,height}=c.getImageData(0,0,512,512),mean=[0,0,0];
    for(let j=0;j<data.length;j+=4){mean[0]+=data[j];mean[1]+=data[j+1];mean[2]+=data[j+2]}
    tiles[i]={data,width,height,mean:mean.map(v=>v/(width*height)),scale:[3.7,2.2,2,2.1,1.8,1,1][i]};
    tiles.version++;dirty=true;
   }catch{ /* The built-in surfaces still work when a file is missing. */ }
  })).finally(()=>tiles.pending=null)
 }
 // Animation time pauses when the scene is hidden or the learner requests reduced motion.
 let actorStart=0,animatePeople=null,skyTime=0,lastScene=0,settle=false,visible=true,paused=false,softwareView=null;
 const breezes=[];
 function flags(){
  for(let k=0;k<breezes.length;k++){
   const {p,x,y,z}=breezes[k],a=skyTime*2.7+k*.48;
   p.x=x+.041*Math.sin(a);p.z=z+.09*Math.sin(a+1.1);p.y=y+.024*Math.cos(a*2)
  }
 }
 const closeToGuide=(x,z)=>Quest.zones.some(q=>(x-q.x)**2+(z-q.z)**2<.49);
 function canWalk(x,z){
  if(!valid(x,z)||closeToGuide(x,z))return false;
  for(const p of animatePeople.walkers){
   const d=(p.x-x)**2+(p.z-z)**2;
   if(d<.25&&d<(p.x-pos.x)**2+(p.z-pos.z)**2)return false
  }
  return true
 }
 function initRenderer(){
  if(typeof WorldGL!=='undefined'){
   try{
    worldCanvas=document.createElement('canvas');worldCanvas.className='qGpuView';
    worldCanvas.width=canvas.width;worldCanvas.height=canvas.height;worldCanvas.setAttribute('aria-hidden','true');
    renderer=WorldGL.create(worldCanvas,faces,actorStart,tiles);
    if(renderer){canvas.parentNode.insertBefore(worldCanvas,canvas);return}
   }catch{renderer?.dispose();renderer=null}
   worldCanvas=null
  }
  useSoftware()
 }
 function useSoftware(){
  renderer=null;worldCanvas?.remove();worldCanvas=null;
  if(typeof WorldCPU!=='undefined')softwareView=WorldCPU.create(canvas,faces,actorStart,tiles,animatePeople.actors);
  dirty=true
 }
 // Survey station and sample table. The rear cut shows irregular bands of sediment.
 function fieldwork(){
  const rod=(a,b,r,c,m=8)=>limb(a,b,r,r,c,m,7);
  const x=2.04,z=-12.54;
  obstacles.push([x-.79,x+.79,z-.82,z+.82]);
  for(let i=0;i<3;i++){
   const a=i*2.094+.23,s=Math.sin(a),c=Math.cos(a),leg=(t,u=0)=>V(x+s*(.095+.55*t)+c*u,1.34*(1-t)+.01,z+c*(.095+.55*t)-s*u);
   rod(leg(.46),leg(1),.027,'#adac9d');
   for(const d of [-.029,.029])rod(leg(0,d),leg(.61,d),.022,'#e9a12c');
   for(const t of [.05,.57,.94])rod(leg(t-.015),leg(t+.015),.061,'#343e42');
  }
  rod(V(x,1.34,z),V(x,1.4,z),.15,'#363f44');
  box(x,z,.253,.16,.10,'#dfa028',1.39,false,8);
  for(const u of [-1,1])box(x+u*.103,z,.057,.14,.17,'#f2ba36',1.49,false,8);
  rod(V(x,1.595,z-.17),V(x,1.595,z+.152),.069,'#3d4a4c');
  rod(V(x,1.595,z+.14),V(x,1.595,z+.179),.057,'#1c2934');
  box(x,z+.106,.13,.043,.07,'#293c40',1.415,false,9);
  for(const u of [-3.1,3.1]){
   for(let i=0;i<20;i++)box(u,-17.98,.078,.06,.10,i%2?'#b53224':'#f6f4dc',i*.10,false,9);
   rod(V(u,1.82,-17.98),V(u*1.28,.01,-18.45),.012,'#66543e',9);
  }
  for(const u of [-2.84,2.84]){
   for(const t of [-11.68,-14,-16.34])rod(V(u,.0,t),V(u,.59,t),.032,'#8b6b49',4);
   for(let i=0;i<14;i++){
    const p=k=>V(u,.52-.115*Math.sin(Math.PI*(k%7)/7),-11.68-k*.333);
    rod(p(i),p(i+1),.011,'#e8d5ab',6)
   }
   obstacles.push([u-.22,u+.22,-16.5,-11.5])
  }
  const row=(a,i)=>V(-7.39+a*.61,i*.323+(i===0?0:.09*Math.sin(a*.64+i*2.9)+.056*Math.sin(a*.92)), -18.845+.031*Math.cos(i*3+a));
  for(let a=0;a<24;a++)for(let i=0;i<5;i++)poly([row(a,i),row(a+1,i),row(a+1,i+1),row(a,i+1)],['#926343','#aa7e50','#755340','#d2a778','#ad835b'][i],null,3);
  // A ruled scale, paper, pencil and sample trays on the timber table.
  box(-5,-16,2.2,1.2,.12,'#b8875d',.75,false,4);
  for(const u of [-5.87,-4.13])for(const t of [-16.46,-15.54])box(u,t,.093,.093,.75,'#764f35',0,false,4);
  obstacles.push([-6.36,-3.64,-16.87,-15.13]);
  box(-4.42,-15.84,.41,.52,.032,'#405866',.87,false,6);
  box(-4.42,-15.84,.373,.49,.014,'#eee3cb',.902,false,9);
  rod(V(-4.25,.93,-16.02),V(-4.45,.93,-15.70),.009,'#db7b3f');
  for(let i=0;i<10;i++)box(-5.85+i*.10,-15.57,.10,.051,.02,i%2?'#292d32':'#f6ecdb',.87,false,9);
  for(const u of [-5.68,-5.13]){
   box(u,-16,.49,.47,.052,'#805942',.87,false,4);
   for(const k of [-1,1]){box(u+k*.23,-16,.03,.47,.132,'#c7915b',.87,false,4);box(u,-16+k*.22,.43,.03,.132,'#c89159',.87,false,4)}
   for(let i=0;i<4;i++)ellipsoid(u+.107*Math.sin(i*1.7),.952,-16+.12*Math.cos(i*1.7),.084,.048,.068,i%2?'#b05d37':'#cf8250',3,6,4);
  }
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
   const sail=(a,b)=>V(-7.5+a*.975,2.85-b*.034-.27*Math.sin(a*.7854)*Math.sin(b*.5236),-18.75+.542*b);
   poly([sail(i,j),sail(i+1,j),sail(i+1,j+1),sail(i,j+1)],i%2?'#e4ceb0':'#e1c297',null,6)
  }
 }
 function make(){if(faces.length)return;
  // Sandy ground, continuous paving, low stone curbs.
  for(let x=-32;x<32;x+=4)for(let z=-32;z<32;z+=4){const path=(Math.abs(x+2)<4&&z>=-8)||Math.abs(z+2)<4;poly([V(x,0,z),V(x+4,0,z),V(x+4,0,z+4),V(x,0,z+4)],path?'#bfaf98':'#dbc194',null,path?2:3)}
  for(const e of [-4,4])for(const k of [-1,1]){
   // Leave the centre flush with the street and break the curb around both stalls.
   if(k<0)box(e,-6,.16,4,.095,'#b49c77',0,false,1);
   else{box(e,5.48,.16,2.96,.095,'#b49c77',0,false,1);box(e,14.75,.16,4.5,.095,'#b49c77',0,false,1)}
   box(k*10.5,e,13,.16,.095,'#b49c77',0,false,1)
  }
  // Street facades, striped awnings and shutters.
  for(let x of [-17,-9,3,11,19]){box(x,20,6,5,4.3,'#d7a97b',0,true);box(x,20,6.3,5.3,.34,'#ac7955',4.3);box(x,17.46,1.2,.06,2.35,'#664d42');box(x,17.37,1.5,.12,.15,'#edc69d',2.35);box(x-.46,17.39,.07,.05,2.1,'#9b795d',.05);box(x+.46,17.39,.07,.05,2.1,'#9b795d',.05);for(let a of [-1.8,1.8]){box(x+a,17.42,.85,.08,1.1,'#467b80',2.65);box(x+a,17.32,1.1,.26,.14,'#9a7558',2.55);box(x+a,17.34,.06,.1,1.1,'#bba27b',2.65);box(x+a,17.34,.86,.1,.055,'#bba27b',3.2)}}
  // Church school: symbolic, not a reconstruction of a real church.
  box(20,0,6,8,5,'#ead7b3',0,true);box(20,0,6.3,8.3,.24,'#c7ad8a',5,false,1);box(20,-4.5,2.1,2.1,7,'#e9cb9e',0,true);box(20,-4.5,2.25,2.25,.16,'#c1aa89',7,false,1);box(20,-4.5,.17,.17,1.1,'#795a48',8.18);box(20,-4.5,.85,.17,.17,'#795a48',8.79);box(16.95,0,.1,2.0,3.0,'#765a46');for(let z of [-2.6,2.6])box(16.9,z,.09,.85,1.7,'#397f95',2.25);
  // Excavation demonstration yard with low stepped wall, trench and worktable.
  for(let x of [-5,0,5]){box(x,-20,4.7,2.2,1.55,'#bb9872',0,true,3);box(x,-20,4.75,2.3,.16,'#d5b58a',1.55,false,3)}
  for(let z of [-17,-15]){box(5,z,3,.3,.45,'#b59467',0,true,1);box(-5,z,3,.3,.45,'#b59467',0,true,1)};fieldwork();
  // Nubian-inspired painted study building, generic forms.
  box(-20,0,6,8,3.6,'#f2e3bf',0,true);box(-20,0,6.25,8.25,.28,'#52a6a4',3.6);box(-16.94,0,.09,1.6,2.25,'#347c88');for(let z of [-2.5,2.5]){box(-16.9,z,.10,.95,.95,'#428eaa',1.55);box(-16.83,z,.15,1.17,.14,'#d69c42',1.47)}
  box(-20,-9,5,4,2.9,'#e7b57d',0,true);box(-20,9,5,4,2.9,'#e4cf97',0,true);
  // Travel kiosk and awning, wayfinding plaza.
  box(18,13,3.6,4,2.65,'#3a8076',0,true);box(18,13,4,4.4,.18,'#eec27b',2.65);box(16.12,13,.06,2,1.3,'#203e46',.86);box(15.6,13,.9,3.4,.14,'#bd613b',2.32);box(16,11.4,.1,.1,2.3,'#94764b');box(16,14.6,.1,.1,2.3,'#94764b');
  for(const [x,z] of [[-7.96,9],[8.8,7.1],[-8,-8],[8,-8],[-15,11],[15,-10],[-5.1,15.5],[6.99,15.5]])palm(x,z,3.6+(Math.abs(x)%4)*.3);
  for(const [x,z] of [[-7,3.6],[7,-3.6],[3.6,-7],[-3.60,6.8]])lantern(x,z);
  skyline();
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

  for(let i=0;i<5;i++)box(4.5+i*.22,-16,.17,.4,.16,'#b47e57',0,false,1);
  // Distant urban skyline adds parallax; low desert ridges beyond the district.
  for(let side of [-1,1]) for(let i=0;i<15;i++){
   let q=-44+i*6.1,h=3.6+((i*7+side*3+14)%9)*.48;
   box(q,side*36,4.9,5.8,h,['#bca38a','#c6b299','#bea78f','#ceb89d'][i%4],0,false,0);
   box(side*36,q,6.1,4.7,h*.87,'#c2ae95',0,false,0);
  }
  for(let i=0;i<18;i++){let x=-85+i*10;roof(x,-65,18,16,-.2,4+((i*5)%6),'#c6a983')}
  buildMarket({V,poly,box,limb,ellipsoid,shade,obstacles,breezes});
  // The pennants share the dynamic vertex buffer with the articulated figures.
  const tips=new Set(breezes.map(t=>t.p)),movingFlags=faces.filter(o=>o.vs.some(p=>tips.has(p)));
  for(const flag of movingFlags)faces.splice(faces.indexOf(flag),1);
  actorStart=faces.length;faces.push(...movingFlags);
  animatePeople=buildPeople({V,poly,shade,faces,zones:Quest.zones});
 }
 function cam(v){let dx=v.x-pos.x,dz=v.z-pos.z,s=Math.sin(pos.yaw),c=Math.cos(pos.yaw);const yy=v.y-(1.66+bob),zz=dx*s+dz*c,cp=Math.cos(pitch),sp=Math.sin(pitch);return {x:dx*c-dz*s,y:yy*cp-zz*sp,z:zz*cp+yy*sp}}
 function clip(vs){const out=[];for(let i=0;i<vs.length;i++){let a=vs[i],b=vs[(i+1)%vs.length];if(a.z>=.25)out.push(a);if((a.z>=.25)!==(b.z>=.25)){let t=(.25-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:.25})}}return out}
 function draw(){
  if(!ctx)return;
  const w=canvas.width,h=canvas.height,f=w*.66,hy=h*.46;
  animatePeople(skyTime,pos);flags();
  if(renderer){renderer.draw(pos,pitch,bob);ctx.clearRect(0,0,w,h)}
  else if(softwareView)softwareView.draw(pos,pitch,bob);
  else{ctx.fillStyle='#183e44';ctx.fillRect(0,0,w,h);ctx.fillStyle='white';ctx.font='24px sans-serif';ctx.fillText('3Dを読み込めません。下のミッション地図から会話を選べます。',60,270);return}
  // Overhead mission markers with numeric badges.
  for(const [i,z] of Quest.zones.entries()){const p=cam(V(z.x,2.10,z.z));if(p.z<.5||p.z>28||!lineOfSight(z.x,z.z))continue;let x=w/2+p.x*f/p.z,y=hy-p.y*f/p.z;if(x<20||x>w-20||y<20||y>h-20)continue;let size=Math.min(22,Math.max(11,31/p.z));ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=z.color;ctx.fill();ctx.strokeStyle='#fff3d7';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='white';ctx.font='bold '+Math.round(size*1.15)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(i+1),x,y)}

 }
 const lineOfSight=(x,z)=>{let steps=Math.ceil(Math.hypot(x-pos.x,z-pos.z)*2);for(let i=1;i<steps;i++){let t=i/steps,xx=pos.x+(x-pos.x)*t,zz=pos.z+(z-pos.z)*t;if(obstacles.some(([a,b,c,d])=>xx>a&&xx<b&&zz>c&&zz<d))return false}return true};
 const nearest=()=>Quest.zones.find(z=>Math.hypot(z.x-pos.x,z.z-pos.z)<2.7)||null;
 function drawMap(){if(!map)return;const c=map.getContext('2d'),w=map.width,scale=w/42,point=(x,z)=>[w/2+x*scale,w/2-z*scale];c.clearRect(0,0,w,w);c.fillStyle='#173741';c.fillRect(0,0,w,w);c.strokeStyle='#42616a';c.lineWidth=8;c.beginPath();c.moveTo(w/2,3);c.lineTo(w/2,w-3);c.moveTo(3,w/2);c.lineTo(w-3,w/2);c.stroke();
  c.fillStyle='#7e8e86';for(const [a,b,l,r] of obstacles){const [x,y]=point(a,r);c.fillRect(x,y,(b-a)*scale,(r-l)*scale)}
  for(const [i,z] of Quest.zones.entries()){const [x,y]=point(z.x,z.z);c.fillStyle=z.color;c.beginPath();c.arc(x,y,9,0,6.3);c.fill();c.font='bold 10px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='white';c.fillText(String(i+1),x,y)}
  const [x,y]=point(pos.x,pos.z);c.fillStyle='#ffeea9';c.beginPath();c.moveTo(x+Math.sin(pos.yaw)*9,y-Math.cos(pos.yaw)*9);c.lineTo(x+Math.sin(pos.yaw+2.5)*6,y-Math.cos(pos.yaw+2.5)*6);c.lineTo(x+Math.sin(pos.yaw-2.5)*6,y-Math.cos(pos.yaw-2.5)*6);c.closePath();c.fill();
 }
 function valid(x,z){return Math.abs(x)<21.5&&Math.abs(z)<21.5&&!obstacles.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)}
 function update(t){if(!canvas?.isConnected){stop();return}
  const dt=Math.min(.40,(t-last)/1000||.016);last=t;
  if(!visible||document.hidden){frame=requestAnimationFrame(update);return}
  if(!paused)skyTime+=dt;
  let speed=2.85*dt,turn=1.65*Math.min(dt,.18);const prev=[pos.x,pos.z,pos.yaw,bob];
  if(keys.has('turnL'))pos.yaw-=turn;if(keys.has('turnR'))pos.yaw+=turn;
  let f=Number(keys.has('forward'))-Number(keys.has('back')),s=Number(keys.has('right'))-Number(keys.has('left'));if(f&&s){f*=.707;s*=.707}
  let dx=(f*Math.sin(pos.yaw)+s*Math.cos(pos.yaw))*speed,dz=(f*Math.cos(pos.yaw)-s*Math.sin(pos.yaw))*speed;
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));for(let i=0;i<steps;i++){if(canWalk(pos.x+dx/steps,pos.z))pos.x+=dx/steps;if(canWalk(pos.x,pos.z+dz/steps))pos.z+=dz/steps;}
  if(Math.hypot(pos.x-prev[0],pos.z-prev[1])>.0001){walk+=dt*10.1;bob=paused?0:Math.sin(walk)*.018}else if(Math.abs(bob)<.003)bob=0;else bob*=Math.max(0,1-dt*17);
  const moved=prev[0]!==pos.x||prev[1]!==pos.z||prev[2]!==pos.yaw;
  if(dirty||settle||(!paused&&t-lastScene>=(renderer?1000/30:1000/18))||prev[0]!==pos.x||prev[1]!==pos.z||prev[2]!==pos.yaw||Math.abs(prev[3]-bob)>.0005){draw();if(dirty||prev[0]!==pos.x||prev[1]!==pos.z||prev[2]!==pos.yaw)drawMap();settle=!!softwareView&&(dirty||moved);dirty=false;lastScene=t}const n=nearest(),el=document.getElementById('qNear'),inter=document.getElementById('qInteract');if(el&&inter){if(n!==near||!el.dataset.ready){el.dataset.ready='1';el.textContent=n?n.title+'・'+n.person:'目印に近づいて会話';inter.disabled=!n;near=n}}
  let d=document.getElementById('qCompass');if(d){const label=['北','北東','東','南東','南','南西','西','北西'][((Math.round(pos.yaw/(Math.PI/4))%8)+8)%8];if(d.textContent!==label)d.textContent=label}frame=requestAnimationFrame(update);
 }
 const mapping={w:'forward',ArrowUp:'forward',s:'back',ArrowDown:'back',a:'left',d:'right',ArrowLeft:'turnL',ArrowRight:'turnR'};
 function mount(){stop();make();canvas=document.getElementById('masriWorld');map=document.getElementById('qMap');ctx=canvas?.getContext('2d');if(!ctx)return;
  loadSurfaces();initRenderer();visible=true;dirty=true;
  const modeEl=document.getElementById('qRenderMode');
  if(modeEl)modeEl.textContent=renderer?'立体・光影':'軽量描画';
  const on=(el,ev,fn,opts)=>{el.addEventListener(ev,fn,opts);clean.push(()=>el.removeEventListener(ev,fn,opts))};
  if(worldCanvas)on(worldCanvas,'webglcontextlost',e=>{e.preventDefault();useSoftware();if(modeEl)modeEl.textContent='軽量描画'});
  if(typeof IntersectionObserver!=='undefined'){
   const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)keys.clear();else{last=performance.now();dirty=true}});
   io.observe(canvas);clean.push(()=>io.disconnect())
  }
  const motion=document.getElementById('qMotion'),expand=document.getElementById('qExpand'),stage=document.getElementById('qStage');
  paused=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
  const motionLabel=()=>{motion.textContent=paused?'動きを再開':'動きを止める';motion.setAttribute('aria-pressed',String(paused))};
  motionLabel();on(motion,'click',()=>{paused=!paused;motionLabel();dirty=true});
  const widen=v=>{stage.classList.toggle('expanded',v);expand.textContent=v?'元の大きさ':'画面を広げる';expand.setAttribute('aria-expanded',String(v));dirty=true;canvas.focus({preventScroll:true})};
  on(expand,'click',()=>widen(!stage.classList.contains('expanded')));
  on(window,'keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('expanded'))widen(false)});
  on(document,'visibilitychange',()=>{if(document.hidden)keys.clear();else{last=performance.now();dirty=true}});
  on(window,'keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)||document.querySelector('dialog[open]'))return;const k=mapping[e.key]||mapping[e.key.toLowerCase()];if(k){e.preventDefault();keys.add(k)}else if(e.key.toLowerCase()==='e'&&nearest()){e.preventDefault();document.getElementById('qInteract')?.click()}});
  on(window,'keyup',e=>{const k=mapping[e.key]||mapping[e.key.toLowerCase()];if(k)keys.delete(k)});on(window,'blur',()=>keys.clear());
  for(const b of document.querySelectorAll('[data-move]')){on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);keys.add(b.dataset.move)});for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(b,ev,()=>keys.delete(b.dataset.move));on(b,'keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.add(b.dataset.move)}});on(b,'keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.delete(b.dataset.move)}})}
  let drag=null;
  on(canvas,'pointerdown',e=>{if(e.button!==0)return;drag=[e.clientX,e.clientY];canvas.setPointerCapture?.(e.pointerId);canvas.focus?.()});
  on(canvas,'pointermove',e=>{if(!drag)return;pos.yaw+=(e.clientX-drag[0])*.006;pitch=Math.max(-.55,Math.min(.55,pitch-(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY];dirty=true});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(canvas,ev,()=>drag=null);
  last=performance.now();near=null;frame=requestAnimationFrame(update)
 }
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;keys.clear();clean.forEach(fn=>fn());clean=[];renderer?.dispose();renderer=null;worldCanvas?.remove();worldCanvas=null;softwareView?.dispose();softwareView=null;canvas=ctx=map=null;near=null}
 return {mount,stop,nearest,test:{pos,valid,cam,clip,make,faces,obstacles,canWalk,get animate(){return animatePeople},get actorStart(){return actorStart}}};
})();
