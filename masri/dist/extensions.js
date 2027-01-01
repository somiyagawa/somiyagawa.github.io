// Install after the course data and before card IDs are assigned. Keep the existing public order.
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
  apply();
})();

// Masri v403 overlay: a small public supplement for the dual/plural relative-pronoun lesson.
// It is independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：双数・複数の関係代名詞と格',pattern:'先行詞 ＋ اللذان／اللذين・الذين ＋ 関係節 ／ カイロ口語 illi',explanation:'フスハーでは男性双数の関係代名詞が主格 اللذان、対格・属格 اللذين となり、男性人称複数は الذين です。女性双数は اللتان／اللتين、女性複数は اللاتي／اللائي。カイロ口語の作例は illi にまとめ、音声はカイロ口語のみです。',hook:'二人を主役として指す名札は ـان、二人に会った・二人を見たときの名札は ـين。会話では illi にまとめます。',examples:[
    {ar:'قابلت الباحثين اللي اتكرّموا في المؤتمر.',lat:'ʔābalt il-bāḥteyn illi itkarramu fi il-muʔtamar.',ja:'学会で表彰された二人の研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ il-bāḥteyn 二人の研究者・対格 ｜ illi 関係標識 ｜ itkarramu 表彰された・複数 ｜ fi で ｜ il-muʔtamar 学会',wg:['会った・私','二人の研究者・対格','関係標識','表彰された・複数','で','学会']},
    {ar:'راجعت الورقتين اللي اتصوّروا امبارح.',lat:'rāgaʕt il-waraʔteyn illi itṣawwaru embāreḥ.',ja:'昨日撮影された二枚の紙を見直しました。',gloss:'rāgaʕt 見直した・私 ｜ il-waraʔteyn 二枚の紙・対格 ｜ illi 関係標識 ｜ itṣawwaru 撮影された・複数 ｜ embāreḥ 昨日',wg:['見直した・私','二枚の紙・対格','関係標識','撮影された・複数','昨日']},
    {ar:'سلّمت على المدرّستين اللي اتعيّنوا جديد.',lat:'sallamt ʕala il-mudarris-teyn illi itʕayynu gidīd.',ja:'新しく採用された二人の女性教師に挨拶しました。',gloss:'sallamt 挨拶した・私 ｜ ʕala に ｜ il-mudarris-teyn 二人の女性教師・前置詞後 ｜ illi 関係標識 ｜ itʕayynu 採用された・複数 ｜ gidīd 新しく',wg:['挨拶した・私','に','二人の女性教師・前置詞後','関係標識','採用された・複数','新しく']}
  ],drill:{ja:'フスハーの説明で男性双数を主格・対格／属格に分け、カイロ口語の illi へ言い換えます。',tokens:['الباحثَيْنِ','اللذَيْنِ','كُرِّما','في','المؤتمرِ'],lat:'al-bāḥithayni alladhayni kurrimā fī al-muʔtamar.',why:'フスハーの男性双数は主格なら الباحثان اللذان、目的語・前置詞後なら الباحثين اللذين。会話では il-bāḥteyn illi itkarramu とし、illi は格で変化しません。',wg:['二人の研究者・対格','二人・関係代名詞・対格','表彰された・二人','で','学会・属格']}};
  const audio={'ʔābalt il-bāḥteyn illi itkarramu fi il-muʔtamar.':['45315e08dc61e5c3','24e292c313e6712a'],'rāgaʕt il-waraʔteyn illi itṣawwaru embāreḥ.':['ea477bb3c9321f50','71424e0a848bcd2e'],'sallamt ʕala il-mudarris-teyn illi itʕayynu gidīd.':['f1cf71549245ac3b','bacb32d2845be618']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,8);if(typeof window!=='undefined'&&window.CairoAudio) for(const [k,v] of Object.entries(audio)) window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v404 overlay: a small public supplement for feminine/plural relative pronouns.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：女性形・複数形の関係代名詞と格',pattern:'女性双数 اللتان／اللتين ＋ 女性複数 اللاتي／اللائي ／ カイロ口語 illi',explanation:'フスハーでは女性双数の関係代名詞が主格で اللتان、対格・属格で اللتين。女性複数は اللاتي または اللائي、男性人称複数は الذين です。カイロ口語の作例は illi にまとめ、音声はカイロ口語のみです。',hook:'女性二人を主役として指す名札は ـتان、目的語・前置詞後は ـتين。女性複数の名札は اللاتي／اللائي の一枚で、会話では全部 illi に畳みます。',examples:[
    {ar:'قابلت الباحثتين اللي اتكرّموا في الندوة.',lat:'ʔābalt il-bāḥsetēn illi itkarramu fi n-nadwa.',ja:'研究会で表彰された二人の女性研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ il-bāḥsetēn 二人の女性研究者・対格 ｜ illi 関係標識 ｜ itkarramu 表彰された・複数 ｜ fi で ｜ n-nadwa 研究会',wg:['会った・私','二人の女性研究者・対格','関係標識','表彰された・複数','で','研究会']},
    {ar:'راجعت الصفحات اللي اتصوّرت امبارح.',lat:'rāgaʕt iṣ-ṣafḥāt illi itṣawwarit embāreḥ.',ja:'昨日撮影されたページを見直しました。',gloss:'rāgaʕt 見直した・私 ｜ iṣ-ṣafḥāt そのページ・複数 ｜ illi 関係標識 ｜ itṣawwarit 撮影された・女性単数形 ｜ embāreḥ 昨日',wg:['見直した・私','そのページ・複数','関係標識','撮影された・女性単数形','昨日']},
    {ar:'سلّمت على المدرّسات اللي اتعيّنوا جديد.',lat:'sallamt ʕala il-mudarrisāt illi itʕayynu gidīd.',ja:'新しく採用された女性教師たちに挨拶しました。',gloss:'sallamt 挨拶した・私 ｜ ʕala に ｜ il-mudarrisāt 女性教師・複数・前置詞後 ｜ illi 関係標識 ｜ itʕayynu 採用された・複数 ｜ gidīd 新しく',wg:['挨拶した・私','に','女性教師・複数・前置詞後','関係標識','採用された・複数','新しく']}
  ],drill:{ja:'フスハーの女性双数を主格・対格／属格に分け、女性複数の اللاتي／اللائي と区別してから、カイロ口語の illi へ言い換えます。',tokens:['الباحثتَيْنِ','اللّتَيْنِ','كُرِّمتا','في','الندوةِ'],lat:'al-bāḥithatayn allatayn kurrimatā fī an-nadwa.',why:'女性双数は主格なら الباحثتان اللتان、目的語・前置詞後なら الباحثتين اللتين。女性複数は الباحثات اللاتي／اللائي とし、会話では il-bāḥsetēn illi itkarramu のように illi にまとめます。',wg:['二人の女性研究者・対格','二人・女性関係代名詞・対格','表彰された・二人・女性','で','研究会・属格']}};
  const audio={'ʔābalt il-bāḥsetēn illi itkarramu fi n-nadwa.':['af398e814a1f613f','4ae911ef41b9b33c'],'rāgaʕt iṣ-ṣafḥāt illi itṣawwarit embāreḥ.':['e825795e2f3f6600','7c8fea2fd2ca57fc'],'sallamt ʕala il-mudarrisāt illi itʕayynu gidīd.':['e61d3082c5a05a5f','87ca5b09cbcae702']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,9);if(typeof window!=='undefined'&&window.CairoAudio) for(const [k,v] of Object.entries(audio)) window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v406 overlay: where Fusha relative markers may be omitted.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：関係代名詞を省略できる場所・できない場所',pattern:'不定先行詞 ＋ 直接節（関係代名詞なし）／ 定先行詞 ＋ 関係代名詞 ＋ 戻り代名詞',explanation:'フスハーでは不定名詞を後ろの節が説明するとき、関係代名詞を置かずに二つの節を続けられます。定名詞では الذي／التي などを置き、節内で先行詞が動詞の目的語なら ـهُ／ـها、前置詞の目的語なら فيه／فيها のような戻り代名詞を省略できません。所有関係では後続名詞に ـهُ／ـها を付けます。カイロ口語は不定名詞の作例では illi を置かず、定名詞の会話では illi と戻りの -hā／-u を使います。サイーディーは複数の方言群なので、地点を特定しない形を一律に当てはめません。音声はカイロ口語のみです。',hook:'先行詞がまだ「ある研究者」なら、後ろの節をそのまま足します。「その研究者」と指さしたら illi／الذي の札を置き、目的語・前置詞・所有の空席には戻り代名詞を残します。札を省略できるのは不定の入口だけ、と覚えます。',examples:[
    {ar:'في باحث بيقرا المخطوطة.',lat:'fī bāḥes biyʔra il-maḫṭūṭa.',ja:'写本を読んでいる研究者がいます。',gloss:'fī いる ｜ bāḥes 研究者・不定 ｜ biyʔra 読む・彼・未完了 ｜ il-maḫṭūṭa その写本',wg:['いる','研究者・不定','読む・彼','その写本']},
    {ar:'دخلت المكتبة اللي ذاكرت فيها.',lat:'daḫalt il-maktaba illi zākart fīha.',ja:'私が勉強した図書館に入りました。',gloss:'daḫalt 入った・私 ｜ il-maktaba その図書館 ｜ illi 関係標識 ｜ zākart 勉強した・私 ｜ fīha その中で・それ',wg:['入った・私','その図書館','関係標識','勉強した・私','その中で・それ']},
    {ar:'قابلت الراجل اللي كتابه قديم.',lat:'ʔābalt ir-rāgil illi kitābu ʔadīm.',ja:'本が古い男性に会いました。',gloss:'ʔābalt 会った・私 ｜ ir-rāgil その男性 ｜ illi 関係標識 ｜ kitābu 彼の本 ｜ ʔadīm 古い',wg:['会った・私','その男性','関係標識','彼の本','古い']}
  ],drill:{ja:'不定の「写本を読む研究者がいる」では関係標識を足さず、定の「私が勉強した図書館」では illi と fīha を残します。所有なら kitābu（彼の本）のように後続名詞へ戻りを付けます。',tokens:['في','باحث','بيقرأ','المخطوطة'],lat:'fī bāḥes biyʔra il-maḫṭūṭa.',why:'フスハーの不定先行詞＋節では الذي／التي を省略できます。目的語・前置詞・所有の位置では戻り代名詞を省略せず、会話では定名詞の後ろに illi を置きます。ここではカイロ口語の独立作例だけを再生し、サイーディーやフスハーの音声を作りません。',wg:['いる','研究者・不定','読む・彼','その写本']}};
  const audio={'fī bāḥes biyʔra il-maḫṭūṭa.':['f77d3aa0bf3632d8','82a643d660bafb47'],'daḫalt il-maktaba illi zākart fīha.':['0b71cfb246f6bd0a','a2fd3e17ec3fda64'],'ʔābalt ir-rāgil illi kitābu ʔadīm.':['0bd2538b92320535','a924c178a99a06a0']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,11);if(typeof window!=='undefined'&&window.CairoAudio) for(const [k,v] of Object.entries(audio)) window.CairoAudio[k]=v;return true};
  apply();
})();
// Masri v407 overlay: preposition and possessive resumptives in relative clauses.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：前置詞付き関係節と所有の戻り代名詞',pattern:'定名詞 ＋ الذي／التي ＋ 動詞・前置詞・所有の戻り代名詞 ／ カイロ口語 illi',explanation:'フスハーでは、先行詞が関係節内の目的語なら ـهُ／ـها、前置詞の目的語なら فيه／فيها、所有者なら後続名詞の ـهُ／ـها を残します。カイロ口語でも illi と كتبته／فيها／أخوه のように戻りを聞き取ります。サイーディーは地点差を含むため、一形を全域へ一般化しません。音声はカイロ口語のみです。',hook:'関係節の中に三つの空席を描きます。動詞の目的語なら ـهُ／ـها、前置詞の後なら فيه／فيها、所有者なら後ろの名詞に ـهُ／ـها。illi が入口で、戻り代名詞が先行詞へ戻る矢印です。',examples:[
    {ar:'قريت الكتاب اللي كتبته امبارح.',lat:'ʔarēt il-kitāb illi katabto embāreḥ.',ja:'昨日私が書いた本を読みました。',gloss:'ʔarēt 読んだ・私 ｜ il-kitāb その本 ｜ illi 関係標識 ｜ katabto 書いた・私・それ ｜ embāreḥ 昨日',wg:['読んだ・私','その本','関係標識','書いた・私・それ','昨日']},
    {ar:'دخلت القاعة اللي قعدت فيها.',lat:'daḫalt il-ʔāʕa illi ʔaʕadt fīha.',ja:'私が座った部屋に入りました。',gloss:'daḫalt 入った・私 ｜ il-ʔāʕa その部屋 ｜ illi 関係標識 ｜ ʔaʕadt 座った・私 ｜ fīha その中で・それ',wg:['入った・私','その部屋','関係標識','座った・私','その中で・それ']},
    {ar:'قابلت الباحث اللي شفت أخوه.',lat:'ʔābalt il-bāḥes illi šuft aḫūh.',ja:'私は、その兄弟を見た研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ il-bāḥes その研究者 ｜ illi 関係標識 ｜ šuft 見た・私 ｜ aḫūh 彼の兄弟',wg:['会った・私','その研究者','関係標識','見た・私','彼の兄弟']}
  ],drill:{ja:'本・部屋・研究者の三例を、目的語・前置詞・所有に分けます。フスハーでは الكتابُ الذي كتبتُهُ、القاعةُ التي جلستُ فيها、الباحثُ الذي رأيتُ أخاهُ。会話では illi と كتبته／فيها／أخوه を対応させます。',tokens:['القاعة','التي','جلست','فيها'],lat:'il-ʔāʕa illi ʔaʕadt fīha.',why:'前置詞の目的語が先行詞なら、フスハーもカイロ口語も前置詞に戻り代名詞を残します。所有関係では後続名詞に ـهُ／ـها が付きます。サイーディーは地点ごとの記述を確認せず、カイロ口語の音声を地域方言の証拠にしません。',wg:['その部屋','関係標識','座った・私','その中で・それ']}};
  const audio={'ʔarēt il-kitāb illi katabto embāreḥ.':['c14780efc1b00b66','77caaae98266fb80'],'daḫalt il-ʔāʕa illi ʔaʕadt fīha.':['cbf53476fdeed4c2','f842bb697f26599b'],'ʔābalt il-bāḥes illi šuft aḫūh.':['7bb354434db43ef0','f672e3c7b697d1c2'],'il-ʔāʕa illi ʔaʕadt fīha.':['e7b28172ea6aecae','faccfc862888c3ca']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,12);if(typeof window!=='undefined'&&window.CairoAudio)for(const [k,v] of Object.entries(audio))window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v408 overlay: record Saidi regional scope with place labels.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'サイーディー：地点を明記して方言の範囲を記録する',pattern:'min ＋ 地点名 ＋ カイロ口語の文 ／ サイーディーの形は地点別資料で照合',explanation:'サイーディーは単一の一様なアクセントではなく、カイロ南方からアスワン周辺までの複数の地域変種をまとめた呼び名です。北部（ギーザ、ベニ・スエフ、ミニヤー、ファイユーム）と南部（アシュート、ソハーグ、ケナ、アスワン）には差が報告されています。研究記録では min＋地点名 で話者・資料の場所を固定します。下の作例はカイロ口語で、サイーディーの発話例ではありません。音声はカイロ口語のみです。',hook:'地図のピンを先に置いてから音声を聞きます。min il-minya／min Asyūṭ／min Aswān が地点ラベルです。ラベルは方言形そのものではなく、どこで記録されたかを固定する安全札。サイーディーやノビーン語へ自動変換しません。',examples:[
    {ar:'في باحث من المنيا بيقرا المخطوطة.',lat:'fī bāḥes min il-minya biyʔra il-maḫṭūṭa.',ja:'ミニヤー出身の研究者が写本を読んでいます。',gloss:'fī ある ｜ bāḥes 研究者 ｜ min 〜から・出身 ｜ il-minya ミニヤー ｜ biyʔra 読む・進行 ｜ il-maḫṭūṭa その写本',wg:['ある','研究者','〜から・出身','ミニヤー','読む・進行','その写本']},
    {ar:'قابلت باحث من أسيوط في المؤتمر.',lat:'ʔābalt bāḥes min Asyūṭ fi il-muʔtamar.',ja:'私は会議でアシュート出身の研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ bāḥes 研究者 ｜ min 〜から・出身 ｜ Asyūṭ アシュート ｜ fi で ｜ il-muʔtamar 会議',wg:['会った・私','研究者','〜から・出身','アシュート','で','会議']},
    {ar:'التسجيل ده من أسوان، مش من القاهرة.',lat:'it-tasgīl da min Aswān, miš min il-qāhira.',ja:'この録音はアスワンのもので、カイロのものではありません。',gloss:'it-tasgīl この録音 ｜ da これ ｜ min 〜から・出所 ｜ Aswān アスワン ｜ miš 否定 ｜ min 〜から・出所 ｜ il-qāhira カイロ',wg:['この録音','これ','〜から・出所','アスワン','否定','〜から・出所','カイロ']}
  ],drill:{ja:'地図ラベルを三つの地点に差し替え、文はカイロ口語のまま読みます。min il-minya、min Asyūṭ、min Aswān の後ろに、話者・資料・録音のどれかを続けます。',tokens:['في','باحث','من','المنيا','بيقرا','المخطوطة'],lat:'fī bāḥes min il-minya biyʔra il-maḫṭūṭa.',why:'min＋地点名は出所・出身地を明示する記録用の型です。地点を先に固定すると、ある地域で報告された形をサイーディー全域やカイロ口語へ誤って一般化しにくくなります。例文と再生音声はカイロ口語だけで、サイーディーの音声資料ではありません。',wg:['ある','研究者','〜から・出身','ミニヤー','読む・進行','その写本']}};
  const audio={'fī bāḥes min il-minya biyʔra il-maḫṭūṭa.':['4a894894a804a5fa','6eca5beafcf85fa'],'ʔābalt bāḥes min Asyūṭ fi il-muʔtamar.':['56c36a9c25bd3c82','d13c1ccec9dce5f9'],'it-tasgīl da min Aswān, miš min il-qāhira.':['2e8d3f4051540027','b7694763ed871465']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,13);if(typeof window!=='undefined'&&window.CairoAudio)for(const [k,v] of Object.entries(audio))window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v409 overlay: Fusha relative-clause exceptions.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：不定先行詞でも戻り代名詞を省略しない例外',pattern:'不定名詞 ＋ 節（関係標識なし）＋ 目的語・前置詞・所有の戻り代名詞 ／ カイロ口語も同じ空席を保持',explanation:'フスハーの不定関係節では الذي／التي を置かずに節を続けられますが、先行詞が節内の直接目的語・前置詞目的語・所有者なら戻り代名詞を省略できません。カイロ口語の例文はこの条件を illi なしで示しますが、再生音声はカイロ口語だけです。',hook:'不定の先行詞は illi／الذي の札を省けますが、目的語・前置詞・所有の空席は消せません。『ある写本—読んだ-それ』『ある研究者—話した-彼と』『ある本—題名-彼の』の三つの戻り矢印を描きます。',examples:[
    {ar:'لقيت مخطوطة قريتها امبارح.',lat:'ʔēt maḫṭūṭa ʔarētu embāreḥ.',ja:'昨日私が読んだ写本を見つけました。',gloss:'ʔēt 見つけた・私 ｜ maḫṭūṭa 写本・不定 ｜ ʔarētu 読んだ・私・それ ｜ embāreḥ 昨日',wg:['見つけた・私','写本・不定','読んだ・私・それ','昨日']},
    {ar:'عدّيت على باحث اتكلمت معاه.',lat:'ʕaddēt ʕala bāḥes itkallamt maʕāh.',ja:'話をした研究者のそばを通りました。',gloss:'ʕaddēt 通った・私 ｜ ʕala 〜のそばを ｜ bāḥes 研究者・不定 ｜ itkallamt 話した・私 ｜ maʕāh 彼と',wg:['通った・私','〜のそばを','研究者・不定','話した・私','彼と']},
    {ar:'في كتاب عنوانه واضح.',lat:'fī kitāb ʕunwānu wāḍeḥ.',ja:'題名が明らかな本があります。',gloss:'fī ある ｜ kitāb 本・不定 ｜ ʕunwānu その題名・彼の ｜ wāḍeḥ 明らかな',wg:['ある','本・不定','その題名・彼の','明らかな']}
  ],drill:{ja:'三つの不定先行詞で、関係標識を足さずに戻り代名詞だけを残します。直接目的語は -ha、前置詞目的語は maʕāh、所有は ʕunwānu です。主語位置なら一致だけで戻り代名詞は不要です。',tokens:['لقيت','مخطوطة','قريتها','امبارح'],lat:'ʔēt maḫṭūṭa ʔarētu embāreḥ.',why:'不定関係節では関係代名詞を省けますが、目的語・前置詞目的語・所有者の位置を空にできません。フスハーの قرأتُها／معه／عنوانه と、カイロ口語の ʔarētu／maʕāh／ʕunwānu を対応させます。例文と音声はカイロ口語の独立作例で、サイーディーやノビーン語の形ではありません。',wg:['見つけた・私','写本・不定','読んだ・私・それ','昨日']}};
  const audio={'ʔēt maḫṭūṭa ʔarētu embāreḥ.':['21962145538a349b','766c39ce259859e5'],'ʕaddēt ʕala bāḥes itkallamt maʕāh.':['60867b151d07de4c','95e293f22e03797b'],'fī kitāb ʕunwānu wāḍeḥ.':['a1f4599b35061841','612935443dd82a0c']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,14);if(typeof window!=='undefined'&&window.CairoAudio)for(const [k,v] of Object.entries(audio))window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v410 overlay: stacked passive, prepositional and possessive relatives.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：受身・前置詞・所有が重なる関係節',pattern:'定名詞 ＋ الذي／التي ＋ 受身主語・前置詞目的語・所有接尾辞を重ねる ／ カイロ口語 illi',explanation:'複数の関係節が続くときも、空席の種類を一つずつ判定します。受身動詞の主語なら戻り代名詞を置かず、前置詞の目的語なら فيه／فيها を残し、所有者なら後続名詞に ـهُ／ـها を付けます。カイロ口語では illi を使い、itkatab・fīha・kitābu のように役割を聞き分けます。例文と音声はカイロ口語だけです。',hook:'三つの矢印を別々に色分けします。受身の主語は動詞の一致だけ、前置詞の席は fīha、所有の席は kitābu。illi が何でも代行するのではなく、空席ごとに戻り先を残します。',examples:[
    {ar:'قريت الكتاب اللي اتكتب في المكتبة اللي قعدت فيها.',lat:'ʔarēt il-kitāb illi itkatab fi il-maktaba illi ʔaʕadt fīha.',ja:'私が座った図書館で書かれた本を読みました。',gloss:'ʔarēt 読んだ・私 ｜ il-kitāb その本 ｜ illi 関係標識 ｜ itkatab 書かれた ｜ fi で ｜ il-maktaba その図書館 ｜ illi 関係標識 ｜ ʔaʕadt 座った・私 ｜ fīha その中で',wg:['読んだ・私','その本','関係標識','書かれた','で','その図書館','関係標識','座った・私','その中で']},
    {ar:'قابلت الباحث اللي كتابه اتراجع في اللجنة.',lat:'ʔābalt il-bāḥes illi kitābu itrāgaʕ fi il-lagna.',ja:'委員会で本が査読された研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ il-bāḥes その研究者 ｜ illi 関係標識 ｜ kitābu 彼の本 ｜ itrāgaʕ 査読された ｜ fi で ｜ il-lagna 委員会',wg:['会った・私','その研究者','関係標識','彼の本','査読された','で','委員会']},
    {ar:'دخلت القاعة اللي الصور اتعلقت فيها.',lat:'daḫalt il-ʔāʕa illi iṣ-ṣuwar itʕallaʔit fīha.',ja:'写真が掛けられた部屋に入りました。',gloss:'daḫalt 入った・私 ｜ il-ʔāʕa その部屋 ｜ illi 関係標識 ｜ iṣ-ṣuwar その写真・複数 ｜ itʕallaʔit 掛けられた ｜ fīha その中に',wg:['入った・私','その部屋','関係標識','その写真・複数','掛けられた','その中に']}
  ],drill:{ja:'受身主語・前置詞目的語・所有を三色で分けます。受身は戻り代名詞なし、場所は fīha、所有は kitābu。二つの illi があっても、それぞれの節の空席を別に追います。',tokens:['الكتاب','الذي','كتب','في','المكتبة','التي','جلست','فيها'],lat:'il-kitāb illi itkatab fi il-maktaba illi ʔaʕadt fīha.',why:'フスハーでは受身節の主語には戻り代名詞を置かず、前置詞目的語には فيها を残します。所有関係では كتابه のように後続名詞へ接尾辞を付けます。カイロ口語の itkatab／fīha／kitābu は対応する役割を示す独立作例で、サイーディーやノビーン語の証拠ではありません。',wg:['その本','関係代名詞','書かれた・受身','で','その図書館','関係代名詞・女性','座った・私','その中で']}};
  const audio={'ʔarēt il-kitāb illi itkatab fi il-maktaba illi ʔaʕadt fīha.':['99d177a1ea21a71b','e3b6ea17770f563e'],'ʔābalt il-bāḥes illi kitābu itrāgaʕ fi il-lagna.':['be90c35e0b35acc2','cf2a6c3da0a6f7f8'],'daḫalt il-ʔāʕa illi iṣ-ṣuwar itʕallaʔit fīha.':['71eb4f31cf9679f8','35ca2a2f26e183e9']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,15);if(typeof window!=='undefined'&&window.CairoAudio)for(const [k,v] of Object.entries(audio))window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v411 overlay: long-distance embedded subject, object and possessive relatives.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：長距離で埋め込む主語・目的語・所有の関係節',pattern:'名詞 ＋ الذي／التي ＋ 関係節（その中に別の関係節）を一段ずつ追う ／ カイロ口語 illi',explanation:'関係節の中にさらに関係節が入るときは、先行詞ごとに空席を一つずつ確定します。主語なら動詞の一致だけ、直接目的語なら ـهُ／ـها、前置詞目的語なら فيه／فيها、所有者なら後続名詞の ـهُ／ـها を残します。長距離の文でも、最も近い名詞へ戻す矢印と、外側の名詞へ戻す矢印を混同しません。下の三例は研究旅行向けのカイロ口語作例で、フスハーの説明と音声を分離し、サイーディー・ノビーン語へ一般化しません。',hook:'長い文を一気に訳さず、外側→内側→外側の三段の矢印を描きます。研究を読んだ対象の -ha、会った研究者の -u、題名の所有者の -u、場所の fīha を別の色にします。戻り代名詞は近い名詞を探す手がかりですが、受身主語には置きません。',examples:[
    {ar:'قريت الدراسة اللي الباحث اللي قابلته شرحها في الندوة.',lat:'ʔarēt id-dirāsa illi il-bāḥes illi ʔābaltu šaraḥha fi n-nadwa.',ja:'私が会った研究者が研究会で説明した論文を読みました。',gloss:'ʔarēt 読んだ・私 ｜ id-dirāsa その研究・論文 ｜ illi 関係標識 ｜ il-bāḥes その研究者 ｜ illi 関係標識 ｜ ʔābaltu 会った・私・彼 ｜ šaraḥha 説明した・彼・それ ｜ fi で ｜ n-nadwa 研究会',wg:['読んだ・私','その研究・論文','関係標識','その研究者','関係標識','会った・私・彼','説明した・彼・それ','で','研究会']},
    {ar:'دخلت المكتبة اللي الكتاب اللي عنوانه واضح اتحط فيها.',lat:'daḫalt il-maktaba illi il-kitāb illi ʕunwānu wāḍeḥ itḥaṭṭ fīha.',ja:'題名が明瞭な本が置かれた図書館に入りました。',gloss:'daḫalt 入った・私 ｜ il-maktaba その図書館 ｜ illi 関係標識 ｜ il-kitāb その本 ｜ illi 関係標識 ｜ ʕunwānu その題名・彼の ｜ wāḍeḥ 明瞭な ｜ itḥaṭṭ 置かれた ｜ fīha その中に',wg:['入った・私','その図書館','関係標識','その本','関係標識','その題名・彼の','明瞭な','置かれた','その中に']},
    {ar:'سلمت على الدكتور اللي اتراجع بحثه في اللجنة اللي اشتغلت فيها.',lat:'sallamt ʕala id-duktūr illi itrāgaʕ baḥsu fi il-lagna illi ištaġalt fīha.',ja:'私がそこで働いた委員会で論文が査読された先生に挨拶しました。',gloss:'sallamt 挨拶した・私 ｜ ʕala 〜に ｜ id-duktūr その先生 ｜ illi 関係標識 ｜ itrāgaʕ 査読された ｜ baḥsu 彼の研究・論文 ｜ fi で ｜ il-lagna その委員会 ｜ illi 関係標識 ｜ ištaġalt 働いた・私 ｜ fīha その中で',wg:['挨拶した・私','〜に','その先生','関係標識','査読された','彼の研究・論文','で','その委員会','関係標識','働いた・私','その中で']}
  ],drill:{ja:'まず外側の名詞を決め、次に内側の関係節を一つずつ閉じます。研究を説明した対象は -ha、会った研究者は -u、題名の所有者は -u、場所は fīha。受身の itḥaṭṭ／itrāgaʕ は主語の戻り代名詞を持ちません。',tokens:['قريت','الدراسة','اللي','الباحث','اللي','قابلته','شرحها','في','الندوة'],lat:'ʔarēt id-dirāsa illi il-bāḥes illi ʔābaltu šaraḥha fi n-nadwa.',why:'フスハーの الذي／التي と العائد の条件を、外側と内側の二段以上の関係節へ適用する練習です。目的語・前置詞目的語・所有者の席には戻り代名詞を残し、受身主語の席には置きません。再生音声はカイロ口語の独立作例で、サイーディーやノビーン語の証拠ではありません。',wg:['読んだ・私','その研究・論文','関係標識','その研究者','関係標識','会った・私・彼','説明した・彼・それ','で','研究会']}};
  const audio={'ʔarēt id-dirāsa illi il-bāḥes illi ʔābaltu šaraḥha fi n-nadwa.':['dff9606249df9a58','b15b7334a99abb96'],'daḫalt il-maktaba illi il-kitāb illi ʕunwānu wāḍeḥ itḥaṭṭ fīha.':['6693072cc39e0273','d9238bb2e5fb300e'],'sallamt ʕala id-duktūr illi itrāgaʕ baḥsu fi il-lagna illi ištaġalt fīha.':['5ff98c1f89e72bc5','1796fb3f9864b030']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title))DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,16);if(typeof window!=='undefined'&&window.CairoAudio)for(const [k,v] of Object.entries(audio))window.CairoAudio[k]=v;return true};
  apply();
})();

