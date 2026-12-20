const pitchSets=[['θεός','θεὸς','ὁ θεὸς ἀγάπη ἐστίν.','神'],['τιμή','τιμὴ','τιμὴ καὶ δόξα','誉れ'],['ἀγαθός','ἀγαθὸς','ἀγαθὸς ἄνθρωπος','良い'],['καλός','καλὸς','καλὸς ὁ λόγος','良い、美しい']];
function pitchContour(g){
 const d=g.normalize('NFD');
 if(/[\u0342\u0302]/.test(d))return ['曲','M1 18 Q11 0 19 6 T40 21','#956006'];
 if(d.includes('\u0301'))return ['鋭','M1 19 Q14 18 24 10 T40 4','#116860'];
 if(d.includes('\u0300'))return ['重','M1 20 Q16 15 40 17','#5b5a93'];
 return ['','M1 20 L40 21','#819190']
}
function toneArt(w){
 return `<span class="melody">${pron(w).parts.map(([g])=>{const [name,d,c]=pitchContour(g);return `<span><svg width="42" height="25" viewBox="0 0 42 25" aria-hidden="true"><path d="${d}" stroke="${c}" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>${gr(g)}<small style="color:${c}">${name||'　'}</small></span>`}).join('')}</span>`
}
const clButton=(w,t='聞く',c='soft')=>btn('compare',ic('audio',17)+t,c,w,'data-voice="cl"');
function earTraining(){
 const [a,b]=pitchSets[Math.floor(Math.random()*pitchSets.length)], expected=Math.random()>.5?a:b;
 return `<div id="ear" class="panel pad"><h2>どちらの音が聞こえますか</h2><p>古典式の音声を再生し、最後の音節に注目しましょう。</p><div class="line">${clButton(expected,'問題を聞く','primary')}${[a,b].map(w=>btn('ear',gr(w),'outline',w)).join('')}</div><div role="status" class="earResult"></div></div>`
}
function pitchScreen(){
 const j=cl(idx,4),[a,b,phrase,gloss]=pitchSets[j];
 const item=(w,name,caption)=>`<div class="toneTile"><b>${name}</b>${toneArt(w)}<span class="ipa">${pron(w).ipa}</span><small>${caption}</small>${clButton(w,name.slice(0,1)+'を聞く')}</div>`;
 return `<div class="readingPage">${back('lesson/2','第3課　気息記号とアクセント')}${banner('古典式の高低アクセント','音の大きさよりも、声の高さに耳を傾けましょう。ここでは常に古典式で再生します。')}
 <div class="line pitchTabs">${pitchSets.map(([w],i)=>link('pitch/'+i,gr(w),i===j?'primary':'outline')).join('')}</div>
 <section class="panel pad"><h2>${gr(a)}「${gloss}」の語末を聴き比べる</h2><div class="toneTiles">${item(a,'鋭アクセント','高い音。長い母音では後半を高く')+item(b,'重アクセント','次の語へ続き、高い山をつくらない')+item(j===1?'τιμῆς':'φῶς','曲アクセント','長い一音節の中で高くしてから下げる')}</div>
 <p>語末の鋭アクセントは、休止を置かずに次の語へ続けると、通常は重アクセントに替わります。続く語が後接語の場合などは例外です。下の例で、${gr(b)} の後に何が続くかを確かめましょう。</p>
 <div class="line phraseDemo">${gr(phrase)}${clButton(phrase,'語をつなげて聞く')}</div><p class="smallnote">図は音の動きを示す模式図です。重アクセントのカードでは比較のため、文中の読み方を一語だけ発音します。曲の例は${j===1?' τιμή の属格「誉れの」':' φῶς「光」'}です。</p></section>
 ${earTraining()}<details class="panel pad"><summary>復元方針と記号の読み方</summary><p>${PRON_NOTE}</p><p>古典アッティカ方言の再建を参考に、鋭は高い目標、重はその上昇を抑えた目標、曲は前半が高く後半が低い目標を母音ごとに与え、合成音声の基本周波数を調整しました。重の実際の音高には諸説があります。強さや長さには元の合成音の特徴も残ります。</p>${pitchSources()}</details></div>`
}
function pitchSources(){return `<p><a href="https://pressbooks.pub/ancientgreekatduke/chapter/3/" target="_blank" rel="noopener">Ancient Greek for Everyone at Duke, Polytonic Greek</a> · <a href="https://ling.yale.edu/media/473/download?inline=#page=9" target="_blank" rel="noopener">Yale Linguistics, Ch. 2</a></p>`}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act="ear"]');if(!b)return;
 const root=b.closest('#ear'),expected=root.querySelector('[data-voice]').dataset.val,ok=b.dataset.val===expected;
 root.querySelector('.earResult').innerHTML=`<p>${ok?'正解です。':'もう一度聞いてみましょう。'} ${gr(expected)} は${pitchContour(expected)[0]==='鋭'?'語末に高い山がある鋭アクセント':'語末の上昇を抑えた重アクセント'}です。</p>${btn('newEar','別の問題','soft')}`;
});
document.addEventListener('click',e=>{if(e.target.closest('button[data-act="newEar"]')){stopVoice();$('#ear').outerHTML=earTraining();$('#ear button').focus({preventScroll:true})}})
