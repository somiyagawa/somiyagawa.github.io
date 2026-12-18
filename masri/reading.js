
function wordParts(c){
 const ar=c.ar.trim().split(/\s+/u);
 const lat=c.readings||c.lat.replace(/[?.,!؟،]/gu,'').trim().split(/\s+/u);
 const wg=c.wg||((ar.length===1)?[c.ja]:c.ar==='على طول'?['〜に沿って','長さ・直進']:[]);
 if(ar.length!==lat.length||ar.length!==wg.length||wg.some(w=>!w))throw Error('Missing alignment: '+c.ar);
 return ar.map((s,i)=>({ar:s,lat:lat[i],gloss:wg[i]}))
}
function lineWords(c,mode='',active=false,hideGloss=false){
 const parts=wordParts(c);
 const csize=parts.length===1?'single':parts.length>=4?'several':'few';
 return `<span dir="rtl" class="inter ${mode} ${csize}">${parts.map(w=>{
  const tag=active?'button':'span';
  return `<${tag} dir="ltr" class="iw"${active?` type="button" data-act="${active==='audio'?'wordAudio':'wordInfo'}" data-ar="${esc(w.ar)}" data-lat="${esc(w.lat)}" data-voice="${typeof genderVoice==='function'?genderVoice(c):''}" data-rate="1" data-gl="${esc(w.gloss)}" aria-label="${esc(w.ar)}、${esc(w.lat)} の発音を聞く${active==='audio'?'':'・詳細を見る'}" title="${active==='audio'?'この語だけを再生':'この語を再生して発音の詳細を見る'}"`:''}><bdi dir="rtl" class="ia" lang="ar-EG">${esc(w.ar)}</bdi><bdi class="ir" dir="ltr">${esc(w.lat)}</bdi><span class="ik" lang="ja">${Kana.html(w.lat)}</span>${hideGloss?'':`<span class="ig">${esc(w.gloss)}</span>`}</${tag}>`
 }).join('')}</span>`
}
function readingButtons(){return `<div class="readTools"><small class="wordAudioHint">単語をタップして発音を聞く</small>${btn('syllables',ic('info',16)+'記号の見方','textbtn')}${btn('kana','','textbtn kswitch')}</div>`}
function applyKana(){
 document.documentElement.classList.toggle('no-kana',!!state.hideKana);
 $$('.kswitch').forEach(x=>{x.textContent=state.hideKana?'カナを表示':'カナを隠す';x.setAttribute('aria-pressed',String(!state.hideKana))})
}
function keyText(){
 return `<div class="kaHelp"><p>翻字（ラテン文字）のすぐ上の矢印は、語を追う順番を示します。右端の丸印から左へ進み、折り返したら次の行の右端に戻ります。各語の翻字とカタカナは左から右へ読みます。各語を上からたどると、アラビア文字、発音に沿った翻字、カタカナ、語ごとのグロスの順です。</p>
 <div class="kDemo">${lineWords(phrase(2,0),'compactwords','audio')}</div>
 <h3>小さい字は、子音だけ</h3><p>色の付いた小さなカナは母音を付けず、子音で止めます。ㇰ は k、ㇺ は m、ㇳ は t、ㇲ は s、ㇱ は š、ㇽ は r。唇を閉じる m と、舌先をつける n「ン」を分けます。ズ・ブ・グ・ドの縮小字も同じです。</p>
 <div class="contrast">${['mumkin','izzayyak','ḥamām','ḥammām','ʔalam','ʕalam','tīn','ṭīn'].map((l,i)=>`<div><span class="ik">${Kana.html(l)}</span><b>${l}</b><small>${['可能','元気？','鳩','トイレ','ペン','旗','イチジク','泥'][i]}</small></div>`).join('')}</div>
 <p>同じ子音が二つなら、閉鎖や摩擦を一つ分長くします。小さなイ・ウは渡り音 y・w です。フは fu、上に h を添えたフは hu。イ・ウの上の y・w は母音の前の渡り音です。長い母音には「ー」を付けます。</p>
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
 openModal('一語ずつ、音を確認',`<div class="kaHelp">${lineWords(display,'focusword','audio')}<div class="phonbits">${seq.filter(s=>s.lat).map(s=>`<div><strong>${s.lat}</strong><span class="ik">${Kana.unit(s)}</span><small>${s.closed?'子音のみ':s.v&&'āīūēō'.includes(s.v)?'長母音':s.v?'短母音':'固有名'}</small></div>`).join('')}</div><p>左から順に音をつなぎます。小さい字で母音を足さず、重なる子音は長く保ちます。</p>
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