// Masri v412 overlay: dual, plural and case endings inside relative clauses.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：双数・複数・格語尾が関係節に重なるとき',pattern:'双数・複数名詞 ＋ الذي／التي・اللذان／اللذين ＋ 関係節（格語尾と戻り代名詞を一つずつ追う）／カイロ口語 illi',explanation:'フスハーでは先行詞が双数なら اللذان（主格）／اللذين（対格・属格）、女性双数なら اللتان／اللتين、複数人なら الذين、非人称複数なら التي を選び、名詞と関係代名詞の格・性・数をそろえます。関係節内の目的語・前置詞目的語・所有者には ـهُ／ـها／ـهم などの戻り代名詞を残します。カイロ口語の会話では関係標識を一律 illi とし、双数名詞や複数の接尾辞を聞き取ります。下の音声はすべてカイロ口語の教材用作例で、フスハーの格語尾を発音する音声やサイーディー・ノビーン語へ自動切替しません。',hook:'まず双数・複数の名詞に色を付け、次にフスハーの関係代名詞の格を選びます。最後に関係節の中の目的語・前置詞・所有の空席へ -hum／-ha などの戻り矢印を置きます。音声では illi と接尾辞を聞き、格語尾は読み上げずに分析欄で確認します。',examples:[
    {ar:'قريت البحثين اللي الباحثين اللي قابلتهم ناقشوهم.',lat:'ʔarēt il-baḥsēn illi il-bāḥesēn illi ʔābalthum nāʔašūhum.',ja:'私が会った二人の研究者が議論した二つの研究を読みました。',gloss:'ʔarēt 読んだ・私 ｜ il-baḥsēn 二つの研究 ｜ illi 関係標識 ｜ il-bāḥesēn 二人の研究者 ｜ illi 関係標識 ｜ ʔābalthum 会った・私・彼ら ｜ nāʔašūhum 議論した・彼ら・それら',wg:['読んだ・私','二つの研究','関係標識','二人の研究者','関係標識','会った・私・彼ら','議論した・彼ら・それら']},
    {ar:'شفت الصفحتين اللي الباحثة راجعتهم في النسخة اللي عندها.',lat:'šuft iṣ-ṣafḥtēn illi il-bāḥesa rāgaʕethum fi n-nusḫa illi ʕandaha.',ja:'その研究者が手元の版で確認した二つのページを見ました。',gloss:'šuft 見た・私 ｜ iṣ-ṣafḥtēn 二つのページ ｜ illi 関係標識 ｜ il-bāḥesa その女性研究者 ｜ rāgaʕethum 確認した・彼女・それら ｜ fi で ｜ n-nusḫa その版 ｜ illi 関係標識 ｜ ʕandaha 彼女の手元に',wg:['見た・私','二つのページ','関係標識','その女性研究者','確認した・彼女・それら','で','その版','関係標識','彼女の手元に']},
    {ar:'قابلت الباحثتين اللي كتابهم اتراجع في اللجنة.',lat:'ʔābalt il-bāḥestēn illi kitābhum itrāgaʕ fi il-lagna.',ja:'本が委員会で査読された二人の女性研究者に会いました。',gloss:'ʔābalt 会った・私 ｜ il-bāḥestēn 二人の女性研究者 ｜ illi 関係標識 ｜ kitābhum 彼女らの本 ｜ itrāgaʕ 査読された ｜ fi で ｜ il-lagna 委員会',wg:['会った・私','二人の女性研究者','関係標識','彼女らの本','査読された','で','委員会']}
  ],drill:{ja:'双数の先行詞 البحثين／الصفحتين と الباحثتين、複数の戻り代名詞 -hum を確認します。フスハーの主格なら اللذان／اللتان、対格・属格なら اللذين／اللتين、男性複数なら الذين ですが、カイロ口語の音声ではすべて illi として聞きます。格語尾を音声に混ぜず、分析欄で形を対照してください。',tokens:['قريت','البحثين','اللي','الباحثين','اللي','قابلتهم','ناقشوهم'],lat:'ʔarēt il-baḥsēn illi il-bāḥesēn illi ʔābalthum nāʔašūhum.',why:'フスハーの関係代名詞は先行詞の性・数・格に合わせますが、関係節内の目的語は別に戻り代名詞を要求します。例では双数名詞と複数接尾辞を保ちながら、再生はカイロ口語の illi・-hum だけに限定します。サイーディーやノビーン語の語形・音声へ一般化しません。',wg:['読んだ・私','二つの研究','関係標識','二人の研究者','関係標識','会った・私・彼ら','議論した・彼ら・それら']}};
  const audio={'ʔarēt il-baḥsēn illi il-bāḥesēn illi ʔābalthum nāʔašūhum.':['7376fec281728854','b9f5d5ef99197c03'],'šuft iṣ-ṣafḥtēn illi il-bāḥesa rāgaʕethum fi n-nusḫa illi ʕandaha.':['90a261ae1f8e1792','1fbdfcaa0d14f0be'],'ʔābalt il-bāḥestēn illi kitābhum itrāgaʕ fi il-lagna.':['8f29d1e92c994ee9','eae637329cea358c']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title))DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,17);if(typeof window!=='undefined'&&window.CairoAudio)for(const [k,v] of Object.entries(audio))window.CairoAudio[k]=v;return true};
  apply();
})();

