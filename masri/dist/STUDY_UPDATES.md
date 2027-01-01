Y��x-���jם��i��+��j[h��ܢ���~�ߎ��~�o+^����ם# Masri　宮川創のフィールドノート

## 改訂記録

### 2026年12月12日　語ごとの読みと音声ロールプレイ
- 入門8課とノビーン語調査3課の計88例、70語の単語帳、文法・発音の練習と調査会話に、各語の直下で翻字、発音補助カナ、日本語の語グロスを対応させた。文脈中の音と綴りが分かれる場合は readings を用いる。語を押すと分節、母音の長短、子音だけの場所を確認できる。
- アスワンでの架空の会話4場面を追加。言語歴、録音と同意、絵による語形の聞き取り、高さと長さ。ハサンさんはノビーン語話者役で、練習言語はエジプト・アラビア語。音声認識は希望者の練習に限る。音声の正誤評価はしない。本人が話し、例文を確認し、返答を聞く流れを保つ。
- 音声は端末のアラビア語話者を利用し、なければリズムの簡易合成を使う。オレゴン大学のエジプト・アラビア語教材は別の聞き取り教材。実録・合成・仮想会話の区別を明記する。
- 確認済み。デスクトップとスマートフォン幅での4段表示、入力、同意の分岐、振り返り。自動試験では対応する語の件数、各音の区別、全会話の各経路と模擬音声認識を確認。端末のマイクと個別の声の品質は未確認。

### 2026年12月12日　アラビア文字の読む方向
- 右端の丸印から左へ進む矢印を、アラビア文字の上に行ごとに表示。折り返しとカナの表示切り替えに追従する。各語内の翻字とカナは左から右へ読む。語順練習では選んだ語の列に表示する。
- dist/direction.js はサイト内と持ち出し用 HTML の両方で使用。会話の質問・返答、スマートフォン幅の改行、語順の並べ替えとオフライン版全88例を確認。下記の教材拡充は次回に継続。

### 2026年12月12日　矢印の位置を翻字の直上に変更
- アラビア文字、左向きの語順矢印、翻字（ラテン文字）、発音補助カナ、日本語グロスの順に統一。矢印は行ごとに翻字のすぐ上に置く。翻字のない表示には付けない。語の中の翻字とカナは左から右に読む。現地フレーズの持ち出し版にも適用。

### 2026年12月12日　文法全8章と実用語彙の拡張
- 文法8課から106課へ。各課に例文3件、記憶のヒントと語順練習を付けた。文法目次で形式・意味・未習を絞り込み、各例文を単独でも保存・復習できる。活用表は12系列と8人称区分の96枠。新しい第8章は所有の否定、知覚・結果状態、一般人称、過去完了などの応用練習。
- 単語帳は70分野、1,000項目。元の70項目を先頭に維持。研究と資料112項目、日常生活、移動、数、機能語、動作、形容詞、街の用事。検索、10語以内の四択、誤答のみ再試行、日本語からの想起、保存、間隔を空けた復習に対応。活用形や同形異義も学習単位として数える。語彙項目と異なり例文中の単語を件数に加算しない。
- 東京外国語大学のエジプトのアラビア語文法、オレゴン大学の入門教材、Lisaan Masry、Lingualism、Abdel-Massih ほかの語彙集、アレクサンドリア図書館やコプト博物館の資料等を参照。詳細は dist/app.js の「使い方と参考資料」。主な文法項目と語彙を扱う。エジプト各地域の例外や変種を網羅するものではなく、全項目を母語話者が校閲したわけではない。
- 実機相当のブラウザで文法検索、語順の採点、例文の復習、活用の切り替え、単語検索、正答・誤答と再挑戦を確認。画面の幅を変えて単語ごとの対応と読み順の矢印を確認。全件の表示とデータの検査を実行。

### 2026年12月12日　入門から上級までの5段階

- 従来の8章と1,000項目の位置を保ち、各レベル4章ずつ計20章を追加。入門と初級は各16課と各80項目、初中級・中級・上級は各20課と各120項目。総計28章198課、文法例594件、語順198問、113分野1,520項目。個別に同じ綴りになる見出しを整理したが、人称形・表現・地名を含むため異なり語彙素数とは区別する。
- ホームと文法、単語帳から #levels に進める。#levels/0 から #levels/4 の順で入門、初級、初中級、中級、上級。第4章の実習は #levels/2/3 録音とその後の相談、#levels/3/3 音の違い、#levels/4/3 写本と口承。場面例の暗唱、録音、復習、10問テストを章ごとに実装。#letters は28字の独立形と接続形、例語の音、三択練習。練習言語はカイロ口語。難度区分は教材内の目安で、CEFR等との等価性は主張しない。
- 東外大言語モジュールの名詞文、疑問文、依頼と可能、University of Oregon の法表現、The Open University の字形表、Lingualism の発音・正書法、Lisaan Masry の前置詞、人称、活用、Elon の談話と推論等を確認。アラビア語例は練習用作例。全例の母語話者校閲は未実施。参照先は各画面および参考資料に掲載。
- データ検査で全198課、単語帳の各分野、文字28字、全20章の動作と表示、カナとグロスの語対応を確認。ブラウザで携帯幅の折返し・翻字の直上の矢印、文字切替、語順問題の正解と進捗、絞り込み、章末3問の自己評価から元の章に戻る流れ、簡易合成への切り替えを確認。端末ごとの音質、実マイクは未検証。

### 2026年12月12日　矢印のみの表示と「録音のあと」

- 本人の希望により、読み順は翻字直上の左向き矢印だけで示す。線の途中や周囲に方向を説明するラベルを戻さない。dist/direction.js を通常画面と持ち出し版で共用する。入門と初中級の覚え方にあった同じ文言も整理した。
- ノビーン語調査の音声ロールプレイ第5場面「録音のあと」を追加。第20章から #talk/4 に進める。研究目的に限った保存、聞ける人の範囲、非公開、無記名、本人へのコピーの5往復に加え、削除希望を受け止めて2往復で終える分岐もある。既存の bridgeLab.json の例文を再利用。未来形の否定と接尾辞は東京外国語大学のエジプトのアラビア語文法 014、023、069 も参照。架空の作例であり、録音ファイルの削除や転送をする機能はない。
- サイト、持ち出し用全88例、スマホ幅の折り返し、ロールプレイの返答切り替えと削除分岐を確認。check-arrows.mjs で行ごとの矢印の幅、翻字の位置、文字なしの表示を検証。check-dialogues.mjs で全会話の各経路を確認。マイクの実音認識は未検証。

### 2026年12月12日　録音後の「あなたの・あなたに」

- 第20章と音声ロールプレイ第5場面から、発音ラボ第11項（#sounds/10）へ。ノビーン語調査で使うエジプト・アラビア語の作例5文を追加。名札で ismak / ismik、封筒で abʕatlak / abʕatlik / abʕatluku を想起する。単数の語末 ㇰ と複数の ku を対照し、元の会話と章の「送る」にも母音記号を補った。ノビーン語の語形は追加していない。
- 東京外国語大学「エジプトのアラビア語」文法069で動詞と受け手・目的語の順序、Lisaan Masry の Verbs と動詞項目8483で人称形と「送る」、オレゴン大学の Useful Vocabulary で「あなたの名前」を照合。各出典は発音ラボ内に掲載。同大学教材の挨拶の台本を確認し、既存の音声02・03へリンクした。作例の再生には合成音声を使用。音源の聴取、端末ごとの音質、実マイク、母語話者による作例の校閲は未確認。
- 5問の初答得点は練習中のみ保持。最後の四択の正答を既存の masri.so.v1 の発音欄に追記する。旧版と教材順を比較し、既存の発音10項を含む学習用IDを保持。ビルド、教材検査、全会話の経路、語対応4,856件、発音11項、5問の採点・再挑戦、矢印、配信JSの構文検査に合格。ブラウザでスマホ幅とPC幅の語別表示、誤答後のヒント・再回答、次問、章末四択の判定を確認。

### 2026年12月13日　エジプト口語の音声に全面変更

- 宮川先生から標準アラビア語の読み上げになっているとの指摘があった。端末の音声一覧と保存済みの音声 URI に依存する処理を削除。教材のカイロ口語転写 2,850 通りをエジプト口語用の Tiny Voca Neural で事前合成し、男女各2,846本のMP3を同じサイトに収録。発音が共通する異表記は音声を共有する。用例、語単位、会話、活用、通常・低速再生が共通の索引を使う。実録音ボタンは合成音声で代替しない。音声を取得できない場合に限り、合成音用ボタンは注意を出して翻字によるリズム練習へ移る。標準語への切替はしない。学習記録のキーと教材IDは維持。
- #voices で男女の声を選択でき、Lingua Libre のエジプト・アラビア語（arz）10語の実録音とも比較できる。Wikimedia Commons の各原典・CC0および発話者を記載。合成は https://huggingface.co/oddadmix/tiny-voca-neural-egyptian-code-switching のARZCS-1の音素IDと強勢指定を用いる。教材の g、ʔ、q、ē、ō、重子音を区別。モデルに強調子音専用のIDがなく、近接母音や音色での近似となる。強勢はカイロの音節量による規則を参考にした近似（Phonology, doi:10.1017/S0952675722000033）。固有名詞を含め母語話者の聴取校閲は未了。
- ビルドと全教材検査、4,856語の対応、矢印、構文、音声の索引・停止・切替・旧設定の検証を通過。libsndfile で全5,702本をデコードし、空ファイル・無音等を検査。ブラウザのプレビューで男性・女性の切替、再読込、通常・低速・実録音の再生と終了表示を確認。全例の聴取と各実機の音質は未確認。
- 次回は下記の削除希望と応答を継続。音声も h・ḥ・ḫ が十分に区別できるか重点的に確認する。

### 2026年12月13日　録音を消すときの h・ḥ・ḫ

- 発音ラボ第12項 #sounds/11 とロールプレイ #talk/4 を相互に接続。ノビーン語調査で使うカイロ口語の作例。削除依頼に応じる会話と、研究用の保存が許可された場合のコピーの確認を別の場面として区別した。ノビーン語そのものの発話は含まない。
- 同じ母音の hā・ḥā・ḫā と imsaḥu「それを消して」・hamsaḥu「それを消します」・nusḫa「コピー」を各3問で聞き分ける。誤答時に調音のヒントを表示し、初答だけを採点。h- と語根 m–s–ḥ の ḥ、録音を受ける -u を区別し、会話の分析とグロスも校訂。ㇺ・ㇲ には母音を足さない。ḥ の説明を声門との位置関係に合わせた。
- 照合先は [Xu, UCLA §2.1 Table 4](https://linguistics.ucla.edu/wp-content/uploads/2021/08/Xu_MA_EgyptianArabic_final.pdf#page=12) の声門・咽頭・口蓋垂の対照、[Lisaan Masry の活用表](https://eu.lisaanmasry.org/online/verb.php?cn=541&id=10635&ui=) の命令形・未来形、東京外国語大学言語モジュールのエジプト・アラビア語文法 052・068。比較用の3音節は練習用に合成し、訳の欄には調音の目安を示した。
- 男女各3音を追加。カイロ口語用の同梱音声だけを使い、端末音声への切替なし。全5,708ファイルのデコード、追加音節の語頭の音響差、教材・会話・矢印・音声対応・採点の各検査が通過。ブラウザで単語直下の矢印・翻字・カナ・グロス、通常と低速の再生操作、誤答ヒント、再回答、まとめ問題と会話へのリンクを確認。既存の項目順と masri.so.v1 を維持。合成音の自然さと聞き分けやすさについて母語話者の聴取判断は未確認。

### 2026年12月13日　「録音を残す？ 消す？」と目的語接尾辞

- 発音ラボ第13項 #sounds/12 を追加し、#talk/4 と相互に接続した。ノビーン語調査の相談に使うカイロ口語の作例。tasgīl「録音」に同じ参照番号を振り、ḫallī-h と imsaḥ-u の接尾代名詞が同じ男性単数の対象を指すことを練習する。会話の語グロスも補った。
- 前半3問は ḫallīh・ḫallī と imsaḥu の動作を選び、後半3問は「研究目的のみ」「聞けるのは調査者本人だけ」「削除希望」を聞き分ける。後半は会話の原文と音声を共有。復習欄に聞き手の確認を収録。初答の採点・やり直しと、進捗に残る四択を用意した。
- [McCarthy, Formal Problems in Semitic Phonology and Morphology, 規則16前後](https://pure.mpg.de/rest/items/item_401166_4/component/file_401165/content#page=115) の語末の接尾辞 h と強勢長母音の交替をこの語に応用。[Lisaan Masry, Object pronoun](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=32) は -uh と表記。東京外国語大学のエジプトのアラビア語文法023・068は検索で確認できた抜粋を参照。作例は実録資料と区別。
- カイロ口語の男女各1件を追加。ḫallīh と ḫallī の合成入力で強勢が共に ī、末尾の h のみが異なることを確認。全5,710音声をデコードし、端末の標準語音声に切り替わらないこと、逐語対応・矢印・会話分岐・採点を検査した。ブラウザでもㇵ・ㇺと上付き字、通常・低速の再生操作、ヒント、再解答、四択を確認。既存の課順と masri.so.v1 を維持。合成音の語末摩擦の聞き取りやすさ・自然さの母語話者評価は未実施。

### 2026年12月13日　録音と写真を指す語尾と呼びかけ

- 第11版の続き。発音ラボ第14項 #sounds/13 を末尾に追加。初中級の #grammar/155 と録音後の #talk/4 から接続し、初中級の解説と解答も校訂。ノビーン語調査で宮川先生が使うエジプト・アラビア語の作例。調査対象のノビーン語は収録していない。
- 協力者への law samaḥt／law samaḥti、録音 tasgīl と写真 ṣūra を指す -h・-u／-ha、残す・消すの各2通りを組み合わせた8問。調査票の相手欄と資料欄を別に採点し、誤答した欄だけヒントを表示。四択の正解を既存の学習記録に追加できる。
- [Youssef 2013 §2.2.2.6 (24b)](https://munin.uit.no/bitstream/handle/10037/5347/thesis.pdf?isAllowed=y&sequence=2#page=53) のカイロ口語の順行同化を amsaḥ-ha に応用。出典の用例そのものとは区別した。[Lisaan Masry の目的語](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=32)・[指示詞](https://www.lisaanmasry.org/grammar/pronouns.html) と [ArabicPod101 第3課](https://d2fahduf2624mg.cloudfront.net/pre_purchase_docs/BK_INNO_001875/2020-06-24-04-27-33/bk_inno_001875.pdf#page=16) を照合。
- 男女で各9件のカイロ口語合成音を追加。amsaḥha と amsaḥḥa の合成入力の ḥh／ḥḥ と強勢位置、対応する小書きㇵ・上付きḥを確認。全5,728音声をデコード。既存の音声キー・課順・masri.so.v1 を維持。標準語への自動切替なし。逐語対応、矢印、会話分岐、全8問の初答と再解答、リセット、構文検査が通過。ブラウザで通常と低速の再生操作、各欄のヒント、正解表示、次問、まとめの四択を確認。母語話者による同化の聞こえ方と作例の自然さの確認は残る。

### 2026年12月13日　少し待ってください

- 第12版から発音ラボ第15項 #sounds/14 を追加。#grammar/143 と相互に接続し、前項 #sounds/13 からも移動可能。語彙集 istanna と文法の記憶のヒントを校訂。ノビーン語の調査で使うカイロ口語の作例で、ノビーン語の実例は含まない。
- 男性一人・女性一人・複数を切り替え、law samaḥt／samaḥti／samaḥtu と istanna／istanni／istannu の一致を確認。録音を残すか尋ねる一人称 aḫallīh との違いを示した。ṭ ではなく t の子音止めをㇳで示し、ティ・トゥと区別。待つことの了承と保存の可否を分けた。依頼の前半と後半を聞いて補う各3問、初答の採点と再挑戦、まとめの四択を追加。
- [Lisaan Masry の please](https://www.lisaanmasry.org/online/search.php?action=s&key=please&language=EN&ui=en) と [istanna](https://www.lisaanmasry.org/online/word.php?cn=4&id=10410)、[Parallel Arabic の命令形活用表と用例](https://www.parallel-arabic.com/grammar/egyptian-arabic/imperative) に照合。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 053](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/053.html) は検索抜粋で命令形の三区分を確認。教材の広い転写 šuwayya を維持した。
- カイロ口語の合成音を男女各10件追加。全5,748件をデコードし、既存音声の対応、標準語への切替がないこと、4,933語の整列、矢印、会話、採点、再挑戦、構文を検査。ブラウザで三者の切替、語別表示、通常・低速の再生操作、誤答ヒント、再回答、次問、四択を確認。切替時に一瞬文字が見えにくくなるため相手ボタンの色の遷移を解除。従来の項目順・masri.so.v1 を維持。連続発話での語のつながりや合成音の自然さは母語話者未確認。

### 2026年12月13日　休憩のあと、続けますか？

- 第13版から発音ラボ第16項 #sounds/15 を追加。前項「少し待ってください」、文法「提案と控えめな依頼」の yalla nibdaʔ と「録音を断られたら」の mumkin nikammil? から接続。語彙 kammil のヒントも校訂し、まとめから nikammil? を使う #talk/1 へ。ノビーン語の写真調査を想定したカイロ口語の作例で、ノビーン語の資料は含まない。
- 写真の束で思い出す語末 ʔ・重子音 mm、子音だけの b・l、提案の n-。開始・再開・録音なしでの継続・終了の四場面を音だけで判断し、宮川先生の返答例を聞く。録音の再開を前提にしない。kifāya kida の「今日」は場面からの補い。
- [Othman 2011 の yibdaʔ](https://kratylos.org/~raphael/arabicProject/wp-content/uploads/2017/11/Othman-2011.pdf#page=130)、[Parallel Arabic の語末ハムザ](https://www.parallel-arabic.com/egyptian-arabic/conjugations/bada2)、[Lisaan Masry の kammil](https://www.lisaanmasry.org/online/word.php?id=16756) と[シャッダ](https://m.lisaanmasry.org/help/online/en/arabic.html)、[Yaani Eh の kifāya kida](https://yaanieh.com/word/kifaya-kida/) に照合。[辞書形の揺れ](https://en.wiktionary.org/wiki/بدا#Egyptian_Arabic) は補助資料。閉鎖を伴う形を練習し、必須とはしなかった。
- カイロ口語の男女合成音声を各7件追加。旧2,873件の読みと音声の対応、従来の配列順・学習ID・masri.so.v1 を維持。計5,762音声のデコード、標準語への切替防止、4,955語の整列、矢印、全分岐・初答採点・再挑戦、構文・会話を検査。プレビューで通常・低速の再生操作、誤答ヒントと再回答を確認。画面撮影時にタブが停止し、別タブで四場面の展開、四択正解と #talk/1 のリンク、4語の各行と翻字上の矢印の座標を確認。合成音の自然さと会話の語用は母語話者未確認。

### 2026年12月13日　次はいつ会いましょうか？

- 第14版を基に発音ラボ第17項 #sounds/16 を末尾に追加。#sounds/15、#lesson/7、#grammar/144・145 から接続。ノビーン語の写真調査後に日程を相談するカイロ口語の作例で、ノビーン語の実例は含まない。yā rēt nikammil bukra の和訳と解説、時刻の質問、単語帳の bukra・imta を校訂。希望と合意を分ける。
- 同じ yinfaʕ bukra? に対する明日可・別日希望・相談保留を聞き、次の応答を選ぶ二段階計6問。日付と時刻を分けたメモ例で、保留を約束にしない。buk.ra の ㇰ と im.ta の ㇺ、yinfaʕ と ma yinfaʕš の語末、文末の imta を復習。初答採点・再挑戦とまとめの四択を追加。
- [Lisaan Masry の時間副詞](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=40) と[疑問詞](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=92)、[Yalla Masry の日程相談](https://www.getyallamasry.com/lessons/mohandessin/plans-in-the-group)、DK『15-Minute Arabic』招待に応じる yōm tāni の用例と照合。辞書の bukrah は本教材の bukra で統一。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 005](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/005.html) の疑問詞の位置と [Yaani Eh の希望表現](https://yaanieh.com/word/ya-rayt/) は検索抜粋を補助に使用。
- カイロ口語の合成音声を男女各4件追加し計5,770件をデコード。第14版の2,880件の音声対応、学習項目の順序と masri.so.v1 を維持。全4,979語の整列、子音表示、矢印、会話分岐、採点・再挑戦、構文・音声の検査を通過。標準語への切替なし。今回のブラウザ実機操作と母語話者による音声・会話の自然さは未確認。

### 2026年12月13日　単語の詳細を前後に移動

- 第15版の単語帳・保存したカード・現地フレーズに、詳細を開いたまま前後に移る矢印と現在位置を追加。絞り込みと検索順位を保ち、一覧のページをまたいで移動できる。閉じると最後に見たカードへ戻る。例文で開く「一語ずつ、音を確認」では、アラビア語の順に左が次、右が前。キーボードの左右にも対応し、メモ編集中は無効。
- 先頭・末尾、単独結果、ページ境界の往復、検索・分野・しおり、例文の語順、メモ欄と学習状態の保持を check-course.mjs で検査。ブラウザでの実機確認は未実施。教材の内容、音声、学習ID、次回の時刻練習の予定は維持。

### 2026年12月13日　明日は何時に？　聞き返して時刻を直す

- 第16版から発音ラボ第18項（#sounds/17）を末尾に追加。#sounds/16 の再訪相談から続く。#lesson/7/4・5、#grammar/72・77 からも接続。ノビーン語の調査日程をカイロ口語で相談する作例12発話（冒頭の問いは再掲）。ノビーン語の発話や現地録音は含めない。
- 4場面を順不同で出す。7:45・8:00・8:15・8:30 の聞き取りと、聞き返し・復唱に対する返事から 07:45・20:00・20:15・08:30 のいずれかを記入する計8問。答えた後に逐語表示と時計を出す。最後の応用問題は別の時刻で再確認。bil-lēl は夜に限定。分数の語彙の「針が直角」を分針の移動量に修正し、時刻の文法と朝の復唱カードを校訂。
- [Lisaan Masry, Time](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=101) の時刻の足し引き、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 094](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/094.html) の時刻と分、[Yalla Masry](https://www.getyallamasry.com/lessons/taxi-metro/time) の15分前・過ぎと半、[Lina Gomaa, From MSA to CA, p. 34](https://vle.pce.edu.bt/pluginfile.php/32283/mod_page/content/8/From%20MSA%20to%20CA-%20A%20Beginners%20Guide%20for%20Transitioning%20into%20Colloqu.pdf#page=34) の朝・夜を照合。資料間の母音や重子音の表記差は既存の広い転写に統一。録音の編集点は記憶用の比喩。
- 新規の読み12件（新規発話11件と単語1件）にエジプト口語モデルの2声、計24音声を生成。既存2,884件の音声対応を維持。標準語への切替なし。合成の強調子音は近似で、母語話者による自然さの確認とブラウザ実機確認は未実施。
- build・フォント更新、全JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。発音18項、文法198項、語彙1,520件、整列5,012件、MP3 5,784件とWAV 10件。時計の両針・誤答と再試行・別採点・リセット・単語直下の翻字とカナとグロス・矢印往復を検査。旧版と教材配列を比較し既存IDと並びを保持。練習中に masri.so.v1 の学習状態が変わらないことを模擬データで確認。

### 2026年12月13日　どこで会う？　駅での待ち合わせ

- 第17版から発音ラボ第19項（#sounds/18）を末尾に追加。前項の朝8時半を引き継ぎ、ノビーン語調査の再訪に使うカイロ口語で駅の前・駅の中・入口の横・出口の横を聞き分ける。復唱を仮記入し、相手の確認4場面と訂正4場面で時刻を保ったまま場所を確定する。見取り図と会話は練習用。ノビーン語の発話・実地録音は含まない。#lesson/7/6・#grammar/36・#sounds/17 から接続。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 001](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/instances/001.html) の駅前の例、[Lisaan Masry, Prepositions](https://www.lisaanmasry.org/grammar/prepositions.html) の gamb と guwwa、Wightwick & Gaafar『Colloquial Arabic of Egypt』の入口・出口の語根、[Elon.io の場所名詞の用例](https://elon.io/grammar/egyptian-arabic/word-formation/prefix-ma) を照合。既存の集合場所の質問、空間表現の説明、madḫal と maḫrag の覚え方を校訂。ḫ の位置、語末 l と g、gamb の子音連続に注目。転写は本教材に統一。
- 17発話のうち2件を再利用。新規15発話と定冠詞付き2語を各2声で生成（34音声）。標準語への自動切替なし。前版の2,896件の音声対応と全教材IDを比較。新しい練習は学習状態を変更せず、項末問題は既存の保存方式を使用。
- build、フォント再生成、全JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。発音19項、語単位の整列5,058件、MP3 5,818件・WAV 10件。全16選択、仮記入と確定、時刻保持、再試行・採点・リセット、両声、逐語表示と前後移動を自動検証。母語話者による聴取確認とブラウザ実機確認は未実施。

### 2026年12月13日　どの入口ですか？　左右と目印を聞く

- 第18版に発音ラボ第20項（#sounds/19）を追記。#sounds/18・#lesson/7/6・#grammar/127・164 から接続。ノビーン語調査の再訪をカイロ口語で相談する。朝8時半を保ち、左右や銀行・ホテルで一つに絞れる4場面と、聞き返す4場面を混ぜた。後者は未確定のまま入口を尋ね、追加の返事を聞いて初めて確定する。図は架空で、ノビーン語の実例は含まない。
- [Zaza-Gain & Cabon、辞典抜粋](https://www.egypt.edu/pdf/arabe/lexiquextrait.pdf#page=12) の男性形 anhu・女性形 anhi と、[Yalla Masry](https://www.getyallamasry.com/lessons/alexandria/the-train) の男性名詞にも anhi を前置する例を区別。両方の質問を収録。#grammar/127 の語順解説と #lesson/7/6 を校訂。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 037](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html) の関係詞、[Yaani Eh](https://yaanieh.com/topic/city/) と [Asking Directions](https://products.innovativelanguage.com/books/findaway_PDFs/Arabic/arabic_egyptian_survival_phrases_2_audiobook.pdf#page=36) の左右と発音差、[Lisaan Masry](https://www.lisaanmasry.org/online/thesaurus.php?cat=501&language=MS) の「左」と「北」の記載を照合。単語帳の左右2語の記憶法を改め、道案内での「左」と同綴りの方角「北」を分けた。
- 新規15発話と3語にカイロ口語の合成音声2声ずつ、計36件を追加。既存2,913件の読みと音声IDの対応は保持。標準語への切替なし。前版との配列比較で既存学習IDの維持を確認。ブラウザの保存形式は不変。
- build、フォント再生成、JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。語単位の整列5,109件、MP3 5,854件・WAV 10件。8場面16選択、図の配置、聞き返し前の保留、両声、正誤と再試行、時刻・学習状態の維持、翻字・特殊カナ・グロスと前後の矢印を自動検査。実機ブラウザ表示と母語話者による自然さの確認は未実施。

### 2026年12月13日　どの語ですか？　再発話と別の語

- 第19版に発音ラボ第21項（#sounds/20）を追記。前項の anhi kilma? から、最初と二番目を確かめて依頼する場面へ。調査するノビーン語は仮ラベルA・Bで示し、音声はカイロ口語のみ。男性・女性各一人に対し、最初の語・二番目の語の指定、同じ語の再発話、別の語の依頼を練習する。8場面で語の特定と三候補の音声選択を別々に採点。#sounds/19・#grammar/5・71・164・166 から接続。
- [Lisaan Masry の序数表](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=82)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプトのアラビア語037](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html)、Hinds & Badawi『A Dictionary of Egyptian Arabic』p. 140 の tāni、[Basic Egyptian Dialect の再発話依頼](https://mywce.org/egyptian-dialect/Basic_Egyptian_Dialect_Revised_2026.pdf#page=7) と照合。#grammar/71 の定冠詞の同化、#grammar/166 の解説と記憶法、単語帳の tāni を校訂。女性形は kilma との一致を示す。「二番目」「別の」は語尾だけで決めず、定性と文脈から判断する。
- 15発話中5件は既存音声を再利用。新規10発話と1語にカイロ口語の合成音声を各2声、計22件追加。標準語への切替なし。既存2,931件の音声対応と教材IDを前版と比較し、学習記録の保存形式を維持。
- build、フォント再生成、JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。5,155件の語単位の整列、MP3 5,876件、WAV 10件。計16問、A・Bの並び替え、両声、男女の依頼、誤答後の再試行・初回採点・リセット、既存学習状態、逐語表示と前後移動を自動検査。実機ブラウザでの表示と母語話者による合成音声の自然さは未確認。

### 2026年12月14日　誰に「もう一度」と頼む？

- 第20版の末尾に発音ラボ第22項（#sounds/21）を追加。#sounds/20、#grammar/5・166、#lesson/3/3・4 から接続。語 A はノビーン語の調査項目を表す仮の記号。カイロ口語の依頼だけを音声化した。男性一人・女性一人・複数の各相手で、il-kilma を明示する形と -ha で受ける形を比較。6場面で相手と目的語の表し方を替え、聞き分けと言い換えを別々に採点する。
- Woidich & Heinen-Nasr『Kullu Tamām!』第III・VII・VIII課、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプトのアラビア語 023](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/023.html)、[Lingualism の発音解説 pp. 4–5](https://resources.lingualism.com/wp-content/uploads/Egyptian-Arabic-Pronunciation-Linguallism.pdf#page=4)、補助的に[「言う」の活用表](https://en.wiktionary.org/wiki/قال#Egyptian_Arabic)を参照。6文は活用・接尾辞・強勢規則を組み合わせた作例。動詞末の l と h が並ぶ場合の短化、女性・複数の -i・-u が -ha の前で長くなった際の強勢移動を区別。tiʔulha、tiʔulīha、tiʔulūha とし、lessons、middleGrammar、middleLab、sounds の関連する旧表記とグロスを校訂。語を区切る練習の il-kilma と連続発話の l-kilma を解説。
- 音声索引は旧9項目を外し、校訂・追加13項目を2声で生成（26ファイル）。共通2,933項目の音声対応を維持。現行索引は2,946項目、MP3 5,884件。旧版の未参照18件も含めて MP3 5,902件と WAV 10件を復号確認。標準アラビア語への自動切替なし。
- build、フォント再生成、JS構文、validate（5,176件整列）、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。新規12問、強勢位置、カナの ʔ・L・ㇽ・長音、語ごとの表示順、再試行・初回採点・リセット、前後移動を検証。既存の教材順、語彙、保存先 masri.so.v1 を維持し、模擬学習記録の保持を確認。実機での表示・再生と母語話者による合成音声の自然さは未確認。

### 2026年12月14日　一語だけ？ 文の中で？

- 第21版を基に発音ラボ第23項（#sounds/22）を追加。#sounds/21、#grammar/173、#lesson/9/5・5/1 から接続。島の写真を使う #talk/2 の確認発話に続き、男性一人・女性一人・複数に、語だけと文中の二通りで依頼する。先に挙げた条件を聞き取り、録音メモを見て欠けた方だけを頼む6場面12問。順番通りと逆順を毎回含める。音声は調査用カイロ口語だけ。ノビーン語は語 A の仮ラベルで示す。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) の gumla 第2義 p. 172、fi- p. 678、marra と marra … wi-marra … p. 816、waḥd と女性形の例 p. 926、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプトのアラビア語 084](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/084.html) を照合。各一回と頼むのは調査用の作例で、対比や交替の意味も解説。wi- を時間順と区別した。対象箇所の連続発話で前置詞を fi gumla に統一。li-waḥd-a-ha の ḥ と h、gumla の g・ml、marra の rr を校訂・解説。
- 既存の確認発話と新しい依頼を含む13例。使用中の音声索引は旧3件を差し替え、10件を追加。2声で26ファイル生成、共通2,943件は音声対応不変。現行2,956件・MP3 5,904件、未参照を含むMP3 5,928件とWAV 10件を復号確認。標準語への切替なし。
- build、フォント再生成、JS構文、validate（5,242件整列）、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。三種類の聞き手、両順序、追加依頼、誤答・再試行・初回得点・リセットを自動検査。既存の章・カード順と語彙を前版と比較し、模擬記録の保持を確認。Chrome のプレビューで逐語表示、翻字の上の矢印、再生ボタン、逆順で届いた録音に対する追加依頼と正答画面を確認。宮川先生の端末での音出しと母語話者による自然さの評価は未確認。

### 2026年12月14日　二文を三回ずつ、同じ速さで

- 第22版から発音ラボ第24項（#sounds/23）を追加。#sounds/22、#lesson/10/1・2・3、#grammar/64・65・75 から接続。#talk/3 の二語を入れ替える会話を起点に、文数・各文の反復回数・相手に合わせた速度の依頼を別々に採点。9通りの表と27問、会話・例文13件、最後に四択。二文を各三回と三文を各二回はどちらも六発話だが、異なる表として表示する。A〜C はノビーン語の文の仮ラベル。音声は調査用カイロ口語のみ。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) p. 172 gumla / gumal、pp. 509・935 の marriteen、p. 816 の marra と talat marraat を照合。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 029 双数形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 089 数詞の名詞修飾用](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/089.html) を参照。前回の予定にあった marratēn は辞書の用例に合わせ marritēn に校訂し、文法と単語帳にも反映。双数形 gumlitēn との対比、ㇺ・ㇽ・ㇳ、母音長、ḥ と ʕ を説明。調査の依頼は作例。各文を三回言うことと異なる用例を三つ集めることを区別し、会話とリハーサルを修正。
- 現行の音声索引は2,964件。2件差し替え・8件追加で二声計20ファイル生成、共通2,954件の対応を維持。現行MP3 5,920件。旧版の未参照分を含むMP3 5,948件とWAV 10件を復号確認。端末の標準語への自動切替なし。
- build、フォント再生成、JS構文、validate（5,289件整列）、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。9通りの行列・発話数、三段階の正誤と再試行・初回点・リセット、二声と低速指定、強勢位置、逐語表示と前後移動を自動検査。既存章・語彙・カード順を比較し、masri.so.v1 と模擬学習状態の保持を確認。今回のブラウザ実画面・端末での聴取と母語話者による合成音の自然さは未確認。

### 2026年12月14日　何に気づきましたか？

- 第23版から発音ラボ第25項（#sounds/24）を追加。#sounds/23、#lesson/10/4〜7、#grammar/163・174、#talk/3 の振り返りから接続。再生許可を得た想定で、各三回の A と B から一組を指定する。六つの独立した返事について、記録する内容と次の一言を選ぶ12問と四択。差を感じたら説明を聞く。差を聞き取れない・判断保留なら礼を言って終了。不明瞭なら再聴を相談。高さまたは長さの片方を答えたときだけ、同意のもとで残る項目を確認する。ノビーン語は番号だけで、実際の語形・声調・測定値を与えない。音声は練習用のカイロ口語。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) p. 782 の見出し lāḥiẓ と活用例 laḥiẓt を紙面で照合し、動詞カード・調査会話・リハーサルを校訂。pp. 531–532 の ṭabaʔa（話し声の調子・音域）、p. 551 の ṭūl、p. 262 の muḫtalif、東京外国語大学 [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 002 性数の一致](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/002.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 054 過去形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/054.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 057 能動分詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/057.html) を参照。聞き手に合わせる -t / -ti と名詞に合わせる形容詞の語尾を区別。bi-nafs の表記を統一。[Seth Cable の調査法教材](https://people.umass.edu/scable/LING748-FA23/Materials/LING748-ElicitationAdvice.pdf)を参照して、答える時間を置き、一回の判断と音響測定を区別する説明を追加。
- 15発話を搭載。音声索引は旧5件を外し10件を登録。共通2,959件は音声対応不変。二声で新規18ファイル、現行2,969件・MP3 5,932件。未参照分を含むMP3 5,966件とWAV 10件を復号確認。標準語への自動切替なし。
- build、フォント再生成、JS構文、validate、check-dialogues（5,335件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。9組の選択、6返答と全12問、二択を重ねずに終える分岐、再試行・初回点・リセット、両声、カナと語別の表示順、前後移動を自動検査。前版との章・カード・語彙の順序比較と模擬学習状態の保持を確認。保存キー masri.so.v1 は維持。今回は実機表示・聴取および母語話者による合成音声の自然さは未確認。

### 2026年12月14日　二番目の、どの部分？

- 第24版から発音ラボ第26項（#sounds/25）を追加。#sounds/24、#lesson/10/7、#grammar/175 から接続。文 A・B の提示順と一番目・二番目の組合せを各3回。録音の特定に続き anhi ḥitta? と尋ね、語頭・語中・語末・文全体・語全体・位置未確認のいずれかを記録する12場面24問と四択。長く聞こえたという判断と、対象の分節音や実測値を区別。#talk/3 でも母音を先に決めつけないよう修正。ノビーン語は架空の録音番号だけを提示。10発話は調査用のカイロ口語の作例。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) pp. 11, 44, 190, 213, 678, 866 で āḫir、awwil、ḥitta、kull-a-ha、前置詞 fi- と fi-nuṣṣ の用例を照合。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 文法096](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/096.html)で女性形と名詞前の用法を確認。#grammar/175 の前置詞を短母音 fi に修正。nuṣṣ-a-ha の -ha が受ける女性単数名詞を明示し、kull-a-ha と比較。ww・ṣṣ・tt、ḥ と h と ḫ、語末の l と r を発音とカナで解説。
- 旧索引1件を差し替え、新規分と合わせ9件・二声18ファイルを生成。共通2,968件の音声対応不変。現行2,977件・5,948クリップ。未参照分を含む5,984 MP3、10 WAV を復号確認。標準語への自動切替なし。
- build、フォント再生成、JS構文、validate、check-dialogues（5,360件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。全12場面の分岐、両声の文と語、語別四段・矢印、再試行・初回点・リセットを検査。旧章の順、語彙・場面・カードの一致、模擬学習記録の保持を確認。masri.so.v1 は維持。プレビューで B → A の二番目、語中、母音か子音かは未確認のメモまで操作。本人端末での聴取、母語話者による合成音声の自然さは未確認。

### 2026年12月14日　同じ速さでもう一度

- 第25版から発音ラボ第27項（#sounds/26）を追加し、#sounds/25 と #grammar/176 から接続。語末という返答から、同じ文を同じ速さでお願いする。男女の聞き手に応じて tiʔulha / tiʔulīha を切り替え、承諾なら発話を待ち、今は難しければ礼を言って終了する。全12発話は調査に使うカイロ口語。ノビーン語の語形・発音・語末の分析を補わない。
- h・ḥ・ḫ と語末 l・r・f の6問、速さ・間・翻訳の条件と依頼相手を聞く6問、四択、録音練習を追加。音響測定と依頼条件を分離。Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) p. 635 の min ġēr / min ġēr ma と ġayyar、p. 952 の wiʔif の未完了形と二人称の実例を照合。#grammar/176 の tiʔaf を辞書の tuʔaf に合わせて文・語・語順問題・グロス・音声を校訂。東京外国語大学 [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 子音一覧](https://www.coelang.tufs.ac.jp/mt/ar/pmod2/1-8-1/1.html) と [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 074 依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を参照。
- 旧索引2件を外し9件を登録。共通2,975件の音声対応は不変。カイロ口語の合成音声2声で18ファイル新規生成。現行2,984件・5,962クリップ。未参照分を含む6,002 MP3 と10 WAV を復号確認。標準語への自動切替なし。
- build、フォント再生成、JS構文、validate、check-dialogues（5,410件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。両方の聞き手と両返事、12問の初回点・再試行・リセット、文と語の二声、語別四段・矢印・前後移動、模擬学習記録の保持を検証。既存の章・カード順、masri.so.v1 を維持。プレビューで女性への依頼、返事の再生操作、辞退とお礼まで確認。本人端末での聴取と母語話者による合成音声の自然さは未確認。

### 2026年12月14日　ゆっくり？　ご自分のペースで？

- 第26版を起点に発音ラボ第28項（#sounds/27）を追加。#sounds/26 と #grammar/177 から接続。相手を切り替え、速度を落としてもらう依頼と考える時間を相手にゆだねる表現を対照。8場面で「考えたい」「判断保留」「差を聞き取れない」「回答辞退」を分け、返答の記録と次の一言を選ぶ16問。さらに単語の ʔ / ʕ を聞き分ける6問、四択と録音練習。16発話は調査用のカイロ口語。ノビーン語の発話や音韻判断は作成しない。沈黙を「差がない」と記録しない。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) p. 357 の bi-raḥt-ak と bir-raaḥa の母音長を紙面で照合。#grammar/177 と middleVocab の bi-rāḥtak / bi-rāḥtik を bi-raḥtak / bi-raḥtik に修正。bir-rāḥa の長母音は維持。同書 pp. 10, 180, 608, 666, 950 で命令形・回答・普通・考える・時間を確認。東京外国語大学 [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 子音一覧](https://www.coelang.tufs.ac.jp/mt/ar/pmod2/1-8-1/1.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 女性形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/026.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 会話の 9arfa](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/en_14_p.html) を参照。後二者は検索結果の該当部分で確認。#grammar/79 も女性形 ʕarfa に統一。
- 音声索引の旧6件を外し17件を登録。共通2,978件の対応は不変。カイロ口語の合成音声2声、34ファイル生成。現行2,995件・5,984クリップ。未参照分を含むMP3 6,036件とWAV 10件を復号検査。標準語への自動切替なし。
- build、フォント再生成、JS構文、validate、check-dialogues（5,456件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。全8場面と6語の正誤判定、候補順、初回点・再試行・リセット、話し相手切替、語別四段、カナの長短と子音、矢印・前後移動を自動検証。章・語彙見出し・カード順と模擬学習記録の保持を確認。masri.so.v1 は維持。今回は実機表示・聴取と母語話者による合成音声の自然さは未確認。

### 2026年12月14日　録音の状態と聞き手の判断

- 第27版を起点に発音ラボ第29項（#sounds/28）を追加。#sounds/24・27 と #grammar/178 から接続。16発話はノビーン語調査で使うカイロ口語の作例。ノビーン語そのものの音声や判断は含めない。8場面で録音・違いの知覚・意味・訳の欄とメモを選び、2場面では再生の提案への返事に応じて行動を選ぶ。計18問に加え四択と自分の声の録音。録音機と耳を指す覚え方を添えた。#grammar/187 の再生提案も質問にして返事を待つ。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) pp. 437, 859 の bin-nisba li-、p. 601 の一人称 bin-nisbaa-li、pp. 522, 944 の ḍaʕīf、wāḍiḥ を参照。#grammar/178 の一人称を bin-nisbā li と表記し、合成時の強勢を ā に指定。東京外国語大学 [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプトのアラビア語・定冠詞](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/031.html) と [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 強勢音の調音](https://www.coelang.tufs.ac.jp/mt/ar/pmod2/1-8-3/1.html) を照合。後者は調音の参考に限った。
- カイロ口語2声で20ファイル追加。音声索引は旧2件を外し10件登録、共通2,993件の対応は維持。現行3,003件・6,000クリップ。未参照分を含む MP3 6,056件と WAV 10件を復号。標準アラビア語への自動切替なし。合成の ṣ・ḍ は近似。実機表示・実聴、母語話者による自然さの確認は未実施。
- build、フォント再生成、JS構文、validate、check-dialogues（5,505件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。各語の文字・翻字・カナ・グロス、子音記号、矢印、語の前後移動、再試行・初回点・リセットと両分岐を自動検証。既存の発音項目、文法見出し、語彙・カードの順序と模擬記録を照合。masri.so.v1 を維持。

### 2026年12月14日　写真は鮮明、筆跡は不明瞭

- 第28版の続き。発音ラボ第30項（#sounds/29）を #sounds/28、#grammar/11・179 と接続。ノビーン語調査で確認する録音・写真・筆跡・書き起こしの本文を切り替え、名詞句と肯定文・否定文を比較。8場面で amma の次の話題と否定の対象を選ぶ16問、四択、録音練習。各対照文を同じ内容の短い二文でも再生できる。20例はカイロ口語の作例で、ノビーン語の語例は作成していない。naṣṣ は「本文」であり、ここでは書き起こしたテキストを指す。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) p. 37 の amma 第2義と fa- の用例、pp. 256, 400, 514, 866, 944 の筆跡・録音・写真・本文・明瞭を照合。#grammar/179 で fa- だけの省略を一般化する説明を改め、話題を対照しない短文と比較。[Lisaan Masry](https://www.lisaanmasry.org/online/dictionary.php?coll=1&language=EN&rowid=6745&ui=) の男女両形に基づき、#grammar/179 と advancedVocab の wāḍḥa を初級と同じ wāḍiḥa に統一。短い形の使用条件は未確定で、母音脱落や短縮を規則として教えない。
- カイロ口語2声42ファイル追加。音声索引は旧2件を外し21件登録、共通3,001件は対応不変。現行3,022件・6,038クリップ。未参照分込みの MP3 6,098件と WAV 10件を復号。標準語への自動切替なし。実機の表示と実聴、母語話者による強調音や自然さの確認は未実施。
- build、フォント再生成、JS構文、validate、check-dialogues（5,581件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。語別四段とカナの子音記号、矢印、前後移動、4資料切替、8場面の両段階と短文の対応、誤答・採点・リセット、模擬記録の保持を検証。既存の発音項目とカード順、語彙・文法の見出し順、masri.so.v1 は維持。

### 2026年12月14日　直したのは訳？　それとも本文？

- 第29版の続き。発音ラボ第31項（#sounds/30）を #sounds/29・#grammar/7・45・180 に接続。ノビーン語の書き起こしと訳を照合するカイロ口語の作例16件。ノビーン語自体の発話は含めない。8場面で訳と本文を別々に「修正済み・変更なし・未確認」に分類し、未確認の欄だけを尋ねるか、お礼で閉じる。音声候補つき計24問、最後の四択と録音練習。ʕ と dd、語末 lt と否定形の ltiš を比較。#grammar/180 の説明・グロスを改め、miš の後の候補を退ける場合と、動詞を否定して他方は保留する場合を明示。
- Hinds & Badawi, A Dictionary of Egyptian Arabic (1986) pp. 125, 567, 866 の targama、ʕaddil 第2義、naṣṣ、p. 918 の miš の対照例、p. 956 の walla を照合。[Egyptian Colloquial Arabic Verbs](https://media.lingualism.com/wp-content/uploads/SAMPLE-Egyptian-Colloquial-Arabic-Verbs-Lingualism.pdf) の完了形の Negation と ma-katábtiš を参照。ma ʕaddiltiš は同じ型に基づく教材用の活用例。
- カイロ口語2声34ファイル追加。既存の音声索引3,022件はすべて対応不変。17件追加し現行3,039件・6,072クリップ。未参照分を含む MP3 6,132件・WAV 10件を復号検査。標準語への自動切替なし。実機の表示と聴取、特に ʕ・dd・lt の自然さと連続発話の母語話者評価は未確認。
- build、フォント再生成、JS構文、validate、check-dialogues（5,622件整列）、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。男女双方で全8返答の記入・次の一言・誤答処理・初回点と再挑戦、語別四段、カナの子音表示、矢印と前後移動を検証。既存の教材順、語彙・カードと模擬記録を照合し、masri.so.v1 は維持。

### 2026年12月15日　全員ではない？　一人もいない？

- 第30版の続きとして発音ラボ第32項（#sounds/31）を追加し、#sounds/30 と #grammar/181 に接続。ノビーン語調査の協力者について、集計発言の意味の範囲と記録できる範囲を別々に選ぶ6場面12問を実装した。miš kull は全員への一般化だけを退け、wala wāḥid は該当者ゼロを表す。集計発言の発言者・時刻は記録しても、個人別の回答欄は本人ごとの記録を確認するまで空白にする。ノビーン語の発話・個人名・回答は作成していない。
- Hinds & Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 927 の <i>walla tneen</i>「それとも二つ」と <i>wala wāḥid</i>「一つもない」の対照、p. 954 の wala「極小量すら否定」を照合。Lina Gomaa, <i>From MSA to CA</i> p. 67 のエジプト口語の miš の説明、補助的に Elon.io の否定の作用域も確認した。#grammar/181 に複数の wāfiʔu・ʔālu と単数の wāfiʔ、否定の wala と選択の walla の l の長さを追記。輪に斜線・丸をゼロ・二本の l の橋という記憶法を加えた。
- 新規例は既存の検証済み4読みを再利用し、音声IDと二声のファイルを保持。現行3,039読み・6,072クリップ。未参照分を含むMP3 6,132件とWAV 10件を復号確認。端末の標準アラビア語への切替なし。
- build、全JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。発音32項、文法198項、語彙1,520件、整列5,637件。全6場面の意味・記録の12判断、誤答後の再試行、初回点・リセット、両声、語別の文字・翻字・カナ・グロス、矢印と前後移動、模擬学習記録の保持を検証。保存キー masri.so.v1 は維持。本人端末での音出しと母語話者による合成音声の自然さは未確認。

### 2026年12月15日　どんな条件でも？　一つの条件でも？

- 第31版の続きとして発音ラボ第33項（#sounds/32）を追加し、#sounds/31、#grammar/168・182 に接続した。ノビーン語調査の中止・確認手順を想定したカイロ口語6発話について、mahma が文中で指定した条件の幅を開く場合と、ḥatta law が一つの条件を極端な例として挙げる場合を聞き分ける。条件の示し方と調査ノートに記録できる範囲を別々に選ぶ6場面12問、四択、録音練習を実装した。ノビーン語の発話や判断は作成していない。
- Hinds & Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 839 の mahma、p. 189 の ḥatta、p. 803 の law の譲歩条件用法を照合。Bentley, <i>Conditional Sentences in Egyptian Colloquial and Modern Standard Arabic: A Corpus Study</i>（BYU, 2015）と Lingualism の ḥatta law の口語例も確認した。#grammar/168・182 の説明と記憶法を校訂し、mahma でも文に示された変数の範囲だけを一般化し、ḥatta law の一条件から他の条件を補わないことを明示した。例文は調査場面用の作例。
- 6発話は既存の検証済み音声を再利用し、音声IDとカイロ口語2声のファイルを保持。現行3,039読み・6,072クリップ、未参照分を含むMP3 6,132件・WAV 10件を復号確認。端末の標準アラビア語への自動切替なし。
- build、全JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。発音33項、文法198項、語彙1,520件、整列5,666件。6場面の条件分類・記録範囲12判断、誤答後の再試行、初回点・リセット、両声、各語のアラビア文字・翻字・カタカナ・グロス、翻字上の矢印と前後移動、模擬学習記録の保持を検証。保存キー masri.so.v1 は維持。本人端末での音出しと母語話者による合成音声の自然さは未確認。

### 2026年12月15日　自分で聞いた？　人から聞いた？

- 第32版の続きとして発音ラボ第34項（#sounds/33）を追加し、#sounds/32 と #grammar/183 に接続した。ノビーン語調査の記録を想定し、simiʕt＋名詞「自分で聞いた対象」、simiʕt inn＋命題「出所未提示の伝聞」、biyʔūlu inn「発信者不明の流布情報」を分ける。6場面で情報へのアクセスと記録可能な出所欄を別々に選ぶ12問、四択、録音練習を実装した。録音を自分で聞いたことと、録音内の主張の真偽を直接確認したことも区別した。ノビーン語の内容や真偽は作成していない。
- Hinds & Badawi, <i>A Dictionary of Egyptian Arabic</i>（1986）p. 431 の simiʕ「聞く」、p. 723 の bi-yʔūlu の伝聞例を照合。Lisaan Masry の simiʕ 活用表と Grammar p. 53 の inn 内容節も確認した。Chelliah & de Reuse, <i>Linguistic Fieldwork: A Practical Guide</i> の Data Organization に従い、録音の固有番号、話者、日付、相互参照を残す説明を追加。#grammar/183 と advancedVocab の biyʔūlu・simiʕt の注記を校訂した。三例と出所場面は教材用の作例。
- 3発話は既存の検証済み音声を再利用し、音声IDとカイロ口語2声のファイルを保持。現行3,039読み・6,072クリップ、未参照分を含むMP3 6,132件・WAV 10件を復号確認。端末の標準アラビア語への自動切替なし。
- build、全JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。発音34項、文法198項、語彙1,520件、整列5,678件。6場面の出所分類・記録範囲12判断、誤答後の再試行、初回点・リセット、両声、各語のアラビア文字・翻字・カタカナ・グロス、翻字上の矢印と前後移動、模擬学習記録の保持を検証。保存キー masri.so.v1 は維持。本人端末での音出しと母語話者による合成音声の自然さは未確認。

### 2026年12月15日　人の証言？　文書の記述？

- 第33版の続きとして発音ラボ第35項（#sounds/34）を追加し、#sounds/33 と #grammar/184 に接続した。ノビーン語資料の確認を想定し、ʕala ḥasab kalām … の人物証言、ḥasab il-fihris の資料目録、ḥasab it-taʔrīr の調査報告書を分ける。6場面で出所の種類と、人物出所・文書出所・確認日の安全な記入を別々に選ぶ12問、四択、録音練習を実装した。固有ID・版・頁・確認日がない場面では未特定のまま残し、出所を示した内容を本人証言・文書照合済み・調査者実見済みの事実へ格上げしない。ノビーン語の語形や判断は作成していない。
- [Lisaan Masry・Prepositions](https://www.lisaanmasry.org/grammar/prepositions.html) の「〜によれば」を表す前置詞の説明と、[Zaza-Gain & Cabon・Lexique d’arabe dialectal du Caire](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=46) の、ḥasab が ʕala を伴う場合と名詞を後置する記述を照合した。#grammar/184 は、ʕala ḥasab kalām … を可能な形として保ちつつ、裸の ḥasab kalām … も用いられ、ʕala は必須でないと校訂した。Chelliah & de Reuse, [Linguistic Fieldwork: A Practical Guide, Data Organization](https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71) の item metadata（固有ID・話者・記録日・相互参照）に沿って三欄を設計した。三文と六場面は教材用の作例である。
- 3発話は既存の検証済み音声を再利用し、音声IDとカイロ口語2声のファイルを保持した。現行3,039読み・6,072クリップ、未参照分を含むMP3 6,132件・WAV 10件を復号確認。taʔrīr の ق はカイロ口語の ʔ のままとし、標準アラビア語への自動切替はない。
- build、全JS構文、validate、check-dialogues、check-course、check-voice、check-arrows、check_audio、git diff --check 合格。発音35項、文法198項、語彙1,520件、整列5,692件。6場面の出所分類・三欄記録12判断、未確認値の保留、誤答後の再試行、初回点・リセット、両声、各語のアラビア文字・翻字・特殊カタカナ・グロス、翻字上の矢印と前後移動、模擬学習記録の保持を検証した。保存キー masri.so.v1 は維持。本人端末での音出し、母語話者による合成音声と ʕala の有無の自然さは未確認。

### 2026年12月15日　コプト正教会・修道院訪問編1：教会を探す・入口で挨拶

- 第34版の続き。独立した訪問編を開始（1/20課、#coptic、#lesson/11/0、#talk/5）。10表現・3往復、3問の音声聞き取り、日本語からの発話練習と復習。fīh + 不定名詞 + hina? と、既知の入口の場所を問う fēn を区別。kinīsa「教会」、dēr「修道院」、law samaḥt、š-šimāl の聞き取り。既存フレーズも場面別に再利用。4段表示、翻字上の矢印、前後移動と既存学習IDを保持。ノビーン語・コプト語の発話や実在の教会関係者の発言は含まない。
- 東京外国語大学 [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 存在文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/006.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 丁寧な依頼・場所の疑問](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_33.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 挨拶と itfaḍḍal](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/04_1_1.html)、[Lisaan Masry：kinīsa](https://eu.lisaanmasry.org/online/dictionary.php/word.php?cn=321&id=2964&ui=)、[カイロ方言仏語辞書 p.59：dēr](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=66)、[コプト正教会公式：教会名](https://copticorthodox.church/dioceses/old-cairo-manial/)を照合。施設の場所・入場・撮影・典礼参加などの実際の規則は確認していない。
- 新規4文について既存カイロ口語2声の語・句クリップを分かち読みとして接続し8 MP3を追加。全文の自然な連続発話を生成したものではなく、教材にも区別を明示。通常/0.68倍再生、既存6,072音声IDの対応を維持し現行6,080クリップ、3,043読み。標準アラビア語への切替なし。母語話者による自然さと利用者端末の再生は未確認。
- node build.mjs、validate、check-dialogues（5,729語整列）、check-course（訪問編の分離・導線・既存学習記録）、check-voice、check-arrows、全音声復号（6,140 MP3・10 WAV）、git diff --check 合格。
- 次回は訪問編第2課「初対面の信徒と自己紹介」、その後司祭・修道士への挨拶、訪問許可を追加。並行してノビーン語 #sounds/34 の次の課題も保持。

### 2026年12月15日　発掘・文字資料判読編を新設（3課）

- 第35版に、古代エジプト語の文字資料を読む調査団員のための #dig を追加。資料番号と出土層の照合（#lesson/12/0）、写真で両面と墨書を確認（#lesson/13/0）、暫定読みと欠損の報告（#lesson/14/0）。計30枚、担当者別の音声会話3場面15往復（#talk/6〜8）、聞き取り9問（#diglisten/12〜14）。練習用の資料番号・出土位置・層・判読と実物の収蔵情報は別に表示。発話は現代のカイロ口語。神名 ʔāmūn も現代のアラビア語名で、古代エジプト語の復元音ではない。
- [メトロポリタン美術館 09.184.707](https://www.metmuseum.org/art/collection/search/561349) はヒエラティックで王名・作業員名などを書いた石灰岩片。[同館 09.184.205](https://www.metmuseum.org/art/collection/search/550344) はアメン神の名のある土器片。2点各2面の写真（The Metropolitan Museum of Art, Gift of Theodore M. Davis, 1909, Public Domain）を切替・原寸表示。資料別の観察課題に所蔵館の記述を照合する解説を付けた。登録順の写真を A / B とし、文献学的な表・裏の指定はしない。
- [Lisaan Masry の「見つける」](https://sea.lisaanmasry.org/online/verb.php?cn=4&id=4037)・[「読む」](https://www.lisaanmasry.org/online/verb.php?id=7814&ui=)・[「確信している」](https://www.lisaanmasry.org/online/word.php?cn=2&id=11749&ui=)、東外大の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[カイロ方言仏語辞書 saṭr](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=411)を参照。オストラカの用語・記述は[エジプト観光考古省のアトリビス紹介](https://egymonuments.gov.eg/ar/news/archaeological-site-of-atribis/)と[新王国ヒエラティック資料集](https://cipl-cloud51.segi.ulg.ac.be/wp-content/uploads/2024/03/NKHD_1_Book-Lt2.pdf#page=21)も参照。作例は特定の現場の記録や手続きの指定ではない。
- 新規48読みをカイロ口語専用の合成モデルで男女2声、計96クリップ生成。追加文は文単位で合成。通常・低速0.68倍。標準語音声への自動切替なし。全3,091読み、6,176クリップ。話者による抑揚・強調音の自然さと本人の端末での実聴は未確認。
- 旧12課、既存会話6場面の順序、音声対応と学習記録のキーを維持。全128枚、文法198項、語彙1,520件、発音35項。ビルド、構文、語別4段5,917項、会話、矢印、系列別検索、9問の誤答・再試行・採点、2声の音声索引、全6,236 MP3と10 WAVの復号、模擬学習記録を検証。教会・修道院訪問編は1課、発掘編は3課。
- 発掘編の次回候補は文字種の判別を保留する言い方と、釈文の現存字・補い・異読の申し送り。訪問編第2課の予定を保持。

### 2026年12月15日　コプト正教会・修道院訪問編 第2課（第37版）

- 第36版に #lesson/15/0「初対面の信徒と自己紹介する」を追加。大学で働いていること、古代エジプト語を教えること、コプト語研究、写本に取り組むこと、質問への丁寧な承諾をつなぐ10表現。#talk/9 の5往復と #copticlisten/15 の3問（通常・低速、初回正解数、再試行、正解後4段表示）、カード別記憶術・発話・復習の導線を追加。男性の信徒役との架空の練習で、信仰・宗教的権限・録音や資料閲覧の許可を推定しない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 自己紹介する](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_04.html) の丁寧な呼称と疑問、[オレゴン大学 Introduction to Arabic](https://opentext.uoregon.edu/introarabic/open/download?type=print_pdf#page=327) の習慣の b-、[Abdel-Massih ほか A Comprehensive Study of Egyptian Arabic, vol. 4, p. 53（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098) の darris・daras・baḥs・abḥās、[Lisaan Masry](https://sea.lisaanmasry.org/online/word.php?cn=3&id=4935&ui=) の初対面挨拶、および[コプト正教会公式コプト語紹介](https://copticorthodox.church/en/coptic-church/coptic-language/) の言語名・典礼的使用と照合。資料の例文を転載せず、新しい練習用会話を作成。カイロ口語の il-luġa l-ʔibṭiyya とコプト語の実際の発話を区別する。
- 17の読みを新規追加し、文単位のカイロ口語合成・男女2声（34クリップ）。通常・低速0.68倍。標準アラビア語への自動切替なし。全3,108読み・6,210クリップと話者録音10点。音声ファイル6,270 MP3・10 WAV の復号、逐語4段5,989項、全会話、聞き取り正誤・再試行、矢印・復習・学習記録の保持を検証。音声の自然さ・強調音の対立と本人端末の実聴は未確認。
- 累積16課・138カード（コプト訪問編2課／目標20課、発掘編3課）。既存15課・9会話と3,091読みの索引を全て維持。次は訪問編第3課：司祭への丁寧な挨拶と紹介。呼称 abūna 等は公式資料・口語辞書で用法確認してから使用する。発掘編の文字種判別と釈文の申し送り、ノビーン語編の観察根拠も継続課題。

### 2026年12月15日　コプト正教会・修道院訪問編 第3課（第38版）

- 第37版に #lesson/16/0「司祭への丁寧な挨拶と研究の紹介」を追加。司祭への呼びかけ yā abūna、夕方の挨拶、コプト語の研究分野、日常的な成功祈願、قدسك、話す許可、今は難しいとの返答、再訪前の連絡という10表現。#talk/10 の5往復と #copticlisten/16 の聞き取り3問（通常・低速、初回正解数、再試行、正解後4段表示）、カード別記憶・発話・復習。第2課以前の自己紹介表現を再利用し、新しい敬称と時間・許可の範囲を練習する。実在する司祭の発言・訪問規則を表したものではない。
- [東方諸正教会常設協議会の敬称解説](https://www.scooch.org/explore/etiquette-and-language/) と [コプト正教会公式の司祭呼称の使用例](https://copticorthodox.church/2018/09/24/%D9%82%D8%AF%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D8%A7-%D8%AA%D9%88%D8%A7%D8%B6%D8%B1%D9%88%D8%B3-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D9%8A%D8%B5%D9%84%D9%8A-%D8%A7%D9%84%D9%82%D8%AF-26/) で abūna と ʔodsak の使用域、[カイロ口語仏語辞書の夕方挨拶](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=277) および [成功祈願](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=190)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 丁寧な依頼](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_34_p.html)、[Lisaan Masry・時の表現](https://lisaanmasry.org/grammar/time.html) を照合。挨拶はカイロ口語で、コプト語の典礼句ではない。相手の敬称と身体的な挨拶の慣習は現地の案内に従う。祝福を資料閲覧や研究許可と同一視せず、面会の承諾・事前連絡・施設の規定を分ける。
- 21の読みを追加し男女2声のカイロ口語合成42クリップを生成。通常・低速0.68倍、標準アラビア語への自動切替なし。全3,129読み・6,252クリップと話者録音10点。逐語4段6,069項、全会話、聞き取り正誤・再試行、矢印・学習記録の保持、全6,312 MP3・10 WAV の復号を検証。合成音の自然さ、強調音・敬称の地域差と本人端末の実聴は未確認。
- 累積17課・148カード（コプト訪問編3課／目標20課、発掘編3課）。既存16課・10会話と3,108読みの索引を全て維持。新課ごとの出典を画面に表示する仕組みを追加。次は訪問編第4課（修道士への挨拶）。発掘編の文字種判別・異読の申し送り、ノビーン語編の観察根拠も継続課題。

## 2026-12-15 18:00 JST — コプト正教会・修道院訪問編 第4課

- 修道士への挨拶、初訪問を答える、所属を尋ねる、会えてうれしいと伝える、相手の時間に配慮する、の5往復・10表現を追加（#lesson/17/0、#talk/11、#copticlisten/17）。三問の聞き取り、能動的発話、語ごとの4段表示、特殊カタカナ、記憶術と復習導線を追加した。いずれも架空の教材用作例。abūna の呼称と rāhib／ruhbān の身分語、awwil marra、mabsūṭ inni、miš ʕāyiz ＋ 未完了形を練習する。
- [コプト正教会公式の修道士呼称の使用例](https://copticorthodox.church/info-archive/%D8%B3%D8%A4%D8%A7%D9%84-%D9%88%D8%AC%D9%88%D8%A7%D8%A8/) と [Lisaan Masry の宗教語彙](https://sea.lisaanmasry.org/online/thesaurus.php?cat=202&cn=2&language=EG&ui=)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 初回の表現](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_04_p.html)、[カイロ口語仏語辞書・歓迎](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=233)・[気にしないで](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=185) を照合。rāhib は同辞書で標準語ラベルの宗教語彙だが、公式の口語的な用例にも現れる。コプト語やノビーン語の語形ではない。修道士と司祭の身分、敬称、訪問・閲覧の許可を分け、個別施設の規定や実際の会話は断定しない。
- 18の読みを追加し男女2声36クリップを生成、通常・低速0.68倍。全3,147読み、6,288クリップと話者録音10点、標準語への自動切替なし。全6,348 MP3・10 WAV を復号し、6,147逐語項の照合、会話・聞き取り・復習・前後矢印、既存学習記録保持の試験に合格。旧全17課・11会話と3,129読みの索引を維持。合成音の自然さ、専門語の母音・敬称の地域差と本人端末での実聴は未確認。
- 累積18課・158カード、訪問編4課／20課、発掘編3課。次の優先課は第5課（修道院への訪問予約・訪問許可）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-15 19:00 JST — コプト正教会・修道院訪問編 第5課

- 修道院の電話受付に訪問希望日・予約・人数・時刻・入域許可の要否・確認先・再連絡を尋ねる5往復10表現を追加（#lesson/18/0、#talk/12、#copticlisten/18）。聞き取り3問、能動的発話、記憶術、逐語4段表示と復習導線。土曜・10時は教材用作例の希望で、実際の訪問日・時刻ではない。「未確定の予約」を学習者が確約と取り違えないよう、すべての返答を確認段階に統一した。
- [コプト正教会聖シノド・修道院運営指針（2013年、訪問者に関する章）](https://copticorthodox.church/wp-content/uploads/2021/09/Coptic-Monasticism-Guide-Monastery-Administration-AR.pdf#page=53) は訪問者向けの時間・人数・事前連絡等に言及するが、個々の施設の現行規則は断定しない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可を求める](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_30.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻を尋ねる](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_12.html)、[Lisaan Masry・エジプト口語文法の約束語彙](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=13)・[予定の関連語彙](https://sea.lisaanmasry.org/online/thesaurus.php?cat=1422&cn=2&language=EG&ui=) と照合。mumkin、miʕād、lāzim、ʔabl ma の口語構文を用い、行政語彙 taṣrīḥ（許可）と masʔūl（担当者）を教会固有の典礼句と混同しない。面会・入域・資料閲覧の許可は別々に扱う。架空の作例で実際の施設や話者の発言ではない。
- 24読み48クリップを新規生成。全3,171読み・6,336クリップと話者録音10点。通常・低速0.68倍のカイロ口語のみ、標準語への自動切替なし。6,251逐語項、会話・聞き取り・学習記録・矢印の試験に合格。全6,396 MP3・10 WAV を復号。旧18課・12会話とその他すべての教材データ、旧3,147読みの音声索引を維持。合成音の自然さ、地域差、本人端末での実聴、訪問先ごとの実際の規則・連絡先は未確認。
- 累積19課・168カード、訪問編5課／20課、発掘編3課。次は第6課（礼拝や聖体礼儀の時刻と参加の可否）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-15 20:00 JST — コプト正教会・修道院訪問編 第6課

- 聖体礼儀の開始・終了時刻、早めの到着、訪問者として同席してよいか、司祭へ参加可否を確認する、拝領しないことを伝える、の5往復10表現（#lesson/19/0、#talk/13、#copticlisten/19）を新設。聞き取り3問、能動的発話、記憶術、逐語4段表示、復習導線。架空の場面で、開始時刻の朝7時は実際の教会の時刻ではない。
- [アレクサンドリア・聖タクラ教会の典礼辞典](https://st-takla.org/Coptic-Faith-Creed-Dogma/Coptic-Rite-n-Ritual-Taks-Al-Kanisa/Dictionary-of-Coptic-Ritual-Terms/7-Coptic-Terminology_Kaf-Kaaf-Laam/Kodas__Mass.html) と [コプト正教会公式の聖体礼儀・拝領の解説](https://copticorthodox.church/writings/%D8%AE%D8%B7%D9%88%D8%A7%D8%AA/) 、[聖ステファノス教会の訪問者向け説明](https://ststephencypresstx.org/learn/questions/can-i-attend-if-im-not-orthodox)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ カイロ口語・時刻](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_12_p.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/en_30.html)、[Lisaan Masry・時の表現](https://m.www.lisaanmasry.org/grammar/time.html) を照合。القداس・الصلاة・التناول の用法を区別。ʔoddās は文語 quddās に対し練習用のカイロ口語転写として選択（宗教語彙の母音や q の実現には話者差があり、発音は実聴確認が必要）。いずれもアラビア語の宗教語彙でコプト語の典礼句ではない。参列・祈りへの参加・聖体拝領は区別し、現地の時刻・手続き・参加範囲は司祭・施設へ確認する。
- 21読み42クリップを追加し、全3,192読み・6,378クリップと話者録音10点。カイロ口語の男女2声、通常・低速0.68倍、標準語への自動切替なし。6,343逐語項、全6,438 MP3・10 WAV を復号。会話・聞き取り・矢印・学習記録保持の試験に合格。旧19課・13会話とその他全教材、旧3,171読みの音声索引を維持。宗教語彙の発音・合成音の自然さ、本人端末での実聴、各施設の現行時刻・参加規則は未確認。
- 累積20課・178カード、訪問編6課／20課、発掘編3課。次は第7課（振る舞い・禁止事項）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-15 21:00 JST — コプト正教会・修道院訪問編 第7課

- 服装の確認、立入禁止、案内係との同行、静かにすること、携帯電話の扱いを尋ねる5往復・10表現を追加（#lesson/20/0、#talk/14、#copticlisten/20）。聞き取り3問、発話、記憶術、逐語4段表示・復習導線。mamnūʕ、lāzim、否定命令 ma- … -š、law samaḥt を伴う丁寧な指示を練習する。施設の案内を尋ね、規則を理解して行動する架空の作例。
- [コプト正教会聖シノド・修道院運営指針（2013年、訪問者に関する章）](https://copticorthodox.church/wp-content/uploads/2021/09/Coptic-Monasticism-Guide-Monastery-Administration-AR.pdf#page=53) の訪問者対応・静けさへの配慮と、[聖アントニオス修道院公式・外国人訪問案内](https://stantony-eg.com/c/visitor-guide/foringer-visitors) の服装・案内係に関する記述を照合。[聖マリア・聖モーセ修道院の滞在案内](https://www.abbey.suscopts.org/retreats/rules-guidelines) は米国の一例として静けさと携帯電話の規則を参照し、エジプトの全施設の規則には一般化しない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 動詞2人称の特殊な使い方](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/071.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/075.html)、[Lisaan Masry・命令と義務](https://lisaanmasry.org/grammar/orders.html)、[Abdel-Massih ほかのエジプト口語語彙編 libis / libs（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098) を照合。アラビア語の行動指示であり、コプト語・ノビーン語ではない。入域範囲や服装・携帯電話の指示は個々の訪問先で確認し、撮影・録音・公開許可とは区別する。
- 31読みを追加、共有音声を再利用して60クリップを新規生成。全3,223読み・6,438クリップと話者録音10点。男女2声、通常・低速0.68倍のカイロ口語のみ、標準語への自動切替なし。6,425逐語項を検証、全6,498 MP3・10 WAV の復号に成功。会話・聞き取り・学習記録保持・矢印の試験に合格。旧20課・14会話とその他全教材・旧3,192読みの音声索引を維持。母語話者の実聴、本人端末での実再生、各施設の現行規則は未確認。
- 累積21課・188カード、訪問編7課／20課、発掘編3課。次は第8課（撮影・録音・公開の許可）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-15 22:00 JST — コプト正教会・修道院訪問編 第8課

- 壁の文字の撮影、個人への撮影同意、賛歌の録音、学術論文への写真掲載、書面承認の相談を扱う5往復・10表現を追加（#lesson/21/0、#talk/15、#copticlisten/21）。聞き取り3問、発話・記憶術、単語ごとの4段表示、通常・低速音声、復習導線を整備。mumkin / yinfaʕ ＋ b-なし未完了形、min ġēr、miḥtāg、istanna lamma を練習。撮影・録音・公開の許諾と人物の同意を混同しない教材用の架空の会話。
- [オレゴン大学エジプト口語教材](https://opentext.uoregon.edu/introarabic/open/download?type=print_pdf#page=273) の可能・必要表現、[Lisaan Masry: ṣawwar](https://www.lisaanmasry.org/online/verb.php?cn=2&id=2600&ui=)、[saggil](https://www.lisaanmasry.org/online/verb.php?cn=3&id=7869&ui=)、[našar](https://www.lisaanmasry.org/online/word.php?id=7659&ui=)、[ḥēṭa](https://lisaanmasry.org/online/word.php?cn=4&id=10425)、[muwāfʔa](https://www.lisaanmasry.org/online/word.php?cn=2&id=23996&ui=) を照合。[コプト正教会公式（2025年3月8日）](https://copticorthodox.church/2025/03/08/قداسة-البابا-تواضروس-الثاني-يلتقي-لجن-10/) の tarānīm 使用例と、[聖マリア・聖モーセ修道院の訪問案内](https://abbey.suscopts.org/retreats/rules-guidelines) の米国での礼拝中の撮影に関する個別許可例を参照。コプト語典礼本文・ノビーン語とは区別。作例中の条件は架空であり、エジプトの実際の施設に一般化しない。
- 22読み・44音声クリップを新規生成。全3,245読み・6,482クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語のみ、標準語への自動切替なし。6,521逐語項の整合性、全6,542 MP3・10 WAV の復号成功、会話・聞き取り・学習記録・矢印・音声を検証。旧21課・15会話・その他の全教材及び旧3,223読みの音声索引を維持。母語話者の実聴、本人端末での再生、各施設の現行規則は未確認。
- 累積22課・198カード、訪問編8課／20課、発掘編3課。次は第9課（聖堂内部の名称、イコン・祭具）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-15 23:00 JST — コプト正教会・修道院訪問編 第9課

- 聖所・祭壇、イコノスタシス、イコン、朗読台、香炉とその名称・位置・用途を尋ねる5往復・10表現を追加（#lesson/22/0、#talk/16、#copticlisten/22）。聞き取り3問、発話、記憶術、逐語4段表示、通常・低速の音声、復習導線。指示詞 da/di、fēn、ism〜ʔēh、女性単数を受ける -ha、目的の ʕašān ＋ b-なし未完了形を練習。教会で許可された場所から案内を受ける架空の教材用作例であり、聖所への立入や祭具への接触の許可を意味しない。
- [米国南部コプト正教会教区の教会建築教材（2009年）](https://cdn.suscopts.org/files/servantsprep/pdf/rit/rit102-churcharchitecturepriestsvestments.pdf) の聖所・祭壇・イコノスタシス・朗読台、[聖タクラ教会のイコノスタシス](https://st-takla.org/Coptic-Faith-Creed-Dogma/Coptic-Rite-n-Ritual-Taks-Al-Kanisa/Dictionary-of-Coptic-Ritual-Terms/3-Coptic-Terminology_Hah-Khah-Dal-Thal/Hamel-El-Iconat__Iconostasis.html)・[朗読台](https://st-takla.org/Coptic-Faith-Creed-Dogma/Coptic-Rite-n-Ritual-Taks-Al-Kanisa/Dictionary-of-Coptic-Ritual-Terms/8-Coptic-Terminology_Meem-Noun/Mangalia-Mangalya.html)・[香炉と شورية のコプト語由来についての説明](https://st-takla.org/Coptic-Faith-Creed-Dogma/Coptic-Rite-n-Ritual-Taks-Al-Kanisa/02-Coptic-Rituals-Theology__Fr-Asheia/Orthodox-Church-Rite_038-Al-Magmara.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 指示詞](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/021.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ コピュラ文と疑問詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/001.html)、[Lisaan Masry: guwwa](https://www.lisaanmasry.org/online/word.php?cn=2&id=5249&ui=)・[ḥaṭṭ](https://www.lisaanmasry.org/online/verb.php?cn=3&id=7704&ui=en)、[Spiro のエジプト口語辞書（歴史資料）](https://upload.wikimedia.org/wikipedia/commons/d/d7/An_English-Arabic_vocabulary_of_the_modern_and_colloquial_Arabic_of_Egypt_%28IA_cu31924068919723%29.pdf#page=44) を照合。教会資料が示す名称・機能と、カイロ式の練習用読みを区別し、専門語の実際の発音（特に mazbaḥ、ayʔūna、mangaliyya、baḫūr）は現地確認事項とした。コプト語借用語・典礼本文・ノビーン語と教会アラビア語を区別。
- 25読み・50音声クリップを追加。全3,270読み・6,532クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語合成のみ、標準語への自動切替なし。6,593逐語項の整合性、全6,592 MP3・10 WAV の復号成功、会話・聞き取り・学習記録・矢印・音声を検証。旧22課・16会話、その他の全教材及び旧3,245読みの音声索引を維持。母語話者の実聴、本人端末での再生、各施設の現行規則は未確認。
- 累積23課・208カード、訪問編9課／20課、発掘編3課。次は第10課（聖人・教会名・修道院名と由緒）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-16 00:00 JST — コプト正教会・修道院訪問編 第10課

- 献堂名・聖人名、修道院名、設立時期、文書出典、伝承の出所と確信度を確認する5往復・10表現を追加（#lesson/23/0、#talk/17、#copticlisten/23）。聞き取り3問、発話、記憶術、逐語4段表示、通常・低速音声、復習導線。ʕala sm mīn、ism-u、itʔassis、miš mitʔakkid、fīh maṣdar maktūb、simiʕtaha min mīn を練習。教会での口頭伝承と史料で裏付けられた年代を混同せず記録する。
- [コプト正教会公式・聖マル・ギルギス修道院](https://copticorthodox.church/monasteries/دير-الشهيد-العظيم-مارجرجس-الخطاطبة/) の名称と كنيسة على اسم の用例、[聖マカリオス修道院](https://copticorthodox.church/en/monasteries/st-macarius-the-great-monastery-wadi-el-natroun/) の名称、[修道院運営指針の一覧](https://copticorthodox.church/wp-content/uploads/2021/09/Coptic-Monasticism-Guide-Monastery-Administration-AR.pdf#page=55) を参照。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 現在形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/050.html)、[Lisaan Masry：dawwar ʕala](https://www.lisaanmasry.org/online/word.php?id=8430&ui=)、[Spiro（1895年）設立する／設立される](https://www.fivesuper.com/support/downloads/Arabic-English-Vocabulary-of-the-Colloquial-Arabic-of-Egypt-by-Socrates-Spiro-%281895%29.pdf#page=28) を照合。公式名の例を借りる架空の練習会話であり、実在者の発言や施設の建立年・伝承を創作しない。mār / anba を称号、girgis / maʔār を人名として区別し、教会アラビア語の練習用読みとコプト語原語・ノビーン語を区別。
- 23読み・46音声クリップを追加。全3,293読み・6,578クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語合成のみ、標準語への自動切替なし。6,689逐語項の整合性、全6,638 MP3・10 WAV の復号成功、会話・聞き取り・学習記録・矢印・音声を検証。旧23課・17会話、その他の全教材及び旧3,270読みの音声索引を維持。固有名・称号の現地発音、母語話者の実聴、本人端末での再生、個々の施設の現行規則は未確認。
- 累積24課・218カード、訪問編10課／20課、発掘編3課。次は第11課（コプト語の典礼・祈り・聖歌）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。

## 2026-12-16 00:14 JST — コプト正教会・修道院訪問編 第11課

- 祈りに用いる言語、聖歌の典礼上の位置、時課祈祷書（アグベヤ）の名称、テスベハの聖歌本文の所在、コプト語本文とアラビア語訳の有無を尋ねる5往復・10表現を追加（#lesson/24/0、#talk/18、#copticlisten/24）。聞き取り3問、発話、記憶術、逐語4段表示、通常・低速音声、復習導線。bi-言語名、walla、ʕala ḥasab、fēn、mumkin ＋ b-なし未完了形、fīha l-itnēn を練習。架空の教材用作例であり、施設での典礼順序や使用言語、閲覧・録音許可を断定しない。
- [コプト正教会公式：聖歌と音楽](https://copticorthodox.church/الكنيسة-القبطية/coptic-music/) の典礼・賛美祈祷の名称、[米国南部コプト正教会教区：Agpeya](https://suscopts.org/servantsprep/pdf/RIT/RIT101_rites.pdf#page=19)、[聖タクラ教会：典礼書の名称・語源](https://st-takla.org/Coptic-Faith-Creed-Dogma/Coptic-Rite-n-Ritual-Taks-Al-Kanisa/02-Coptic-Rituals-Theology__Fr-Asheia/Orthodox-Church-Rite_044-Kholagy-Khedmet-El-Shammas-Ajbya-Books.html)、[教区の聖歌対照資料](https://cdn.suscopts.org/files/deacons/hymns/kiahk_rites_hymns_old.pdf)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 現在形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/050.html)、[Lisaan Masry・warra](https://www.lisaanmasry.org/online/word.php?cn=2&id=8658&ui=)・[targama](https://www.lisaanmasry.org/online/word.php?cn=2&id=10019&ui=) を照合。教会アラビア語の書名・借用語とコプト語原文・朗唱・ノビーン語を区別する。聖歌・典礼本文そのものはカイロ口語音声で代用しない。施設ごとの使用言語と実際の本の版・収録内容は現地確認事項。
- 25読み・50音声クリップを追加。全3,318読み・6,628クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語合成のみ、標準語への自動切替なし。6,791逐語項の整合性、全6,688 MP3・10 WAV の復号成功、会話・聞き取り・学習記録・矢印・音声を検証。旧24課・18会話、その他の全教材及び旧3,293読みの音声索引を維持。教会専門語（特に agbiyya、tasbiḥa）の実際の発音、母語話者の実聴、本人端末での再生、個々の施設の現行規則は未確認。
- 累積25課・228カード、訪問編11課／20課、発掘編3課。次は第12課（コプト語の発音・方言・伝承）。ノビーン語編の観察根拠と発掘編の文字種判別・異読の申し送りも継続。


### 2026-12-16 01:00 JST — 訪問編第12課：コプト語の発音・方言・伝承

- 歴史的方言と現代の発音伝統の区別、発音法の自己呼称、同じ文字の読みの変異、習得経路、ゆっくりした再発話を尋ねる5往復・10表現を追加（#lesson/25/0、#talk/19、#copticlisten/25）。聞き取り3問、発話、記憶術、逐語4段表示、通常・低速音声、復習導線。疑問詞 ʔēh と min mīn、fīh aktar min、完了形 itʕallimt、mumkin ＋ b-なし未完了形を練習。架空の会話であり、歴史的音価や実際の伝承を断定しない。教会アラビア語の語彙とコプト語・ノビーン語を区別。
- [Allen, Coptic Phonology](https://www.cambridge.org/core/books/abs/ancient-egyptian-language/coptic-phonology/2B42200E312B40916BDD52E51DCFE68C)、[Zeldes ほか、Digital Developments for Dialects in Coptic](https://gucorpling.org/amir/pdf/ZeldesSchroederWagnerEtAl2024_Digital_Developments.pdf#page=1)、[Coptic.org：発音伝統の呼称](https://www.coptic.org/language/pronounciation.html)（歴史的音価の確定には用いない）、[コプト正教会公式：聖歌・伝承と指導者](https://copticorthodox.church/الكنيسة-القبطية/coptic-music/)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 現在形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/050.html)、[Abdel-Massih ほか：A Comprehensive Study of Egyptian Arabic, Vol. IV, 語彙集（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[Lisaan Masry：発音](https://www.lisaanmasry.org/help/online/en/pronunciation.html) を照合。教会語の baḥēri / baḥēriyya、miʕallim、nuṭʔ の地域・話者差と母語話者による実聴校訂は未確認。コプト語自体をカイロ口語音声で代用しない。
- 26読み・52音声クリップを追加。全3,344読み・6,680クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。6,897逐語項を検証、全6,740 MP3・10 WAV の復号成功。全旧25課・19会話、その他の既存教材と学習記録のキー、旧3,318読みを維持。新旧の会話・聞き取り・4段表示・矢印・音声・記録保持をテスト。母語話者の実聴、本人端末での再生、個々の教会の規則は未確認。
- 累積26課・238カード、訪問編12課／20課、発掘編3課。次は第13課（写本・古書・図書館の閲覧）。ノビーン語編と発掘編の既存の続きも維持。


### 2026-12-16 02:00 JST — 訪問編第13課：写本・古書・図書館の閲覧

- 修道院の図書館の所在、コプト語写本と古い刊本、写本目録、原本閲覧、担当者への紹介を尋ねる5往復・10表現を追加（#lesson/26/0、#talk/20、#copticlisten/26）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線。fēn + 名詞の連語形、fīh、mumkin / lāzim + b-なし未完了形、未来の ha- を練習。写本、刊本、目録、原本を区別する。閲覧、原本を手に取ること、撮影・複製・公開を別の許可として尋ねる。架空の教材会話であって、実在の施設の規則や許可、開館時刻、担当者の発言ではない。
- [コプト正教会公式：中央教皇図書館](https://copticorthodox.church/entities/central-papal-library/)、[HMML：聖マカリオス修道院写本目録](https://hmml.org/collections/repositories/egypt/dayr-al-qidd%C4%ABs-anb%C4%81-maq%C4%81r/)、[NYU Arabic Collections Online：コプト語・アラビア語写本目録](https://sites.dlib.nyu.edu/viewer/books/nyu_aco001879/display?lang=ar) と[コプト博物館図書館の歴史的記述（أمين المكتبة）](https://mc.dlib.nyu.edu/files/books/nyu_aco001604/nyu_aco001604_hi.pdf#page=132) で専門語・資料の区別を確認。[Abdel-Massih ほか、A Comprehensive Study of Egyptian Arabic, Vol. IV, p.59（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[カイロ・アラビア語アカデミー：فهرس](https://www.arabicacademy.gov.eg/ar/search_engine/roots/%D9%81%D9%87%D8%B1%D8%B3)（標準語語義資料）、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 存在文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/006.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html)、[Kerlos Rizk, University of Oregon: Introduction to Arabic](https://opentext.uoregon.edu/introarabic/open/download?type=print_pdf#page=273) で口語文法・語彙を照合。施設固有の肩書や閲覧条件は要確認。fihris 等の教会・図書館専門語の実際の母音・発音、母語話者による実聴と本人端末での再生は未確認。コプト語原文・ノビーン語をカイロ口語音声で代用しない。
- 19読み・38音声クリップを追加。全3,363読み・6,718クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。6,981逐語項の整合性、全6,778 MP3・10 WAV の復号成功。旧26課・20会話、その他の全教材、学習記録のキー、旧3,344読みを維持。新旧の会話・聞き取り・4段表示・矢印・音声・記録保持を検証。
- 累積27課・248カード、訪問編13課／20課、発掘編3課。次は第14課（写本の年代・来歴・書体・目録）。ノビーン語編と発掘編の既存の続きも維持。


### 2026-12-16 03:04 JST — 訪問編第14課：写本の年代・来歴・書体・目録

- 世紀、書写年代と本文成立年代の違い、年代推定の根拠、末尾の日付の有無、書写者の手、旧所蔵地、目録番号を確認する6往復・12表現を追加（#lesson/27/0、#talk/21、#copticlisten/27）。聞き取り3問、能動的発話、記憶術、逐語4段表示、通常・低速音声、復習導線。min anhi、序数 il-ʕāšer、ġāliban、walla、fīh / mafīš、受動分詞 maktūb/maktūba、kānit、ḫallīni を練習。字形の相違と筆跡・書写者の同定を混同せず、推定を確定にしない。奥書の記載日付・紀年法、来歴と作製地を区別。架空の教材会話で、具体的な所蔵写本の年代・所在、許可、館員の発言を述べたものではない。
- [Oxford Handbook: Issues and Methodologies in Coptic Palaeography](https://academic.oup.com/edited-volume/28284/chapter-abstract/214469855)、[PAThs：コプト文献の地理と奥書](https://rivista.museoegizio.it/article/tracking-papyrus-and-parchment-paths-an-archaeological-atlas-of-coptic-literature-literary-texts-in-their-geographical-context-production-copying-usage-dissemination-and-storage/)、[HMML：奥書・紀年・書写地・所蔵者](https://hmml.org/stories/series-travel-cairo-to-mardin/)、[エジプト観光考古省：コプト博物館写本](https://egymonuments.gov.eg/ar/subportals-group/coptic-museum/coptic-museum/manuscripts/)、[NYU：歴史的コプト語・アラビア語写本目録](https://sites.dlib.nyu.edu/viewer/books/nyu_aco001879/display?lang=ar)、[キリスト教写本の奥書に関する研究（حرد المتن）](https://ijlis.journals.ekb.eg/article_74299_5513f1c56556458df8226b9770697a54.pdf#page=1) で写本学用語と区別を確認。口語は [Abdel-Massih ほか：語彙集 Vol. IV, p.59（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ anhi](https://www.coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_24.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 序数詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/095.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 受動分詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/058.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞文の過去](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/065.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 存在文の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/009.html)、[Lisaan Masry：発音](https://www.lisaanmasry.org/help/online/en/pronunciation.html) と照合。研究専門語 ʔarn / qarn、taʔdīr / taqdīr の話者・使用域による発音差、fihris の母音は未確認。حرد المتن は書き言葉の専門語として注記し、その標準語読み・コプト語本文やノビーン語をカイロ口語で代用しない。
- 26読み・52音声クリップを追加。全3,389読み・6,770クリップと話者録音10点。男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。7,117逐語項の整合性、全6,830 MP3・10 WAV の復号成功。旧27課・21会話、その他の全教材、学習記録のキー、旧3,363読みを維持。新旧会話・聞き取り・4段表示・矢印・音声・記録保持を検証。専門語の母語話者による実聴、本人端末での再生、実在の写本の個別来歴や施設規則は未確認。
- 累積28課・260カード、訪問編14課／20課、発掘編3課。次は第15課（碑文・落書き・壁画の調査）。ノビーン語編と発掘編の既存の続きも維持。

### 2026-12-16 04:00 JST — 訪問編第15課：碑文・落書き・壁画の調査

- 碑文の所在、石・インク、文字体系と使用言語、年代の質問、壁画と不鮮明な文字、壁に触れない近接観察を尋ねる6往復・12表現を追加（#lesson/28/0、#talk/22、#copticlisten/28）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線を整備。文字・言語を区別し、読みの不確かさを明示する。架空の会話であり、観察や接触・撮影等の許可について各施設の規則を断定しない。
- [Claremont Coptic Encyclopedia：Inscriptions（巡礼者の碑文・壁画の銘文）](https://ccdl.claremont.edu/digital/collection/cce/id/1045/)、[Coptic Studies Online：聖マカリオス修道院のシリア文字の歴史的書き込み（文字と使用言語の区別）](https://www.copticstudiesonline.org/scholarly/260?lang=ar)、[エジプト観光考古省：ディール・アル・スリヤーン、壁画と銘文](https://egymonuments.gov.eg/ar/monuments/monastery-of-the-syrians)、[AUC Press：ディール・アル・スリヤーンの壁画層・保存修復研究](https://academic.oup.com/cairo-scholarship-online/book/24319/chapter-abstract/186006047)、[ARCE：聖アントニオス修道院の壁画保存事業](https://archives.arce.org/collections/st-anthony-wall-paintings-conservation)、[ARCE：修復前の壁面書き込みの記録例](https://archives.arce.org/catalog/%2F21198%2Fz1b09x5t)、[Abdel-Massih ほか：A Comprehensive Study of Egyptian Arabic, Vol. IV（ḥagar、ḥēṭa、ḥibr、ḥarf）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[エジプト考古学研究誌：欠損・不鮮明な銘文を表す مطموسة の専門的用例（書き言葉）](https://archmu.journals.ekb.eg/article_249883_caed5b000e3eb5d4ee1733ae7888db70.pdf#page=7)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ カイロ口語の受動分詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/058.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 性数・事物の複数の一致](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/025.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/005.html)、[Lisaan Masry：口語の発音](https://www.lisaanmasry.org/help/online/en/pronunciation.html) を照合。専門語の用例は書き言葉資料と明示し、コプト語・ノビーン語と調査用エジプト・アラビア語を区別する。naʔš、maṭmūsa など専門語の話者差、母語話者による実聴校訂は未確認。
- 24読み・48クリップを追加。全3,413読み・6,818クリップと話者録音10点、男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。7,255逐語項を検証、全6,878 MP3・10 WAV の復号成功。旧28課・22会話とその他の既存教材が同一であること、旧3,389読みの保持、新旧の学習経路、4段表示・矢印・音声・復習・記録キーを検証。本人端末での再生、専門語の母語話者による実聴、個別施設の規則は未確認。
- 累積29課・272カード、訪問編15課／20課、発掘編3課。次は第16課（資料写真・複製・引用許諾の相談）。既存ノビーン語編と発掘編も維持。

### 2026-12-16 05:00 JST — 訪問編第16課：資料写真・複製・引用許諾の相談

- 写本写真の提供・個人研究の範囲、同僚への複製転送、学会発表でのテキスト引用、論文への画像掲載、出典表記、ウェブ公開を個別に確認する6往復・12表現を追加（#lesson/29/0、#talk/23、#copticlisten/29）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線。mumkin と lāzim ＋ b-なし未完了形、bass の限定、anʔil と anšur の区別、yišmal で許諾範囲を問う練習。架空の教材用会話。画像入手・引用・転載・クレジット・ウェブ公開は別々に確認し、施設や権利者の規則を推測しない。
- [コプト正教会公式：中央教皇図書館の写本と目録番号（資料の題材）](https://copticorthodox.church/en/coptic-cpl/manuscripts/)、[Hill Museum & Manuscript Library：画像複製と出版許可の別申請](https://hmml.org/research/services/)、[HMML：所蔵機関と出版権に関する個別契約の説明](https://hmml.org/about/faq/)、[ARCE：アーカイブの利用条件・クレジット表記の例](https://archives.arce.org/pages/policy)、[エジプト観光考古省：コプト博物館の撮影条件（施設個別の例）](https://egymonuments.gov.eg/ar/subportals-group/coptic-museum/coptic-museum-1-visit)、[スエズ運河大学：学術論文の الاقتباس と المصدر（書き言葉の研究語）](https://es-mis.suez.edu.eg/mis_service/pgrd/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D8%B9%D8%AF%D8%A7%D8%AF%20%D9%88%D9%83%D8%AA%D8%A7%D8%A8%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D8%A6%D9%84%20%D8%A7%D9%84%D8%B9%D9%84%D9%85%D9%8A%D8%A9.pdf#page=18)、[Abdel-Massih ほか：A Comprehensive Study of Egyptian Arabic, Vol. IV（ṣūra/ṣuwar、naʔal、našar、nusḫa、taṣrīḥ、maṣdar）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin（許可・可能）](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim（必要・義務）](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[Lisaan Masry：カイロ口語の発音](https://www.lisaanmasry.org/help/online/en/pronunciation.html) を照合。HMML、ARCEと博物館の条件はその機関の例としてのみ扱い、修道院への一般化をしない。研究語 iʔtibās、ṣīġit zikr il-maṣdar の口語での選好・発音の地域・話者差や母語話者実聴校訂は未確認。コプト語・ノビーン語と調査用エジプト・アラビア語を明示的に区別。
- 35読み・70クリップを追加。全3,448読み・6,888クリップと話者録音10点、男女2声・通常／低速0.68倍のカイロ口語合成、標準アラビア語への自動切替なし。7,391逐語項を検証、全6,948 MP3・10 WAV の復号成功。旧29課・23会話、その他の既存教材が同一、旧3,413読みを保持、新旧の学習経路、4段表示、矢印、音声、復習、記録キーを検証。実施設の許諾、本人端末での再生、専門語の母語話者による実聴は未確認。
- 累積30課・284カード、訪問編16課／20課、発掘編3課。次は第17課（調査協力・紹介・連絡先交換の依頼）。既存ノビーン語編・発掘編も維持。

### 2026-12-16 06:00 JST — 訪問編第17課：調査協力・紹介・連絡先交換の依頼

- 写本専門家への紹介依頼、本文理解の協力、相談日時、メール／電話の選択、自分の連絡先の提供、相手の連絡先の第三者転送の可否を尋ねる6往復・12表現を追加（#lesson/30/0、#talk/24、#copticlisten/30）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線。mumkin ＋ b-なし未完了形、丁寧な ḥaḍritak、law による承諾確認、lamma と未来形、ma … -š の否定命令を練習。架空の会話。紹介・協力・日程・連絡先の共有の承諾は別個であり、保留と拒否を理解して尊重する。実在の個人の発言や連絡先を作らない・掲載しない。
- [コプト正教会公式：教皇写本センター（研究者への支援・資料の背景）](https://copticorthodox.church/en/entities/papal-manuscript-center/)、[コプト正教会公式：中央教皇図書館（アラビア語の写本・研究関連語彙）](https://copticorthodox.church/entities/central-papal-library/)、[Linguistic Society of America：研究協力の自発性・プライバシーの倫理指針](https://www.lsadc.org/lsa_ethics_statement)、[Abdel-Massih ほか：A Comprehensive Study of Egyptian Arabic, Vol. IV（sāʕid、baʕat、risāla、tilifōn、baḥs、mulaḫḫaṣ など）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin による依頼と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 予定と空き時間の尋ね方](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_10.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 依頼する会話](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/27_1_2.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定命令 ma-te…-š](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/071.html)、[Lisaan Masry：カイロ口語の発音](https://www.lisaanmasry.org/help/online/en/pronunciation.html) を照合。教会公式資料の学術的支援についての記述は背景と語彙のみを参照し、個別の紹介や面会が可能と断定しない。専門語 mitaḫaṣṣiṣ、nitwāṣil などの口語での選好や母語話者実聴校訂は未確認。コプト語・ノビーン語と調査用エジプト・アラビア語を区別する。
- 29読み・56クリップを追加（同一音声の再利用を除く）。全3,477読み・6,944クリップと話者録音10点、男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。7,545逐語項を検証、全7,004 MP3・10 WAV の復号成功。旧30課・24会話とその他の既存教材の同一性、新旧の学習経路、4段表示・矢印・音声・復習・記録キーを検証。旧3,448読みを保持。本人端末での再生、専門語の母語話者による実聴、実施設・個人ごとの協力条件は未確認。
- 累積31課・296カード、訪問編17課／20課、発掘編3課。次は第18課（修道院の生活・日課と歴史について尋ねる）。既存ノビーン語編・発掘編も維持。

### 2026-12-16 07:00 JST — 訪問編第18課：修道院の生活・日課と歴史について尋ねる

- 修道士の一日の始まり、共同・個人の祈り、仕事の種類、読書と勉強、共同の食事、建築時期について尋ねる6往復・12表現を追加（#lesson/31/0、#talk/25、#copticlisten/31）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線。b- ＋未完了形の習慣、fīh illi、ʕala ḥasab、非人間複数の一致、受身 it- を練習。全て架空の会話で、修道院固有の日課・規則・建築年代や実在の発言を再現するものではない。個人の修行・生活のプライバシーを尊重する。
- [コプト正教会公式：修道生活の背景](https://copticorthodox.church/en/coptic-church/coptic-monasticism/)、[コプト正教会公式：祈り・読書・仕事と修道士のプライバシー（2023年）](https://copticorthodox.church/2023/02/01/%D8%A7%D9%84%D8%B1%D9%87%D8%A8%D9%86%D8%A9-%D8%AC%D9%88%D9%87%D8%B1%D8%A9-%D8%A7%D9%84%D9%83%D9%86%D9%8A%D8%B3%D8%A9-%D9%85%D9%82%D8%A7%D9%84-%D9%84%D9%82%D8%AF%D8%A7%D8%B3%D8%A9/)、[聖マカリオス修道院：共同の祈りと日課に関する旧公式解説（現在の時刻表ではない）](https://stmacariusmonastery.org/old/eabout.htm)、[エジプト観光・考古省公式：シリア人修道院の建築史（建物と建築時期）](https://egymonuments.gov.eg/en/monuments/monastery-of-the-syrians)、[Badawi & Hinds：A Dictionary of Egyptian Arabic（カイロ口語の語彙・宗教語）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA12313379)、[Lisaan Masry：šuġl（仕事）](https://www.lisaanmasry.org/online/word.php?id=1842)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 進行・習慣の b-](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/051.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 受身の補助語幹 t-](https://www.coelang.tufs.ac.jp/modules/ar-eg/gmod/courses/c01/lesson22/step1/explanation/076.html)、[Lingualism：Beginning Learner’s Egyptian Arabic Dictionary（itbana の受身語彙）](https://media.lingualism.com/wp-content/uploads/SAMPLE-Beginning-Learners-Egyptian-Arabic-Dictionary-Lingualism.pdf#page=13) を参照し、宗教語の役割、一般語彙、文法、建築史について照合。コプト語の典礼文・ノビーン語でなく、調査用のエジプト・アラビア語。修道院の創建年代と現存建造物の年代を分けて尋ねる。特定施設の実際の時刻・施設利用条件・歴史的事実を作例から推定しない。専門語と会話の自然さの母語話者による実聴校訂は未実施。
- 44読み・88クリップを追加。全3,521読み・7,032固有クリップと話者録音10点、男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。7,715逐語項を検証、全7,092 MP3・10 WAV の復号成功。旧31課・25会話とその他の既存教材の完全一致、新旧の学習経路、4段表示・矢印・音声・復習・記録キーを検証。本人端末での音声再生・母語話者による発音・実施設の個別条件は未確認。
- 累積32課・308カード、訪問編18課／20課、発掘編3課。次は第19課（お茶・食事・宿泊・交通・帰りの手配）。既存ノビーン語編・発掘編も維持。

### 2026-12-16 08:00 JST — 訪問編第19課：お茶・食事・宿泊・交通・帰りの手配

- 飲み物の依頼と勧め、訪問者向け食事の確認、一晩の宿泊と許可、予約手順、帰りの車の依頼、到着時刻と待ち合わせを練習する6往復・12表現を追加（#lesson/32/0、#talk/26、#copticlisten/32）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線。mumkin ＋名詞／未完了形、kubbāyit šāy の連語形、law の間接疑問、lāzim、時間・場所の疑問詞、lamma と未来形を練習。教材用架空会話。個別許可・予約・手配の確定をそれぞれ区別し、施設での飲食・宿泊・交通の提供を決めつけない。
- [聖マカリオス修道院公式：黙想施設の用途・予約条件（施設固有）](https://stmacariusmonastery.org/retreat-house/?lang=en)、[聖マカリオス修道院公式：アラビア語の予約案内（حجز・بيت الخلوة）](https://stmacariusmonastery.org/retreat_ar/)、[Lexique d’arabe dialectal du Caire：ḥagaz・ḥagz（予約する・予約）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=496)、[Lisaan Masry：bāt / yibāt（泊まる）](https://www.lisaanmasry.org/online/word.php?cn=3&id=19268&ui=)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 飲み物の質問・応答](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/012.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の依頼・可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim の必要表現](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 予約を尋ねる能動分詞の例](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/instances/057.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html) を照合。修道院公式の黙想施設案内はその施設固有の用途・予約条件と語彙の参考であり、研究者が宿泊可能という一般的な判断には使わない。実在施設の現在の空室・送迎・規則・時刻・運賃等は確認していない。コプト語の典礼文・ノビーン語ではなく、調査用カイロ口語。
- 22読み・44クリップを追加（既存音声の再利用を除く）。全3,543読み・7,076固有クリップと話者録音10点、男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。7,843逐語項を検証、全7,136 MP3・10 WAV の復号成功。旧32課・26会話と他の既存教材の完全一致、4段表示・矢印・会話・復習・記録キーを検証。母語話者の実聴校訂、本人端末での動作、個別施設での規則・予約条件・交通の確約は未確認。
- 累積33課・320カード、訪問編19課／20課、発掘編3課。次は第20課（訪問後のお礼と再訪の約束）。既存ノビーン語編・発掘編も維持。

### 2026-12-16 09:00 JST — 訪問編第20課：訪問後のお礼と再訪の約束

- 訪問時間・解説へのお礼、研究の協力への感謝、次回の訪問希望、事前連絡、仮日程と未確定の返答、研究概要の送付、別れの挨拶を練習する6往復・12表現を追加（#lesson/33/0、#talk/27、#copticlisten/33）。聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声、復習導線。mutšakkir ʕala、law、lamma、ʔabl ma、ʕašān、ḫallīna、ha- を練習し、謝意と許可、提案と確定、成果の個別送付と公開・再利用の同意を別々に扱う。架空の教材用会話、実在施設・関係者の予定や発言ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 感謝する（mutšakkir ʕala、感謝の応答）](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_02.html)、[Lexique d’arabe dialectal du Caire：感謝・謝意（šakar・šukran・alf šukr）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=95)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形 ha-](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可の mumkin](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未完了形の用法](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/050.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 相手の予定・約束の日時を尋ねる](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_36.html)、[Lisaan Masry：感謝・別れの口語表現](https://www.lisaanmasry.org/grammar/courtesies.html)、[聖マカリオス修道院公式：訪問目的と個別施設の宿泊予約（施設固有）](https://stmacariusmonastery.org/retreat-house/?lang=en)、[Linguistic Society of America：研究参加者への配慮・同意・成果の扱い](https://www.lsadc.org/lsa_ethics_statement) を照合。辞書の šakar / šukran / alf šukr、istafād の用法と大学教材の感謝・依頼・未来表現を参照し作例を作成。修道院の公式資料は特定施設の訪問目的・宿泊予約条件の背景に限定。訪問許可の条件や日時・資料公開の承諾は作例から推定しない。コプト語の典礼文・ノビーン語ではなく調査用カイロ口語の発話。
- 28読み・54固有クリップ追加（既存音声の再利用を除く）。全3,571読み・7,130固有クリップと話者録音10点、男女2声・通常／低速0.68倍のカイロ口語合成、標準語への自動切替なし。7,993逐語項を検証、全7,190 MP3・10 WAV の復号成功。旧33課・27会話とその他の教材の完全一致、メニュー・4段表示・矢印・音声・聞き取り採点・復習・記録キーを検証。母語話者による自然さ・実聴校訂、本人端末の動作、施設ごとの訪問規則・実在の予約条件は未確認。
- 累積34課・332カード、訪問編20課／20課（当初指定の20場面を収録）、発掘編3課。既存ノビーン語編・発掘編を維持。次はノビーン語調査編の出所カードから観察・推定表現へ進み、その後も訪問編と発掘編で補足の場面を追加・校訂する。

### 2026-12-16 10:00 JST — ノビーン語調査用カイロ口語：観察と推量を分ける

- 発音ラボ #sounds/35 を追加。録音・ページ・調査票の直接観察と推量の対に作例6文（既存文法から2文を再用）、6場面×2判断の音声クイズ、初回正答率、再挑戦、発話練習、記憶術（観察欄・推量欄・次の照合）を収録。šaklu / šaklaha と形容詞の性一致を #grammar/185 へ往復リンクし、前回 #sounds/34 からも導線を追加。単語直下の翻字・特殊カナ・グロス、矢印のみの読順、通常／低速0.68倍を維持。ノビーン語の発話・実在人物の見解ではなく、架空のカイロ口語教材。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire, šakl](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=96) の所有接尾辞付きの推量用法、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 接尾代名詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/023.html) の形、[Chelliah & de Reuse, Linguistic Fieldwork: A Practical Guide, Data Organization](https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71) の記録メタデータを照合。無音・不明瞭な箇所・空欄という観察を欠落確定とはしない。原録音・画像・現物・記入条件を確認する前に原因や欠落を断定しない。
- 新規9読み・18固有クリップ。全3,580読み・7,148固有カイロ口語合成クリップ、話者録音10点。全7,208 MP3・10 WAV の復号、8,018逐語項の整合、198文法・36発音ラボ、6場面12判断の採点と再挑戦・既存学習記録維持、全課の既存IDと音声、リンク・矢印を検証。標準アラビア語への自動切替なし。母語話者の実聴・口語の自然さ、実機での再生は未確認。
- 累積34課・332カード、コプト正教会・修道院訪問編20課／20課、発掘編3課を維持。次回は訪問編補足で、目録の資料番号と現物・画像の番号の照合を練習する。ノビーン語編はこの観察・推量カードから今後の証拠性復習につなげる。

### 2026-12-16 11:00 JST — 訪問編第21課（補足）：写本番号・目録・画像の照合

- 第21課「補足：写本番号・目録・画像の照合」を追加（#lesson/34/0、#talk/28、#copticlisten/34）。写本番号と表紙・目録の異同、旧番号の可能性と未確認の返事、画像の所属とメタデータ、写本番号と頁番号の区別、原表記・出所を記録する6往復・12表現。聞き取り3問、能動発話、通常・低速、語ごとの4段表示、記憶術と復習導線。nafs ＋ 定名詞、muḫtalif ʕan、mumkin yikūn、bitāʕit anhi、ḫallīna ＋ b-なし未完了形、zayy ma を場面で復習。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire（raʔm）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=73)、[nafs](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=171)、[rāgiʕ](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=501)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 指示詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/021.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ anhi・bitāʕit の会話例](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_17_p.html) と照合。[コプト正教会公式：中央教皇図書館](https://copticorthodox.church/entities/central-papal-library/)、[教皇写本センター](https://copticorthodox.church/en/entities/papal-manuscript-center/) の写本収集・研究・電子目録の背景、[バチカン図書館の Vat.copt. 請求記号一覧](https://digi.vatlib.it/mss/Vat.copt) を参照。施設の規則や指定の番号は作例から推定しない。
- 記憶術は「所蔵機関と写本識別番号」「目録の版・該当箇所・旧番号」「画像IDと頁／葉・表裏」の三欄。番号の出所・確認日を残し、未確認の対応関係は保留。実在人物の発言ではなく架空の教材用会話。カイロ口語をコプト語典礼文・ノビーン語と分ける。
- 18読み・36固有クリップ追加、全3,598読み・7,184固有カイロ口語合成クリップ、話者録音10点。7,244 MP3・10 WAV の全復号成功。8,166逐語項、全29会話の経路、通常・低速・採点・復習・前後矢印・既存学習記録キーを検証。旧34課・28会話、既存の文法・語彙・音声キーを完全一致で確認。標準アラビア語への自動切替なし。母語話者の自然さ・実聴校訂、本人端末での再生、施設固有の資料番号・規則・利用許可は未確認。
- 累積35課・344カード、訪問編21課（指定20場面＋補足1課）、発掘編3課。ノビーン語編の既存教材を維持。次回は写本の判読・異読の相談：字形の観察、複数の可能な読み、確信度と別画像・現物との照合を区別する。

### 2026-12-16 12:00 JST — 訪問編第22課（補足）：写本の判読候補と異読を相談する

- 第22課「補足：写本の判読候補と異読を相談する」を追加（#lesson/35/0、#talk/29、#copticlisten/35）。画像の不明瞭な文字・インクの見え方、二つの読みの可能性、字形類似という根拠、別写本の未見、追加画像の照会、暫定読みと判読不能箇所の記録を扱う6往復・12表現。聞き取り3問、能動発話、通常・低速、逐語4段表示、記憶術、復習導線。miš、mumkin yikūn、ʕašān、lissa ma…š、awḍaḥ、ʔabl ma、ha- を実践。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire（wāḍiḥ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=189)、[ḥarf](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=278)、[ḥibr・lissa](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=343)、[口語の読み・ʔirāya](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=409)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ da・di](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/021.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ ma…š と miš](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html) を照合。[コプト正教会公式：教皇写本センター](https://copticorthodox.church/en/entities/papal-manuscript-center/) でデジタル画像・研究支援の背景を確認。TEI P5 の [unclear](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-unclear.html)、[gap](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-gap.html)、[supplied](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-supplied.html)、[app](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-app.html)、[rdg](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-rdg.html) の区分も参照。校訂方式の例であって特定写本の判読結果ではない。
- 記憶術「観察／候補・根拠・確信度／次の照合」の三層ノート。同一箇所の不確実な判読候補と、別写本に確認された異読は別。画像上の濃淡を現物の劣化と断定せず、未見の写本から異読を作らない。転写に印を付け、原本に印を付けない。作例は架空のカイロ口語会話で、コプト語本文・ノビーン語の発話とは別。
- 24読み・48固有クリップ追加、全3,622読み・7,232固有のカイロ口語合成クリップ、話者録音10点。7,292 MP3・10 WAV の全復号成功。8,314逐語項、全30会話の経路、音声・通常低速・採点・復習・前後矢印・既存学習記録キーを検証。旧35課・29会話、既存の文法・語彙・音声キーの完全一致を確認。標準アラビア語への自動切替なし。母語話者の自然さ・実聴校訂、本人端末での再生、個別施設の資料利用条件は未確認。
- 累積36課・356カード、訪問編22課（指定20場面＋補足2課）、発掘編3課。ノビーン語編の既存教材を維持。次回は発掘編で、出土文字資料の破片接合と書字方向、接合候補の根拠を現場で相談する会話を追加する。

### 2026-12-16 13:00 JST — 発掘編第4課：破片の接合候補と書字方向を相談する

- 第4課を追加（#lesson/36/0、#talk/30、#diglisten/36）。同一の皿に属するか、縁の類似と証拠、許可済み写真の回転、書字方向、筆線の連続、接合仮説と保存修復担当の確認を扱う6往復・12表現。逐語4段表示、通常・低速音声、聞き取り3問、能動発話、記憶術、復習導線。-ēn の双数と dōl、ma…š、mumkin、min ġēr ma、min … li-… walla、lāzim を使う。架空のカイロ口語会話。古代エジプト語・コプト語・ノビーン語の発話とは別。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire（縁 ḥāfa）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=48)、[線 ḫaṭṭ](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=57)、[証拠 dalīl](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=64)、[皿 ṭabaʔ](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=108)、[方向 ittigāh](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=185)、[min ġēr ma](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=266)、[回転・laff](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=538)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 指示詞 da・di・dōl](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/021.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可 mumkin](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[UCL Digital Egypt：ヒエログリフの書字方向と破片からの復元](https://www.ucl.ac.uk/museums-static/digitalegypt/art/artscript.html)、[シカゴ大学ISAC：土器破片の画像・3Dモデル化の限界](https://isac.uchicago.edu/sites/default/files/uploads/shared/N_and_N/nn261.pdf#page=12) を照合。後二者は調査方法と文字方向の背景。ヒエログリフの方向原則を全ての文字体系に一般化しない。
- 記憶術「番号と画像／縁と線の観察／接合候補・根拠・次の確認」。破片が似ているだけで接合と断定しない。許可済み画像の複製での比較と、原物の取り扱い・追加撮影・公開許可を別にし、無断で原物を動かさない。現場の規則・個別の接合結果は作例から推定しない。
- 27読み・54固有クリップ追加、全3,649読み・7,286固有カイロ口語合成クリップ、話者録音10点。7,346 MP3・10 WAV の全復号成功。8,452逐語項、全31会話の経路、発掘編12問の採点・通常低速・復習・4段表示・矢印・既存学習記録キーを検証。旧36課・30会話と既存文法・語彙・音声キーの完全一致。標準アラビア語への自動切替なし。専門的な発話（特に接合の表現と修復担当者名）の母語話者の自然さ・実聴校訂、本人端末での再生、個別施設の許可条件は未確認。
- 累積37課・368カード、訪問編22課（指定20場面＋補足2課）、発掘編4課。既存ノビーン語編を維持。次回はノビーン語調査用カイロ口語の証拠性復習（#sounds/35 と #grammar/185 を起点に、直接見た／聞いた、話者から聞いた、推量したを分け、実際のノビーン語形式を推測で補わない）。

### 2026-12-16 14:00 JST — ノビーン語調査用カイロ口語：直接見聞・伝聞・推量の総復習

- 発音ラボ #sounds/36「調査ノート総復習：私の見聞・協力者の話・推量」を追加。録音・資料画像・調査票の3対象×3情報源＝9例文（#sounds/35 の推量3例を再用、直接見聞と協力者報告6例を新作）、ランダム順の聞き取り・記録選択18問。最初は対象のみ表示し、音声の情報源を判断してから具体的場面を表示する。初回正答率・再挑戦、和訳からの能動発話・見本、通常／低速0.68倍、逐語4段表示と前後矢印、録音練習、発音ラボ #sounds/33–35 と文法 #grammar/183–185 の往復の復習導線を追加。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire（samaʕ、聞く）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=87)、[šāf、見る](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[ʔāl、言う](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=150)、[šakl、様子・所有接尾辞と推量](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=96)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 過去形1](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/054.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 過去形2](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/055.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ ʔūl と内容節を用いた会話](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/en_18.html)、[Chelliah & de Reuse, Linguistic Fieldwork: A Practical Guide, Data Organization](https://www.linguisticsnetwork.org/wp-content/uploads/Linguistic-Fieldwork-A-Practical-Guide.pdf#page=71) を照合。三者の情報源は語彙・構文による明示の練習であり、義務的な証拠性範疇がカイロ口語にあると主張しない。ʔāl / ʔālit の男性・女性の完了形、simiʕt / šuft の語末子音、šaklu / šaklaha の性による違いを意識。
- 記憶術「目・耳／吹き出し／虫眼鏡と？」の三欄。直接見聞の対象を限定し、画像の確認と原本実見、報告内容と自分の確認、観察と欠落の推定を区別。番号・対象箇所・出所・確認日時・照合予定を記録。例文、協力者 A/B、R-12/P-04/F-02 は全て架空。ノビーン語の語形・声調・実在の話者の判断は作らない。調査用カイロ口語と対象言語を明示的に分ける。
- 6読み・12固有クリップ追加、全3,655読み・7,298固有カイロ口語合成クリップと話者録音10点。7,358 MP3・10 WAV の全復号成功。8,498逐語項の整合、全37発音ラボ・198文法項目、9場面18判断・初回正答率・再挑戦・能動発話・4段表示・音声・矢印・学習記録キーを検証。旧37課・368カード・31会話・36発音ラボ、文法・語彙・既存音声キーの同一性を確認。標準アラビア語への自動切替なし。母語話者による作例の自然さ・実聴校訂、本人端末の再生は未確認。
- 累積37課・368カード、訪問編22課（指定20場面＋補足2課）、発掘編4課を維持。次回は訪問編補足第23課：聖歌の節・応唱・反復区間を尋ねる。コプト語の聖歌自体の言語形式と、その調査用カイロ口語、個別の録音許可を分ける。

### 2026-12-16 15:00 JST — 訪問編第23課（補足）：聖歌の節・応唱・反復区間を尋ねる

- 第23課「補足：聖歌の節・応唱・反復区間を尋ねる」を追加（#lesson/37/0、#talk/31、#copticlisten/37）。聖歌の部分、唱え手・会衆の応答、応唱の回数、区間の始点、既存録音の部分再生、新規収録の許可を扱う6往復・12表現、聞き取り3問、能動発話、通常／低速0.68倍、逐語4段表示、前後矢印・復習導線。mit-分詞、b-付き未完了形、it-形、kām marra と双数、minēn、mumkin・lāzim ＋ b-なし未完了形の実践。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire（laḥn）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=160)、[karrar・radd](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=494)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 義務・必要](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[Egyptian Arabic Pronunciation：定冠詞同化](https://resources.lingualism.com/egyptian-arabic/egyptian-arabic-pronunciation/) を照合。[コプト正教会公式：مرد الشعب の用例](https://copticorthodox.church/2018/09/14/قداسة-البابا-تواضروس-الثاني-يدشن-كنيس-48/)、[米国南部教区：奉仕者・会衆の応唱の指示](https://cdn.suscopts.org/files/deacons/deaconship/deacons_instructions.pdf#page=2)、[同教区：聖歌と応唱資料](https://suscopts.org/deacons/hymns/great_friday_hymns.pdf#page=4) から教会語彙・役割の背景を確認。施設・礼拝・伝承ごとの個別差に注意。本文・歌詞・旋律・参加者の実際の発言・規定回数は作らない。
- 記憶術「パート（誰が）／時間（どこから・何回）／許可（何に使う）」の三欄。架空の会話の応唱回数を一般的ルールにしない。既存録音の再生と新規録音は別。新規収録、保存、共有、公開は施設と当事者の条件を個別に確認する。教材音声は調査用カイロ口語、コプト語典礼・ノビーン語とは別。
- 24読み・48固有クリップ追加（46点を新規生成、キャッシュ音声2点再用）、全3,679読み・7,346固有カイロ口語合成クリップ、話者録音10点。8,610逐語項、全32会話の経路、4段表示・音声・採点・復習・矢印・既存学習記録キーを検証。旧37課・31会話、既存の文法・語彙・音声キーの完全一致を確認。標準アラビア語への自動切替なし。母語話者の自然さ・実聴校訂、専門語の地域・伝承差と本人端末での再生、実際の施設の録音・資料利用規則は未確認。
- 累積38課・380カード、訪問編23課（指定20場面＋補足3課）、発掘編4課。既存ノビーン語編を維持。次回は発掘編第5課：出土文字資料の表面状態・インクと刻線の区別、斜光画像の照会、保存修復上の取り扱い許可を練習する。

### 2026-12-16 15:31 JST — 臨時更新：エジプト各地の旅・都市別旅行編を新設（第1〜3課）

- 旅行編を独立系列 `travel` として新設し、ホーム → #travel、現地フレーズの旅行編フィルター、旅行編の復習、各課の会話・聞き取り・復習導線を追加。第1課「カイロ → アレクサンドリア：駅で切符を買う」（#lesson/38/0、#talk/32、#travellisten/38）、第2課「ルクソール：西岸の遺跡への車と待機を相談」（#lesson/39/0、#talk/33、#travellisten/39）、第3課「アスワン：ヌビア博物館への道と見学条件」（#lesson/40/0、#talk/34、#travellisten/40）。各5往復・10表現・聞き取り3問、能動発話・逐語4段表示・通常／低速・記憶術・復習。地名は実在するが、窓口担当者・運転手・案内役および応答は架空、実時間・運賃・運行・開館・許可の保証ではない。
- [Zaza-Gain & Cabon：予約・往復](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=496)、[駅・距離の表現](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=375)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 価格・場所・時間・手段・依頼・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻を尋ねる](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_12.html)、[オレゴン大学：イスカンダリーヤ](https://opentext.uoregon.edu/introarabic/open/download?type=print_pdf#page=111)、[エジプト国鉄公式：予約検索項目](https://enr.gov.eg/o-city/obs/enr/railway/ar/booktickets)、[エジプト観光考古省公式：王家の谷の所在地](https://egymonuments.gov.eg/en/archaeological-sites/valley-of-the-kings)、[ヌビア博物館公式](https://egymonuments.gov.eg/en/museums/nubia-museum) を照合。現地の諸方言・ノビーン語はカイロ口語の質問・回答と区別。学習音声は標準アラビア語への自動切替なし。
- 新出30カード・15往復・聞き取り9問、66読み・132固有カイロ口語クリップ追加。累積41課・410フレーズ・35会話・3,745読み・7,478固有クリップ・母語話者録音10点、8,878逐語項。旅行編3課、訪問編23課、発掘編4課。旧38課・32会話、文法・音声ラボ・語彙・既存音声キーを完全一致で確認。追加の音声・聞き取り・会話・4段表示・前後矢印・旅行編の導線・学習記録を検証。音声は合成で母語話者の実聴校訂および本人端末での動作は未確認。
- 新系列は20課以上を目標。次は予定通り発掘第5課（表面状態／インクと刻線／斜光画像／保存修復担当者への相談）、続いて旅行編第4課（サッカラ・メンフィス：貸切車・複数遺跡の順路・帰りの約束）。今後アレクサンドリア市内、ラシード、デルタ諸都市、運河沿岸、ファイユーム、ミニヤ・ベニハサン・アマルナ、アシュート、ソハーグ・アビドス、ケナ・デンデラ、エドフ・コムオンボ、アブシンベル、オアシス、紅海・シナイなどを場面別に追加する。

### 2026-12-16 16:00 JST — 発掘編第5課：出土文字資料の表面状態とインク・刻線の区別

- #lesson/41/0、#talk/35、#diglisten/41 を追加。インク・刻線・ひびの識別、表面、横から光を当てた写真の照会、原物接触の前の保存修復担当者への相談、写真比較、判定保留の記録を練習する6往復・12表現、聞き取り3問、能動発話、逐語4段表示、通常・低速音声、記憶術、復習導線。walla の選択疑問、miš ＋形容詞・分詞、mumkin・lāzim ＋ b-なし未完了形、law の間接疑問、ha-・inn による予定と内容を練習。全て架空のカイロ口語会話で、古代エジプト語・コプト語・ノビーン語そのものの例ではない。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire（ḥebr インク）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=42)、[ḥafar / maḥfūr](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=314)、[saṭḥ 表面](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=83)、[ganb 側](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=310)、[lamas 触れる](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=162)、[tarmīm・保存修復](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=74)、[mitʔakkid 確信している](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[カイロ・アラビア語アカデミー：شرخ の亀裂の語義（標準語辞典での語義照合）](https://www.arabicacademy.gov.eg/ar/search_engine/roots/%D8%B4%D8%B1%D8%AE)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプト口語の可能・許可 mumkin](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[Winans, Disjunction and Alternatives in Egyptian Arabic](https://lauren.northrup.me/papers/EAV-winans.pdf#page=4) で語彙と選択疑問等を照合。[Smithsonian Museum Conservation Institute：斜光撮影による状態の記録](https://mci.si.edu/preservation-and-digitization-oc-marsh-dinosaur-illustrations-object-lesson)、[シカゴ大学 Epigraphic Survey：碑文資料の状態・損傷の写真記録](https://oi.uchicago.edu/sites/default/files/uploads/shared/docs/ar/11-20/15-16/ar2016_Epigraphic_Survey.pdf#page=16) を場面設計に参照。斜光は表面状態の観察を助けるが、字画の形成方法やひびの判定を単独で保証しない。撮影、原物への接触・移動・処置は個別に許可を確認し、実際の資料の所見や規則を作例から断定しない。
- 新規22読み・44固有クリップ、全3,767読み・7,522固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、話者録音10点。9,016逐語項と旧41課・35会話・既存音声キーの完全一致、聞き取り採点・復習・4段表示・矢印・学習記録キーを検証。母語話者の実聴・合成の強勢子音の精度、専門語の口語での使用選好（特に šarḫ）、個々の現地作業の許可・本人端末での再生は未確認。標準アラビア語への自動切替なし。
- 累積42課・422フレーズ・36会話、訪問編23課、発掘編5課、旅行編3課。ノビーン語調査編を維持。次回は旅行編第4課「サッカラ・メンフィス：貸切車・複数遺跡の順路・帰りの約束」。

### 2026-12-16 17:00 JST — 旅行編第4課：サッカラ・メンフィスの貸切車、遺跡の巡回と帰りの約束

- #lesson/42/0、#talk/36、#travellisten/42 を追加。運転手付きの終日車の希望、サッカラ → ミート・ラヒーナ（メンフィス遺跡）の仮順路、階段ピラミッド内部とイムホテプ博物館の訪問希望、セラペウムの順番と入場時刻、複数の移動の料金と待機、カイロへの帰りの待ち合わせ場所・時刻の相談を練習する6往復・12表現、聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速音声と復習。ʕāyiz ＋名詞／未完了形、l-awwil / wi-baʕdēn、ʕala ḥasab、walla、ʔabl ma、ha-、fēn w-imta を場面内で練習する。会話は架空で、実在の運転手の発言・具体的な運賃・行程の実現可能性・営業時間・見学許可を保証しない。料金／待機、入場許可、待ち合わせ場所・時刻を別に確認する。
- [エジプト観光考古省：サッカラのアラビア語公式案内](https://egymonuments.gov.eg/ar/archaeological-sites/saqqara/)、[セラペウム](https://egymonuments.gov.eg/ar/monuments/serapeum)、[イムホテプ博物館](https://egymonuments.gov.eg/ar/museums/imhotep-museum/)、[ミート・ラヒーナの地名と遺跡](https://egymonuments.gov.eg/ar/news/royal-statue-was-found-at-mit-rahina/) を名称・地理情報の背景に参照。別個の公式ページの施設条件や料金を横断的に確定したものではない。[Zaza-Gain & Cabon：ʕarabiyya（車）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=115)、[sawwāʔ（運転手）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=293)、[haram midarrag（階段ピラミッド）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=182)、[yinfaʕ（可能・差し支えない）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177)、[ittafaʔ（合意）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=241)、[itʔābil・mawāʕīd（会う・時刻）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=493)、[Lingualism：mišwār / mašāwīr](https://media.lingualism.com/wp-content/uploads/SAMPLE-Shwayy-An-Haali-Lingualism.pdf#page=19)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html) を照合。固有名の音声はカイロ口語の学習用近似で、地域の独自語形を主張しない。ノビーン語・コプト語・古代エジプト語とは区別する。
- 新規28読み・56固有クリップ、全3,795読み・7,578固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、話者録音10点。旧42課・36会話・既存音声キーの完全一致、9,144逐語項、旅行編4課の導線・聞き取り採点・4段表示・復習・矢印・学習記録キーを検証。標準アラビア語への自動切替なし。固有名の現地発音・母語話者実聴校訂・本人端末での再生、現地の料金・施設ごとのアクセス条件等は未確認。
- 累積43課・434フレーズ・37会話、旅行編4課／20課以上、訪問編23課、発掘編5課。次は訪問編第24課（補足）：コプト暦の祭日・断食期間・対応する西暦日付を尋ねる。続いて旅行編第5課（ミニヤ：アマルナ・ベニハサンへの移動手段と出発・帰着の確認）。

### 2026-12-16 17:15 JST — 訪問編第24課（補足）：コプト暦・祭日・斎と日付の確認

- #lesson/43/0、#talk/37、#copticlisten/43 を追加。祭日カレンダー、コプト暦と対応する西暦、祭日の固定・変動、斎の時期、訪問者の決まり、年と出典を記録する6往復・12表現、聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速のカイロ口語音声、復習導線。mumkin＋b-なし未完了形、walla の二択、所有接尾辞 -u、ha- の未来、fīh、ʔabl ma、双数 -ēn を練習。全て架空の会話でコプト語・ノビーン語そのものの例ではない。原日付・暦法・年次・出典・換算値を別欄に記録する。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：ṣōm（斎・断食）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=105)、[ʕīd とキリスト教の祭日語彙](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=364)、[カイロ・アラビア語アカデミー：تقويم の語義（標準語辞典による語義照合）](https://www.arabicacademy.gov.eg/ar/%D9%85%D8%B9%D8%AC%D9%85/dic-19/%D8%A7%D9%84%D8%AA%D9%82%D9%88%D9%8A%D9%85)、[Dialectologia：ثابت の s/t 変異](https://revistes.ub.edu/index.php/dialectologia/article/download/52003/44546#page=14)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を参照。[コプト正教会公式の祭日・斎と典礼暦](https://copticorthodox.church/الكنيسة-القبطية/coptic-rites/) は用語・場面の根拠、[UCL Digital Egypt の暦解説](https://www.ucl.ac.uk/museums-static/digitalegypt/chronology/calendar.html) は歴史的背景（換算表はユリウス暦）に使用。祭日・斎の種類ごとの実際の日付、訪問規則や許可を断定せず、対象年・施設ごとに確認する。
- 新規29読み・58固有クリップ、全3,824読み・7,636固有カイロ口語合成クリップ（男女2声、通常／低速0.68倍）、話者録音10点。9,288逐語項、旧43課・37会話・既存音声キーの完全一致、聞き取り採点・復習・4段表示・矢印・学習記録キーを検証。標準アラビア語への自動切替なし。専門語の発音選好・合成音声の母語話者実聴校訂・本人端末での再生、個別施設・対象年の暦や訪問条件は未確認。
- 累積44課・446フレーズ・38会話、訪問編24課（指定20場面＋補足4課）、発掘編5課、旅行編4課。次は旅行編第5課「ミニヤ：アマルナ・ベニハサンへの移動手段と出発・帰着の確認」。その後、発掘・訪問・ノビーン語調査を維持しながら旅行編を拡充する。

### 2026-12-16 18:05 JST — 旅行編第5課：ミニヤ・アマルナ・ベニハサンを別日に訪ねる

- #lesson/44/0、#talk/38、#travellisten/44 を追加。ミニヤのホテルを拠点とした別日での遺跡訪問、迎車場所・出発時刻、所要時間、墓の碑文を読む時間、入退場の時刻、遅延時の連絡、毎日の帰着を相談する6往復・12表現、聞き取り3問、能動発話、記憶術、逐語4段表示、通常・低速カイロ口語音声、復習導線。kull…liwaḥdu、mumkin＋主語＋未完了形、ʔadd ʔēh、ʕašān の目的、law＋完了形の条件、ʔabl ma、所有接尾辞を練習。架空の会話で、具体的な配車、日程、運賃、アクセス、現地規則・安全性、研究許可を保証しない。地名は現代アラビア語のカイロ口語練習用近似で、上エジプト諸方言、ノビーン語・コプト語・古代エジプト語と区別する。
- [エジプト観光考古省：テル・アマルナ（アラビア語公式案内）](https://egymonuments.gov.eg/ar/collections/amarna)、[ベニハサン](https://egymonuments.gov.eg/ar/archaeological-sites/beni-hasan) は公式地名・遺跡の背景資料。実際の交通・営業時間・訪問条件や所要時間は確定していない。[Zaza-Gain & Cabon：rattib（手配・整える）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=445)、[ʔara / yiʔra（読む）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=319)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時間についてたずねる](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_12.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html)、[Bentley (2015), Conditional Sentences in Egyptian Colloquial and Modern Standard Arabic, p.18, ex.22](https://scholarsarchive.byu.edu/etd/4440/) で語彙と文法の根拠を照合。二日分の「迎車・往路・読解・退出・帰着・遅延連絡」欄を分けて想起する。
- 新規32読み・64固有クリップ、全3,856読み・7,700固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、話者録音10点。旧44課・38会話・既存音声キーの完全一致、9,454逐語項、旅行編5課の導線・聞き取り採点・4段表示・復習・矢印・学習記録キーを検証。標準アラビア語への自動切替なし。固有名の地元発音・母語話者の実聴・本人端末での再生、交通や各施設の実際の訪問条件は未確認。
- 累積45課・458フレーズ・39会話、旅行編5課／20課以上、訪問編24課、発掘編5課。次はノビーン語調査用のカイロ口語で、自然発話の再聴取・言い換え・直訳と自由訳を分けるための復習を拡充する。ノビーン語の実例を作らず、協力者の確認を経て記録する。その後、旅行編第6課「アレクサンドリア市内の移動と目的地確認」、訪問・発掘の補足へ進む。

### 2026-12-16 19:07 JST — ノビーン語調査用カイロ口語：自然発話・言い換え・逐語訳・自由訳を分ける

- 発音ラボ #sounds/37 を末尾に追加（既存37ラボ・45課・39会話のIDは不変）。元録音の一部分を再聴取する、ノビーン語で別の言い方を頼む、意味の差、アラビア語での説明、語ごとの訳、自然なエジプト口語訳、訳を別欄に記録、未確認を明示する、の8表現を追加。8つの聞き取り選択（順序・選択肢をシャッフル、初回正解・再挑戦）、日本語からの能動発話、見本・低速／通常音声、逐語4段表示、総復習への導線。mumkin＋未完了形、walla、kilma kilma、kull、liwaḥdaha、law、lissa miš を練習。ノビーン語の実際の発話・語形を作らず、教材は調査者役のカイロ口語による架空の依頼・提案。協力者は言語の選択・拒否・保留ができる。再生、新規録音、保存、公開などの同意は別々に確認する。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：targim / targama（訳す・訳）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=31)、[šaraḥ / yišraḥ（説明する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=93)、[maʕna（意味）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=512)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) で口語語彙・構文を照合。[ELAN 7.0 マニュアル p.321, Fig.3.3](https://www.mpi.nl/tools/elan/docs/ELAN_manual.pdf#page=342) の異なる注釈階層、[Leipzig Glossing Rules](https://www.eva.mpg.de/lingua/resources/glossing-rules.php)、[ケルン大学CELDの言語記録](https://celd.phil-fak.uni-koeln.de/language-documentation) を参照し、原録音・時間位置、言い換え、説明、逐語訳、自由訳、研究者による形態素分析、不明箇所を分ける。逐語訳と形態素グロスは同一としない。源資料の同意・出所も別管理。
- 新規19読み・38固有クリップ、全3,875読み・7,738固有カイロ口語合成クリップ（男女2声、通常・低速0.68倍）、話者録音10点。9,505逐語項、既存全45課・39会話・37発音ラボと音声キーの完全一致、8問の採点・再挑戦・4段表示・矢印・速度・学習記録キーを検証。標準アラビア語への自動切替なし。専門用語の発音・母語話者による実聴確認、本人端末での再生、実際の話者の訳・言い換えは未確認。
- 累積45課・458フレーズ・39会話・発音ラボ38、訪問編24課、発掘編5課、旅行編5課。次回は旅行編第6課「アレクサンドリア市内の移動と目的地確認」。以後訪問・発掘・ノビーン語調査を維持する。

### 2026-12-16 20:06 JST — 旅行編第6課：アレクサンドリア市内交通と博物館・図書館への道

- 旅行編第6課（#lesson/45/0、#talk/39、#travellisten/45）を末尾に追加。グレコ・ローマン博物館への行き方、交通手段の選択、利用可能な路線の確認、降車停留所、徒歩区間、目的の入口、次の目的地（アレクサンドリア図書館）を相談する架空の会話。12表現・6往復・聞き取り3問・能動発話・記憶術（地図に目的地→手段→路線・停留所→徒歩→入口→次の目的地）・復習を追加。ʕāyiz、bi-、walla、fīh、anhi、ʔabl ma、min…li、yinfaʕ、ʕašān を練習。実際の路線・停車・運賃・アクセス・開館・安全性を述べる旅行案内ではない。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf) の Taxi（tāks の異形を含む）・Tramway（tormāy 系）・Station・Descendre（n-z-l）・Carte（خريطة）を参照。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 場所尋ね](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_16.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) で口語の構文を照合。[観光考古省：المتحف اليوناني الروماني](https://egymonuments.gov.eg/ar/museums/graeco-roman-museum)、[図書館公式：مكتبة الإسكندرية](https://www.bibalex.org/ar/)、[国家トンネル庁： ترام・خط・محطة](https://www.nat.gov.eg/NewsDetailsAr.aspx?id=1291) を公式表記・用語の根拠に使用し、改修資料を現在の運行保証としない。現地特有の発音や方言、ノビーン語・コプト語とカイロ口語学習用近似は区別した。
- 31読み・62固有音声を追加。全3,906読み・7,800固有カイロ口語合成音声（男女2声・通常／低速0.68倍）・話者録音10点。9,639逐語項、既存45課・39会話・38発音ラボと音声キーの完全一致、6往復、聞き取り採点・復習・前後矢印・逐語4段表示・学習記録キー・音声の速度・標準アラビア語への自動切替なしを検証。自然な発音・話者による実聴校訂、端末での再生、実際の運行・徒歩経路・入場条件は未確認。
- 累積46課・470フレーズ・40会話・発音ラボ38、訪問編24課、発掘編5課、旅行編6課。次回は訪問編補足第25課候補：アブー・ミーナの考古学的遺跡と修道院を区別して訪問先・問い合わせ先・見学許可を確認する。既存課との重複確認を行い、次いで旅行編第7課・ファイユームへ。

### 2026-12-16 21:05 JST — 訪問編補足第25課：アブー・ミーナ遺跡と聖ミーナ修道院

- 訪問編補足第25課（#lesson/46/0、#talk/40、#copticlisten/46）を末尾に追加。アブー・ミーナの古代巡礼遺跡と現代の聖ミーナ修道院を区別し、それぞれの問い合わせ先、見学可否、立入禁止区域、碑文撮影の許可、修道士との面会に向けた確認を行う。12表現・架空の会話6往復・聞き取り3問・能動発話・記憶術（地図の二欄：名前→問い合わせ先→立入・撮影→面会）・復習。di、walla、ġēr、双数 -ēn、ʕāyiz、mumkin、law（間接疑問と条件）、miš … bass を練習。名称・専門語をカイロ口語学習用近似で読む。mār はアラビア語キリスト教の敬称で、コプト語典礼文やノビーン語の発話ではない。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：dēr](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=66)、[同 izn（許可）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=457)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可を求める会話](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_30.html) を参照。[観光考古省：منطقة أبو مينا الأثرية](https://egymonuments.gov.eg/ar/archaeological-sites/abu-mina-1/) と [世界遺産の解説](https://egymonuments.gov.eg/ar/world-heritage/abu-mena)、[コプト正教会公式：聖ミーナ修道院の沿革（礎石1959年）](https://copticorthodox.church/monasteries/%D8%AF%D9%8A%D8%B1-%D8%A7%D9%84%D8%B4%D9%87%D9%8A%D8%AF-%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85-%D9%85%D8%A7%D8%B1%D9%85%D9%8A%D9%86%D8%A7-%D8%A7%D9%84%D8%B9%D8%AC%D8%A7%D9%8A%D8%A8%D9%89-%D9%85/) を照合して名称・歴史的区別を確認。施設の境界、入口、実際の開放時間・撮影・研究・公開許可や面会条件、料金、アクセスは未確認。現行規則は各窓口・現地で確認する。汎用許可課の単なる繰り返しではなく、訪問先と問い合わせ先を取り違えない練習。
- 27読み・54固有カイロ口語合成クリップ追加。全3,933読み・7,854固有クリップ（男女2声・通常／低速0.68倍）、話者録音10点。9,803逐語項、既存46課・40会話・38発音ラボと音声キーの完全一致、6往復、聞き取り・採点・前後矢印・復習・4段表示・学習記録キー・音声速度を検証。標準アラビア語への自動切替なし。宗教・考古専門用語の発音および母語話者の実聴校訂、本人端末の再生は未確認。
- 累積47課・482フレーズ・41会話・発音ラボ38、訪問編25課（指定20場面＋補足5課）、発掘編5課、旅行編6課。次回は旅行編第7課「ファイユーム：コム・アウシーム等の遺跡への車・見学先・帰着の確認」（既存課と重複しない場面、公式地名照合、実際の移動条件は断定しない）。

### 2026-12-16 22:06 JST — 旅行編第7課：ファイユーム・カラニス遺跡とコム・アウシーム博物館

- 旅行編第7課（#lesson/47/0、#talk/41、#travellisten/47）を末尾に追加。遺跡・博物館の所在地を別々に確認し、車で到達できる入口・降車場所、カラニス出土パピルス文書の展示有無、担当者への問い合わせ、資料番号の筆記と撮影の確認、閉館時の帰着と集合の相談を行う。架空の会話6往復・12表現・聞き取り3問・能動発話・逐語4段表示・復習。ʔaṣdak、walla、fēn、双数 -ēn、liḥadd、mumkin、fīh、非人間複数と女性単数の一致、law、ʔabl ma。出土地と現所蔵先を別欄で記録する記憶術。既存の貸切車や許可の課と異なり、出土資料の展示確認を中心に据えた。
- [Zaza-Gain & Cabon のカイロ口語辞書：ḫarīṭa（地図）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=287)、[maʔfūl（閉まっている）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=363)、[帰る](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=499)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 場所](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_16.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時間](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_12.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を照合。[観光考古省：コム・アウシーム博物館の名称](https://egymonuments.gov.eg/ar/news/efficiency-of-tourism-services-provided-to-visitors-in-number-of-archaeological-sites-in-the-governorates-of-fayoum-and-aswan-has-been-completed/)、[ミシガン大学：カラニス発掘](https://sites.lsa.umich.edu/karanis-collaboratory/um-excavations/)、[アレクサンドリア図書館考古博物館のカラニス出土資料の目録例](https://antiquities.bibalex.org/Collection/Detail.aspx?a=519&lang=ar) で歴史的事実・名称・専門語を確認。別館の目録を当該博物館の展示証拠としない。地域語や古代語・コプト語・ノビーン語の語形を作らず、現代カイロ口語の学習用の地名読みを使用。
- 38読み・76固有音声を追加。全3,971読み・7,930固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、話者録音10点。9,957逐語項、既存47課・41会話・38発音ラボと音声キーの完全一致、聞き取り3問・復習・前後矢印・4段表示・既存学習記録キー・音声の速度を検証。標準アラビア語への自動切替なし。固有名・専門語の発音の母語話者による実聴校訂、本人端末での再生、現地の展示・開館・道路・運賃・許可は未確認。
- 累積48課・494フレーズ・42会話・発音ラボ38、訪問編25課、発掘編5課、旅行編7課。次回はノビーン語調査編の発話練習：話し相手による言語の使い分けや言語切替を尋ね、協力者が回答・記録を拒否できることを確認する（実際のノビーン語発話を創作せず、既存の言語歴課と重複しない設計）。続いて旅行編第8課（ソハーグ・アビドス等）へ。

### 2026-12-16 23:10 JST — ノビーン語調査編：言語選択・コードスイッチングの聞き取り練習

- 発音ラボ第39課（#sounds/38）を末尾に追加。友人・職場・新しい会話参加者・話題・発話中の切替、切替と説明された箇所のきっかけとタイムコード、回答の拒否・録音せずに筆記してよいかを尋ねるカイロ口語の教材用作例9項目。音声のみの3択の聞き取り9問（順序と選択肢をランダム化）、正解後の能動発話と逐語4段表示、通常／低速音声、初回正答数、再挑戦と復習リンク。「誰と／どこで／何の話／いつ切替／本人の説明／記録の可否」の六欄ノートを記憶術として導入。実際のノビーン語の語形や協力者発言を作らない。回答・筆記・録音・再生・公開の同意を区別し、自己報告・観察・分析を別々に記録する。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：ṣoḥāb](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=100)、[ḥasab](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=46)、[sāʕāt](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=80)、[ġayyar](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[itkallim](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=156)、[radd](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=71)、[Lisaan Masry：話す・〜と話す](https://sea.lisaanmasry.org/online/thesaurus.php?cat=1402&cn=2&language=EN&ui=)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)を照合。[Tomoum 2014, AUC 修士論文](https://fount.aucegypt.edu/etds/1141/) と [Taha 2019, Dotawo 6, 113–148](https://www.jstor.org/stable/jj.2353908.8) の社会言語学的調査を場面設計に参照。調査の対象・場所・時点を一般化せず、言語選択の自己報告と直接観察、切替と語彙借用を混同しない。
- 新規17読み・32固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、全3,988読み・7,962固有クリップ、実録音10点。10,007逐語項、既存48課・42会話・38発音ラボ・既存音声キーの完全一致、4段表示・聞き取り採点・復習・前後矢印・既存学習記録キー・音声速度を検証。標準アラビア語への自動切替なし。母語話者の自然さ・音声の実聴校訂、本人端末の再生は未確認。
- 累積48課・494フレーズ・42会話・発音ラボ39、訪問編25課、発掘編5課、旅行編7課。次回は旅行編第8課「ソハーグ・アビドス：行き先の確認と遺跡・文字資料の見学条件の問い合わせ」。実際の運行・アクセス・許可は断定しない。

### 2026-12-16 — フィールドゲーム・3Dアドベンチャー

- 既存48課・494表現から出題する8問ゲーム（通常／低速カイロ口語の聞き取り、発話・能動想起、正誤・連続正解・得点、誤答とヒント利用の復習）を「ゲーム」メニュー #quest に追加。カイロ街角64、教会・修道院274、発掘54、ノビーン語調査用カイロ口語24、旅行78表現。元のカードのID、逐語4段表示、矢印、記憶のヒント、通常／低速音声を再利用。語学データや音声は変更せず。
- #quest/adventure に架空の3D練習街区を追加。透視投影による立体ポリゴン、5つの調査・訪問・旅行拠点、地図、歩行と旋回、PCとタッチ操作、案内役への接近・会話、各4問中3問のヒントなし正答でスタンプを獲得。操作なしで直接挑戦も可。史実・地理・施設規則・ノビーン語発話の再現ではない。ゲーム記録は別キー masri.quest.v1 にブラウザ内保存し、既存 masri.so.v1 を変更しない。個人データの公開・転送なし。
- check-quest.mjs で全5系列・混合、出題の重複回避、音声キー一致、4段表示、得点・復習・二重加点防止、記録分離、3Dポリゴンと近接判定を検証。validate、check-dialogues、check-course、check-arrows、check-voice も通過。プレビューでホーム・ゲーム一覧・3D描画・発掘会話の選択と正答後の4段表示を確認。本人端末の音響・タッチ操作・長時間プレイは未確認。
- 累積48課・494表現・42会話・発音ラボ39、訪問編25課、発掘編5課、旅行編7課、ゲーム5拠点。音声3,988読み・7,962合成クリップ・実録音10点を維持。次回の教材拡充は前回記録どおり旅行編第8課（ソハーグ・アビドス）。ゲームは今後、連続会話・地域ごとの3Dステージ・語順ミッションに拡張する。

### 2026-12-17 00:10 JST — 旅行編第8課：ソハーグ・アビドスの神殿で王名・刻文を見学する

- 旅行編第8課（#lesson/48/0、#talk/42、#travellisten/48）を末尾に実装。セティ1世神殿とソハーグ県を確認し、入口・切符窓口、王名の刻文・見たい箇所、許可された観察位置、別の角度からの観察、再訪条件を相談する12表現・架空の6往復・聞き取り3問・能動発話・記憶術（研究ノートの6欄）・復習。ʕāyiz、関係詞 illi と接尾辞、属格連語、mumkin、miš、否定命令 ma…-š、law、ʔabl ma を使う。入場・接触・研究・撮影・公開を別々に確認する練習。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：maʕbad](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=113)、[naʔš / nuʔūš](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177)、[読む・近づく](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=143)、[切符](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=67)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可を求める会話](https://www.coelang.tufs.ac.jp/mt/ar-eg/dmod/lp/30_1_4.html) を参照。tuʔaf は前回校訂済みの Hinds & Badawi (1986), p. 952 の形に統一。[観光考古省公式：アビドスのセティ1世神殿・ソハーグ県](https://egymonuments.gov.eg/ar/news/completion-of-the-restoration-of-a-chapel-dedicated-to-the-god-amun-ra-in-the-temple-of-seti-i-at-abydos/) で固有名・所在を照合。地名の発音は現代カイロ口語の学習用近似であり、上エジプト方言・古代語・コプト語・ノビーン語の実発話ではない。実際の入口、窓口、見学条件・指定位置・時刻・許可・運賃等は未確認。
- 25読み・50固有音声を追加。全4,013読み・8,012固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、実録音10点、10,169逐語項。既存48課・42会話・39発音ラボのIDと音声キー、3Dゲームの5拠点・学習記録キーを維持。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、全8,070 MP3（旧未参照分を含む）とWAV10点の復号、およびJS構文を検証。新漢字「県」のフォントを再生成。母語話者による実聴校訂、固有名・地域発音の自然さ、本人端末の音声再生は未確認。標準アラビア語への自動切替なし。
- 累積49課・506表現・43会話・発音ラボ39、訪問編25課、発掘編5課、旅行編8課、ゲーム5拠点。次回は発掘編第6課候補：刻文・文字資料の向きの確認、既知の文字と不確かな読みを区別して調査ノートに記録する（既存の判読課と重複しないよう確認）。続いて旅行編第9課（ケナ・デンデラ）を予定。

### 2026-12-17 00:37 JST — 単語クリックで即時発音（画面改訂）

- レッスン・会話・文法・発音例の単語は、各語をタップすると従来の発音詳細を開き、その語のカイロ口語合成音声を即時再生する。前後の矢印・キーによる語移動でも対象語を再生。単語帳・現地フレーズ・保存カードの語と詳細画面の例文・復習の表示語は、その語だけを直接再生する。カードの「覚え方を見る」等から詳しい説明と前後ナビゲーションへ引き続き移動できる。連続クリック時は先の音を止め、再生中も4段表示・RTL矢印を維持。既存の通常／低速・男女の選択を利用し、標準アラビア語へ切り替えない。
- validate、check-dialogues、check-course（語別ボタンと前後移動）、check-arrows、check-voice（対象語の音声キー、クリック時の表示保持、再生速度・取消・既存学習記録）、check-quest の回帰検証を通過。プレビューでアビドス課の個別語の詳細と前後移動、単語帳の直接再生・覚え方の導線を確認。全4,013読み・8,012固有カイロ口語合成クリップ、実録音10点を再利用し、新規音声・教材のID・学習記録キーは変更しない。累積49課・506表現・43会話・発音ラボ39、訪問編25課、発掘編5課、旅行編8課、ゲーム5拠点。実際の音の母語話者校訂・本人端末での再生は未確認。
- 次回は前回記録どおり発掘編第6課（文字資料の向きと判読の確度）を優先し、続いて旅行編第9課（ケナ・デンデラ）。

### 2026-12-17 01:05 JST — 発掘編第6課：文字資料の向き・判読の確度・欠損の記録

- #lesson/49/0、#talk/43、#diglisten/49 を追加。資料画像の読み順、許可を得た写真コピーへの記入、記号の字形と読みの確度、書字痕の判読不能と資料自体の欠損、候補読みの別記を区別する6往復・12表現。聞き取り3問、能動発話、記憶術、逐語4段表示、単語クリック再生、通常・低速カイロ口語音声、発掘編メニューと復習導線。ha-、min…li-、mumkin＋b-なし未完了形、fīh/fīha、miš、ma…š、所有接尾辞と女性形を復習。全て架空のカイロ口語作例で、古代エジプト語・コプト語・ノビーン語の発話ではない。特定の資料の読み順や判読、許可を保証しない。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：ʔirāya](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=143)、[ʕamūd](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=300)、[ʕalāma](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=421)、[ʔasar](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=539)、[muḥtamal](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=474)、[nāʔiṣ](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=419)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 方向と移動](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_16.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を語彙・構文の照合に参照。[EpiDoc：判読不能の痕跡](https://epidoc.stoa.org/gl/latest/trans-possiblyillegible.html)、[欠損と補い](https://epidoc.stoa.org/gl/latest/trans-lostcharknown.html)、[判読候補の併記](https://epidoc.stoa.org/gl/latest/trans-ambiguousalt.html) は記録上の区別の参考。実際の記録記号は調査団と使用する版の凡例に従う。資料番号や現場規定は設定しない。
- 28読み・56固有音声キーを追加（既存の未登録2クリップを再利用して54クリップ生成）、全4,041読み・8,068固有カイロ口語合成クリップ（男女2声、通常／低速0.68倍）、話者実録音10点。10,295逐語項検証、旧49課・43会話・既存音声キーの完全一致、4段表示・矢印・前後移動・単語クリック・聞き取り採点・ゲーム・既存学習記録を回帰検証。標準アラビア語への自動切替なし。合成音声の母語話者による実聴校訂、本人端末での再生、個別発掘隊の書式は未確認。
- 累積50課・518表現・44会話・発音ラボ39項目、訪問編25課、発掘編6課、旅行編8課。次は旅行編第9課「ケナ・デンデラ：乗車地と帰路、神殿の観察・撮影可否の確認」。既存各編と音声クリックを維持する。

### 2026-12-17 02:04 JST — 旅行編第9課：ケナ・デンデラ（乗車地・帰路・神殿の天文図）

- #lesson/50/0、#talk/44、#travellisten/50 を追加。ケナからの交通手段、乗る前の行先確認、同じ／別の帰りの乗車地、最終の車、天井の天文図、フラッシュあり・なしの撮影、小型の懐中電灯を使う許可を相談する6往復・12表現。聞き取り3問・能動発話・記憶術・復習導線・逐語4段表示・単語クリック再生、通常／低速カイロ口語音声。fīh、min…li-、liḥadd、nafs…walla、illi と接尾代名詞、非人間複数と女性単数形、masmūḥ／mumkin／lāzim＋b-なし形、ʔabl ma、min ġēr を復習する。乗り場・最終便の回答は全て架空の練習用で、実在の経路・時刻・運賃や見学条件・安全性は保証しない。フラッシュや照明、撮影、公開の許可はそれぞれ確認する。古代エジプト語・コプト語・ノビーン語・上エジプト諸方言そのものの発話ではない。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：交通手段](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=305)、[乗る](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=73)、[天井](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=84)、[図](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=72)、[Lisaan Masry：kaššāf](https://www.lisaanmasry.org/online/word.php?cn=2&id=19474&ui=)、[Yaani Eh：都市交通の語彙（補助）](https://yaanieh.com/topic/city/)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時間的な前後関係](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/085.html) と照合。既存の単語帳と muwaṣalāt・ʔaʔrab・saʔf・flāš の転写を統一。[エジプト観光考古省：デンデラ神殿（ケナ県）の天文図](https://egymonuments.gov.eg/ar/monuments/temple-of-dendera/) は名称・所在・天井の装飾の背景資料。地名の読み（ʔina、dandara）は学習用近似、ケナについては[補助参照](https://en.wiktionary.org/wiki/%D9%82%D9%86%D8%A7)も確認したが、母語話者・現地での実聴校訂は必要。施設の最新の撮影・照明や特別見学規定、交通の便は未確認。
- 新規25読み・50固有音声キー、全4,066読み・8,118固有カイロ口語合成クリップ（男女2声・通常／低速0.68倍）、実録音10点。10,451逐語項、旧50課・44会話・既存音声キーの完全一致、聞き取り採点・単語クリック・前後移動・矢印・4段表示・ゲーム・学習記録の回帰検証。日本語フォント収録字も検査（再生成不要）。標準アラビア語への自動切替なし。合成音声の母語話者校訂と本人端末での実際の再生は未確認。
- 累積51課・530表現・45会話・発音ラボ39項目、訪問編25課、発掘編6課、旅行編9課。次は訪問編第26課（補足）「聖書朗読箇所・書名・章節番号とコプト語版・アラビア語版の区別」。続いて旅行編第10課（エドフ・コムオンボ）。

### 2026-12-17 03:05 JST — 訪問編第26課：聖書朗読箇所・書名・章節番号と使用版

- #lesson/51/0、#talk/45、#copticlisten/51 を追加。朗読箇所の書名、章と節の番号、朗読集、コプト語本文とアラビア語訳の区別、典礼後の比較、ページ番号・刊行版の情報を尋ねる12表現・架空の6往復。聞き取り3問、能動発話、記憶術（書名→章→節→言語→版とページの5欄）、復習導線・4段逐語表示・単語クリック音声。anhi、walla、wi-baʕdēn、属格連語、miš、双数 -ēn、mumkin＋b-なし未完了形、ḫallīna、命令形を復習。朗読集の教会用語 القطمارس は注記のみ（専門語の現地発音は未校訂）。聖書の章節と朗読集のページを混同せず、実物の版で照合する。典礼本文の引用や実際の当日の朗読箇所・施設規定は作っていない。全発話はカイロ口語練習用であり、コプト語やノビーン語ではない。
- [聖タクラ教会：朗読集の名称と用途](https://st-takla.org/books/anba-makar/katameroc/book.html)、[日々の朗読箇所・章節参照](https://st-takla.org/zJ/index.php)、[聖書の書・章の見出し](https://st-takla.org/pub_oldtest/04_numer.html)、[章・節の検索方法](https://pop.st-takla.org/Bibles/BibleSearch/help.php) と教会用語・背景を照合。[Zaza-Gain & Cabon：ʔirāya](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=143)、[ʕinwān](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=124)、[targama](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=31)、[ʔārin](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=144)、[ṣafḥa](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=102)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を参照。教会資料は専門語の用法を確認するもので、専門語の母語話者発音や作例の自然さは実聴校訂を要する。
- 新規23読み・46固有合成音声、全4,089読み・8,164固有カイロ口語合成クリップ（男女2声、通常／低速0.68倍）、実録音10点。逐語10,581項の検証。既存教材のID・音声キー・学習記録の回帰検証、聞き取り採点、前後移動と単語クリック、矢印、ゲーム、JS構文、音声復号、フォント収録確認を実施。標準アラビア語への自動切替なし。合成音声の母語話者による実聴校訂、特に教会用語の発音、および本人端末での再生は未確認。
- 累積52課・542表現・46会話・発音ラボ39項目、訪問編26課、発掘編6課、旅行編9課。次は旅行編第10課（エドフ・コムオンボ：神殿間の移動、見学時刻の確認と帰路の相談）。

### 2026-12-17 04:04 JST — 旅行編第10課：エドフ・コムオンボ（見学順・時間・目的箇所・帰路）

- #lesson/52/0、#talk/46、#travellisten/52 を追加。二つの神殿の訪問順、到着・移動時間と見学時間の区別、最終入場と閉館時刻を別々に確認、エドフ神殿の創建図像とコムオンボ神殿の両側の見学、修復による規制の確認、遅れた場合の運転手との連絡を練習する6往復・12表現。聞き取り3問、能動発話、記憶術（順序→移動＋見学時間→二つの時刻→目的箇所→規制→帰路の時間表）、逐語4段表示、単語クリック音声、通常・低速、復習導線。walla、ḫallīna、ha-、bēn、双数 -ēn、ʔadd ʔēh、miš šarṭ、mumkin、law＋完了形と目的語・所有接尾辞を復習。会話は架空の練習用で、地名のカイロ口語読みは近似。上エジプト諸方言、ノビーン語、コプト語・古代エジプト語の発話ではない。実際の最終入場・閉館、立入り・修復状況、移動時間・運賃や安全性、車の待機・追加料金などは断定しない。
- [観光考古省：エドフ神殿の創建場面](https://egymonuments.gov.eg/ar/monuments/temple-of-edfu/)、[コムオンボ神殿の両側の構成](https://egymonuments.gov.eg/ar/monuments/kom-ombo-temple) で名称と研究旅行の目的を照合。時間・料金・アクセス規定は背景資料にある数字を教材の会話に転用しない。[Zaza-Gain & Cabon：mišwār](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[mīʕād](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=189)、[ḥasab](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=46)、[ʔafal／maʔfūl](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=147)、[nāḥya](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=171)、[tarmīm](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=74)、[istanna](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=19)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 現在形・未来](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/050.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時間質問](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/12_1_4.html) を参照。既存教材の語彙・翻字と揃え、神殿の専門的表現はカイロ口語の文に入れる。地名の学習用近似（idfu、kōm ombo）と専門語について母語話者校訂は必要。
- 新規31読み・62固有カイロ口語合成音声、全4,120読み・8,226固有合成クリップ（男女2声・通常／低速0.68倍）、実録音10点。10,723逐語項。既存52課・46会話および音声キーの一致、4段表示、単語クリック、前後移動、聞き取り採点、旅行編10課・既存各編・ゲーム・学習記録の回帰検証、復号・JS構文・日本語フォント確認。標準アラビア語への自動切替なし。専門語や地名の母語話者による実聴校訂と本人端末での音声再生は未確認。
- 累積53課・554表現・47会話・発音ラボ39、訪問編26課、発掘編6課、旅行編10課。次回は訪問編第27課（補足：教会の奉献・修復の年、寄進者の銘文と口承を区別する）。続いて旅行編第11課（ラシード・ダマンフール：デルタの都市間移動と資料調査の相談）。

### 2026-12-17 05:09 JST — 訪問編第27課：教会の建設・奉献・修復年、寄進者の銘文と口承

- #lesson/53/0、#talk/47、#copticlisten/53 を末尾に追加。建設・奉献（聖別）・修復の年代の区別、銘文の文脈、寄進者と修復者、人名のみからの役割推定を避ける、銘文と口承の情報源、紀年法と日付換算、古い写真とその撮影時期の確認を12表現・架空の6往復・聞き取り3問・能動発話・研究ノートの6欄による記憶術で練習。カイロ口語であり、古代語・ノビーン語・コプト語典礼本文とは区別する。特定の教会の実際の年代・許可を断定しない。
- [コプト正教会公式：マラウィの聖マルコ大聖堂の建設・修復・奉献](https://copticorthodox.church/2026/09/16/قداسة-البابا-تواضروس-الثاني-يدشن-كاتد-10/) と [祭壇の奉献・教会建物の修復](https://copticorthodox.church/2015/05/04/تدشين-مذبح-على-اسم-السيدة-العذراء-والأ/) で宗教用語・出来事の区別を確認。[Zaza-Gain & Cabon：修復](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=74)、[日付](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=318)、[銘文](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177)、[Zack & Doyon (2024), §5.2：binā の語末声門閉鎖音脱落の歴史資料](https://refubium.fu-berlin.de/bitstream/handle/fub188/50922/Zack%20and%20Doyon_Linguistics15.1.2024.pdf?isAllowed=y&sequence=1#page=18)、[Yaani Eh：寄進する（補助資料）](https://yaanieh.com/word/itbarra/)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定命令](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/071.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を参照。宗教用語の実際の口語音・専門語の自然さは母語話者校訂が必要。
- 新規31読み・62固有クリップ。合計4,151読み・8,288固有カイロ口語合成クリップ（男女2声、通常・低速0.68倍）、実録音10点、10,877逐語項。4段表示・単語クリックの既存発音機能・通常低速の導線を維持。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、既存データ・音声キーの完全一致、全8,344 MP3（旧未参照分を含む）とWAV10点の復号、JS構文、フォント文字収録を検証。標準アラビア語への自動切替なし。個別施設の許可・実際の年代・本人端末の音量等は未確認。
- 累積54課・566表現・48会話・発音ラボ39、訪問編27課、発掘編6課、旅行編10課、ゲーム5拠点。次回は旅行編第11課：ラシード・ダマンフール（デルタの都市間移動と資料調査の相談）。交通便・料金・時刻・訪問条件は確認を求める作例とし、実情報と区別する。

### 2026-12-17 06:00 JST — 旅行編第11課：ラシード・ダマンフールの乗り換えと博物館資料調査

- #lesson/54/0、#talk/48、#travellisten/54 を末尾に追加。デルタの都市間移動で乗り換えの有無と場所、出発時刻・満員出発の区別、運賃、展示写本と収蔵資料の区別、資料担当者と特別許可、訪問延期時の帰路を相談する12表現・架空の6往復・聞き取り3問・能動発話・6欄の記憶術・復習導線。min ġēr ma、law、ḫalli、walla、lamma、miš と関係詞を実用場面で復習。カイロ口語の地名読みは近似。デルタ諸方言・ノビーン語・コプト語・古代エジプト語の実発話ではない。交通便・乗り場・運賃・出発条件・安全性・開館・展示・研究閲覧・許可は実際の情報ではなく確認を求める教材例。
- [ブハイラ県公式：都市名](https://behira.gov.eg/Public/Centers.aspx)・[県都](https://behira.gov.eg/Public/About.aspx)、[観光考古省：ラシード国立博物館の歴史資料・写本の紹介（2021年）](https://egymonuments.gov.eg/ar/events/anniversary-of-the-opening-of-the-rashid-national-museum) で背景を照合。過去の開館時間・料金は会話に転用しない。[Zaza-Gain & Cabon：ġayyar と min ġēr ma](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[malyān](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=169)、[maḫzan](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=56)、[taṣrīḥ](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=101)、[ʔaggil](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=10)、[Egyptian Arabic Voices：mikrubāṣ の実例](https://files.lingualism.com/wp-content/uploads/SAMPLE-Egyptian-Arabic-Voices-Lingualism.pdf#page=25)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 手段についてたずねる](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/14_1_2.html) 等を参照。専門語や地名の実聴による母語話者校訂は未実施。
- 新規30読み・60固有カイロ口語合成音声、累計4,181読み・8,348固有クリップ（男女2声、通常・低速0.68倍）、実録音10点、11,055逐語項。既存54課・48会話・音声キーとの完全一致、4段表示・単語クリック・前後移動、聞き取り採点、旅行編11課の導線と分類、既存各編・ゲーム・学習記録の回帰検証、全8,404 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォントを検証。標準アラビア語へ自動切替しない。本人端末の再生・現地施設への問い合わせは未確認。
- 累積55課・578表現・49会話・発音ラボ39、訪問編27課、旅行編11課、発掘編6課、ゲーム5拠点。次回は訪問編第28課：写本の材質・綴じ・欠葉・破損や支持台の確認と、資料担当者への安全な閲覧方法の相談。次いで旅行編第12課（タンタ：デルタの研究旅行と駅での移動案内）。

### 2026-12-17 07:10 JST — 訪問編第28課：写本の材質・製本・欠葉・破損と安全な閲覧

- #lesson/55/0、#talk/49、#copticlisten/55 を末尾に追加。紙・パピルス・羊皮紙、製本の変更、欠葉と番号付け、破れた葉、担当者への相談、支持台、現物が開けない場合の代替画像と閲覧許可を尋ねる12表現・架空の6往復・聞き取り3問・能動発話・6欄記憶術・復習導線。mumkin＋b-なし未完了形、walla、ma…-š、ḫallīna、liḥadd ma、law を応用する。専門語はアラビア語でありコプト語・ノビーン語ではない。riqq（パーチメント）は文献確認した書誌専門語の q を保つ読みを採用したが、現代の専門家の実際の口語音は未確認。羊皮紙の動物種は断定しない。
- [観光考古省：コプト博物館の写本・パピルス](https://egymonuments.gov.eg/ar/subportals-group/coptic-museum/coptic-museum/manuscripts/)、[Simaika・Abd al-Masih の写本目録：筆記材と葉番号](https://mc.dlib.nyu.edu/files/books/cornell_aco000572/cornell_aco000572_hi.pdf#page=53)、[エジプト国立図書館：修復・製本・複製](https://www.darelkotob.gov.eg/ar-eg/Pages/Restoration.aspx) を参照。[Zaza-Gain & Cabon：紙](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=187)、[パピルス](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=22)、[欠ける](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177)、[破る](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=146)、[触れる](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=162)、[複製](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=174)、[Badawi & Hinds：gilda（装丁）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA12313379)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定命令](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/071.html) を照合。[ケンブリッジ大学図書館](https://www.lib.cam.ac.uk/collections/handling-guidelines) と [南カリフォルニア大学図書館](https://libraries.usc.edu/locations/special-collections/books-care-handling-guidelines) の取扱いの説明は場面設計に参照し、個別修道院の規則とはしない。現物は担当者の許可・判断を優先し、閲覧と撮影・引用・公開の許可を混同しない。
- 新規29読み・58固有カイロ口語合成クリップ、合計4,210読み・8,406固有クリップ（男女2声、通常・低速0.68倍）、実録音10点、11,201逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、既存教材・音声キーの完全一致、学習記録と復習導線、逐語4段・単語クリック、全8,462 MP3（旧未参照分を含む）・WAV10点の復号、JS構文・日本語フォントを検証。標準アラビア語への自動切替なし。合成音声の母語話者による実聴校訂・個別施設での閲覧の許可は未確認。
- 累積56課・590表現・50会話・発音ラボ39、訪問編28課、旅行編11課、発掘編6課、ゲーム5拠点。次回は旅行編第12課（タンタ：デルタの研究旅行と駅での移動案内）。続いて発掘編またはノビーン語調査用の復習を挟む。

### 2026-12-17 08:02 JST — 旅行編第12課：タンタ（駅での停車・乗車確認とデルタの博物館調査）

- #lesson/56/0、#talk/50、#travellisten/56 を末尾に追加。列車の停車・券面の列車番号、ホーム変更、停車順と降車準備、出口と地図、博物館のデルタ出土品・資料の由来、遅延時の訪問変更と最終入場を尋ねる12表現・架空の6往復。聞き取り3問・能動発話・6欄記憶術・復習導線、4段逐語表示、単語クリック再生、通常・低速カイロ口語音声。ha-・illi・walla・lissa・ʔabl ma・anhi・ʕašān・kull＋単数名詞・law＋完了形を応用。出土地と取得元・来歴、閉館時刻と最終入場、列車番号と座席番号を区別して確認する。架空の会話は地域方言・ノビーン語・コプト語・古代エジプト語の発話ではなく、固有名はカイロ口語の学習用近似。交通便・時刻・運賃・最新の展示・施設規則は設定せず、訪問・撮影・研究閲覧の条件を別々に確認する。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：yūʔaf（止まる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=191)、[ʔaṭr（列車）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=146)、[raṣīf（ホーム）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=72)、[raʔm（番号）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=73)、[nizil / yinzil（降りる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=174)、[maḫrag（出口）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=55)、[デルタ](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=64)、[ġayyar / itġayyar](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[mitʔaḫḫar](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=164)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html) を照合。[観光考古省：タンタ博物館](https://mota.gov.eg/ar/الآثار-والمتاحف/المجلس-الأعلى-للآثار/دليل-متاحف-الآثار-المفتوحة-للزيارة-جديد/متحف-طنطا/) はデルタ出土資料の背景、[エジプト国鉄](https://obs.enr.gov.eg/o-city/obs/enr/railway/ar/home) は実際の運行の確認先として参照。
- 新規25読み・50固有カイロ口語合成クリップ、合計4,235読み・8,456固有クリップ（男女2声、通常／低速0.68倍）、実録音10点、11,355逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、旧教材・旧音声キー完全一致、4段表示・単語クリック・聞き取り採点・学習記録の回帰、全8,512 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォントを検証。標準アラビア語への自動切替なし。合成音声の母語話者による実聴校訂、本人端末の再生、現地の実際の運行・入場条件は未確認。
- 累積57課・602表現・51会話・発音ラボ39、訪問編28課、旅行編12課、発掘編6課、ゲーム5拠点。次回は発掘編第7課：資料の書体・使用言語・推定年代を互いに区別し、判定の根拠を調査団に伝える。既存の資料番号・向き・欠損・接合の課と重複させない。次いで旅行編第13課（ベニ・スエフ）を候補とする。

### 2026-12-17 09:02 JST — 発掘編第7課：出土文字資料の書体・使用言語・推定年代と判定根拠

- #lesson/57/0、#talk/51、#diglisten/57 を末尾に追加。ヒエラティック／デモティックの候補、使用言語の同定、比較資料、出土層の年代との区別、推定根拠を報告する12表現・架空の6往復・聞き取り3問・能動発話・6欄記憶術・復習導線。逐語4段表示、各語クリックで発音、通常／低速カイロ口語音声。aẓunn innu、miḥtāg＋b-なし未完了形、ma…-š、ʕašān、mumkin、miš＋ha-、比較級 aʔdam min を活用。書記体系・使用言語・年代は別欄に記載し、比較例の来歴・年代根拠や古い遺物の再堆積にも注意。実在の資料の判定や調査者の発言ではなく、カイロ口語の架空の作例。古代エジプト語・コプト語・ノビーン語の音声ではない。
- [Zaza-Gain & Cabon, Lexique d’arabe dialectal du Caire：hīrāṭīqi（ヒエラティック）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=184)、[dīmūṭīqi（デモティック）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=67)、[ḫaṭṭ（筆跡・書体）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=57)、[ʔārin（比較）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=144)、[luġa（言語）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=161)、[ʕaṣr（時代）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=118)、[tārīḫ（歴史・日付）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=13)、[ẓann（思う）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=112)、[taʔrīr（報告書）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=143)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 目的節・意見など](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/instances/017.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 現在形の用法](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/050.html) を参照。[UCL Digital Egypt：デモティックの書体と言語史](https://www.ucl.ac.uk/museums-static/digitalegypt/writing/demotic.html)、[UCL：エジプトの書記体系](https://blogs.ucl.ac.uk/museums/2018/01/23/egyptian-languages-explained/)、[Duke University：書体と言語](https://library.duke.edu/papyrus/texts/language.html)、[CIfA：年代推定と再堆積](https://www.archaeologists.net/work/toolkits/ag2gp/dating-overview) を研究上の背景に参照。専門語 hīrāṭīqi/dīmūṭīqi は辞書の q を残す近似で、現地の専門家の発音・文体差は未校訂。
- 32読み・64固有合成カイロ口語音声を追加。全4,267読み・8,520固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、11,511逐語項。旧教材ID・旧音声キー完全一致、学習記録保持、4段表示、語クリック・聞き取りの採点と復習、発掘編メニュー・ゲームの回帰検証。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、JS構文・フォント検査・全8,576 MP3（旧未参照分を含む）とWAV10点の復号に合格。標準アラビア語への自動切替なし。母語話者による音声の実聴校訂、本人端末での再生は未確認。
- 累積58課・614表現・52会話・発音ラボ39、訪問編28課、旅行編12課、発掘編7課、ゲーム5拠点。次回は旅行編第13課（ベニ・スエフ：地方都市での移動、現地の資料調査先への連絡と帰路の手配）。既存のノビーン語調査・訪問・発掘編を維持して進める。

### 2026-12-17 10:02 JST — 旅行編第13課：ベニ・スエフでの到着連絡・調査先への道案内・帰路

- #lesson/58/0、#talk/52、#travellisten/58 を末尾に追加。到着連絡、担当者の電話番号、事務所の住所・通り名、駅との位置関係、訪問時刻、最終列車と代替交通の確認を練習する12表現・架空の6往復・聞き取り3問・能動発話・6欄の記憶術・復習導線。完了形 wiṣilt、疑問詞 mīn・imta・izzāy、mumkin/lāzim＋b-なし未完了形、ha-、illi、ʕan、law を活用。訪問時刻の確認は資料閲覧・撮影・公開の許可と別。地名 bani swēf は学習用のカイロ口語近似で、上エジプト方言・ノビーン語・コプト語の実発話ではない。実在の調査先・交通便・料金・距離・開館条件・安全性は断定せず、担当者と公式情報で確認する。
- [UK PCGN, Egypt Toponymic Factfile 2025：ベニ・スエフの表記](https://www.ecoi.net/en/file/local/2136413/Egypt_Toponymic_Factfile.pdf#page=11)、[Zaza-Gain & Cabon：到着・連絡](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=188)、[送る・遠い](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=25)、[住所](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=124)、[駅](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=375)、[戻る](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=70)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 場所](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/16_1_4.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_12.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 間接目的語](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/069.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)を照合。[エジプト国鉄](https://obs.enr.gov.eg/o-city/obs/enr/railway/ar/home)は運行の確認先として案内。作例は新規に作成。
- 新規22読み・44固有合成音声、合計4,289読み・8,564固有カイロ口語クリップ（男女2声、通常・低速0.68倍）、話者実録音10点、11,639逐語項。既存教材ID・会話・音声キーの完全一致、4段表示・単語クリック・聞き取り採点・復習・学習記録の回帰・発掘／訪問／旅行メニュー導線・ゲーム・JS構文・日本語フォント・音声データの復号を検証。標準アラビア語への自動切替なし。母語話者の実聴校訂、地域の地名発音、本人端末の再生は未確認。
- 累積59課・626表現・53会話・発音ラボ39、訪問編28課、旅行編13課、発掘編7課、ゲーム5拠点。次回は訪問編第29課：写本の欄外注記・訂正・別筆かどうかを尋ね、判定の根拠を確認する。次いで旅行編第14課候補（ポートサイド・イスマイリア・スエズ）。

### 2026-12-17 11:05 JST — 訪問編第29課：写本の欄外注記・訂正・筆跡を見分ける根拠

- #lesson/59/0、#talk/53、#copticlisten/59 を末尾に追加。欄外と本文の位置、注記・訂正、インク色、筆跡・別筆、追記時期、記録の許可を尋ねる12表現・架空の6往復・聞き取り3問・能動発話・6欄記憶術・復習導線。色の差だけで筆者や時期を断定せず、字形を比較し根拠の強さを記録する。カイロ口語の調査会話で、コプト語・ノビーン語・典礼文の例ではない。写本そのものに書かず、ノート記録・撮影・引用・公開は個別に許可を確認する。
- [コプト正教会公式：写本センターの目録・研究資料（背景情報、訪問許可の保証ではない）](https://copticorthodox.church/en/entities/papal-manuscript-center/)、[ペンシルベニア大学：コプト語詩編写本の筆跡・インク色・欄外文字の記述（研究上の背景）](https://ccat.sas.upenn.edu/rak/ppenn/museum/coptic/psalter/CopticPss.html)、[同：コプト語写本断片、複数の手・欄外のアラビア語記載（研究上の背景）](https://ccat.sas.upenn.edu/rak/ppenn/museum/coptic/0000-index.html)、[Zaza-Gain & Cabon：ḥibr（インク）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=42)、[同：ḫaṭṭ（筆跡・書体）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=57)、[同：ṣaḥḥaḥ（訂正する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=309)、[同：saṭr（行）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=83)、[同：malḥūẓa（所見・注記）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=268)、[同：ʔārin（比較する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=144)、[Arabic Learner’s Dictionary：hāmiš（欄外。文語辞書で語義を確認）](https://files.lingualism.com/wp-content/uploads/SAMPLE-Arabic-Learners-Dictionary-Lingualism.pdf#page=336)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を照合。欄外を指す hāmiš は書誌専門語として語義を文語辞書で確認し、カイロ口語の文に入れた。専門家の実際の音声は未確認。口語辞書は訂正する動詞・筆跡・行・注記等の語義を確認するために用い、例文は新作。
- 新規23読み・44固有合成音声、合計4,312読み・8,608固有カイロ口語クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、11,767逐語項。既存59課・53会話・音声キーの完全一致、4段表示・単語クリック・前後移動、聞き取りの採点・復習・メニュー導線・ゲーム・学習記録の回帰確認、全8,664 MP3（旧未参照分を含む）・WAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による合成音声の実聴校訂・本人端末・実際の施設条件は未確認。
- 累積60課・638表現・54会話・発音ラボ39、訪問編29課、旅行編13課、発掘編7課、ゲーム5拠点。次回は旅行編第14課（ポートサイド・イスマイリア・スエズ：運河周辺の移動・交通手段と資料調査先への確認）。続いて訪問編第30課（筆写者・所蔵印・旧蔵者の記録を区別する）。

### 2026-12-17 12:07 JST — 旅行編第14課：ポートサイド・イスマイリア・スエズ（運河周辺の移動と博物館調査）

- #lesson/60/0、#talk/54、#travellisten/60 を末尾に追加。乗り場・乗換の有無、運河の対岸と地図での確認、渡る手段、博物館の研究許可、次の移動・予約前の時刻を尋ねる12表現・架空の6往復・聞き取り3問・能動発話・6欄の記憶術・復習導線。izzāy、mumkin＋b-なし未完了形、min ġēr ma、ʔabl ma、law、lāzim、baʕd を応用。カイロ口語教材であり、地域方言・ノビーン語・コプト語の実発話ではない。運行・時刻・費用・道路・渡し船・施設への立入・研究利用を保証せず、現地の担当機関や施設に確認する。
- [スエズ運河庁：3都市のアラビア語地名（文語の公式表記）](https://www.suezcanal.gov.eg/Arabic/Pages/ContactUs.aspx)、[観光考古省：イスマイリア博物館と運河周辺の考古資料の来歴（訪問条件ではない）](https://egymonuments.gov.eg/en/news/the-anniversary-of-the-ismailia-museum/)、[Zaza-Gain & Cabon：būr saʿīd（ポートサイド）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=501)、[同：qanāt es-suwēs（運河名）、es-suwēs（スエズ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=90)、[同：mawʔaf（車の乗り場）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=191)、[同：交通手段](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=305)、[同：nāḥya（側・方向）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=171)、[同：ʕadda（渡る）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=114)、[同：maʕaddiyya（渡し船）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=115)、[同：taṣrīḥ（許可）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=457)、[同：ḥagaz（予約する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=43)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim の必要の意味](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 手段の疑問詞 izzāy](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/14_1_4.html) を照合。行政・博物館の公式資料は地名・背景を確認するために使用し、現行の運行・展示・訪問条件は設定していない。運河名の qanāt は口語辞書の q を保つ形とした。地名の読みは学習用近似で、現地の実際の音声は未確認。
- 新規20読み・40固有カイロ口語合成クリップ、合計4,332読み・8,648固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、11,913逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、旧教材ID・既存データ・音声キー完全一致、単語クリック・4段表示・採点・復習導線・学習記録の回帰・日本語フォント・JS構文・全8,704 MP3（旧未参照分を含む）とWAV10点の復号を検証。標準アラビア語への自動切替なし。母語話者による読みの実聴校訂、本人端末の再生、実際の交通・施設条件は未確認。
- 累積61課・650表現・55会話・発音ラボ39、訪問編29課、旅行編14課、発掘編7課、ゲーム5拠点。次回は訪問編第30課（筆写者・所蔵印・旧蔵者の記録を区別する）。次いで旅行編第15課（アシュート：訪問日・交通手段を相談）。

### 2026-12-17 13:09 JST — 訪問編第30課：写本の筆写者・寄進者・所蔵印・旧蔵者を区別する

- #lesson/61/0、#talk/55、#copticlisten/61 を末尾に追加。筆写者と寄進者、氏名のある文脈、所蔵印の比較、以前の所有者、写本台帳と記載の出典を尋ねる12表現・架空の6往復・聞き取り3問・能動発話・6欄の記憶術・復習導線。mīn illi、walla、bitāʕ anhi、kān＋名詞句、mumkin＋b-なし未完了形、ʔabl ma を応用。筆写者・寄進者・受領者・所蔵者の役割を区別し、印のみで所有時期・権利を断定しない。現物の閲覧・記録・撮影・引用・公開を担当者に個別確認する。カイロ口語の架空作例で、コプト語・ノビーン語・典礼文の実発話ではない。
- [コプト正教会公式：写本センターの目録・研究記録（背景、訪問・閲覧許可の保証ではない）](https://copticorthodox.church/en/entities/papal-manuscript-center/)、[COMSt, Comparative Oriental Manuscript Studies：Codicology §5.6.2（筆写者・寄進者・受領者・所蔵者・日付の区別）](https://art.torvergata.it/retrieve/eb81ef32-8ed3-445a-a55e-046d2560ebf4/COMSt%20%28Codicology%29.pdf#page=173)、[Zaza-Gain & Cabon：nasaḫ（筆写する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=540)、[同：ḫitm（印）と aḫtām（複数）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=535)、[同：milk（所有物・所有）、minēn（どこから）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=169)、[同：ṣāḥib（所有者）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=100)、[同：dalīl（根拠）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=64)、[同：maṣdar（出典）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=101)、[Abdel-Massih et al., A Comprehensive Study of Egyptian Arabic IV：itbarraʕ（寄進・寄付する）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[Spiro (1895)：sigill（記録・台帳、歴史的口語辞書）](https://www.fivesuper.com/support/downloads/Arabic-English-Vocabulary-of-the-Colloquial-Arabic-of-Egypt-by-Socrates-Spiro-%281895%29.pdf#page=289)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文・walla](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mīn、bitāʕ、anhi の会話例](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_17_p.html) を参照。写本学上の区分はCOMSt、図書館資料の背景はコプト正教会公式資料、語義・文法は口語辞書と大学教材で照合。nāsiḫ（筆写者）、sigill（台帳）などは書誌用語として用い、後者の語義は歴史的口語辞書も参照。専門家の現代の実際の口語音は未確認。
- 新規29読み・58固有カイロ口語合成クリップ、合計4,361読み・8,706固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,057逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、旧教材・音声キー完全一致、単語クリック・4段表示・聞き取り採点・メニュー・復習・ゲーム・学習記録の回帰検証、日本語フォント・JS構文、全8,762 MP3（旧未参照分を含む）とWAV10点の復号に合格。標準アラビア語への自動切替なし。母語話者の実聴校訂、本人端末の再生、施設固有の許可条件は未確認。
- 累積62課・662表現・56会話・発音ラボ39、訪問編30課、旅行編14課、発掘編7課、ゲーム5拠点。次回は旅行編第15課（アシュート：訪問日・交通手段を相談）。続いてノビーン語調査用カイロ口語の発話復習を挟む。

### 2026-12-17 14:01 JST — 旅行編第15課：アシュート（ムハッラク修道院の訪問日と交通手段の相談）

- #lesson/62/0、#talk/56、#travellisten/62 を末尾に追加。訪問日時の確認・交通手段・経路・遅延時の連絡・待機・帰りの時刻と料金・予約変更を相談する12表現、架空の6往復、聞き取り3問、能動発話、6欄の記憶術・復習導線。anhū yōm、ʕašān＋未完了形、isʔal law、law＋完了形、ha-、liḥadd ma、ʔabl ma を応用。訪問先の許可と車の予約を区別し、両方の条件を別々に確認する。地域方言・ノビーン語・コプト語ではなくカイロ口語の教材用作例。地名 ʔasyūṭ の声門閉鎖音は口語辞書に従い、修道院名の読みはカイロ口語の学習用近似とする。実際の訪問日時、交通便、所要時間、運賃、アクセス、研究・撮影条件は設定していない。
- [観光考古省：ムハッラク修道院の名称・アシュート県の位置（訪問許可ではない）](https://mota.gov.eg/ar/الآثار-والمتاحف/المجلس-الأعلى-للآثار/دليل-المواقع-الأثرية-المفتوحة-للزيارة-جديد/دير-المحرق/)、[Zaza-Gain & Cabon：ʔasyūṭ（アシュート）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=262)、[Zaza-Gain & Cabon：anhū（どの・男）、istanna（待つ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=19)、[同：mīʕād（定められた日時）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=189)、[同：mišwār（外出・道のり）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[同：itʔaḫḫar（遅くなる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=11)、[同：ḫallaṣ（終える）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=366)、[同：rugūʕ（戻ること）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=499)、[同：ġayyar / itġayyar（変える／変わる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[同：ḥagz（予約）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=43)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 日取りの相談、mīʕād（約束の日時）](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/36_1_1.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件をつける](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/23_1_2.html)、[同：ballaġ（知らせる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=27) を照合。公式資料は名称と位置の確認に限定し、口語辞書・大学教材は語義・表現・文法の照合に用いた。会話自体は新作。
- 新規24読み・48固有カイロ口語合成クリップ、合計4,385読み・8,754固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,205逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、旧教材ID・内容・音声キー完全一致、4段表示・単語クリック・聞き取り採点・復習・メニュー・ゲーム・学習記録回帰、JS構文、日本語フォントと音声全点の復号を検証。標準アラビア語への自動切替なし。母語話者の実聴校訂、本人端末の再生、施設・交通の実条件は未確認。
- 累積63課・674表現・57会話・発音ラボ39、訪問編30課、旅行編15課、発掘編7課、ゲーム5拠点。次回はノビーン語調査用カイロ口語の発話復習（調査者が例を出す前の自発的な答えと、例・質問を受けた答えを区別し、記録へのメモを確認する）。その次に旅行編第16課を追加する。

### 2026-12-17 15:13 JST — ノビーン語調査用カイロ口語：発話のきっかけと記録の区別

- 発音ラボ第40項目（#sounds/39）を末尾に追加。例を先に示さずに語ってもらう、回答を急がせない、質問・例示との時間的順序、直接の質問への応答、画像描写、翻訳、復唱、質問・応答と例示の有無を記録する許可を尋ねる10作例。音声だけの三択をランダムに出題し、正解後の能動発話・逐語4段・各単語の音声・通常／低速音声・採点・再挑戦・復習リンクを用意。「発話ID・話者／言語／先行する質問・例・画像／時刻と順序／応答の種類／本人の確認と許可」の六欄ノートを採用。自由な語りの依頼も無誘導の発話とは異なり、回答以前の例示や別のきっかけを確認する。実際の協力者の発言・ノビーン語の語形を作らず、回答・録音・筆記・公開の可否を区別する。
- [Zaza-Gain & Cabon：ḥaka / yiḥki（話す・語る）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=49)、[同：radd / yirudd（答える）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=71)、[同：samaʕ（聞く）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=87)、[同：suʔāl / soʔāl（質問）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=482)、[同：ʔāl（言う）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=150)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可 mumkin](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim（必要）](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 完了形の作り方2](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/055.html)、[Friederike Lüpke 2009, Data collection methods for field-based language documentation, LDD 6, p.60：観察・場面設定・言語的誘出](https://www.elpublishing.org/sites/default/files/attachments/ldd06_04.pdf#page=9)、[Nikolaus P. Himmelmann 1998, Documentary and descriptive linguistics, Linguistics 36, p.186：誘出・翻訳等と記録の文脈](https://bpb-us-w2.wpmucdn.com/voices.uchicago.edu/dist/1/140/files/2013/11/himmelmann-documentary-and-descriptive-linguistics.pdf#page=26) を照合。辞書・大学教材で語義・文法を確認し、調査方法の文献から自然な観察・場面設定・言語的誘出を区別。会話表現は教材用に作成。
- 新規18読み・36固有カイロ口語合成クリップ、全4,403読み・8,790固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,271逐語項。既存教材・音声キー・学習記録の保持、4段表示・単語クリック・聞き取り採点・再挑戦・復習・メニュー・ゲーム、JS構文、音声復号を検証。標準アラビア語への自動切替なし。母語話者による合成音声の実聴校訂、本人端末での再生は未確認。
- 累積63課・674表現・57会話・発音ラボ40、訪問編30課・旅行編15課・発掘編7課、ゲーム5拠点。次回は旅行編第16課（アブシンベル：出発地・荷物・帰りの待ち合わせを確認する）。続いて訪問編第31課を追加。

### 2026-12-17 16:03 JST — 旅行編第16課：アブシンベルへの研究旅行

- #lesson/63/0、#talk/57、#travellisten/63 を末尾に追加。アスワンからの出発場所、ホテルの名称・住所、乗車地、荷物の大きさ、往復と片道、神殿二つの入場券、帰りの待ち合わせ場所・時刻を確かめる12表現・架空の6往復・聞き取り3問・能動発話・6欄の記憶術・復習導線。ha-、minēn、mumkin、fīh / fīha、ʔabl ma、walla、双数 -ēn、非人間複数の女性単数扱い（口語の用法には変異）を応用。交通・入場・資料の研究利用・撮影許可は分けて確認する。名称・大小二神殿以外の運行・料金・アクセス・安全性を断定しない。カイロ口語の教材用作例であり地域方言・ノビーン語・コプト語の実発話ではない。
- [Abdel-Massih, Badawi & Abdel-Malek 1978, A Comprehensive Study of Egyptian Arabic IV（ミシガン大学・交通／教育語彙：šanṭa, tazākir, šāmil）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 名詞の性数（物の複数は女性単数・複数の扱いがある）](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/025.html)、[観光考古省：アブシンベル（アラビア語名称・アスワン県・二つの神殿に関する背景）](https://egymonuments.gov.eg/ar/archaeological-sites/abu-simbel/)、[同：アブシンベルの大小神殿（入場・運行の保証ではない）](https://egymonuments.gov.eg/en/archaeological-sites/abu-simbel)、[Zaza-Gain & Cabon：ʔabū simbel（地名）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=10)、[同：ʔaswān（アスワン）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[同：baʕat（送る）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=25)、[同：ʕinwān（住所）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=124)、[同：funduʔ（ホテル）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=139)、[同：rakib（乗車する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=73)、[同：ʔuddām（前）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=143)、[同：šanṭa（かばん）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[同：ḥagm（大きさ）、ḥagaz（予約する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=43)、[同：rāyiḥ gāy（往復）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=75)、[同：tazkara（切符）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=67)、[同：taman（値段）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=33)、[同：maʕbad（神殿）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=113)、[同：itʔābil（会う）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=141)、[同：ittafaʔ（合意する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=190)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 双数形 -ēn](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非人間複数と形容詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/040.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を照合。辞書のカイロ口語語彙と大学文法の確認、公式資料の地名・遺跡背景を分けて用い、会話を新作した。
- 新規21読み・40固有カイロ口語合成クリップ、全4,424読み・8,830固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,415逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、既存課・会話ID・既存内容・音声キー・学習記録の保持、4段表示・単語クリック・聞き取り採点・復習・メニュー・ゲーム、JS構文・日本語フォント・全8,886 MP3（旧未参照分を含む）とWAV10点の復号を確認。標準アラビア語への自動切替なし。母語話者の合成音声実聴校訂、本人端末と実際の交通・施設条件は未確認。
- 累積64課・686表現・58会話・発音ラボ40、訪問編30課、旅行編16課、発掘編7課、ゲーム5拠点。次回は訪問編第31課（写本のコプト語・アラビア語の併記・対訳の対応と翻訳の言語を尋ねる）。その次は旅行編第17課を追加。

### 2026-12-17 17:06 JST — 訪問編第31課：コプト語・アラビア語併記写本の対訳調査

- #lesson/64/0、#talk/58、#copticlisten/64 を末尾に追加。二欄構成、翻訳元、翻訳者、行の対応、一語ずつの訳と意味による訳、対応語の不在・付加の仮説、相違点の記録と引用の相談を扱う12表現・架空の6往復・聞き取り3問・能動発話・6欄の記憶術・復習導線。-ēn、walla、miš＋分詞、ʔuṣād anhi、mumkin、ma-lhā-š を応用。実例の背景と架空会話を明示して区別し、対訳の配置・言語から翻訳の方向を決めない。コプト語・ノビーン語・歴史的アラビア語本文や実在人物の発話ではない。引用・閲覧等の許可は施設ごとに確認する。
- [コプト正教会中央教皇図書館：539番の1812年のボハイラ方言のコプト語・アラビア語併記四福音書、24番のギリシア語からアラビア語への翻訳を区別する（背景、現物へのアクセス保証ではない）](https://copticorthodox.church/en/coptic-cpl/manuscripts/)、[Met, Jerusalem 1000–1400, catalogue no. 48, pp. 103–104：コプト語とアラビア語の隣接二欄を持つ祈祷書（年代・由来は不確定）](https://resources.metmuseum.org/resources/metpublications/pdf/Jerusalem_1000_1400_Every_People_Under_Heaven.pdf#page=123)、[Zaza-Gain & Cabon：ṣafḥa（ページ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=102)、[同：ʕamūd（柱・欄）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=122)、[同：ʔibṭi／qibṭi（コプト語・コプト人の形容詞）、ʔābil（対面する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=141)、[同：targama（翻訳）、targem（翻訳する）、motargem（翻訳者・通訳者；本教材の広い転写では targim／mutargim）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=31)、[同：ʔuṣād（向かい；辞書では ʔoṣād に相当）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=145)、[同：saṭr（行）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=83)、[同：maʕna（意味）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=124)、[同：ʔārin（比較する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=144)、[同：ziyāda（追加）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=79)、[同：itʔakkid（確かめる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[同：farʔ（相違）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=135)、[カイロ・アラビア語アカデミー：引用の専門語 اقتباس の語義（書面語の資料、口語音の根拠ではない）](https://www.arabicacademy.gov.eg/ar/محرك-البحث/الاقتباس)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ le- と接尾代名詞、ma-lhā-š の例](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/069.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問 walla と疑問詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 双数形 -ēn](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html) を照合。教会公式資料・博物館の写本情報、カイロ口語辞書・大学文法、学術語（引用）の標準語辞書の語義を区別した。学術語のカイロ口語読みは学習用の近似で、個別の発音・使用域には変異があり得る。
- 新規29読み・58固有カイロ口語合成クリップ、全4,453読み・8,888固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,569逐語項。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、既存課・会話ID・既存内容・音声キー・学習記録保持、4段表示・単語クリック・聞き取り採点・復習・メニュー・ゲーム、JS構文・日本語フォント・全8,944 MP3（旧未参照分を含む）とWAV10点の復号を確認。標準アラビア語への自動切替なし。母語話者による合成音声の実聴校訂、本人端末、実際の施設規則は未確認。
- 累積65課・698表現・59会話・発音ラボ40、訪問編31課、旅行編16課、発掘編7課、ゲーム5拠点。次回は旅行編第17課（ハルガ・ダハラ：オアシス間移動、荷物・宿泊・帰路の確認）。その次は訪問編・発掘編を継続。

### 2026-12-17 18:08 JST — 旅行編第17課：ハルガ・ダハラ（オアシス間の移動と宿泊・帰路変更）

- #lesson/65/0、#talk/59、#travellisten/65 を末尾に追加。交通手段・時刻・直行か乗換か、研究書類の携行、宿の空室と荷物の保管、帰路の日程変更と追加料金を確認する12表現、架空の6往復、聞き取り3問、能動発話、六欄の記憶術、復習導線。fīh、walla、ḫallīna、ʔabl ma、双数形、mumkin、liḥadd ma、law と未来形を応用。カイロ口語の教材用作例であり、ノビーン語、コプト語、オアシスの地域方言の実発話ではない。運行・道路・時刻・空室・料金・変更条件・安全性は設定しておらず、実際の条件は公式機関や運行者・宿に確認する。
- [エジプト国家情報庁：ハルガ・ダハラの地名とオアシスの背景（交通・安全性・訪問条件の保証ではない）](https://sis.gov.eg/en/egypt/tourism/famous-cities/oases/)、[Zaza-Gain & Cabon：il-ḫārga（ハルガ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=55)、[Zaza-Gain & Cabon：id-dāḫla（ダハラ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=62)、[Zaza-Gain & Cabon：muwaṣalāt（交通手段）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=305)、[Zaza-Gain & Cabon：mawāʕīd（時刻・約束の複数）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=168)、[Zaza-Gain & Cabon：ġayyar（変える）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[Zaza-Gain & Cabon：ḥagaz（予約する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=43)、[Zaza-Gain & Cabon：šanṭa（かばん）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[Zaza-Gain & Cabon：waraʔ（紙）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=187)、[Zaza-Gain & Cabon：baḥs（研究）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=21)、[Zaza-Gain & Cabon：sawwāʔ（運転手）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=89)、[Zaza-Gain & Cabon：ʔōḍa（部屋）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=19)、[Zaza-Gain & Cabon：funduʔ（ホテル）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=139)、[Zaza-Gain & Cabon：istiʔbāl（受付）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=142)、[Zaza-Gain & Cabon：gāhiz（準備できた）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=40)、[Zaza-Gain & Cabon：rugūʕ（帰り）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=70)、[Zaza-Gain & Cabon：dafaʕ（払う）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=63)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[Zaza-Gain & Cabon：itʔakkid（確かめる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：liḥadd ma（〜まで）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=43)、[Zaza-Gain & Cabon：šurūṭ（条件）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=93)、[Zaza-Gain & Cabon：law（条件）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=162)、[Zaza-Gain & Cabon：yinfaʕ（都合がよい・可能）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177) を照合。地名は口語辞書と国家情報庁資料で確認し、記載は学習用近似読み。実際の地元の発音は未確認。会話は新作で、予約・許可・施設利用の保証ではない。
- 新規28読み・54固有合成クリップ、合計4,481読み・8,942固有カイロ口語クリップ（男女2声、通常／低速0.68倍）、話者実録音10点。旧65課・59会話および既存音声キーを保持。12,725逐語項、4段表示・単語クリック・前後移動・聞き取り採点・復習・メニュー導線・ゲーム・学習記録の回帰検証、全8,998 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による音声の実聴校訂、本人端末と実際の交通・施設条件は未確認。
- 累積66課・710表現・60会話・発音ラボ40、訪問編31課、旅行編17課、発掘編7課、ゲーム5拠点。次回は発掘編第8課（出土文字資料の採取場所・保管場所・移動記録を照合する）、続いて訪問編と旅行編第18課を進める。

### 2026-12-17 19:02 JST — 発掘編第8課：出土文字資料の発見地点・保管場所・移動記録を照合する

- #lesson/66/0、#talk/60、#diglisten/66 を末尾に追加。発見地点の地図、現在の保管場所、箱番号と資料カード、移動日・受領者、未確認の所在、資料の取り出し許可を確認する12表現・架空の6往復、聞き取り3問・能動発話・六欄の記憶術・復習導線。関係節 illi … fīh、miš＋分詞、lāzim、完了形3複、ma-…-š、inn 内容節、mumkin を応用。カイロ口語の作例であり、ノビーン語、コプト語、古代エジプト語の実発話ではない。記録に所在が見つからないことと資料がないことは区別し、担当者の許可・現場規則に従って閲覧可否や移動記録を照合する。
- [Historic England：発掘資料の個別番号・出土層番号・日付の記録（比較用の一般的な記録方法）](https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/#page=89)、[Collections Trust, Spectrum 5.1：現在位置、移動日、移動記録の参照番号、移動許可（英国博物館の記録指針であってエジプトの現場規則ではない）](https://collectionstrust.org.uk/resource/location-and-movement-control-suggested-procedure/)、[Spiro (1895)：sigill（記録・台帳、歴史的口語辞書；既存教材の語義典拠）](https://www.fivesuper.com/support/downloads/Arabic-English-Vocabulary-of-the-Colloquial-Arabic-of-Egypt-by-Socrates-Spiro-%281895%29.pdf#page=289)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[Zaza-Gain & Cabon：laʔa（見つける）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=162)、[Zaza-Gain & Cabon：baṣṣ／buṣṣ（見る）、biṭāʔa（カード）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=24)、[Zaza-Gain & Cabon：ḫarīṭa（地図）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=55)、[Zaza-Gain & Cabon：malaff（書類ファイル）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=161)、[Zaza-Gain & Cabon：maḫzan（保管庫）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=56)、[Zaza-Gain & Cabon：mitʔakkid（確信している）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：rāgiʕ（照合・復習する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=70)、[Zaza-Gain & Cabon：ṣandūʔ（箱）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=103)、[Zaza-Gain & Cabon：raʔm（番号）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=73)、[Zaza-Gain & Cabon：ʔārin（比較する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=144)、[Zaza-Gain & Cabon：naʔal、naʔl（移動する・移動）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=178)、[Zaza-Gain & Cabon：istalam（受領する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=86)、[Zaza-Gain & Cabon：tārīḫ（日付）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=13)、[Zaza-Gain & Cabon：gidīd（新しい）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=35)、[Zaza-Gain & Cabon：ʔizn（許可）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=12)、[Zaza-Gain & Cabon：masʔūl（担当者）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=80)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim の必要性](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/075.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ ma-…-š と miš の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html) を照合。Historic England と Spectrum の資料は出土時の記録・現在位置・移動日・受領者・許可の区別の参考とした。英国の記録指針でありエジプトの制度・発掘隊の規則とは同一視しない。語の意味は口語辞書、文法は大学教材を照合し、会話を新作した。
- 新規29読み・56固有カイロ口語合成クリップ、合計4,510読み・8,998固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,857逐語項。旧66課・60会話・音声キー完全一致、build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、4段表示・単語クリック・前後移動・聞き取り採点・復習・メニュー・ゲーム・学習記録の回帰、全9,054 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による実聴校訂、本人端末と個別発掘隊の実際の規則は未確認。
- 累積67課・722表現・61会話・発音ラボ40、訪問編31課、旅行編17課、発掘編8課、ゲーム5拠点。次回は訪問編第32課（別写本の所在・同一箇所の比較・異同の記録）、次いで旅行編第18課（シーワ：宿・車・調査先への確認）。

### 2026-12-17 20:08 JST — 訪問編第32課：別写本の所在・同一箇所の比較・異同の記録

- #lesson/67/0、#talk/61、#copticlisten/67 を末尾に追加。別写本の探索、題名と本文、冒頭・末尾と前後の文脈の照合、欠損と判読不能の区別、写本ごとの異同の記録、写本年代と読みの古さの区別を扱う12表現・架空の6往復、聞き取り3問・能動発話、六欄の記憶術と復習導線。fīh、dawwar ʕala、law＋yibʔa、lāzim、双数 -itēn、illi、miš＋分詞／形容詞、zayy ma を応用。カイロ口語の作例で、コプト語・ノビーン語・歴史的アラビア語の実発話・本文ではない。比較対象の実際の異読を創作せず、欠損と不明を区別し、写本の古さだけで原文を決めない。閲覧・画像利用・記録・引用・公開は別々に施設に確認する。
- [コプト正教会中央教皇図書館：1327年と1812年の四福音書（それぞれ目録602、539；異なる写本例であって本文の異同・閲覧条件の確認ではない）](https://copticorthodox.church/coptic-cpl/manuscripts/)、[TEI Guidelines §13 Critical Apparatus、§13.1.5：異読、証人、物理的欠損と異読の区別（研究記録の参考）](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/TC.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 双数形 -ēn、-itēn](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim の必要性](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件をつける](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/lp/23_1_2.html)、[Zaza-Gain & Cabon：nusḫa（本の一部・一冊；辞書 nosḫa、本教材の転写は nusḫa）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=174)、[Zaza-Gain & Cabon：naṣṣ（本文）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=175)、[Zaza-Gain & Cabon：tāni（別の）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=34)、[Zaza-Gain & Cabon：dawwar ʕala（探す）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=65)、[Zaza-Gain & Cabon：ʕinwān（住所・題名）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=124)、[Zaza-Gain & Cabon：rāgiʕ（照合する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=70)、[Zaza-Gain & Cabon：guzʔ（箇所・一部分）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=36)、[Zaza-Gain & Cabon：ṣūra（写真・画像）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=104)、[Zaza-Gain & Cabon：wāḍiḥ（明瞭な）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=189)、[Zaza-Gain & Cabon：iḫtilāf（相違；辞書 iḫtelāf）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=59)、[Zaza-Gain & Cabon：ʔadīm（古い；比較形 aʔdam）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=143)、[Zaza-Gain & Cabon：šarṭ（条件）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=93)、[Zaza-Gain & Cabon：dalīl（手がかり・根拠）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=64)、[Al-Furqan：エジプトの写本目録に関する1989年カイロ刊の書名（fahāris、書誌語の用例）](https://digitallibrary.al-furqan.com/our_library_item/id/3352?scr=56825)、[Zaza-Gain & Cabon：šāf／šāyif（見る／見えている）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[Zaza-Gain & Cabon：nāʔiṣ（欠けている）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177)、[Zaza-Gain & Cabon：aṣli（本来の）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：liwaḥdi（一人で・〜だけで）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=186) を照合。教会公式資料は異なる時代の四福音書写本の目録情報、TEIは異読・物理的欠損の区別の根拠とした。個別の写本間の異読・本文系統は確認していない。口語辞書と大学教材で語義・文法を確認し、fahāris（書誌語）は書名から用例を確認。学術語・書誌語のカイロ口語読みは学習用近似で、個々の発音・使用域には変異があり得る。
- 新規21読み・42固有カイロ口語合成クリップ、合計4,531読み・9,040固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、12,999逐語項。旧67課・61会話・音声キー完全一致、build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、4段表示・単語クリック・聞き取り採点・復習・メニュー・学習記録・ゲーム回帰、全9,096 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による音声実聴校訂、本人端末、施設固有の閲覧・記録・引用条件は未確認。
- 累積68課・734表現・62会話・発音ラボ40、訪問編32課、旅行編17課、発掘編8課、ゲーム5拠点。次回は旅行編第18課（シーワ：宿・車・調査先への確認）。その後は発掘編・ノビーン語調査用の復習も継続する。

### 2026-12-17 21:05 JST — 旅行編第18課：シーワ、宿・車の手配と面会相手の言語・録音同意

- #lesson/68/0、#talk/62、#travellisten/68 を末尾に追加。12表現・架空の6往復、聞き取り3問・能動発話、六欄の記憶術と復習導線。静かな部屋の希望、車の手配と待ち合わせ、待機料金、面会日時、希望する会話言語、録音の説明と同意を扱う。カイロ口語であり、シーワ語（アマジグ諸語）、ノビーン語、コプト語の実発話ではない。居住地から相手の言語を決めつけない。録音・保存・共有・公開に関する同意を区別し、交通・アクセス・宿泊条件・料金・安全性・調査許可を断定しない。
- [エジプト観光考古省：シーワとシャーリーの名称・歴史的背景（シャーリーはシーワ語の地名、現在のアクセス・規則の保証ではない）](https://egymonuments.gov.eg/ar/archaeological-sites/shali-village-in-siwa-oasis)、[Souag 2009：シーワ語（アマジグ諸語）とアラビア語の言語接触。シーワ語をアラビア語方言として扱わない](https://soas-repository.worktribe.com/output/417672/siwa-and-its-significance-for-arabic-dialectology)、[SOAS研究倫理：研究データと同意の扱い（エジプトの法令・個別許可の根拠ではない）](https://www.soas.ac.uk/research/research-and-knowledge-exchange/research-ethics/using-personal-data-research)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 依頼する](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_27_p.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件をつける](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_23.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時を表す表現](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/085.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 双数形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html)、[Abdel-Massih et al., A Comprehensive Study of Egyptian Arabic, vol. 4 Lexicon：šāmil（含む）（CiNii書誌）](https://ci.nii.ac.jp/ncid/BA36321098)、[Zaza-Gain & Cabon：ʔaʕad（滞在する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=147)、[Zaza-Gain & Cabon：ʔōḍa hādya（静かな部屋）、hadaf（目的）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=181)、[Zaza-Gain & Cabon：rattib（手配する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=69)、[Zaza-Gain & Cabon：sawwāʔ（運転手）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=89)、[Zaza-Gain & Cabon：muʔābla（会うこと）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=142)、[Zaza-Gain & Cabon：ittifaʔ（合意する）、wāfiʔ（同意する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=190)、[Zaza-Gain & Cabon：intiẓār（待機）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=176)、[Zaza-Gain & Cabon：itḥarrak（移動する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=44)、[Zaza-Gain & Cabon：ʔābil（会う）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=141)、[Zaza-Gain & Cabon：maʕād（約束の時、異形 mīʕād）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=168)、[Zaza-Gain & Cabon：itʔakkid（確かめる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：faḍḍal（好む）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=137)、[Zaza-Gain & Cabon：luġa（言語）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=161)、[Zaza-Gain & Cabon：saggil（録音する）、tasgīl（録音）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=81)、[Zaza-Gain & Cabon：šāf（見る）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[Zaza-Gain & Cabon：rāḥ（行く）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=75)、[Zaza-Gain & Cabon：ʕāyiz（欲しい）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=125)、[Zaza-Gain & Cabon：šaraḥ（説明する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=93)、[Zaza-Gain & Cabon：kalām（発話・話）、kallim（話す・連絡する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=156) を照合。公式資料はシーワとシャーリーの名称・背景に使用し、現地規則や旅程の根拠とはしない。Souag の研究を言語区分、SOAS の研究倫理資料を同意の確認事項に用いた。口語辞書・大学教材で語義・文法を確認。地名の音声はカイロ口語の学習用近似で、シーワ語の母語話者の発音ではない。
- 新規25読み・50固有カイロ口語合成クリップ、合計4,556読み・9,090固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、13,139逐語項。旧68課・62会話・音声キー完全一致。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、4段表示・単語クリック・聞き取り採点・復習・メニュー・学習記録・ゲーム回帰、全9,146 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による音声実聴校訂、本人端末での再生、現地の交通・宿・訪問・調査条件は未確認。
- 累積69課・746表現・63会話・発音ラボ40、訪問編32課、旅行編18課、発掘編8課、ゲーム5拠点。次回は発掘編第9課（現場写真の尺度・方位と写真番号の対応を確認する）。その後は旅行編第19課とノビーン語調査用発話練習を継続。

### 2026-12-17 22:06 JST — 発掘編第9課：現場写真の尺度・方位・写真番号を照合する

- #lesson/69/0、#talk/63、#diglisten/69 を末尾に追加。12表現・架空の6往復、聞き取り3問・能動発話、六欄の記憶術と復習導線。尺度と目もり、北の矢印と撮影方向、写真番号とファイル名、資料番号、撮り直しの許可と不明事項の記録を区別する。bāyin／bāyna、非人間複数と形容詞の女性単数、šāwir ʕala、kān＋b-付き未完了形、miš＋分詞、inn、mumkin、ʔabl ma を応用。カイロ口語の架空作例でノビーン語・コプト語・古代エジプト語の発話ではない。数字・方位・資料との対応が確認できないときは推測で補わない。元のファイル名や台帳を独断変更しない。資料移動・尺度設置・撮影・複製・公開には現場の規則と許可を確認する。
- [Idaho State University：発掘実習マニュアル p.29、写真尺度、北向き矢印、撮影台帳（比較用）](https://www.isu.edu/media/libraries/anthropology/ISU-Field-School---Field-Excavation-Manual.pdf#page=29)、[Historic England：写真番号・ファイル名・撮影方向・記録番号と尺度の照合（比較用、エジプトの現場固有規則ではない）](https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/#page=167)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ kān＋進行形（過去進行）](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/067.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ miš の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[Spiro：An English-Arabic Vocabulary of the Modern and Colloquial Arabic of Egypt、arrow の項 sahm（歴史的辞書の語義、図上の記号としての応用）](https://upload.wikimedia.org/wikipedia/commons/d/d7/An_English-Arabic_vocabulary_of_the_modern_and_colloquial_Arabic_of_Egypt_%28IA_cu31924068919723%29.pdf#page=55)、[Zaza-Gain & Cabon：masṭara（定規）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=83)、[Zaza-Gain & Cabon：bān／bāyin（見える／見えている）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=30)、[Zaza-Gain & Cabon：raʔm／arʔām（数字、番号・複数）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=73)、[Zaza-Gain & Cabon：wāḍiḥ（明瞭な）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=189)、[Zaza-Gain & Cabon：šāwir ʕala（指し示す）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=97)、[Zaza-Gain & Cabon：šamāl（北）・šemāl（左）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=96)、[Zaza-Gain & Cabon：ittigāh（方向）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=185)、[Zaza-Gain & Cabon：ḫarīṭa（地図）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=55)、[Zaza-Gain & Cabon：nāḥya（方向・側）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=171)、[Zaza-Gain & Cabon：šarʔ（東）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=93)、[Zaza-Gain & Cabon：ṣawwar・ṣūra（撮影する・写真）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=104)、[Zaza-Gain & Cabon：itʔakkid／mitʔakkid（確かめる・確信している）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：maktūb（書かれた）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=152)、[Zaza-Gain & Cabon：ism（名前）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=86)、[Zaza-Gain & Cabon：malaff（ファイル・書類）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=161)、[Zaza-Gain & Cabon：ʔārin（比較する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=144)、[Zaza-Gain & Cabon：tāni（再び・別の）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=34)、[Zaza-Gain & Cabon：ʔabl ma（〜の前に）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=142)、[Zaza-Gain & Cabon：masʔūl（担当者）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=80)、[Historic England：出土資料写真の尺度・色の基準（比較用）](https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/#page=168)、[AACAI：写真用の専用尺度と数値表示、日用品で代用しない（比較用）](https://www.aacai.com.au/wp-content/uploads/2019/10/publication-188.pdf#page=34)、[Canadian Conservation Institute：尺度を対象物の焦点面に置く考え方（比較用）](https://publications.gc.ca/collections/collection_2025/pch/CH57-4-2-2010-eng.pdf#page=17)、[Spiro 1895：sigill（台帳）](https://www.fivesuper.com/support/downloads/Arabic-English-Vocabulary-of-the-Colloquial-Arabic-of-Egypt-by-Socrates-Spiro-%281895%29.pdf#page=289) を照合した。ISU、Historic England、AACAI、CCI の記録指針は記録項目の参考であり、エジプト現場固有の撮影方法や許可条件ではない。口語辞書、東外大教材で語義・文法を確認し、sahm は歴史的辞書の矢の語義を図の矢印へ応用。専門的な表現はカイロ口語に組み込んだ作例・学習用読みである。
- 新規26読み・52固有カイロ口語合成クリップ、合計4,582読み・9,142固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、13,265逐語項。旧69課・63会話・音声キー完全一致。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、4段表示・単語クリック・聞き取り採点・復習・メニュー・学習記録・ゲーム回帰、全9,198 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による音声実聴校訂、本人端末での再生、エジプト現場固有の撮影・公開許可条件は未確認。
- 累積70課・758表現・64会話・発音ラボ40、訪問編32課、旅行編18課、発掘編9課、ゲーム5拠点。次回は旅行編第19課（ハルガダ：移動・宿泊・研究旅行中の予定変更と確認）。その後はシナイの旅行編第20課、ノビーン語調査用発話練習を継続。

### 2026-12-17 23:10 JST — 旅行編第19課：ハルガダで宿の延泊・迎車・研究面会の予定変更

- #lesson/70/0、#talk/64、#travellisten/70 を末尾に追加。12表現・架空の6往復、聞き取り3問・能動発話、六欄の記憶術と復習導線。予約確認、同室延泊、迎車、面会延期、差額、変更日時の文字確認を区別。ḥāgiz、nafs、mumkin、itġayyar／ġayyar、ʔaggil、law、ha-、ʔabl ma、lamma を応用。全会話はカイロ口語の学習用架空作例。ノビーン語・コプト語・紅海沿岸の地域方言は混同しない。実際の宿・交通便・運賃・アクセス・面会日時・許可は断定しない。
- [エジプト観光考古省：متحف الغردقة の公式名称・展示の背景のみ（実際のアクセス・予約・料金の保証ではない）](https://egymonuments.gov.eg/ar/museums/hurghada-museum/)、[地名 الغردقة のエジプト出身話者録音（参照用、転載なし）](https://forvo.com/word/%D8%A7%D9%84%D8%BA%D8%B1%D8%AF%D9%82%D8%A9/)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 依頼する](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_27_p.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可を求める（warra の使用例も）](https://www.coelang.tufs.ac.jp/modules/ar-eg/dmod/class/en_30_p.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来（意志、予想）](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/instances/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件をつける](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_23.html)、[Zaza-Gain & Cabon：ḥagaz／ḥagz（予約する・予約）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=43)、[Zaza-Gain & Cabon：ʔōḍa（部屋）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=19)、[Zaza-Gain & Cabon：risāla（メッセージ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=71)、[Zaza-Gain & Cabon：ʔaʕad（滞在）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=147)、[Zaza-Gain & Cabon：fāḍi（空いている）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=137)、[Zaza-Gain & Cabon：funduʔ（ホテル）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=139)、[Zaza-Gain & Cabon：baʕat（送る）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=25)、[Zaza-Gain & Cabon：ʕinwān（住所）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=124)、[Zaza-Gain & Cabon：ġayyar／itġayyar（変える／変わる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[Zaza-Gain & Cabon：ʔaggil（延期する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=10)、[Zaza-Gain & Cabon：muʔābla（面会）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=142)、[Zaza-Gain & Cabon：maʕād（約束の時、異形 mīʕād）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=168)、[Zaza-Gain & Cabon：itʔakkid（確かめる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：farʔ（差）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=135) を照合した。観光考古省資料は博物館の名称と背景のみ。地名の録音掲載を参照したが母語発音を実聴確認したわけではない。既存口語辞書の項目と東外大教材の文型から独自の架空作例を作った。
- 新規20読み・40固有カイロ口語合成音声、合計4,602読み・9,182固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、13,405逐語項。旧70課・64会話・全音声キー完全一致。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、4段表示・単語クリック・聞き取り採点・復習・メニュー・学習記録・ゲーム回帰、全9,238 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による音声実聴校訂、本人端末での再生、現地個別規則は未確認。
- 累積71課・770表現・65会話・発音ラボ40、訪問編32課、旅行編19課、発掘編9課、ゲーム5拠点。次回は旅行編第20課（シナイ：訪問条件と帰路の事前確認）。その後はノビーン語調査用発話練習を継続。

### 2026-12-18 00:09 JST — 旅行編第20課：シナイで訪問条件と帰路の事前確認

- #lesson/71/0、#talk/65、#travellisten/71 を末尾に追加。12表現・架空の6往復、聞き取り3問・能動発話、六欄の記憶術と復習導線。修道院・図書館の訪問日時と許可証、ガイド、訪問条件、天候による予定変更、帰りの集合場所・時刻を別々に尋ねる。ʕāyiz、lāzim、mumkin、miḥtāg、law、yinfaʕ、ha-、liḥadd ma、ʔabl ma を応用。聖カタリナ修道院はギリシャ正教会の伝統でコプト正教会とは異なる。全会話は架空のカイロ口語作例で、シナイ諸方言・ノビーン語・コプト語・典礼ギリシャ語の実発話ではない。
- [UNESCO：聖カタリナ修道院のギリシャ正教会の伝統（訪問条件の保証ではない）](https://whc.unesco.org/en/list/954/)、[エジプト観光考古省：修道院の名称と背景](https://egymonuments.gov.eg/ar/archaeological-sites/saint-catherine-s-monastery)、[エジプト観光考古省：図書館の名称・背景（閲覧許可は別途確認）](https://egymonuments.gov.eg/ar/monuments/the-library-of-saint-catherine-s-monastery)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ mumkin の可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来（意志、予想）](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/instances/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件をつける](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_23.html)、[Zaza-Gain & Cabon：zār / yizūr（訪れる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=78)、[Zaza-Gain & Cabon：itʔakkid（確かめる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=14)、[Zaza-Gain & Cabon：mīʕād（日時）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=189)、[Zaza-Gain & Cabon：maktaba（図書館）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=152)、[Zaza-Gain & Cabon：taṣrīḥ（許可証）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=101)、[Zaza-Gain & Cabon：idāra（管理部門）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=65)、[Zaza-Gain & Cabon：gabal（山）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=34)、[Zaza-Gain & Cabon：ṭiliʕ / yiṭlaʕ（登る）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=110)、[Zaza-Gain & Cabon：moršed（ガイド）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=72)、[Zaza-Gain & Cabon：šarṭ / šurūṭ（条件）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=93)、[Zaza-Gain & Cabon：ḥāla（状態）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=53)、[Zaza-Gain & Cabon：ṭarīʔ（道）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=109)、[Zaza-Gain & Cabon：gaww（天候）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=40)、[Zaza-Gain & Cabon：itġayyar（変わる）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=131)、[Zaza-Gain & Cabon：nafaʕ / yinfaʕ（都合がよい）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=177)、[Zaza-Gain & Cabon：ʔaggil（延期する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=10)、[Zaza-Gain & Cabon：sawwāʔ（運転手）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=89)、[Zaza-Gain & Cabon：ittafaʔ（合意する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=190)、[Zaza-Gain & Cabon：rugūʕ（帰り）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=70)、[Zaza-Gain & Cabon：sāfir（旅行する）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=83)、[Zaza-Gain & Cabon：istanna（待つ）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=19) を照合した。公式資料は名称と背景のみ。訪問時刻・図書館閲覧・登山・交通便・運賃・道路状況・安全性・個別許可は未確認。地名は学習用の読み。口語辞書の項目と東外大教材の文型に基づく独自の架空作例。
- 新規24読み・48固有カイロ口語合成音声、合計4,626読み・9,230固有クリップ（男女2声、通常／低速0.68倍）、話者実録音10点、13,543逐語項。旧71課・65会話・全音声キー完全一致。build、validate、check-dialogues、check-course、check-arrows、check-voice、check-quest、4段表示・単語クリック・聞き取り採点・復習・メニュー・学習記録・ゲーム回帰、全9,286 MP3（旧未参照分を含む）とWAV10点の復号、JS構文・日本語フォント検査に合格。標準アラビア語への自動切替なし。母語話者による音声実聴校訂、本人端末での再生、現地個別規則は未確認。
- 累積72課・782表現・66会話・発音ラボ40、訪問編32課、旅行編20課、発掘編9課、ゲーム5拠点。旅行編の20課目標達成。次回はノビーン語調査用カイロ口語の発話練習（協力者の発音を聞き分け、語末子音が聞き取れない時に自然に確認する）を拡充する。

### 2026-12-18 01:04 JST — ��my��$z{-���jם��習12表現を組み直した６往復、[聞き取り３問](#diglisten/251)、４欄の台帳実習、日付を聞き返す発話練習を追加。番号と日付は架空。[ADSの画像記録指針](https://guides.archaeologydataservice.ac.uk/rasterimg/archivingrasterimages/)は背景資料で、欄の構成は教材独自。[写真](https://yaanieh.com/word/sura/)・[番号](https://yaanieh.com/word/raam/)・[日付](https://yaanieh.com/word/tarikh/)・[修正する](https://yaanieh.com/word/addil/)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)を参照。
- [調査編](#lesson/10/318)は日付のない控え２枚の同じ行を比べる３枚と選択練習を追加。訂正の反映と作成日・廃棄可否を分けた。[控え](https://yaanieh.com/word/nuskha/)の双数と[比べる](https://yaanieh.com/word/aran/)の一人称単複を練習。aʔārin・niʔārin の ق は声門閉鎖、[カイロ](https://yaanieh.com/word/el-qahira/)の q は口蓋垂音。ノビーン語調査に使うカイロ口語の作例で、ノビーン語の回答は補わない。
- 累計252課、3,211カード、246会話。訪問90課、旅行77課、発掘74課、調査３課、入門８課、発音47項目。追加15枚は既存文音声、応用２文は語ごとの順次再生で標準語に切り替えない。V8で旧データ保持、逐語４段、模擬学習記録、聞き取り、復習、台帳256通りとリセット、音声65キー各２声の参照先、応用２文の通常・低速・停止を模擬検査。実機試聴、母語話者の確認、応用２文の一続きの音声は未了。

### 2026-12-27 JST — 第289版・旅行78　イスマイリアで乗換時に鞄をどうするか尋ねる

- [旅行78](#lesson/252/0)で女性調査者が運転手に乗換場所を尋ねる。小さい鞄は手元に、大きい鞄は車から降ろしてもらう。次の車までの運搬は未確認なので、自分で持っていく必要があるか質問する。[６往復](#talk/246)に既習の12表現を再構成し、[聞き取り３問](#travellisten/252)、４欄の照合と発話練習を追加。[観光考古省](https://egymonuments.gov.eg/news/the-anniversary-of-the-ismailia-museum/)で博物館名を確認。経路・取扱いは架空。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)と[替える](https://yaanieh.com/word/ghayyar/)・[降ろす](https://yaanieh.com/word/nazzil/)・[乗る](https://yaanieh.com/word/rikib/)・[鞄](https://yaanieh.com/word/shanta/)を照合。[市場](https://yaanieh.com/word/su/)の語末の ʔ と[カイロ](https://yaanieh.com/word/el-qahira/)の q を区別。課内のカイロ７例は q を保持。
- [調査編](#lesson/10/321)に改行の違う控えを照合する３枚と図形の選択問題を追加。[同じ](https://yaanieh.com/word/nafs/)語が２度現れるとき、[前](https://yaanieh.com/word/abl/)と[後](https://yaanieh.com/word/baad/)の語を[比べる](https://yaanieh.com/word/aran/)相談を練習。ノビーン語調査で使うカイロ口語の教材用作例。図形は語の位置を示す記号で、ノビーン語の語形は補わない。
- 累計253課、3,226カード、247会話。訪問90課、旅行78課、発掘74課、調査３課、入門８課、発音47項目。追加15枚には既存の文音声を利用。応用２文は語ごとの順次再生で標準語への自動切替なし。V8で旧教材の保持、模擬学習記録、逐語４段、採点、復習、荷物の照合256通りとリセット、音声71キー各２声の参照先を検査。応用２文の通常・低速・停止を模擬再生で確認。実機試聴、母語話者の確認、応用２文の一続きの音声は未了。

### 2026-12-27 JST — 第290版・訪問91　欄外注は本文のどこを指す？

- [訪問91](#lesson/253/0)は第８葉裏の続き。欄外注の脇の印と、本文２行目の脇に見える不鮮明な印の対応を検討する。既習12表現による[６往復](#talk/247)、[聞き取り３問](#copticlisten/253)、模式図と４欄の調査票、同じ印が本文にもあるか尋ねる発話練習を追加。[聖タクラ教会の資料](https://st-takla.org/books/helmy-elkommos/biblical-criticism/new-testament/116.html)で余白と本文の区別を確認。[カンザス大学所蔵 MS C49 の解説](https://blogs.lib.ku.edu/spencer/manuscript-of-the-month-signs-in-the-margins-and-between-the-lines/)は対になる印の比較例で、コプト写本一般の規則とはしない。図・会話は架空で典礼文を含まない。[印](https://yaanieh.com/word/alama/)・[上](https://yaanieh.com/word/foo/)・[明瞭な](https://yaanieh.com/word/wadih/)を照合。fōʔ の語末と[カイロ](https://yaanieh.com/word/el-qahira/)の q を区別し、課内の地名７例は q を保持。
- [調査編](#lesson/10/324)は前後の語まで同じ２箇所を録音内で区別する３枚と時間軸を追加。[回](https://yaanieh.com/word/marra/)・[２回の用例](https://yaanieh.com/word/marraten-fi-l-yom/)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)を参照。回数・出現順・再度の依頼を聞き分ける。経過秒は架空で、音声は調査用カイロ口語のみ。ノビーン語の発話は補わない。
- 累計254課、3,241カード、248会話。訪問91課、旅行78課、発掘74課、調査３課、入門８課、発音47項目。追加15枚には既存文音声を利用。応用５文は語ごとの順次再生で標準語への切替なし。V8で旧教材の保持、模擬学習記録、逐語４段、聞き取り採点、復習、調査票256通りとリセット、音声77キー各２声の参照先を検査。応用５文の通常・低速・停止を模擬再生で確認。実機試聴、母語話者の確認、応用５文の一続きの音声は未了。

### 2026-12-27 JST — 第291版・発掘75　元写真は同じ９番。どこを拡大した？

- [発掘75](#lesson/254/0)は前課で訂正した写真９番に戻る。[６往復](#talk/248)と[聞き取り３問](#diglisten/254)、模式図の枠選び、応用８文を追加。写真の右半分にある印でも、物差しを基準にすると左になる例を作った。元画像の保存は[Archaeology Data Service](https://guides.archaeologydataservice.ac.uk/rasterimg/archivingrasterimages/)、画像内の矩形は[W3C](https://www.w3.org/TR/media-frags/#naming-space)を参照。資料と手順は架空。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で選択疑問の抑揚、Yaani Eh で[右](https://yaanieh.com/word/yimin/)・[左](https://yaanieh.com/word/shimal/)・[上](https://yaanieh.com/word/foo/)を照合。[番号](https://yaanieh.com/word/raam/)の見出しに対応する raʔam と練習形 raʔm、[カイロ](https://yaanieh.com/word/el-qahira/)の q を区別。
- [ノビーン語調査](#lesson/10/327)に３枚と応用３文。前回の２回目の箇所を例に、開始語・停止位置・前後の語を含める許可を別々に尋ねる。架空の時間軸で36〜39秒と36〜41秒を選び分ける。[どの](https://yaanieh.com/word/anhi/)・[語](https://yaanieh.com/word/kilma/)・[前](https://yaanieh.com/word/abl/)を照合。音声は調査に使うカイロ口語。ノビーン語の発話は含まない。
- 累計255課、3,256カード、249会話。訪問91課、発掘75課、旅行78課、調査３課、入門８課、発音47項目。追加15枚は既存の文音声を使う。V8で旧教材の一致、模擬学習記録、逐語４段、聞き取り採点・復習を検証。音声75キーの２声について個別ファイルと音声パック内の位置を確認。応用11文は単語音声の順次再生で、通常・低速と取消を模擬確認。標準語への切替なし。実機試聴、母語話者確認、応用11文の連続発話音声は未了。

### 2026-12-27 JST — 第292版・旅行79　ファイユームで人と車の待ち場所を分ける

- [旅行79](#lesson/255/0)は宿に戻る前の電話。[６往復](#talk/249)、[聞き取り３問](#travellisten/255)、見取図と応用８文を追加。入口の木で同行者と会い、銀行前の駐車場に向かう。人差し指を人、親指を車に見立て、astannā-k と istannā-ni の待つ相手を区別する。駐車場は図の設定で、音声で指定するのは銀行の前。[ミシガン大学](https://sites.lsa.umich.edu/karanis-collaboratory/um-excavations/)でカラニスの調査背景、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で選択疑問、Yaani Eh で[銀行](https://yaanieh.com/word/bank/)・[木](https://yaanieh.com/word/shagara/)・[運転手](https://yaanieh.com/word/sawwa/)を確認。sawwāʔ の語末と[カイロ](https://yaanieh.com/word/el-qahira/)の q を対照。地図、配車、会話は架空。
- [ノビーン語調査](#lesson/10/330)は３枚と応用４文。前回の36〜41秒の再生後、書き取りの可否を相談。39〜41秒の１語だけ許可された場面で、[語](https://yaanieh.com/word/kilma/)と[文](https://yaanieh.com/word/gumla/)を聞き分け、書く内容を尋ねる aktib と予定を示す haktib を使い分ける。東外大の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 現在形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/050.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を照合。ノビーン語の発話を創作せず、調査用のカイロ口語だけを再生する。
- 累計256課、3,271カード、250会話。旅行79課、訪問91課、発掘75課、調査３課、入門８課、発音47項目。追加15枚には既存の文音声を使用。V8で既存教材とIDの一致、模擬学習記録、逐語４段、採点、復習、地図の９通り×２順とリセットを検証。音声73キー各２声のファイルまたは音声パック内の範囲を確認。応用12文は単語音声の順次再生。通常・低速・取消を模擬確認し、標準語への切替なし。実機試聴、母語話者の確認、応用12文の一続きの音声は未了。

### 2026-12-27 JST — 第293版・訪問92　別の葉にも同じ印がある？

- [修道院の写本調査](#lesson/256/0)に６往復、聞き取り３問、応用８文を追加。架空の第８葉裏・第７葉裏を並べ、音声の「左側」と図から読める「左下」を分けて記録する。nafs（同じ）と zayy（～のような）を使い分け、形の類似から意味の一致を推定しない。[教皇庁写本センター会報](https://copticorthodox.church/wp-content/uploads/2026/11/PMC-Periodical-2026-12-December.pdf#page=8)で写本と欄外の語彙、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で選択疑問の抑揚、Yaani Eh で[印](https://yaanieh.com/word/alama/)・[同じ](https://yaanieh.com/word/nafs/)・[カイロ](https://yaanieh.com/word/el-qahira/)を照合。地名の q と waraʔa・fōʔ・farʔ の声門閉鎖を対照。図は創作で、典礼記号や実在の施設の規則を示さない。
- [ノビーン語調査](#lesson/10/333)に３枚と応用３文。39〜41秒の[１語](https://yaanieh.com/word/kilma/)について読み返し、１文字の訂正、控えの保管を別々に相談する。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を照合。調査者用のカイロ口語のみ。対象言語の回答は補わない。
- 累計257課、3,286カード、251会話。訪問92課、発掘75課、旅行79課、調査３課、入門８課、発音47項目。既存の文音声を15枚に使用し、応用11文は単語音声を連続再生。標準語への切替なし。V8で改訂前データとの一致、逐語４段、メニュー、採点・再挑戦、模擬学習記録、応用の通常・低速再生順を検証。78キー各２声のファイルまたはパック内の範囲を確認。実機試聴、母語話者による確認、応用の文単位の音声は未了。

### 2026-12-27 JST — 第294版・発掘76　同じ印を違う倍率で見比べる

- [写真台帳の６往復](#lesson/257/0)と[聞き取り３問](#diglisten/257)、応用８文を追加。架空の写真９番で印の位置を固定し、０〜10 cm の幅を手掛かりに表示倍率を判定する。左右を入れ替え、どちらが大きいかを声に出す。実物の長さと画面の倍率を分ける。[Historic England 記録マニュアル](https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/#page=170)をスケールと記録番号の参考にし、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 比較形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/041.html)で akbar min、Yaani Eh で[番号](https://yaanieh.com/word/raam/)と[カイロ](https://yaanieh.com/word/el-qahira/)の ق を照合。
- [調査の控え](#lesson/10/87)は既存の４枚（10-87〜90）のグロス、訳、発音、記憶術を校訂。訂正した１語をめぐる応用４文を追加。保管期限、返却時点、受取人、電子版を消す時点を聞き分ける。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、[imta](https://yaanieh.com/word/imta/)、[li-ḥadd の用例](https://www.ithacaboundlanguages.com/until-in-egyptian-arabic/)を照合。調査者用のカイロ口語で、ノビーン語の発話は補わない。
- 累計258課、3,298カード、252会話。発掘76課、旅行79課、訪問92課、調査３課、入門８課、発音47項目。追加12枚と校訂４枚には既存の文音声を使用。V8で既存ID・模擬学習記録、逐語４段、採点・再挑戦、復習、図の２配置×３択を検証。音声91キー各２声のファイルまたはパック内の範囲を確認。応用12文は単語音声の順次再生で、両声・通常と低速の再生順を模擬検査。標準語への切替なし。実機試聴、母語話者の確認、応用の一続きの音声は未了。

### 2026-12-27 JST — 第295版・旅行80　ベニ・スエフ駅で切符を選ぶ

- [旅行80](#lesson/258/0)に６往復、[聞き取り３問](#travellisten/258)、応用８文を追加。変更を相談する窓口、空席の確認中、変更後の乗り場で、何を提示できるかを選ぶ。切符の列車番号と画面のホーム番号を「手・目・足」で覚える。駅の手続き、便、券面、番号は架空。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、Yaani Eh の[切符](https://yaanieh.com/word/tazkara/)・[窓](https://yaanieh.com/word/shibbak/)を照合。応用７で[列車](https://yaanieh.com/word/atr/)の ʔ と[カイロ](https://yaanieh.com/word/el-qahira/)の q を一文で比較。
- [調査の期限変更](#lesson/10/336)に３枚と応用４文。訂正した１語の控えの期限を１月９日から７日に早める想定で、旧・新の復唱、紙の返却と電子版の削除、日付をメモする許可を区別。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 年月日](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/094.html)で日・月の順を確認。調査者が使うカイロ口語のみで、ノビーン語の実例や実在の人物の回答は含まない。
- 累計259課、3,313カード、253会話。旅行80課、訪問92課、発掘76課、調査３課、入門８課、発音47項目。追加15枚は既存の文音声、応用12文はカイロ口語の単語音声を順に再生。標準語への切替なし。V8で旧データ・IDの一致、模擬学習記録、逐語４段、採点、復習、切符の３段階×３択×２配置と再挑戦を検証。音声100キー各２声のファイルまたはパック内の範囲と、両声の通常・低速での応用再生順を確認。実機試聴、母語話者の確認、応用の文単位の音声は未了。

### 2026-12-27 JST — 第296版・訪問93　写真の枠と写本の縁を分ける

- [訪問93](#lesson/259/0)は第８葉裏の切り抜きと全体写真。印の点が一つしか見えない原因と、葉の損傷を判断できるかを分ける。模式図、６往復、[聞き取り３問](#copticlisten/259)、応用８文で、bāyna と wāḍḥa、文全体を受ける miš wāḍiḥ、waraʔa の ʔ と il-qāhira の q を復習。印は創作。[教会の写本センター会報](https://copticorthodox.church/wp-content/uploads/2026/11/PMC-Periodical-2026-12-December.pdf#page=5)と[IFLAの撮影指針](https://www.cultura.gob.es/en/dam/jcr%3A409f61d1-130e-4159-a788-3611f640597c/traduccion-directa-ingles.pdf#page=11)は背景資料。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[印](https://yaanieh.com/word/alama/)・[紙](https://yaanieh.com/word/waraa/)・[カイロ](https://yaanieh.com/word/el-qahira/)を照合。
- [調査編](#lesson/10/339)は１月７日の紙の返却と電子版の削除。通知の希望・方法・不要時の３枚を旧111・112・117の文音声で復習し、応用４文で手渡し済み、未削除、これから消す、削除済みを区別。[lissa](https://yaanieh.com/word/lissa/)と[手渡す用法の補助資料](https://en.wiktionary.org/wiki/سلم#Egyptian_Arabic)を確認。調査者のカイロ口語の作例のみ。ノビーン語の回答や実際の同意を含まない。
- 累計260課、3,328カード、254会話。訪問93課、発掘76課、旅行80課、調査３課、入門８課、発音47項目。追加15枚に既存の文音声を使用。V8で旧データ・ID、模擬学習記録、逐語４段、採点・再挑戦、復習導線を検査。音声85キー各２声のファイルまたはパック内範囲を照合。応用12文はカイロ口語の単語音声を順に再生し、２声×２速度の計48通りを模擬検査。標準語への切替なし。実機試聴、母語話者の確認、応用の文単位の音声は未了。

### 2026-12-27 JST — 第297版・発掘77　０が写らない物差しを読む

- [発掘77](#lesson/260/0)に[６往復](#talk/254)、[音で答える３問](#diglisten/260)、応用８文を追加。２枚の模式図で終点を８に固定し、５からなら３ cm、３からなら５ cm と答える。丸に触れて min、四角まで動かして li-ḥadd、指を離して il-farʔ。線の残存長と両端の読みを分けて記録する。[ハワイ大学の測定教材](https://crdg.hawaii.edu/developing-teacher-expertise-mathematics/modules/facilitator-resources/facilitator-geometric-measurement-resources/Session1/resources/s01_slides_1-per-page-2.pdf#page=30)、東京外国語大学の数詞[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 単独形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/088.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 名詞修飾形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/089.html)、[数・番号](https://yaanieh.com/word/raam/)を照合。単位付きの読みは本教材の会話例。図・数値は架空。
- [ノビーン語調査](#lesson/10/342)では完了通知を希望した場合の確認３枚と応用４文を追加。既存114～116の文音声を使い、[min ġēr](https://en.wiktionary.org/wiki/without#Translations) で省く情報と [bass](https://yaanieh.com/word/bass/) で限定する報告内容を対照。予備のコピーの削除を確認してから、削除対象を明示する。ノビーン語の発話や実際の通知を含まない調査者用のカイロ口語。
- 累計261課、3,343カード、255会話。発掘77課、訪問93課、旅行80課、調査３課、入門８課、発音47項目。第280～296版の差分も照合。既存の課・会話ID、模擬学習記録、逐語４段、聞き取り採点と再挑戦、復習導線を検査。ق を含む3,698例で表記の対応を機械点検。カイロの地名は連結時も q。追加15枚は既存音声、応用12文はカイロ口語の単語音声を順に再生。両版で8,749項目の音声IDが一致。今回の77項目を２声分確認し、応用は通常と低速の再生順を模擬検査。標準語への切替なし。実機試聴、母語話者の確認、応用の一続きの文音声は未了。

### 2026-12-27 JST — 第298版・旅行81　ミニヤからベニハサンへ

- [旅行81](#lesson/261/0)の[６往復](#talk/255)で車の依頼、降車、見学後の合流、車の色、帰りの時刻を確認する。[聞き取り３問](#travellisten/261)と応用８文を追加。両手で降車と合流を分け、ha-ti-nazzil-na の目的語と ha-n-itʔābil の主語を指で示す。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 接尾代名詞目的語](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/068.html)、[観光考古省の地名表記](https://egymonuments.gov.eg/ar/archaeological-sites/beni-hasan)を照合。乗降場所・車・時刻は架空。上エジプト方言の記録を含まない。
- [ノビーン語調査](#lesson/10/345)は元録音の扱いを保留する３枚と応用４文。控えの削除済みと元録音の未決を付箋で区別。aḫallīh と amsaḥu の目的語、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問の抑揚](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)を復習。[dilwaʔti](https://yaanieh.com/word/dilwaqti/) と nitʔābil の ʔ は声門閉鎖。[il-qāhira](https://yaanieh.com/word/el-qahira/) の q と対比。双方の台詞はカイロ口語の教材用作例で、ノビーン語の実例・実際の同意や処理を含まない。
- 累計262課、3,358カード、256会話。旅行81課、訪問93課、発掘77課、調査３課、入門８課、発音47項目。旧データ・ID、模擬学習記録、逐語４段、両速度、採点・再挑戦、メニューと復習リンクを検査。追加15枚は既存のカイロ口語の文音声を使用。関連63項目の２声分は両版の音声IDとファイルまたは格納範囲を照合し、応用12文は単語音声の再生順を２声×２速度で模擬検査。標準語への切替なし。実機試聴、母語話者の確認、応用の通し音声は未了。

### 2026-12-27 JST — 第299版・訪問94　第８葉裏の別画像を頼む

- [訪問94](#lesson/262/0)に[６往復](#talk/256)、[聞き取り３問](#copticlisten/262)、応用８文を追加。第８葉裏（8v）の同じ箇所を鮮明さだけ変えた模式図で比較。ṣūra tānya（もう１枚）と ṣūra awḍaḥ（より鮮明な１枚）、bāyin aktar（もっとよく見える）を使い分け、画像の有無、閲覧、複製の送付を別々に確認する。作例と図は架空。コプト語資料の実例や現地の閲覧規則を示すものではない。
- [コプト正教会の写本センター記事](https://copticorthodox.church/2026/05/22/%D9%82%D8%AF%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D8%A7-%D8%AA%D9%88%D8%A7%D8%B6%D8%B1%D9%88%D8%B3-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D9%8A%D9%81%D8%AA%D8%AA%D8%AD-%D8%A7%D9%84%D9%85-4/)は写本・デジタル化の用語、[Harvard MediManus](https://medimanus.chs.harvard.edu/app/en/the-fundamentals) は葉番号と表裏の略記、東京外国語大学は[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 比較形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/041.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を照合。[waraʔa](https://yaanieh.com/word/waraa-leaf/) の ق は声門閉鎖。カイロの地名に残す q と対比。
- [ノビーン語調査](#lesson/10/348)では再相談の日と元録音の保管期限を区別する３枚、応用４文を追加。[imta](https://yaanieh.com/word/imta/) と [li-ḥadd](https://yaanieh.com/word/lihadd/) imta を「吹き出し」と「鍵」の２欄に書き分ける。協力者役を含め全てカイロ口語の作例で、ノビーン語の回答や実際の同意を含まない。
- 累計263課、3,373カード、257会話。訪問94課、発掘77課、旅行81課、調査３課、入門８課、発音47項目。既存ID・模擬学習記録、メニュー・復習導線、採点・再挑戦、追加115語分の逐語４段を検査。関連81項目の男女２声で両版の音声IDとファイルまたは収録範囲を照合。15枚は既存の文音声を使用し、応用12文は単語音声の順次再生を２声・２速度で模擬検査。標準語への自動切替なし。実機試聴・母語話者による確認・応用の通し音声は未了。

### 2026-12-27 JST — 第300版・発掘78　物差しの数字が読めないとき

- [発掘78](#lesson/263/0)に写真９番の[６往復](#talk/257)、[聞き取り３問](#diglisten/263)、応用８文を追加。Ａ・Ｂの模式図と台帳の３欄で、写真番号・未確定の長さ・備考を区別する。枠との傾きだけでは奥行きは不明。数字の判読を保留し、再撮影を担当者に相談する。別角度の接写と計測用の正面写真を区別。全て架空の作例。
- [BAJR](https://www.bajr.org/wp-content/uploads/2024/08/Photography-for-Archaeologists-2024.pdf#page=10) と [ICOM CIDOC](https://cidoc.mini.icom.museum/wp-content/uploads/sites/6/2020/03/CIDOC_Fact_Sheet_No_3_-_Recommendations_for_identity_photographs.pdf#page=1) で尺度の向き・位置を照合。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 禁止](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/053.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 状態の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と照合。raʔm、ʔabl の [ʔ] と il-qāhira の [q] を復習。
- [ノビーン語調査](#lesson/10/351)に独立した電話２件の３枚と応用４文を追加。yōm tāni は別の日、ma tikallimnīš tāni は電話を繰り返さないでという依頼。調査者の返答は [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ miš ＋未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)。全て調査用のカイロ口語で、ノビーン語や実際の同意記録は含まない。
- 累計264課、3,388カード、258会話。訪問94課、発掘78課、旅行81課、調査３課、入門８課、発音47項目。旧ID・模擬記録、メニュー・復習、採点・再挑戦、追加延べ114語の逐語４段を検査。関連75項目の男女２声の音声IDと収録先を照合。15枚は既存の文音声、応用12文は単語音声の順次再生。通常・低速、標準語へ自動切替なし。実機試聴、母語話者の確認、応用の通し音声は未了。

### 2026-12-27 JST — 第301版・旅行82　アシュートの宿で２個の鞄を受け取る

- [旅行82](#lesson/264/0)に[６往復](#talk/258)、[聞き取り３問](#travellisten/264)、応用８文を追加。預かり証１枚で２個を引き取る架空の場面。３組の図で「番号が合うが１個足りない」「２個あるが一方の番号が違う」「両方合う」を判定する。全員カイロ口語。上エジプトの方言や実在の宿の規則は扱わない。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 双数形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/029.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 接尾代名詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/023.html)で šanṭitēn と raʔmaha を確認。紙の札を指す waraʔa と後ろを指す wara を対比し、[番号の声門閉鎖](https://yaanieh.com/word/raam/)と[カイロの q](https://yaanieh.com/word/el-qahira/)を復習。
- [ノビーン語調査](#lesson/10/354)に２組の電話４枚と応用４文を追加。協力者の hakallimak と kallimni で、調査者が待つ場合と電話を頼まれた場合を聞き分ける。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 目的語の接尾代名詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/068.html)を照合。全て調査用カイロ口語の作例でノビーン語の回答や実際の合意を含まない。
- 累計265課、3,404カード、259会話。旅行82課、訪問94課、発掘78課、調査３課、入門８課、発音47項目。既存ID・模擬記録、メニュー、採点・再挑戦、追加延べ88語の４段表示を検査。関連71項目の男女２声で両版の音声IDと収録先を照合。16枚は既存の文音声、応用12文は単語音声を順に再生。通常・低速を確認し標準語への自動切替なし。実機試聴、母語話者の確認、応用の通し音声は未了。

### 2026-12-28 JST — 第302版・訪問95　第８葉裏の短い線

- [訪問95](#lesson/265/0)に[６往復](#talk/259)、[聞き取り３問](#copticlisten/265)、応用８文を追加。架空の写本の模式図で短い線と直下の行を比較する。画像で見える色の差から後筆や別筆と断定せず、まず位置を記す。本文に属するか、いつ誰が書いたかを分けて尋ねる。
- [コプト正教会の写本センター記事](https://copticorthodox.church/2026/05/22/%D9%82%D8%AF%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D8%A7-%D8%AA%D9%88%D8%A7%D8%B6%D8%B1%D9%88%D8%B3-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D9%8A%D9%81%D8%AA%D8%AA%D8%AD-%D8%A7%D9%84%D9%85-4/)で用語、[TEI P5](https://tei-c.org/release/doc/tei-p5-doc/ja/html/MS.html)で筆跡と加筆の記述を照合。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 東京外大の形容詞の女性形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/039.html)を基に、印に対応する wāḍḥa と形に対応する wāḍiḥ を対比。[lissa](https://yaanieh.com/word/lissa/) に否定を続けて判断を保留する。niʔārin の声門閉鎖と[カイロの q](https://yaanieh.com/word/el-qahira/)を復習。
- [ノビーン語調査](#lesson/10/358)に電話２組４枚と応用４文を追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件](https://coelang.tufs.ac.jp/mt/ar-eg/dmod/class/ja_23.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 動詞の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)を照合。law ana ma raddētš で電話に出なかった人を明示し、誰がいつかけ直すかを復唱する。調査用のカイロ口語の作例で、ノビーン語の発話や実在の人の約束は含まない。
- 累計266課、3,420カード、260会話。旅行82課、訪問95課、発掘78課、調査３課、入門８課、発音47項目。既存ID・模擬記録、メニュー、採点・再挑戦、追加延べ121語の４段表示を検査。関連87項目の男女２声で両版の音声IDと収録先を照合。16枚は既存の文音声、応用12文は単語音声を順に再生。通常・低速の制御を確認し、標準語への自動切替なし。実機試聴、母語話者の確認、応用の通し音声は未了。

### 2026-12-28 JST — 第303版・発掘79　元写真と２枚の再撮影

- [発掘79](#lesson/266/0)に[６往復](#talk/260)、[聞き取り３問](#diglisten/266)、応用８文と模式図を追加。前課の９番を残し、正面の12番と別角度の接写15番を聞き分ける。[ADSの写真記録指針](https://archaeologydataservice.ac.uk/arches/Wiki.jsp?page=Standards+for+archaeological+archives)と[調査報告 §2.11](https://archaeologydataservice.ac.uk/archiveDS/archiveDownload?t=arch-888-1%2Fdissemination%2Feddennis1-519663_215341.pdf#page=10)で写真番号・対象・方向の扱いを確認。図と番号は教材用の作例。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 東京外大の11〜19](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/090.html)を参照し、番号・枚数・双数を整理。[raʔm](https://yaanieh.com/word/raam/) の声門閉鎖と[カイロ](https://yaanieh.com/word/el-qahira/)の q、再撮影の tāni と別角度の tānya を対比。
- [ノビーン語調査](#lesson/10/166)は伝言の既存５枚（166〜170）を同じIDで校訂。新しい応用６文のうち２文を協力者の返答として聞き分ける。「伝言なし」と「調査者の名前だけ」を分け、ismak を ismi に変えて復唱。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_23.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可・依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を照合。調査用のカイロ口語で、ノビーン語の回答や実際の合意は含まない。
- 累計267課、3,432カード、261会話。旅行82課、訪問95課、発掘79課、調査３課、入門８課、発音47項目。既存IDと模擬記録、メニュー、採点・再挑戦、追加・校訂した延べ119語の４段表示を検査。81項目の男女２声で両版の音声IDと収録先を照合。会話カードは既存の文音声、応用14文は単語音声を順に再生。通常・低速の制御を確認。標準語への自動切替なし。実機試聴、母語話者の確認、応用の通し音声は未了。

### 2026-12-28 JST — 第304版・旅行83　ソハーグで２人の降車場所を伝える

- [旅行83](#lesson/267/0)に[６往復](#talk/261)、[聞き取り３問](#travellisten/267)、応用６文を追加。アビドスからの帰りに駅前で降りる人、ホテルまで行く同僚、大きい鞄と小さい鞄を図で追う。anzil「私が降りる」と anazzil「私が降ろす」を聞き分けて役を交替する。[DLI Egyptian Arabic 第３部](https://fsi-languages.yojik.eu/languages/DLI/Arabic-Egyptian/Books/Mod%2003.pdf#page=90)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 東京外大の未来表現](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、[ʔuddām](https://yaanieh.com/word/uddam/) と [il-qāhira](https://yaanieh.com/word/el-qahira/) の読みを参照。[エジプト観光考古省](https://egymonuments.gov.eg/ar/news/completion-of-the-restoration-of-a-chapel-dedicated-to-the-god-amun-ra-in-the-temple-of-seti-i-at-abydos/)で地名を確認。経路は架空。上エジプトの地域語や実在の交通案内は扱わない。
- [ノビーン語調査](#lesson/10/362)に電話の取り次ぎ６枚と応用２文。本人以外が出たとき、調査内容を伏せたまま待つか、自分からかけ直すかを確認する。[3-Minute Egyptian Arabic 第25課](https://d2fahduf2624mg.cloudfront.net/pre_purchase_docs/BK_INNO_000563/2020-06-23-08-51-53/bk_inno_000563.pdf#page=117)の電話表現と[インディアナ大学の電話応対教材](https://pragmatics.indiana.edu/performingpragmatics/phone_etiquette.html)を参照。全て調査に使うカイロ口語の作例。ノビーン語資料や実際の発言は含まない。
- 応用の既存180文のうち178文と今回の８文に通し音声を追加。既収録２文を含む全188文で、文全体と単語の順次再生を通常・低速で選べる。カイロ口語の男女２声で新規428本を生成・デコード。標準語への自動切替なし。両版の音声IDと収録先を照合。実機試聴と母語話者による発音の確認は未了。
- 累計268課、3,450カード、262会話。旅行83課、訪問95課、発掘79課、調査３課、入門８課、発音47項目。既存ID・模擬記録、メニュー、採点・再挑戦、追加延べ82語の４段表示を検査。

### 2026-12-28 JST — 第305版・訪問96　第８葉裏の観察メモと校訂案

- [訪問96](#lesson/268/0)で[６往復](#talk/262)、[聞き取り３問](#copticlisten/268)、２欄の模式図と応用４文を追加。２行目の右の短い線を記述し、文字かもしれないという案を別欄に残す。疑問符は練習用メモの記号。[TEI P5 の unclear](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-unclear.html) と [supplied](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-supplied.html) で不確かな転写と校訂者による補いの区別を確認。[コプト正教会の写本センター紹介](https://copticorthodox.church/2026/05/22/%D9%82%D8%AF%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D8%A7-%D8%AA%D9%88%D8%A7%D8%B6%D8%B1%D9%88%D8%B3-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D9%8A%D9%81%D8%AA%D8%AA%D8%AD-%D8%A7%D9%84%D9%85-4/)を用語の参照に限り、実在の施設の規則・人物の発言やコプト語本文は用いない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 東京外大の関係節](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html)から「私に見えているもの」を表す illi の使い方を確認。冠詞の有無による「２番目の欄」と「別の欄」、[提案](https://www.ithacaboundlanguages.com/suggestion-suggestions-nouns-in-egyptian-arabic/)の iqtirāḥ と ʔirāya の ق を対比。
- [ノビーン語調査](#lesson/10/368)は本人に電話が代わった後の６枚と応用２文。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 東京外大の予定を述べる会話](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_10.html)と[インディアナ大学の電話応対教材](https://pragmatics.indiana.edu/performingpragmatics/phone_etiquette.html)を参照。今話せるか、別の時間はいつかを聞き、翌朝９時の折り返しを確認する。カイロ口語の作例で、ノビーン語の語形や調査への同意を想定しない。
- 累計269課、3,468カード、263会話。訪問96課、発掘79課、旅行83課、調査３課、入門８課、発音47項目。応用194文。今回追加した延べ83語の４段表示、メニュー、聞き取りの採点・再挑戦、旧IDと模擬学習記録を検査。男女２声で54本の合成音声を追加・デコード。両版の音声ID、通常・低速再生を確認。標準語への自動切替なし。実機試聴・母語話者の確認は未了。

### 2026-12-28 JST — 第306版・発掘80　目盛りの位置と長さを区別する

- [発掘80](#lesson/269/0)に[６往復](#talk/263)、[聞き取り３問](#diglisten/269)、２枚の模式図、選択問題と応用４文を追加。物差しと線が同じ平面にある正面写真12番で、２と５の間の３区間を数える。接写15番では同じ印を確認するにとどめ、単独で実寸を出さない。[BAJRの考古写真教材](https://www.bajr.org/wp-content/uploads/2024/08/Photography-for-Archaeologists-2024.pdf#page=10)と[Getty の Introduction to Object ID](https://d2aohiyo3d3idm.cloudfront.net/publications/virtuallibrary/0892365722.pdf#page=53)でスケールの置き方を照合。写真番号・寸法は教材用の設定。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/088.html)で単独の数と名詞修飾用の形を比較。番号 [raʔm](https://yaanieh.com/word/raam/)・測る aʔīs の声門閉鎖と、地名 [il-qāhira](https://yaanieh.com/word/el-qahira/) の q を区別。
- [ノビーン語調査](#lesson/10/374)は朝９時の折り返し６枚と応用４文。「１分だけ」と「１時間後」を聞き分け、１問だけ聞くか延期するかを相談し、10時にかけ直す。[インディアナ大学の電話応対](https://pragmatics.indiana.edu/performingpragmatics/phone_etiquette.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を参照。調査連絡のカイロ口語の作例で、ノビーン語の語形や録音への同意は含まない。
- 累計270課、3,486カード、264会話。発掘80課、旅行83課、訪問96課、調査３課、入門８課、発音47項目。応用202文。延べ101語の４段表示、旧ID・模擬記録、メニュー、採点と再挑戦を検査。男女２声の合成音声58本を追加・デコードし、両版で同一の音声と通常・低速の制御を確認。標準語への自動切替なし。実機試聴と母語話者による発音確認は未了。

### 2026-12-28 JST — 第307版・旅行84　ケナで集合場所の変更を復唱する

- [旅行84](#lesson/270/0)に[電話６往復](#talk/264)、[聞き取り３問](#travellisten/270)、位置を選ぶ図と応用４文を追加。デンデラへ向かう前に、旧集合場所の駅、目印の薬局、集合する銀行入口を区別して時刻も復唱する。場所と時刻は架空。[観光考古省](https://egymonuments.gov.eg/ar/news/the-ministry-of-tourism-and-antiquities-completes-the-second-phase-of-the-restoration-and-developing-project-at-the-dendera-temple-in-qena/)で地名の綴り、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 会話10](https://www.coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_10.html)で待ち合わせ、時刻と nitʔābil・ʔuddām の声門閉鎖、[Yaani Eh](https://yaanieh.com/word/gamb/)で隣、[An Arabist’s Guide](https://www.danielpipes.org/books/an-arabists-guide-to-egyptian-colloquial.pdf#page=54)で badal の後に置く名詞を照合。地名 [il-qāhira](https://yaanieh.com/word/el-qahira/) の q も復習。ケナは既習のカイロ口語の転写を継承し、上エジプトの現地形は扱わない。
- [ノビーン語調査](#lesson/10/380)に10時の電話６枚と応用４文を追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を参照。「５分ある」と言われた後に質問の可否を聞き、日程に話を絞る希望を尊重する。調査連絡のカイロ口語の作例で、ノビーン語の発話や録音の許可は含まない。
- 累計271課、3,504カード、265会話。旅行84課、訪問96課、発掘80課、調査３課、入門８課、発音47項目。応用210文。新規延べ105語の４段表示、既存3,486カードと264会話、模擬学習記録、メニュー、聞き取りの採点と再挑戦を検証。カイロ口語の合成音声58本を追加してデコード。通常・低速、男女２声、標準語への自動切替なし。実機での試聴と母語話者の発音評価は未了。

### 2026-12-28 JST — 第308版・訪問97　写本の異読と紙の欠損

- [訪問97](#lesson/271/0)に[６往復](#talk/265)、[聞き取り３問](#copticlisten/271)、２写本の模式図と選択問題、応用４文を追加。第８葉裏の短い線の読みは保留。Ａの２行目とＢの３行目を対応させ、２語目の異読と、Ｂの行末で紙が失われた箇所を分ける。Ａから推測した文字をＢで確認済みとしない。[TEI P5 の rdg](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-rdg.html) と [gap](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-gap.html) を参照。転写を省く理由には判読不能などもあるため、空欄だけで紙の欠損を判断しない。[コプト正教会の写本センター紹介](https://copticorthodox.church/2026/05/22/%D9%82%D8%AF%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D8%A7-%D8%AA%D9%88%D8%A7%D8%B6%D8%B1%D9%88%D8%B3-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D9%8A%D9%81%D8%AA%D8%AA%D8%AD-%D8%A7%D9%84%D9%85-4/)は写本関連の語彙の照合に使用。図は架空の記号で、コプト語の本文や実際の施設の利用規則は含めない。ʔirāya・nāʔiṣ・waraʔa の声門閉鎖と [il-qāhira](https://yaanieh.com/word/el-qahira/) の q を復習。
- [ノビーン語調査](#lesson/10/386)は10時の電話の続き６枚と応用４文。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 会話10](https://www.coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_10.html)、[Yaani Eh の baʕd bukra](https://yaanieh.com/word/baad-bukra/)を照合。明日とあさってが難しければ日程は保留とし、誰から連絡するか確かめる。fāḍi は欄と人の両方に応用。調査連絡のカイロ口語で、ノビーン語の発話や調査・録音への同意は含まない。
- 累計272課、3,522カード、266会話。訪問97課、発掘80課、旅行84課、調査３課、入門８課、発音47項目。応用218文。追加分の延べ107語の４段表示、既存3,504カード・265会話の保持、模擬記録、メニュー、採点と再挑戦を検証。カイロ口語の男女２声の合成音声54本を追加しデコード。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第309版・発掘81　写真の概算と現物の実測

- [発掘81](#lesson/272/0)は写真12番の横線を追う12枚・[６往復](#talk/266)・[聞き取り３問](#diglisten/272)・応用４文。写真の約３ cm と現物の32 mm を別欄に記す。数値と単位は [Collections Trust](https://collectionstrust.org.uk/resource/dimension-value/) と [Spectrum 4](https://collectionstrust.org.uk/wp-content/uploads/2016/11/spectrum_4_appendix_1_02.pdf#page=74) を参照。２欄の台帳と測定値は架空の練習例。測定者と記入者を分け、換算しても概数に「約」を残す。
- [Yaani Eh の動詞](https://yaanieh.com/word/aas/)と[名詞](https://yaanieh.com/word/qiyas/)で ʔās・ʔist・aʔīs と ʔiyās を照合し、[il-qāhira](https://yaanieh.com/word/el-qahira/) の q と区別。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/091.html)と[32の用例](https://www.ithacaboundlanguages.com/thirty-two-32-in-egyptian-arabic/)で、23と32を一の位から聞く練習を追加。
- [ノビーン語調査の折り返し](#lesson/10/392)に６枚と応用４文。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/094.html)、Yaani Eh の[木曜](https://yaanieh.com/word/el-khamis/)と[正午](https://yaanieh.com/word/duhr/)を照合。曜日と午前・午後を聞き返し、木曜午後３時を復唱。面談日時の合意と調査参加・録音への同意は別。全て連絡用のカイロ口語作例で、ノビーン語の発話は含めない。
- 累計273課、3,540カード、267会話。訪問97課、発掘81課、旅行84課、調査３課、入門８課、発音47項目、応用226文。追加分の延べ110語の４段表示、既存3,522カード・266会話の保持、メニュー、採点・再挑戦と模擬学習記録を検証。カイロ口語の男女２声で合成音声50本を追加し全音声をデコード。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第310版・旅行85　ルクソールで降りる岸と迎えの岸を分ける

- [旅行85](#lesson/273/0)は東岸の車内での[６往復](#talk/267)・12枚、[聞き取り３問](#travellisten/273)、両岸の図、応用４文。左右の手を両岸に見立て、東岸の降車地点、西岸で待つ別の運転手、売店の前と裏を区別する。[観光・考古省](https://egymonuments.gov.eg/ar/events/the-tomb-of-neferhotep/)は西岸の呼称のみ参照。交通・目印・手配は架空で、上エジプト方言や実際の経路を示さない。
- Yaani Eh の[降りる](https://yaanieh.com/word/anzil-fen/)、[渡る](https://yaanieh.com/word/adda/)、[待つ](https://yaanieh.com/word/istanna/)、[東の](https://yaanieh.com/word/sharqi/)、[西の](https://yaanieh.com/word/gharbi/)、[運転手](https://yaanieh.com/word/sawwa/)、[売店](https://yaanieh.com/word/kushk/)を照合。šarqi の q と sawwāʔ の声門閉鎖、kušk の語末子音を練習する。
- [ノビーン語調査](#lesson/10/398)に木曜午後３時の面談場所を決める６枚と応用４文。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 状況語](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/084.html)と Yaani Eh の[中](https://yaanieh.com/word/guwwa/)、[前](https://yaanieh.com/word/uddam/)、[入口](https://yaanieh.com/word/madkhal/)、[図書館](https://yaanieh.com/word/maktaba/)を参照。図書館の中と入口前を聞き分け、hastannāk と旅行編の hayistannāk で待つ人を替える。連絡用のカイロ口語作例。ノビーン語の発話や調査・録音への同意は含まない。
- 累計274課、3,558カード、268会話。訪問97課、発掘81課、旅行85課、調査３課、入門８課、発音47項目、応用234文。追加分の延べ101語の４段表示、既存3,540カード・267会話の保持、メニュー、採点・再挑戦、模擬学習記録を検証。カイロ口語の男女２声で合成音声74本を追加。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第311版・訪問98　写本Ｂの行末を何字分と見積もるか

- [訪問98](#lesson/274/0)では訪問97で保留したＢ３行目を再検討。[担当者と６往復](#talk/268)・12枚、字幅を比べる図、[聞き取り３問](#copticlisten/274)、応用４文。上下の行の同じ幅に広い字が２字、細い字が３字入る架空の例で、推定の範囲、根拠、転写本文を分けた。[EpiDoc](https://epidoc.stoa.org/gl/latest/trans-lostcharapprox.html)で概数と範囲の記述を確認。行末や字幅の条件が合わなければ字数を保留する。訪問97の[コプト正教会の写本センター紹介](https://copticorthodox.church/2026/05/22/%D9%82%D8%AF%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D8%A7-%D8%AA%D9%88%D8%A7%D8%B6%D8%B1%D9%88%D8%B3-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A-%D9%8A%D9%81%D8%AA%D8%AA%D8%AD-%D8%A7%D9%84%D9%85-4/)は写本の用語に限って参照。コプト語本文や実際の施設規則は示さない。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞の２](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/087.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ ３〜10の名詞修飾形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/089.html)、Yaani Eh の[文字](https://yaanieh.com/word/harf/)・[比べる](https://yaanieh.com/word/aran/)・[知る](https://yaanieh.com/word/irif/)・[およそ](https://yaanieh.com/word/taqriban/)を照合。ḥarfēn と talat ḥurūf、ʔārin の ʔ と地名 il-qāhira の q を練習。
- [ノビーン語調査の待ち合わせ](#lesson/10/404)に６枚と応用４文。[入口](https://yaanieh.com/word/madkhal/)・[どの](https://yaanieh.com/word/anhi/)・[隣](https://yaanieh.com/word/gamb/)・[前](https://yaanieh.com/word/uddam/)を照合。入口二つから銀行の隣の方を選び、待つ位置を復唱する。連絡に使う架空のカイロ口語会話で、ノビーン語の発話や調査・録音の同意は含まない。
- 累計275課、3,576カード、269会話。訪問98課、発掘81課、旅行85課、調査３課、入門８課、発音47項目、応用242文。追加分の延べ106語の４段表示、既存3,558カード・268会話の保持、メニュー、採点・再挑戦、模擬学習記録を検証。カイロ口語の男女２声で合成音声52本を追加。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第312版・発掘82　同じ２点を測り直す

- [発掘82](#lesson/275/0)に12枚、[６往復](#talk/269)、[聞き取り３問](#diglisten/275)、応用４文を追加。写真12番の横線を現物で再測定する架空の会話。模式図でＡとＢを指して枝Ｃを除く。前回32 mm と今回31 mm は両方残し、差の原因は保留。写真からの概算は別に扱う。[Collections Trust](https://collectionstrust.org.uk/resource/dimension-value/) は寸法の数値の定義を参照。記入欄は練習用。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 動詞否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 20〜90](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/091.html)、[31の語順](https://www.ithacaboundlanguages.com/thirty-one-31-in-egyptian-arabic/)、Yaani Eh の[測る](https://yaanieh.com/word/aas/)・[もう一度](https://yaanieh.com/word/tani/)・[消す](https://yaanieh.com/word/masah/)を照合。niʔīs の ق、禁止 ma timsaḥš と過去の否定 ma masaḥtiš を練習。
- [ノビーン語調査の合流後](#lesson/10/410)に６枚、応用４文。図書館の入口から移る提案を受け、ここで２分だけ話すと決める。[騒音](https://yaanieh.com/word/dawsha/)・[静かな](https://yaanieh.com/word/hadi/)・[行く](https://yaanieh.com/word/rah/)・[話す](https://yaanieh.com/word/itkallim/)を照合。連絡用のカイロ口語作例。ノビーン語の発話、調査参加や録音の同意は含まない。
- 累計276課、3,594カード、270会話。訪問98課、発掘82課、旅行85課、調査３課、入門８課、発音47項目、応用250文。追加分の延べ97語の４段表示、既存3,576カード・269会話の保持、メニュー、採点・再挑戦、模擬学習記録を検証。カイロ口語の男女２声で合成音声70本を追加。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第313版・旅行86　エドフで乗り継ぎ、コムオンボで降りる

- [旅行86](#lesson/276/0)に12枚、[６往復](#talk/270)、[聞き取り３問](#travellisten/276)、応用４文を追加。「降りる、乗る、降りる」を手で示し、市場前・向かいの薬局前・銀行前を図で復習する。[エジプト観光・考古省](https://egymonuments.gov.eg/ar/archaeological-sites/aswan)は地名の確認に使用。車の手配と乗降地点は架空。カイロ口語の練習で、上エジプト方言や実際の経路を示さない。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、Yaani Eh の[降りる](https://yaanieh.com/word/nizil/)・[乗る](https://yaanieh.com/word/rikib/)・[どこから](https://yaanieh.com/word/minen/)・[向かい](https://yaanieh.com/word/usad/)・[市場](https://yaanieh.com/word/su/)・[薬局](https://yaanieh.com/word/saydaliyya/)を照合。arkab と harkab、ʔuṣād の語頭と sūʔ の語末に現れる ق の [ʔ]、ṣ と s、冠詞の同化を練習。
- [ノビーン語調査の訪問目的](#lesson/10/416)に６枚と応用４文。[説明する](https://yaanieh.com/word/sharah/)・[研究](https://yaanieh.com/word/bahs/)・[答える](https://yaanieh.com/word/radd/)・[ご自由に](https://yaanieh.com/word/birahtak/)・[考える](https://yaanieh.com/word/fakkar/)を照合。説明を聞く了承と参加の判断を分け、考える時間を尊重する。連絡用の架空のカイロ口語会話で、ノビーン語の発話や録音許可は含まない。
- 累計277課、3,612カード、271会話。訪問98課、発掘82課、旅行86課、調査３課、入門８課、発音47項目、応用258文。新規延べ111語の４段表示、既存3,594カード・270会話の保持、メニュー、採点・再挑戦、模擬学習記録を検証。カイロ口語の男女２声で合成音声66本を追加。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第314版・訪問99　写本Ｂの行末を別画像で見直す

- [訪問99](#lesson/277/0)に12枚、[６往復](#talk/271)、[聞き取り３問](#copticlisten/277)、応用４文を追加。同じ紙葉の５行目に余白が見える模式図を用意。２行目と４行目から見積もった「２〜３字分」は行末がそろう場合の幅。３行目の紙は欠けても、そこに文字があったかは判断できず、旧メモに保留の理由を追記する。
- [コプト正教会の修道院資料](https://copticorthodox.church/monasteries/%D8%AF%D9%8A%D8%B1-%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D8%B3%D8%A9-%D8%A7%D9%84%D8%B9%D8%B0%D8%B1%D8%A7%D8%A1-%D9%85%D8%B1%D9%8A%D9%85-%D8%A7%D9%84%D9%85%D8%AD%D8%B1%D9%82/)で写本と書写者の用語を確認。[TEI の空白](https://tei-c.org/Vault/P5/current/doc/tei-p5-doc/en/html/ref-space.html)と[EpiDoc の欠損字数不明](https://epidoc.stoa.org/gl/latest/trans-lostcharunknown.html)を区別。[空いた](https://yaanieh.com/word/fadi/)・[切れた](https://yaanieh.com/word/matu/)・[明瞭な](https://yaanieh.com/word/wadih/)・[数](https://yaanieh.com/word/adad/)を照合。資料も会話も架空で、実際の施設の規則やコプト語の本文は扱わない。
- [ノビーン語調査](#lesson/10/422)に６枚と応用４文。[待つ](https://yaanieh.com/word/istanna/)・[電話する](https://yaanieh.com/word/ittasal/)・[断る表現](https://yaanieh.com/word/balash/)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)を照合。相手からの条件付きの連絡を約束と取り違えず会話を終える。連絡用のカイロ口語作例で、ノビーン語の発話や録音許可は含まない。
- [وقف の活用表](https://yaanieh.com/word/wiif/)に合わせ、既存カード 10/122・10/124・10/289 の نقف を nuʔaf に統一。短い u と ق の声門閉鎖を翻字、カタカナ、文と語の音声に反映。
- 累計278課、3,630カード、272会話。訪問99課、発掘82課、旅行86課、調査３課、入門８課、発音47項目、応用266文。新規延べ120語の４段表示、既存3,612カードの位置・271会話の保持、メニュー、採点・再挑戦、模擬学習記録を検証。校訂分を含めカイロ口語の男女２声で合成音声70本を生成。通常・低速の制御と標準語への自動切替がないことを確認。実機試聴と母語話者による発音評価は未了。

### 2026-12-28 JST — 第315版・発掘83　32ミリと31ミリの測定者と道具を確認する

- [発掘83](#lesson/278/0)に12枚、[６往復](#talk/272)、[聞き取り３問](#diglisten/278)、応用４文を追加。写真12番の横線について、現物での初回32 mm（担当者一人）と今回31 mm（二人一緒）を読み返す。左右の測定欄に同じ定規と各回の測定者を追記し、１ミリ差の原因は保留。数値と記入例は架空。[Collections Trust](https://collectionstrust.org.uk/resource/dimension-value/)で寸法の数値欄を確認。
- [測る](https://yaanieh.com/word/aas/)の ʔās・ʔist・ʔisna を照合。ʔist は一人称単数と二人称男性単数で同形。ق の声門閉鎖と語末 st、[一人で](https://yaanieh.com/word/liwahdi/)と[一緒に](https://yaanieh.com/word/sawa/)を対比。[定規](https://yaanieh.com/word/mastara/)はこの課で maṣṭara とし、既出の masṭara との関係を明記。[使う](https://yaanieh.com/word/istaamil/)の過去一人称複数も練習。
- [ノビーン語調査](#lesson/10/428)に後日の問い合わせ６枚と応用４文を追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、[電話する](https://yaanieh.com/word/ittasal/)、[調査](https://yaanieh.com/word/bahs/)、[説明する](https://yaanieh.com/word/sharah/)、[質問](https://yaanieh.com/word/sual/)を照合。説明だけ聞く場合と質問を一つする場合を練習。問い合わせから参加や録音への同意を推定しない。連絡用カイロ口語の作例で、ノビーン語の発話は含まない。
- 累計279課、3,648カード、273会話。訪問99課、発掘83課、旅行86課、調査３課、入門８課、発音47項目、応用274文。追加26文の延べ103語で４段表示と音声の対応を検査。既存3,630枚・272会話の順序と内容、独立メニュー、採点、再挑戦、模擬学習記録を確認。男女２声のカイロ口語合成音声68本を追加し、公開用パックと個別音声の全バイトを照合。通常・低速の操作と標準語への自動切替がないことを検証。実機試聴・母語話者の評価は未了。

### 2026-12-28 JST — 第316版・旅行87　アスワンで帰りの船着き場を聞き返す

- [旅行87](#lesson/279/0)に12枚、[６往復](#talk/273)、[聞き取り３問](#travellisten/279)、応用４文を追加。行きの乗船前に、帰りの乗り場の名前を聞き返す。西岸で乗って東岸で降りる順を左右の手と模式図で復習する。図書館・学校の両船着き場と航路は架空。実在の運航情報や地域方言の記述は含まない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で疑問詞と walla の抑揚を確認。[乗る](https://yaanieh.com/word/rikib/)・[船](https://yaanieh.com/word/markib/)・[船着き場](https://yaanieh.com/word/marsa/)・[戻る](https://yaanieh.com/word/rigi/)を照合。[東](https://yaanieh.com/word/sharq/)と[東の](https://yaanieh.com/word/sharqi/)で q を残し、[西](https://yaanieh.com/word/gharb/)と[西の](https://yaanieh.com/word/gharbi/)の ġ、定冠詞の同化の有無も聞き分ける。
- [ノビーン語調査](#lesson/10/434)に通話を終える６枚と応用４文。[答える](https://yaanieh.com/word/gawib/)・[続ける](https://yaanieh.com/word/kammil/)・[切る](https://yaanieh.com/word/afal-close/)・[今](https://yaanieh.com/word/dilwaqti/)・[通話](https://yaanieh.com/word/mukalma/)・[十分](https://yaanieh.com/word/kifaya/)を照合。niʔfil と dilwaʔti の ق は声門閉鎖。説明を続けるか通話を終えるかの返事に応じる。理解を参加や録音の同意と混同しない。連絡用カイロ口語の作例で、ノビーン語の発話は含まない。
- 累計280課、3,666カード、274会話。訪問99課、発掘83課、旅行87課、調査３課、入門８課、発音47項目、応用282文。追加26文の延べ104語の４段表示、既存3,648枚・273会話の内容と順序、独立メニュー、採点・再挑戦、模擬学習記録を検証。カイロ口語の男女２声で合成音声64本を追加。個別音声と公開用パックのバイト一致、通常・低速の再生制御と標準語への自動切替がないことを確認。実機試聴と母語話者による評価は未了。

### 2026-12-28 JST — 第317版・訪問100　写本Ｂの旧注記を読み直す

- [訪問100](#lesson/280/0)に12枚、[６往復](#talk/274)、[聞き取り３問](#copticlisten/280)、応用４文。既習表現を組み直した総合演習。２枚目は画像９番。旧注記の「２〜３字分」は幅の見積もりで、３行目に文字があったかは未確定。５行目の観察と判断の根拠を別に記す。写本・画像・規則を実在のものとしない。
- [コプト正教会の修道院紹介](https://copticorthodox.church/monasteries/دير-القديسة-العذراء-مريم-المحرق/)の写本の項を確認。[EpiDoc](https://epidoc.stoa.org/gl/latest/trans-lostcharunknown.html)が扱う「文字の欠損は確かで数が不明」という場合と区別。[画像](https://yaanieh.com/word/sura/)・[数](https://yaanieh.com/word/adad/)・[注記](https://yaanieh.com/word/mulahaza/)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/005.html)を照合。注記の語は辞書の mulāḥaẓa と教材の短縮形 mulāḥẓa を併記。
- [ノビーン語調査](#lesson/10/440)に説明を続ける６枚、応用４文。相手の希望を確かめ、[発音](https://yaanieh.com/word/nutq/)を調べる目的と、単独・文中で比較する[方法](https://yaanieh.com/word/tariqa/)を分ける。辞書の noṭʾ と教材の nuṭʔ はいずれも語末が声門閉鎖。発話の依頼は手順を説明するための引用。ノビーン語の実例を含まないカイロ口語の作例。
- 累計281課、3,684カード、275会話。訪問100課、発掘83課、旅行87課、調査３課、入門８課、発音47項目、応用290文。文音声付き26文に加え、単語音声を組み合わせて発話する新規５文を別枠で追加。既存のカイロ口語２声を再利用。標準語への切替なし。延べ143語の４段表示、通常・低速の指定、音声索引と個別音声の参照、旧カードと会話の保持、入口・採点・再挑戦と模擬記録を公開版のスクリプトで検証。実機試聴と母語話者評価は未了。

### 2026-12-28 JST — 第318版・発掘84　横線の長さと資料片の幅を読み返す

- [発掘84](#lesson/281/0)に12枚、[６往復](#talk/275)、[聞き取り３問](#diglisten/281)、応用４文を追加。写真12番で横線を特定し、現物の今回の測定値31 mm と別紙の資料片幅５ cm を、模式図と台帳で照合する。誤記のある下書きで値を単位ごと交換し、幅を50 mm と読み直す。前課の初回値32 mm、写真からの概算、今回の換算を区別。資料・値・会話は架空。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、[長さ](https://yaanieh.com/word/tul-length/)、[長さと幅の対照表](https://arabic.desert-sky.net/geog.html)、[番号](https://yaanieh.com/word/raam/)、[Collections Trust の測定単位欄](https://collectionstrust.org.uk/resource/dimension-measurement-unit/)を参照。辞書の raʾam と教材の raʔm では母音表記が異なる。ʕarḍ の語末と ʔiṭʕa の声門閉鎖・アインを練習。
- [ノビーン語調査](#lesson/10/446)に電話で回数を相談する６枚、応用４文を追加。[いくつ](https://yaanieh.com/word/kam/)と[回・何回](https://yaanieh.com/word/marra/)を照合。同一語を単独と文中で各１回という提案から、希望に合わせて単独１回に変更。語数、発話回数、発話の環境を分けて答える。カイロ口語での相談例で、ノビーン語の実例や参加・録音の同意は含まない。
- 累計282課、3,702カード、276会話。訪問100課、発掘84課、旅行87課、調査３課、入門８課、発音47項目、応用298文。既存のカイロ口語２声を活用し、通し音声付き26文と新しい逐語音声練習８文を構成。延べ142語の４段表示、通常・低速、音声索引と個別音声の参照、台帳の訂正と初期化、聞き取りの採点・再挑戦、模擬記録を検証。旧3,684カードと275会話の順序・内容を保持。実機試聴と母語話者評価は未了。

### 2026-12-28 JST — 第319版・旅行88　アブシンベルで帰りの車に乗る

- [旅行88](#lesson/282/0)に12枚、[６往復](#talk/276)、[聞き取り３問](#travellisten/282)、応用４文を追加。架空の案内図で、出口の外の四角で合流し、木の横の星から乗車する。２回の hināk がどこを指すかを追い、車の番号の下３桁を復唱する。図・番号・会話は教材用。現地の交通やアクセスは案内しない。
- [エジプト観光考古省](https://egymonuments.gov.eg/ar/archaeological-sites/abu-simbel/)は地名表記のみ参照。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で二択の抑揚、Yaani Eh で[会う](https://yaanieh.com/word/itabil/)、[乗る](https://yaanieh.com/word/rikib/)、[星](https://yaanieh.com/word/nigma/)、短母音で区別する[出口](https://yaanieh.com/word/makhrag/)と[映画監督](https://yaanieh.com/word/mukhrig/)を照合。
- [ノビーン語調査](#lesson/10/452)に６枚、応用４文を追加。[文](https://yaanieh.com/word/gumla/)と[短い](https://yaanieh.com/word/usayyar/)を照合。「文中で１回」の希望を受けて、自分で文を作るか調査者の例を先に聞くかを尋ねる。例の提示を記録してよいか別に確認する。カイロ口語で相談する作例で、ノビーン語の実例や録音許可は含まない。
- 累計283課、3,720カード、277会話。訪問100課、発掘84課、旅行88課、調査３課、入門８課、発音47項目、応用306文。既存のカイロ口語２声で通し音声26文と逐語練習８文を構成。延べ151語の４段表示、通常・低速、音声索引の範囲と個別ファイル、案内図の再挑戦・初回採点・初期化、復習リンクと模擬記録を JavaScript の実行テストで確認。旧3,702カードと276会話の順序・内容を維持。全体の再ビルド、実機試聴、母語話者評価は未了。

### 2026-12-28 JST — 第320版・訪問101　目録の引用と画像の観察を分ける

- [訪問101](#lesson/283/0)に12枚、[６往復](#talk/277)、[聞き取り３問](#copticlisten/283)、応用４文を追加。架空の目録項目17の直接引用と ḥasab il-fihris で始まる口頭要約を区別し、写本Ｂの画像９番に見える短い線と「本文かもしれない」という解釈を別々に記す。模式図と３枚のメモで出所を照合する。目録は練習用の日本語作例。実在の所蔵品や閲覧・転載許可を示さない。
- [コプト正教会の修道院紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)で写本図書館の呼称、[TEI の cit](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-cit.html)で引用と出典の関係、[見る](https://yaanieh.com/word/shaf/)と[書く](https://yaanieh.com/word/katab/)で口語の活用を確認。lissa ma niʔdarš niʔūl akīd の否定は断言の可否にかかる。
- [ノビーン語調査](#lesson/10/458)に６枚と応用４文を追加。例を先に聞いた経緯を記すことを断られたら、何も記録せず切り上げる。[balāš](https://yaanieh.com/word/balash/) の断りの用法と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 動詞否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)を照合。miš haktib ḥāga と miš haktib il-ism の範囲を聞き分ける。やり取りはカイロ口語の作例で、ノビーン語の実例を含まない。
- 累計284課、3,738カード、278会話。訪問101課、発掘84課、旅行88課、調査３課、入門８課、発音47項目、応用314文。既存のカイロ口語２声を再利用し、通し音声26文と新しい逐語練習８文を構成。延べ151語の４段表示、通常・低速、音声パックの参照範囲と個別MP3、採点・再挑戦、復習導線と模擬記録を JavaScript で検証。旧3,720カードと277会話の内容・順序を維持。全体の再ビルド、実機試聴と母語話者評価は未了。

### 2026-12-28 JST — 第321版・発掘85　写真12番の横線を３点で測る

- [発掘85](#lesson/284/0)に12枚、[６往復](#talk/278)、[聞き取り３問](#diglisten/284)、応用４文を追加。模式図の左端側・中央・右端側を返事に合わせて選び、架空の測定票で線の太さ（順に１・２・２ mm）を比べる。両端の差１ mm は備考欄へ。前課の横線の長さ31 mm、資料片の幅５ cm、今回の線の太さを区別する。図は実測用ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[左](https://yaanieh.com/word/shimal/)・[右側](https://yaanieh.com/word/ala-yimin/)、[Lingualism の「中央で」](https://resources.lingualism.com/vocabulary/egyptian-arabic/recreation/)を照合。ʕala š-šimāl と ʕala l-yimīn の冠詞、nuṣṣ「中央」と訪問101の naṣṣ「本文」を比較。
- [ノビーン語調査](#lesson/10/440)は既存カード282・433・440の語注を校訂。別の日に相手から再連絡があったときの３通りの返事と応用４文を追加。カイロ口語の作例で、ノビーン語の発話は含まない。雑談のみ、調査への質問、今は調査を話題にしたくないという返事を聞き分ける。どれも調査再開や記録の同意とは扱わない。[話す](https://yaanieh.com/word/itkallim/)・[普通の](https://yaanieh.com/word/adi/)・[～だけ](https://yaanieh.com/word/bass/)を照合。
- 累計285課、3,750カード、279会話。訪問101課、発掘85課、旅行88課、調査３課、入門８課、発音47項目、応用322文。既存のカイロ口語２声を使用。通し音声22文と逐語練習８文、延べ131語の４段表示、通常・低速、音声索引の参照範囲と個別MP3、聞き取り採点・再挑戦、復習導線と模擬記録を JavaScript で検証。旧カード・会話の順序とIDを保持。全体の再ビルド、実機試聴と母語話者評価は未了。

### 2026-12-28 JST — 第322版・旅行89　ハルガ・ダハラで自分の鞄だけを移す

- [旅行89](#lesson/285/0)に12枚、[運転手と６往復](#talk/279)、[聞き取り３問](#travellisten/285)、応用４文を追加。[旅行17](#lesson/65/2)の直通かどうかの問いから、乗換の必要、降車の目印、鞄の持ち主、次の車の位置へ進む。小さい鞄のメモ帳と大きい鞄の本を両手で再現し、maʕāya の「私」を話者に合わせて切り替える。売店や乗換は教材用の架空例。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、Yaani Eh の[替える](https://yaanieh.com/word/ghayyar/)・[降りる](https://yaanieh.com/word/nizil/)・[降ろす](https://yaanieh.com/word/nazzil/)・[鞄](https://yaanieh.com/word/shanta/)と照合。anzil と anazzil を２つの文で聞き比べ、母音と zz の長さを手足の動きと結び付ける。
- [ノビーン語調査](#lesson/10/431)の431・432・435・437の語注を改訂。質問を先に聞き、説明だけで電話を終える３問と応用４文を追加。[fihim](https://yaanieh.com/word/fihim/) と [ʔarrar](https://yaanieh.com/word/arrar/) を参照。理解の返事と参加の決定を区別し、miš lāzim で今決める必要がないと伝える。調査の相談に使うカイロ口語の作例で、ノビーン語の発話は含まない。
- 累計286課、3,762カード、280会話。入門８課、調査３課、訪問101課、発掘85課、旅行89課、発音47項目、応用330文。カイロ口語の既存２声を使用。通し音声21文、逐語で組み立てる新作８文、延べ104語。４段表示、通常・低速、音声参照180件（パックの範囲と個別MP3４件）、メニュー・復習、採点と再挑戦、模擬記録の保持を JavaScript で検証。旧ID・順序を保持。全体の再ビルド、実機試聴と母語話者評価は未了。

### 2026-12-28 JST — 第323版・訪問102　写本Ｂの目録項目と画像を照合する

- [訪問102](#lesson/286/0)に12枚、[閲覧室での６往復](#talk/280)、[聞き取り３問](#copticlisten/286)、応用４文を追加。訪問101の観察をたどり、聞き取った２つの番号を仮メモで入れ替えて照合する。架空の目録項目42番から写本Ｂの画像９番を開き、５行目の上の短い線を示す。所蔵記号と葉番号には数を補わない。
- [コプト正教会の聖パウロ修道院紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)で写本図書館の呼称を確認。TEI P5 の[写本識別](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-msIdentifier.html)と[画像による表現](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-facsimile.html)を参照。番号は教材上の設定。既存音声の raʔm と [Yaani Eh の raʾam](https://yaanieh.com/word/raam/) の母音の違いを注記。どちらの表記でも ق の位置で声を切る。
- [ノビーン語調査](#lesson/10/422)は391・422・424・425・426の語注を校訂し、選択３問と応用４文を追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 条件表現](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/class/ja_23_p.html)、[ḥabb](https://yaanieh.com/word/habb/)・[kallim](https://yaanieh.com/word/kallim/) を照合。ḥabbēt の一人称単数と二人称男性単数の同形性を扱う。相手が自分の判断で連絡すると言った場合には、こちらから催促せずに礼を言って終える。カイロ口語の架空例でノビーン語の発話は含まない。
- 累計287課、3,774カード、281会話。入門８課、調査３課、訪問102課、発掘85課、旅行89課、発音47項目、応用338文。カイロ口語の既存２声で通し音声18文、逐語で組み立てる新作８文、延べ113語。４段表示、通常・低速、音声参照164件（パック範囲と個別MP3の取得20件）、仮メモの入替と照合、選択肢９件、採点・再挑戦、復習と模擬記録の保持を JavaScript で検証。旧ID・順序を維持。全体の再ビルド、実機試聴と母語話者評価は未了。

### 2026-12-28 JST — 第324版・発掘86　写真の向きと左右の転記

- [発掘86](#lesson/287/0)に12枚、[写真台帳の６往復](#talk/281)、[聞き取り３問](#diglisten/287)、応用４文を追加。発掘85の横線を別方向から見た模式図を180°回し、中央の丸と右上の星を照合する。元の15番で左から２・２・１ミリになる理由を考え、両端の転記を直す。角度が違うという発話だけでは回転量は未定。数値と写真番号は架空。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で walla 前後の抑揚、Yaani Eh で [šimāl](https://yaanieh.com/word/shimal/) と [ʕala l-yimīn](https://yaanieh.com/word/ala-yimin/) を照合。ʕala š-šimāl の同化、raʔm の声門閉鎖と rāgiʕ の語末のアインを練習する。
- [ノビーン語調査](#lesson/10/428)の428〜430と441を校訂。再連絡の８発話と応用４文で、質問だけ・説明だけ・相談も希望の聞き分けを練習する。[bass](https://yaanieh.com/word/bass/) の接続と限定を両編で対比。電話の用件、調査参加、録音への同意は別々に確認する。カイロ口語の教材用作例でノビーン語の発話は含まない。
- 累計288課、3,786カード、282会話。入門８課、調査３課、訪問102課、発掘86課、旅行89課、発音47項目、応用346文。既存カイロ口語２声を使い、通し音声20文と新作の逐語連続再生８文、延べ145語。音声参照178件（パック範囲と個別MP3取得24件）、逐語４段、通常・低速、図の回転と復帰、採点と再挑戦、復習導線と模擬学習記録の保持を検証。公開用と dist の教材でコーステストを JavaScript で実行。全体の再ビルド、実機試聴、母語話者評価は未了。


### 2026-12-28 JST — 第325版・名詞の不規則複数と動詞活用、操作性の整理

- [不規則複数形](#plurals)に47語、5つの記憶用グループ。単数・複数の文字・翻字・特殊カナ・日本語を対にし、検索と答えを開く復習を追加。語内複数は一意に予測できないこと、語尾複数と双数、非人間複数の一致を区別。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 「複数形」](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/028.html)、同「双数」、Dirr の口語文法、Yaani Eh の個別語彙項目、Azaz の Egyptian Arabic（Georgetown University Press）と照合。
- [動詞活用一覧](#verbs)を新設。規則・中空・重子音・語末弱・特殊・派生の24動詞。8人称の過去、裸の非過去、bi- 非過去、ha- 未来、3種の肯定命令（延べ840枠）。まず過去３人称男単・１人称単・裸の非過去３人称男単を覚える。各動詞の辞書項目と [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 語幹分類](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/courses/c01/lesson14/step2/explanation/046.html)、過去054、現在用法050、未来052、命令053、Lisaan Masry の文法に照合。発音や綴りは代表形を採用し、話者差・分詞形・否定の詳細は別課題とする。ノビーン語調査の媒介語カイロ口語で名前を書く・写真を見直す２作例も追加。ノビーン語そのものの形は扱わない。
- 音声ロールプレイの282場面ボタンを、現在場面＋折りたたみ式の系列・場面選択に置き換え。認識／録音のみ／手入力は一つの選択欄へ。補助設定とやり直しは折りたたみ。旧人称別活用表の20選択肢も2つの選択欄に整理。教会・発掘・旅行の目次は最初12課、検索、新しい順、未修了のみ、追加表示に対応。訪問編の重複一覧を統合し、各課の会話・聞き取り・復習・出典を維持。
- 累計288課（入門8・調査3・訪問102・発掘86・旅行89）、3,786カード、282会話、発音47項目、文法198課、語彙1,520項目、応用346文。既存の配列と学習記録キーを変更しない。参照表の815異なり語形のうち262形は既存カイロ口語２声の通常・低速再生可（パック範囲510件、個別MP3取得14件を確認）、残り553形は「音声未収録」と表示し標準語へ切替えない。参照表内の人称名や新作例は別。新規音声生成、実機での視覚・機能検証、全語形の母語話者聴取校閲は未了。
- 全282会話の場面選択、全24動詞の35枠、47複数語、３系列の全課リンク・絞り込み・並び順、文法・単語帳からの導線と模擬学習記録の不変を JavaScript のコース検査で確認。作業環境接続不良のため本人限定版のソース更新は引き続き保留。公開版と同じ修正を既存サイトに反映できる環境で同期する。

### 2026-12-29 JST — 第326版・能動分詞と受動分詞、聞き取り

- [動詞活用一覧](#verbs)に分詞参照表を追加。12動詞の能動・受動分詞16組48形（男性単数・女性単数・複数）。選択動詞の分詞を先に表示し、全体一覧は折りたたむ。kātib / maktūb、fāhim / mafhūm、fātiḥ / maftūḥ を対にして、動作主の結果状態と行為を受けたものの状態を区別する。rāyiḥ・gayy の移動、sāmiʕ・šāyif の知覚、mistanni の待機も扱う。中空型・自動詞に機械的に受動分詞を生成しない。既存24動詞の人称活用、47名詞の複数形、全教材IDは不変。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 057](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/057.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 058](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/058.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 059](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/059.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 060](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/060.html)、[University of Oregon, First-Year Arabic, p.365](https://opentext.uoregon.edu/introarabic/open/download?type=print_pdf#page=379)、[Yaani Eh: fāhim](https://yaanieh.com/word/fahim/)・[maktūb](https://yaanieh.com/word/maktub/)・[maftūḥ](https://yaanieh.com/word/maftuh/)ほか、Lingualism の動詞表、Zack のカイロ口語の記述、Willmore の性数変化を照合。基本型の形態規則を用いた例もあり、すべての個別語形の母語話者校閲や母音の実測は未了。
- 再利用可能な既存音声で聞き取り6問を追加（22語の逐語4段表示）。ノビーン語調査の媒介語で音が聞こえるか・単語を理解しているか、訪問編で名前・日付の記載、旅行編で行き先を確認する。音声を先に聞き、訳と分詞の状態・性数を答え、解説を開いて発話練習する。実際の資料や調査同意・交通条件を示さない。ノビーン語そのものの発話は含まない。
- 48形のうち27形は既存カイロ口語2声で再生可、21形は未収録。6文とその全構成語にも既存の通常・低速再生を設定。使用する46異なり音声キー（延べ92の声参照）のうち90件のパック範囲、2個別MP3の存在を検証。参照表の音声取得失敗時は簡易リズム音も含め代替再生せず案内を表示する。新規音声生成・実機試聴・母語話者確認は未実施。
- 累計288課（入門8・調査3・訪問102・発掘86・旅行89）、3,786カード、282会話、発音47項目、文法198課、語彙1,520項目、応用346文。今回の分詞48形と聞き取り6問は独立参照表として追加し、通常課数には含めない。24動詞の画面描画・既存データの一致・逐語対応・音声索引・JS構文を検査。実機表示と再生は未検証。本人限定版は実行環境接続障害のためソース同期未了。アクセス設定に変更なし。


### 2026-12-29 JST — 第327版・旅行90　シーワで迎車と降車の場所を分ける

- [旅行90](#lesson/288/0)に12カード、[宿へ電話する６往復](#talk/282)、[聞き取り３問](#travellisten/288)、発話応用４文を追加。現在の宿Ａ前、到着先の宿Ｂの左入口、未確定の迎車時刻を３欄のメモに分ける。車の手配を頼んだことと確定したことを混同しない。実在の施設・交通・アクセスを示さないカイロ口語の架空会話。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)と Yaani Eh の [来る](https://yaanieh.com/word/geh/)、[ホテル](https://yaanieh.com/word/fundu/)、[運転手](https://yaanieh.com/word/sawwa/)、[前](https://yaanieh.com/word/uddam/)、[入口](https://yaanieh.com/word/madkhal/)、[待つ](https://yaanieh.com/word/istanna/)を照合。min・ʕand、funduʔ と madḫal、tīgi と hatīgi を対比する。
- [調査編](#lesson/10/434)の434〜436の語注を校訂し、説明後に残る質問と続行・終了の意思を確認する四つの音声応用を追加。説明理解、続けたい意思、参加・録音への同意を別々に扱う。調査の媒介語カイロ口語の作例で、シーワ語・ノビーン語そのものの発話を含めない。
- 累計289課（入門8・調査3・訪問102・発掘86・旅行90）、3,798カード、283会話、発音47項目、文法198課、語彙1,520項目、応用354文。既存のカイロ口語２声を再利用し、旅行の12文・調査の4文は通し音声、旅行の新作4文は逐語連続音声。73異なり音声キー・146件の両声の索引と公開音声パック内の範囲、通常・低速と４段表示、復習導線、既存IDと模擬学習記録の維持を検査。公開版の既存コース検査と追加テストを JavaScript で通過。新規音声生成・実機試聴・母語話者による校閲は未了。本人限定版は作業環境障害のため未同期。アクセス設定は変更していない。

### 2026-12-29 JST — 第328版・訪問103　写本Ｂの所蔵記号：未確認と空欄を分ける

- [訪問103](#lesson/289/0)に12カード、[担当者と６往復](#talk/283)、[聞き取り３問](#copticlisten/289)、発話応用４文を追加。写本Ｂの目録項目42と画像9は前課の架空例。台帳の控えにある別の番号は種類が未確認で、所蔵記号欄の空白は記号の不存在やゼロを意味しない。原本・他の識別資料を照合する必要と備考の「未確認」を区別する。実在の施設や閲覧・引用許可の事実、コプト語の典礼や本文は扱わない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 禁止命令](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/053.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/075.html)、Yaani Eh の [mitʔakkid](https://yaanieh.com/word/mitakkid/)・[fāḍi](https://yaanieh.com/word/fadi/)、[TEI 写本記述ガイド](https://msdesc.github.io/consolidated-tei-schema/msdesc.html)（現行所蔵記号と別の目録等の識別番号）を照合。所蔵記号の現地での名称・専門語の異なる読みは未確認。空の女性形は既存転写 fāḍya と辞書表記 faḍya の違いを明記。
- [調査編](#lesson/10/231)の231・308・342の語注を校訂。質問に答えた後、要点メモの控えを希望するか、別途送付してよいか、記名を希望するかを尋ねる練習を追加。不要な場合は送付せず、本人への送付と第三者への共有・公開、調査参加・録音の同意を混同しない。４文の応用と既存の聞き取りを用いる。[控え](https://yaanieh.com/word/nuskha/)・[送るの活用](https://yaanieh.com/word/baat/)を参照。ノビーン語調査の媒介語であるカイロ口語の作例で、ノビーン語そのものではない。
- 累計290課（入門8・調査3・訪問103・発掘86・旅行90）、3,810カード、284会話、発音47項目、文法198課、語彙1,520項目、応用362文。既存のカイロ口語２声を再利用し、訪問の12文と調査の５文は通し音声、応用８文は逐語連続音声で通常・低速。82異なり音声キー・164声参照のうち154件の音声パック内範囲と47パックのサイズ、個別MP3 10件の存在を確認。標準語への切替なし。コース検査と追加検査を JavaScript 仮想環境で通過（逐語4段・索引・検索・復習導線、聞き取りの採点・やり直し、既存IDと模擬学習記録の維持）。実機表示・聴取校閲、音声新規生成は未了。本人限定版は作業環境接続障害で未同期、アクセス設定は変更していない。

### 2026-12-29 JST — 第329版・発掘87　写真12番の元画像と回転コピーを区別する

- [発掘87](#lesson/290/0)に12カード、[写真台帳担当者と６往復](#talk/284)、[聞き取り３問](#diglisten/290)、発話応用４文を追加。発掘86の元写真12番をＡ、同じ写真を画面で180度回転させた作業用コピーをＢとし、別撮影の15番とは区別する。二つの印を図で追い、左右・上下が入れ替わる回転と左右反転を混同しない。元画像では右上、回転コピーでは左下。仮メモの位置に基準画像と処理履歴を添える。元画像の保存を優先し原物は動かさない架空の会話で、実在の資料・施設・許可を示さない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/005.html)、Yaani Eh の [anhi](https://yaanieh.com/word/anhi/)・[laff / niliff](https://yaanieh.com/word/laff/)・[aṣlī / aṣliyya](https://yaanieh.com/word/asli/)・[fōʔ](https://yaanieh.com/word/fo/)・[taḥt](https://yaanieh.com/word/taht/)、[Archaeology Data Service の原画像保存指針](https://guides.archaeologydataservice.ac.uk/rasterimg/archivingrasterimages/)と照合。min ġēr ma＋未完了形、fōʔ の声門閉鎖と taḥt の咽頭摩擦・語末子音連続を復習。画面内方位を地理的方位に置き換えない。
- [調査編](#lesson/10/250)に回答要点の控えを希望された後の内容・送付方法の確認を加える。既存の243・251・340の語注を校訂、６つの既存通し音声と応用４文で、内容確認、録音とは別の送付希望、方法や宛先の確認を分ける。調査の媒介語カイロ口語の架空例で、ノビーン語の形や実際の同意は示さない。[読む](https://yaanieh.com/word/ara/)・[メッセージ](https://yaanieh.com/word/risala/)・[メール](https://yaanieh.com/word/imel/)を照合。既存転写 īmēl と辞書 imēl の表記差を明記。
- 累計291課（入門8・調査3・訪問103・発掘87・旅行90）、3,822カード、285会話、発音47項目、文法198課、語彙1,520項目、応用370文。発掘12文と調査６文は既存カイロ口語２声の通し音声（一語の返答を含む）、応用８文は逐語連続音声。79異なり音声キー・158声参照について、138件のパック内範囲と38パックのサイズ、個別MP3 20件の存在を確認。通常・低速、逐語4段、全課の導線、聞き取りの採点・やり直し、既存教材IDと模擬学習記録の不変を含む公開版コース検査を JavaScript 仮想環境で通過。実機表示・試聴、母語話者の発音校閲、新規音声生成は未了。本人限定版は作業環境の接続障害で未同期。本人限定アクセス設定に変更なし。

### 2026-12-29 JST — 第330版・旅行91　ハルガダで帰りの迎車時刻を変更する

- [旅行91](#lesson/291/0)に12カード・[宿の担当者と６往復](#talk/285)・[聞き取り３問](#travellisten/291)・発話応用４文を追加。架空の木曜９時の予約を10時へ変更する相談を、旧時刻・新候補・迎車地点・運転手への確認の４欄に分ける。変更可能との返答、新時刻の提案、メッセージを後で送るという約束を区別し、配車完了とは見なさない。同行者を含む条件節と代表者本人の依頼を区別。場所・交通・料金・規則は教材の架空場面であり実情報ではない。既存カイロ口語12文の通し音声を新たな会話へ再構成し、新しい組合せの応用４文を逐語連続音声にした。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻表現](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/094.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)、Yaani Eh の [変更する](https://yaanieh.com/word/ghayyar/)・[約束時刻・期限](https://yaanieh.com/word/miad/)・[badal](https://yaanieh.com/word/badal-instead-of/)・[確認する](https://yaanieh.com/word/itakkid/)・[送る](https://yaanieh.com/word/baat/)、An Arabist’s Guide to Egyptian Colloquial [§24(4)](https://www.danielpipes.org/books/an-arabists-guide-to-egyptian-colloquial.pdf#page=54) の badal と照合。badal の前に新、後に旧。mīʕād／miʕād の母音長の表記差は既存音声に対応する転写を維持し、g・ʔ・ʕ・ḥ・ḫ・重子音、冠詞同化を意識する。
- [ノビーン語調査編](#lesson/10/237)に、要点メモの内容と媒体を確認した後で宛先・希望時刻・期限を確認する練習を追加。既存237・240・242の語注を校訂、237〜242の６通し音声と応用４文。本人と宛先を再確認、誤りや変更希望があれば送付を止める。実際の宛先・個人データは扱わない。カイロ口語による調査の媒介会話でノビーン語の形、送信実績、調査参加・公開の承諾とは別。[宛先](https://yaanieh.com/word/inwan/)・[いつ](https://yaanieh.com/word/imta/)・mīʕād／miʕād・送るの活用を照合。
- 累計292課（入門8・調査3・訪問103・発掘87・旅行91）、3,834カード、286会話、発音47項目、文法198課、語彙1,520項目、応用378文。95異なり音声キー・190声参照（共有IDを除き186クリップ）、166件のパック内範囲、42パックのサイズ、個別MP3 20件の存在を確認。逐語４段表示、通常・低速、会話と聞き取り導線、採点・やり直し、教材ID・模擬学習記録保持を含む check-course.mjs の全検査を JavaScript 仮想環境で通過。以前の一覧検査の正規表現のエスケープも校訂。母語話者の発音校閲、実機表示・試聴、新規音声生成は未了。本人限定版は編集環境への接続障害で未同期、アクセス設定は変更していない。

### 2026-12-29 JST — 第331版・訪問104　写本Ｂの未確認の所蔵記号を引継ぎ用メモに整理する

- [訪問104](#lesson/292/0)に12カード・[閲覧担当者との６往復](#talk/286)・[聞き取り３問](#copticlisten/292)・能動発話４文を追加。訪問102・103の架空の目録項目42、画像9、所蔵記号は未確認という情報を引継ぎ用の自分のメモに分ける。図書館担当者への紹介、在席の確認、連絡方法、返答後の出典確認を順に尋ねる。紹介・送付・資料閲覧・引用・公開の許可が成立したとみなさない。コプト語の本文・典礼文は扱わない。
- [TEI P5 §11.4](https://tei-c.org/release/doc/tei-p5-doc/en/html/MS.html) の現行識別子と別の識別子の区別を記述法の根拠とし、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、Yaani Eh の [担当者](https://yaanieh.com/word/masul/)・[確信している](https://yaanieh.com/word/mitakkid/)・[図書館](https://yaanieh.com/word/maktaba/)・[確認する](https://yaanieh.com/word/itakkid/)・[～する前に](https://yaanieh.com/word/abl-ma/) を語義・文法と照合。専門語の現地の名称・発音は引き続き確認。既存通し音声に合わせた転写と新しい逐語連続音声を明確に区別した。
- [ノビーン語調査編](#lesson/10/240)に書面送付の希望が変わった場合の練習を追加し、240・242・337の語注を校訂。６既存通し音声と４新作応用文で、訂正箇所、送付方法、新宛先と新日時、送信保留を練習。badal の前が新・後が旧。相対日付は実際の年月日を確認する。本人の希望と実際の送信、調査への同意を混同しない。実在の宛先は扱わない。カイロ口語による媒介会話で、ノビーン語の発話ではない。[宛先](https://yaanieh.com/word/inwan/)・[badal](https://yaanieh.com/word/badal-instead-of/)・[確認する](https://yaanieh.com/word/itakkid/)を参照。
- 累計293課（入門8・調査3・訪問104・発掘87・旅行91）、3,846カード、287会話、発音47項目、文法198課、語彙1,520項目、応用386文。既存のカイロ口語２声を再利用し、訪問12文・調査６文は通し音声、応用８文は逐語連続音声。105異なり音声キー・210声参照（共有IDを除き206クリップ）、192件のパック内範囲、53パックのサイズ、個別MP3 14件の存在を確認。逐語４段・通常/低速・聞き取り採点/やり直し・復習導線・既存IDと模擬学習記録を含む check-course.mjs 全検査（194,688アサーション）を JavaScript 仮想環境で通過した。実機試聴と表示・母語話者の校閲・新規音声生成は未了。本人限定版は編集環境接続障害により未同期、アクセス設定は変更していない。

### 2026-12-29 JST — 第332版・発掘88　写真12番の全景と部分拡大を対応させる

- [発掘88](#lesson/293/0)に12カード、[６往復の会話](#talk/287)、[聞き取り３問](#diglisten/293)、能動発話４文を追加。写真12番の全景Ａと右上２×２区画を切り出したＢを、星★・三角△で対照。星はＡの２行３列（右上）、Ｂの２行１列（左下）。回転・鏡映・別撮影15番とは区別し、元画像・処理の種類・範囲・記号の位置を記録する。１始まりの区画番号は教材用で、実測値・ピクセル位置・現地情報ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[左](https://yaanieh.com/word/shimal/)・[右](https://yaanieh.com/word/yimin/)・[上](https://yaanieh.com/word/fo/)・[下](https://yaanieh.com/word/taht/)を照合。[Archaeology Data Service のラスター画像保存指針](https://guides.archaeologydataservice.ac.uk/rasterimg/archivingrasterimages/)で元資料と派生画像の保存を確認。既存音声に沿う takbīr、fōʔ、taḥt、冠詞同化・重子音・ʔ と ʕ を復習。専門語の自然発話は母語話者による追加確認が必要。
- [ノビーン語調査編](#lesson/10/422)に、メモ送付の再確認が未了なら保留、取り消し希望なら中止という６通し音声・応用４文。240・422・341の語注を校訂。[待つ](https://yaanieh.com/word/istanna/)・[送る](https://yaanieh.com/word/baat/)・[取りやめる](https://yaanieh.com/word/balash/)を参照。送付・電話を控えることと調査参加・録音・公開などの意思を区別し、ノビーン語の語形や実際の宛先・送信を扱わない。全て媒介語のカイロ口語の架空作例。
- 累計294課（入門８、調査３、訪問104、発掘88、旅行91）、3,858カード、288会話、発音47項目、文法198課、語彙1,520項目、応用394文。既存２声のカイロ口語音声を使用（通し18文、逐語連続８文）。79異なり音声キー・158声参照、156異なりクリップ、132パック範囲と36パックサイズ、個別MP3 24件を確認。公開版全検査195,229アサーション、本人限定版の再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice通過。限定版の接続復旧に伴い第317〜332版の教材・言語資料・更新履歴を同期用ソースに統合し、教材データの一致、全9,338音声キー・18,078 MP3の存在、既存IDと模擬学習記録保持を確認。個人の記録・認証情報・アクセス権は公開版へ送らない。実機表示・試聴・母語話者校閲と自然な新規文音声作成は未了。


### 2026-12-29 JST — 第333版・旅行92　ハルガダの迎車の確定連絡と復唱

- [旅行92](#lesson/294/0)に12カード、[会話６往復](#talk/288)、[聞き取り３問](#travellisten/294)、能動発話４文を追加。[旅行91](#lesson/291/0)の続きとして、旧予約の朝９時、新予約の木曜午前10時、宿の通り側、担当者による昨日の確認という４欄のメモを用意。日時を復唱し、運転手への住所共有の了承と送信完了を区別する。実在の便・規則・料金ではなくカイロ口語の架空作例。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプトのアラビア語・会話モジュール](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/index.php?l=e)の時刻・依頼・挨拶、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形052](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/052.html)、Yaani Eh の[確認する](https://yaanieh.com/word/itakkid/)・[予約日時](https://yaanieh.com/word/miad/)・[代わりに](https://yaanieh.com/word/badal-instead-of/)・[同じ](https://yaanieh.com/word/nafs/)・[送る](https://yaanieh.com/word/baat/)を照合。完了形の人称 -tu/-na、badal の前後、冠詞同化、ʔ・ʕ・ṣ・ḥ の区別を復習する。作例には既存音声の転写を保持。
- [ノビーン語調査編](#lesson/10/424)に、要点メモの受け取り取り消し後の再連絡不要、相談終了の６聞き取り・応用４文。424・425・426の語注を補足。[balāš](https://yaanieh.com/word/balash/)・[ittaṣal](https://yaanieh.com/word/ittasal/)・[tāni](https://yaanieh.com/word/tani/)を参照。自発的な再連絡を申し出た相手に返答を求めない。メモの受け取りと調査参加・録音・公開の意思を区別し、ノビーン語や個人の宛先は扱わない。
- 累計295課（入門８、調査３、訪問104、発掘88、旅行92）、3,870カード、289会話、発音47項目、文法198課、語彙1,520項目、応用402文。既存２声カイロ口語音声の通し18文・逐語連続８文を再利用し、通常・低速の索引を検証。標準語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice に合格。既存課・会話ID、模擬学習記録保持を確認。音声インデックス9,338キー・18,078クリップに変更なし。新規文全体の自然発話音声、実機での試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第334版・訪問105　写本Ｂの返答の出典を照合して確定と保留を分ける

- [訪問105](#lesson/295/0)に12カード・[閲覧担当者との６往復](#talk/289)・[聞き取り３問](#copticlisten/295)・能動発話４文を追加。訪問104の続き。架空の目録項目42・画像9・所蔵記号未確認の３欄を、返答／目録／台帳／画像という出典から区別する。番号情報の根拠が台帳と分かっても、その数の意味と写本との対応が確認できるまで所蔵記号は保留とする。原本閲覧・複製・引用・公開の許可、施設の実規則は示さない。コプト語本文・典礼文は扱わない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[確認する](https://yaanieh.com/word/itakkid/)・[出典](https://yaanieh.com/word/masdar/)・[台帳の複合語例](https://yaanieh.com/word/sijil-dakhl/)・[確信している](https://yaanieh.com/word/mitakkid/)・[まだ](https://yaanieh.com/word/lissa/)、[TEI P5 §11.4](https://tei-c.org/release/doc/tei-p5-doc/en/Guidelines.pdf#page=427)を照合。itʔakkadtu（２複）と izzāy の文末疑問、lissa miš、nafs / muḫtalif、ʔ・ʕ・ṣṣ・ḫ、原本未見を表す ma…š を復習する。既存カイロ口語音声の転写を維持。
- [調査編](#lesson/10/430)は、要点メモの受け取り取消後、相手が自ら新しい質問をした場合だけ答える練習。既存430・433・437の語注を校訂、６通し音声と応用４文。[質問](https://yaanieh.com/word/sual/)・[説明する](https://yaanieh.com/word/sharah/)・[答える](https://yaanieh.com/word/radd/)を照合。受け取り・録音・調査協力・公開の承諾を復活したと見なさず、質問がなければ再連絡しない。ノビーン語ではなく、調査の媒介語であるカイロ口語の架空例。
- 累計296課（入門８、調査３、訪問105、発掘88、旅行92）、3,882カード、290会話、発音47項目、文法198課、語彙1,520項目、応用410文。既存２声カイロ口語音声の通し18文・逐語連続８文を再利用し、通常・低速の索引を確認。標準語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存IDと模擬学習記録保持を検証。新規文全体の自然発話音声、実機での試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第335版・発掘89　切り出し範囲を再現し二つの印を照合する

- [発掘89](#lesson/296/0)に12カード・[６往復の会話](#talk/290)・[聞き取り３問](#diglisten/296)・能動発話４文を追加。発掘88の架空の写真12番Ａの１〜２行・３〜４列からＢを再現する小課題。★ A（２行３列）／B（２行１列）、△ A（１行４列）／B（１行２列）を照合し、誤って２〜３行を選んだ例との差を図示する。元画像・処理・切り出し範囲と各印の基準画像を記録する。区画・記号・番号は架空の教材で実測ピクセル・実際の現地資料ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[比較する](https://yaanieh.com/word/aran/)・[印](https://yaanieh.com/word/alama/)・[右](https://yaanieh.com/word/yimin/)・[左](https://yaanieh.com/word/shimal/)・[同じ](https://yaanieh.com/word/nafs/)、[Archaeology Data Service のラスター画像保存指針](https://guides.archaeologydataservice.ac.uk/rasterimg/archivingrasterimages/)を照合。mumkin＋裸の非過去形、冠詞同化、ʔ／ʕ、walla の選択疑問を復習。図の区画対応は教材用の計算であり資料の保存方針そのものではない。
- [ノビーン語調査編](#lesson/10/434)は相手が自発的に質問した後の回答確認・追加説明・終了の選択。既存434・436・438の語注を校訂、６通し音声と応用４文。[続ける](https://yaanieh.com/word/kammil/)・[十分](https://yaanieh.com/word/kifaya/)を照合。送付・調査参加・録音・公開の承諾の再開と混同しない。ノビーン語の発話ではなく媒介語のカイロ口語の架空例。
- 累計297課（入門８、調査３、訪問105、発掘89、旅行92）、3,894カード、291会話、発音47項目、文法198課、語彙1,520項目、応用418文。既存２声カイロ口語音声の通し18文・逐語連続８文、通常・低速の索引を検証。標準語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存IDと模擬学習記録保持を検証。新規応用文の自然な通し音声・実機試聴・母語話者校閲は未了。


### 2026-12-29 JST — 第336版・旅行93　迎車の色と番号を照合し、違えば乗らずに再確認する

- [旅行93](#lesson/297/0)に12カード・[６往復](#talk/291)・[聞き取り３問](#travellisten/297)・能動発話４文を追加。旅行92の続き。架空の予約車は白・末尾725、目の前の白い別の車は752という対照。色だけで判断せず、番号全体・車種・運転手情報を元の予約経路で照合し、不一致なら乗らない。一般指針は[Uberの乗車前の照合](https://www.uber.com/us/en/ride/safety/tips/)を参照。特定地域での配車・実在人物・車両・運賃・アクセス・安全性を断定しない。カイロ口語の教材用例。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 指示詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/021.html)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、Yaani Eh の[車](https://yaanieh.com/word/arabiyya/)・[色](https://yaanieh.com/word/lon/)・[白の男女形](https://yaanieh.com/word/abyad/)・[確認する](https://yaanieh.com/word/itakkid/)・[乗る](https://yaanieh.com/word/rikib/)を照合。女性名詞に対応する -ha／di／bēḍa、疑問詞 ēh、miš zayy、未来否定、725の桁順と声門閉鎖音・ʕ・ḍを区別。既存音声の転写を保持。
- [ノビーン語調査編](#lesson/10/443)は相手が自発的に説明の例や方法を再質問したときの応答を練習。既存443・445・448の語注を補足、６聞き取り・発話４文。[理解する](https://yaanieh.com/word/fihim/)・[繰り返す](https://yaanieh.com/word/karrar/)を照合。例・方法・回数を区別し、説明希望を調査参加、録音、公開の承諾に読み替えない。ノビーン語ではなく媒介語のカイロ口語。
- 累計298課（入門８、調査３、訪問105、発掘89、旅行93）、3,906カード、292会話、発音47項目、文法198課、語彙1,520項目、応用426文。既存２声カイロ口語音声の通し18文・逐語連続８文、通常・低速の索引を検証。標準語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存IDと模擬学習記録保持を検証。新規応用文の自然な通し音声・実機試聴・母語話者校閲は未了。


### 2026-12-29 JST — 第337版・訪問106　台帳の欄名と番号の意味を区別する

- [訪問106](#lesson/298/0)に12カード、[会話６往復](#talk/292)、[聞き取り３問](#copticlisten/298)、能動発話４文を追加。訪問105の続き。架空の写本Ｂの目録項目42、画像9、旧番号17（対応未確認）、現行所蔵記号（空欄）の４欄を比較。欄名と値と参照対象を別々に確認し、不明の値は０や旧番号で埋めず保留する。施設の規則、実在人物の発言、撮影・複製・公開許可ではない。カイロ口語作例でコプト語本文は扱わない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、Yaani Eh の[旧い](https://yaanieh.com/word/adim/)・[意味](https://yaanieh.com/word/maana/)・[ゼロ](https://yaanieh.com/word/sifr/)・[出典](https://yaanieh.com/word/masdar/)、[TEI P5 §11.4](https://tei-c.org/release/doc/tei-p5-doc/en/html/MS.html)を照合。maktūb の受動分詞・文末 ēh、双数 -ēn、ma…š、ḫāna と fāḍya の女性単数一致、未来 ha- と目的語 -ha、ḫ・ḥ・ʔ・ʕ・ṣ を復習。既存音声の転写を保持。
- [ノビーン語調査編](#lesson/10/440)は説明の不明点・希望範囲を聞き分ける練習。既存441・455・456の語注を補足、６通し音声と発話４文。[意味](https://yaanieh.com/word/maana/)・[説明する](https://yaanieh.com/word/sharah/)・[文・研究](https://yaanieh.com/topic/work/)を照合。説明だけ、例、短い文、方法を区別して説明希望を録音・調査参加・公開の承諾と混同しない。ノビーン語ではなく媒介語のカイロ口語。
- 累計299課（入門８、調査３、訪問106、発掘89、旅行93）、3,918カード、293会話、発音47項目、文法198課、語彙1,520項目、応用434文。既存２声のカイロ口語音声の通し18文・逐語連続８文、通常・低速索引を使用。標準語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存IDと模擬学習記録保持を検証。新規応用文の自然な通し音声・実機試聴・母語話者校閲は未了。


### 2026-12-29 JST — 第338版・発掘90　切り出し画像の版と処理記録を引き継ぐ

- [発掘90](#lesson/299/0)に12カード、[会話６往復](#talk/293)、[聞き取り３問](#diglisten/299)、能動発話４文を追加。発掘89の続き。架空の写真12番ＡからＢ01（１〜３行・３〜４列）とＢ02（１〜２行・３〜４列）を回転なしで切り出した模式図を比較。星と三角が一致していても全範囲が違えば同版と判定しない。元画像番号と版番号を分け、元画像は上書きせず、旧版は照合用、修正版は引継ぎ候補。実際の処理・送付・公開の許可とは区別する。記号・範囲・識別名は教材用、実測位置・規則ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 指示詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/021.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[コピー](https://yaanieh.com/word/nuskha/)・[ファイル](https://yaanieh.com/word/malaff/)・[新しい](https://yaanieh.com/word/gidid/)・[残す](https://yaanieh.com/word/khalla/)、[Zaza-Gain・Cabon カイロ口語辞典 taʕdīl（見出し596）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=114)、[Archaeology Data Service の命名と版管理](https://archaeologydataservice.ac.uk/help-guidance/how-to-prepare-data/file-naming-and-versioning/)を照合。da/di・女性形 gidīda、fīh、bass、裸の非過去形 aḫallīha、冠詞同化・重子音・ʔ/ʕ/ḫ を復習。
- [ノビーン語調査編](#lesson/10/445)では説明の不明部分を聞き返し、質問用の例と実際の発話・録音を区別する。既存444・458・460の語注を補足、６通し音声・応用４文。[説明する](https://yaanieh.com/word/sharah/)と[Bohnemeyer（2011）の刺激・課題・応答の区別](https://www.acsu.buffalo.edu/~jb77/Handouts/SOAS_handout.pdf)を参照。例示の出所の記録は相手の許可がなければ行わず、実際の自発発話・録音・公開・調査参加と混同しない。ノビーン語ではなく媒介語のカイロ口語の架空例。
- 累計300課（入門８、調査３、訪問106、発掘90、旅行93）、3,930カード、294会話、発音47項目、文法198課、語彙1,520項目、応用442文。既存２声のカイロ口語音声の通し18文・逐語連続８文、通常・低速索引を使用。標準語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存IDと模擬学習記録保持を検証。新規応用文の自然な通し音声・実機試聴・母語話者校閲は未了。


### 2026-12-29 JST — 第339版・旅行94　元の迎車予約の取消と再手配を別々に確認する

- [旅行94](#lesson/300/0)に12カード、[会話６往復](#talk/294)、[聞き取り３問](#travellisten/300)、能動発話４文を追加。旅行93の続き。架空のハルガダの予約窓口で元予約の取消済み、新予約の番号・車両は未確定、追加料金は未確認という３状態を区別する表と選択問題を作成。確定連絡を待ち元の予約経路で車両・運転手情報を再照合する。実在の交通便・運賃・取消料・施設の安全性を示すものではなく、カイロ口語作例。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/052.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 動詞否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)、[Lisaan Masry の予約・取消](https://sea.lisaanmasry.org/online/thesaurus.php?cat=1422&cn=2&language=EG&ui=)、Yaani Eh の[予約](https://yaanieh.com/word/hagz/)・[予約する](https://yaanieh.com/word/hagaz/)・[確認する](https://yaanieh.com/word/itakkid/)・[支払う](https://yaanieh.com/word/dafa/)を照合。itlaġa は取消になる（完了）、mumkin／lāzim＋裸の非過去、hadfaʕ の未来、lissa miš akīd（まだ未確定）を練習。ʔ・ʕ・ḥ・ġ、重子音を四段表示で区別する。
- [ノビーン語調査編](#lesson/10/23)は提示した例の出所・例中の話者・実際の発話者を分ける聞き返し。既存23・458・459の語注、６通し音声、応用４文を追加・校訂。[誰](https://yaanieh.com/word/min-who/)・[聞く](https://yaanieh.com/word/simi/)・[Bohnemeyer（刺激と応答）](https://www.acsu.buffalo.edu/~jb77/Handouts/SOAS_handout.pdf)を参照。出所の記録は本人が許可した場合のみ、個人名は不要なら記録しない、ノビーン語の実例や録音・公開の承諾を作らない。媒介語のカイロ口語教材。
- 累計301課（入門８、調査３、訪問106、発掘90、旅行94）、3,942カード、295会話、発音47項目、文法198課、語彙1,520項目、応用450文。既存２声の通し11文、カイロ口語単語クリップ連結７文（14 MP3新規）、逐語連続８文、通常・低速。標準アラビア語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存ID・模擬学習記録、逐語４段、採点を検証。新規連結音声と応用文は自然な通し発話ではなく、母語話者校閲と実機試聴は未了。


### 2026-12-29 JST — 第340版・訪問107　確認済みの番号対応と保留資料を引き継ぐ

- [訪問107](#lesson/301/0)に12カード、[会話６往復](#talk/295)、[聞き取り３問](#copticlisten/301)、能動発話４文を追加。訪問106に続く架空の写本Ｂ。今回、目録項目42と画像9がＢを指すことを目録記載と画像ラベルで照合できた設定。台帳旧番号17のＢとの対応は未確認、現行所蔵記号は空欄のまま。対応・根拠・状態・次の作業を表で分け、数字の一致だけを同一資料の根拠にしない。閲覧・撮影・複製・引用・公開の許可とも分ける。実際の資料番号、規則、発言ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、Yaani Eh の[確認する](https://yaanieh.com/word/itakkid/)・[旧い](https://yaanieh.com/word/adim/)・[出典](https://yaanieh.com/word/masdar/)、[TEI P5 §11.4](https://tei-c.org/release/doc/tei-p5-doc/en/html/MS.html)を照合。双数 -ēn、min＋根拠、lissa miš akīd、lāzim＋裸の非過去、ʔ・ʕ・ṣ・ḫ・重子音を復習。既存音声の itʔakkadna と辞書の itʾakkidna の表記差は明示。
- [ノビーン語調査編](#lesson/10/458)は実際の発話者・聞いた人・例の提示者を分け、伝聞の出所、匿名での記録・出所だけの記録の可否を尋ねる。既存23・458・460の語注、６通し音声、応用４文。[聞く](https://yaanieh.com/word/simi/)・[誰](https://yaanieh.com/word/min-who/)・[Bohnemeyer（刺激・課題・応答）](https://www.buffalo.edu/~jb77/Handouts/SOAS_handout.pdf)を参照。録音・公開・調査参加・個人識別情報の同意は別。ノビーン語の語形ではなくカイロ口語の架空例。
- 累計302課（入門８、調査３、訪問107、発掘90、旅行94）、3,954カード、296会話、発音47項目、文法198課、語彙1,520項目、応用458文。既存２声の通し12文と単語クリップ連結６文（12 MP3新規）、逐語連続８文、通常・低速。標準アラビア語へ自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice で４段表示、索引、採点、既存ID・模擬学習記録の保持を検証。新規連結音声・応用文の自然な文韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第341版・発掘91　作業版・元画像・処理記録の三者を再照合する

- [発掘91](#lesson/302/0)に12カード、[会話６往復](#talk/296)、[聞き取り３問](#diglisten/302)、能動発話４文を追加。発掘90の続きの架空の写真12番Ａ・作業版Ｂ02。元画像の４行×４列、備考の範囲１〜２行・３〜４列（回転なし）、作業版２行×２列と二つの印を三者照合表にまとめる。画像番号と版番号、備考の記載の有無、実際の処理結果を別々に確認し、再照合完了前に結果を確定しない。元画像の上書きや送付・公開許可とは分ける。実資料の番号・実測・管理規則・発言ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 命令形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/053.html)、Yaani Eh の[見直す・確認する rāgiʕ](https://yaanieh.com/word/ragaa/)・[コピー](https://yaanieh.com/word/nuskha/)・[確認する itʔakkid](https://yaanieh.com/word/itakkid/)、[Archaeology Data Service のファイル単位メタデータ](https://archaeologydataservice.ac.uk/help-guidance/instructions-for-depositors/file-level-metadata/)・[命名と版管理](https://archaeologydataservice.ac.uk/help-guidance/how-to-prepare-data/file-naming-and-versioning/)を照合。mumkin／lāzim＋裸の非過去、双数 -ēn、命令形 šūf、受動分詞 maktūb、baʕd＋名詞、ʔ・ʕ・ṣ・ḥ・ḫ・冠詞同化を練習。
- [ノビーン語調査編](#lesson/10/458)は伝聞の出所不明を明示し、再確認と「不明」との記録の可否を尋ねる。既存23・458・459の語注、６通し音声、応用４文。[分からない](https://yaanieh.com/word/mish-aaref/)・[尋ねる](https://yaanieh.com/word/saal/)・[出所](https://yaanieh.com/word/masdar/)を照合。推測で出所を補わず、断られたときは記録・追問をしない。録音・公開・研究参加の同意とは区別する。ノビーン語ではなく媒介語のカイロ口語作例。
- 累計303課（入門８、調査３、訪問107、発掘91、旅行94）、3,966カード、297会話、発音47項目、文法198課、語彙1,520項目、応用466文。既存２声の通し10文・単語クリップ連結８文（16 MP3新規）、逐語連続８文、通常・低速を用意。標準アラビア語へ自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存ID・模擬学習記録・逐語４段表示・採点を検証。新規連結音声と応用文の自然な文韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第342版・旅行95　新予約の確定通知と乗車地点を再確認する

- [旅行95](#lesson/303/0)に12カード、[会話６往復](#talk/297)、[聞き取り３問](#travellisten/303)、能動発話４文を追加。旅行94の後、ハルガダの架空の迎車予約が確定した設定。旧予約は取消済み、新予約番号625、二つ目の入口、朝10時は変更なし。新旧比較表と数字の復唱で、予約番号・車両登録番号を区別する。料金・条件・正確な乗車地点、車両・運転手は元の予約経路で別途照合し、不一致なら乗車しない。実在の交通便・運賃・規則・安全性を断定しない。架空会話でカイロ口語、地域方言やノビーン語ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/001.html)、Yaani Eh の[予約](https://yaanieh.com/word/hagz/)・[メッセージ](https://yaanieh.com/word/risala/)・[確認する](https://yaanieh.com/word/itakkid/)・[入口](https://yaanieh.com/word/madkhal/)を照合。di／da の性、itʔakkadna min、連語 raʔm il-ḥagz、疑問詞 ēh、nafsu、ʔabl ma＋裸の非過去、ʔ・ʕ・ḫ・ġ・長母音・重子音、数字列の復唱を練習。既存の itʔakkadna は辞書の itʾakkidna と表記差がある。
- [ノビーン語調査編](#lesson/10/458)は伝聞の出所が判明した場合と不明のままの場合の記録を区別するよう、既存23・458・459の語注、６通し音声、能動発話４文を校訂。[知られている](https://yaanieh.com/word/maruf/)・[確認する](https://yaanieh.com/word/itakkid/)・[出所](https://yaanieh.com/word/masdar/)を参照。出所確認と記録の許可、話者の同定、録音・研究参加・公開の同意は別。カイロ口語による媒介語の教材用作例。
- 累計304課（入門８、調査３、訪問107、発掘91、旅行95）、3,978カード、298会話、発音47項目、文法198課、語彙1,520項目、応用474文。既存２声の通し９文・単語クリップ連結９文（18 MP3新規）、逐語連続８文、通常・低速。標準アラビア語へ自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存ID・模擬学習記録・逐語４段表示・採点を検証。新規連結音声と応用文の自然な文韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第343版・訪問108　未確認の旧台帳番号の参照対象を確かめる

- [訪問108](#lesson/304/0)に12カード、[会話６往復](#talk/298)、[聞き取り３問](#copticlisten/304)、能動発話４文を追加。訪問107の続きの架空の写本Ｂ。目録42・画像9はＢとの対応確認済み。旧台帳番号17は下の行にあり名称が不明瞭で、参照対象はまだ未確認。位置・出典・対応の確かさを分け、現行所蔵記号欄は空欄。別資料とも断定しない。記載位置を記録する許可と閲覧・撮影・複製・引用・公開の許可を区別する。実際の写本番号や発言、施設規則ではない。カイロ口語作例でコプト語・ノビーン語ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 関係詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 名詞の連語](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/033.html)、Yaani Eh の[同じ](https://yaanieh.com/word/nafs/)・[明瞭](https://yaanieh.com/word/wadih/)・[出典](https://yaanieh.com/word/masdar/)・[確認する](https://yaanieh.com/word/itakkid/)、[TEI P5 §11.4](https://tei-c.org/release/doc/tei-p5-doc/en/html/MS.html)を照合。nafs＋名詞、illi taḥt、受動分詞 maktūb、非動詞文の否定 miš、連語 ism il-maḫṭūṭ、女性形 fāḍya と目的語接尾辞 -ha、ʔ/ʕ/ṭ/ḍ/ḫ/ḥ と冠詞同化を復習。
- [ノビーン語調査編](#lesson/10/458)は出所確認の根拠と記録範囲の許可を別々に尋ねる。既存23・458・459の語注、６通し音声、能動発話４文を校訂。[確認する](https://yaanieh.com/word/itakkid/)・[出所](https://yaanieh.com/word/masdar/)・[書く](https://yaanieh.com/word/katab/)を参照。個人名不要なら記録しない。録音・公開・研究参加の同意とは別。媒介語のカイロ口語による架空例。
- 累計305課（入門８、調査３、訪問108、発掘91、旅行95）、3,990カード、299会話、発音47項目、文法198課、語彙1,520項目、応用482文。既存２声の通し９文・単語クリップ連結９文（18 MP3新規）、逐語連続８文、通常・低速。標準アラビア語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存ID・模擬学習記録・逐語４段表示・採点を検証。新規連結音声と応用文の自然な文韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第344版・発掘92　照合結果を報告し再処理の箇所を分ける

- [発掘92](#lesson/305/0)に12カード、[会話６往復](#talk/299)、[聞き取り３問](#diglisten/305)、能動発話４文を追加。発掘91の続きの架空の写真12番。期待されるＢ02（２行×２列、左下の星・右上の三角）と、新たに受領したＢ02（左下の星・左上の三角）の模式図を比較。番号と寸法、星の位置は確認済み、三角の位置は不一致、原因未確認として報告する。再処理時には元画像Ａを保持して別の作業版を作る。記録・送付・公開の許可とは別。実測情報や実際の処理結果、規則、研究者の発言ではない。カイロ口語の作例。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 名詞修飾・関係詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/037.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 受動分詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/058.html)、Yaani Eh の[合っている](https://yaanieh.com/word/mazbut/)・[位置](https://yaanieh.com/word/makan/)・[否定](https://yaanieh.com/word/mish/)、[Archaeology Data Service の命名と版管理](https://archaeologydataservice.ac.uk/help-guidance/how-to-prepare-data/file-naming-and-versioning/)を照合。maẓbūṭ（正しい）、miš fi makānha（本来の位置にない）、-ēn（双数）、-ha、lāzim＋裸の非過去、zayy ma hiyya、ʔ/ʕ/ẓ/ṭ/ṣ/ḥ と冠詞同化を練習。既存 itʔakkadna と辞書 itʾakkidna の転写差を注記。
- [ノビーン語調査編](#lesson/10/458)は出所の関係（直接・伝聞）と個人名を含まない記録範囲を復唱し、訂正を求める。既存23・458・459の語注、６通し音声、能動発話４文。[繰り返す](https://yaanieh.com/word/mumkin-tiid/)・[理解する](https://yaanieh.com/word/fihim/)・[正しい](https://yaanieh.com/word/mazbut/)を照合。記録許可を推定せず、拒否されたら追問しない。録音・公開・調査参加とは別。ノビーン語の語形ではなく媒介語のカイロ口語作例。
- 累計306課（入門８、調査３、訪問108、発掘92、旅行95）、4,002カード、300会話、発音47項目、文法198課、語彙1,520項目、応用490文。既存２声の通し７文・単語クリップ連結11文（22 MP3新規）、逐語連続８文、通常・低速。標準アラビア語への自動切替なし。再ビルド・validate・check-dialogues・check-arrows・check-course・check-voice、既存ID・模擬学習記録・逐語４段表示・採点を検証。新規連結音声と応用文の自然な文韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第345版・旅行96　予約番号と車両・運転手・料金を別々に照合する

- [旅行96](#lesson/306/0) を追加。架空の新予約番号625は一致するが、実車の登録番号は不一致、運転手・総料金・追加料金・条件は未確認という設定。元の予約窓口で照合してから判断する。12表現・6往復の会話、聞き取り3問、比較表、記憶術、能動発話4文、旅行95への相互導線。カイロ口語の作例であり、実際のハルガダの配車情報・料金・地域語形・安全性ではない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞文の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[maẓbūṭ](https://yaanieh.com/word/mazbut/)・[itʔakkid](https://yaanieh.com/word/itakkid/) を照合。miš と lissa miš の対を記憶する。
- [ノビーン語調査編](#lesson/10/458) は復唱に対する訂正を受け入れ、訂正後の情報と記録の範囲を確認する。23・458・459の語注、既存６通し音声、応用４文。訂正を録音・公開・研究参加の同意と混同しない。断られたら記録と追問を止める。ノビーン語そのものではなく媒介語のカイロ口語。
- 累計307課（入門8、調査3、訪問108、発掘92、旅行96）、4,014カード、301会話、発音47項目、文法198課、語彙1,520項目、応用498文。既存のカイロ口語2声の通し4文・連結音声8文（16 MP3新規）、逐語連続8文、通常・低速。標準アラビア語へ自動切替しない。build、validate、check-dialogues、check-arrows、check-course、check-voice、構文、既存ID・模擬学習記録・4段表示・採点を検証。自然な文韻律・母語話者校閲・実機試聴は未了。


### 2026-12-29 JST — 第346版・訪問109　台帳の記載位置・出典を担当者へ引き継ぐ

- [訪問109](#lesson/307/0) を追加。架空写本Ｂの目録42・画像9の対応は確認済み、旧台帳番号17の記載位置はＢの行の下と確認済みだが、名前が不明瞭で参照対象は未確認。現行所蔵記号の確定欄は空欄のまま、台帳の位置と出典を担当者に引き継ぐ。12表現・6往復・聞き取り3問・比較表・記憶術・能動発話4文・訪問108との相互導線。カイロ口語の架空作例であり、コプト語典礼文、実在資料・施設の閲覧・撮影・公開許可とは別。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)、[saʔal](https://yaanieh.com/word/saal/)・[masʔūl](https://yaanieh.com/word/masul/) を照合。
- [ノビーン語調査編](#lesson/10/458) は訂正後の記録を提示し、記録する部分としない部分を区別。23・458・459の語注、既存6通し音声、応用4文、bass「だけ」と min ġēr「～なしで」。例・氏名・出所・録音・公開・調査参加の許可を混同せず、拒否なら記録・追問を止める。ノビーン語そのものではなく媒介語のカイロ口語作例。
- 累計308課（入門8、調査3、訪問109、発掘92、旅行96）、4,026カード、302会話、発音47項目、文法198課、語彙1,520項目、応用506文。既存カイロ口語2声の通し4文・単語クリップ連結8文（16 MP3新規）、逐語連続8文、通常・低速。標準アラビア語への自動切替なし。build、validate、check-dialogues、check-arrows、check-course、check-voice、構文、既存ID・模擬学習記録・逐語4段表示・採点を検証。新規連結音声の自然な文韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第347版・発掘93　再作成版Ｂ03の番号・印・備考を照合する

- [発掘93](#lesson/308/0) を追加。架空写真12番Ａから別に作成したＢ03を旧版Ｂ02と区別。三角印が右上の対応位置にあることと、備考に版03と記載されていることを確認する。星・寸法は再照合未完了、送付許可も未取得と分け、元画像と旧版を保持する。12表現・6往復・聞き取り3問・比較表・記憶術・能動発話4文・発掘92との相互導線。実在資料・施設の規則・人物の発言ではないカイロ口語の作例。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[nusḫa](https://yaanieh.com/word/nuskha/)・[baʕat](https://yaanieh.com/word/baat/)・[maktūb](https://yaanieh.com/word/maktub/) を照合。
- [ノビーン語調査編](#lesson/10/458) は承諾済みの記録範囲だけを再提示し、拒否された部分を再質問しない。23・458・459の語注、既存6通し音声、応用4文。ha-・miš ha-と bass で記録する範囲と記録しない範囲を区別。全部拒否されたら記録しない。録音・公開・参加の許可と区別。ノビーン語そのものではない媒介語のカイロ口語。
- 累計309課（入門8、調査3、訪問109、発掘93、旅行96）、4,038カード、303会話、発音47項目、文法198課、語彙1,520項目、応用514文。既存カイロ口語2声の通し1文・単語クリップ連結11文（22 MP3新規）、逐語連続8文、通常・低速。標準アラビア語への自動切替なし。build、validate、check-dialogues、check-arrows、check-course、check-voice、構文、既存ID・模擬学習記録・4段表示・採点を検証。新規連結音声の自然な韻律、実機試聴、母語話者校閲は未了。



### 2026-12-29 JST — 第348版・旅行97　車両・運転手の確認結果と料金・条件を再照合

- [旅行97](#lesson/309/0) を追加。架空のハルガダの予約625に紐づく車両番号・運転手情報を元の窓口で照合して一致した設定。総額がすべて込みか、追加費用の有無、予約条件（乗車場所・時刻等）を別々に確認し、未確定なら乗らない練習。12表現・6往復・聞き取り3問・比較表・記憶術・能動発話4文・旅行96との相互導線。実際の運行・運賃・安全性・地域方言ではないカイロ口語の架空作例。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞文否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ lāzim](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/075.html)、[lissa](https://yaanieh.com/word/lissa/)・[šāmil](https://yaanieh.com/word/shamil/)・[maṣārīf](https://yaanieh.com/word/masarif/) を照合。
- [ノビーン語調査編](#lesson/10/458) は承諾済みの記録でも再提示を希望しない場合に繰り返さず終了する。23・459・461の語注、既存6通し音声、応用4文、[balāš](https://yaanieh.com/word/balash/) の「不要」の用法。読み返し拒否、記録許可撤回、録音・公開・参加の許可を分ける。ノビーン語そのものではなく媒介語のカイロ口語作例。
- 累計310課（入門8、調査3、訪問109、発掘93、旅行97）、4,050カード、304会話、発音47項目、文法198課、語彙1,520項目、応用522文。既存カイロ口語2声の通しを再利用・単語クリップ連結8文（16 MP3新規）、逐語連続8文、通常・低速。標準アラビア語への自動切替なし。build、validate、check-dialogues、check-arrows、check-course、check-voice、構文、既存ID・模擬学習記録・4段表示・採点を検証。新規連結音声の自然な韻律、実機試聴、母語話者校閲は未了。


### 2026-12-29 JST — 第348版補訂　音声で学ぶ文法と暗記ゲーム

- [文法の目次](#grammar) で体系文法8章106課とレベル別実践20章92課を分けた。学習目標、項目別の小見出し、前回の続き、章と課の選択、未習の絞り込み、例文検索を整備。ホームに入門会話と文法の入口を並べ、話者と文字の設定はヘッダーに移した。
- 全198課で、カイロ口語の既存合成音声による例文594文を通常速度・0.68倍速で個別または各課3文連続で聞ける。語順問題198問にもお手本音声を用意。各語の発音と4段表示、個別に指定した話者、従来の学習記録と課番号を維持した。
- 体系文法の章末に聞き取り24問と解説を追加。全28章の[テスト・暗記ゲーム](#grammar/games/0) は意味の四択、消えた一語、音声と訳の札合わせ、翻字の書き取り。各回5問または10問、札合わせは4組。誤答とヒントを使った例文を復習できる。成績は端末内のブラウザに保存し、語順問題の修了記録と分ける。
- 既存教材の例文・語注から出題。全章の到達、音声の対応と停止、四択・穴埋めの選択肢、採点と再挑戦、進捗の保持を検査した。次回は学習履歴を保ちながら、発音と文法を聞き分ける対照問題を引き続き拡充する。


### 2026-12-29 JST — 第349版・訪問110　写本の照合で分かった範囲と根拠を尋ねる

- [訪問110](#lesson/310/0) を追加。架空の修道院図書館で、窓口のチームに確認範囲を、担当者に確認方法を尋ねる。旧台帳で17の位置を確認し、判読できた名前の二文字と、まだ確定できない写本Ｂへの対応を区別する。12表現、6往復、聞き取り3問、比較表、記憶術、発話4文、前課との相互リンク。[訪問109](#lesson/307/9) の同定を保留する答えから肯定の aywa を外し、音声・訳・グロスを統一。資料や発言は架空で、実際の閲覧や公開の許可とは無関係。カイロ口語の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 非動詞文の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/004.html)、[ʕirif](https://yaanieh.com/word/irif/)・[izzāy](https://yaanieh.com/word/izzay/) と、[コプト正教会の修道院紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/) の写本図書館の語彙を照合。典礼コプト語は含まない。
- [ノビーン語調査編](#lesson/10/91) は保存許可の撤回後に対象範囲を確認する練習。91・93・109の語注と発話4文を追加。音声で部分・全体・バックアップを聞き分け、[masaḥ](https://yaanieh.com/word/masah/) の未来と完了を区別する。調査の媒介語はカイロ口語。過去の復習欄は折りたたみ、内容を保持。
- 累計311課（入門8、調査3、訪問110、発掘93、旅行97）、4,062カード、305会話、発音47項目、文法198課、語彙1,520項目、応用530文。カイロ口語の既存2文と単語クリップ連結10文（2声、20 MP3新規）、通常・低速。標準アラビア語への自動切替なし。ビルド、整合性、会話・矢印・文法ゲーム、4段表示・採点・既存ID・模擬学習記録、音声参照とデコードを検査。連結音声の自然な抑揚、母語話者校閲、実機試聴は未確認。


### 2026-12-29 JST — 第349版補遺　単語帳の絵札、語形ゲーム、初回の読み込み

- [単語帳](#words) の全113分野・1,520語で、16場面の挿絵と語別の絵記号を組み合わせた絵札を表示。男女2声・通常と低速を従来の単語IDで再生する。絵記号は意味を思い出すための手がかり。抽象的な意味は日本語訳と覚え方を併読する。
- [絵札・単語テスト](#vocab) は想起、聞き取り、絵からの四択、音と絵のペア、書き取り。分野・検索結果・しおりで語を選べる。正解と苦手を端末に記録し、誤答を再出題する。
- [動詞活用・名詞ゲーム](#morph) は動詞24語×8人称×4系列の768問、複数63問、双数50問、連語形52問。音声付きだけに絞ると357問（動詞227・複数28・双数50・連語形52）。うち複数の2問は例文で聞く。未収録の語形では音声ボタンを表示しない。
- ホーム・単語帳・文法などは軽量データで開始し、現地教材・全用例・3Dなどを必要時に読み込む。公開版の初回スクリプト合計は約7.65 MBから約1.62 MBへ（未圧縮、画像・書体等は別計）。チェックでは全語の絵札と男女音声、全語形の選択肢・正答、復習、軽量版から全課への切替を検証した。既存の課・語彙の番号は維持。
- 次回は未収録の動詞・複数形の発音を優先する。教材または音声索引を変えた際は build-start.mjs で初期データを更新し、全課への切替も確認する。

### 2026-12-29 JST — 第350版・発掘94　星の位置と寸法を記録し、送付前に許可を確かめる

- [発掘94](#lesson/311/0) は写真12の作業版Ｂ03を照合する架空の会話。図で左下の星と２行×２列を確認し、備考への追記、全体の確認、送付許可を区別する。発掘93と相互リンク。12表現・６往復・聞き取り３問・記憶術・発話４文。質問と返答で ragiʕt の主語が入れ替わる点と語末の ʕt、mumkin の後の nibʕat を練習。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、Yaani Eh の [rāgiʕ](https://yaanieh.com/word/ragaa/)・[baʕat](https://yaanieh.com/word/baat/) を照合。実際の資料や許可条件を示すものではない。
- [ノビーン語調査編](#lesson/10/111) に一部削除後の報告と通知希望の確認を追加。予備コピーの処理が済んでいないときの答えと、連絡を望まない場合の分岐を聞き取り・発話４文で練習。カイロ口語を媒介語とし、ノビーン語の語形は補わない。[masaḥ](https://yaanieh.com/word/masah/) と [imta](https://yaanieh.com/word/imta/) を照合。
- 累計312課（入門８・調査３・訪問110・発掘94・旅行97）、4,074カード、306会話、発音47項目、文法198課、語彙1,520項目、応用538文。既存カイロ口語の単語音声から12文×２声の24 MP3を作成。通常・低速、標準語への自動切替なし。軽量データを再生成し、全課への切替、既存ID、模擬学習記録、会話、逐語４段、採点、復習、音声参照・デコードを検査。連結音声の抑揚、母語話者による校閲と実機試聴は未確認。

### 2026-12-30 JST — 第351版・旅行98　ハルガダで「10時」と「10分」を聞き分ける

- [旅行98](#lesson/312/0) は予約625の総額・追加費用・待機時間・入口と時刻を確認する６往復の会話。12表現、聞き取り３問、時計を選ぶ練習、答えを隠せるメモ、記憶術、発話４文、旅行97との相互リンク。金額・時間・条件は全て架空。時刻の ʕašara と名詞の前の ʕašar を[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/094.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞の名詞修飾用](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/089.html)で照合。Yaani Eh で [mitēn](https://yaanieh.com/word/mitein/)・[ginēh](https://yaanieh.com/word/gineh/)・[istanna](https://yaanieh.com/word/istanna/) を確認。
- [ノビーン語調査編](#lesson/10/112) に、予備コピーの削除通知を希望された場合に限って手段と文面を相談する聞き取りと役割交替４文を追加。カイロ口語での連絡用。ノビーン語の語形や実際の回答は含まない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、[abʕat と ibʕat](https://yaanieh.com/word/baat/)、[min ġēr](https://yaanieh.com/word/min-gher/) を照合。名前と内容を省いても匿名性は保証されない。
- 累計313課（入門８・調査３・訪問110・発掘94・旅行98）、4,086カード、307会話、発音47項目、文法198課、語彙1,520項目、応用546文。新規12文×２声の24 MP3は既存のカイロ口語単語音声を連結。通常・低速に対応し、標準アラビア語への自動切替なし。軽量版から全課への切替、既存ID、模擬学習記録、逐語４段、会話、採点と再挑戦、音声参照・デコードを検査。連結音声の抑揚、母語話者校閲と実機試聴は未確認。

### 2026-12-30 JST — 第352版・訪問111　写本の冒頭と末尾を照合する

- [訪問111](#lesson/313/0) は旧台帳17の引用を写本Ｂの画像９と比べる架空の６往復。12表現、見出し・本文・奥書の図、聞き取り３問、照合票、指で両端を示す記憶術、発話４文、訪問110への復習リンク。冒頭の一語は一致、末尾の一語は判読不能。写本の同定は保留。[awwil](https://yaanieh.com/word/awwil/) と [āḫir](https://yaanieh.com/word/akhir/)、[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[TEI P5 第11章の incipit と explicit](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/MS.html) を照合。[コプト正教会の公式紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/) は写本図書館の用語のみ参照。コプト語本文や実在の閲覧条件は示さない。
- [ノビーン語調査編](#lesson/10/153) は通知文の修正、読み上げ、送信を分け、断られたら送信を取りやめる役割練習４文を追加。調査の媒介語はカイロ口語。ノビーン語の発話は含めない。Yaani Eh で [直す](https://yaanieh.com/word/addil/) と [送る](https://yaanieh.com/word/baat/) を確認。
- 累計314課（入門８・調査３・訪問111・発掘94・旅行98）、4,098カード、308会話、発音47項目、文法198課、語彙1,520項目、応用554文。新規12文×２声の24 MP3は既存のカイロ口語単語音声を連結。通常・低速に対応し、標準アラビア語への自動切替なし。既存ID、模擬学習記録、逐語４段、会話、採点と再挑戦、軽量版からの切替、音声参照・デコードを検査。連結部分の抑揚、母語話者校閲、実機試聴は未確認。

### 2026-12-30 JST — 第353版・発掘95　写真12番の第３列と第３行を聞き分ける

- [発掘95](#lesson/314/0) は作業版Ｂ03の切り出しを元画像Ａの上で確かめる架空の６往復。縦の列と横の行を指し、開始列と最終行を答えてから、正解図で星と三角の位置を照合する。12表現、聞き取り３問、図での復習、発話４文、発掘94との相互リンク。照合完了と送付許可を分けて練習。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 序数](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/095.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 最後と第２](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/096.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 禁止形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/053.html)、Yaani Eh の [tālit](https://yaanieh.com/word/talit/)・[tāni](https://yaanieh.com/word/tani/) を照合。
- [ノビーン語調査編](#lesson/10/117) に未送信メッセージの下書きを残すか消すか確認する練習を追加。連絡の中止と削除の完了を区別する。別の録音を指す場合と比較し、目的語接尾辞を聞き分ける。発話４文は調査の媒介語のカイロ口語で、ノビーン語の語例は含まない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html) と [masaḥ の活用](https://yaanieh.com/word/masah/) を確認。
- 累計315課（入門８・調査３・訪問111・発掘95・旅行98）、4,110カード、309会話、発音47項目、文法198課、語彙1,520項目、応用562文。新規12文×２声の24 MP3はカイロ口語の既存単語音声を連結。通常・低速に対応し、標準アラビア語への自動切替なし。既存IDと模擬学習記録、逐語４段、軽量版からの切替、会話、図の選択範囲、採点・再挑戦、音声参照とデコードを検査。連結音声の抑揚、母語話者の校閲、実機試聴は未確認。

### 2026-12-30 JST — 第354版・旅行99　ハルガダで迎えを10時半に変更する

- [旅行99](#lesson/315/0) は予約625の待機時間を超えそうなときに配車窓口へ電話する架空の６往復。nuṣṣ sāʕa（30分間）と ʕašara wi-nuṣṣ（10時半）、追加20ポンドと総額220ポンドを聞き分ける。時刻と金額は練習用。12表現、聞き取り３問、照合用のメモ、発話４文、旅行98との相互リンクを追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻表現](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/094.html)、Yaani Eh の [変更する](https://yaanieh.com/word/ghayyar/)・[追加](https://yaanieh.com/word/ziyada/)・[ポンド](https://yaanieh.com/word/gineh/) を照合。
- [ノビーン語調査編](#lesson/10/180) に携帯と紙のノートから連絡先を消す練習を追加。両方からの削除を求められた場合に、作業済みの携帯と未処理の紙を分けて報告する。発話４文は媒介語のカイロ口語で、ノビーン語の語例は含まない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html) と [masaḥ の活用](https://yaanieh.com/word/masah/) で形を確認。
- 累計316課（入門８・調査３・訪問111・発掘95・旅行99）、4,122カード、310会話、発音47項目、文法198課、語彙1,520項目、応用570文。新規12文×２声の24 MP3は既存のカイロ口語単語音声を連結。通常・低速に対応し、標準アラビア語への自動切替なし。既存ID、模擬学習記録、逐語４段、会話、復習リンク、採点・再挑戦、軽量版からの切替、音声参照と全18,432ファイルのデコードを検査。連結音声の抑揚、母語話者の校閲と実機試聴は未確認。

### 2026-12-30 JST — 第355版・訪問112　別画像で読む末尾と写本の同定

- [訪問112](#lesson/316/0) は修道院の図書館で画像９と10を比べる架空の６往復。末尾の一語を再確認し、冒頭と末尾の一致・本文全体の照合・写本の同定を区別する。12表現、聞き取り３問、照合メモ、発話４文、訪問111との相互リンクを追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、Yaani Eh の [nafs](https://yaanieh.com/word/nafs/)・[āḫir](https://yaanieh.com/word/akhir/)、[TEI P5 第11章](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/MS.html)、[コプト正教会の写本図書館の用語](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/) を照合。実在の施設の閲覧条件やコプト語の本文は示していない。
- [ノビーン語調査編](#lesson/10/186) には紙の控えを作る許可と、控えが既にあるかを区別する聞き取りを追加。未確認・あり・なしの返答を含む発話４文は媒介語のカイロ口語。ノビーン語の語例は含まない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 存在文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/006.html) と [nusḫa](https://yaanieh.com/word/nuskha/) を確認。
- 累計317課（入門８・調査３・訪問112・発掘95・旅行99）、4,134カード、311会話、発音47項目、文法198課、語彙1,520項目、応用578文。カイロ口語の既存単語音声を連結して12文×２声を追加。通常・低速に対応し、標準アラビア語への自動切替なし。公開版の教材テストで既存ID・模擬学習記録、４段表示、音声参照、会話・採点・復習を確認。新規24本のMP3フレームを検査。連結音声の自然さ、母語話者校閲、実機試聴は未確認。

### 2026-12-30 JST — 第356版・発掘96　作業画像Ｂ03の送付先と転送の許可

- [発掘96](#lesson/317/0) は修復担当者に確認用の画像を送る架空の６往復。abʕat・tibʕat・yibʕat の語頭で送り手を聞き分け、Ｂ03の送付、元画像Ａの送付、同僚への転送を個別に判断する。12表現、聞き取り３問、送付条件の表、発話４文、発掘95との相互リンクを追加。実在の発掘現場の許可条件は示さない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 義務](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/075.html)、Yaani Eh の [送る](https://yaanieh.com/word/baat/)・[許可](https://yaanieh.com/word/izn/)・[限定の「だけ」](https://yaanieh.com/word/bass/) を照合。
- [ノビーン語調査編](#lesson/10/189) にファイルごとに連絡先の有無を確認する練習を追加。「まだ調べていない」と「確認したが番号はない」を区別し、二つのファイルについて交替で４文を発話する。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 動詞否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html) を参照。調査の媒介語のカイロ口語で、ノビーン語の語例は含まない。
- 累計318課（入門８・調査３・訪問112・発掘96・旅行99）、4,146カード、312会話、発音47項目、文法198課、語彙1,520項目、応用586文。カイロ口語の単語音声を連結して12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存ID、模擬学習記録、逐語４段、会話、採点・再挑戦、復習リンク、軽量版の切替、音声参照、全18,480ファイルのデコードを検査。連結音声の抑揚、母語話者の校閲と実機試聴は未確認。

### 2026-12-30 JST — 第357版・旅行100　ハルガダで迎車の待機時間と連絡方法を確かめる

- [旅行100](#lesson/318/0) に配車窓口との架空の６往復、12表現、聞き取り３問、復唱４文、旅行99との相互リンクを追加。変更後の起点の午前10時半と、そこからの15分間を長針で区別する。運転手に電話し、応答がなければ窓口へ予約番号と現在地を送る練習。実在のサービスの条件は示さない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 時刻](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/094.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[待つ](https://yaanieh.com/word/istanna/)・[送る](https://yaanieh.com/word/baat/)を照合。
- [ノビーン語調査編](#lesson/10/195) では二つ目のファイルの担当者と共同照合の時刻を決め、予定と完了を別々に記す。ha-n-rāgiʕ と ḫallaṣ-na の「私たち」の位置を聞き分け、４文で役を交替。媒介語のカイロ口語による作例で、ノビーン語の発話は含まない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/052.html)を参照。
- 累計319課（入門８・調査３・訪問112・発掘96・旅行100）、4,158カード、313会話、発音47項目、文法198課、語彙1,520項目、応用594文。既存のカイロ口語の単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応、標準アラビア語への自動切替なし。旧課・旧会話の順序と内容、模擬学習記録、逐語４段、会話、採点と再挑戦、復習リンク、軽量版の切替、音声参照、全18,504ファイルのデコードを検査。連結音声の抑揚は母語話者による校閲と実機での試聴が未了。

### 2026-12-30 JST — 第357版補遺　アインのカナ表記

- アイン ʕ の目印を「ア゛」に統一。ʕa・ʕi・ʕu・ʕe・ʕo は順にア゛・ア゛イ・ア゛ウ・ア゛エ・ア゛オ。長母音には「ー」を加え、母音を伴わないときは小さい「ァ゛」を使う。重子音と -iyya の既存の目印は維持した。
- [故障とトラブル](#words/6/63) の「故障」عطل ʕuṭl は「ア゛ウㇳㇽ」。ʕ・ṭ・L をそれぞれ添える。「記号の見方」に発音を聞ける例を置き、余分なアを挿入しないことを明記した。以前のカナも検索に使える。
- 翻字と音声キーは変更なし。アインを含む2,927件の読み、上付きの記号、検索、文字対応、練習、持ち出し版を検査した。

### 2026-12-30 JST — 第358版・訪問113　旧台帳と現在の請求記号を結ぶ記録を探す

- [訪問113](#lesson/319/0) は修道院の図書館で写本Ｂを調べる架空の６往復。旧台帳の17の位置、注記の判読、目録42と現行請求記号の区別を調査票の図で確認。12表現、聞き取り３問、再照会４文、訪問112との相互リンクを追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 存在文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/006.html)、[アレクサンドリア図書館の写本引用例](https://www.bibalex.org/libraries/presentation/publications/WEB%202024%20Ba%20Manual%20Ar%20Final%20Oct%202024.pdf#page=203)、[TEI P5 の旧識別子](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/ref-altIdentifier.html)と[コプト正教会の写本図書館の用語](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)を照合。実在の資料番号や施設の利用条件は示していない。
- [ノビーン語調査編](#lesson/10/201) に語末の再聴と保留の練習を追加。語頭と語末を指で示し、聞き取れない音を脱落と決めず、次回の確認まで４文で相談する。[口語辞書 Yaani Eh の lissa](https://yaanieh.com/word/lissa/)を照合。発話は媒介語のカイロ口語で、ノビーン語の音形は作っていない。
- 累計320課（入門８・調査３・訪問113・発掘96・旅行100）、4,170カード、314会話、発音47項目、文法198課、語彙1,520項目、応用602文。カイロ口語の単語音声を連結した12文×２声の24 MP3を追加。通常と低速に対応、標準アラビア語への自動切替なし。旧課・旧会話・既存音声キー、模擬学習記録、逐語４段、聞き取りの採点と再挑戦、復習リンク、軽量表示、全18,528音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第359版・発掘97　Ｂ03の転送申請と使用目的

- [発掘97](#lesson/320/0) は作業画像Ｂ03の転送を申請する架空の６往復。前課の受取人が次の送り手になる場面で、mīn illi と li-mīn、申請書の提出と画像の送信を区別。12表現、受け渡しの図、聞き取り３問、発話４文、発掘96との相互リンクを追加。実際の現場の許諾条件は示さない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、口語辞書 Yaani Eh の[送る](https://yaanieh.com/word/baat/)・[書く](https://yaanieh.com/word/katab/)・[許可](https://yaanieh.com/word/izn/)・[まだ](https://yaanieh.com/word/lissa/)を照合。
- [ノビーン語調査編](#lesson/10/210) に録音２の前後の語を聞き、同じ語を単独と文中で言ってもらう練習を追加。it-tāni と tāni を指の動きで区別し、発音が変わると決めずに４文で確認する。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)を参照。音声は調査の媒介語であるカイロ口語の作例で、ノビーン語の語形や協力者の回答は含まない。
- 累計321課（入門８・調査３・訪問113・発掘97・旅行100）、4,182カード、315会話、発音47項目、文法198課、語彙1,520項目、応用610文。カイロ口語の単語音声を連結して12文×２声の24 MP3を追加。通常・低速に対応、標準アラビア語への自動切替なし。旧課・旧会話・音声キー、模擬学習記録、逐語４段、聞き取りの採点と再挑戦、復習リンク、軽量表示、全18,552音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第360版・旅行101　同じ入口の中と外

- [旅行101](#lesson/321/0) はハルガダで迎えの運転手に電話する架空の６往復。階段脇の旅行者、薬局の看板の下の車、その横の運転手を図で確認。guwwa と barra、車の wāʔfa と男性の wāʔif を12表現、聞き取り３問、言い換え４文で練習。旅行100と相互リンク。実在の施設配置や配車条件、現地の方言は示さない。東京外国語大学のエジプトのアラビア語教材で[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 色の形容詞](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/043.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 前置詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/024.html)を照合。
- [ノビーン語調査編](#lesson/10/218) に同じ文の反復と２回の発音の比較を追加。もう一度と２回目を区別し、差があると答えたときだけ位置を聞く。音声は媒介語のカイロ口語の作例。ノビーン語の発話や判断は補わない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と選択疑問を参照。聞き取り４問と発話４文。
- 累計322課（入門８・調査３・訪問113・発掘97・旅行101）、4,194カード、316会話、発音47項目、文法198課、語彙1,520項目、応用618文。カイロ口語の既存語音声を連結して12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。旧課・旧会話・音声キーの維持、模擬学習記録、逐語４段、聞き取りの採点と再挑戦、復習リンク、軽量表示、全18,576音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第361版・訪問114　注記の数字と番号の用途

- [訪問114](#lesson/322/0) は修道院の写本図書館で旧台帳の別画像を再読する架空の６往復。17の横の注記末尾は19と読めても、直前の語は未読。写本Ｂの目録番号42と区別し、現行請求記号を推定で埋めない。12表現、調査票の図、聞き取り３問、発話４文、訪問113との相互リンクを追加。東外大の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 存在文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/006.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 比較形](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/041.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/090.html)、[コプト正教会の写本図書館の用例](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)と[TEIの別識別子](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/ref-altIdentifier.html)を参照。実在の台帳、利用条件、コプト語の本文は扱わない。
- [ノビーン語調査編](#lesson/10/222) に停止とメモの許可を分ける聞き取り４問・発話４文を追加。終了の希望があれば質問を重ねず、お礼で終える。音声は媒介語のカイロ口語のみ。東外大の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 未来形の否定](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/014.html)、[Yaani Eh の katab](https://yaanieh.com/word/katab/)を照合。
- 累計323課（入門８・調査３・訪問114・発掘97・旅行101）、4,206カード、317会話、発音47項目、文法198課、語彙1,520項目、応用626文。カイロ口語の既存単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、聞き取りの採点・再挑戦、復習リンク、軽量表示、全18,600音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第362版・発掘98　申請の受領と転送の承認

- [発掘98](#lesson/323/0) は作業画像Ｂ03の転送申請への返事を読む架空の６往復。申請書の受領、受取人の所属についての追加照会、書面での承認待ちを分け、調査者が大学名を返信する経路と修復担当者が画像を転送する経路を図にした。実在の発掘現場の規則は示さない。12表現、聞き取り３問、発話４文、発掘97との相互リンクを追加。東外大の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 命令形](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/053.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、口語辞書 Yaani Eh の[受け取る](https://yaanieh.com/word/istalam/)・[働く](https://yaanieh.com/word/ishtaghal/)・[書く](https://yaanieh.com/word/katab/)・[送る](https://yaanieh.com/word/baat/)・[まだ](https://yaanieh.com/word/lissa/)を照合。
- [ノビーン語調査編](#lesson/10/225) にメモの読み上げ、修正箇所の確認、訂正版の再読、旧稿の保存・削除の相談を追加。聞き取り４問と発話４文。２枚の紙を指しながら -ha が何を受けるかを追う。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 目的語接尾代名詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/068.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)を参照。発話は媒介語のカイロ口語のみ。ノビーン語の語形や話者の回答は補わない。
- 累計324課（入門８・調査３・訪問114・発掘98・旅行101）、4,218カード、318会話、発音47項目、文法198課、語彙1,520項目、応用634文。カイロ口語の単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、聞き取りの採点・再挑戦、復習リンク、軽量表示、全18,624音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第363版・旅行102　ハルガダでカメラを手元に残す

- [旅行102](#lesson/324/0) では迎えの運転手と合流した調査者が、カメラ入りの小さいバッグと後ろに積む大きいバッグを区別する。架空の６往復と12表現、配置図、聞き取り３問、発話４文、旅行101との相互リンクを追加。客の maʕāya と運転手の maʕāk で同じ人を指すことを手の動きで覚える。当地の方言や実際の積載条件は示さない。口語辞書 Yaani Eh の[バッグ](https://yaanieh.com/word/shanta/)・[置く](https://yaanieh.com/word/hatt/)・[だけ](https://yaanieh.com/word/bass/)を照合。
- [ノビーン語調査編](#lesson/10/229) ではメモを２枚用意し、訂正版だけか両方かを復唱する。旧稿の削除と控えの希望は別々に尋ねる。聞き取り４問、発話４文。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を参照。カイロ口語による調査の作例で、ノビーン語の語形や実在の話者の回答は含まない。
- 累計325課（入門８・調査３・訪問114・発掘98・旅行102）、4,230カード、319会話、発音47項目、文法198課、語彙1,520項目、応用642文。既存のカイロ口語の単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、聞き取りの採点と再挑戦、復習リンク、軽量表示、全18,648音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第364版・訪問115　写本Ｂの行と備考欄の19

- [訪問115](#lesson/325/0) は修道院の写本図書館で旧台帳の画像を担当者と照合する架空の６往復。罫線の上下と列見出しをたどり、19がＢの一行下の備考にあると確かめる。数字の用途は保留して、Ｂの請求記号欄は空ける。12表現、台帳の模式図、taḥtu の基準点の聞き分け、聞き取り３問、発話４文、訪問114との相互リンクを追加。[コプト正教会の修道院紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)の写本図書館という名称、[TEI P5 の別識別子](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/ref-altIdentifier.html)、[Yaani Eh の taḥt](https://yaanieh.com/word/taht/)を照合。コプト語の本文や実在施設の規則は扱わない。
- [ノビーン語調査編](#lesson/10/231) に、訂正後の控えの要否、紙とメールの選択、記名の希望を別々に尋ねる聞き取り４問・発話４文を追加。選択肢の順を替えて walla の前後を聞き分ける。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)を参照。媒介語のカイロ口語による作例で、ノビーン語の語形や実際の回答は含まない。
- 累計326課（入門８・調査３・訪問115・発掘98・旅行102）、4,242カード、320会話、発音47項目、文法198課、語彙1,520項目、応用650文。既存のカイロ口語の単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、聞き取りの採点と再挑戦、復習リンク、軽量表示、全18,672音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第365版・発掘99　画像Ｂ03の転送先と用途

- [発掘99](#lesson/326/0) は書面での承認が届いた後、修復担当者から指定の同僚へ作業画像を送る条件を読み取る架空の６往復。宛先と目的をそれぞれ限定する bass を聞き分け、「研究用」という広いメモを「本人が確認するためだけ」に直す。公開の可否を別に尋ねる。12表現、転送経路の図、聞き取り３問、発話４文、発掘98との相互リンクを追加。実在の発掘現場の規則は示さない。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、口語辞書 Yaani Eh の[届く](https://yaanieh.com/word/wisil/)・[送る](https://yaanieh.com/word/baat/)・[だけ](https://yaanieh.com/word/bass/)を照合。
- [ノビーン語調査編](#lesson/10/235) では控えへの記名を希望されたら綴りを尋ね、無記名なら書かないと応答する。宛先は声に出さず画面で一緒に確認する。聞き取り４問・発話４文で [ism](https://yaanieh.com/word/ism/) と [katab](https://yaanieh.com/word/katab/) を復習。媒介語のカイロ口語による作例で、ノビーン語の語形や実際の協力者の情報は含まない。
- 累計327課（入門８・調査３・訪問115・発掘99・旅行102）、4,254カード、321会話、発音47項目、文法198課、語彙1,520項目、応用658文。既存のカイロ口語の単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、聞き取りの採点と再挑戦、復習リンク、軽量表示、全18,696音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第366版・旅行103　降車前に二つのバッグを確認

- [旅行103](#lesson/327/0) はハルガダでの架空の６往復。旅行102で後ろに積んだ大きいバッグを降ろし、手元の小さいバッグと合わせて数える。kām šanṭa には双数 šanṭitēn で返し、カメラの所在と車内の忘れ物を確認する。anzil と anazzilha、tāni と tānya を対比。12表現、指さし図、聞き取り３問、発話４文、旅行102との相互リンクを追加。実在の交通サービスや地域方言の説明は含まない。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、口語辞書 Yaani Eh の[バッグ](https://yaanieh.com/word/shanta/)・[後ろ](https://yaanieh.com/word/wara/)・[忘れる](https://yaanieh.com/word/nisi/)・[何か](https://yaanieh.com/word/haga/)を照合。
- [ノビーン語調査編](#lesson/10/239) に、控えの宛先が違ったら送信を止め、訂正箇所を尋ねて画面で一緒に見直す聞き取り４問と発話４文を追加。自由に答える ēh と二択の walla を使い分ける。東外大の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、[間違い](https://yaanieh.com/word/ghalat/)・[送る](https://yaanieh.com/word/baat/)を参照。媒介語のカイロ口語の作例で、ノビーン語の語形や個人の宛先は含まない。
- 累計328課（入門８・調査３・訪問115・発掘99・旅行103）、4,266カード、322会話、発音47項目、文法198課、語彙1,520項目、応用666文。既存カイロ口語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応。標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、採点と再挑戦、復習リンク、軽量表示、全18,720音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第367版・訪問116　19の前に見える一字は頭文字か

- [訪問116](#lesson/328/0) は修道院の写本図書館で旧台帳を比べる架空の６往復。別ページの備考列で語全体を見てから、元のページの19の直前が同じ語の頭文字だけの省略形かを尋ねる。「一文字だけ見える」という観察と省略の判断、展開案を区別する。12表現、指さし図、聞き取り３問、発話４文、訪問115との相互リンクを追加。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、口語辞書 Yaani Eh の[同じ](https://yaanieh.com/word/nafs/)・[だけ／でも](https://yaanieh.com/word/bass/)、[TEI P5 の省略表記](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-abbr.html)と照合。[コプト正教会公式資料](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)は写本図書館の呼称のみを参照。実在の資料の読み、閲覧条件やコプト語の典礼文を示すものではない。
- [ノビーン語調査編](#lesson/10/243) に聞き取り４問、発話４文を追加。訂正した宛先を確かめ、メモだけか、控えも希望するかを二択で尋ねる。録音を送らないことも明示する。調査の媒介語であるカイロ口語の作例。ノビーン語の語形や協力者の情報は含まない。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)と口語辞書の[送る](https://yaanieh.com/word/baat/)を照合。
- 累計329課（入門８・調査３・訪問116・発掘99・旅行103）、4,278カード、323会話、発音47項目、文法198課、語彙1,520項目、応用674文。カイロ口語の既存単語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、採点・再挑戦、復習リンク、軽量表示、全18,744音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第368版・発掘100　画像Ｂ03の添付と宛先を照合する

- [発掘100](#lesson/329/0) は研究者と修復担当者が送信前の下書きを点検する架空の６往復。二つのファイル名に同じ03があるため、添付を開き、原画像をメールから外して作業用コピーを入れる。承認メールと宛先を照合し、送る相手と添付するものを別々に bass で限定する。12表現、ファイル名の比較図、聞き取り３問、発話４文、発掘99との相互リンクを追加。実在の許可条件や資料名は示さない。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、口語辞書 Yaani Eh の[画像](https://yaanieh.com/word/sura/)・[コピー](https://yaanieh.com/word/nuskha/)・[だけ／でも](https://yaanieh.com/word/bass/)・[送る](https://yaanieh.com/word/baat/)を照合。
- [ノビーン語調査編](#lesson/10/246) に聞き取り４問・発話４文を追加。本文と控えの両方から協力者の名前を外すか、送信前に尋ねて復唱する。[名前](https://yaanieh.com/word/ism/)と[外す（第３義）](https://yaanieh.com/word/shal/)を確認し、書いた名前を外すことと、これから名前を書かないことを区別。調査の媒介語であるカイロ口語の作例で、ノビーン語の発話や実名を含まない。
- 累計330課（入門８・調査３・訪問116・発掘100・旅行103）、4,290カード、324会話、発音47項目、文法198課、語彙1,520項目、応用682文。既存カイロ口語音声を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、採点・再挑戦、復習リンク、軽量表示、全18,768音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第369版・旅行104　ハルガダで帰りの車を頼む

- [旅行104](#lesson/330/0) は宿の受付で迎えの時刻と場所を確かめる架空の６往復。ʔuddām の「前／向かい」を聞いたら「通りを渡りますか」で道のどちら側かを確かめ、guwwa / barra で扉の内外を絞る。12表現、待ち合わせの図、聞き取り３問、発話４文、旅行103との相互リンクを追加。時刻も場所も練習用で、実際の交通や地域方言を示さない。東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、口語辞書 Yaani Eh の[車](https://yaanieh.com/word/arabiyya/)・[前／向かい](https://yaanieh.com/word/uddam/)・[渡る](https://yaanieh.com/word/adda/)・[待つ](https://yaanieh.com/word/istanna/)を照合。
- [ノビーン語調査編](#lesson/10/250) に聞き取り４問と発話４文。名前を外した[控え](https://yaanieh.com/word/nuskha/)を一緒に読み、ほかに[外す](https://yaanieh.com/word/shal/)箇所を尋ねる。この行[だけ](https://yaanieh.com/word/bass/)か、次の行も含むかを指で示し、二行なら [双数 -ēn](https://eu.lisaanmasry.org/online/download.php?id=pg1.1&send=y#page=16) で復唱する。送信の可否は別に確認する。調査の媒介語であるカイロ口語の作例で、ノビーン語の発話や実名は含まない。
- 累計331課（入門８・調査３・訪問116・発掘100・旅行104）、4,302カード、325会話、発音47項目、文法198課、語彙1,520項目と別枠の発掘語彙64項目、応用690文。カイロ口語の既存語音を連結し12文×２声の24 MP3を追加。通常・低速に対応し、標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、採点と再挑戦、復習リンク、軽量表示、全18,792音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第370版・訪問117　別紙の凡例と台帳の一字を照合する

- [訪問117](#lesson/331/0) は写本図書館の担当者と凡例の別紙を探し、19の前の一字を比べる架空の６往復。凡例で「別の写し」を表す印には点がある。台帳の画像では上部が不鮮明なので、miš bāyna「見えない」と記録し、点の有無も読みも保留する。12表現、比較図、聞き取り３問、発話４文、訪問116との相互リンクを追加。コプト語の本文は含まない。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[記号](https://yaanieh.com/word/alama/)・[形](https://yaanieh.com/word/shakl/)・[同じ](https://yaanieh.com/word/nafs/)、[TEI P5 の省略記号と頭文字による省略の区別](https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-abbr.html)を参照。[コプト正教会公式資料](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)は写本図書館の呼称のみに用い、実在の記号や許可条件を想定していない。
- [ノビーン語調査編](#lesson/10/254) で、二行を[外す](https://yaanieh.com/word/shal/)作業と、修正後の[控え](https://yaanieh.com/word/nuskha/)の残りを本人に今[送る](https://yaanieh.com/word/baat/)許可を区別。聞き取り４問・発話４文で、紙・相手・時計を手掛かりに対象・宛先・時点を復唱する。媒介語のカイロ口語による作例。ノビーン語の回答や実データは含まない。
- 累計332課（入門８・調査３・訪問117・発掘100・旅行104）、4,314カード、326会話、発音47項目、文法198課、語彙1,520項目と別枠の発掘語彙64項目、応用698文。既存カイロ口語の語音を連結し12文×２声の24 MP3を追加。通常・低速に対応し標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、復習リンク、採点と再挑戦、軽量表示、全18,816音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026-12-30 JST — 第371版・発掘101　届いたメールと開いた添付を区別する

- [発掘101](#lesson/332/0) は画像Ｂ03の作業用コピーを受け取った同僚と話す架空の６往復。メールが届いた段階、添付が開いた段階、写真の番号札とファイル名の数字を照合した段階を図で区別し、再送が必要か尋ねる。12表現、聞き取り３問、発話４文、発掘100との相互リンクを追加。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)と Yaani Eh の[届く](https://yaanieh.com/word/wisil/)・[まだ](https://yaanieh.com/word/lissa/)・[ファイル](https://yaanieh.com/word/malaff/)・[開ける](https://yaanieh.com/word/fatah/)・[開く](https://yaanieh.com/word/itfatah/)を照合。手を伸ばす、開く、指す動きで wiṣlit / itfataḥ / bāyin を覚える。メールを指す名詞を替え、女単 wiṣlit と男単 wiṣil を聞き比べる。
- [ノビーン語調査編](#lesson/10/258) に聞き取り４問・発話４文。送信を保留した控えを次回[見せる](https://yaanieh.com/word/warra/)[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と読み合わせの希望を別々に尋ねる。[tāni](https://yaanieh.com/word/tani/) の反復の意味を確認し、読み合わせだけを断られた場合と再提示自体を望まない場合を区別。調査の媒介語であるカイロ口語の教材用作例で、ノビーン語の回答や実際の資料は含まない。
- 累計333課（入門８・調査３・訪問117・発掘101・旅行104）、4,326カード、327会話、発音47項目、文法198課、語彙1,520項目と別枠の発掘語彙64項目、応用706文。カイロ口語の既存語音を連結して12文×２声の24 MP3を追加。通常・低速に対応し標準アラビア語への自動切替なし。既存の課・会話・音声キー、模擬学習記録、逐語４段、復習リンク、採点と再挑戦、軽量表示、全18,840音声のデコードを検査。母語話者による抑揚の確認と実機試聴は未了。

### 2026年12月30日　旅行105「迎えの車が見つからないとき」・読み合わせ手順

- 旅行編105課を追加した。ハルガダの宿で迎えの運転手が見つからないという教材用の架空場面で、受付へ伝える、電話で確認してもらう、入口の左右・待ち合わせ場所・番号を復唱する、という6往復・12表現を整えた。実在の配車、料金、時刻、アクセス、安全性は扱わず、旅行編104からの続きとして接続した。
- 各表現はアラビア文字・翻字・特殊カタカナ・日本語グロスの順で表示し、カイロ口語の既存語音だけを通常・低速で再生する。ma šuftiš、sawwāʔ、yibʕat、taʔkīd、madḫal、yimīn などの語を、子音の区別を保って音声キー化した。新規MP3は24本、公開音声総数は18,854本になった。
- ノビーン語調査編では、読み合わせを希望した場合に、①先に読む人、②一行ずつ止めるか、③録音を残すかを順に確認する4問と発話練習を追加した。ここで使うアラビア語は調査の媒介語であるカイロ口語の作例であり、ノビーン語の語形・声調・実在発話を作っていない。録音・公開は同意を別に取るものとして明記した。
- 検証：travel.json 105件、series-order.json 末尾 ["travel",104]、全334課・会話328件・カード4,350件を確認。node build.mjs、build_voice.py、build-start.mjs、check_audio.py、check-course.mjs、JavaScript構文検査を通過させ、既存の公開配列と学習記録IDを並べ替えていない。本人限定版には個人の学習記録・認証情報を含めず、公開版も masri/ 配下だけを更新する。

### 2026年12月30日　旅行106「乗る前に行き先を確認する」・読み合わせ後の要点メモ

- [旅行106](#lesson/334/0) はハルガダの架空の迎えの車に乗る前に、行き先・途中の降車地・帰りの宿を確認する6往復・12表現。行き先が違えば乗らずに待って確認する、到着時刻は道路と渋滞次第なので断定しない、という三段階を練習する。実在の配車・運賃・時刻・アクセス・安全条件を示すものではない。
- 各カードはアラビア文字・翻字・特殊カタカナ・日本語グロスの4段表示を維持し、カイロ口語の通常・低速音声を34本追加。標準アラビア語への自動切替はない。既存のID、会話キー、学習記録と公開音声を保持した。
- ノビーン語調査編では、読み合わせ後に要点メモを作ってよいかを尋ねる練習を追加。①確認済みの行だけをまとめる、②未確認の読みを保留欄に分ける、③次回に確認する箇所を残す、④メモ・録音・共有の同意を別々に取る、という手順を明示した。ここで使うのは調査の媒介語であるカイロ口語の作例で、ノビーン語の語形・声調・協力者の発言を作っていない。
- 検証：`node build.mjs`、`node validate.mjs`、`node check-dialogues.mjs`、`node check-arrows.mjs`、`node --check dist/field-review.js`、`node check-voice.mjs`、`python -B check_audio.py`、`node check-course.mjs` を実行。全335課・会話329件・カード4,350件、音声18,888本を確認。母語話者による抑揚の確認と実機試聴は未了。

### 2026年12月30日　全スキットの場面イラスト導線

- 音声ロールプレイの全系列（ノビーン語調査・教会／修道院・発掘・旅行）に、場面の種類が分かる軽量SVG図解を追加した。紙片とルーペ、入口と十字架、道標と車、録音と聞き取りを系列ごとに表示し、既存の写真・図解・教材ID・学習記録は変更していない。外部画像を追加せず、スマートフォンでも折り返すようにした。
- 図解は会話例を理解するための教材用イラストで、実在の人物・施設・資料の写真ではない。新規音声や方言形は追加せず、通常・低速のカイロ口語音声と4段表示をそのまま使う。
- `node --check dist/talk.js` と `git diff --check` を通過。次回はこの図解を訪問・発掘・旅行の一覧カードにも展開し、実機表示を確認する。

### 2026-12-30 JST　第375版　訪問118・上端と点、調査の要点メモ

- [訪問118](#lesson/335/0) は修道院の写本図書館で、台帳の19の前の字を別画像で確かめる架空の６往復・12表現。上端が切れた画像と全体を写した画像を図で比較。字は見えるが点が不鮮明なら、点がないと記録せず保留する。男性形 bāyin と女性形 bāyna、[聞き取り](#copticlisten/335)、[担当者役との会話](#talk/329)、前課への復習を用意。閲覧・拡大・複製の許可は個別に確認する。
- [調査の要点メモ](#lesson/10/464) に４往復８文。前版の音読練習の音声が要点メモの設問に割り当てられていたため修正。調査者と協力者役が、作成する行・共有先・次回に回す行を区別する。bass の直前の語句に注目。ノビーン語の回答は作らず、媒介語のカイロ口語で練習する。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[写真](https://yaanieh.com/word/sura/)・[上](https://yaanieh.com/word/fo/)・[だけ／しかし](https://yaanieh.com/word/bass/)・[送る](https://yaanieh.com/word/baat/)、[コプト正教会の修道院紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)の写本図書館の呼称を参照。会話は引用ではない。
- 累計336課（入門８・調査３・訪問118・発掘101・旅行106）、4,370カード・330会話・発音47項目。スキットの系列別図を訪問・発掘・旅行の一覧にも表示。カイロ口語合成音声48本を追加。通常・低速は同じ音声で再生し、標準語への切替なし。既存のID・保存先を維持。
- 逐語４段、会話経路、矢印、カナ、通常・低速、学習状態、簡易版から全課への切替を検査。MP3 18,936本とWAV 10本をデコード。公開用の起動試験では既存の音声パックの読込を復元。実機試聴・母語話者による韻律確認は未了。

### 2026-12-31 JST　第376版　発掘102・目盛りの判読と調査メモの追記

- [発掘102](#lesson/336/0) は画像Ｂ03の番号札を読み、定規は見えても目盛りが読めないと伝える６往復・12表現。架空の資料を描いた模式図、[聞き取り３問](#diglisten/336)、[同僚との会話](#talk/330)、発話４問、発掘101・訪問118への復習を追加。番号の先頭のゼロを残し、未確認の長さは数値にしない。bass の逆接と限定を指の動きで区別する。
- [ノビーン語調査](#lesson/10/472) は前回の要約を読み返す４往復８文。二行目の追記、一行目の修正、書き込む範囲の復唱を分ける。二段の図、聞き取り３問、発話４問を追加。会話は調査の媒介語であるカイロ口語の教材用作例。ノビーン語の実例や特定の人の発言ではない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、[Zaza-Gain & Cabon の定規（PDF 83頁）](https://www.egypt.edu/pdf/arabe/lexique-arabe-francais.pdf#page=83)、Yaani Eh の[定規](https://yaanieh.com/word/mastara/)・[印](https://yaanieh.com/word/alama/)・[しかし／だけ](https://yaanieh.com/word/bass/)・[書く](https://yaanieh.com/word/katab/)・[直す](https://yaanieh.com/word/addil/)を照合。今回の定規は maṣṭara とし、既習の masṭara も注記した。
- 累計337課（入門８・調査３・訪問118・発掘102・旅行106）、4,390カード、331会話、発音47項目。カイロ口語合成音声48本を追加。通常・低速は同じ音源で、標準語への自動切替なし。
- 追加20文83語の４段、全会話の挿絵出力、聞き取り採点、通常・低速と男女声、両版の起動、既存IDと模擬記録保持のテストを通過。MP3 18,984本・WAV 10本をデコード。スマートフォン実機試聴と母語話者による韻律校閲は未了。

### 2026-12-31 JST　第377版　旅行107・降車位置を聞き直す／調査メモの訂正範囲

- [旅行107 ハルガダ](#lesson/337/0) は乗車後の６往復・12表現。市場への道で、基準点が停留所から門に移るところを聞き取る。架空の経路図と指を使って ʔabl と baʕd を練習し、停車を断られたら場所を聞き直す。[聞き取り３問](#travellisten/337)、発話４問、[運転手との会話](#talk/331)、旅行106への復習を追加。実際の停車条件や経路の案内は含まない。
- [ノビーン語調査](#lesson/10/480) は追記した二行目の最初の語を残し、最後の語だけ直す４往復。鉛筆と指で aʕaddil と asīb を使い分ける。語順図・聞き取り３問・発話４問・前回へのリンクを追加。媒介語はカイロ口語で、ノビーン語の実例や実在の話者の発言は含まない。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 疑問文](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)で walla 前後の抑揚と fēn の位置、Yaani Eh で[向かっている](https://yaanieh.com/word/rayih/)・[市場](https://yaanieh.com/word/su/)・[停留所](https://yaanieh.com/word/mahatta/)・[停まる](https://yaanieh.com/word/wiif/)・[どの](https://yaanieh.com/word/anhi/)・[直す](https://yaanieh.com/word/addil/)・[残す](https://yaanieh.com/word/sab/)を照合。停車依頼は男性単数の tuʔaf に統一し、音声を再生成した。
- 累計338課（入門８・調査３・訪問118・発掘102・旅行107）、4,410カード、332会話、発音47項目。カイロ口語の合成音声42本を追加。通常と低速で同じ音源を使用し、標準語には自動切替しない。
- 追加20文74語の４段表示・男女声、全332会話の図の出力、聞き取りの採点、両版の起動、既存IDと模擬学習記録の保持を検証。MP3 19,026本とWAV 10本をデコード。スマートフォン実機での試聴と母語話者による韻律校閲は未了。

### 2026-12-31 JST　第378版　訪問119・台帳の上下二行で字形と点を比べる

- [訪問119](#lesson/338/0) は修道院の図書室で同じ台帳の別の行を見せてもらう６往復・12表現。下の行で字の上に見える点と、一行目で見えない点を模式図で区別し、文字の同定は保留する。指で輪郭をなぞる記憶術、[聞き取り３問](#copticlisten/338)、発話４問、[担当者との会話](#talk/332)、訪問118への復習を追加。架空のアラビア語台帳を想定し、コプト語の本文、特定の修道院の閲覧・撮影規則は示さない。
- [ノビーン語調査](#lesson/10/488) では最後の語をどう書き直すか尋ねて、一行全体か一語だけかを確認する４往復を追加。範囲の図、聞き取り３問、発話４問と前回へのリンクを収録。カイロ口語は調査の媒介語。対象語の発音は補わず、一拍置く練習にした。
- [TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能・許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)、Yaani Eh の[形](https://yaanieh.com/word/shakl/)・[文字](https://yaanieh.com/word/harf/)・[点](https://yaanieh.com/word/nuqta/)・[別の／もう一度](https://yaanieh.com/word/tani/)・[書く](https://yaanieh.com/word/katab/)を照合。[コプト正教会による聖パウロ修道院紹介](https://copticorthodox.church/monasteries/دير-القديس-العظيم-الأنبا-بولا-البرية/)は写本図書館の呼称のみ参照。
- 累計339課（入門８・調査３・訪問119・発掘102・旅行107）、4,430カード、333会話、発音47項目。男女声のカイロ口語合成音声を38本追加し、通常・低速とも同じ音源を使用。標準語への自動切替なし。
- 新規20文68語の逐語４段、全333会話の挿絵出力、聞き取り採点、両版の起動、既存のカードと会話の一致、模擬記録の保持を確認。MP3 19,064本とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による韻律校閲は未了。

### 2026-12-31 JST　第379版　発掘103・同じ小片を別カットで照合する

- [発掘103](#lesson/339/0) はＢ03と別カットを並べ、番号札の「03」、定規の刻み、単位の順に確かめる６往復・12表現。目盛りが前よりよく見えても単位までは読めないため、記入前に定規そのものを確認する。２枚の模式図、nafs を名詞の前と後で使い分ける記憶術、[聞き取り３問](#diglisten/339)、発話４問、[同僚との会話](#talk/333) と発掘102への復習を追加。実在の出土品や規程を扱わない架空の作例。
- [ノビーン語調査](#lesson/10/496) に同じ語を別の文で言ってもらい、違いの有無を尋ね、全文の復唱を頼む４往復を追加。文と語を色で区別する図、聞き取り３問、発話４問と前回へのリンクを収録。カイロ口語の作例で、ノビーン語の実演部分は学習者が一拍置く。差の種類や実際の語形を推定しない。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問と抑揚](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 可能と許可](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)、Yaani Eh の[同じ・自身](https://yaanieh.com/word/nafs/)・[別の](https://yaanieh.com/word/tani/)・[定規](https://yaanieh.com/word/mastara/)・[印](https://yaanieh.com/word/alama/)・[語](https://yaanieh.com/word/kilma/)・[文](https://yaanieh.com/word/gumla/)・[方法](https://yaanieh.com/word/tariqa/)を照合。
- 累計340課（入門８・調査３・訪問119・発掘103・旅行107）、4,450カード、334会話、発音47項目。カイロ口語の男女合成音声46本を追加。通常と低速は同じ音源を使用し、標準語への自動切替なし。
- 新規20文69語の逐語４段、全334会話の挿絵出力、聞き取り採点、両版の起動、模擬学習記録の保持、既存カードと会話の一致を確認。MP3 19,110本とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による韻律校閲は未了。

### 2026-12-30 カイロ時間（12月31日 JST）　第380版　先生のヒントと場面別の挿絵

- トップページとレッスンの記憶術の見出しを「先生のヒント」に統一。
- 音声ロールプレイの冒頭48場面（ノビーン語調査５・教会と修道院27・発掘６・旅行10）に描き下ろしの挿絵を追加。録音前の相談と録音後の確認は同じ課の中でも絵を分けた。[録音と同意](#talk/1)・[録音のあと](#talk/4)・[写本の閲覧](#talk/20)・[切符の手配](#talk/32)。絵は教材用の架空の場面で、実際の人物・写本・建築の記録ではない。
- 48場面と挿絵の対応、全334会話の図の出力、両版の起動と模擬学習記録の保持を検証。340課、4,450カード、音声と既存IDは変更なし。次の改訂は下記の旅行108から。挿絵は続く場面にも順次追加する。

### 2026-12-31 JST　第381版　数の数え方・不規則形容詞・旅行108・「少し違う」を掘り下げる

- [数の数え方](#numbers) は０〜19、十の位、百の位、千・二千・百万の40項目に、３〜10の名詞前の形を併記。門・写真・本・教師で１、双数、複数、11以上の単数を比較。21と35の組み立てや mīt の使い方も練習できる。
- [不規則形容詞](#adjectives) は色６語を含む12語の男性単数・女性単数・複数を比較。規則形との対照、双数・非人間複数との一致、kuwayyis と aḥsan、発話練習を収録。どちらもホームと文法目次から開ける。
- [旅行108](#lesson/340/0) はハルガダの市場の門で帰りの運転手と待ち合わせる６往復・12表現。二つの門と薬局の図、指を使った記憶術、[聞き取り３問](#travellisten/340)、発話４問、[ロールプレイ](#talk/334)、旅行107への復習を追加。場所と会話は架空。実在する経路や交通情報は扱わない。
- [ノビーン語調査](#lesson/10/504) は差がある位置と差の内容を分けて聞く４往復。図、聞き取り３問、発話４問、前回への復習付き。調査用のカイロ口語だけを音声化し、ノビーン語の実演は補っていない。
- 東京外国語大学エジプト方言文法の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 形容詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/039.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 色](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/043.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/086.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 双数](https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/explanation/087.html)などと照合。青・黄の語形は [Davis 例14](https://bpb-us-w2.wpmucdn.com/sites.uwm.edu/dist/e/472/files/2021/09/2.-Ouali-2017.pdf#page=147) を参照。会話は Yaani Eh の[門](https://yaanieh.com/word/bab/)・[隣](https://yaanieh.com/word/gamb/)・[外](https://yaanieh.com/word/barra/)・[どこ](https://yaanieh.com/word/fen/)・[語](https://yaanieh.com/word/kilma/)等で語義を確認。
- 累計341課（入門８・調査３・訪問119・発掘103・旅行108）、4,470カード、335会話、発音47項目。カイロ口語の合成音声を100本追加。通常・低速で同じ音源を使い、標準語への自動切替なし。
- 既存カードと会話の一致、新規20文の逐語４段、全335会話の図、聞き取り採点、両版の起動と模擬学習記録の保持を検証。MP3 19,210本、WAV 10本をデコード。スマートフォン実機の試聴、母語話者による合成音声の韻律校閲は未了。

### 2026-12-30 カイロ時間（12月31日 JST）　第382版　ホームの挨拶

- ホーム上部の日本語の挨拶を「ようこそ」に変更。参照表や「先生のヒント」はそのまま。両版のホーム表示と起動を検証。累計341課（入門８・調査３・訪問119・発掘103・旅行108）、4,470カード、335会話。音声・ID・学習記録の保存方法に変更なし。次は訪問120。

### 2026-12-30 カイロ時間（12月31日 JST）　第383版　図解で比べる二つのコースと教材目次

- ホームを「現地で話す」「ことばを比べる」「基礎から学ぶ」「練習と復習」に整理。上部の[目次](./#catalog)から教材・課名を検索できる。旧URL・カードID・学習記録の保存先は維持。挨拶は「ようこそ」、解説は「先生のヒント」。色分け時にアラビア文字の連結を保つ修正も維持。
- [フスハーとの違い](./#fusha) 全12課。指示語、疑問詞、q・ǧ、習慣と未来、状態と存在の否定、所有、関係詞、双数、格語尾と休止を図と対照例で学ぶ。[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 標準語教材](https://www.coelang.tufs.ac.jp/mt/ar/gmod/)と[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプト方言教材](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/)等を各課に明記。
- [サイーディーとの違い](./#saidi) 全7課。[Zack & Doyon (2024) DIGlossia](https://refubium.fu-berlin.de/bitstream/handle/fub188/50922/Zack%20and%20Doyon_Linguistics15.1.2024.pdf?isAllowed=y&save=y&sequence=1) の注1・転写方針・§5.5・§8を参照。キフトの発掘監督の日誌、論文の比較形、推定音、教材の言い換えを区別。上エジプト全域や現代の発音に一般化しない。両コースの比較対象は文字のみ。再生はカイロ口語に限定し、通常・低速と確認問題を用意。挿絵を計25点追加。
- [不規則な形と例外](./#irregular)に動詞24語を6群で収録。所有と前置詞、性と一致、否定、比較、数詞・序数など、入門で迷いやすい形と規則的な交替を解説。東外大の関連節と Yaani Eh の見出しへ接続。
- [教会・修道院訪問120](./#lesson/341/0) はページ・行・未読字を区別して後で照合する6往復と聞き取り3問。一般の閲覧・撮影の許可を前提としない架空例。[調査編](./#lesson/10/512)に最初の文とノートの1行目を区別して聞き直す4往復。媒介語はカイロ口語。ノビーン語の実演やコプト語本文は含めない。[語義](https://yaanieh.com/word/fadi/)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 依頼](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/074.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 序数](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/096.html)を照合。
- 累計342課（入門8・調査3・訪問120・発掘103・旅行108）、4,490カード、336会話、文法198課、発音47課。比較19課は別集計。新規MP3は140本。全MP3 19,350本・WAV 10本をデコード。逐語4段、挿絵、選択問題、聞き取り採点、学習記録保持、公開用と本人用の起動と画面幅360・1240pxでの操作を検証。母語話者による合成音声の韻律と実機での聞こえ方は未確認。

### 2026-12-31 JST　第384版　発掘104・定規のゼロと単位を照合する

- [発掘104](#lesson/342/0) は写真に写る定規の単位・ゼロ位置・目盛りの始点を確認し、写真上の推定値と実物計測を混同しない６往復・12表現。cm と mm の選択、ʔiyās ḥaʔīʔi（実物計測）、gēr muʔakkad（未確認）を使い、近接写真・計測カードへの記録までを一続きにした。[聞き取り３問](#diglisten/342)、発話４問、[同僚との会話](#talk/336)、発掘103への復習を追加。定規と発掘資料は教材用の模式図で、実在遺物の寸法や施設規則は含めない。
- [ノビーン語調査](#lesson/10/520) の前回の聞き取り導線は維持し、今回の発掘会話では調査用のカイロ口語だけを用いた。ノビーン語の実例・語形・特定話者の発言を推測せず、媒介語と調査対象を明示した。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 選択疑問と抑揚](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/005.html)・[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ 数詞](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/035.html)、Yaani Eh の[定規](https://yaanieh.com/word/mastara/)・[単位](https://yaanieh.com/word/wahda/)・[ゼロ](https://yaanieh.com/word/sifr/)・[確実な](https://yaanieh.com/word/akid/)を照合。mumkin + 未完了形、law 条件節、miš による状態否定を既存の文法説明と突き合わせた。
- 累計343課（入門8・調査3・訪問120・発掘104・旅行108）、4,502カード、337会話、文法198課、発音47課。比較19課は別集計。新規MP3は62本、全MP3 19,412本・WAV 10本。通常・低速とも同じカイロ口語音源を使い、標準語への自動切替なし。
- 新規12文の逐語４段、全337会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持を検証。19,412本のMP3とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による合成音声の韻律校閲は未確認。

### 2026-12-31 JST　第385版　旅行109・市場で品数と袋数を分けて確認する

- [旅行109](#lesson/343/0) は市場で「品物の個数」と「袋の個数」を分けて確認する６往復・12表現。kām「いくつ」、ʕadad「個数」、kull「各」、wāḥda wāḥda「一つずつ」、bil-ʔiṭʕa「1個あたり」、kīs／akyās「袋」を使い、4切れ・2袋の条件を復唱して記録する。
- [聞き取り３問](#travellisten/343)、発話４問、旅行108への復習を追加。市場の商品・袋・価格は教材用の架空例で、実在の市場の値段・販売条件・安全性を示さない。音声はカイロ口語に限定し、標準語への自動切替はない。
- 東京外国語大学の[TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」） ｜ エジプト方言の数詞](https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/035.html)、Yaani Eh の[kām](https://yaanieh.com/word/kam/)、[kīs](https://yaanieh.com/word/kees/)、[ʕadad](https://yaanieh.com/word/adad/)、[bil-ʔiṭʕa](https://yaanieh.com/word/bil-ita/)、[数詞一覧](https://yaanieh.com/topic/numbers/)を照合。双数 kīsēn・ʔiṭʕtēn と、数量を別々に書く li-waḥdu を既存の数詞説明と突き合わせた。
- 累計344課（入門8・調査3・訪問120・発掘104・旅行109）、4,514カード、338会話、文法198課、発音47課。比較19課は別集計。新規MP3は58本、全MP3 19,470本・WAV 10本。通常・低速とも同じカイロ口語音源を使い、標準語への自動切替なし。
- 新規12文の逐語４段、全338会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持を検証。19,470本のMP3とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による合成音声の韻律校閲は未確認。

### 2026-12-31 JST　第386版　旅行110・駅で切符と乗換ホームを確認する

- [旅行110](#lesson/344/0) はアスワンからミニヤーへ向かう架空の駅会話。片道／往復、列車、駅、乗換、ホーム、線路、切符窓口を６往復・12表現で確認し、同じホームか別のホームかを復唱する。[聞き取り３問](#travellisten/344)、発話４問、旅行109からの復習導線を追加した。実在の時刻・運賃・運行状況・施設規則は示さない。
- 東京外国語大学のエジプト方言教材と、Yaani Eh の[駅](https://yaanieh.com/word/mahatta/)、[切符](https://yaanieh.com/word/tazkara/)、[片道](https://yaanieh.com/word/tazkarit-zahab/)、[往復](https://yaanieh.com/word/zahab-wi-udda/)、[列車](https://yaanieh.com/word/atr/)、[ホーム](https://yaanieh.com/word/rasif/)、[線路](https://yaanieh.com/word/sikka/)、[切符窓口](https://yaanieh.com/word/shubbak-box-office/)、[乗換](https://yaanieh.com/word/naal/)を照合。ق はこの作例でカイロ口語の ʔ とし、標準語への自動切替は行わない。
- 累計345課（入門8・調査3・訪問120・発掘104・旅行110）、4,526カード、344会話、文法198課、発音47課。新規MP3は58本、全MP3 19,528本・WAV 10本。通常・低速とも同じカイロ口語音源を使用。
- 新規12文の逐語４段、全344会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証。音声・矢印・コース全体の自動検査に合格し、19,528本のMP3とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による韻律校閲は未確認。

### 2026-12-31 JST　第387版　旅行111・長距離バスの乗り場と停車地を確認する

- [旅行111](#lesson/345/0) はアレクサンドリアへ向かう架空の長距離バス乗り場で、utubīs「バス」、mawʔaf「停車地・乗り場」、khaṭṭ「路線」、anzil fēn「どこで降りる？」、bawwāba「門」、wiʔfa「停車」、wuṣūl「到着」、fāt「乗り遅れる」を６往復・12表現で確認する。路線、2番目の停車地、門を復唱し、代替便の実在時刻は作らない。[聞き取り３問](#travellisten/345)、発話４問、旅行110からの復習導線を追加した。会話は教材用の架空例で、運賃・運行時刻・施設規則は扱わない。
- 東京外国語大学のエジプト方言の疑問・交通説明と、Yaani Eh の[mawʾaf](https://yaanieh.com/word/mawqif/)、[utubīs](https://yaanieh.com/word/utubis/)、[khaṭṭ](https://yaanieh.com/word/khatt/)、[anzil fēn](https://yaanieh.com/word/anzil-fen/)、[fēn il-bawwāba](https://yaanieh.com/word/fen-el-bawwaba/)、[wuṣūl](https://yaanieh.com/word/wusul/)、[wiʾif](https://yaanieh.com/word/wiif/)、[fāt](https://yaanieh.com/word/fat/)、[liḥiʾ](https://yaanieh.com/word/lihi/)を照合した。ق はこの作例でカイロ口語の ʔ とし、標準語への自動切替は行わない。
- 累計346課（入門8・調査3・訪問120・発掘104・旅行111）、4,538カード、345会話、文法198課、発音47課。新規カイロ口語合成音声52本、全MP3 19,580本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全345会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証。`validate.mjs`、`check-dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py` を通過し、19,580本のMP3とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による韻律校閲は未確認。

### 2026-12-31 JST　第388版　旅行112・タクシーで研究資料館まで行き先を確認する

- [旅行112](#lesson/346/0) はアレクサンドリアへの架空のタクシー会話。khudni ʕala「私を〜へ連れて行って」、tiwaddīni「私を連れて行く」、taksi ʕaddādi「メーター制タクシー」、ugra「料金」、nazzilni／waʔʔafli hina「ここで降ろして／止めて」、wṣṣilni li-ḥadd「〜まで送り届けて」を６往復・12表現で確認する。料金方式、降車地点、門までの終点を復唱し、実在の料金・道路・開館時刻は作らない。[聞き取り３問](#travellisten/346)、発話４問、旅行111からの復習導線を追加した。
- Yaani Eh の[taksi](https://yaanieh.com/word/taksi/)、[taksi ʕaddādi](https://yaanieh.com/word/taksi-addadi/)、[khudni ʕala](https://yaanieh.com/word/khudni-ala-l-matar/)、[wadda](https://yaanieh.com/word/waddi/)、[waʔʔafli hina](https://yaanieh.com/word/waqqafli-hina/)、[nazzil](https://yaanieh.com/word/nazzil/)、[wṣṣal](https://yaanieh.com/word/wassal/)と、東京外国語大学のエジプト・アラビア語の道順・料金会話を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計347課（入門8・調査3・訪問120・発掘104・旅行112）、4,550カード、346会話、文法198課、発音47課。新規カイロ口語合成音声44本、全MP3 19,588本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全346会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証。`validate.mjs`、`check-dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs` と JS 構文検査に合格し、19,588本のMP3とWAV 10本をデコード。スマートフォン実機の試聴と母語話者による韻律校閲は未確認。

### 2026-12-31 JST　第389版　旅行113・修道院の入口で訪問許可と撮影条件を確認する

- [旅行113](#lesson/347/0) はワディ・ナトルーンを想定した教材用の架空の入口会話。dēr「修道院」、madkhal「入口」、idn「許可」、taṣrīḥ「許可証・公式許可」、dukhūl「入場」、istaʾzin「許可を求める」、mumkin「〜してよい」、masmūḥ「許可されている」、mamnūʕ「禁止されている」、taṣwīr「撮影」を６往復・12表現で確認する。入口・許可証・撮影範囲を復唱し、実在の修道院の規則・時刻・入場条件は断定しない。[聞き取り３問](#travellisten/347)、発話４問、旅行112からの復習導線を追加した。
- Yaani Eh の[dēr](https://yaanieh.com/word/dayr/)、[madkhal](https://yaanieh.com/word/madkhal/)、[idn](https://yaanieh.com/word/izn/)、[taṣrīḥ](https://yaanieh.com/word/tasrih/)、[dukhūl](https://yaanieh.com/word/dukhul/)、[istaʾzin](https://yaanieh.com/word/istadan/)、[masmūḥ](https://yaanieh.com/word/masmuh/)、[gāz](https://yaanieh.com/word/gaz/)と、東京外国語大学のエジプト・アラビア語の依頼・許可表現を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計348課（入門8・調査3・訪問120・発掘104・旅行113）、4,562カード、347会話、文法198課、発音47課。新規カイロ口語合成音声48本、全MP3 19,636本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全347会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証する。`validate.mjs`、`check-dialogues.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs` と JS 構文検査は通過。`check-course.mjs` は全体実行がこの環境のメモリ制限で完走しなかったため、旅行113は前記の系列検証とカード・音声検査で確認した。スマートフォン実機の試聴と母語話者による韻律校閲は未確認。

### 2026-12-31 JST　第390版　旅行114・修道院の図書室で同じページを開き、未読字を照合する

- [旅行114](#lesson/348/0) はワディ・ナトルーンを想定した教材用の架空の図書室会話。maktaba「図書館・図書室」、kitāb「本」、ṣafḥa「ページ」、ḥarf「文字」、ʔara「読む」、rāgaʕ「見直す・確認する」、kashaf「調べる」、itʔakkid「確かめる」、nafs「同じ」を６往復・12表現で確認する。同じ本・同じページを開き、未読字を別版の同じ行で見直し、ページ番号と位置を記録する。写本の年代・閲覧規則・実在施設の許可は断定しない。[聞き取り３問](#travellisten/348)、発話４問、旅行113からの復習導線を追加した。
- Yaani Eh の[maktaba](https://yaanieh.com/word/maktaba/)、[kitāb](https://yaanieh.com/word/kitab/)、[ṣafḥa](https://yaanieh.com/word/safha/)、[ḥarf](https://yaanieh.com/word/harf/)、[ʔara](https://yaanieh.com/word/ara/)、[rāgaʕ](https://yaanieh.com/word/raga/)、[kashaf](https://yaanieh.com/word/kashaf/)、[nafs](https://yaanieh.com/word/nafs/) と動詞一覧、東京外国語大学のエジプト・アラビア語教材を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計349課（入門8・調査3・訪問120・発掘104・旅行114）、4,574カード、348会話、文法198課、発音47課。新規カイロ口語合成音声54本、全MP3 19,726本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全348会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証する。`validate.mjs`、`check_audio.py`、`check-arrows.mjs` と JS 構文検査は通過。全体版の `check-dialogues.mjs`、`check-voice.mjs`、`check-course.mjs` はこの環境のメモリ制限で完走しなかったため、旅行114はカードの逐語数・生成54本の音声デコード・系列検査で確認した。スマートフォン実機の試聴と母語話者による韻律校閲は未確認。

### 2026-12-31 JST　第391版　旅行115・修道院の図書室で返却前に参照箇所を短く要約する

- [旅行115](#lesson/349/0) はワディ・ナトルーンを想定した教材用の架空の図書室会話。maktaba「図書室」、kitāb「本」、ṣafḥa「ページ」、saṭr「行」、mawḍiʕ「位置」、mulakhkhaṣ「要約」、ʔara「読む」、rāgaʕ「見直す」、itʔakkid「確かめる」、raggʕ「戻す」を６往復・12表現で確認する。返却前に本・ページ・行・文字の位置を記録し、短い要約を書いてから本を戻す。実在施設の閲覧規則・返却時刻・許可条件は断定しない。[聞き取り３問](#travellisten/349)、発話４問、旅行114からの復習導線を追加した。
- Yaani Eh の [maktaba](https://yaanieh.com/word/maktaba/)、[kitāb](https://yaanieh.com/word/kitab/)、[ṣafḥa](https://yaanieh.com/word/safha/)、[saṭr](https://yaanieh.com/word/satr/)、[mawḍiʕ](https://yaanieh.com/word/mawdea/)、[ʔara](https://yaanieh.com/word/ara/)、[rāgaʕ](https://yaanieh.com/word/raga/)、動詞一覧（itʾakkid・raggʕ など）と、東京外国語大学のエジプト・アラビア語の読み書き・依頼表現を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計350課（入門8・調査3・訪問120・発掘104・旅行115）、4,586カード、349会話、文法198課、発音47課。新規カイロ口語合成音声46本、全MP3 19,772本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全349会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証した。`validate.mjs`、`check_audio.py`、`check-arrows.mjs`、`node --check dist/content.js`、`node --check dist/cairo-index.js` に合格し、MP3 19,772本とWAV 10本をデコードした。全体版の `check-dialogues.mjs`、`check-voice.mjs`、`check-course.mjs` はこの環境のメモリ制限で完走しなかったため、旅行115はカードの逐語数・音声生成46本・系列検査で確認した。スマートフォン実機の試聴と母語話者による韻律校閲、実在施設の規則・時刻・許可は未確認。

### 2026-12-31 JST　第392版　旅行116・修道院の図書室で返却記録を係員に再確認する

- [旅行116](#lesson/350/0) はワディ・ナトルーンを想定した教材用の架空の図書室会話。maktaba「図書室」、kitāb「本」、raggʕ「戻す」、taʔkīd「確認」、tasgīl「記録」、ism「名前」、raʔm「番号」、nuskha「版・コピー」、sigill「記録簿」、baḥs「研究」を６往復・12表現で確認する。返却した本の名前・番号・日付を再確認し、必要なら書面の確認を研究記録に残す。実在施設の返却制度・署名・証明書の要否は断定しない。[聞き取り３問](#travellisten/350)、発話４問、旅行115からの復習導線を追加した。
- Yaani Eh の仕事・学習語彙、動詞一覧（raggʕ・taʔkidd など）、基本語彙と [rāgiʕ](https://yaanieh.com/word/ragaa/)「見直す・確認する」、東京外国語大学のエジプト・アラビア語の読み書き・依頼表現を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計351課（入門8・調査3・訪問120・発掘104・旅行116）、4,598カード、350会話、文法198課、発音47課。新規カイロ口語合成音声48本、全MP3 19,820本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全350会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証した。`validate.mjs`、`check_audio.py`、`check-arrows.mjs`、`node --check dist/content.js`、`node --check dist/cairo-index.js` に合格し、MP3 19,820本とWAV 10本をデコードした。全体版の `check-dialogues.mjs`、`check-voice.mjs`、`check-course.mjs` はこの環境のメモリ制限で完走しなかったため、旅行116はカードの逐語数・音声生成48本・系列検査で確認した。スマートフォン実機の試聴と母語話者による韻律校閲、実在施設の返却規則・時刻・許可は未確認。

### 2026-12-31 JST　第393版　旅行117・修道院の図書室で返却後の次の参照依頼を丁寧に尋ねる

- [旅行117](#lesson/351/0) はワディ・ナトルーンを想定した教材用の架空の図書室会話。ʔasʔal「尋ねる」、kitāb「本」、ʕunwān「題名」、fihris「目録」、ʕagz「予約する」、raf「棚」、murāgaʕa「見直し」、ʔabl「前に」、sigill「記録簿」を６往復・12表現で確認する。返却後に次の参照本の題名・所在・予約可否を尋ね、見直し後に返事する流れを練習する。実在施設の蔵書・予約・閲覧条件は断定しない。[聞き取り３問](#travellisten/351)、発話４問、旅行116からの復習導線を追加した。
- Yaani Eh の仕事・学習語彙、動詞一覧（ʔasʔal・ʕagz・murāgaʕ など）、基本語彙、[rāgiʕ](https://yaanieh.com/word/ragaa/)「見直す・確認する」と、東京外国語大学のエジプト・アラビア語の読み書き・依頼表現を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計352課（入門8・調査3・訪問120・発掘104・旅行117）、4,610カード、351会話、文法198課、発音47課。新規カイロ口語合成音声46本、全MP3 19,866本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全351会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証した。`validate.mjs`、`check_audio.py`、`check-arrows.mjs`、`node --check dist/content.js`、`node --check dist/cairo-index.js` に合格し、MP3 19,866本とWAV 10本をデコードした。全体版の `check-dialogues.mjs`、`check-voice.mjs`、`check-course.mjs` はこの環境のメモリ制限で完走しなかったため、旅行117はカードの逐語数・音声生成46本・系列検査で確認した。スマートフォン実機と母語話者による韻律校閲、実在施設の蔵書・予約・規則は未確認。

### 2026-12-31 JST　第394版　旅行118・修道院を出る前に帰りの交通と連絡先を確認する

- [旅行118](#lesson/352/0) はワディ・ナトルーンを想定した教材用の架空の交通会話。mawʔaf「乗り場」、rugūʕ「帰り」、ʕarabiyya「車」、bawwāba「門」、sāʕa「時間」、raʔm「番号」、sawwāʔ「運転手」、sigill「記録簿」、mišwār「移動」、waqt「時間」を６往復・12表現で確認する。修道院を出る前に帰りの乗り場、運転手への連絡方法、所要時間を尋ねる。実在の便・時刻・料金・安全条件は断定しない。[聞き取り３問](#travellisten/352)、発話４問、旅行117からの復習導線を追加した。
- Yaani Eh の交通語彙（mawʔaf・rugūʕ・bawwāba）、仕事・連絡語彙、動詞一覧（ragaʕ・kallim・ḥafaẓ など）と、東京外国語大学のエジプト・アラビア語の交通・依頼表現を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計353課（入門8・調査3・訪問120・発掘104・旅行118）、4,622カード、352会話、文法198課、発音47課。新規カイロ口語合成音声30本、全MP3 19,896本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全352会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証した。`validate.mjs`、`check_audio.py`、`check-arrows.mjs`、`node --check dist/content.js`、`node --check dist/cairo-index.js` に合格し、MP3 19,896本とWAV 10本をデコードした。全体版の `check-dialogues.mjs`、`check-voice.mjs`、`check-course.mjs` はこの環境のメモリ制限で完走しなかったため、旅行118はカードの逐語数・音声生成30本・系列検査で確認した。スマートフォン実機と母語話者による韻律校閲、実在施設の交通・連絡・安全条件は未確認。

### 2026-12-31　第395版　出典表記と辞書の参照先を整理

- 東京外国語大学の言語モジュールへのリンクに、プログラム名を含む正式な出典を明記した。各項目の番号と参照先は維持した。
- [発音35](#sounds/34) では、辞書の原例2件を外し、目録と調査報告書を出所にする本教材の作例で ḥasab の使い方を説明した。文法の参照先は残した。
- [Hinds & Badawi の辞書](https://ci.nii.ac.jp/ncid/BA12313379) と [Abdel-Massih ほかの第4巻 Lexicon](https://ci.nii.ac.jp/ncid/BA36321098) は CiNii の書誌・所蔵館を案内する。履歴の旧リンクも差し替えた。
- 変更前後の教材データを照合し、出典以外の項目と並び順が同一であることを確認した。累計353課（入門8・調査3・訪問120・発掘104・旅行118）、4,622カード。音声・学習記録の保存方式は変更なし。次回は旅行119、続いて訪問121。

### 2026-12-31 JST　第396版　旅行119・再訪の約束と連絡先を交換する

- [旅行119](#lesson/353/0) はワディ・ナトルーンを想定した教材用の架空会話。ziyāra「訪問」、gāya「次の」、mīʕād「予定」、raʔm「番号」、telfōn「電話」、ʕunwān「住所」、risāla「メッセージ」、nitʔābil「会う・私たち」を６往復・12表現で確認する。訪問後に次回の時期を尋ね、連絡先を教材用に交換して再訪を約束する。実在の人物・連絡先・訪問許可・時刻は断定しない。[聞き取り３問](#travellisten/353)、発話４問、旅行118からの復習導線を追加した。
- Yaani Eh の[基本語彙](https://yaanieh.com/topic/basics/)、[仕事・学習語彙](https://yaanieh.com/topic/work/)、[動詞一覧](https://yaanieh.com/topic/verbs/)、[maʕād](https://yaanieh.com/word/maad/)「予定時刻」と、東京外国語大学の[エジプト・アラビア語言語モジュール](https://coelang.tufs.ac.jp/modules/ar-eg/dmod/index.php?l=e)（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）の依頼・約束表現を照合した。ق はこの作例でカイロ口語の声門閉鎖音 ʔ とし、標準語への自動切替は行わない。
- 累計354課（入門8・調査3・訪問120・発掘104・旅行119）、4,634カード、353会話、文法198課、発音47課。新規カイロ口語合成音声48本、全MP3 19,944本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- 新規12文の逐語４段、全353会話の挿絵出力、聞き取り採点、両版の起動、既存IDと模擬学習記録の保持、カードと会話の一致を検証する。`validate.mjs`、`check_dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs` と JS 構文検査を通過し、19,944本のMP3とWAV 10本をデコードした。スマートフォン実機の試聴と母語話者による韻律校閲、実在施設の再訪・連絡先規則は未確認。

### 2026-12-31 JST　第397版　訪問121・返却後の次の参照先を丁寧に尋ねる

- [訪問121](#lesson/354/0) はワディ・ナトルーンを想定した教材用の架空の図書室会話。返却後に次の本・台帳・目録・題名・参照番号を尋ね、参照先がない場合は代案を相談する。12表現・6往復、逐語4段、通常／低速カイロ口語音声、聞き取り3問、能動発話、訪問120からの復習導線、挿絵を追加した。実在の人物・所蔵資料・返却規則・閲覧許可・時刻は断定しない。
- Yaani Eh の動詞・番号・書く項目、TUFS言語モジュール（東京外国語大学21世紀COEプログラム「言語運用を基盤とする言語情報学拠点」）の疑問文・可能／許可表現、コプト正教会公式資料の建物・図書室語彙を照合した。公式資料は語彙背景のみで、会話は独立した作例。カイロ口語の ق は本教材の方針どおり ʔ とし、標準語への自動切替なし。
- 累計355課（入門8・調査3・訪問121・発掘104・旅行119）、4,646カード、354会話、文法198課、発音47課。新規カイロ口語合成音声42本、全MP3 19,986本・WAV 10本。通常・低速とも同じカイロ口語音源を使う。
- `validate.mjs`、`check-dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、JS構文検査を実施。スマートフォン実機試聴、母語話者の韻律校閲、実在施設の規則・所蔵・連絡先は未確認。

### 2026-12-31 JST　第398版　旅行120・ミニヤ方面の列車の乗換と乗り場を確認する

- [旅行120](#lesson/355/0) はミニヤ・アマルナ方面の研究旅行を想定した教材用の架空会話。乗り場、列車、降車駅、乗換、停車、切符、窓口、時刻表を尋ねる12表現・6往復を追加した。列車番号・時刻・運賃・停車駅・乗換条件は教材内で断定せず、公式予約画面で確認する前提にした。
- Egyptian National Railways の公式予約画面（出発地・到着地・出発日・列車番号・切符の項目）、TUFS言語モジュールの依頼・確認表現、Yaani Eh の交通・基本語彙を照合した。公式ページは用語と確認項目の根拠にのみ用い、会話・逐語訳・挿絵は独立した教材用作例。カイロ口語の ق は ʔ とし、標準語への自動切替は行わない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法198課、発音47課。新規カイロ口語合成音声50本、全MP3 20,036本・WAV 10本。通常／低速とも同じカイロ口語音源を使う。
- `validate.mjs`、`check-dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、JS構文検査を実施。スマートフォン実機試聴、母語話者の韻律校閲、実在の列車運行・運賃・施設規則は未確認。

### 2026-12-31 JST　第399版　語末子音と喉の音を一つの復習で聞き分ける

- [発音48](#sounds/47) に、語末の二子音（bint・šams・maṣr）、ḫ・ḥ・h、ʔ・ʕ、ṭ・t、重子音（ḥaʔʔ・ḥarr）をまとめた10例の復習を追加した。通常／低速のカイロ口語音声を聞き、語全体・単独・文中の再発話を依頼する練習、4段表示、聞こえた音と分析上の推定を分ける記録欄、挿絵を設けた。これはノビーン語の音韻ではなく、調査用のカイロ口語作例である。
- Ragheb & Davis のカイロ口語語末子音連続、UCLA のエジプト・アラビア語子音目録、IDEO の強調音資料、東京外国語大学言語モジュールの可能・依頼表現、エジプト・アラビア語転写規則を照合した。資料の文章・図版・音声は転載せず、語彙と音韻上の確認事項だけを根拠にした独立作例。ق はこの教材の方針どおりカイロ口語で ʔ とし、標準語への自動切替は行わない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法198課、発音48課。新規MP3は0本（既存のカイロ口語音源を10例に接続）、全MP3 20,036本・WAV 10本。通常／低速とも同じカイロ口語音源を使う。
- `validate.mjs`、`check-dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、JS構文検査を実施。スマートフォン実機試聴、母語話者の韻律校閲、ノビーン語の実発話、実在施設・交通の規則は未確認。

### 2026-12-31 JST　第400版　カイロ口語・サイーディー・フスハーの音の層を分ける

- [発音49](#sounds/48) に、同じアラビア文字がカイロ口語・サイーディー・フスハーで異なる音として現れ得ることを整理する復習を追加した。ق の q／ʔ／g、ج の j／g、/t/ の普通音・強調的実現を、MSA・Cairene・Saʿidi の欄に分け、10例・10判断・4段表示・挿絵を付けた。サイーディーの録音を作ったのではなく、音声ボタンはすべてカイロ口語の参照音声である。
- Broselow の Cairene とフスハー／MSA の区別、Khalafallah の北部・南部 Saʿidi の地域差、Othman の Cairene gīt／Upper Egyptian jīt、Saʿidi の q→[g] の報告、Eida & Habash の資料不足・変異の説明を照合した。出典の文章・図版・音声は転載せず、短い語形と要点を独立作例として使用した。サイーディーを単一方言として断定せず、ノビーン語へ推測で適用しない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法198課、発音49課。新規音声は既存カイロ口語音源との重複を除いてビルド後に確認し、通常／低速ともカイロ口語を使用する。
- `validate.mjs`、`check-dialogues.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs`、JS構文検査を実施。スマートフォン実機試聴、サイーディー母語話者の韻律、ノビーン語の実発話、実在施設・交通規則は未確認。

### 2026-12-31 JST　第401版　フスハー：不定名詞を後ろの節で修飾する

- 文法199「フスハー：不定名詞を後ろの節で修飾する」を [複文と談話](#grammar/199) の末尾に追加した。不定名詞の後ろに動詞文を直接置く構文と、定名詞の後ろに関係標識を置く構文を、フスハーの `رجلٌ يقرأُ`／`الرجلُ الذي يقرأُ` という最小対立から説明し、再生可能な例はカイロ口語の `كتاب بيشرح...`、`ست شايلة...`、`الراجل اللي ساكن...` にした。3例＋ドリルを逐語4段表示、記憶術、聞き取り・能動発話の導線つきで追加した。音声ボタンは全てカイロ口語で、標準アラビア語へ自動切替しない。
- Egyptian Arabic の不定・定名詞と関係節の対立は Islam Youssef, *The Adjectival Relative Construction in Egyptian Arabic*（Linguistik online, DOI 10.13092/lo.67.1603）を照合した。フスハーの不定名詞＋節／定名詞＋関係代名詞の一般化は Mohammed Sawaie, *Fundamentals of Arabic Grammar* の節、ならびに大学教材 *Introduction to Arabic Natural Language Processing* の relative-clause の説明と照合した。例文・説明・図・音声はこれらの資料から転載せず、本教材の独立作例とした。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法199課、発音49課。新規カイロ口語合成音声16本、全MP3 20,058本・WAV 10本。通常／低速とも同じカイロ口語音源を使用する。
- `validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs` と JS 構文検査を実施する。著作権確認として、東外大など外部サイトの文章・図版・音声は複製せず、出典リンクと要点の要約、独自例文・独自記憶術だけを収録した。スマートフォン実機試聴、母語話者の韻律校閲、フスハーとサイーディーの地域差の網羅的確認は未確認。

### 2026-12-31 JST　第402版　フスハー：定名詞の関係代名詞と受身節

- 文法200「フスハー：定名詞の関係代名詞と受身節」を追加した。定名詞に対する الذي／التي／اللذان／اللذين の一致と、双数の主格 ـان・対格／属格 ـين、受身過去の基本を整理し、カイロ口語の illi＋it- と対照した。例文は `قريت الكتاب اللي اتكتب امبارح.`、`قابلت الباحثة اللي اتكرّمت في المؤتمر.`、`شفت الصور اللي اتاخدت في الحفلة.` の3つ。各例はアラビア文字・翻字・特殊カタカナ・日本語グロスの逐語4段、記憶術、聞き取り・能動発話の導線を持つ。例文は独立した教材用作例で、実在の人物・発話・施設規則を引用していない。
- フスハーの関係代名詞と先行詞の一致、双数格、受身の説明は *A Reference Grammar of Modern Standard Arabic*、*Introduction to Arabic Natural Language Processing*、Sawaie *Fundamentals of Arabic Grammar*、Alhawary *Arabic Grammar in Context* を照合した。東外大等の外部教材の文章・図版・音声は転載せず、要点のみを出典リンクとともに整理した。音声ボタンは既存のカイロ口語（通常／低速）だけを使い、標準語へ自動切替しない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法200課、発音49課。新規例文のカイロ口語音声キーを生成し、既存ID・学習記録・図解・矢印配置を維持する。`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-course.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs`、JS構文検査を実施する（固定インデックスを前提とした既存 `check-course.mjs` の一箇所は要再確認）。
- 著作権確認として、外部サイトの文章・図版・音声を複製せず、独立した例文・記憶術・挿絵説明だけを追加した。スマートフォン実機試聴、母語話者による韻律校閲、フスハー格変化の全用例、サイーディー地域差、ノビーン語の実発話は未確認。

### 2027-01-01 JST　第403版　フスハー：双数・複数の関係代名詞と格

- 文法201「フスハー：双数・複数の関係代名詞と格」を追加した。男性双数の主格 اللذان／対格・属格 اللذين、女性双数 اللتان／اللتين、男性人称複数 الذين、女性複数 اللاتي／اللائيを整理し、カイロ口語の illi と双数名詞の -ēn との対照を明示した。カイロ口語の独立作例3つ（研究者・紙・女性教師）を逐語4段表示、記憶術、聞き取り・能動発話の導線つきで追加した。例文は教材用作例であり、実在人物の発話ではない。
- *A Reference Grammar of Modern Standard Arabic*、Sawaie *Fundamentals of Arabic Grammar*、Alhawary *Arabic Grammar in Context*、大学教材 *Introduction to Arabic Natural Language Processing* の関係代名詞・双数格・関係節の説明を照合した。資料の本文・図版・音声は転載せず、要点と独自例文だけを収録した。音声は通常／低速ともカイロ口語のみで、フスハー音声への自動切替は行わない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法201課、発音49課。新規カイロ口語合成音声30本を生成し、既存ID・学習記録・図解を維持した。`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs` とJS構文検査を実施した。固定インデックスを前提とした既存 `check-course.mjs` の不一致（23対20）は残るため、次回に検証する。
- 著作権確認として、東外大など外部サイトの文章・図版・音声を複製せず、出典リンクと要約、独自例文・記憶術・挿絵説明のみを追加した。スマートフォン実機試聴、母語話者の韻律校閲、フスハー格変化の全用例、サイーディー地域差、ノビーン語の実発話は未確認。

### 2027-01-01 JST　第404版　フスハー：女性形・複数形の関係代名詞と格

- 文法202「フスハー：女性形・複数形の関係代名詞と格」を追加した。女性双数の主格 اللتان／対格・属格 اللتين、女性複数の اللاتي／اللائي、男性人称複数の الذين を整理し、双数だけに ـان／ـين の格交替があることを示した。カイロ口語の独立作例3つ（女性研究者二人・ページ複数・女性教師複数）を逐語4段表示、記憶術、聞き取り・能動発話の導線つきで追加した。例文は教材用作例であり、実在人物の発話ではない。
- *A Reference Grammar of Modern Standard Arabic*、Sawaie *Fundamentals of Arabic Grammar*、Alhawary *Arabic Grammar in Context* の関係代名詞・女性双数・複数の説明を照合した。本文・図版・音声は転載せず、要点と独自例文だけを収録した。音声は通常／低速ともカイロ口語のみで、フスハー音声へ自動切替しない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法202課、発音49課。新規カイロ口語合成音声を生成し、既存ID・学習記録・図解を維持した。`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs` とJS構文検査を実施する。固定インデックスを前提とした既存 `check-course.mjs` は実測24件・期待20件で失敗するため、次回に検証する。
- 著作権確認として、東外大など外部サイトの文章・図版・音声を複製せず、出典リンクと要約、独自例文・記憶術・挿絵説明のみを追加した。スマートフォン実機試聴、母語話者の韻律校閲、サイーディー地域差、ノビーン語の実発話は未確認。

### 2027-01-01 JST　第405版　フスハー：関係節の受身と省略できない戻り代名詞

- 文法203「フスハー：関係節の受身と省略できない戻り代名詞」を追加した。先行詞が関係節内の主語なら動詞の一致または受身形だけで戻り代名詞を置かず、動詞の目的語・前置詞の目的語なら ـهُ／ـها などの العائد（戻り代名詞）を残す条件を、`الكتابُ الذي كُتِبَ أمسِ` と `الكتابُ الذي قرأتُهُ أمسِ` の対立で整理した。カイロ口語の `الكتاب اللي اتكتب`、`الكتاب اللي قريته`、`القاعة اللي قعدت فيها` を独立作例として追加し、逐語4段表示、記憶術、聞き取り・能動発話の導線を維持した。
- [A Reference Grammar of Modern Standard Arabic §14](https://imamhamzatcoed.edu.ng/library/ebooks/resources/Modern_Standard_Arabic_Reference_Grammar.pdf#page=352) の定・不定関係節、受身節と resumptive pronoun（العائد）の説明、[Elon.io の MSA 解説](https://elon.io/grammar/arabic-modern-standard/pronouns/resumptive-pronouns) の主語関係節・目的語関係節の対照を照合した。本文・図版・音声は転載せず、要点と独自例文だけを収録した。サイーディー方言とノビーン語の形は混ぜず、音声ボタンは通常／低速ともカイロ口語のみで、フスハー音声へ自動切替しない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法203課、発音49課。新規カイロ口語合成音声を生成し、既存ID・学習記録・図解を維持した。`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs` とJS構文検査を実施した。固定インデックスを前提とした既存 `check-course.mjs` は実測24件・期待20件で失敗するため、次回に検証する。
- 著作権確認として、東外大など外部サイトの文章・図版・音声を複製せず、出典リンクと要約、独自例文・記憶術・挿絵説明のみを追加した。スマートフォン実機試聴、母語話者の韻律校閲、サイーディー地域差、ノビーン語の実発話は未確認。

### 2027-01-01 JST　第407版　フスハー：前置詞付き関係節と所有の戻り代名詞

- 文法205「フスハー：前置詞付き関係節と所有の戻り代名詞」を追加した。先行詞が関係節内の目的語なら ـهُ／ـها、前置詞の目的語なら فيه／فيها、所有者なら後続名詞の ـهُ／ـها を残す三つの空席を整理した。カイロ口語の独立作例は `الكتاب اللي كتبته`、`القاعة اللي قعدت فيها`、`الباحث اللي شفت أخوه`。逐語4段表示、記憶術、聞き取り・能動発話を維持し、通常／低速音声はカイロ口語だけに固定した。
- [Youssef, *The Adjectival Relative Construction in Egyptian Arabic*](https://bop.unibe.ch/linguistik-online/article/download/1603/2710?inline=1) の主語位置以外での戻り代名詞、[Cairene Arabic の再構築と戻り代名詞](https://escholarship.org/uc/item/4t92z16w) の前置詞・関係節の分析、[Khalafallah, *A descriptive grammar of Saidi Egyptian colloquial Arabic*](https://www.degruyterbrill.com/document/doi/10.1515/9783111357355/html) のサイーディーの前置詞接尾辞と北部／南部差、[Glottolog: Saidi Arabic](https://glottolog.org/resource/languoid/id/said1239) の方言分類を照合した。地点不明の一形をサイーディー全域へ一般化せず、サイーディーとノビーン語の形をカイロ口語音声に混ぜていない。外部資料の本文・図版・音声は転載せず、要点・出典リンク・独自例文だけを収録した。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法205課、発音49課。新規カイロ口語合成音声6読み・12クリップ、全MP3 20,168本・WAV 10本。通常／低速とも同じカイロ口語音源を使用し、フスハー／サイーディー音声へ自動切替しない。
- `node build.mjs`、`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs`、JS構文検査を実施し、4,658カード、20,132音声クリップ、MP3 20,168本、WAV 10本を確認した。固定インデックスを前提とした既存 `check-course.mjs` は実測24件・期待20件の不一致が残るため、教材内容とは分離して記録した。既存ID・学習記録・図解を保持した。
- 著作権確認として、東外大など外部サイトの文章・図版・音声は複製せず、出典リンクと要約、独自例文・記憶術・挿絵説明だけを追加した。スマートフォン実機試聴、母語話者の韻律校閲、サイーディー全地点の比較、ノビーン語の実発話は未確認。

### 2027-01-01 JST　第408版　サイーディー：地点を明記して方言の範囲を記録する

- 文法206「サイーディー：地点を明記して方言の範囲を記録する」を追加した。サイーディーを一様なアクセントとして扱わず、北部（ギーザ、ベニ・スエフ、ミニヤー、ファイユーム）と南部（アシュート、ソハーグ、ケナ、アスワン）の地域範囲を先に記録する方針を整理した。`min＋地点名` で出身・資料・録音の位置を固定し、カイロ口語の作例3つ（ミニヤー、アシュート、アスワン）を逐語4段表示、記憶術、聞き取り・能動発話の導線つきで追加した。例文は教材用作例で、実在の話者の発言ではない。
- Khalafallah, *A descriptive grammar of Saidi Egyptian colloquial Arabic*（北部／南部の地域区分、関係標識 /ʔilley/、前置詞の人称接尾辞）、[De Gruyter 書誌](https://www.degruyterbrill.com/document/doi/10.1515/9783111357355/html)、[Glottolog: Saidi Arabic](https://glottolog.org/resource/languoid/id/said1239)、[Khalafallah本文の公開検索版](https://dokumen.pub/a-descriptive-grammar-of-saidi-egyptian-colloquial-arabic-reprint-2017nbsped-3111000664-9783111000664-9783111357355.html)、および [Elon.io の Upper Egyptian Ṣaʿīdi varieties](https://elon.io/grammar/egyptian-arabic/variation/upper-egypt)（地点差を一形へ一般化しない説明）を照合した。サイーディーの形をカイロ口語やノビーン語へ移さず、サイーディーの再生音声も作っていない。通常／低速とも既存のカイロ口語音源を使用し、標準アラビア語への自動切替は行わない。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法206課、発音49課。新規カイロ口語合成音声6読み・12クリップ、全MP3 20,174本・WAV 10本。既存ID・学習記録・図解を維持した。
- `node build.mjs`、`python -B build_voice.py`、`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs`、JS構文検査を実施し、4,658カード、20,138ユニーク音声クリップ、MP3 20,174本、WAV 10本を確認した。固定インデックスを前提とした既存 `check-course.mjs` は実測24件・期待20件の不一致が残るため、教材内容とは分離して記録した。スマートフォン実機試聴、母語話者の韻律校閲、地点別のサイーディー実録音、ノビーン語の実発話は未確認。
- 著作権確認として、東外大・De Gruyter・Glottolog・Elon.io等の外部サイトの文章・図版・音声は複製せず、出典リンクと要約、独自例文・記憶術・挿絵説明だけを追加した。

## 次の続き

1. 次はフスハー編で、関係代名詞の省略条件（不定先行詞、前置詞目的語、所有関係）の例外を校訂する。サイーディー編は北部／南部の地点別資料と実際の地域音声が確認できた場合だけ追加し、今回の `min＋地点名` の記録型を維持する。応用706文の試聴と専門語の ق の確認、参照表の音声未収録形の追加・分詞の残り12動詞・否定活用の拡充、場面固有の図の拡充、スマートフォンとPCでの操作検証を並行する。

### 2027-01-01 JST　第406版　フスハー：関係代名詞を省略できる場所・できない場所

- 文法204「フスハー：関係代名詞を省略できる場所・できない場所」を追加した。不定先行詞＋節では関係代名詞を置かない形、定先行詞の目的語・前置詞目的語では ـهُ／ـها や فيه／فيها を残す形、所有関係では後続名詞に ـهُ／ـها を付ける形を一つにまとめた。カイロ口語の独立作例は `في باحث بيقرا المخطوطة.`、`دخلت المكتبة اللي ذاكرت فيها.`、`قابلت الراجل اللي كتابه قديم.` の3例。4段表示・記憶術・聞き取り・能動発話を維持し、音声は通常／低速ともカイロ口語のみとした。
- [Salem, *The relative clause in Arabic*（マルタ大学リポジトリ）](https://www.um.edu.mt/library/oar/handle/123456789/101066) の関係節と戻り代名詞の分布、[Youssef, *The Adjectival Relative Construction in Egyptian Arabic*](https://bop.unibe.ch/linguistik-online/article/download/1603/2710?inline=1) のエジプト・アラビア語で主語位置以外の戻り代名詞が必要になる記述、[*A Reference Grammar of Modern Standard Arabic*](https://imamhamzatcoed.edu.ng/library/ebooks/resources/Modern_Standard_Arabic_Reference_Grammar.pdf#page=352) の不定関係節・目的語／前置詞目的語の العائد を照合した。サイーディーは [Khalafallah, *A descriptive grammar of Saidi Egyptian colloquial Arabic*](https://www.degruyterbrill.com/document/doi/10.1515/9783111357355/html) と [Glottolog: Saidi Arabic](https://glottolog.org/resource/languoid/id/said1239) で北部・南部を含む複数の方言群であることを確認し、地点不明の一形をサイーディー全域へ一般化しなかった。外部資料の本文・図版・音声は転載せず、要点と独自例文だけを収録した。
- 累計356課（入門8・調査3・訪問121・発掘104・旅行120）、4,658カード、355会話、文法204課、発音49課。新規カイロ口語合成音声5読み・10クリップ、全MP3 20,120本・WAV 10本。通常／低速とも同じカイロ口語音源を使用し、フスハー／サイーディー音声への自動切替は行わない。
- `node build.mjs`、`validate.mjs`、`check-dialogues.mjs`、`check-grammar.mjs`、`check-start.mjs`、`check-voice.mjs`、`check_audio.py`、`check-arrows.mjs`、`check-pictures.mjs`、JS構文検査を実施する。固定インデックスを前提とした既存 `check-course.mjs` は実測24件・期待20件の不一致が残るため、教材内容とは分離して次回に再確認する。既存ID・学習記録・図解を保持した。
- 著作権確認として、東外大など外部サイトの文章・図版・音声は複製せず、出典リンクと要約、独自例文・記憶術・挿絵説明だけを追加した。スマートフォン実機試聴、母語話者の韻律校閲、サイーディー地域差の全地点比較、ノビーン語の実発話は未確認。

次回は、サイーディーの地点（北部／南部）を明示した資料の追加照合と、フスハー関係節の所有・前置詞目的語の例外条件の校訂を続ける。カイロ口語の再生音声は維持し、ノビーン語の形は作らない。
2. その後は語末子音、ḫ・ḥ・h、ʔ・ʕ、ṭ・t、重子音を既存の場面で練習する復習を拡充する。意味・調音・記憶の手がかりを結び付ける。
3. 次に自然発話の収集や再訪の約束を拡充する。毎回、直近の記録を読んで次の小課題を定め、実質的な改訂の内容、根拠、検証結果と次の続きだけを日付付きで追記する。

## 更新の方法

- 公開済みの追加系列は series-order.json の順で固定。coptic.json、excavation.json、travel.json に追加したら、必ずその系列と配列内の位置の組を series-order.json の末尾に追記する。発掘・訪問編の第2課以降と旅行編は turns のカード番号から、series-order.json の順で新しい会話を生成する。既存の会話IDを維持するため、シリーズの新課は必ずこの順序表の末尾に追加する。聞き取りは listen を付け、訪問編の第2課以降は #copticlisten/課ID、発掘編は #diglisten/課ID、旅行編は #travellisten/課ID（#travel から到達）。発掘編の見本写真と出典を維持し、公開版では既存の音声パックと個別音声の読み出しを保つ。

- 音声は dist/cairo-index.js と dist/cairo/ を維持する。教材を変更したら node build.mjs の後に python -B build_voice.py を実行。新規音声が必要なら、build_voice.py の MODEL_URL にある固定版を作業用ディレクトリへ取得し、numpy、onnxruntime、lameenc のある環境で python -B build_voice.py /絶対パス/cairo.onnx を実行する。ハッシュ照合後に欠けた音声だけが生成される。モデルや依存パッケージはソース管理に入れない。新しい形式のカードを増やす際は voice_keys.mjs も確認。node check-voice.mjs と python -B check_audio.py を実行。教材の翻字にない音を足さず、端末の標準アラビア語の合成に戻さない。

- 対象はこのタスクにリンクされた本人限定の Masri。一つのサイトを継続する。最新版、所有者、共有範囲と既存の変更を確認する。毎回、そのサイトのソースへのアクセスを取得し、公式のソース取得処理で最新のリビジョンを開く。認証情報は保存しない。ユーザーのアカウント操作やブラウザ上の個人データを必要としない。
- 配信内容はソース管理された静的教材。lessons.json と nobiin.json に場面、dialogues.json に会話、sounds.json と grammar.json に練習、words.json に語彙、listen.json と sims.json に聞き取りと選択問題がある。文法の各章は grammar, nominal, relations, verbal, modality, counting, clauses, application の各 JSON、語彙は words, living, town, actions, functional, academic, everyday の各 JSON。forms.json は活用表。pathways.json が5段階の章と例題を管理する。starter, basic, bridge, middle, advanced を接頭辞とする Grammar / Vocab / Lab の各 JSON をその順で結合する。前2段階は Lab なし。dist/levels.js が階層別の導線、dist/letters.js と letters.css が文字学習。dist/course.js が目次、比較と四択を担当する。build.mjs がこの順で結合し、dist/content.js を生成する。既存の ID を維持するため、新しい章や新分野は一連のデータの末尾に追加し、既存の語群内への単語追加も末尾とする。既存の配列位置が学習記録や相互参照の ID になるので並べ替えない。追加で件数が変わるときは画面の固定件数や検証コードも更新する。masri.so.v1 の記録を保持する。
- dist/app.js の参考資料を起点に信頼できる辞書・文法書・大学教材や原典を確認する。カイロ口語の広い音声転写。資料にある事実、練習用の作例、語呂合わせを分ける。住民の自称、ノビーン語声調や語形を推測で補わない。録音には利用条件を確認する。
- 例文の wg は正書法の一語につき一項。会話に直接書くときはアラビア語、転写、縦棒で区切った語グロス、自然な和訳の4項。dist/reading.js と dist/kana.js で一語ずつ表示する。右から左の配置と語単位の折り返しを維持する。dist/talk.js が会話の進行を担当。
- 変更後は node build.mjs、node validate.mjs、node check-dialogues.mjs、node check-course.mjs、node check-arrows.mjs と JS の構文検査を行い、新しい文字があれば bash font-subset.sh で日本語フォントを再生成する。修正箇所を表示して確認する。
- 公開可能な更新履歴は両版でそろえ、学習記録や非公開情報を含めない。

- 配信用の軽量化は、通常の生成・検証後に python pack_masri.py dist/content.js と python compact383.py --cairo の順で行う。編集用の性データは source-gender.js、元のフォントは source-fonts に保管。公開用のデータは軽量化前に取り分ける。
