// Questions are built on demand. Reuse the Cairene paradigms rather than generating affixes.
function buildMasriMorph(mode, filter='all'){
  const bank=[];
  const {verbList,nouns}=MasriReference;
  const has=lat=>Array.isArray(window.CairoAudio?.[lat])&&window.CairoAudio[lat].length===2&&window.CairoAudio[lat].every(Boolean);
  const choice=([ar,lat])=>({ar,lat});
  function put(id,title,ja,base,options,explanation,ref,sample){
    const seen=new Set(),answers=[];
    for(const pair of options){
      if(!pair||seen.has(pair[1]))continue;
      answers.push(choice(pair));
      seen.add(pair[1]);
      if(answers.length===4)break;
    }
    const target=answers[0].lat;
    const audio=has(target)?target:sample&&has(sample[1])?sample[1]:'';
    const example=audio&&audio!==target?sample.join(' ／ '):'';
    bank.push({id,title,ja,...choice(base),answers,explanation,audio,example,ref});
  }

  if(mode==='verb'){
    const pronouns=['私','あなた（男）','あなた（女）','彼','彼女','私たち','あなたたち','彼ら・彼女ら'];
    const subjects=['ana','inta','inti','huwwa','hiyya','iḥna','intu','humma'];
    const series=['過去','裸の非過去','bi- 非過去','ha- 未来'];
    const situations=['済んだことを報告','「〜したい」などの後','習慣として話す','これからの予定'];
    // Prefer forms of this same verb, contrasting person first and series second.
    const rivals=[[5,3,2],[2,6,3],[1,6,3],[4,7,0],[3,2,7],[0,6,7],[2,7,1],[3,6,5]];
    verbList.forEach(({ja,forms},i)=>{
      forms.forEach((row,p)=>row.forEach((answer,s)=>{
        if(filter!=='all'&&String(filter)!==String(s))return;
        const alternates=rivals[p].map(t=>forms[t][s]);
        const options=[answer,...alternates.slice(0,2),row[[2,2,3,1][s]],...alternates,...row,...forms.map(x=>x[s])];
        const citation=p===3&&s===0?0:3;
        const peers=forms.map((r,n)=>r[s][1]===answer[1]&&n!==p?subjects[n]:null).filter(Boolean);
        const contrast=alternates.find(x=>x[1]!==answer[1]);
        const pastClue=[
          '語末の -t が目印です。','語末の -t が目印です。','語末の -ti に注目。','この形が辞書形です。',
          '過去の女性単数は語末の t とその前の母音に注目。','語末の -na が目印です。','語末の -tu が目印です。','複数を示す語末の -u に注目。'
        ];
        const first=s===0?(p===7&&answer[1]==='gum'?'「来る」の過去の三人称複数は特別な形です。':pastClue[p]):s===1?'人称を示す部分を残して、習慣の b- や未来の ha- を付けません。':s===2?'習慣を表す b- 系列です。':'予定を表す h- 系列です。';
        const clue=s===0?'':`基になる裸の形は ${row[1][1]}。`;
        const compare=peers.length?`${peers.join('、')} も同じ形です。`:
          `${subjects[rivals[p][alternates.indexOf(contrast)]]} なら ${contrast[1]}。`;
        put(`verb-${i}-${p}-${s}`,`${series[s]}の形を選ぶ`,
          `「${ja}」の主語は「${pronouns[p]}」。${situations[s]}。提示形は「${pronouns[citation]}」の過去形。`,
          forms[citation][0],options,`${subjects[p]} ${answer[1]}。${first}${clue}${compare}`,`verbs/${i}`);
      }));
    });
    return bank;
  }

  // Unmarked singular, plural, meaning, change to notice. All other pairs come from the reference table.
  const regular=[
    ['مدرّس','mudarris','مدرّسين','mudarrisīn','男性教師','人を表す語に -īn。'],
    ['مدرّسة','mudarrisa','مدرّسات','mudarrisāt','女性教師','女性の教師なら、語末の -a を -āt に替えます。'],
    ['مصري','maṣri','مصريين','maṣriyyīn','エジプト人（男性）','所属を示す -i の後ろが -iyyīn になります。'],
    ['تسجيل','tasgīl','تسجيلات','tasgīlāt','録音','男性名詞でも -āt を取る語があります。'],
    ['مخطوطة','maḫṭūṭa','مخطوطات','maḫṭūṭāt','写本','最後の ṭ を保って -a から -āt へ。'],
    ['بردية','bardiyya','برديات','bardiyyāt','パピルス文書','-iyya の yy を残して -iyyāt へ。'],
    ['ملاحظة','mulāḥẓa','ملاحظات','mulāḥẓāt','覚え書き','語末の -a を -āt に替えます。'],
    ['مكالمة','mukalma','مكالمات','mukalmāt','通話','最後の m の後ろが -āt になります。'],
    ['طوبة','ṭūba','طوبات','ṭūbāt','レンガ','ṭūb の後ろを -a から -āt に。'],
    ['حاجة','ḥāga','حاجات','ḥagāt','物・用事','この形では初めの ā が短くなり、最後の ā が長くなります。'],
    ['محطة','maḥaṭṭa','محطات','maḥaṭṭāt','駅','ṭṭ を保って -a から -āt へ。'],
    ['ساعة','sāʕa','ساعات','sāʕāt','時間','語末の -a を -āt に替えます。双数は saʕtēn。'],
    ['مرّة','marra','مرّات','marrāt','回・度','rr を保って -a から -āt へ。'],
    ['كلمة','kilma','كلمات','kalimāt','単語','母音の並びも変わり、kalim- に -āt が続きます。'],
    ['قراية','ʔirāya','قرايات','ʔirāyāt','読み方','y の後ろを -a から -āt に。'],
    ['اختلاف','iḫtilāf','اختلافات','iḫtilāfāt','相違','長母音を含む語幹を保ち -āt を添えます。']
  ];
  const pluralGroups=[...nouns.map(g=>g[2]),regular];
  const pluralRows=pluralGroups.flat();
  if(mode==='plural'){
    const samples={
      'šunaṭ':['اسأل السواق عن مكان الشنط.','isʔal is-sawwāʔ ʕan makān iš-šunaṭ.','運転手に荷物の置き場所を聞いてください。'],
      'asʔila':['على ما القطر يوصل، نراجع الأسئلة.','ʕala ma l-ʔaṭr yiwṣal, nirāgiʕ il-asʔila.','列車が着くまでのあいだに質問を見直しましょう。']
    };
    const notes=[
      '語の中の u や ū が目印です。',
      '子音の間に聞こえる長母音 ā に注目。',
      '語幹の中に ā が現れ、その後の子音と母音も変化します。',
      '語頭に a が現れます。語の中の母音も一緒に覚えましょう。',
      '語幹の変化ごと、単数と複数を対にして覚えましょう。'
    ];
    pluralGroups.forEach((group,g)=>group.forEach(([ar,lat,pa,pl,ja,hint],i)=>{
      const other=[...group.slice(i+1),...group.slice(0,i)];
      const options=[[pa,pl],...[other[0],other[Math.floor(other.length/2)],other[other.length-1]].map(x=>x.slice(2,4))];
      put(`plural-${g}-${i}`,'複数形を選ぶ',`「${ja}」を複数形に。`,[ar,lat],options,
        `${lat} → ${pl}。${notes[g]||hint}`,g===5?'grammar/14':'plurals',samples[pl]);
    }));
    return bank;
  }
  if(mode!=='dual'&&mode!=='construct')return [];

  // Dual prompts specify whether the answer should contain the article. These forms are
  // individually attested in the lessons. Mixed definite and unmarked cues use the same base.
  const duals=[
    ['كتاب','kitāb','كتابين','kitabēn','本を二冊','語中の ā が短い a になります。'],
    ['صورة','ṣūra','صورتين','ṣūritēn','写真を二枚','ṣūr- の後ろが -itēn に。'],
    ['دقيقة','diʔīʔa','دقيقتين','diʔiʔtēn','二分間','語中の ī が短くなり、二つ目の ʔ の直後に t が来ます。'],
    ['ورقة','waraʔa','ورقتين','waraʔtēn','紙を二枚','語末の ة に対応する t が ʔ の直後に来ます。'],
    ['سطر','saṭr','سطرين','saṭrēn','二行'],
    ['مرّة','marra','مرّتين','marratēn','二回','教材では marritēn という読みも出ます。'],
    ['مدخل','madḫal','مدخلين','madḫalēn','二つの入口'],
    ['احتمال','iḥtimāl','احتمالين','iḥtimālēn','二つの可能性'],
    ['شنطة','šanṭa','شنطتين','šanṭitēn','かばんを二つ'],
    ['يوم','yōm','يومين','yōmēn','二日間','複数は ayyām。双数は単数の yōm に -ēn を添えます。'],
    ['لغة','luġa','لغتين','luġatēn','二言語','語幹の末尾は luġat-。'],
    ['ساعة','sāʕa','ساعتين','saʕtēn','二時間','ā が短くなり、ʕ の後ろに t が来ます。'],
    ['يافطة','yāfṭa','يافطتين','yāfṭitēn','二つの標識'],
    ['خطّ','ḫaṭṭ','خطّين','ḫaṭṭēn','二本の線','重子音 ṭṭ を保って -ēn を添えます。'],
    ['قطعة','ʔiṭʕa','قطعتين','ʔiṭʕitēn','二つの破片'],
    ['كيس','kīs','كيسين','kisēn','袋を二つ','この教材の音声では ī が短くなります。'],
    ['نسخة','nusḫa','نسختين','nusḫitēn','コピーを二部'],
    ['صفحة','ṣafḥa','صفحتين','ṣafḥitēn','二ページ'],
    ['رقم','raʔm','رقمين','raʔmēn','二つの番号'],
    ['صيدلية','ṣaydaliyya','صيدليتين','ṣaydaliyyitēn','薬局を二軒','-iyya が -iyyitēn になります。'],
    ['حرف','ḥarf','حرفين','ḥarfēn','二文字','複数の ḥurūf と区別しましょう。'],
    ['جملة','gumla','جملتين','gumlitēn','二つの文'],
    ['سرير','sirīr','سريرين','sirīrēn','ベッドを二台'],
    ['كلمة','kilma','الكلمتين','il-kilmitēn','その二語'],
    ['جملة','gumla','الجملتين','il-gumlitēn','その二つの文'],
    ['صوت','ṣōt','الصوتين','iṣ-ṣōtēn','その二つの音'],
    ['تاريخ','tārīḫ','التاريخين','it-tārīḫēn','その二つの日付'],
    ['رقم','raʔm','الرقمين','ir-raʔmēn','その二つの番号'],
    ['قراية','ʔirāya','القرايتين','il-ʔirāyitēn','その二つの読み'],
    ['قطعة','ʔiṭʕa','القطعتين','il-ʔiṭʕitēn','その二つの破片'],
    ['مكان','makān','المكانين','il-makānēn','その二か所'],
    ['نصّ','naṣṣ','النصّين','in-naṣṣēn','その二つの本文'],
    ['معبد','maʕbad','المعبدين','il-maʕbadēn','その二つの神殿'],
    ['ميعاد','mīʕād','الميعادين','il-mīʕādēn','その二つの約束の時刻'],
    ['ناحية','nāḥya','الناحيتين','in-nāḥyitēn','その両側'],
    ['طبقة','ṭabaʔa','الطبقتين','iṭ-ṭabaʔtēn','その二つの層'],
    ['آلة','āla','الآلتين','il-āltēn','その二つの楽器'],
    ['اسم','ism','الاسمين','il-ismēn','その二つの名前'],
    ['ساعة','sāʕa','الساعتين','is-saʕtēn','その二時間','sāʕa の ā が短くなって saʕtēn。'],
    ['عيد','ʕīd','العيدين','il-ʕīdēn','その二つの祝祭'],
    ['دير','dēr','الديرين','id-dērēn','その二つの修道院'],
    ['شنطة','šanṭa','الشنطتين','iš-šanṭitēn','そのかばん二つ'],
    ['سطر','saṭr','السطرين','is-saṭrēn','その二行'],
    ['حتّة','ḥitta','الحتّتين','il-ḥittitēn','その二つの部分'],
    ['استمارة','istimāra','الاستمارتين','il-istimārtēn','その二枚の用紙'],
    ['خيط','ḫēṭ','الخيطين','il-ḫēṭēn','その二本の糸'],
    ['صورة','ṣūra','الصورتين','iṣ-ṣūritēn','その二枚の写真'],
    ['صندوق','ṣandūʔ','الصندوقين','iṣ-ṣandūʔēn','その二つの箱'],
    ['طبعة','ṭabʕa','الطبعتين','iṭ-ṭabʕitēn','その二つの版'],
    ['نقطة','nuʔṭa','النقطتين','in-nuʔṭitēn','その二つの点']
  ];
  const changed=(rows,l)=>rows.find(r=>r[1]===l)?.slice(2,4);
  if(mode==='dual'){
    duals.forEach(([ar,lat,da,dl,ja,note],i)=>{
      const definite=dl.includes('-'), prefix=dl.split('-')[0];
      const stem=definite?dl.split('-')[1]:dl;
      const peer=duals.find(r=>r[1]===lat&&r[3]!==dl);
      const others=duals.filter(r=>r[3].includes('-')===definite&&r[1]!==lat);
      const options=[[da,dl],peer?.slice(2,4),changed(pluralRows,lat),others[i%others.length].slice(2,4),[ar,lat],others[(i+1)%others.length].slice(2,4)];
      const explain=note||(ar.endsWith('ة')?'語末の ة が t として現れ、-ēn が続きます。':'単数の語幹に双数語尾 -ēn が続きます。');
      put(`dual-${i}`,'双数形を選ぶ',`${ja}（定冠詞${definite?'あり':'なし'}）。`,[ar,lat],options,
        `${lat} → ${stem}。${explain}${definite?'ここでは定冠詞 '+prefix+'- を付けます。':''}`,
        i===3?'grammar/64':'grammar/13');
    });
    return bank;
  }

  // A pair of nouns from the site, with the actual reading of the head in that context.
  // Show the isolated noun as a cue. Ask for the first word, not a translation of the whole phrase.
  const phrases=[
    ['صورة','ṣūra','ṣūrit','الجزيرة','il-gizīra','その島の写真'],
    ['مكتبة','maktaba','maktabit','الجامعة','il-gāmʕa','大学の図書館'],
    ['جامعة','gāmʕa','gāmʕit','تسوكوبا','Tsukuba','筑波大学'],
    ['لغة','luġa','luġit','نوبين','Nōbīn','ノビーン語'],
    ['مدّة','mudda','muddit','الصوم','iṣ-ṣōm','断食の期間'],
    ['طريقة','ṭarīʔa','ṭarīʔit','التسجيل','it-tasgīl','録音の方法'],
    ['كوباية','kubbāya','kubbāyit','شاي','šāy','紅茶一杯'],
    ['ناحية','nāḥya','nāḥyit','الشمال','iš-šamāl','北の方角'],
    ['منطقة','minṭaʔa','minṭaʔit','أبو مينا','abu mīna','アブー・ミーナ地区'],
    ['إدارة','idāra','idārit','الدير','id-dēr','修道院の管理部門'],
    ['مدينة','madīna','madīnit','الفيوم','il-fayyūm','ファイユーム市'],
    ['محافظة','muḥāfẓa','muḥāfẓit','سوهاج','sōhāg','ソハーグ県'],
    ['كتابة','kitāba','kitābit','الملاحظات','il-mulāḥaẓāt','メモを取ること'],
    ['بطاقة','biṭāʔa','biṭāʔit','القطعة','il-ʔiṭʕa','資料のカード'],
    ['رسالة','risāla','risālit','الحجز','il-ḥagz','予約のメッセージ'],
    ['حافة','ḥāfa','ḥāfit','الإناء','il-ināʔ','容器の口縁部'],
    ['صفحة','ṣafḥa','ṣafḥit','العنوان','il-ʕinwān','表題紙'],
    ['ورقة','waraʔa','waraʔit','المخطوط','il-maḫṭūṭ','写本の一葉'],
    ['فتحة','fatḥa','fatḥit','الإناء','il-ināʔ','容器の開口部'],
    ['عينة','ʕayyena','ʕayyenit','تراب','turāb','土の試料'],
    ['رئيسة','raʔīsa','raʔīsit','الدير','id-dēr','女性の修道院長'],
    ['شوربة','šurba','šorbit','فراخ','firāḫ','鶏のスープ'],
    ['رسمة','rasma','rasmit','القطاع','il-qiṭāʕ','断面図'],
    ['وحدة','wiḥda','wiḥdit','القياس','il-ʔiyās','測定の単位'],
    ['حتّة','ḥitta','ḥittit','ورق','waraʔ','紙の切れ端'],
    ['حالة','ḥāla','ḥālit','القطعة','il-ʔiṭʕa','資料の状態'],
    ['علامة','ʕalāma','ʕalāmit','استفهام','istifhām','疑問符'],
    ['رتبة','rotba','rotbit','القارئ','il-ʔāriʔ','朗読者の位階'],
    ['شبكة','šabaka','šabakit','الموقع','il-mawʔiʕ','現場の座標網'],
    ['محطة','maḥaṭṭa','maḥaṭṭit','مصر','maṣr','ミスル駅'],
    ['دورة','dōra','dōrit','الشعانين','iš-šaʕānīn','枝の主日の行列'],
    ['نسبة','nisba','nisbit','الطبع','iṭ-ṭabʕ','印刷の倍率'],
    ['خانة','ḫāna','ḫānit','الملاحظات','il-mulāḥẓāt','備考欄'],
    ['خريطة','ḫarīṭa','ḫarīṭit','طنطا','ṭanṭa','タンタの地図'],
    ['نقطة','nuʔṭa','nuʔṭit','التقاطع','it-taʔāṭuʕ','交点'],
    ['قطعة','ʔiṭʕa','ʔiṭʕit','طينة','ṭīna','粘土の小片'],
    ['تذكرة','tazkara','tazkarit','الرجوع','ir-rugūʕ','帰りの切符'],
    ['إعادة','iʕāda','iʕādit','الطبع','iṭ-ṭabʕ','再印刷'],
    ['طبقة','ṭabaʔa','ṭabaʔit','الصوت','iṣ-ṣōt','声の高さ'],
    ['إزازة','izāza','izāzit','ميّه','mayya','水一本'],
    ['باب','bāb','bāb','البيت','il-bēt','家のドア'],
    ['مفتاح','muftāḥ','muftāḥ','البيت','il-bēt','家の鍵'],
    ['عنوان','ʕinwān','ʕinwān','الكتاب','il-kitāb','本の題名'],
    ['اسم','ism','ism','المطبعة','il-maṭbaʕa','印刷所の名前'],
    ['رقم','raʔm','raʔm','الصورة','iṣ-ṣūra','写真の番号'],
    ['معبد','maʕbad','maʕbad','كوم أمبو','kōm ombo','コムオンボ神殿'],
    ['مكتب','maktab','maktab','الاستعلامات','il-istiʕlāmāt','案内の窓口'],
    ['لون','lōn','lōn','الشنطة','iš-šanṭa','かばんの色'],
    ['وقت','waʔt','waʔt','القراية','il-ʔirāya','朗読の時間'],
    ['نصّ','naṣṣ','naṣṣ','المخطوطة','il-maḫṭūṭa','写本の本文'],
    ['علم','ʕilm','ʕilm','اللغة','il-luġa','言語学'],
    ['تاريخ','tārīḫ','tārīḫ','النسخ','in-nasḫ','書写の日付']
  ];
  phrases.forEach(([ar,lat,head,tail,tailLat,ja],i)=>{
    const marked=ar.endsWith('ة');
    const pool=phrases.filter(r=>r[0]!==ar&&r[0].endsWith('ة')===marked);
    const other=pool[i%pool.length];
    const def=(a,l)=>['ال'+a,(/^[tdrzsšṣḍṭẓln]/.test(l)?'i'+l[0]:'il')+'-'+l];
    const options=marked?[[ar,head],[ar,lat],[other[0],other[2]],other]:
      [[ar,head],def(ar,lat),changed(pluralRows,lat)||changed(duals,lat),other,def(other[0],other[1])];
    const reason=marked?`${lat} → ${head}。名詞に直結すると ة は綴りを保ち、末尾の t が聞こえます。`:
      '先頭の名詞に定冠詞を付けません。語末に ة がないので、ここでは t も加えません。';
    put(`construct-${i}`,'連語の先頭の語を選ぶ',`「${ja}」にするときの語形を、翻字まで見て選びましょう。`,
      [ar+' ＋ '+tail,lat+' ＋ '+tailLat],options,`${head} ${tailLat}（${ja}）。${reason}`,marked?'grammar/19':'grammar/18');
  });
  return bank;
}
