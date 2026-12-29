
function wordParts(c){
 const ar=c.ar.trim().split(/\s+/u);
 const lat=c.readings||c.lat.replace(/[?.,!؟،]/gu,'').trim().split(/\s+/u);
 const wg=c.wg||((ar.length===1)?[c.ja]:c.ar==='على طول'?['〜に沿って','長さ・直進']:[]);
 if(ar.length!==lat.length||ar.length!==wg.length||wg.some(w=>!w))throw Error('Missing alignment: '+c.ar);
 return ar.map((s,i)=>({ar:s,lat:lat[i],gloss:wg[i]}))
}

// Connected Cairo speech: an explicitly aligned Arabic definite article only.
// Do not infer articles in prepositions, proper names without ال, or across punctuation.
function articlePlan(c){
 const P=/^[.,?!]$/u,V=/[aiueoāīūēō]$/u,Sun='tds zrnšṣḍṭẓl'.replace(' ',''),short={ā:'a',ī:'i',ū:'u',ē:'e',ō:'o'};
 const parts=wordParts(c),tokens=c.lat.toLowerCase().match(/[^ .,?!]+|[.,?!]/gu)||[];
 const slots=tokens.map((t,i)=>P.test(t)?null:i).filter(i=>i!==null);
 if(slots.length!==parts.length||slots.some((k,i)=>tokens[k]!==parts[i].lat.toLowerCase()))return null;
 const spoken=tokens.slice(),links=[],examples=[];
 for(let i=0;i<parts.length;i++){
  const ar=parts[i].ar.replace(/[\p{M}.,?!؟،]/gu,'');
  if(!ar.startsWith('ال')||ar==='اللي'||ar.length<3)continue;
  const k=slots[i],m=tokens[k].match(/^([ie]?)([ltdszrnšṣḍṭẓkg])-(.+)$/u);
  if(!m)continue;
  let [,v,a,stem]=m;
  // Only change a written l before an unambiguous solar onset. Existing optional k/g assimilation is retained.
  if(a==='l'&&Sun.includes(stem[0])) a=stem[0];
  if(a!=='l'&&a!==stem[0])continue;
  const prior=k>0&&!P.test(tokens[k-1]);
  if(!prior){
   // At a pause, reduced C-C article forms need an initial vowel. A following vowel uses l- as onset.
   if(!v&&(!/^[aiueoāīūēō]/u.test(stem)||a!=='l'))v='i';
   spoken[k]=v+a+'-'+stem;
   continue;
  }
  const prev=spoken[k-1];
  if(V.test(prev)){
   v='';
   // The article consonant closes the preceding syllable when the noun begins with a consonant.
   if(!/^[aiueoāīūēō]/u.test(stem)&&short[prev.at(-1)])spoken[k-1]=prev.slice(0,-1)+short[prev.at(-1)];
  }else if(!v&&!/^[aiueoāīūēō]/u.test(stem))v='i';
  spoken[k]=v+a+'-'+stem;
  links.push(k);
  examples.push([k-1,k]);
 }
 if(!links.length&&spoken.every((v,i)=>v===tokens[i]))return null;
 return {spoken,links,examples};
}
function articleGuide(c){
 const p=articlePlan(c);if(!p?.links.length)return '';
 const pairs=p.examples.map(([i,j])=>p.spoken[i]+'‿'+p.spoken[j]);
 return '<span class="liaisonGuide" dir="ltr"><small>連音の目安（定冠詞）</small> <bdi dir="ltr">'+pairs.map(esc).join(' ／ ')+'</bdi></span>';
}
function lineWords(c,mode='',active=false,hideGloss=false){
 const parts=wordParts(c);
 const csize=parts.length===1?'single':parts.length>=4?'several':'few';
 return `<span dir="rtl" class="inter ${mode} ${csize}">${parts.map(w=>{
  const tag=active?'button':'span';
  return `<${tag} dir="ltr" class="iw"${active?` type="button" data-act="${active==='audio'?'wordAudio':'wordInfo'}" data-ar="${esc(w.ar)}" data-lat="${esc(w.lat)}" data-voice="${typeof genderVoice==='function'?genderVoice(c):''}" data-rate="1" data-gl="${esc(w.gloss)}" aria-label="${esc(w.ar)}、${esc(w.lat)} の発音を聞く${active==='audio'?'':'・詳細を見る'}" title="${active==='audio'?'この語だけを再生':'この語を再生して発音の詳細を見る'}"`:''}><bdi dir="rtl" class="ia" lang="ar-EG">${esc(w.ar)}</bdi><bdi class="ir" dir="ltr">${esc(w.lat)}</bdi><span class="ik" lang="ja">${Kana.html(w.lat)}</span>${hideGloss?'':`<span class="ig">${esc(w.gloss)}</span>`}</${tag}>`
 }).join('')}</span>`+(parts.length>1&&!hideGloss?articleGuide(c):'')
}
function readingButtons(){return `<div class="readTools"><small class="wordAudioHint">単語をタップして発音を聞く</small>${btn('syllables',ic('info',16)+'記号の見方','textbtn')}${btn('kana','','textbtn kswitch')}${LetterMap.button()}${LetterMap.hint()}</div>`}
function applyKana(){
 document.documentElement.classList.toggle('no-kana',!!state.hideKana);
 LetterMap.start();LetterMap.refresh();
 $$('.kswitch').forEach(x=>{x.textContent=state.hideKana?'カナを表示':'カナを隠す';x.setAttribute('aria-pressed',String(!state.hideKana))})
}
function keyText(){
 return `<div class="kaHelp"><p>翻字（ラテン文字）のすぐ上の矢印は、語を追う順番を示します。右端の丸印から左へ進み、折り返したら次の行の右端に戻ります。各語の翻字とカタカナは左から右へ読みます。各語を上からたどると、アラビア文字、発音に沿った翻字、カタカナ、語ごとのグロスの順です。</p>
 <div class="kDemo">${lineWords(phrase(2,0),'compactwords','audio')}</div>
 <h3>小さい字は、子音だけ</h3><p>色の付いた小さなカナは母音を付けず、子音で止めます。ㇰ は k、ㇺ は m、ㇳ は t、ㇲ は s、ㇱ は š、ㇽ は r。唇を閉じる m と、舌先をつける n「ン」を分けます。ズ・ブ・グ・ドの縮小字も同じです。</p>
 <div class="contrast">${['mumkin','izzayyak','ḥamām','ḥammām','ʔalam','ʕalam','tīn','ṭīn'].map((l,i)=>`<div><span class="ik">${Kana.html(l)}</span><b>${l}</b><small>${['可能','元気？','鳩','トイレ','ペン','旗','イチジク','泥'][i]}</small></div>`).join('')}</div>
 <h3>定冠詞の連音（リエゾン）</h3><p>一語ずつの表示は元の語形を残し、文中の連音を「‿」で補足します。母音の直後では定冠詞の i/e が落ち、月文字では l が前の音節につながります（ʕala‿l-maktab）。太陽文字では l が同化し、母音の後でも次の子音を重ねます（ʕala‿ṭ-ṭabaʔa）。子音の後で、名詞も子音で始まるときは i/e を補ってつなぎます（min‿il-bāb）。長母音＋閉音節は短くなることがあります（fī → fi‿d-dēr）。句読点で区切る箇所は連音しません。単語単独で聞く場合は必要な母音を戻した読みです。<a href="https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/031.html" target="_blank" rel="noopener">東京外国語大学・定冠詞</a>。発話速度・韻律によって変異します。</p>
 <h3>yy と ww は、声をつないで</h3>
 <p>iyya は「エィヤ」。子音が前に付くと、hiyya は「ヘィヤ」、miyya は「メィヤ」です。ほかの yy は次の母音に合わせて、yya は「イヤ」、yyu は「イユ」と読みます。huwwa は「フゥワ」。小さい「ィ」「ゥ」で声を切らず、舌や唇の形を少し長く保って次の母音へ移ります。</p>
 <p>語を押して聞き比べましょう。特に「100」と「水」は、最初の母音に注意します。</p>
 <div class="contrast">${[['هي','hiyya','彼女'],['هو','huwwa','彼'],['مِيّة','miyya','100'],['ميّه','mayya','水'],['إزيّكو','izzayyuku','皆さんお元気？'],['الفيوم','il-fayyūm','ファイユーム']].map(([ar,lat,ja])=>'<div>'+lineWords({ar,lat,ja},'compactwords','audio')+'</div>').join(' ')}</div>
 <h3>そのほかの重子音とアイン</h3><p>yy・ww 以外の重子音では、最初の子音を「ッ」で示します。mm・nn は鼻音、ll・rr は舌先の音、ss・ḥḥ などは摩擦を持続させます。日本語の促音のように全部を止めるわけではありません。語末でも nuṣṣ は「ヌッㇲ」です。<br>アイン ʕ は「ア゛」が基本です。ʕa は「ア゛」、ʕi は「ア゛イ」、ʕu は「ア゛ウ」、ʕe は「ア゛エ」、ʕo は「ア゛オ」。後ろに母音がないときは小さい「ァ゛」です。ʔ（声門閉鎖）とは区別します。小さなイ・ウは渡り音 y・w です。フは fu、上に h を添えたフは hu。イ・ウの上の y・w は母音の前の渡り音です。長い母音には「ー」を付けます。</p>
 <h3>「故障」でアインを練習</h3>
 <div class="kDemo">${lineWords({ar:'عطل',lat:'ʕuṭl',ja:'故障'},'compactwords','audio')}</div>
 <p>ʕuṭl は「ア゛ウㇳㇽ」。喉を軽く狭め、最初からウの母音を出します。「ア・ウ」と二つの母音に分けません。ㇳ は強調音 ṭ、最後の ㇽ は L です。どちらにも母音を足しません。</p>
 <h3>上付きの印で、似ている音を区別</h3>
 ${['ʔ','ʕ','ḥ','ḫ','ġ','q','l','ṭ','ṣ','ḍ','ẓ'].map(k=>`<div class="keyline"><strong>${k==='l'?'L':k}</strong><span>${Kana.legend[k]}</span></div>`).join('')}
 <p>これは発音のための補助表記です。翻字は文字の機械的な置換ではなく、カイロ口語の音に沿った広い転写です。強勢や話速による変化は省いています。人名・地名のうち日本語の固有名は日本語の読みを優先します。</p></div>`
}
function wordDetails(b,autoplay=false){
 const selector='[data-act="wordInfo"]';
 let items=$$(selector,b.closest('.inter'));
 const rtl=items.length>1;
 if(!rtl){
  const list=b.closest('.formCards,.hSounds,.exlist,.mediaPair');
  if(list&&!$('.inter:not(.single)',list))items=$$(selector,list)
 }
 const nav={items,at:items.indexOf(b),rtl,page,noun:'単語'};
 const w=b.dataset,seq=Kana.parse(w.lat);
 const display={ar:w.ar,lat:w.lat,ja:w.gl,voice:w.voice};
 const marks=[...new Set(seq.map(s=>s.c).filter(c=>Kana.legend[c]))];
 openModal('一語ずつ、音を確認',`<div class="kaHelp">${lineWords(display,'focusword','audio')}<div class="phonbits">${seq.filter(s=>s.lat).map(s=>`<div><strong>${s.lat}</strong><span class="ik">${Kana.unit(s)}</span><small>${s.iyya?'iyya の i（エ段）':s.geminate&&'yw'.includes(s.c)?'渡り音を長く':s.geminate?'重子音（次の子音を長く）':s.closed?'子音のみ':s.v&&'āīūēō'.includes(s.v)?'長母音':s.v?'短母音':'固有名'}</small></div>`).join('')}</div><p>左から順に音をつなぎます。小さい字で母音を足さず、重なる子音は長く保ちます。</p>
 ${marks.map(c=>`<div class="keyline"><strong>${c}</strong>${Kana.legend[c]}</div>`).join('')}${controls(display)}<div class="line middle">${nativeButton(display)}</div><p class="fine">スピーカーはカイロ口語の合成音声です。定冠詞などは文中での発音と変わることがあります。</p>
 <details class="detail"><summary>カタカナの記号をすべて見る</summary>${keyText()}</details></div>`,nav)
 // Start the selected word, not the surrounding sentence. The visible controls remain available.
 if(autoplay){
  const normal=$('[data-act="play"][data-rate="1"]:not([data-source])',modal);
  if(normal?.dataset?.lat===w.lat)play(normal);
 }
}
function matchKana(c,q){
 if(!/[ァ-ヿぁ-ゖㇰ-ㇿ]/u.test(q))return false;
 return Kana.search(Kana.plain(c.lat)).includes(Kana.search(q))
}


