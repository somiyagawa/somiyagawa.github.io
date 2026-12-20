// Independent interpretation of the Imperial Koine teaching model described at https://openlxx.org/listen/.
(() => {
  "use strict";
  window.KOINE_NOTE = 'Open LXX の方式を参考にした、紀元1世紀ごろのコイネーの推定音です。地域や年代によって発音には幅があります。母音の長短を区別せず、語頭の h と下書きの ι は読みません。ε・αι は少し開いたエ [ɛ]、η は狭いエ [e]、υ・οι は唇を丸めたイ [y] です。β・γ・δ・θ・φ・χ は息をこすって出す音です。ˈ は次の音節を強める印で、1音節の語では省きます。カナは近似です。';
  const v = {α:'a',ε:'ɛ',η:'e',ι:'i',ο:'o',υ:'y',ω:'o',ου:'u',αι:'ɛ',ει:'i',οι:'y',υι:'y'};
  const c = {β:'v',γ:'ɣ',δ:'ð',ζ:'z',θ:'θ',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'ks',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',φ:'f',χ:'x',ψ:'ps'};
  const rows={
    '':'ア イ ウ エ オ ユ',v:'ヴァ ヴィ ヴ ヴェ ヴォ ヴュ',ɣ:'ガ ギ グ ゲ ゴ ギュ',ʝ:'ヤ イ ユ イェ ヨ ユ',g:'ガ ギ グ ゲ ゴ ギュ',
    ð:'ザ ズィ ズ ゼ ゾ ズュ',z:'ザ ズィ ズ ゼ ゾ ズュ',θ:'サ スィ ス セ ソ スュ',
    k:'カ キ ク ケ コ キュ',l:'ラ リ ル レ ロ リュ',m:'マ ミ ム メ モ ミュ',n:'ナ ニ ヌ ネ ノ ニュ',
    p:'パ ピ プ ペ ポ ピュ',r:'ラ リ ル レ ロ リュ',s:'サ スィ ス セ ソ スュ',t:'タ ティ トゥ テ ト テュ',f:'ファ フィ フ フェ フォ フュ',x:'ハ ヒ フ ヘ ホ ヒュ'
  };
  for(const [k,s] of Object.entries(rows)) rows[k]=s.split(' ');
  const single = {v:'ㇷ゙',ɣ:'ㇰ゙',g:'ㇰ゙',ʝ:'ィ',ð:'ㇲ゙',z:'ㇲ゙',θ:'ㇲ',k:'ㇰ',l:'ㇽ',m:'ㇺ',n:'ン',ŋ:'ン',p:'ㇷ゚',r:'ㇽ',s:'ㇲ',t:'ㇳ',f:'ㇷ',x:'ㇵ'};
  const vowels = 'aiueoyɛ';
  const onsets = new Set(('vl vr ɣl ɣn ɣr ðr θl θn θr kl kn kr ks kt mn pl pn pr ps pt zv zɣ zð zɣr zʝ zʝr zɣl zʝl sθ sk zl zm zn zr sp st sf sx tr fθ fl fr xθ xl xr skl skr spl spr str sfr').split(' '));
  const dia=/[\u0308\u0345]/;
  const accent=/[\u0300\u0301\u0302\u0342]/;
  function read(word) {
    const units=[];
    const chars=word.toLowerCase().normalize('NFD').match(/[α-ω]\p{M}*/gu)||[];
    let mark=-1;
    for(let i=0;i<chars.length;i++){
      const a=chars[i][0], b=chars[i+1]?.[0], pair=a+b;
      if(v[a]){
        let sound=v[a], suffix='', signs=chars[i];
        if(b && !dia.test(chars[i+1]) && chars[i].length===1 && (v[pair] || /^[αεη]υ$/.test(pair))){
          signs=chars[++i];
          if(v[pair]) sound=v[pair];
          else suffix=/^[θκξπσςτφχψ]$/.test(chars[i+1]?.[0])?'f':'v';
        }
        if(mark===-1 && accent.test(signs)) mark=units.length;
        units.push(sound);
        if(suffix) units.push(suffix);
      }else{
        let sound=c[a];
        if(a==='γ' && /^[γκξχ]$/.test(b)) sound='ŋ';
        else if(a==='γ' && chars[i-1]?.[0]==='γ') sound='g';
        else if(a===b) continue;
        else if(a==='σ' && /^[βγδζλμνρ]$/.test(b)) sound='z';
        if(sound) units.push(...sound);
      }
    }
    const nuclei=[];
    for(let i=0;i<units.length;i++){
      if(vowels.includes(units[i])) nuclei.push(i);
      if(units[i]==='ɣ' && /^[eiɛy]$/.test(units[i+1])) units[i]='ʝ';
    }
    let stress=-1;
    if(nuclei.length>1){
      const n=mark<0?nuclei.length-1:nuclei.indexOf(mark);
      if(n===0) stress=0;
      else{
        const end=nuclei[n], start=nuclei[n-1]+1;
        stress=Math.max(start,end-1);
        for(let i=start;i<end-1;i++) if(onsets.has(units.slice(i,end).join(''))){stress=i;break;}
      }
    }
    let ipa='',kana='';
    for(let i=0;i<units.length;i++){
      const p=units[i],next=units[i+1];
      if(i===stress){ipa+='ˈ';kana+='ˈ';}
      ipa+=p;
      if(vowels.includes(p)){
        const lead=i>0 && !vowels.includes(units[i-1]) && i!==stress ? units[i-1] : '';
        kana+=(rows[lead]||rows[''])[vowels.indexOf(p==='ɛ'?'e':p)];
      } else if(!next || !vowels.includes(next) || i+1===stress){
        kana+=single[p]||'';
      }
    }
    return {ipa,kana};
  }
  window.koine=function koine(s) {
    const words=String(s??'').match(/(?:(?=\p{L})\p{Script=Greek}\p{M}*)+/gu)||[];
    const output=words.map(read).filter(w=>w.ipa);
    return {ipa:'['+output.map(w=>w.ipa).join(' ')+']',kana:output.map(w=>w.kana).join(' ')};
  };
})();
