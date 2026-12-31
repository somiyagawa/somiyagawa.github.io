// Masri v402 overlay. Keeps the packed v401 curriculum and appends one
// independently authored grammar lesson without copying external教材.
(()=>{
  const lesson={title:'フスハー：定名詞の関係代名詞と受身節',pattern:'定名詞 ＋ الذي／التي／اللذان／اللذين ＋ 受身動詞節',explanation:'フスハーでは既知の名詞を後ろから説明するとき、先行詞の性・数に合わせて関係代名詞を置きます。双数は主格で اللذان、対格・属格で اللذين。受身過去は行為者を前面に出さず結果を述べます。会話ではカイロ口語の illi＋it- と対照します。音声はカイロ口語のみです。',hook:'既知の本にラベルを貼るように関係代名詞を置き、受身は出来上がった状態だけを示す箱として覚えます。',examples:[
    {ar:'قريت الكتاب اللي اتكتب امبارح.',lat:'ʔarēt il-kitāb illi itkatab embāreḥ.',ja:'昨日書かれた本を読みました。',gloss:'ʔarēt 読んだ・私 ｜ il-kitāb その本 ｜ illi 関係標識 ｜ itkatab 書かれた ｜ embāreḥ 昨日',wg:['読んだ・私','その本','関係標識','書かれた','昨日']},
    {ar:'قابلت الباحثة اللي اتكرّمت في المؤتمر.',lat:'ʔābalt il-bāḥta illi itkarramit fi il-muʔtamar.',ja:'学会で表彰された女性研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ il-bāḥta その女性研究者 ｜ illi 関係標識 ｜ itkarramit 表彰された ｜ fi で ｜ il-muʔtamar 学会',wg:['会った・私','その女性研究者','関係標識','表彰された','で','学会']},
    {ar:'شفت الصور اللي اتاخدت في الحفلة.',lat:'šuft iṣ-ṣuwar illi itʔāḫdit fi il-ḥafla.',ja:'祝賀会で撮られた写真を見ました。',gloss:'šuft 見た・私 ｜ iṣ-ṣuwar その写真・複数 ｜ illi 関係標識 ｜ itʔāḫdit 撮られた ｜ fi で ｜ il-ḥafla 祝賀会',wg:['見た・私','その写真・複数','関係標識','撮られた','で','祝賀会']}
  ],drill:{ja:'既知の本を指して、昨日書かれた本だと説明します。',tokens:['قريت','الكتاب','اللي','اتكتب','امبارح'],lat:'ʔarēt il-kitāb illi itkatab embāreḥ.',why:'定名詞の後ろには illi、受身の itkatab で「書かれた」を表します。',wg:['読んだ・私','その本','関係標識','書かれた','昨日']}};
  const audio={'ʔarēt il-kitāb illi itkatab embāreḥ.':['15a8a599aa457dd6','22 4ba0f60b9e9884'.replace(' ','')],'ʔābalt il-bāḥta illi itkarramit fi il-muʔtamar.':['327af7091ff6b6f5','47f172c28c93550a'],'šuft iṣ-ṣuwar illi itʔāḫdit fi il-ḥafla.':['53d53bf9aaed1663','57e0fbd7d39a12c8']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,7);if(typeof window!=='undefined'&&window.CairoAudio) for(const [k,v] of Object.entries(audio)) window.CairoAudio[k]=v;return true};
  if(!apply()&&typeof setInterval==='function'){const t=setInterval(()=>{if(apply())clearInterval(t)},50);setTimeout(()=>clearInterval(t),10000)}
})();
