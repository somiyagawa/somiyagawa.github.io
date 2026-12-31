// Masri 209. Append only at the original indices. Load before audio.js.
(() => {
  const {lessons,dialogues}=DATA;
  const {items,packs}=window.MasriClips;
  const recordings={"ʕarḍ il-ḥitta di kām?":["d209000000000000","d209000000000001"],"talāta santi.":["d209000000000002","d209000000000003"],"da ʔiyās mubāšir walla taʔdīr?":["d209000000000008","d209000000000009"],"taʔdīr, min šakl il-ḥāfa.":["d209000000000010","d209000000000011"],"lēh miš ʔiyās mubāšir?":["d209000000000012","d209000000000013"],"ʕašān id-dāyra miš kāmla.":["d209000000000014","d209000000000015"],"amsaḥ min hina li-ḥadd hina min il-malaff da?":["d209000000000020","d209000000000021"],"amsaḥ il-malaff kullu?":["d209000000000022","d209000000000023"]};
  const offsets={"d209000000000000":[0,18240],"d209000000000001":[18240,19776],"d209000000000002":[38016,10176],"d209000000000003":[48192,10560],"d209000000000008":[58752,25152],"d209000000000009":[83904,27072],"d209000000000010":[110976,20544],"d209000000000011":[131520,21312],"d209000000000012":[152832,19008],"d209000000000013":[171840,20160],"d209000000000014":[192000,19968],"d209000000000015":[211968,21312],"d209000000000020":[233280,35328],"d209000000000021":[268608,35328],"d209000000000022":[303936,15744],"d209000000000023":[319680,15744]};
  const pack=packs.push(["215278513c9669d",335424])-1;
  for(const [key,range] of Object.entries(offsets))items[key]=[pack,...range];
  Object.assign(window.CairoAudio,recordings);
  if(lessons.length===165 && dialogues.length===159){
    lessons.push({
  "series": "dig",
  "title": "口径はどう見積もった？　破片の幅と口縁の曲がり",
  "goal": "幅と口径の値を聞き分け、何を根拠に口径を推定したかを説明する。",
  "pattern": "da ʔiyās mubāšir walla taʔdīr?（直接測った値ですか、それとも推定ですか？）",
  "focus": "何センチかを聞いたら、次は根拠を尋ねる。",
  "tip": "発掘編38の補習とは別の架空資料です。A は口縁の一部が残る破片。B はさらに小さく、曲がりの判定が難しい破片です。会話は整理室のカイロ口語で、実在の調査記録ではありません。\n<svg viewBox=\"0 0 320 188\" role=\"img\" aria-label=\"左は破片を正面から見て幅を測る。右は上から見た口縁の弧に円を当てて推定する。縮尺は異なる。\" style=\"display:block;width:100%;max-width:470px;margin:1em auto\"><rect width=\"320\" height=\"188\" rx=\"14\" fill=\"#faf1dd\"/><path d=\"M27 52Q68 41 111 52L104 81L89 78L73 119L48 100L42 72Z\" stroke=\"#89452d\" stroke-width=\"2\" fill=\"#d99568\"/><path d=\"M27 28V43M27 35H111M111 28V43\" stroke=\"#663524\" stroke-width=\"2\"/><g fill=\"none\" stroke=\"#257076\" stroke-width=\"1.7\" stroke-dasharray=\"4 3\"><circle cx=\"232\" cy=\"80\" r=\"55\"/><circle cx=\"232\" cy=\"80\" r=\"41\" opacity=\".4\"/><path d=\"M177 80H287\"/></g><circle cx=\"232\" cy=\"80\" r=\"3\" fill=\"#257076\"/><path d=\"M215.5 27.53A55 55 0 0 1 248.5 27.53\" stroke=\"#914326\" stroke-width=\"6\" fill=\"none\"/><g font-size=\"13\" text-anchor=\"middle\" fill=\"#482f25\"><text x=\"69\" y=\"148\">正面から幅を測る</text><text x=\"232\" y=\"155\">上から弧を合わせる</text><text x=\"69\" y=\"169\">ʕarḍ</text><text x=\"232\" y=\"175\">ʔoṭr</text></g></svg>\n左は指で両端をつまみ、右は指で円を描きます。左右は別縮尺。実測した幅だけから口径を算出することはできません。右の茶色の弧に合う円を探し、その直径を推定値とします。円を一つに絞れない B に A の値を写さず、現場の測定・記録基準を確認しましょう。第1・2・5〜8文は既存のカイロ口語音声を語ごとにつないだ分かち読みです。",
  "sources": [
    [
      "https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=116",
      "Zaza-Gain & Cabon：ʕarḍ（幅）"
    ],
    [
      "https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=146",
      "Zaza-Gain & Cabon：ʔoṭr（直径、辞書 [q]oṭr）"
    ],
    [
      "https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=142",
      "Zaza-Gain & Cabon：taʔdīr（推定）"
    ],
    [
      "https://cmap.ufarch.org/wp-content/uploads/2019/12/DAACS-FLMNH_CeramicsManual.pdf#page=20",
      "DAACS・Florida Museum §2.6　口縁の曲率と円弧の照合（同資料の測定単位は mm）"
    ],
    [
      "https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/031.html",
      "TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 定冠詞の同化"
    ]
  ],
  "cards": [
    {
      "ar": "عرض الحتة دي كام؟",
      "lat": "ʕarḍ il-ḥitta di kām?",
      "ja": "この破片の幅は何センチですか？",
      "wg": [
        "幅",
        "定-破片",
        "この.女単",
        "いくつ"
      ],
      "gloss": "幅 / 定-破片 / この.女単 / いくつ",
      "memo": "破片の両端をつまむ動作で ʕarḍ。",
      "note": "ʕarḍ は後ろの名詞と組み「破片の幅」。di は女性名詞 ḥitta を指す。単位は会話の前提。 〈語ごとの練習音声〉",
      "protagonist": "female",
      "speaker": "researcher"
    },
    {
      "ar": "تلاتة سنتي.",
      "lat": "talāta santi.",
      "ja": "3センチです。",
      "wg": [
        "三",
        "センチ"
      ],
      "gloss": "三 / センチ",
      "memo": "三本指の幅に注目。",
      "note": "この値は破片そのものを測った幅。器の口の直径を表す欄とは分ける。 〈語ごとの練習音声〉",
      "protagonist": "female",
      "speaker": "staff"
    },
    {
      "ar": "والقطر كام؟",
      "lat": "wil-ʔoṭr kām?",
      "ja": "では直径はどれくらいですか？",
      "wg": [
        "では-定-直径",
        "いくつ"
      ],
      "gloss": "では-定-直径 / いくつ",
      "memo": "指を弧から離し、今度は円の中心を横切る。",
      "note": "ここでは復元した口縁の直径。ʔ は声門で切り、ṭ を強調する。破片の両端を結ぶ弦の長さとは区別する。",
      "protagonist": "female",
      "speaker": "researcher"
    },
    {
      "ar": "ممكن يكون عشرة سنتي تقريبًا.",
      "lat": "mumkin yikūn ʕašara santi taʔrīban.",
      "ja": "およそ10センチかもしれません。",
      "wg": [
        "可能",
        "〜である.3男単",
        "10",
        "センチ",
        "およそ"
      ],
      "gloss": "可能 / 〜である.3男単 / 10 / センチ / およそ",
      "memo": "10の前後に波線を描く。taʔrīban は概算。",
      "note": "yikūn は男性名詞 ʔoṭr に対応。推定値の例であり、実際の試料の値ではない。",
      "protagonist": "female",
      "speaker": "staff"
    },
    {
      "ar": "ده قياس مباشر ولا تقدير؟",
      "lat": "da ʔiyās mubāšir walla taʔdīr?",
      "ja": "それは直接測った値ですか、それとも推定値ですか？",
      "wg": [
        "これ.男単",
        "測定",
        "直接の.男単",
        "それとも",
        "推定"
      ],
      "gloss": "これ.男単 / 測定 / 直接の.男単 / それとも / 推定",
      "memo": "定規を持つ手と、円を描く手を walla で切り替える。",
      "note": "ʔiyās を修飾する mubāšir は後ろに置く。答えを先取りせず、数値の根拠を尋ねる。 〈語ごとの練習音声〉",
      "protagonist": "female",
      "speaker": "researcher"
    },
    {
      "ar": "تقدير، من شكل الحافة.",
      "lat": "taʔdīr, min šakl il-ḥāfa.",
      "ja": "推定です。口縁の形からです。",
      "wg": [
        "推定",
        "から",
        "形",
        "定-縁"
      ],
      "gloss": "推定 / から / 形 / 定-縁",
      "memo": "弧に指を沿わせてから min šakl。",
      "note": "この場面では口縁の曲がりを円弧の見本と照合した。min はここでは判断の根拠。ḥ は喉を狭めて息を出す。 〈語ごとの練習音声〉",
      "protagonist": "female",
      "speaker": "staff"
    },
    {
      "ar": "ليه مش قياس مباشر؟",
      "lat": "lēh miš ʔiyās mubāšir?",
      "ja": "どうして直接測った値ではないのですか？",
      "wg": [
        "なぜ",
        "否定",
        "測定",
        "直接の.男単"
      ],
      "gloss": "なぜ / 否定 / 測定 / 直接の.男単",
      "memo": "足りない部分に目を向け、lēh。",
      "note": "miš の後に名詞句を置く。ʔiyās の語頭ではいったん声を切る。 〈語ごとの練習音声〉",
      "protagonist": "female",
      "speaker": "researcher"
    },
    {
      "ar": "عشان الدايرة مش كاملة.",
      "lat": "ʕašān id-dāyra miš kāmla.",
      "ja": "円が全部は残っていないからです。",
      "wg": [
        "なぜなら",
        "定-円",
        "否定",
        "完全な.女単"
      ],
      "gloss": "なぜなら / 定-円 / 否定 / 完全な.女単",
      "memo": "残っていない円弧を空中で描く。",
      "note": "id-dāyra の d は定冠詞の同化で重なる。kāmla は女性形。この例で残るのは短い弧だけで、直径の両端は残らない。 〈語ごとの練習音声〉",
      "protagonist": "female",
      "speaker": "staff"
    },
    {
      "ar": "والحتة الصغيرة دي؟",
      "lat": "wil-ḥitta ṣ-ṣuġayyara di?",
      "ja": "では、こちらの小さい破片は？",
      "wg": [
        "では-定-破片",
        "定-小さい.女単",
        "この.女単"
      ],
      "gloss": "では-定-破片 / 定-小さい.女単 / この.女単",
      "memo": "二つ目の資料に移る。前の数字は引き継がない。",
      "note": "ḥitta‿ṣ-ṣuġayyara は冠詞が ṣ に同化。形容詞と di は女性名詞 ḥitta に合わせる。",
      "protagonist": "female",
      "speaker": "researcher"
    },
    {
      "ar": "القطر مش واضح. نسأل المسؤول.",
      "lat": "il-ʔoṭr miš wāḍiḥ. nisʔal il-masʔūl.",
      "ja": "口径がはっきりしません。担当者に聞きましょう。",
      "wg": [
        "定-直径",
        "否定",
        "明瞭.男単",
        "尋ねる.1複",
        "定-担当者"
      ],
      "gloss": "定-直径 / 否定 / 明瞭.男単 / 尋ねる.1複 / 定-担当者",
      "memo": "読めない欄にゼロを入れる前に、手を止めて nisʔal。",
      "note": "この小片は適合する円を一つに絞れない。測定不能の記号や空欄の扱いは現場で確認する。",
      "protagonist": "female",
      "speaker": "staff"
    }
  ],
  "listen": [
    {
      "n": 1,
      "question": "最初に尋ねた破片 A の幅は？",
      "answers": [
        "10 cm",
        "3 cm",
        "20 cm"
      ],
      "correct": 1,
      "why": "talāta santi。口径についての質問に移る前の報告です。"
    },
    {
      "n": 5,
      "question": "何を根拠に推定しましたか？",
      "answers": [
        "口縁の形",
        "底の色",
        "破片の重さ"
      ],
      "correct": 0,
      "why": "min の後の šakl il-ḥāfa が手がかり。ここでの min は数値の起点ではなく判断の根拠です。"
    },
    {
      "n": 9,
      "question": "破片 B の口径をどう扱いますか？",
      "answers": [
        "ゼロと記す",
        "同じ値を写す",
        "担当者に相談する"
      ],
      "correct": 2,
      "why": "miš wāḍiḥ は不明瞭。続く nisʔal は「私たちで尋ねよう」。"
    }
  ]
});
    dialogues.push({
  "series": "dig",
  "lesson": 165,
  "title": "土器整理室で数値の根拠を確かめる（教材用作例）",
  "partner": "土器担当者（架空・口径の推定）",
  "goal": "幅と口径の値を聞き分け、何を根拠に口径を推定したかを説明する。",
  "turns": [
    {
      "ask": "165-0",
      "reply": "165-1",
      "cue": "この破片の幅は何センチですか？",
      "tip": "3センチです。",
      "accept": [
        "عرض الحتة دي كام؟"
      ]
    },
    {
      "ask": "165-2",
      "reply": "165-3",
      "cue": "では直径はどれくらいですか？",
      "tip": "およそ10センチかもしれません。",
      "accept": [
        "والقطر كام؟"
      ]
    },
    {
      "ask": "165-4",
      "reply": "165-5",
      "cue": "それは直接測った値ですか、それとも推定値ですか？",
      "tip": "推定です。口縁の形からです。",
      "accept": [
        "ده قياس مباشر ولا تقدير؟"
      ]
    },
    {
      "ask": "165-6",
      "reply": "165-7",
      "cue": "どうして直接測った値ではないのですか？",
      "tip": "円が全部は残っていないからです。",
      "accept": [
        "ليه مش قياس مباشر؟"
      ]
    },
    {
      "ask": "165-8",
      "reply": "165-9",
      "cue": "では、こちらの小さい破片は？",
      "tip": "口径がはっきりしません。担当者に聞きましょう。",
      "accept": [
        "والحتة الصغيرة دي؟"
      ]
    }
  ]
});
  }
  if(lessons[10].cards.length===91)lessons[10].cards.push(...[
  {
    "ar": "أمسح من هنا لحدّ هنا من الملفّ ده؟",
    "lat": "amsaḥ min hina li-ḥadd hina min il-malaff da?",
    "ja": "このファイルのここからここまでを消しましょうか？",
    "wg": [
      "消す.1単",
      "から",
      "ここ",
      "まで",
      "ここ",
      "から",
      "定-ファイル",
      "この.男単"
    ],
    "gloss": "消す.1単 / から / ここ / まで / ここ / から / 定-ファイル / この.男単",
    "memo": "始点と終点を順に指し、最後にファイル名を示す。",
    "note": "最初の min は開始位置、次の min は対象を取り出す元。li-ḥadd の ḥ は喉の摩擦、dd は重子音。二つの hina は違う位置を指す。 〈語ごとの練習音声〉"
  },
  {
    "ar": "أمسح الملفّ كلّه؟",
    "lat": "amsaḥ il-malaff kullu?",
    "ja": "ファイルを丸ごと消しましょうか？",
    "wg": [
      "消す.1単",
      "定-ファイル",
      "全部-それ.男単"
    ],
    "gloss": "消す.1単 / 定-ファイル / 全部-それ.男単",
    "memo": "指で区間を挟む代わりに、ファイル全体を手で囲う。",
    "note": "kullu の -u は男性名詞 malaff を受ける。全体の削除が話題になった場合だけ使う。範囲を決めるのは協力者。 〈語ごとの練習音声〉"
  }
]);
})();