// Recovered after existing material to avoid renumbering previously available public cards.
// Masri v405 overlay: resumptive pronouns in passive and object relative clauses.
// Independently authored; no external text, image, or audio is copied.
(()=>{
  const lesson={title:'フスハー：関係節の受身と省略できない戻り代名詞',pattern:'定名詞 ＋ الذي／التي ＋ 受身節 ／ 目的語・前置詞の戻り代名詞',explanation:'フスハーでは先行詞が関係節内の主語なら動詞の一致または受身形だけで戻り代名詞を置きません。動詞の目的語や前置詞の目的語なら ـهُ／ـها などの العائد を残します。カイロ口語では定名詞の後ろに illi を置き、it- や -hā で戻りを示します。音声はカイロ口語のみです。',hook:'関係節の中に空いた席が主語なら動詞の一致が埋め、目的語や前置詞の席なら戻り代名詞で先行詞へ矢印を戻します。受身は行為者を隠して結果を前面に出します。',examples:[
    {ar:'قريت الكتاب اللي اتكتب امبارح.',lat:'ʔarēt il-kitāb illi itkatab embāreḥ.',ja:'昨日書かれた本を読みました。',gloss:'ʔarēt 読んだ・私 ｜ il-kitāb その本 ｜ illi 関係標識 ｜ itkatab 書かれた ｜ embāreḥ 昨日',wg:['読んだ・私','その本','関係標識','書かれた','昨日']},
    {ar:'قريت الكتاب اللي قريته امبارح.',lat:'ʔarēt il-kitāb illi ʔarētu embāreḥ.',ja:'昨日私が読んだ本を読みました。',gloss:'ʔarēt 読んだ・私 ｜ il-kitāb その本 ｜ illi 関係標識 ｜ ʔarētu 読んだ・私・それ ｜ embāreḥ 昨日',wg:['読んだ・私','その本','関係標識','読んだ・私・それ','昨日']},
    {ar:'دخلت القاعة اللي قعدت فيها.',lat:'daḫalt il-ʔāʕa illi ʔaʕadt fīha.',ja:'私が座った部屋に入りました。',gloss:'daḫalt 入った・私 ｜ il-ʔāʕa その部屋 ｜ illi 関係標識 ｜ ʔaʕadt 座った・私 ｜ fīha その中に・彼女',wg:['入った・私','その部屋','関係標識','座った・私','その中に・彼女']}
  ],drill:{ja:'私が座った部屋に入りました。',tokens:['دخلت','القاعة','اللي','قعدت','فيها'],lat:'daḫalt il-ʔāʕa illi ʔaʕadt fīha.',why:'fīha の -ha が部屋を受けます。フスハーでは الكتابُ الذي كُتِبَ أمسِ は先行詞が受身節の主語なので戻り代名詞を置きません。一方、الكتابُ الذي قرأتُهُ أمسِ は読む動詞の目的語が先行詞なので ـهُ を残します。会話の il-kitāb illi ʔarētu embāreḥ も同じ戻りを保ちます。',wg:['入った・私','その部屋','関係標識','座った・私','その中に・それ']}};
  const audio={'ʔarēt il-kitāb illi itkatab embāreḥ.':['15a8a599aa457dd6','bbf660c2013846f7'],'ʔarēt il-kitāb illi ʔarētu embāreḥ.':['5c0ae7be76b65caa','f78ca626519dd78c'],'daḫalt il-ʔāʕa illi ʔaʕadt fīha.':['cbf53476fdeed4c2','f842bb697f26599b']};
  const apply=()=>{if(typeof DATA==='undefined'||!Array.isArray(DATA.grammar))return false;if(!DATA.grammar.some(x=>x.title===lesson.title)) DATA.grammar.push(lesson);const p=DATA.pathways?.find(x=>x.id==='advanced');const u=p?.units?.at(-1);if(u)u.lessons=Math.max(u.lessons||0,10);if(typeof window!=='undefined'&&window.CairoAudio) for(const [k,v] of Object.entries(audio)) window.CairoAudio[k]??=v;return true};
  apply();
})();

