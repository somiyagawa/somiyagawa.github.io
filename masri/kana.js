
/* Pedagogical cues for the course transcription.  Never sent to TTS. */
const Kana=(()=>{
 const row={ǧ:'ジャ ジ ジュ ジェ ジョ',ḏ:'ザ ズィ ズ ゼ ゾ',
  '':'ア イ ウ エ オ',b:'バ ビ ブ ベ ボ',m:'マ ミ ム メ モ',n:'ナ ニ ヌ ネ ノ',
  k:'カ キ ク ケ コ',g:'ガ ギ グ ゲ ゴ',d:'ダ ディ ドゥ デ ド',t:'タ ティ トゥ テ ト',
  f:'ファ フィ フ フェ フォ',s:'サ スィ ス セ ソ',z:'ザ ズィ ズ ゼ ゾ',š:'シャ シ シュ シェ ショ',
  h:'ハ ヒ フ ヘ ホ',r:'ラ リ ル レ ロ',w:'ワ ウィ ウ ウェ ウォ',y:'ヤ イ ユ イェ ヨ'
 };
 const family={l:'r',q:'k',ḥ:'h',ḫ:'h',ġ:'g',ṣ:'s',ṭ:'t',ḍ:'d',ẓ:'z',ʔ:'',ʕ:''};
 const codas={ǧ:'ジ',ḏ:'ズ',b:'ブ',m:'ㇺ',n:'ン',k:'ㇰ',g:'グ',d:'ド',t:'ㇳ',f:'ㇷ',s:'ㇲ',z:'ズ',š:'ㇱ',h:'ㇵ',r:'ㇽ',l:'ㇽ',w:'ウ',y:'イ'};
 const vowels='aiueoāīūēō';
 const syllable=(c,v)=>row[family[c]??c].split(' ')[vowels.indexOf(v)%5]+(vowels.indexOf(v)>=5?'ー':'');
 const names={miyagawa:'ミヤガワ',tsukuba:'ツクバ'};
 const legend={ǧ:'閉鎖をゆるめながら摩擦を出す有声の子音。',ḏ:'舌先を上下の歯の間に軽く出して声を出す。',
  ʔ:'声門をいったん閉じて切る。日本語の「あっ、あ」の切れ目。',
  ʕ:'「ア゛」はアイン ʕ の目印。ʕu は「ア゛ウ」と書き、喉を軽く狭めたまま直接ウへ移る。アを別の母音として発音しない。小さい「ァ゛」は後ろに母音がない形。',
  ḥ:'声門より上にある咽頭を軽く狭めて、無声の息を出す。',
  ḫ:'ドイツ語 Bach の ch が手がかり。舌の奥で摩擦を作る。',
  ġ:'ḫ と似た位置で声を出す。普通の g のように閉鎖しない。',
  q:'舌の奥と口蓋垂の近くで閉じてから放す。k より後ろ。',
  l:'舌先を歯茎につけ、舌の脇から息を出す L。無印のラ行は r。',
  r:'舌先が歯茎を軽くたたく、または震える r。',
  ṭ:'舌の奥も後ろに引く強調音の t。',ḍ:'舌の奥も後ろに引く強調音の d。',
  ṣ:'舌の奥も後ろに引く強調音の s。',ẓ:'舌の奥も後ろに引く強調音の z。',
  h:'声門を開いたまま息を通す h。語末では余分な母音を足さない。',
  w:'円唇で始め、次の母音へ滑らかに移る w。',y:'日本語のヤ行に近い渡り音 y。',
  š:'シの舌を少し後ろへ。シ・シャ行で [ʃ] を示す。',
  f:'下唇を上の歯に軽く当てて息を通す。',s:'歯茎で摩擦させる。si は「スィ」。',
  n:'舌先を上の歯茎につける。語末でも日本語の撥音より位置を明瞭に。',
  m:'唇を閉じて鼻に響かせる。語末にウを付けない。',g:'ガ行の閉鎖音。ج のカイロでの典型的な音。'
 };
 // A spacing mark keeps the cue distinct from ヴ. ʕ is a consonant, not an extra vowel.
 const ayn=v=>v?'ア゛'+syllable('',v).replace(/^ア/u,''):'ァ゛';
 function parse(lat){
  const raw=lat.normalize('NFC').toLowerCase().replace(/[‐–−]/g,'-');
  const chunks=[];
  for(const run of raw.split(/([\s,.?!،؟]+)/u).filter(Boolean)){
   if(/^[\s,.?!،؟]/u.test(run)){chunks.push({punct:run.replace(/\?/g,'？').replace(/,/g,'、').replace(/\./g,'。')});continue}
   if(names[run]){chunks.push({lat:run,k:names[run]});continue}
   const word=run==='il-itnēn'?'il|itnēn':run.replaceAll('-','');
   for(let j=0;j<word.length;j++){
    let c=word[j],v='';
    if(c==='|')continue;
    if(vowels.includes(c)){v=c;c=''}
    else if(word[j+1]&&vowels.includes(word[j+1]))v=word[++j];
    const tag=Object.hasOwn(family,c)||c==='ǧ'||c==='ḏ'||((c==='h'||c==='w')&&/[uū]/.test(v))||(c==='y'&&/[iī]/.test(v))?c:'';
    const base=family[c]??c;
    // Kana cues only. Preserve the transcription and its unit boundaries for audio and alignment.
    const geminate=!!c&&!v&&word[j+1]===c;
    const iyya=v==='i'&&/^yy[aā]/.test(word.slice(j+1));
    const cueV=iyya?'e':v;
    const doubled=c==='y'?(chunks.at(-1)?.iyya?'ィ':'イ'):c==='w'?(word[j-1]==='u'?'ゥ':'ウ'):'ッ';
    const k=geminate?doubled:c==='ʕ'?ayn(cueV):v?syllable(c,cueV):codas[base]||'';
    if(!k&&!tag)throw Error(`Cannot render ${c} in ${lat}`);
    chunks.push({lat:c+v,c,v,k,iyya,tag:geminate?'':tag,geminate,closed:!v,small:!geminate&&!v&&!!base&&'bgdzwyǧḏ'.includes(base)})
   }
  }
  return chunks
 }
 const unit=o=>{
  if(o.punct)return o.punct;
  const tag=o.tag?`<sup>${o.tag==='l'?'L':o.tag}</sup>`:'';
  return `<span title="${o.lat}" class="kunit${o.closed?' closed':''}">${tag}${o.small?`<span class="miniC">${o.k}</span>`:o.k}</span>`;
 };
 function html(lat){return parse(lat).map(unit).join('')}
 const plain=lat=>parse(lat).map(o=>o.punct||o.k||'').join('');
 // Accept the earlier イ゙・ヴ・エ゙・オ゙ spelling in a learner's existing searches.
 const search=s=>s.replace(/[゛ﾞ]/gu,'゙').normalize('NFD').replace(/[ぁ-ゖ]/g,t=>String.fromCharCode(t.charCodeAt(0)+96)).replace(/([イウエオ])\u3099/gu,'ア\u3099$1').replace(/[ㇰㇱㇲㇳㇵㇷㇺㇽ]/gu,c=>'クシストハフムル'['ㇰㇱㇲㇳㇵㇷㇺㇽ'.indexOf(c)]).replace(/[ 　、。？]/gu,'').normalize('NFC');
 return {parse,html,unit,plain,search,legend}
})();

