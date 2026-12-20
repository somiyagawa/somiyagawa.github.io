// Broad, teaching-oriented syllables. Values are targets for comparison rather than measurements.
// n/g = alveolar/velar nasal at the right edge, V = rounded front, E = unrounded back, L = lateral.
const twSyllables=Object.fromEntries(`
ai aɪ アイ
ba pa パ
bai paɪ パイ
ban pan パn
bang pɑŋ パg
bao pɑʊ パオ
bei peɪ ペイ
ben pən ペn
bi pi ピ
bian pjɛn ピェn
bie pjɛ ピェ
bo pwɔ プォ
bu pu プ
cai tsʰaɪ ツァイ
ce tsʰɤ ツォE
chang tʂʰɑŋ チャg
che tʂʰɤ チョE
cheng tʂʰəŋ チェg
chou tʂʰoʊ チョウ
chu tʂʰu チュ
chuan tʂʰwan チュアn
ci tsʰɹ̩ ツS
cong tsʰʊŋ ツォg
da ta タ
dang tɑŋ タg
dao tɑʊ タオ
de tə タA
dian tjɛn ティェn
diao tjɑʊ ティァオ
ding tiŋ ティg
dong tʊŋ トg
dou toʊ トウ
du tu トゥ
duan twan トゥアn
dui tweɪ トゥエイ
duo twɔ トゥオ
er ɚ アルR
fa fa ファ
fang fɑŋ ファg
fei feɪ フェイ
fen fən フェn
feng fəŋ フェg
fu fu フ
gai kaɪ カイ
gang kɑŋ カg
gao kɑʊ カオ
ge kɤ コE
gei keɪ ケイ
gen kən ケn
gong kʊŋ コg
gou koʊ コウ
gu ku ク
guai kwaɪ クァイ
guan kwan クァn
guo kwɔ クォ
hai xaɪ ハイ
han xan ハn
hao xɑʊ ハオ
he xɤ ホE
hen xən ヘn
hou xoʊ ホウ
hu xu フ
hua xwa フア
huan xwan フアn
hui xweɪ フエイ
huo xwɔ フオ
ji tɕi チ
jia tɕja チャ
jian tɕjɛn チェn
jiao tɕjɑʊ チャオ
jie tɕjɛ チェ
jin tɕin チn
jing tɕiŋ チg
jiu tɕjoʊ チョウ
ju tɕy チュV
jue tɕɥɛ チュVエ
kai kʰaɪ カイ
kan kʰan カn
ke kʰɤ コE
kong kʰʊŋ コg
kou kʰoʊ コウ
ku kʰu ク
kuang kʰwɑŋ クァg
lai laɪ ライ
lan lan ラn
lao lɑʊ ラオ
le lə ラA
li li リ
lian ljɛn リェn
liang ljɑŋ リャg
liao ljɑʊ リャオ
liu ljoʊ リョウ
lu lu ル
luo lwɔ ルオ
lv ly リュV
ma ma マ
man man マn
mang mɑŋ マg
me mə マA
mei meɪ メイ
men mən メn
mian mjɛn ミェn
ming miŋ ミg
mo mwɔ ムォ
na na ナ
ne nə ナA
neng nəŋ ネg
ni ni ニ
nin nin ニn
pai pʰaɪ パイ
pao pʰɑʊ パオ
peng pʰəŋ ペg
pian pʰjɛn ピェn
piao pʰjɑʊ ピャオ
ping pʰiŋ ピg
pu pʰu プ
qi tɕʰi チ
qian tɕʰjɛn チェn
qing tɕʰiŋ チg
qu tɕʰy チュV
ren ɻən レn
ri ɻ̩ ㇻ
ru ɻu ル
san san サn
shan ʂan シャn
shang ʂɑŋ シャg
shao ʂɑʊ シャオ
shei ʂeɪ シェイ
shen ʂən シェn
sheng ʂəŋ シェg
shi ʂɻ̩ ㇱ
shou ʂoʊ ショウ
shu ʂu シュ
shun ʂwən シュエn
shuo ʂwɔ シュオ
si sɹ̩ ㇲ
su su ス
sui sweɪ スエイ
suo swɔ スオ
ta tʰa タ
tai tʰaɪ タイ
tan tʰan タn
te tʰɤ トE
ti tʰi ティ
tian tʰjɛn ティェn
ting tʰiŋ ティg
tong tʰʊŋ トg
tu tʰu トゥ
wan wan ワn
wang wɑŋ ワg
wei weɪ ウェイ
wen wən ウェn
wo wɔ ウォ
wu u ウ
xi ɕi シ
xia ɕja シャ
xian ɕjɛn シェn
xiang ɕjɑŋ シャg
xie ɕjɛ シェ
xin ɕin シn
xing ɕiŋ シg
xiu ɕjoʊ ショウ
xu ɕy シュV
xue ɕɥɛ シュVエ
yan jɛn イェn
yang jɑŋ ヤg
yao jɑʊ ヤオ
ye jɛ イェ
yi i イ
yin in イn
ying iŋ イg
yong jʊŋ ヨg
you joʊ ヨウ
yu y ユV
yun yn ユVn
zai tsaɪ ツァイ
zao tsɑʊ ツァオ
zen tsən ツェn
zhai tʂaɪ チャイ
zhan tʂan チャn
zhang tʂɑŋ チャg
zhao tʂɑʊ チャオ
zhe tʂɤ チョE
zhi tʂɻ̩ チS
zhong tʂʊŋ チョg
zhu tʂu チュ
zhuan tʂwan チュアn
zi tsɹ̩ ツS
zou tsoʊ ツォウ
zu tsu ツ
zui tsweɪ ツゥエイ
zuo tswɔ ツォ
`.trim().split('\n').map(line=>{const [id,ipa,kana]=line.split(' ');return [id,{ipa,kana}]}))
const twOnsets={b:'p',p:'pʰ',m:'m',f:'f',d:'t',t:'tʰ',n:'n',l:'l',g:'k',k:'kʰ',h:'x',j:'tɕ',q:'tɕʰ',x:'ɕ',zh:'tʂ',ch:'tʂʰ',sh:'ʂ',r:'ɻ',z:'ts',c:'tsʰ',s:'s'}
function soundInfo(s){
 const id=s.base, onset=id.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/u)?.[0]||''
 const ini=twOnsets[onset]||'∅',end=id.endsWith('ng')?'ŋ':id.endsWith('n')?'n':''
 const retro=['zh','ch','sh','r'].includes(onset), breath=ini.endsWith('ʰ')
 let {ipa,kana}=twSyllables[id]||{ipa:'?',kana:'?'}
 if(!s.tone){
   if(id==='ge'){ipa='kə';kana='カA'}
   if(id==='zhe'){ipa='tʂə';kana='チャA'}
 }
 const extra={V:'ü',S:'舌',R:'ɚ',E:'ɤ',A:'ə',n:'n',g:'ŋ'}
 const pre=(retro?'<sup>後</sup>':'')+(['l','f','x'].includes(ini)?'<sup>'+ini+'</sup>':'')+(breath?'<sup class="asp">ʰ</sup>':'')
 const jp=pre+kana.replace(/[VSEARng]/g,x=>(x==='n'||x==='g'?'ン':'')+'<sup>'+extra[x]+'</sup>')
 return {ipa,ini,end,jp}
}
const contoursTW=['⁰','˥','˧˥','˨˩','˥˩']
function kanaUnit(s){
 const tone=s.tone, d=['M4 6h1','M1 2h10','M1 9Q6 9 11 2','M1 6Q5 10 11 10','M1 2L11 10'][tone]
 return `<span class="ksyl k${tone}">${soundInfo(s).jp}<span class="kmark">${tone}<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span></span>`
}
function glossWords(x){
 return lexiconTW[x.zh]||x.parts||[[x.zh,x.py||pyText(x.zh),x.ja]]
}
function wordRows(x,{compact=false,passive=false,words=glossWords(x)}={}){
 let i=0
 const tag=passive?'span':'button'
 const cells=words.map(([w,p,g])=>{
  i+=w.length
  const punct=/[，。？！、]/.test(x.zh[i]||'')?x.zh[i++]:''
  const syl=sylSeq(w).filter(a=>!a.pause)
  const ipa=syl.map(s=>soundInfo(s).ipa+contoursTW[s.tone]).join('.')
  const skel=syl.map(s=>{const {ini,end}=soundInfo(s);return ini+'…'+end}).join(' · ')
  const gloss=g.replace('あなた（敬称）','あなた（敬）').replace('個別に数える','量詞')
  return `<${tag} class="wordstack" ${passive?'':`data-say="${w}" data-glossword="yes" title="${w} の発音を聞く"`}>
   <span class="whz" lang="zh-TW">${w}${punct?`<span class="stopmark">${punct}</span>`:''}</span>
   ${state.script==='bpm'?'':`<span class="wpy">${p}</span>`}
   ${state.script!=='pinyin'?`<span class="wbo" lang="zh-TW">${bpm(w)}</span>`:''}
   <span class="wipa" lang="und-fonipa">[${ipa}]</span>
   <span class="wkana" lang="ja">${syl.map(kanaUnit).join('<span class="ksep">·</span>')}</span>
   <span class="wc">${skel}</span>
   <span class="wja">${gloss}</span>
  </${tag}>`
 }).join('')
 return `<span data-sentence="${x.zh}" class="wordrows ${compact?'short':''}">${cells}</span>`
}
function readTools(){
 return `<div class="readtools"><button data-readhelp="legend">${icon('circle-help',16)}カナ・IPAの読み方</button><button data-consonants="yes" aria-pressed="${!!state.onlyC}">${icon(state.onlyC?'check':'audio-lines',16)}子音だけの行</button><button data-slowword="yes" aria-pressed="${!!state.slowWord}">${icon('turtle',16)}語をゆっくり</button></div>`
}
function soundGuide(){
 return `<p>上から、繁体字・漢語拼音（または注音）・広いIPA表記・発音カナ・日本語グロスです。ひとかたまりが一語です。語を押すと、その語だけを聞けます。</p>
 <h3>声の高さは数字と線で</h3>
 <div class="ktips">${['媽','麻','馬','罵','嗎'].map((z,i)=>`<button data-say="${z}">${z}　${kanaUnit(sylSeq(z)[0])}<small>${['高く保つ','上がる','低く沈む','下がる','軽く短く'][i]}</small></button>`).join('')}</div>
 <p>IPAの声調は ˥、˧˥、˨˩、˥˩ を目安にし、軽声には便宜上 ⁰ を添えます。表は基本の声調です。連読で変わる箇所は例文の「続けて読む例」も確認してください。</p>
 <h3>いつものカナに印を付ける</h3>
 ${[
 ['飽','跑','ʰ は強い息','無印のパは息を抑えた [p]、ʰパは息を出す [pʰ]。どちらにも日本語の濁音を当てず、手のひらで息を感じます。'],
 ['新','星','ンの右肩は舌の位置','n は舌先、ŋ は舌の奥。「宮川」は ŋ から n に移ります。語末にグやヌを付けません。'],
 ['錄','綠','ü はイの舌で唇を丸く','l は舌先を歯茎に当てて横から息を出します。ドイツ語の ü [y] は録音の 錄 lù と緑の 綠 lǜ を聞き分ける鍵です。'],
 ['是','四','後 は舌先を少し後ろへ','ㇱ・ㇲ・ㇻ と「舌」印は、イやウを足さず、子音の構えのまま声を響かせて一音節にします。台湾ではそり舌の程度に個人差があります。'],
 ['哥','的','ɤ と ə は母音のヒント','ɤ はオの構えから唇の丸みをほどきます。ə は舌を中央で緩めて短く。カナを一文字ずつ等拍で読まず、数字一つ分を一音節で。']
 ].map(([a,b,t,d])=>`<div class="kitem"><h4>${t}</h4><div class="ktips">${[a,b].map(z=>`<button data-say="${z}">${icon('volume-2',16)} ${z}　${kanaUnit(sylSeq(z)[0])}<small>${pyText(z)}　[${soundInfo(sylSeq(z)[0]).ipa}${contoursTW[sylSeq(z)[0].tone]}]</small></button>`).join('')}</div><p>${d}</p></div>`).join('')}
 <p>「後」は舌先を少し後ろに寄せる系列です。「ㇱ・ㇲ・ㇻ」の小書きは、余分な母音を避けるために使っています。例えば <b>是</b> の ㇱ と <b>希</b> の シ では、後者だけにイの母音があります。右肩の印に加え、カナの左側の小さな f は下唇と上の歯で、x は舌の奥で摩擦を作る合図です。拼音の h には [x]、x には [ɕ] を当てています。</p><h3>子音だけの行</h3><p>「子音だけの行」をオンにすると、例えば 宮川 は <b>k…ŋ · tʂʰ…n</b> と出ます。… は韻母のうち鼻音末以外を省いた印で、∅ は声母なしです。y・w で始まる拼音はここでは声母なしに整理します。発音ボタンでは語全体が流れます。</p>
 <p class="fine">カナと補助記号はこの教材独自の読み方です。IPAは対立をつかむための代表形です。実際の音声の精密な転写は話者や発話ごとに変わります。</p>`
}


function setTWPrefs(){
 document.documentElement.classList.toggle('with-c',!!state.onlyC)
 $$('[data-consonants]').forEach(el=>{el.setAttribute('aria-pressed',!!state.onlyC);el.innerHTML=icon(state.onlyC?'check':'audio-lines',16)+'子音だけの行'})
 $$('[data-slowword]').forEach(el=>el.setAttribute('aria-pressed',!!state.slowWord))
}
