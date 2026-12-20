/* A spelling-based, pedagogical reading. See PRON_NOTE for the conventions.
   The paths from graphemes to syllables to each display stay aligned. */
(() => {
  'use strict';
  window.ABC = [
    ['Α','α','アルファ','a','[a]','ア','アルファベットの最初は A。小文字は輪っかの右に一筆。'],
    ['Β','β','ベータ','b','[b]','バ行','大文字は B。小文字では縦の線が下まで伸びます。'],
    ['Γ','γ','ガンマ','g','[ɡ]','ガ行','γ は g。γ・κ・ξ・χ の前に来る γ は、鼻に抜ける「ン」です。'],
    ['Δ','δ','デルタ','d','[d]','ダ行','三角のデルタは d。小文字は三角を丸くして、上をくるりと曲げます。'],
    ['Ε','ε','エプシロン','e','[e]','エ','大文字の E を丸くしたら ε。短く「エ」と読みます。'],
    ['Ζ','ζ','ゼータ','z','[zd]','ズ＋ダ行','古典の練習では z と d を続けます。小文字は下にしっぽが出ます。'],
    ['Η','η','エータ','ē','[ɛː]','エー','大文字は H の形でも、音は長い「エー」。ε とペアで覚えましょう。'],
    ['Θ','θ','テータ','th','[tʰ]','タ行＋息','輪の中を横線が通ります。舌先で t を作って、強く息を出します。'],
    ['Ι','ι','イオータ','i','[i]','イ','細い縦棒の「イ」。小文字には点を打ちません。'],
    ['Κ','κ','カッパ','k','[k]','カ行','大文字も小文字も K に似た形。音も k です。'],
    ['Λ','λ','ラムダ','l','[l]','ラ行（l）','λόγος の最初の字。舌先を上の歯の裏につけて、横から息を出します。'],
    ['Μ','μ','ミュー','m','[m]','マ行','大文字 M を思い出して、唇を閉じる m の音。'],
    ['Ν','ν','ニュー','n','[n]','ナ行・ン','小文字は v に似ています。迷ったら大文字 N に戻して n と読みます。'],
    ['Ξ','ξ','クシー','x','[ks]','ㇰㇲ','横線が三本。英語の box の最後に聞こえる k と s をひと続きに。'],
    ['Ο','ο','オミクロン','o','[o]','オ','小さく丸い o。ω と比べて短く「オ」と読みます。'],
    ['Π','π','パイ','p','[p]','パ行','円周率の π。唇を合わせて p だけを取り出します。'],
    ['Ρ','ρ','ロー','r','[r]','ラ行（r）','P にそっくりですが、舌先をふるわせる r の音です。'],
    ['Σ','σ / ς','シグマ','s','[s]','サ行・ㇲ','語末だけ ς に変身。κόσμος には σ と ς が両方出ます。'],
    ['Τ','τ','タウ','t','[t]','タ行','縦と横の線で T。θ より息を弱くして発音します。'],
    ['Υ','υ','ユプシロン','y','[y]','ユ','「イ」と言ったまま唇を丸めます。ου の組み合わせは「ウー」です。'],
    ['Φ','φ','ファイ','ph','[pʰ]','パ行＋息','丸の真ん中に縦線。唇を閉じてから、息を強く出す p です。'],
    ['Χ','χ','カイ','kh','[kʰ]','カ行＋息','X に見える χ は、息を強く出す k。Χριστός の最初の字です。'],
    ['Ψ','ψ','プサイ','ps','[ps]','ㇷ゚ㇲ','三つ又の形。唇で p を作り、間に母音を入れず s に移ります。'],
    ['Ω','ω','オメガ','ō','[ɔː]','オー','アルファからオメガまで。最後の文字は長い「オー」です。']
  ];
  window.PRON_NOTE = '古典期のアッティカ方言を参考に、新約の綴りを比較のために読んでいます。η は開いたエー [ɛː]、ω は開いたオー [ɔː]、ει は [eː]、ου は時代差のあるうち後の [uː] を採りました。下書きの ι もイの渡り音として読みます。ζ は [zd] と仮定します。α・ι・υ の長さは曲アクセント・長音記号・下書きの ι で判断できる場合のみ長く示し、それ以外は短く仮置きします。θ・φ・χ は t・p・k に強い息を添えます。古典式は高さで区別します。鋭は高い音 ˥（長い母音や二重母音では ˧˥）、重は上昇を抑えた ˧、曲は一音節内で下がる ˥˩。カナではそれぞれ ↗・→・↘ を音節の前に置きます。重の音高には議論があり、ここでは無印より少し高い音を採ります。';
  const consonants = {
    β:['b','b','ㇷ゙','b'],γ:['g','ɡ','ㇰ゙','g'],δ:['d','d','ㇳ゙','d'],ζ:['z','zd','ㇲ゙ㇳ゙','d','ㇲ゙'],
    θ:['th','tʰ','ㇳ','t'],κ:['k','k','ㇰ','k'],λ:['l','l','ㇽ','r'],μ:['m','m','ㇺ','m'],ν:['n','n','ン','n'],
    ξ:['x','ks','ㇰㇲ','s','ㇰ'],π:['p','p','ㇷ゚','p'],ρ:['r','r','ㇽ','r'],σ:['s','s','ㇲ','s'],ς:['s','s','ㇲ','s'],
    τ:['t','t','ㇳ','t'],φ:['ph','pʰ','ㇷ゚','p'],χ:['kh','kʰ','ㇰ','k'],ψ:['ps','ps','ㇷ゚ㇲ','s','ㇷ゚']
  };
  const vowels = {
    α:['a','a','a',''],ε:['e','e','e',''],η:['ē','ɛː','e','ー'],ι:['i','i','i',''],ο:['o','o','o',''],υ:['y','y','y',''],ω:['ō','ɔː','o','ー'],
    αι:['ai','ai̯','a','イ'],ει:['ei','eː','e','ー'],οι:['oi','oi̯','o','イ'],υι:['yi','yi̯','y','イ'],
    αυ:['au','au̯','a','ウ'],ευ:['eu','eu̯','e','ウ'],ηυ:['ēu','ɛːu̯','e','ーウ'],ου:['ou','uː','u','ー']
  };
  const rows = {
    '':'ア イ ウ エ オ ユ', h:'ハ ヒ フ ヘ ホ ヒュ', b:'バ ビ ブ ベ ボ ビュ', g:'ガ ギ グ ゲ ゴ ギュ', d:'ダ ディ ドゥ デ ド デュ',
    z:'ザ ズィ ズ ゼ ゾ ズュ',t:'タ ティ トゥ テ ト テュ', k:'カ キ ク ケ コ キュ', r:'ラ リ ル レ ロ リュ', m:'マ ミ ム メ モ ミュ',
    n:'ナ ニ ヌ ネ ノ ニュ', p:'パ ピ プ ペ ポ ピュ', s:'サ スィ ス セ ソ スュ'
  };
  for (const k of Object.keys(rows)) rows[k] = rows[k].split(' ');
  const clusters = new Set(('βλ βρ γλ γν γρ δρ θλ θν θρ κλ κν κρ κτ μν πλ πν πρ πτ σβ σγ σθ σκ σλ σμ σπ στ σφ σχ τρ φθ φλ φρ χθ χλ χρ σκλ σκρ σπλ σπρ στρ σφρ').split(' '));
  const letter = /(?=\p{L})\p{Script=Greek}\p{M}*/gu;
  const word = /(?:(?=\p{L})\p{Script=Greek}\p{M}*)+/gu;
  const accentMarks = {'\u0301':'\u0301','\u0300':'\u0300','\u0342':'\u0302','\u0302':'\u0302'};
  const capFirst = s => s[0].toUpperCase()+s.slice(1);
  const join = (items,key) => items.map(t=>t[key]).join('');
  function tokens(s) {
    const chars = [...s.matchAll(letter)].map(([g])=>{
      const d = g.normalize('NFD');
      return {g,c:d[0].toLowerCase(),marks:d.slice(1),upper:d[0]!==d[0].toLowerCase()};
    });
    const out = [];
    for (let i=0;i<chars.length;i++) {
      let {g,c,marks,upper} = chars[i];
      const n = chars[i+1];
      if (n && vowels[c+n.c] && !marks && !/[\u0308\u0345]/u.test(n.marks)) {
        g += n.g; c += n.c; marks = n.marks; i++;
      }
      const rough = marks.includes('\u0314');
      if (vowels[c]) {
        let [tr,ipa,row,suffix] = vowels[c];
        const accent = accentMarks[marks.match(/[\u0300\u0301\u0342\u0302]/u)?.[0]] || '';
        const sub = marks.includes('\u0345');
        if (/^[αιυ]$/.test(c) && (sub || accent==='\u0302' || marks.includes('\u0304'))) {
          tr += '\u0304'; ipa+='ː'; suffix = 'ー';
        }
        if (marks.includes('\u0308')) tr+='\u0308';
        tr = ((rough?'h':'')+tr+accent+(sub?'i':'')).normalize('NFC');
        if (sub) {ipa+='i̯';suffix+='イ'}
        if (upper) tr=capFirst(tr);
        if (rough) ipa='h'+ipa;
        out.push({g,c,tr,ipa,v:true,row,suffix,rough,accent});
      } else {
        let [tr,ipa,kana,onset,pre=''] = consonants[c] || [g,g,g,''];
        if (c==='γ' && n && 'γκξχ'.includes(n.c)) { tr='n'; ipa='ŋ'; kana='ン'; }
        if (c==='ρ' && rough) { tr='rh'; ipa='r̥'; }
        if (n && c===n.c && 'κπτσ'.includes(c)) kana='ッ';
        if (upper) tr=capFirst(tr);
        out.push({g,c,tr,ipa,kana,onset,pre,v:false});
      }
    }
    return out;
  }
  function syllables(t) {
    const units=[];
    let start=0, prev=-1;
    for (let i=0;i<t.length;i++) {
      if (!t[i].v) continue;
      if (prev>=0) {
        let boundary=Math.max(prev+1,i-1);
        for (let k=Math.max(prev+1,i-3);k<i-1;k++) {
          if (clusters.has(join(t.slice(k,i),'c'))) {boundary=k;break;}
        }
        units.push(t.slice(start,boundary));
        start=boundary;
      }
      prev=i;
    }
    if (start<t.length) units.push(t.slice(start));
    return units;
  }
  function kana(units) {
    const i = units.findIndex(t=>t.v);
    if (i<0) return join(units,'kana');
    const v=units[i];
    const last = i>0 && !v.rough ? units[i-1] : null;
    const row = v.rough?'h':last?.onset || '';
    const lead = join(units.slice(0, last?i-1:i),'kana') + (last?.pre || '');
    return lead + rows[row]['aiueoy'.indexOf(v.row)] + v.suffix + join(units.slice(i+1),'kana');
  }
  window.pron = function pron(input) {
    const text = String(input ?? '');
    let tr='', ipa='', katakana='', prev=0;
    const parts=[],letters=[];
    function literal(str) {
      tr+=str; katakana+=str;
      ipa+=str.replace(/[,.;··!?;]/gu,'');
    }
    for (const m of text.matchAll(word)) {
      literal(text.slice(prev,m.index));
      const ts=tokens(m[0]);
      prev=m.index+m[0].length;
      for (const t of ts) letters.push([t.g,t.tr,'['+t.ipa+']',kana([t])]);
      const syl=syllables(ts);
      for (let i=0;i<syl.length;i++) {
        const u=syl[i], v=u.find(t=>t.v), a=v?.accent;
        const pitch=a==='\u0301'?(/[ː̯]/.test(v.ipa)||v.c.length>1?'˧˥':'˥'):a==='\u0300'?'˧':a==='\u0302'?'˥˩':'';
        const arrow=a==='\u0301'?'↗':a==='\u0300'?'→':a==='\u0302'?'↘':'';
        const roman=join(u,'tr'), sound=u.map(t=>t.ipa+(t.v?pitch:'')).join(''), reading=arrow+kana(u);
        tr+=roman; ipa+=(i?'.':'')+sound; katakana+=reading;
        parts.push([join(u,'g'),roman,'['+sound+']',reading]);
      }
    }
    literal(text.slice(prev));
    return {tr,ipa:'['+ipa.trim()+']',kana:katakana,parts,letters};
  };
})();
