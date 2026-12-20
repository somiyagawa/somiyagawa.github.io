// Standard Modern Greek used as a reading model for the polytonic text.
// References: A. Arvaniti, Standard Modern Greek (1999), pp. 167–172.
// https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/7/103192/files/2024/08/Arvaniti-StandardModernGreek-1999.pdf
// https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/4/105142/files/2022/07/119in%C2%A74-ModGrk.pdf
(() => {
  'use strict';
  window.MODERN_NOTE = '新約の原文を現代標準ギリシア語の音で一語ずつ読む練習です。η・ι・υ・ει・οι・υι はすべてイ、αι はエ。長短と気息を区別せず、下書きの ι は読みません。エ・イの前では κ・γ・χ がそれぞれ [c]・[ʝ]・[ç] になります。語中の μπ・ντ・γκ は鼻音を残す読みを基本にしました。話者によって鼻音が弱まることもあります。母音の連続は丁寧に分け、語をまたぐ音変化は省いています。ˈ は強める音節の直前に置き、1音節語では省きます。カナは目安です。';
  const vowel={α:'a',ε:'e',η:'i',ι:'i',ο:'o',υ:'i',ω:'o',αι:'e',ει:'i',οι:'i',υι:'i',ου:'u'};
  const consonant={β:'v',γ:'ɣ',δ:'ð',ζ:'z',θ:'θ',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'ks',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',φ:'f',χ:'x',ψ:'ps'};
  const palatal={k:'c',g:'ɟ','ɣ':'ʝ',x:'ç'};
  const clusters=new Set('vl vr ɣl ɣn ɣr ðr θl θn θr kl kn kr ks kt mn pl pn pr ps pt zv zɣ zð zɣr zʝ zɣl sθ sk sc zl zm zn zr sp st sf sx sç tr dr fθ fl fr xθ xl xr skl skr spl spr str sfr ts dz'.split(' '));
  const base='aiueo';
  const kanaRows={
    '':'ア イ ウ エ オ',b:'バ ビ ブ ベ ボ',d:'ダ ディ ドゥ デ ド',g:'ガ ギ グ ゲ ゴ',v:'ヴァ ヴィ ヴ ヴェ ヴォ',
    ɣ:'ガ ギ グ ゲ ゴ',ʝ:'ヤ イ ユ イェ ヨ',ɟ:'ギャ ギ ギュ ギェ ギョ',ð:'ザ ズィ ズ ゼ ゾ',z:'ザ ズィ ズ ゼ ゾ',
    θ:'サ スィ ス セ ソ',k:'カ キ ク ケ コ',c:'キャ キ キュ キェ キョ',l:'ラ リ ル レ ロ',m:'マ ミ ム メ モ',n:'ナ ニ ヌ ネ ノ',
    p:'パ ピ プ ペ ポ',r:'ラ リ ル レ ロ',s:'サ スィ ス セ ソ',t:'タ ティ トゥ テ ト',f:'ファ フィ フ フェ フォ',
    x:'ハ ヒ フ ヘ ホ',ç:'ヒャ ヒ ヒュ ヒェ ヒョ'
  };
  for(const row of Object.keys(kanaRows)) kanaRows[row]=kanaRows[row].split(' ');
  const tail={v:'ㇷ゙',ɣ:'ㇰ゙',g:'ㇰ゙',ʝ:'ィ',ð:'ㇲ゙',z:'ㇲ゙',θ:'ㇲ',k:'ㇰ',l:'ㇽ',m:'ㇺ',n:'ン',ŋ:'ン',p:'ㇷ゚',r:'ㇽ',s:'ㇲ',t:'ㇳ',f:'ㇷ',x:'ㇵ',b:'ㇷ゙',d:'ㇳ゙',ç:'ㇶ',c:'ㇰ',ɟ:'ㇰ゙'};
  const hasAccent=/[\u0300\u0301\u0302\u0342]/u;
  const split=/[\u0308\u0345]/u;
  function read(word) {
    const input=word.toLowerCase().normalize('NFD').match(/[α-ω]\p{M}*/gu)||[];
    const phones=[],vowels=[];
    let marked=-1;
    for(let i=0;i<input.length;i++){
      const a=input[i][0],b=input[i+1]?.[0]||'',pair=a+b;
      if(vowel[a]){
        let sound=vowel[a], after='';
        if(b && input[i].length===1 && !split.test(input[i+1])){
          if(vowel[pair]) {sound=vowel[pair]; i++;}
          else if(/^[αεη]υ$/u.test(pair)){
            i++; const follow=input[i+1]?.[0]||'';
            if(!/^[βφ]$/u.test(follow)) after=!follow||/^[θκξπσςτφχψ]$/u.test(follow)?'f':'v';
          }
        }
        if(marked<0 && hasAccent.test(input[i])) marked=vowels.length;
        vowels.push(phones.length);
        phones.push(sound);
        if(after) phones.push(after);
      } else {
        const nasal={μπ:'mb',ντ:'nd',γκ:'ŋg',γγ:'ŋg'}[pair];
        if(nasal){
          phones.push(...(i===0?nasal[1]:nasal));i++;
        }else if(a!==b){
          if(a==='γ' && /^[ξχ]$/u.test(b)) phones.push('ŋ');
          else if(a==='σ' && /^[βγδζλμνρ]$/u.test(b)) phones.push('z');
          else if(pair==='τζ') {phones.push('d','z');i++;}
          else if(consonant[a]) phones.push(...consonant[a]);
        }
      }
    }
    for (let i=0;i<phones.length;i++){
      if(palatal[phones[i]] && /^[ei]$/.test(phones[i+1])) phones[i]=palatal[phones[i]];
    }
    let stress=-1;
    if(vowels.length>1){
      const peak=marked<0?vowels.length-1:marked;
      if(peak===0) stress=0;
      else {
        const from=vowels[peak-1]+1,to=vowels[peak];
        stress=Math.max(from,to-1);
        for(let j=from;j<to-1;j++) if(clusters.has(phones.slice(j,to).join(''))){stress=j;break;}
      }
    }
    let ipa='',kana='';
    for(let i=0;i<phones.length;i++){
      const p=phones[i];
      if(i===stress){ipa+='ˈ';kana+='ˈ';}
      ipa+=p;
      if(base.includes(p)){
        const onset=i>0 && !base.includes(phones[i-1]) && i!==stress?phones[i-1]:'';
        kana+=(kanaRows[onset]||kanaRows[''])[base.indexOf(p)];
      } else if(!base.includes(phones[i+1]) || i+1===stress) kana+=tail[p]||'';
    }
    return {ipa,kana};
  }
  window.modern=function modern(s) {
    const words=String(s??'').match(/(?:(?=\p{L})\p{Script=Greek}\p{M}*)+/gu)||[];
    const result=words.map(read).filter(w=>w.ipa);
    return {ipa:'['+result.map(w=>w.ipa).join(' ')+']',kana:result.map(w=>w.kana).join(' ')};
  };
})();