// Orthography ↔ broad Cairo pronunciation. Neither spelling nor transcription is rewritten.
// A conservative monotone alignment colors only pairs that agree across every best path.
const LetterMap=(()=>{
 const consonants={ب:['b'],ت:['t'],ث:['ṯ','θ','s','t'],ج:['g','j','ǧ'],ح:['ḥ'],خ:['ḫ','kh','x'],د:['d'],ذ:['ḏ','ð','z','d'],ر:['r'],ز:['z'],س:['s'],ش:['š','sh'],ص:['ṣ'],ض:['ḍ'],ط:['ṭ'],ظ:['ẓ','ḏ̣','ḍ','z'],ع:['ʕ','ʿ'],غ:['ġ','gh','ɣ'],ف:['f'],ق:['ʔ','q','g'],ك:['k'],ل:['l'],م:['m'],ن:['n'],ه:['h'],و:['w','ū','ō'],ي:['y','ī','ē'],ى:['ā','y','a'],ا:['ā'],أ:['ʔ','ʾ'],إ:['ʔ','ʾ'],آ:['ʔā','ʾā','ā'],ؤ:['ʔ','ʾ'],ئ:['ʔ','ʾ'],ء:['ʔ','ʾ'],ة:['a','ah','it','et','t'],پ:['p'],ڤ:['v'],چ:['č','ch'],گ:['g']};
 const units=s=>String(s).match(/\P{M}\p{M}*|\p{M}+/gu)||[];
 const key=s=>s.normalize('NFC').toLowerCase();
 const letter=s=>/^\p{Script=Arabic}$/u.test([...s][0])&&/\p{L}/u.test([...s][0]);
 const latin=s=>/^[\p{L}\p{M}ʔʕʾʿ]+$/u.test(s);
 const vowel=s=>/^[aeiouāēīōū]$/u.test(s);
 function align(ar,lat){
  const rawA=units(ar),rawL=units(lat),A=rawA.map((s,i)=>({s,i})).filter(x=>letter(x.s)),L=rawL.map((s,i)=>({s:key(s),i})).filter(x=>latin(x.s));
  const n=A.length,m=L.length,am=rawA.map(()=>null),lm=rawL.map(()=>null);
  if(!n||!m||n>60||m>100)return {ar:rawA,lat:rawL,am,lm};
  const memo=new Map(),base=s=>key(s.replace(/\p{M}/gu,''));
  function candidates(i,j){
   const g=A[i].s,b=base(g),mark=g.normalize('NFD'),next=i+1<n?base(A[i+1].s):'';
   // Normalize decomposed hamza too, without treating its marks as short vowels.
   const plain=key(g).replace(/[\u064b-\u0652\u0670]/gu,'');
   const c=consonants[plain]||consonants[b]||[], out=new Map();
   const add=(t,score)=>{const k=units(t).length;if(j+k<=m&&L.slice(j,j+k).map(x=>x.s).join('')===t)out.set(k,Math.max(out.get(k)||0,score))};
   for(const t of c){
    const isV=vowel(t);const s=isV?6:10;
    add(t,s);
    // A written shadda and a doubled consonant in the broad transcription.
    if(!isV&&units(t).length===1&&next!==plain)add(t+t, s+3);
    // An explicitly written short-vowel sign belongs to its written letter.
    for(const [sign,vs] of [['َ',['a']],['ِ',['i','e']],['ُ',['u','o']],['ً',['an']],['ٍ',['in','en']],['ٌ',['un','on']],['ٰ',['ā']]])if(mark.includes(sign)){
     for(const v of vs){add(t+v,s+4);if(!isV&&units(t).length===1&&next!==plain)add(t+t+v,s+7)}
    }
   }
   // Word-initial alif / hamza seat may be a vowel carrier; color the attested vowel only there.
   if(i===0&&['ا','أ','إ','ٱ'].includes(plain)){
    for(const v of ['a','i','e','u','o','ā','ī','ē','ū','ō']){add(v,6);if(plain!=='ا'&&plain!=='ٱ')for(const h of ['ʔ','ʾ'])add(h+v,14)}
   }
   // Final written vowel letters may represent a short vowel in the site's broad transcription.
   if(i===n-1){for(const v of ({ا:['a'],و:['u','o'],ي:['i','e'],ى:['a']}[plain]||[]))add(v,5)}
   return [...out].map(([k,s])=>({k,s}));
  }
  function best(i,j){
   if(i===n&&j===m)return {v:0,edges:[]};
   const id=i+','+j;if(memo.has(id))return memo.get(id);
   const options=[];
   if(i<n)options.push({a:i+1,b:j,s:-4,kind:'skipA'});
   if(j<m)options.push({a:i,b:j+1,s:vowel(L[j].s)?0:-4,kind:'skipL'});
   if(i<n&&j<m)for(const {k,s} of candidates(i,j))options.push({a:i+1,b:j+k,s,kind:'match'});
   let v=-Infinity,edges=[];
   for(const e of options){const score=e.s+best(e.a,e.b).v;if(score>v){v=score;edges=[e]}else if(score===v)edges.push(e)}
   const result={v,edges};memo.set(id,result);return result;
  }
  best(0,0);
  const choicesA=A.map(()=>new Set()),choicesL=L.map(()=>new Set()),seen=new Set();
  function collect(i,j){
   const id=i+','+j;if(seen.has(id))return;seen.add(id);
   for(const e of best(i,j).edges){
    if(e.kind==='match'){const group=String(i+1);choicesA[i].add(group+':'+j+':'+e.b);for(let k=j;k<e.b;k++)choicesL[k].add(group)}
    else if(e.kind==='skipA')choicesA[i].add('none');
    else choicesL[j].add('none');
    collect(e.a,e.b);
   }
  }
  collect(0,0);
  for(let i=0;i<n;i++){
   if(choicesA[i].size!==1)continue;
   const span=[...choicesA[i]][0];if(span==='none')continue;
   const [group,start,end]=span.split(':');let whole=true;
   for(let k=+start;k<+end;k++)if(choicesL[k].size!==1||!choicesL[k].has(group))whole=false;
   if(!whole)continue;
   am[A[i].i]=group;for(let k=+start;k<+end;k++)lm[L[k].i]=group;
  }
  // Neutral includes ambiguous matches and letters/signs without a spoken counterpart.
  // Punctuation remains in its original direction and color.
  return {ar:rawA,lat:rawL,am,lm};
 }
 const colors=['#b22246','#065bac','#087b57','#7540a5','#a6530c','#005d77','#8c286e','#53720c','#96442d','#3454a6','#00746d','#653f16'];
 function markup(parts,groups,script){
  return parts.map((s,i)=>{
   const g=groups[i];if(g!==null)return '<span class="lmPair" data-lm="'+g+'" style="--lm-color:'+colors[(+g-1)%colors.length]+'">'+esc(s)+'</span>';
   return (script?letter(s):latin(s))?'<span class="lmNeutral">'+esc(s)+'</span>':esc(s);
  }).join('');
 }
 let active=false;try{active=localStorage.getItem('masri.letter-map.v1')==='1'}catch{}
 const original=new WeakMap();let observer,queued=false;
 function refresh(){
  if(typeof document==='undefined')return;
  document.documentElement.classList.toggle('letter-map-on',active);
  for(const el of Array.from(document.querySelectorAll?.('.lmSwitch')||[])){
   if(el.getAttribute?.('aria-pressed')!==String(active))el.setAttribute('aria-pressed',String(active));
   const status=el.querySelector?.('.lmStatus');if(status&&status.textContent!==(active?'ON':'OFF'))status.textContent=active?'ON':'OFF';
  }
  for(const word of Array.from(document.querySelectorAll?.('.inter .iw')||[])){
   const a=word.querySelector('.ia'),l=word.querySelector('.ir');if(!a||!l)continue;
   if(active&&!original.has(word)){
    // Avoid coloring non-Arabic items (e.g. names in another script).
    if(!/[\p{Script=Arabic}]/u.test(a.textContent))continue;
    const map=align(a.textContent,l.textContent);
    original.set(word,[a.innerHTML,l.innerHTML]);
    a.innerHTML=markup(map.ar,map.am,true);l.innerHTML=markup(map.lat,map.lm,false);
   }else if(!active&&original.has(word)){
    const [a0,l0]=original.get(word);original.delete(word);a.innerHTML=a0;l.innerHTML=l0;
   }
  }
 }
 function toggle(){active=!active;try{localStorage.setItem('masri.letter-map.v1',active?'1':'0')}catch{}refresh()}
 function button(){return '<button type="button" class="lmSwitch" data-act="letterMap" aria-pressed="'+active+'" title="同じ色の文字と翻字を対応させる"><span class="lmIcon" aria-hidden="true"><b>ب</b><b>b</b></span><span>文字↔翻字</span><strong class="lmStatus">'+(active?'ON':'OFF')+'</strong></button>'}
 function hint(compact=false){return '<small class="lmHint">'+(compact?'同じ色＝対応（自動推定）／灰色＝未表記・対応不確定':'同じ色＝文字と音の対応（自動推定）。灰色＝書かれない短母音・同化・対応不確定。アリフは母音の台も含む。文字を指すと対応する翻字にも下線。アラビア文字は右から左、翻字は左から右。')+'</small>'}
 function start(){
  if(observer||typeof MutationObserver==='undefined')return;
  observer=new MutationObserver(()=>{if(!active||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})});
  observer.observe(document.body,{subtree:true,childList:true});
  // Point at one of a pair to emphasize its counterpart without consuming the audio button.
  document.addEventListener('pointerover',e=>{if(!active)return;const p=e.target.closest?.('.lmPair'),w=p?.closest('.iw');if(!w)return;for(const s of w.querySelectorAll('.lmPair'))s.classList.toggle('lmFocus',s.dataset.lm===p.dataset.lm)});
  document.addEventListener('pointerout',e=>{const p=e.target.closest?.('.lmPair'),w=p?.closest('.iw');if(w)for(const s of w.querySelectorAll('.lmFocus'))s.classList.remove('lmFocus')});
 }
 return {align,markup,button,hint,refresh,toggle,start};
})();