{
 const last=DATA.chapters.at(-1);
 if(last?.file==='advancedLab'){
  last.size=DATA.grammar.length-last.start;
  DATA.pathways[last.tier].units[last.unit].lessons=last.size;
 }
}

// v415. The compact home index and the expanded curriculum are separate objects.
// Match by title so an updated packed course never receives this lesson twice.
function applyTravel415(data){
 const old=data.lessons.findIndex(l=>l.title==="ミニヤ・アマルナ｜長距離列車の乗換と乗り場を確認する");
 if(old<0)return;
 const light=!data.lessons[old].cards.length;
 if(!light){
  Object.assign(data.lessons[old],{"pattern":"nāzil（降りる）と aġayyar（乗り換える）を walla（それとも）でつなぐ。","focus":"ʔoṭr 列車・raṣīf 乗り場・biyitlaʕ 出発する・nāzil 降りる・aġayyar 乗り換える・biyiwʔaf 停まる・tazkira 切符・ḥagz 予約・šāša 画面・šubbāk 窓口","sources":[["https://enr.gov.eg/o-city/obs/enr/railway/en/booktickets","Egyptian National Railways 公式予約画面｜出発地・到着地・列車番号・切符の確認項目"],["https://coelang.tufs.ac.jp/modules/ar-eg/dmod/index.php?l=e","TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）｜依頼・確認・移動表現"],["https://yaanieh.com/topic/transportation/","Yaani Eh｜交通語彙（駅・列車・切符）"],["https://yaanieh.com/topic/basics/","Yaani Eh｜基本語彙（尋ねる・待つ・確認する）"],["https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=535","Lexique d’arabe dialectal du Caire｜切符を表す تذكرة（辞書形 tazkara、会話では tazkira）"]],"listen":[{"n":3,"question":"どこでの乗換について問い合わせるように言われましたか。","answers":["ミニヤ","ベニ・ハサン","カイロ"],"correct":0,"why":"fi il-Minya が問い合わせる乗換の場所。乗換の必要性を断定する返事ではありません。"},{"n":7,"question":"切符の条件をどこで確認しますか。","answers":["窓口","食堂","修道院の入口"],"correct":0,"why":"rāgiʕ il-bayānāt ʕand iš-šubbāk で、窓口で情報を確認します。"},{"n":10,"question":"いつ列車と乗り場を確認しますか。","answers":["出発前","到着後","翌月"],"correct":0,"why":"ʔabl is-safar で、旅行の前に確認すると言っています。"}]});
  // Preserve the recorded clip IDs when correcting the transcription of غ.
  const audio=window.CairoAudio;
  for(const c of data.lessons[old].cards){
   const key=c.lat;
   if(!key.includes('it-taghyīr'))continue;
   c.lat=key.replace('it-taghyīr','it-taġyīr');
   if(audio?.[key])audio[c.lat]??=audio[key];
  }
  if(audio?.['it-taghyīr'])audio['it-taġyīr']??=audio['it-taghyīr'];
  const previous=data.dialogues.find(x=>x?.lesson===old);
  const tips=["ʔoṭr・raṣīf・šāša を駅の三つのカードで結びます。","nāzil は降りる動作、aġayyar は別の交通手段への乗換。","biyiwʔaf「停まる」を聞いたら、ʔadd ēh「どのくらい」に耳を向けます。","tazkira が切符、ḥagz が予約。窓口の šubbāk と組にします。","maḥaṭṭa と gadwal を未確認ラベル付きで復唱します。","harāgiʕ と raṣīf を二重チェックにします。"];
  if(previous)for(const i of [1,2,3])previous.turns[i].tip=tips[i];
 }
 const title="アスワン｜送迎の変更を聞き、手帳の2か所を直す";
 if(data.lessons.some(x=>x.title===title)||data.lessons.length!==356)return;
 data.lessons.push(light?{title,series:'travel',cards:[]}:{"series":"travel","title":"アスワン｜送迎の変更を聞き、手帳の2か所を直す","goal":"朝9時・入口とメモしていた迎えの時刻と場所を、電話で一つずつ聞き返す。","pattern":"場所は itġayyar、時刻は itġayyarit。新しい値 ＋ badal ＋ 元の値。","tip":"ノビーン語調査へ向かう前の架空の送迎連絡です。手帳の時刻と集合場所を別々に直し、最後に文字での確認を頼みます。調査の連絡に使うカイロ口語です。ノビーン語やアスワンの地域方言の例ではありません。実際の運行や施設の出入口は現地で確認してください。","focus":"makān 場所・itġayyar 変わった・maḫrag 出口・madḫal 入口・kamān 〜も・ġayyarna 変更した・badal 〜の代わりに・astanna 私が待つ・barra 外・risāla メッセージ","sources":[["https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/094.html","東京外国語大学「年月日」時刻の言い方"],["https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/054.html","東京外国語大学「過去形の作り方1」主語に応じた語尾"],["https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=22","Lexique d’arabe dialectal du Caire｜badal の意味と語順"]],"cards":[{"ar":"المكان اتغيّر؟","lat":"il-makān itġayyar?","ja":"待ち合わせ場所が変わったんですか。","wg":["定・場所","変わった・男単"],"gloss":"定・場所 / 変わった・男単","memo":"まず手帳の地図欄を指し、makān と言ってから変化を尋ねます。","note":"主語は男性名詞 makān。itġayyar は「変わった」。語尾を3枚目と聞き比べます。","protagonist":"male","speaker":"researcher"},{"ar":"أيوه، عند المخرج، مش عند المدخل.","lat":"aywa, ʕand il-maḫrag, miš ʕand il-madḫal.","ja":"はい、出口のところです。入口のところではありません。","wg":["はい","〜の所で","定・出口","〜ではない","〜の所で","定・入口"],"gloss":"はい / 〜の所で / 定・出口 / 〜ではない / 〜の所で / 定・入口","memo":"ドアを出る自分を思い浮かべ、maḫrag の最後で g を止めます。","note":"miš の後ろが取り消される場所。maḫrag は「出る」ḫ-r-g、madḫal は「入る」d-ḫ-l。喉の摩擦音 ḫ の位置も違います。","protagonist":"male","speaker":"staff"},{"ar":"والساعة اتغيّرت كمان؟","lat":"wis-sāʕa itġayyarit kamān?","ja":"では、時刻も変わったんですか。","wg":["それで＋定・時刻","変わった・女単","〜も"],"gloss":"それで＋定・時刻 / 変わった・女単 / 〜も","memo":"時計の絵に小さな t を書き足します。","note":"sāʕa は女性名詞。itġayyar-it の語末の t に注目。話し手や聞き手の性別による違いではありません。","protagonist":"male","speaker":"researcher"},{"ar":"أيوه، غيّرنا الميعاد.","lat":"aywa, ġayyarna il-miʕād.","ja":"はい、こちらで時間を変更しました。","wg":["はい","変えた・私たち","定・約束の時刻"],"gloss":"はい / 変えた・私たち / 定・約束の時刻","memo":"変更した担当者たちを指して、語末の na を言います。","note":"itġayyar「変わった」に対し、ġayyar-na は「私たちが変えた」。ġ は有声の摩擦音で、g とは別の音です。","protagonist":"male","speaker":"staff"},{"ar":"يعني عشرة بدل تسعة؟","lat":"yaʕni ʕašara badal tisʕa?","ja":"つまり、9時を10時に変更ですね。","wg":["つまり","10","〜の代わりに","9"],"gloss":"つまり / 10 / 〜の代わりに / 9","memo":"先に新しい数字を丸で囲み、badal の後ろの数字を消します。","note":"「新しい値 ＋ badal ＋ 元の値」の順です。最後の数字だけを手帳に写すと逆になります。","protagonist":"male","speaker":"researcher"},{"ar":"أيوه، الساعة عشرة الصبح.","lat":"aywa, is-sāʕa ʕašara iṣ-ṣubḥ.","ja":"はい、朝10時です。","wg":["はい","定・時刻","10","定・朝"],"gloss":"はい / 定・時刻 / 10 / 定・朝","memo":"10の横に太陽を書きます。","note":"iṣ-ṣubḥ の ṣ は普通の s より舌の奥を引きます。末尾の ḥ まで息を通します。","protagonist":"male","speaker":"staff"},{"ar":"يعني أستنى عند المخرج؟","lat":"yaʕni astanna ʕand il-maḫrag?","ja":"では、出口のところで待てばいいですか。","wg":["つまり","私が待つ","〜の所で","定・出口"],"gloss":"つまり / 私が待つ / 〜の所で / 定・出口","memo":"胸を指して a、出口を指して maḫrag。","note":"astanna は話し手自身の行動の確認。次の指示 istanna と語頭の母音が違います。","protagonist":"male","speaker":"researcher"},{"ar":"أيوه، استنّى برّه عند المخرج.","lat":"aywa, istanna barra ʕand il-maḫrag.","ja":"はい、出口の外で待ってください。","wg":["はい","待って・男性単数","外で","〜の所で","定・出口"],"gloss":"はい / 待って・男性単数 / 外で / 〜の所で / 定・出口","memo":"出口を越えてから立ち止まるところを想像します。","note":"bar-ra は r を重ねます。istanna はこの作例で男性一人に向ける指示です。","protagonist":"male","speaker":"staff"},{"ar":"ممكن تبعت لي الميعاد الجديد في رسالة؟","lat":"mumkin tibʕat li l-mīʕād il-gidīd fi risāla?","ja":"新しい時刻をメッセージで送ってもらえますか。","wg":["可能？","送る・あなた男単","私に","定・約束の時刻","定・新しい","〜で","メッセージ"],"gloss":"可能？ / 送る・あなた男単 / 私に / 定・約束の時刻 / 定・新しい / 〜で / メッセージ","memo":"li で自分を指し、fi risāla で携帯を指します。","note":"li の後は定冠詞の母音を落として l-mīʕād とつなぎます。4枚目と同じ語で、ここでは最初の母音を長く読む形です。","protagonist":"male","speaker":"researcher"},{"ar":"أيوه، هبعت لك رسالة لما أتأكد.","lat":"aywa, habʕat lak risāla lamma atʔakkid.","ja":"はい、確認したらメッセージを送ります。","wg":["はい","送る予定・私","あなたに・男単","メッセージ","〜したら","私が確認する"],"gloss":"はい / 送る予定・私 / あなたに・男単 / メッセージ / 〜したら / 私が確認する","memo":"まず確認の印、次に送信の印。口に出すときは送る話が先です。","note":"ha- はこれからの行動。lamma 以下が送信のきっかけです。送信済みという意味ではありません。","protagonist":"male","speaker":"staff"}],"listen":[{"n":1,"question":"取り消されたのはどちらの場所？","answers":["出口","入口","両方"],"correct":1,"why":"miš が打ち消しているのは直後の ʕand il-madḫal です。"},{"n":2,"question":"追加で変更の有無を尋ねているのは？","answers":["料金","人数","時刻"],"correct":2,"why":"sāʕa と女性形 itġayyarit、最後の kamān「〜も」が目印です。"},{"n":4,"question":"新しく提案された時刻は？","answers":["10時","9時","9時10分"],"correct":0,"why":"badal の前にある ʕašara が新しい値、後ろにある tisʕa が元の値です。"},{"n":7,"question":"どこで待ちますか。","answers":["入口の外","出口の外","出口の内側"],"correct":1,"why":"barra で外側、maḫrag で出口が決まります。"},{"n":9,"question":"メッセージはいつ届く予定ですか。","answers":["送信済み","乗車したあと","担当者が確認したら"],"correct":2,"why":"habʕat はこれから送ること。lamma atʔakkid でそのタイミングを示します。"}]});
 data.dialogues.push(light?null:{"series":"travel","lesson":356,"title":"旅行121｜送迎の時刻と集合場所の訂正","partner":"送迎担当者（架空・男性）","goal":"朝9時・入口とメモしていた迎えの時刻と場所を、電話で一つずつ聞き返す。","turns":[{"ask":"356-0","reply":"356-1","cue":"以前は入口で待つ予定でした。場所が変わったか聞いてください。","tip":"まず手帳の地図欄を指し、makān と言ってから変化を尋ねます。","accept":["المكان اتغيّر؟"]},{"ask":"356-2","reply":"356-3","cue":"集合場所に続いて、時間も変わったか尋ねてください。","tip":"時計の絵に小さな t を書き足します。","accept":["والساعة اتغيّرت كمان؟"]},{"ask":"356-4","reply":"356-5","cue":"手帳には9時とあります。新しい10時を先に言って聞き返してください。","tip":"先に新しい数字を丸で囲み、badal の後ろの数字を消します。","accept":["يعني عشرة بدل تسعة؟"]},{"ask":"356-6","reply":"356-7","cue":"自分が出口で待つのでよいか確認してください。","tip":"胸を指して a、出口を指して maḫrag。","accept":["يعني أستنى عند المخرج؟"]},{"ask":"356-8","reply":"356-9","cue":"新しい時刻をメッセージで送ってもらいましょう。","tip":"li で自分を指し、fi risāla で携帯を指します。","accept":["ممكن تبعت لي الميعاد الجديد في رسالة؟"]}]});
}
applyTravel415(DATA);
