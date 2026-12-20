// Word boundaries and glosses for the field-work scenarios. No simulated Truku forms.
const promptsTW=[
 ['請看這張圖，用太魯閣語說說看。','この絵を見て、太魯閣語で話してみてください。','絵に手を向けて 請看。最後の 看 は「試しに」。同じ字で「見る」と「やってみる」をリンクさせます。','請 お願いします|看 見る|這 この|張 枚|圖 絵|用 〜で|太魯閣語 太魯閣語|說說 話す|看 試しに'],
 ['如果有人這樣問，您會怎麼回答？','もしこう聞かれたら、どう答えますか。','紙に吹き出しを二つ描き、問 と 回答 を左右に置きます。この後に質問を一つだけ続けます。','如果 もし|有人 ある人が|這樣 このように|問 尋ねる|您 あなた|會 〜だろう|怎麼 どう|回答 答える'],
 ['誰在摘梨子？','誰が梨を摘んでいますか。','先頭の 誰 を空欄の名札に。動作の前の 在 は進行中の目印です。','誰 誰|在 〜している|摘 摘む|梨子 梨'],
 ['他在摘什麼？','彼は何を摘んでいますか。','梨子 があった位置だけを 什麼 に入れ替えます。疑問詞は目的語の位置に残ります。','他 彼|在 〜している|摘 摘む|什麼 何'],
 ['他在哪裡摘梨子？','彼はどこで梨を摘んでいますか。','地図のピンを 摘 の前に置く感覚で 在哪裡。ここでの 在 は場所を導きます。','他 彼|在 〜で|哪裡 どこ|摘 摘む|梨子 梨'],
 ['他用什麼摘梨子？','彼は何を使って梨を摘んでいますか。','片手で長い竿を持つ動作をして 用。練習後、現地では答えを指ささずに尋ねます。','他 彼|用 〜を使って|什麼 何|摘 摘む|梨子 梨'],
 ['他把梨子放在哪裡？','彼は梨をどこに置きましたか。','把 で梨をつかみ、放 で手を離します。手を離した先が 在哪裡。','他 彼|把 〜を|梨子 梨|放 置く|在 〜に|哪裡 どこ'],
 ['他把什麼放進籃子裡？','彼は何をかごに入れましたか。','空の手で 把什麼。かごの縁を越すところが 進、内側は 裡。','他 彼|把 〜を|什麼 何|放 入れる|進 中へ|籃子 かご|裡 中'],
 ['他幫媽媽留了一個梨子。','彼はお母さんのために梨を一つ取っておきました。','この設定は絵からはわかりません。自由描写の後でだけ、短い物語として加えます。','他 彼|幫 〜のために|媽媽 母|留 取っておく|了 完了|一 一|個 個|梨子 梨'],
 ['他是幫誰留的？','彼は誰のために取っておいたのですか。','幫誰 で、まだその場にいない人にも光を当てられます。是…的 で背景の一点を尋ねます。','他 彼|是 焦点を導く|幫 〜のために|誰 誰|留 取っておく|的 焦点の結び'],
 ['他把梨子交給誰了？','彼は梨を誰に手渡しましたか。','梨を動かす 把梨子。手の届く先は 交給誰。相手を先に言わずに聞きます。','他 彼|把 〜を|梨子 梨|交 手渡す|給 〜に|誰 誰|了 完了'],
 ['他交給朋友的是什麼？','彼が友人に渡したのは何ですか。','渡した物の輪郭を 的 で囲んでから、是什麼 で中身を尋ねます。','他 彼|交 手渡す|給 〜に|朋友 友人|的 〜したもの|是 〜である|什麼 何'],
 ['如果對方已經知道是誰，您會怎麼說？','相手がすでに誰のことかわかっていたら、どう言いますか。','談話の既知情報を色鉛筆で塗るように 已經知道。どの人のことかは先に共有します。','如果 もし|對方 相手|已經 すでに|知道 知っている|是 〜である|誰 誰|您 あなた|會 〜だろう|怎麼 どう|說 言う'],
 ['如果對方還不知道呢？','相手がまだ知らなかったらどうですか。','同じ絵のまま聞き手の知識だけを変更。已經 と 還不 を対で思い出します。','如果 もし|對方 相手|還 まだ|不 〜ない|知道 知っている|呢 〜なら？'],
 ['只聽這一句，您覺得是誰？','この一文だけを聞くと、誰だと思いますか。','只 の枠で一行だけ囲みます。聞き手が誰だと推測したかを記録します。','只 〜だけ|聽 聞く|這 この|一 一|句 文|您 あなた|覺得 思う|是 〜である|誰 誰'],
 ['我覺得都一樣。','私にはどちらも同じに思えます。','都 は比較したものをまとめます。一樣 だけで何が同じかは決まりません。','我 私|覺得 思う|都 どちらも|一樣 同じだ',1],
 ['您說的一樣，是指什麼？','同じとおっしゃったのは、何が同じということですか。','指 をノートの欄を指す指に重ねます。意味・場面・音のどの点かを本人に委ねます。','您 あなた|說 言う|的 〜したこと|一樣 同じ|是 〜である|指 指す|什麼 何'],
 ['這兩句不太一樣。','この二文は少し違います。','兩句 を二本の指で。左右を少しずらす動きが 不太一樣。','這 この|兩 二|句 文|不 〜ない|太 あまり|一樣 同じだ',1],
 ['您覺得哪裡不一樣？','どこが違うと感じますか。','道を聞く 哪裡 を、違いのある「箇所」に転用します。','您 あなた|覺得 感じる|哪裡 どこ|不 〜ない|一樣 同じだ'],
 ['要看情況。','状況によります。','「状況を見る必要がある」と分けると、条件を追加する合図になります。','要 必要がある|看 見る|情況 状況',1],
 ['還需要知道什麼？','ほかに何がわかるとよいですか。','空欄を一つ足して 還。何を足すかは相手に任せます。','還 ほかに|需要 必要とする|知道 知る|什麼 何'],
 ['只說這樣就可以了。','これだけ言えば十分です。','只 と 就 で、短くても伝わる範囲を挟みます。','只 ただ|說 言う|這樣 このように|就 それで|可以 よい|了 文末の助詞',1],
 ['如果朋友沒看到這張圖，您會怎麼說？','友人がこの絵を見ていなかったら、どう言いますか。','友人にだけ絵を伏せるイメージで 沒看到。短い答えがどんな場面でも通じるかを確かめます。','如果 もし|朋友 友人|沒 〜なかった|看到 目にする|這 この|張 枚|圖 絵|您 あなた|會 〜だろう|怎麼 どう|說 言う'],
 ['平常不會這樣說。','普段はこうは言いません。','平常 は日常のものさし。直ちに文法的に不可とは記録しません。','平常 普段|不 〜ない|會 〜するものだ|這樣 こう|說 言う',1],
 ['那您平常會怎麼說？','では、普段ならどう言いますか。','平常 を相手のことばから借り、文頭に 那 を付けて自然な言い方を聞きます。','那 では|您 あなた|平常 普段|會 〜だろう|怎麼 どう|說 言う'],
 ['我想不起來。','思い出せません。','想 と 起來 の間の 不 が「できない」。沈黙を急いで埋めないのも調査の一部です。','我 私|想 思う|不 〜できない|起來 〜出す',1],
 ['沒關係，我們先休息一下。','大丈夫です。ひとまず少し休みましょう。','ペンを置いて 沒關係。休息 に 一下 を添えると短い休憩を提案できます。','沒 ない|關係 差し支え|我們 私たち|先 まず|休息 休む|一下 少し'],
 ['如果他們是朋友呢？','もし二人が友人同士だったらどうですか。','他們 で二人を囲み、友人同士という条件を一つ足します。','如果 もし|他們 彼ら|是 〜である|朋友 友人|呢 〜なら？'],
 ['請用太魯閣語回答。','太魯閣語でお答えください。','質問を華語でしても、答える言語は 用太魯閣語 と先に共有できます。','請 お願いします|用 〜で|太魯閣語 太魯閣語|回答 答える'],
 ['他在摘梨子。','彼は梨を摘んでいます。','行為者の 他 と対象の 梨子 を、動作を表す 在摘 の両側に置きます。','他 彼|在 〜している|摘 摘む|梨子 梨'],
 ['他在聽錄音。','彼は録音を聞いています。','聽 は耳を使う動作で、録音された音声が 錄音。ここでは 錄音 は名詞です。','他 彼|在 〜している|聽 聞く|錄音 録音'],
 ['誰在聽錄音？','誰が録音を聞いていますか。','ヘッドホンを着けた人の名札だけを隠します。聞き手の位置に 誰 を入れましょう。','誰 誰|在 〜している|聽 聞く|錄音 録音'],
 ['他在聽什麼？','彼は何を聞いていますか。','音声ファイルのラベルを隠します。聽 の後ろの 錄音 を 什麼 に替えます。','他 彼|在 〜している|聽 聞く|什麼 何'],
 ['如果對方看得到這張圖，您會怎麼說？','聞き手にこの絵が見えるとしたら、どう言いますか。','看 と 到 の間に 得。二人の間のついたてを外す場面を思い浮かべます。','如果 もし|對方 相手|看得到 見える|這 この|張 枚|圖 絵|您 あなた|會 〜だろう|怎麼 どう|說 言う'],
 ['如果對方看不到這張圖，您會怎麼說？','聞き手にこの絵が見えないとしたら、どう言いますか。','看 と 到 の間に 不。ついたてを立てても、話す人には絵が見えます。ここでは真ん中の 不 を軽く読みます。','如果 もし|對方 相手|看不到 見えない|這 この|張 枚|圖 絵|您 あなた|會 〜だろう|怎麼 どう|說 言う'],
 ['說法會不一樣。','言い方が変わります。','說法 は「言い方」。変わる箇所を決めつけずに聞き返します。','說法 言い方|會 〜だろう|不 〜ない|一樣 同じだ',1],
 ['我看得到這張圖。','この絵は見えます。','ついたてを外すと、絵が見えます。看 と 到 の間で舌先を使う 得 を聞きます。','我 私|看得到 見える|這 この|張 枚|圖 絵',1],
 ['我看不到這張圖。','この絵は見えません。','ついたてが視線を遮ります。看 と 到 の間で唇を閉じる 不 を聞きます。','我 私|看不到 見えない|這 この|張 枚|圖 絵',1],
 ['我沒看到這張圖。','この絵は目に入りませんでした。','提示が終わった後の報告です。看 の前の 沒 は、実際に目にしなかったことを表します。理由はまだわかりません。','我 私|沒 〜なかった|看到 目にする|這 この|張 枚|圖 絵',1],
 ['我聽不到您的聲音。','お声が聞こえません。','通話中に音が届かない状態です。聽 と 到 の間に 不 を挟みます。','我 私|聽不到 聞こえない|您 あなた|的 〜の|聲音 声'],
 ['我沒聽到您的聲音。','録音ではお声を耳にしませんでした。','再生した区間で声を耳にしなかったという報告です。録音に声が入っていないかどうかは、まだ判断できません。','我 私|沒 〜なかった|聽到 耳にする|您 あなた|的 〜の|聲音 声'],
 ['我還沒看到這張圖。','この絵はまだ見ていません。','還 は「まだ」。今までのところ目にしていないと伝えます。','我 私|還 まだ|沒 〜ていない|看到 目にする|這 この|張 枚|圖 絵'],
 ['可以放這段錄音，請您幫我聽一下嗎？','この部分を再生して、ちょっと一緒に聞いていただいてもいいですか。','段 は録音の一区間。再生したい範囲を示してから、返事を待ちます。','可以 〜してよい|放 再生する|這 この|段 区間|錄音 録音|請 お願いする|您 あなた|幫 〜のために|我 私|聽 聞く|一下 ちょっと|嗎 疑問'],
 ['可以。','いいですよ。','この場で一緒に聞くことへの返事です。公開や再録音の許可は別に尋ねます。','可以 よい',1],
 ['先不要。','今はやめておいてください。','先 は「ひとまず」。不要 は続けると bú yào。次の機会も本人に確かめます。','先 ひとまず|不要 やめて',1],
 ['這裡，您說了什麼？','ここで何とおっしゃいましたか。','録音の位置を示し、候補の語をこちらから言わずに待ちます。','這裡 ここ|您 あなた|說 言う|了 完了|什麼 何'],
 ['就這樣。','このままで。','この場面では続きを求めずに一区切り。聞き取れなかった音の正解まではわかりません。','就 そのまま|這樣 このように',1],
 ['我想再說一次。','もう一度言い直したいです。','再 は 說 の前、回数は後ろ。話し直した分には新しい行を使います。','我 私|想 〜たい|再 再び|說 言う|一 一|次 回',1],
 ['我也不知道。','私にもわかりません。','也 で「私にも」。わからないのはこの箇所です。その言い方ができないという判断は保留します。','我 私|也 も|不 〜ない|知道 わかる',1],
 ['好，謝謝您。','わかりました。ありがとうございます。','お礼を伝えてここで区切ります。謝謝 の後ろの音節は短く。','好 はい|謝謝 ありがとう|您 あなた'],
 ['好，請說。','はい、どうぞ。','自分が 請說 と言ったら、候補を出さずに待ちます。相手に言われたら、自分が話す番です。','好 はい|請 どうぞ|說 話す'],
 ['沒關係。','大丈夫ですよ。','答えを求め続けず、ここで切り上げます。','沒關係 大丈夫'],
 ['我想再聽一次。','もう一度聞きたいです。','聽 は耳で聞くこと。希望を伝えたら、再生してよいかを別に確かめます。','我 私|想 〜たい|再 再び|聽 聞く|一 一|次 回'],
 ['您可以再說一次嗎？','もう一度言っていただけますか。','您 は話し相手。言い直してもらった発話は元の録音と分けて記録します。','您 あなた（敬称）|可以 〜できる|再 再び|說 言う|一 一|次 回|嗎 疑問'],
 ['我再放一次，可以嗎？','私がもう一度再生してもいいですか。','再生する範囲を一緒に確認してから尋ねます。返事が曖昧なら再生を見合わせます。','我 私|再 再び|放 再生する|一 一|次 回|可以 よい|嗎 疑問'],
 ['您在什麼情況下會這樣說？','どんなときにこう言いますか。','在 と 下 で「どんな状況」を挟みます。場面を先に置き、會這樣說 でその場での言い方を尋ねます。','您 あなた（敬称）|在 〜で|什麼 どんな|情況 状況|下 〜のもと|會 〜するものだ|這樣 こう|說 言う'],
 ['那這一句呢？','では、こちらの文はどうですか。','那 で次へ。もう一方を示して 呢 で同じ問いを引き継ぎます。一 は 句 の前で上がります。','那 では|這 この|一 一|句 文の量詞|呢 〜はどうか'],
 ['要看跟誰說。','誰に話すかによります。','要看 は「〜次第」。跟誰說 の 誰 は話しかける相手です。絵の中の人物とは区別しましょう。','要 〜する必要がある|看 見極める|跟 〜に|誰 誰|說 話す',1],
 ['您能舉個例子嗎？','例を一つ挙げていただけますか。','舉 と 例子 を「例を挙げる」で一組に。こちらから相手の候補を言わず、例を待ちます。','您 あなた（敬称）|能 〜できる|舉 挙げる|個 一つ（量詞）|例子 例|嗎 疑問'],
 ['兩句都一樣。','どちらの文も同じです。','兩句 を 都 でまとめます。同じと感じた点はまだわかりません。','兩 二|句 文の量詞|都 どちらも|一樣 同じ',1],
 ['我現在還不知道。','今はまだわかりません。','現在 に続く 還 は「まだ」。知 は第1声なので 不 は第4声のままです。','我 私|現在 今|還 まだ|不 〜ない|知道 わかる',1],
 ['我們先看這一張圖，好嗎？','まず、この絵から見てみましょうか。','並べた絵の一枚を指して、順番を相談します。張 は平たいものを数える語。絵の中の人物や動作は先に言わず、相手の返事を待ちます。','我們 私たち|先 まず|看 見る|這 この|一 一|張 枚|圖 絵|好 よい|嗎 疑問'],
 ['我們先看這一句，好嗎？','まず、この一文から見てみましょうか。','転写した文を指します。句 で一文を数えるので、改行の位置にかかわらず、その文の範囲を一緒に確認します。','我們 私たち|先 まず|看 見る|這 この|一 一|句 文の量詞|好 よい|嗎 疑問'],
 ['我們先聽這一段錄音，好嗎？','まず、録音のこの部分から聞いてみましょうか。','録音の開始点と終了点を示してから尋ね、返事を待ちます。段 はひと続きのものを区切って数える語です。','我們 私たち|先 まず|聽 聞く|這 この|一 一|段 区間の量詞|錄音 録音|好 よい|嗎 疑問'],
 ['後來呢？','その後はどうなりましたか。','後來 はその後。話者が区切ったところで、人物の名も次の動作も足さずに続きを促します。','後來 その後|呢 〜はどうか'],
 ['在那之前呢？','その前はどうでしたか。','那 は直前に語られた出来事を指します。時間軸でそこから左に戻るのが 之前 です。','在 〜に|那 それ|之前 〜の前|呢 〜はどうか'],
 ['我還想再說一點。','もう少し話したいです。','還想 は「まだ〜したい」。一點 は量を少しだけ加える言い方です。','我 私|還 まだ|想 〜したい|再 さらに|說 話す|一點 少し',1],
 ['後來他就走了。','その後、その人は立ち去りました。','ここでは 走 を「その場を離れる」の意味で使っています。音声の tā だけで誰かを決めず、指さしや前の発話も確認します。','後來 その後|他 その人|就 そこで|走 立ち去る|了 変化・完了',1],
 ['您剛才說的是誰？','先ほどおっしゃったのは、どなたのことですか。','剛才 は会話の「ついさっき」。您剛才說的 で「先ほど話題にされた人」をひとまとまりにします。どの人か曖昧なら、候補を先に挙げずに話者に特定してもらいます。','您 あなた（敬称）|剛才 先ほど|說 話す|的 名詞化|是 〜である|誰 誰'],
 ['今天就先到這裡。','今日はひとまずここまでにします。','ここでの 這裡 は話の区切り。今日の聞き取りを終えたいという合図です。','今天 今日|就 それで|先 ひとまず|到 〜まで|這裡 ここ',1],
 ['錄音機在哪裡？','録音機はどこにありますか。','機 は機器のこと。錄音 に 機 を足すと録音機です。哪裡 は本調が nǎlǐ、続けると ná lǐ。機材の場所を確認したら、録音の許可は別に尋ねます。','錄音機 録音機|在 〜にある|哪裡 どこ'],
 ['我們在哪裡錄音？','どこで録音しましょうか。','錄音 はここでは動作です。見面 と同じ位置に置き、先に 在哪裡 で場所を尋ねます。録音には事前に同意を得ておきましょう。','我們 私たち|在 〜で|哪裡 どこ|錄音 録音する'],
 ['我們把錄音機放在哪裡？','録音機はどこに置きましょうか。','把 の次に手で動かすものを置きます。放 の後ろの 在哪裡 が、手を離したときの機材の位置です。','我們 私たち|把 〜を|錄音機 録音機|放 置く|在 〜に|哪裡 どこ'],
 ['您可以再多說一點嗎？','もう少しお話しいただけますか。','多說一點 は「少し多く話す」。話者が場所に触れた直後なら、こちらから場所の名前も動作も補わずに続きを促せます。','您 あなた（敬称）|可以 〜できる|再 さらに|多 多く|說 話す|一點 少し|嗎 疑問'],
 ['您可以再指一次嗎？','もう一度指さしていただけますか。','再指一次 は、指さしをもう一度お願いする言い方です。最初の指さしを見逃したときに使います。二度目の動きには新しい時刻を付けます。','您 あなた（敬称）|可以 〜できる|再 再び|指 指さす|一 一|次 回|嗎 疑問'],
 ['我不太清楚。','よく分かりません。','不太 は否定を和らげます。何が不明かを推測せず、この点は未確認として残せます。','我 私|不 〜ない|太 あまり|清楚 はっきり分かる',1],
 ['沒關係，謝謝您。','大丈夫です。ありがとうございます。','答えがはっきりしなくても、そのまま受け止めてこの質問を終えます。','沒關係 大丈夫|謝謝 ありがとう|您 あなた（敬称）'],
 ['我沒聽清楚。','よく聞き取れませんでした。','聽 の後ろの 清楚 は、音をはっきり聞き取れたかを表します。沒 があるので、今の発話をもう一度、同じ内容で伝えます。','我 私|沒 〜なかった|聽 聞く|清楚 はっきり',1],
 ['我聽清楚了。','今度ははっきり聞き取れました。','言い直した後の返事です。最後の 了 は、今は聞き取れたという変化を伝えます。内容への賛否はまだ分かりません。','我 私|聽 聞く|清楚 はっきり|了 状況の変化',1],
 ['我沒聽懂。','今の話の意味が分かりませんでした。','今聞いた説明を理解できなかったと伝えます。音が明瞭だったかどうかは、この一言だけでは分かりません。','我 私|沒 〜なかった|聽 聞く|懂 理解する',1],
 ['我聽懂了。','今の説明で意味が分かりました。','聽 の結果が 懂。説明を聞いて、今は理解できたと知らせます。賛成したかどうかは別です。','我 私|聽 聞く|懂 理解する|了 状況の変化',1],
 ['您說的是哪一位？','おっしゃっているのは、どの方ですか。','哪一位 は「どの方」。位 の前の 一 は第2声です。どちらか一人をこちらから指ささず、答えを待ちます。','您 あなた（敬称）|說 話す|的 名詞化|是 〜である|哪 どの|一 一|位 人（敬称）'],
 ['是哪一位？','どの方ですか。','話題に出た一人が誰かを尋ねます。どちらかを先に指してしまうと、答えを誘導しかねません。','是 〜である|哪 どの|一 一|位 人（敬称）'],
 ['是那一位。','あの方です。','話者自身が離れた一人を示しながら答えています。指先を見逃したら、人を推測せず未確認と記録します。','是 〜である|那 あの|一 一|位 人（敬称）',1],
 ['我說的是那一位。','私が言っているのは、あの方です。','話者が自分で示した一人について補足しています。誰を指したかと、その人が何をしたかは別々に記録します。','我 私|說 話す|的 名詞化|是 〜である|那 あの|一 一|位 人（敬称）',1],
 ['他在做什麼？','その人は何をしていますか。','他 は話題の人。ここでの 在 は動作が進行中であることを表します。做 の後に 什麼 を置き、最後の 麼 は軽く読みます。','他 その人|在 進行中|做 する|什麼 何'],
 ['我們在錄音。','今、私たちは録音しています。','録音ランプが点いているところを思い出しましょう。ここでは 在 が、録音の最中であることを表します。','我們 私たち|在 〜している|錄音 録音する'],
 ['我們再錄一次，好嗎？','もう一度録音してもいいですか。','再 を 錄 の前に、回数を後ろに。質問した段階ではまだ録音を始めず、相手の返事を待ちます。','我們 私たち|再 もう一度|錄 録音する|一 一|次 回|好 よい|嗎 疑問'],
 ['我再錄一次，可以嗎？','私がもう一度録音してもいいですか。','録音機を操作する私が主語です。錄 は新しく音を記録すること。再生だけに同意を得ていても、録り直す前に改めて返事を待ちます。','我 私|再 もう一度|錄 録音する|一 一|次 回|可以 〜してよい|嗎 疑問'],
 ['可以聽，先不要錄。','聞いてもいいですが、今は録音しないでください。','先 はここでは「今のところ」。不要 は続けると bú yào。再生と録音について、別々の答えが返ってきました。','可以 〜してよい|聽 聞く|先 ひとまず|不要 〜しないで|錄 録音する',1],
 ['可以，我想再錄一次。','いいですよ。もう一度録音したいです。','最初の 可以 は再生への返事。後半は話者自身の希望です。再錄一次 の 錄 と、再說一次 の 說 を聞き分けましょう。','可以 いいですよ|我 私|想 〜したい|再 もう一度|錄 録音する|一 一|次 回',1],
 ['我想先聽一次。','まず一度聞いてみたいです。','我想 で自分の希望を伝え、先 で最初にすることを示します。一次 は一回。もう一回聞くなら 先 を 再 に替えます。','我 私|想 〜したい|先 まず|聽 聞く|一 一|次 回',1],
 ['我想先聽，先不要錄。','まず聞いてみたいです。今は録音しないでください。','最初の 先 は順番、二つ目の 先 は今のところ。録音は止めておきます。聞きたい区間は話者と一緒に確認しましょう。','我 私|想 〜したい|先 まず|聽 聞く|先 ひとまず|不要 〜しないで|錄 録音する',1]
]
const trWords={
 '之':['zhī','ㄓ'],
 '聲':['shēng','ㄕㄥ'],
 '誰':['shéi','ㄕㄟˊ'],'回':['huí','ㄏㄨㄟˊ'],'答':['dá','ㄉㄚˊ'],'放':['fàng','ㄈㄤˋ'],'進':['jìn','ㄐㄧㄣˋ'],'籃':['lán','ㄌㄢˊ'],'已':['yǐ','ㄧˇ'],'經':['jīng','ㄐㄧㄥ'],'知':['zhī','ㄓ'],'道':['dào','ㄉㄠˋ'],'還':['hái','ㄏㄞˊ'],'指':['zhǐ','ㄓˇ'],'情':['qíng','ㄑㄧㄥˊ'],'況':['kuàng','ㄎㄨㄤˋ'],'需':['xū','ㄒㄩ'],'先':['xiān','ㄒㄧㄢ']
}
Object.assign(readings,trWords)
const twNames={'太魯閣語':'Tàilǔgéyǔ','說說':'shuōshuo','媽媽':'māma'}
const investigation=promptsTW.map(([zh,ja,hint,form,other],i)=>{
 const parts=form.split('|').map(t=>{
    const [w,g]=t.split(' ')
    return [w,twNames[w]||sylSeq(w).map(s=>s.py).join(''),g]
 })
 let k=0,py=''
 for(const [w,p] of parts){
   if(zh[k]==='，'){py+=',';k++}
   py+=(py?' ':'')+p;k+=w.length
 }
 py=py[0].toUpperCase()+py.slice(1)+(zh.endsWith('？')?'?':'.')
 return {zh,ja,hint,py,parts,id:'t'+i,l:10,speaker:other?'相手':null}
})


const pearScenes=[
 {title:'梨を摘む',alt:'果樹園で一人の男性が長い竿を使い、梨の木から実を摘んでいる。',lead:'最初は絵だけを見せます。自由描写を聞いたら、同じ絵のまま質問を替えます。',method:'行為者・対象・場所・道具のどれを尋ねたかと、答えの動詞の形や語順を別々に記録します。短答もそのまま残しましょう。',items:[['自由描写',0],['答え方',1],['誰が',2],['何を',3],['どこで',4],['何を使って',5]]},
 {title:'かごに入れる',alt:'男性が木の机の上のかごに梨を一つ入れている。',lead:'置き場所と、入れた物を別々に聞きます。後半だけ「母のために取っておいた」という設定を足します。',method:'「かご」は到達点、「母」は取り置きの受益者です。母が受け取ったかどうかは未確認です。動作も異なるため、ここだけでヴォイスの交替とは判定しません。',items:[['自由描写',0],['置き場所',6],['入れた物',7],['背景を足す',8],['誰のために',9]]},
 {title:'手渡す',alt:'男性が別の大人に一つの梨を手渡している。',lead:'梨を受け取る人と、渡す物を聞き分けます。次に、受け取る人を聞き手が知っているかどうかだけを変えます。',method:'渡し手、渡す物、受取人について、名詞・代名詞・動詞に付く形式・明示なしを区別します。明示されないだけで項がなくなったとは言えません。',items:[['自由描写',0],['誰に',10],['友人と仮定',27],['渡した物',11],['相手が知る',12],['まだ知らない',13],['解釈を確認',14]]}
]
const casesTW=[
 [15,[18,16,20],16,'相手の「同じ」を受けて、何を指すか尋ねます。こちらから意味か形かを決める必要はありません。','二つの言い方を比べてもらいました。'],
 [17,[16,20,18],18,'相手自身に違いを描写してもらいます。音、使う状況、意味のどれでも記録できます。','二文の印象を尋ねました。'],
 [19,[20,16,22],20,'必要な状況を先に聞きます。絵の見え方などの条件をこちらから指定するのは次の段階です。','文脈を示さずに尋ねたら、判断を保留されました。'],
 [21,[9,22,16],22,'絵を見ていない聞き手に替えて、描写をもう一度聞きます。無理に完全な文に直してもらう必要はありません。','絵を見ている二人には短い返答で通じました。'],
 [23,[10,16,24],24,'相手が普段使う表現を引き出します。訂正を求める前に、自然な別案が出る余地を残します。','作ってみた文を、日常的に使うか確かめました。'],
 [25,[26,14,20],26,'答えを急がず休憩を提案します。思い出せないことと表現が存在しないことは別です。','尋ねたあと、相手の言葉がしばらく途切れました。']
]
let fieldRun={scene:0,card:0,response:0,pick:-1,revealed:false,hide:false}
function aFieldRoute(path){
 if(path[1]==='11'){startTake();return}
 if(path[1]==='10'){startMotion();return}
 if(path[1]==='9'){startRefer();return}
 if(path[1]==='8'){startPoint();return}
 if(path[1]==='7'){startStory();return}
 if(path[1]==='6'){startUsage();return}
 if(path[1]==='5'){startReplay();return}
 if(path[1]==='4'){fieldRun={scene:4,card:0,order:[0,33,34],queue:shuffle([0,1,2]),picked:-1};return}
 const a=Math.max(0,Math.min(3,parseInt(path[1])||0))
 const i=Math.max(0,Math.min(a===3?casesTW.length-1:pearScenes[a].items.length-1,parseInt(path[2])||0))
 fieldRun={scene:a,card:i,response:i,pick:-1,revealed:false,hide:false}
}
function picture(i){
 return `<img src="img/pear-${i+1}.webp" alt="${pearScenes[i].alt}">`
}
function showOnlyPicture(i){
 speaker.stop();clearRecording()
 modal.className='pictureonly'
 modal.innerHTML=`<span hidden id="dialogTitle">調査用の絵</span><button data-a="close" class="plain" aria-label="閉じる">${icon('x',24)}</button><div class="fullpicture">${picture(i)}</div><div class="picsteps">${pearScenes.map((s,j)=>`<button data-picture="${j}" class="${j===i?'activepic':''}" aria-label="絵${j+1}">${j+1}</button>`).join('')}</div>`
 if(!modal.open)modal.showModal()
}
function researchNotes(){
 showDialog('研究者メモ',`<h3>質問と分析を別の欄に置く</h3>
 <p>最初は自由描写を採り、そのまま転記します。次に「誰が」「何を」などの質問を変え、質問文、直前の談話、返答の範囲を残します。質問で新情報を変えても、特定のヴォイスが必ず出るとは限りません。</p>
 <h3>同じ「摘む」で比べる</h3><p>動詞形、語順、<i>ka</i> の位置と後続表現、人称形式を観察します。まず観察したまま書き、ピボットや意味役割は別欄で検討します。単語だけの返答、言い換え、複数の可能な答えも調査結果です。</p>
 <h3>受取人と受益者</h3><p>「母のために取っておく」と「友人に渡す」は別の出来事です。受益者と受取人を区別し、参加者が加わる場合と、同じ参加者のうちどれがピボットになるかが変わる場合を分けて比べます。</p>
 <h3>名詞が聞こえないとき</h3><p>聞き手が人物を知る条件と知らない条件で、同じ絵の説明を依頼します。ゼロ照応、人称標示、短答、項構造の違いなどの候補を保持し、名詞句の数だけで結論を出しません。別の場面でも順序を入れ替えて試します。</p>
 <h3>記録の準備</h3><p>練習用の絵と華語の発問例です。太魯閣語の回答欄は空欄です。記録には協力者と合意した範囲で匿名の識別子を使い、録音や公開の許可は別に確認してください。</p>
 <button class="btn primary" data-sheet="yes">${icon('notebook-tabs')}調査票を保存（TSV）</button>
 <h3>参照した研究</h3><ul><li><a target="_blank" rel="noopener" href="https://lingconf.com/afla22/wp-content/uploads/sites/2/2015/03/poster-kuo.pdf">Kuo（2015）例1–2　項の追加と再配置</a></li><li><a target="_blank" rel="noopener" href="https://doi.org/10.1007/s10831-019-09200-9">Yano ほか（2019）先行文脈と語順の処理</a></li><li><a target="_blank" rel="noopener" href="https://doi.org/10.1007/s10831-020-09207-7">Ono ほか（2020）例5–6　ヴォイスと語順</a></li></ul>`,true)
}
function fieldSheet(){
 const rows=[['絵','条件','質問例（華語）','日本語','匿名ID','試行順','直前の文脈','実際の質問','返答原文（太魯閣語）','自由訳','短答・言い換え','動詞の形','人称形式','kaと後続表現','語順','行為者','対象・移動物','場所・到達点','道具','受取人','受益者','明示されない要素','分析仮説','次に確認する点']]
 pearScenes.forEach((s,j)=>s.items.forEach(([title,id])=>{const p=investigation[id];rows.push([j+1+' '+s.title,title,p.zh,p.ja,...Array(rows[0].length-4).fill('')])}))
 for(const [id,title] of [[33,'聞き手に見える'],[34,'聞き手に見えない']]){
   const p=investigation[id]
   rows.push(['1 梨を摘む',title,p.zh,p.ja,...Array(rows[0].length-4).fill('')])
 }
 return '\uFEFF'+rows.map(row=>row.join('\t')).join('\r\n')+'\r\n'
}
function downloadFieldSheet(tsv=fieldSheet(),name='Truku-elicitation.tsv'){
 const blob=new Blob([tsv],{type:'text/tab-separated-values;charset=utf-8'})
 const link=document.createElement('a');link.download=name;link.href=URL.createObjectURL(blob)
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}
function trainingPage(){
 const {scene:a,card:i}=fieldRun
 const done=state.branchDone||[]
 const links=pearScenes.map((s,j)=>[j,s.title]).concat([[3,'返答に合わせる'],[4,'絵の見え方'],[5,'録音の確認'],[6,'使う場面'],[7,'語りの前後'],[8,'指さしと場所'],[9,'誰のこと？'],[10,'何をしている？'],[11,'再生のあと']])
 return `<section class="trhead"><div><div class="kicker">台湾華語で聞く</div><h1>太魯閣語の調査特訓</h1></div>
 <div class="row"><button class="btn" data-research="yes">${icon('book-open',18)}研究者メモ</button><button class="btn" ${a>=8?'data-point="sheet"':'data-sheet="yes"'}>${icon('notebook-tabs',18)}${a===11?'収録記録票':a===10?'動作記録票':a===9?'聞き返し記録票':a===8?'指さし記録票':'調査票を保存'}</button></div></section>
 <div class="trnav">${links.map(([j,title])=>`<button data-scene="${j}" aria-pressed="${a===j}" class="${a===j?'active':''}">${j<3?picture(j):icon(j===8?'eye':j===7?'layers':j===6?'book-open':j===5?'headphones':j===4?'eye':'messages-square',22)}<span>${title}</span></button>`).join('')}</div>
 ${a===11?takePage():a===10?motionPage():a===9?referPage():a===8?pointPage():a===7?storyPage():a===6?usagePage():a===5?replayPage():a===4?viewPage():a===3?branchPage():pictureLesson(a,i)}
 ${a===0?askLink():''}<aside class="homebottom trbottom"><div><h3>返答に合わせる　${done.length} / 6</h3><p>「同じです」「状況によります」。返事を聞き、次の一言を選んでみましょう。</p></div><div class="row"><button class="btn" data-deck="investigation">${icon('layers',17)}カードで復習</button><button class="btn primary" data-scene="3" data-resume="1">${icon('headphones',17)}聞き取り練習</button></div></aside>`
}
function pictureLesson(a,i){
 const s=pearScenes[a], [label,id]=s.items[i], x=investigation[id]
 const next=i<s.items.length-1?`${a}/${i+1}`:`${a+1}/0`
 return `<div class="trainbody">
 <aside class="panel trpic"><button class="paint" data-picture="${a}" aria-label="絵だけを大きく表示">${picture(a)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>${s.title}</h2><p>${s.lead}</p>
 <div class="trlabels">${s.items.map(([t],j)=>`<button data-steptr="${j}" aria-pressed="${i===j}" class="${i===j?'selected':''}">${t}</button>`).join('')}</div>
 <details><summary>調査で見たい違い</summary><p>${s.method}</p></details></div></aside>
 <section class="panel traintext work">
 <div class="row apart"><div class="row"><strong class="smalltitle">${label}</strong><span class="subtle">${i+1} / ${s.items.length}</span></div>${starBtn(x)}</div>
 <div class="readout">
 <h2 class="trgoal">${x.ja}</h2>
 ${!fieldRun.hide?`<div class="trzh" lang="zh-TW">${x.zh}</div>${wordRows(x)}${pronounceForm(x.zh)}`:'<p>絵を見ながら、華語の質問を声に出してみましょう。</p>'}
 </div>
 <div class="row controls">${listens(x.zh)}<button class="btn" data-recall="yes">${icon(fieldRun.hide?'eye':'eye-off',18)}${fieldRun.hide?'答えを表示':'隠して練習'}</button></div>
 <div class="smallmiddle">${soundLabel()}</div>
 ${!fieldRun.hide?readTools()+tip(x.hint):''}
 <div class="lower"><button data-steptr="${i-1}" class="btn" ${!i?'disabled':''}>前の文</button>
 <button class="btn primary" data-nexttr="${next}">${i<s.items.length-1?'次の文へ':a===2?'返答の練習へ':'次の絵へ'}</button></div>
 <div class="trrec">${recorderBox()}</div></section></div>
 <details class="panel rolecue"><summary>太魯閣語で答えてもらう前置き</summary>
 ${[28,1].map(n=>`<div class="cue"><div class="row apart"><b>${investigation[n].ja}</b>${voiceBtn(investigation[n].zh,'round')}</div>${wordRows(investigation[n],{compact:true})}</div>`).join('')}</details>`
}
function branchPage(){
 const n=fieldRun.response,[id,opts,ans,why,context]=casesTW[n],said=investigation[id],pick=fieldRun.pick,success=pick===ans
 const done=state.branchDone||[]
 if(fieldRun.finished)return `<div class="panel finished">${icon('circle-check',40)}<h2>練習した返答　${done.length} / 6</h2><p>同じ返事でも、直前の質問が変われば次の確かめ方も変わります。</p><div class="row controls"><button class="btn" data-scene="0">絵に戻る</button><button class="btn primary" data-scene="3" data-resume="1">${done.length===6?'もう一度練習':'残りを練習'}</button></div></div>`
 return `<div class="trainbody"><section class="panel trcaption promptcard">
 <div class="kicker">相手の返事　${n+1} / 6</div><h2>${context}</h2>
 <div class="row controls"><button class="btn primary" data-branchsay="normal">${icon('volume-2')}返事を聞く</button><button class="btn" data-branchsay="slow">${icon('turtle')}ゆっくり</button></div>
 <div class="smallmiddle">${soundLabel()}</div>
 <button class="smalllink" data-revealtr="yes">${fieldRun.revealed?'文字を隠す':'返答の文字と意味を見る'}</button>
 ${fieldRun.revealed?`<div class="readout">${wordRows(said,{compact:true})}<p>${said.ja}</p></div>`:''}
 <div class="trlabels">${casesTW.map((_,i)=>`<button data-steptr="${i}" class="${n===i?'selected':''}" aria-label="問題 ${i+1}">${done.includes(i)?icon('check',15):''}${i+1}</button>`).join('')}</div></section>
 <section class="work panel traintext"><h2>どう続けますか？</h2><p>相手の返事を聞いてから、次にかける言葉を選びましょう。</p><div class="answers">
 ${opts.map((k,i)=>`<div><button class="answer ${pick===k?(success?'correct':'wrong'):''}" data-follow="${k}" ${success?'disabled':''}><b>${'ABC'[i]}</b><span lang="zh-TW">${investigation[k].zh}</span></button>${voiceBtn(investigation[k].zh,'round')}</div>`).join('')}</div>
 <div aria-live="polite">${pick>=0?`<div class="feedback ${success?'good':'bad'}"><b>${success?'この場面に合う返し方です。':'その文の意味を確認して、もう一度。'}</b><p>${investigation[pick].ja}</p>${success?`<p>${why}</p>`:''}</div>${wordRows(investigation[pick],{compact:true})}<div class="row controls">${listens(investigation[pick].zh)}${starBtn(investigation[pick])}</div>`:''}</div>
 ${success?`<div class="lower"><button class="btn primary" data-nextcase="yes">${n===5?'結果を見る':'次の返答を聞く'}</button></div>`:''}</section></div>`
}
function branchSay(slow){
 speaker.say(investigation[casesTW[fieldRun.response][0]].zh,$('[data-branchsay="'+slow+'"]'),slow==='slow')
}
function syncTW(){
 speaker.stop();clearRecording()
 main.innerHTML=trainingPage()
}
function advanceTraining(next,focus=false){
 go('training/'+next,true)
 if(!matchMedia('(max-width:800px)').matches)return
 const card=fieldRun.scene===3?'.promptcard':focus?'.traintext':'.trpic'
 document.querySelector(card)?.scrollIntoView({block:'start'})
}
function trainingActions(d){
 if(d.point)return pointAction(d.point)
 if(d.story)return storyAction(d.story)
 if(d.usage)return usageAction(d.usage)
 if(d.replay)return replayAction(d.replay)
 if(d.view)return viewAction(d.view)
 if(d.scene!=null){
    let n=d.resume?Math.max(0,casesTW.findIndex((_,j)=>!(state.branchDone||[]).includes(j))):0
    advanceTraining(d.scene+'/'+n)
 }else if(d.steptr!=null)advanceTraining(fieldRun.scene+'/'+d.steptr,true)
 else if(d.nexttr)advanceTraining(d.nexttr,d.nexttr.startsWith(fieldRun.scene+'/'))
 else if(d.picture!=null)showOnlyPicture(+d.picture)
 else if(d.research)researchNotes()
 else if(d.sheet)downloadFieldSheet()
 else if(d.recall){fieldRun.hide=!fieldRun.hide;syncTW()}
 else if(d.branchsay)branchSay(d.branchsay)
 else if(d.revealtr){fieldRun.revealed=!fieldRun.revealed;syncTW()}
 else if(d.follow!=null){
  fieldRun.pick=+d.follow
  if(+d.follow===casesTW[fieldRun.response][2]){
    fieldRun.revealed=true
    state.branchDone??=[]
    if(!state.branchDone.includes(fieldRun.response))state.branchDone.push(fieldRun.response)
    save()
  }
  syncTW()
  if(matchMedia('(max-width: 800px)').matches)$('#main .feedback')?.scrollIntoView({block:'center'})
 }else if(d.nextcase){
   if(fieldRun.response===5){fieldRun.finished=true;syncTW();window.scrollTo(0,0)}
   else{advanceTraining('3/'+(fieldRun.response+1));branchSay('normal')}
 }else return false
 return true
}


const viewCases=[
 {heard:15,ask:16,goal:'「同じ」が何を指すか聞く',note:'「同じ」という判断を残します。意味や形など、比較した点は話者自身の言葉で記録します。'},
 {heard:35,ask:18,goal:'違うと感じた箇所を聞く',note:'違いがあるという返事です。語順や動詞の形を先に挙げると、その点に注意を向けてしまいます。'},
 {heard:19,ask:20,goal:'判断に必要な情報を聞く',note:'比較に必要な条件を尋ねます。話者が付け足した背景は「直前の文脈」欄に残します。'}
]
const viewCards=()=>[0,33,34,...viewCases.flatMap(c=>[c.heard,c.ask])].map(i=>investigation[i])
function viewSentence(i){
 const x=investigation[i]
 return `<div class="readout"><div class="row apart"><h2 class="trgoal">${x.ja}</h2>${starBtn(x)}</div>
 <div class="trzh" lang="zh-TW">${x.zh}</div>${wordRows(x,{compact:true})}${pronounceForm(x.zh)}${listens(x.zh)}${readTools()}</div>`
}
function viewPractice(){
 const r=fieldRun,n=r.card
 if(n<3){
  const id=r.order[n],x=investigation[id]
  return `<div class="kicker">自由描写から比較へ　${n+1} / 3</div>
   <h2>${id===0?'まず絵だけを見せる':id===33?'聞き手にも絵が見える':'話し手だけに絵が見える'}</h2>
   ${r.hide?`<p>${x.ja}</p>`:viewSentence(id)+tip(x.hint)}
   <div class="row controls"><button class="btn" data-view="hide">${r.hide?'例文を見る':'隠して言う'}</button>
   <button class="btn primary" data-view="next">${n===2?'返事を聞く練習へ':n===1?'見え方を替える':'条件を比べる'}</button></div>`
 }
 if(n===6)return `<h2>3通りの返事を練習しました</h2><p>調査票の末尾に見え方を比べる2行があります。実際の試行順も書き添えます。</p>
 <div class="row controls"><button class="btn" data-sheet="yes">調査票を保存</button><button class="btn primary" data-deck="view">9文を復習</button>
 <button class="btn" data-view="again">返事をもう一度</button></div>`
 const correct=r.queue[n-3],c=viewCases[correct],ok=r.picked===correct
 return `<div class="kicker">返事を聞いて次の一言へ　${n-2} / 3</div>
 <h2>二つの場面を比べた後、どう続けますか？</h2>
 <div class="row controls"><button class="btn primary" data-view="hear">${icon('volume-2',18)}返事を聞く</button><button class="btn" data-view="slow">${icon('turtle',18)}ゆっくり</button></div>
 ${ok||r.revealed?viewSentence(c.heard):'<button class="smalllink" data-view="show">返事を文字で確認</button>'}
 ${ok?`<div class="feedback good"><b>${c.goal}</b><p>${c.note}</p></div>
 <h2>華語で聞き返してみましょう</h2>
 ${r.answer?viewSentence(c.ask)+`<button class="btn primary" data-view="next">${n===5?'まとめへ':'次の返事へ'}</button>`:'<button class="btn primary" data-view="answer">聞き返しの例を見る</button>'}`:
 `<div class="trlabels view-options">${viewCases.map((v,i)=>`<button data-view="pick${i}" aria-pressed="${r.picked===i}">${v.goal}</button>`).join('')}</div>
 <p role="status">${r.picked>=0?'その質問は別の返事に合いそうです。もう一度聞いて、相手が実際に言ったことを手がかりにしましょう。':'実際の調査では、選択肢を読み上げずに返事を待ちます。'}</p>`}`
}
function viewPage(){
 const r=fieldRun
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="0" aria-label="絵だけを大きく表示">${picture(0)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>ついたてを一枚、頭の中で動かす</h2>
 <p>話し手はいつも同じ絵を見ています。初めて話を聞く相手を想定し、相手から絵が見えるかだけを替えます。華語で頼み、太魯閣語で自由に話してもらいます。</p>
 ${r.card<3?`<div class="trlabels">${r.order.map((id,i)=>`<button data-view="step${i}" class="${r.card===i?'selected':''}" aria-pressed="${r.card===i}">${id===0?'自由描写':id===33?'見える':'見えない'}</button>`).join('')}</div>
 <button class="smalllink" data-view="swap">比較する順番を逆にする</button>`:'<p>返事は華語での練習用作例です。太魯閣語の発話は実際に聞いた形で残します。</p>'}
 <details><summary>調査ノートの書き分け</summary><p>「返答原文」に短答や繰り返しもそのまま写します。人や物を指す語、動詞に付く形、指さしを別々に記録します。動詞の形と語順を照らし合わせ、ヴォイスの解釈は「分析仮説」へ。人や物を言わなかっただけで、項の数が変わったとは判断できません。</p>
 <p>同じ相手が一度絵を見たら、隠しても記憶は残ります。実際に伝言するなら、絵をまだ見ていない別の聞き手を用意し、相手や順序の違いも記録します。</p></details></div></aside>
 <section class="panel work traintext" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${viewPractice()}</section></div>
 <div class="row controls n-next"><button class="btn" data-go="sounds/kan">${icon('headphones',18)}見え方の返事を聞き分ける</button></div>
 <details class="panel rolecue"><summary>発音の手がかりと参考資料</summary>
 <p>看 と 到 の間だけを聞きます。この練習では 得 と 不 を軽声で短く発音します。単独の 不 は第4声です。台湾の端末音声では読み方に差があります。</p>
 <p>華語は教材用の作例です。<a href="https://tocfl.edu.tw/assets/files/epaper/epaper91.pdf#page=4" target="_blank" rel="noopener">華語文能力測驗電子報「看到」145</a>、<a href="https://yoyochinese.com/blog/learn-mandarin-chinese-grammar-useful-potential-complement-what-you-can-and-cant-do-in-chinese" target="_blank" rel="noopener">Yoyo Chinese の可能補語の発音例</a>、台湾教育部『國語辭典簡編本』${[['對方',9511],['說法',35520],['一樣',40223],['情況',25758]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}を参照。</p>
 <p>視覚的な情報共有の参考文献は <a href="https://www.sciencedirect.com/science/article/pii/S0010027721002286" target="_blank" rel="noopener">What is retained about common ground?</a>。この絵を使う手順は調査の練習用に構成しました。</p></details>`
}
function viewAction(action){
 const r=fieldRun
 if(r.scene!==4)return false
 if(action==='hear'||action==='slow'){
  const c=viewCases[r.queue[r.card-3]]
  speaker.say(investigation[c.heard].zh,$('[data-view="'+action+'"]'),action==='slow')
  return true
 }
 if(action==='hide')r.hide=!r.hide
 else if(action==='swap'){r.order=[0,r.order[2],r.order[1]];r.card=0;r.hide=false}
 else if(action==='show')r.revealed=true
 else if(action==='answer')r.answer=true
 else if(action.startsWith('pick'))r.picked=Number(action.slice(-1))
 else{
  if(action==='again'){r.queue=shuffle([0,1,2]);r.card=3}
  else r.card=action==='next'?r.card+1:Number(action.slice(-1))
  r.picked=-1;r.hide=r.answer=r.revealed=false
 }
 syncTW()
 const el=$('.view-lab .traintext')
 el.focus({preventScroll:true})
 const target=action==='answer'?el.querySelector('.readout:last-of-type'):null
 ;(target||el).scrollIntoView({block:'start'})
 return true
}


// Two independent permissions. Only assent opens the three alternative follow-ups.
const replayCases=[
 [43,45,'合意した部分を聴き、何と言ったか尋ねる','一緒に聴く許可が出ました。該当箇所だけを聴いたと想定し、何と言ったかを尋ねてください。'],
 [44,49,'再生せずに終える','「今はやめて」の合図です。再生も聞き直しもここで止めます。返事が曖昧なときも再生を保留します。'],
 [46,49,'そのままにして、お礼を言う','ここで一区切りです。聞こえなかった箇所は不明のまま。「誰」を言わなかったという証拠にはできません。'],
 [47,50,'話し直したい気持ちを受けて、順番を譲る','二度目の発話には別の行を使います。動詞の形や人物を表す語が変わっても、最初の空所に移しません。新たに録音する場合は先に許可を確認します。'],
 [48,51,'わからないままでよいと伝える','不明と記して先に進みます。この返事だけでは、その言い方が太魯閣語で可能かどうかは判断できません。']
]
function startReplay(){
 const queue=shuffle([0,1]).flatMap(i=>i===0?[0,...shuffle([2,3,4])]:[1])
 fieldRun={scene:5,card:-2,queue,picked:-1}
}
function replayCards(){return investigation.slice(42,52)}
function replaySheet(){
 const cols=['匿名ID','元録音ID','開始時刻','終了時刻','再生・確認の許可範囲','原音から聞き取れた部分','不明区間','実際の聞き返し','返事原文','再発話ID・時刻','再発話原文','動詞の形・人物や物を指す語の観察','項・ヴォイスの分析仮説','次に確かめること']
 return '\uFEFF'+cols.join('\t')+'\r\n'+Array(cols.length).fill('').join('\t')+'\r\n'
}
function replayPractice(){
 const r=fieldRun,n=r.card
 const btn=(action,label,primary=true)=>`<button class="btn${primary?' primary':''}" data-replay="${action}">${label}</button>`
 if(n<0){
  const i=n===-2?0:42
  return `<div class="kicker">${i?'再生の前に':'梨の絵から'}</div>
  <h2>${i?'聞き取れない部分があります':'絵を自由に説明してもらいましょう'}</h2>
  <p>${i?'再生する区間を示し、一緒に聞いてもよいか華語で尋ねてみましょう。':'調査と録音の許可は得ています。人や物の名前を先に言わず、華語で頼んでみましょう。'}</p>
  ${r.answer?viewSentence(i)+tip(investigation[i].hint)+btn('next',i?'許可の返事を聞き分ける':'録音を確認する前に'):btn('answer','依頼の例を見る')}`
 }
 if(n===5)return `<div class="kicker">聞き取り　5 / 5</div><h2>最後に、転写の空所をどうしますか？</h2>
 <p>二度目だけに人物を表す語が聞こえました。最初の録音にどう記すか、思い出してみてください。</p>
 ${r.answer?tip('最初は不明区間の時刻を残します。人物を表す語は二度目の発話の行へ。「最初も同じ語だったか」は分析仮説の欄に置きます。')+'<button class="btn primary" data-deck="replay">華語10文を復習</button>':btn('answer','記録例を見る')}
 <div class="row controls">${btn('sheet','確認用の空票を保存（TSV）',false)}${btn('again','もう一度練習',false)}</div>`
 const k=r.queue[n],consent=k<2,[heard,reply,goal,note]=replayCases[k],ok=r.picked===k
 const choices=consent?[0,1]:[2,3,4]
 const next=r.queue[n+1]
 return `<div class="kicker">聞き取り　${n+1} / 5　${consent?'再生の許可':'聞き返した後'}</div>
 <h2>${consent?'一緒に聞いてもよいか尋ねました':'何と言ったか尋ねました'}</h2>
 <p>${consent?'録音を流す前に、返事を確かめましょう。':'許可を得て一緒に聞いた場面です。同じ問いに対する別々の返事を練習します。'}</p>
 <div class="row controls">${btn('hear',icon('volume-2',18)+'返事を聞く')}${btn('slow',icon('turtle',18)+'ゆっくり',false)}</div>
 ${ok||r.revealed?viewSentence(heard):'<button class="smalllink" data-replay="show">返事を文字で確認</button>'}
 ${ok?`<div class="feedback good"><b>${goal}</b><p>${note}</p></div>
 <div class="replay-reply">${r.answer?viewSentence(reply)+btn('next',next==null?'最後の一問へ':next<2?'別の場面で許可を尋ねる':consent?'聞き返した後の返事へ':'別の返事を聞く'):`<h2>次の一言を華語でどうぞ</h2>${btn('answer','応じ方の例を見る')}`}</div>`:
 `<div class="trlabels view-options">${choices.map(j=>`<button data-replay="pick${j}" aria-pressed="${r.picked===j}">${replayCases[j][2]}</button>`).join('')}</div>
 <p role="status">${r.picked<0?'選択肢は自分用です。話者には読み上げません。':consent?'許可がはっきりするまで再生は保留です。もう一度聞いてみましょう。':'相手は話し続けたいでしょうか。文字でも確かめてみましょう。'}</p>`}`
}
function replayPage(){
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="0" aria-label="絵だけを大きく表示">${picture(0)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>録音の確認</h2><p>写本を校合するように、最初の読みと後の読みを並べます。聞こえない箇所を後の発話で埋めずに残せますか？</p>
 <details><summary>調査ノートの三つの欄</summary><p><b>原音</b>　時刻と確実に聞こえた音。不明区間には開始と終了を記します。</p>
 <p><b>再発話</b>　話し直してくれたら、元の区間と対応づけて別に転写します。</p>
 <p><b>分析仮説</b>　誰が何をしたと解釈したか。動詞の形と、人物や物を指す語の有無を再確認します。</p>
 <button class="btn" data-replay="sheet">確認用の空票を保存（TSV）</button></details>
 <p>音声は練習用の華語です。実際の調査録音は使いません。</p></div></aside>
 <section class="panel work traintext replay-work" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${replayPractice()}</section></div>
 <div class="row controls n-next"><button class="btn" data-go="sounds/bu">断りと判断保留を聞き分ける</button><button class="btn" data-go="grammar/zai">「もう一度」の語順を練習</button><button class="btn" data-go="training/6">使う場面を尋ねる</button></div>
 <details class="panel rolecue"><summary>発音の手がかりと参考資料</summary>
 <p>第4声の前で上がる音に注目。不要 は bú yào、一下 は yí xià、一次 は yí cì。知らないという返事の 不知道 は、知 が第1声なので bù のままです。</p>
 <p>華語の会話は教材用の作例です。台湾教育部『國語辭典簡編本』${[['錄音',15327],['再',37053],['這樣',29553],['沒關係',3856]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}と<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=51" target="_blank" rel="noopener">凡例「字音」</a>を参照。調査参加への同意については <a href="https://oralhistory.org/oha-statement-on-ethics/" target="_blank" rel="noopener">Oral History Association の倫理声明</a>を参照。再生前の確認と三欄の記録法はこの練習のための手順です。</p></details>`
}
function replayAction(action){
 const r=fieldRun
 if(r.scene!==5)return false
 if(action==='sheet'){downloadFieldSheet(replaySheet(),'Truku-replay.tsv');return true}
 if(action==='hear'||action==='slow'){
  speaker.say(investigation[replayCases[r.queue[r.card]][0]].zh,$('[data-replay="'+action+'"]'),action==='slow')
  return true
 }
 if(action==='again')startReplay()
 else if(action==='next'){r.card++;r.picked=-1;r.revealed=r.answer=false}
 else if(action==='show')r.revealed=true
 else if(action==='answer')r.answer=true
 else if(action.startsWith('pick'))r.picked=Number(action.slice(-1))
 syncTW()
 const el=$('.replay-work')
 el.focus({preventScroll:true})
 const anchor=action==='answer'?$('.replay-reply'):action.startsWith('pick')?$('.replay-work .feedback')||$('.replay-work .view-options'):null
 ;(anchor||el).scrollIntoView({block:'start'})
 return true
}

// 使う場面を、二つの発話それぞれについて尋ねる
const usageCases=[
 [57,58,'話す相手によるので、例をお願いする','跟誰 の 誰 は話しかける相手。家族や友人などの候補は出さず、話者が思い浮かべた場面を待ちます。'],
 [59,16,'「同じ」が何を指すか尋ねる','同じだという判断をそのまま受け止めます。説明を続けてもよければ、一樣 が何を指すのかだけを確かめます。'],
 [60,49,'判断を保留し、お礼を言って終える','まだわからないという返事をそのまま残します。質問を言い換えて判断を迫るのはここでやめます。']
]
function usageCards(){return [55,56,...usageCases.flatMap(c=>c.slice(0,2))].map(i=>investigation[i])}
function startUsage(){
 fieldRun={scene:6,card:-2,queue:shuffle([0,1,2]),picked:-1}
}
function usageSheet(){
 const cols=['匿名ID','確認の許可範囲',...['原音','再発話'].flatMap(k=>['録音ID・時刻','転写','聞き取れない区間','動詞の形','人物・物への言及','語順','場面についての回答原文'].map(c=>k+'・'+c)),'実際の問いと順序','追問への返答原文・保留','項・ヴォイスの分析仮説','次回の確認点']
 return '\uFEFF'+cols.join('\t')+'\r\n'+Array(cols.length).fill('').join('\t')+'\r\n'
}
function usagePractice(){
 const r=fieldRun,n=r.card
 const btn=(k,label,primary=true)=>`<button class="btn${primary?' primary':''}" data-usage="${k}">${label}</button>`
 if(n<0){
  const first=n===-2,i=first?55:56
  const pair=first?'':'<div class="row controls zai-sound"><span>一句　yí jù</span>'+voiceBtn('一句','btn','続けて聞く')+voiceBtn('一句','btn','低速',true)+'</div>'
  return `<div class="kicker">華語で尋ねる　${n+3} / 2</div>
  <h2>${first?'どんなときにこう言いますか？':'では、こちらの文は？'}</h2>
  <p>${first?'許可を得て、二人で元の録音を聞きました。話者がどの発話かわかったら、その言い方を使う場面を尋ねましょう。':'答えを待ってから、今度は言い直した方を示します。違いがあると決めず、短く同じ問いを続けましょう。'}</p>
  ${r.answer?viewSentence(i)+pair+tip(investigation[i].hint)+btn('next',first?'もう一方を示す':'返事を聞き分ける'):btn('answer','声に出してから例を見る')}`
 }
 if(n===3)return `<div class="kicker">調査ノート　最後の一問</div>
 <h2>「最初の文では人物を省いた」と書けますか？</h2>
 <p>原音には聞き取れない区間があります。再発話では人物を指す語が聞こえました。観察と仮説を分けて言ってみましょう。</p>
 ${r.answer?tip('原音には不明区間の時刻を、再発話には聞こえた語を記します。省略の有無は未確定です。動詞の形や語順も各行で確かめ、ヴォイスとの関係は分析仮説の欄へ。')+'<button class="btn primary" data-deck="usage">華語8文を復習</button><div class="row controls"><button class="btn" data-go="sounds/yi">一句 と 一樣 の変調を練習</button><button class="btn" data-go="training/7">語りの前後を尋ねる</button></div>':btn('answer','記録の仕方を確認')}
 <div class="row controls">${btn('sheet','比較用の空票を保存（TSV）',false)}${btn('again','もう一度練習',false)}</div>`
 const k=r.queue[n],[heard,reply,goal,note]=usageCases[k],ok=r.picked===k
 return `<div class="kicker">返事を聞く　${n+1} / 3</div><h2>次の一言はどうしますか？</h2>
 <p>同じ質問に対する、別々の返事です。選択肢は自分だけで読みましょう。</p>
 <div class="row controls">${btn('hear',icon('volume-2',18)+'返事を聞く')}${btn('slow',icon('turtle',18)+'ゆっくり',false)}</div>
 ${ok||r.revealed?viewSentence(heard):'<button class="smalllink" data-usage="show">返事を文字で確認</button>'}
 ${ok?`<div class="feedback" role="status"><b>${goal}</b><p>${note}</p></div>
 <div class="replay-reply">${r.answer?viewSentence(reply)+tip(investigation[reply].hint)+btn('next',n===2?'最後の一問へ':'別の返事を聞く'):'<p>次の一言を華語で言ってみましょう。</p>'+btn('answer','応答の例を見る')}</div>`:
 `<div class="trlabels view-options">${usageCases.map((c,j)=>`<button data-usage="pick${j}" aria-pressed="${r.picked===j}">${c[2]}</button>`).join('')}</div>
 <p role="status">${r.picked<0?'聞き取った内容に合う対応を選びます。':['「誰に」に当たる語をもう一度聞いてみましょう。','二つの文をまとめてどう言いましたか？','今の時点で判断できると言っていますか？'][k]}</p>`}`
}
function usagePage(){
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="0" aria-label="絵だけを大きく表示">${picture(0)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>使う場面</h2><p>梨の絵を説明してもらうと、言い直したときだけ人物を指す語が聞き取れました。最初の録音は一部不明瞭です。</p>
 <details><summary>写本の校合を思い出す</summary><p>写本Aの欠損と写本Bの読みを別々に記すように、原音と再発話を二段に。人物への言及、動詞の形、語順をそれぞれ記し、話者の説明と自分の仮説も分けます。</p>
 <p>元の発話が何を指すか話者にもわからなければ、比較は見送ります。</p>
 <button class="btn" data-usage="sheet">比較用の空票を保存（TSV）</button></details></div></aside>
 <section class="panel work traintext replay-work" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${usagePractice()}</section></div>
 <details class="panel rolecue"><summary>発音の手がかりと参考資料</summary>
 <p>一句 と 一樣 の 一 は、後ろが第4声なので yí と上がります。那這一句呢？ の 呢 は短く。跟誰說 の 誰 は shéi と読みます。</p>
 <p>台湾教育部『國語辭典簡編本』${[['情況',25758],['誰',34016],['例子',14225],['一樣',40223]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}、<a href="https://dict.concised.moe.edu.tw/page.jsp?ID=55" target="_blank" rel="noopener">一の変調</a>。場面と意味の判断を考えるための参考文献は <a href="https://doi.org/10.1086/429207" target="_blank" rel="noopener">Matthewson（2004）</a>。華語の会話と調査場面は練習用の作例です。太魯閣語の実例や調査録音は使用していません。</p></details>`
}
function usageAction(action){
 const r=fieldRun
 if(r.scene!==6)return false
 if(action==='sheet'){downloadFieldSheet(usageSheet(),'Truku-context.tsv');return true}
 if(action==='hear'||action==='slow'){
  speaker.say(investigation[usageCases[r.queue[r.card]][0]].zh,$('[data-usage="'+action+'"]'),action==='slow')
  return true
 }
 if(action==='again')startUsage()
 else if(action==='next'){r.card++;r.picked=-1;r.revealed=r.answer=false}
 else if(action==='show')r.revealed=true
 else if(action==='answer')r.answer=true
 else if(action.startsWith('pick'))r.picked=Number(action.slice(-1))
 syncTW()
 const el=$('.replay-work')
 el.focus({preventScroll:true})
 const anchor=action==='answer'?$('.replay-reply'):action.startsWith('pick')?$('.replay-work .feedback')||$('.replay-work .view-options'):null
 ;(anchor||el).scrollIntoView({block:'start'})
 return true
}

// 先に語られた出来事と、先に起きた出来事を区別する。
const storyCases=[
 [66,50,'話を続けてもらう','まだ話したいという申し出です。話し始めていたら黙って聞きます。こちらの返事を待っているときだけ、短くどうぞと伝えます。','「もう少し」の部分に耳を澄ませましょう。'],
 [67,68,'誰のことかだけを尋ねる','二人が登場し、指さしもなく、どちらのことか特定できません。語りが一区切りついてから、名前や動作の候補を挙げずに聞きます。','二人のうち、誰のことか音だけで決まるでしょうか。'],
 [69,49,'お礼を言って終える','今日はここまでという希望です。追加の一問を控え、録音中なら止めます。未確認の点は未確認のまま残します。','「今日」と「ここまで」に当たる音を探しましょう。']
]
function storyCards(){return [64,65,...storyCases.flatMap(c=>c.slice(0,2))].map(i=>investigation[i])}
function storySheet(){
 const fields=['匿名ID','録音ID・時刻','発話順','原発話の転写','調査者の問い','人物を指す表現（言及順）','指さし・視線','動詞の形','話者が述べた出来事の前後','話者による指示対象の説明','研究者の解釈（項・ヴォイスの仮説）','未確認点']
 return '\uFEFF'+fields.join('\t')+'\r\n'+Array(fields.length).fill('').join('\t')+'\r\n'
}
function startStory(retry){
 const queue=retry?shuffle(retry):[...shuffle([0,1]),...shuffle([2,3,4]),5]
 fieldRun={scene:7,queue,card:0,retry:!!retry,missed:[],picked:-1}
}
function storyPractice(){
 const r=fieldRun,n=r.queue.length,i=r.queue[r.card]
 const btn=(k,label,main=true,off=false)=>`<button class="btn${main?' primary':''}" data-story="${k}" ${off?'disabled':''}>${label}</button>`
 if(i==null)return `<h2>${r.retry?'再練習':'語りの前後'}　${n-r.missed.length} / ${n} 問</h2>
 <p>自分で言えた問題と、ヒントを開かずに一度で選べた問題の合計です。</p>
 <p>録音に現れた順番で転写し、物語の中で起きた順番を別の欄に記します。</p>
 <div class="row controls">${r.missed.length?btn('retry','迷った'+r.missed.length+'問を再練習'):''}
 <button class="btn" data-deck="story">華語8文を復習</button><button class="btn" data-go="training/8">指さしと場所へ</button><button class="btn" data-go="sounds/zhi">之・機・今を聞き分ける</button>${btn('again','最初から',false)}${btn('sheet','語りの記録票（TSV）',false)}</div>`
 const head=`<div class="kicker">${r.retry?'再練習':i<2?'華語で尋ねる':i===5?'記録の確認':'返事を聞く'}　${r.card+1} / ${n}</div>`
 const next=btn('next',r.card+1===n?'結果を見る':'次の問題へ')
 if(i<2){
  const id=64+i
  return head+`<h2>${i?'今の場面より前に戻る':'今の場面から先へ進む'}</h2>
  <p>話者が自分から絵の人物に触れ、話が一段落しました。${i?'今の出来事より前のことを':'その後のことを'}、誰が何をしたかをこちらで決めずに尋ねましょう。</p>
  ${!r.answer?btn('answer','声に出してから例を見る'):viewSentence(id)+tip(investigation[id].hint)+`<div class="row controls">${btn('next','自分で言えた') }${btn('miss','再練習に回す',false)}</div>`}`
 }
 if(i===5)return head+`<h2>どちらが先に起きた？</h2>
 <p>録音では、まず出来事Aが語られました。その後「それより前」と話者が明示して、出来事Bを語りました。記録をどう残しますか。</p>
 ${r.picked===1?`<div class="feedback" role="status"><b>転写は A → B、出来事は B → A。</b><p>写本の行順を保ったまま年表を別に作る要領です。時間関係を示す表現も転写します。誰が何をしたかは、言及順だけでは決まりません。</p></div>${next}`:`<div class="row controls">${btn('pick0','転写も出来事も A → B',false)}${btn('pick1','転写は A → B、出来事は B → A',false)}</div><p role="status">${r.picked===0?'「それより前」は、録音の時刻と物語の時間のどちらを指しますか。':''}</p>`}`
 const k=i-2,[heard,reply,goal,why,hint]=storyCases[k],ok=r.picked===k
 return head+`<h2>次にどう応じますか？</h2>
 <p>話者は絵の二人に触れました。指さしはありません。続きを尋ねた後の返事を聞きましょう。各問は別の場面です。</p>
 <div class="row controls">${btn('hear',icon('volume-2',18)+'返事を聞く') }${btn('slow',icon('turtle',18)+'ゆっくり',false)}</div>
 ${ok||r.revealed?viewSentence(heard):'<button class="smalllink" data-story="show">文字で確認して再練習に回す</button>'}
 ${ok?`<div class="feedback" role="status"><b>${goal}</b><p>${why}</p></div>
 <div class="replay-reply">${r.answer?viewSentence(reply)+tip(investigation[reply].hint)+next:btn('answer','華語で応じてから例を見る')}</div>`:
 `<div class="trlabels view-options">${storyCases.map((c,j)=>`<button data-story="pick${j}" aria-pressed="${r.picked===j}" ${r.heard?'':'disabled'}>${c[2]}</button>`).join('')}</div>
 <p class="story-status" role="status">${r.picked>=0?hint:r.heard?'自分の対応を選びます。':'返事を聞くか、文字を開いてください。'}</p>`}`
}
function storyPage(){
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="2" aria-label="絵だけを大きく表示">${picture(2)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>語りの前後</h2><p>まず自由に話してもらいましょう。話者が取り上げた人物を手がかりに、出来事の前後をたどります。</p>${state.storyStats?`<p class="fine">前回 ${state.storyStats.first} / 6 問　練習 ${state.storyStats.count} 回</p>`:''}
 <details><summary>人物の追い方と記録票</summary><p>同じ人に見えても、人物を指す表現、指さし、動詞の形は発話ごとに記します。話者が述べたことと、研究者が推定した役割を分けましょう。</p>
 <p>あとで動詞の形を比較するときには、どの人物が直前に話題になったか、どんな問いを挟んだかも見返せます。</p>
 <button class="btn" data-story="sheet">語りの記録票（TSV）</button></details></div></aside>
 <section class="panel work traintext replay-work story-work" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${storyPractice()}</section></div>
 <details class="panel rolecue"><summary>「前」の基準と参考資料</summary>
 <p>この練習での 之前 は物語の中で基準にした時点より前。剛才 は今のやり取りの少し前です。後來 と 之前 の後の 呢 は短く添えます。華語の会話は教材用の作例です。太魯閣語の実例や調査音声は使っていません。</p>
 <p>台湾教育部『重編國語辭典修訂本』<a href="https://dict.revised.moe.edu.tw/dictView.jsp?ID=113003" target="_blank" rel="noopener">之前</a>、『國語辭典簡編本』${[['之',28881],['後來',19569],['剛才',16515],['他',9908],['走',37206]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}。聞き取り時間への配慮は <a href="https://oralhistory.org/wp-content/uploads/2025/12/2025-OHA-PrinciplesBP_Best-Practices.pdf#page=5" target="_blank" rel="noopener">Oral History Association の指針</a>を参照。</p></details>`
}
function storyAction(act){
 const r=fieldRun
 if(r.scene!==7)return false
 const i=r.queue[r.card],branch=i>=2&&i<5
 const miss=()=>{if(!r.missed.includes(i))r.missed.push(i)}
 if(act==='sheet'){downloadFieldSheet(storySheet(),'Truku-story.tsv');return true}
 if(act==='hear'||act==='slow'){
  if(!branch)return true
  speaker.say(investigation[storyCases[i-2][0]].zh,$('[data-story="'+act+'"]'),act==='slow')
  r.heard=true
  $$('.story-work .view-options button').forEach(b=>b.disabled=false)
  const status=$('.story-status')
  if(status&&r.picked<0)status.textContent='自分の対応を選びます。'
  return true
 }
 if(act==='again')startStory()
 else if(act==='retry'&&r.missed.length)startStory(r.missed)
 else if(act==='answer')r.answer=true
 else if(act==='show'){r.revealed=r.heard=true;miss()}
 else if(act.startsWith('pick')){
  if(branch&&!r.heard)return true
  r.picked=Number(act.slice(-1))
  if(r.picked!==(branch?i-2:1))miss()
 }else if(act==='next'||act==='miss'){
  if(act==='miss')miss()
  r.card++;r.picked=-1;r.answer=r.revealed=r.heard=false
  if(!r.retry&&r.card===r.queue.length){
   state.storyStats={first:r.queue.length-r.missed.length,count:(state.storyStats?.count||0)+1}
   save()
  }
 }
 syncTW()
 const panel=$('.story-work')
 panel.focus({preventScroll:true})
 const anchor=act==='answer'?$('.story-work .replay-reply'):act.startsWith('pick')?$('.story-work .feedback')||$('.story-work .view-options'):null
 ;(anchor||panel).scrollIntoView({block:'start'})
 return true
}

// A gesture has its own interval. Silence is not a Mandarin utterance.
const pointCases=[
 {title:'まだ場所に触れていない',cue:'絵を見た話者が、太魯閣語で人物について話している途中です。ここでどうしますか。',
  options:['自由な説明をそのまま聞く','物をどこに置いたか尋ねる','作業した場所を指してもらう'],
  hint:'話者はまだ説明の途中です。',why:'話者の話題を追います。場所が出てこなければ、今回の自由描写はそのまま残します。'},
 {title:'場所の話が出たら',cue:'話者が自分から場所に触れ、そこで話が一区切りつきました。今の話をもう少し聞くには、華語で何と言いますか。',reply:73,
  why:'「どこで」「どこへ」の区別は保留します。今の話題をそのまま受けてください。'},
 {title:'指さしだけの返事',cue:'話者はひと言も発さずに絵を指しました。メモを取っていて指先を見逃しました。',
  options:['もう一度指してもらう','かごのことか確かめる','最初に見えた物を答えとして書く'],reply:74,
  hint:'最初に指した先は確認できていません。',why:'指さしの再現を一度だけお願いします。最初の指示先は未確認のままです。見えていた場合は繰り返しを求める必要はありません。'},
 {heard:66,reply:50,why:'「もう少し話したい」と言って、こちらの返事を待っています。話し始めていればそのまま聞きます。',hint:'想 と、続けてしたい動作を聞き取りましょう。'},
 {heard:75,reply:76,correct:1,why:'この点はよく分からないという返事です。候補を挙げずにお礼を伝え、指示先や動詞との関係は未確認にします。',hint:'不太 のあとに来る語に耳を澄ませましょう。'},
 {title:'発話と指さしを別々に記録',cue:'練習用の映像メモです。発話の少し前から指が動き、発話の途中で指さしが終わりました。場所の役割について説明はありません。',
  options:['発話と指さしの区間を別にし、役割は保留','指さしを発話の始めと終わりにそろえる','指した先を物の移動先と確定する'],
  hint:'指さしの始まりは、音声の始まりと一致しますか。',why:'ELAN で二つの独立した注釈層を作る要領です。指さしが先に始まったことを残し、動詞の形と場所表現をあとで照合します。時間の重なりだけで場所の役割やヴォイスは確定できません。'}
]
const pointCards=()=>pointCases.flatMap(q=>[q.heard,q.reply].filter(Boolean).map(i=>investigation[i]))
function pointSheet(){
 const cols=['匿名ID','資料ID','絵ID','発話開始（秒）','発話終了（秒）','原発話','調査者の問い','指さし開始（秒）','指さし終了（秒）','指先の位置・動き','自発／再依頼','話者自身の説明','動詞の形','場所を表す語句','研究者の解釈（場所の役割・ヴォイス）','未確認点']
 return '\uFEFF'+cols.join('\t')+'\r\n'+'\t'.repeat(cols.length-1)+'\r\n'
}
function startPoint(retry){
 const queue=retry?shuffle(retry):[0,1,...shuffle([2,3,4]),5]
 fieldRun={scene:8,queue,card:0,retry:!!retry,missed:[],order:queue.map(()=>shuffle([0,1,2])),picked:-1}
}
function pointTimeline(){
 return `<figure class="point-time"><figcaption>映像の 12.0 秒から 15.0 秒まで</figcaption>
 <div>発話　12.8〜15.0 秒</div><div class="point-track"><span></span></div>
 <div>指さし　12.0〜13.6 秒</div><div class="point-track gesture"><span></span></div></figure>`
}
function pointDrill(){
 const r=fieldRun,take=r.scene===11,motion=r.scene===10,ref=r.scene===9,i=r.queue[r.card],q=(take?takeCases:motion?motionCases:ref?referCases:pointCases)[i],n=r.queue.length
 const title=take?'再生のあと':motion?'何をしている？':ref?'誰のこと？':'指さしと場所'
 const btn=(act,label,main=false)=>`<button class="btn${main?' primary':''}" data-point="${act}">${label}</button>`
 if(take&&!q)return takeResult(r,btn)
 if(take&&r.choose)return takeMenu(r,btn)
 if(!q)return `<h2>${r.retry?'再練習':title}　${n-r.missed.length} / ${n} 問</h2>
 <p>最初の選択と、例を見る前に自分で言えたかを合わせた結果です。${motion?'耳で聞いた語、目で追った指先、役割の解釈を別々に残しましょう。':ref?'初回と聞き直しを別の行に記録しましょう。':'指さしだけの区間は発話欄を空けて記録できます。'}</p>
 <div class="row controls">${r.missed.length?btn('retry','迷った'+r.missed.length+'問を再練習',true):''}${motion?'<button class="btn" data-deck="motion">華語7文を復習</button><button class="btn primary" data-go="training/11">再生のあとへ</button><button class="btn primary" data-go="sounds/zai">在と再を聞く</button><button class="btn" data-go="grammar/refer">語順を確認</button>':ref?'<button class="btn primary" data-go="training/10">何をしている？へ</button><button class="btn" data-deck="refer">華語8文を復習</button><button class="btn" data-go="sounds/na">哪と那を聞き分ける</button><button class="btn" data-go="grammar/ting">聞き取りと理解へ</button>':'<button class="btn" data-deck="point">華語6文を復習</button><button class="btn" data-go="sounds/qing">清と請を聞き分ける</button><button class="btn" data-go="training/9">誰のこと？へ</button>'}${btn('sheet','記録票を保存（TSV）')}${btn('again','最初から')}</div>`
 if(motion&&r.choose)return `<h2>同じ問いに、どんな反応があった？</h2><p>「その人は何をしていますか」と尋ねたところから毎回始めます。次に練習する場面を選んでください。</p><div class="trlabels view-options">${r.queue.slice(r.card,-1).map(j=>btn('case'+j,r.labels[j])).join('')}</div>`
 const head=`<div class="n-kicker">${r.retry?'再練習':title}　${r.card+1} / ${n}</div><h2>${q.title||'返事を聞いてどう応じる？'}</h2>
 <p>${q.cue||(ref?'一人の人物について「先ほどおっしゃったのは、どなたのことですか」と尋ねました。相手の返事を聞きましょう。':'話者が場所に触れたあと、続きを促しました。返事はここで一度途切れています。')}</p>${!take&&!motion&&!ref&&i===5?pointTimeline():''}`
 const recall=!take&&!motion&&i===1,ok=r.picked===(q.correct||0)||recall
 const next=r.card+1===n?'結果を見る':take&&!r.retry&&[0,3,4,5].includes(i)&&r.card<5?'別の返事を聞く':'次の問題へ'
 const audio=q.heard?`<div class="row controls">${btn('hear',icon('volume-2',17)+'返事を聞く',true)}${btn('slow','ゆっくり')}</div>
 ${ok||r.revealed?viewSentence(q.heard):'<button class="smalllink" data-point="show">文字を見て再練習に回す</button>'}`:''
 if(!ok){
  const opts=q.options||['続きを話してもらう','お礼を伝え、この質問を終える','こちらから場所の候補を挙げる']
  return head+audio+`<div class="trlabels view-options">${r.order[r.card].map(j=>`<button data-point="pick${j}" aria-pressed="${r.picked===j}" ${q.heard&&!r.heard?'disabled':''}>${opts[j]}</button>`).join('')}</div>
  <p class="point-status" role="status">${r.picked>=0?q.hint:q.heard&&!r.heard?'音声か文字で返事を確認してください。':''}</p>`
 }
 const reason=`<div class="feedback" role="status">${q.why}</div>`
 if(q.reply==null)return head+reason+btn('next',next,true)
 return head+audio+(recall&&!r.answer?'':reason)+`<div class="replay-reply">${r.answer?viewSentence(q.reply)+tip(investigation[q.reply].hint)+
 `<div class="row controls">${btn('next','言えた・'+next,true)}${btn('miss','再練習に回す')}</div>`:btn('answer','声に出してから例を見る',true)}</div>`
}
function pointPage(){
 const m=state.pointStats
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="1" aria-label="絵だけを大きく表示">${picture(1)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>指さしと場所</h2><p>まずは絵の自由描写から。三つの返事はそれぞれ別の場面です。</p>
 ${m?`<p class="fine">前回 ${m.first} / 6 問　練習 ${m.count} 回</p>`:''}
 <details><summary>調査用の記録票</summary><p>発話と指さしの時刻を別々に記入します。音声のみで時刻が特定できないときは、現場メモと不明点を残します。指し直しは別の行に記録してください。</p>
 <button class="btn" data-point="sheet">記録票を保存（TSV）</button></details></div></aside>
 <section class="panel work traintext replay-work story-work point-work" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${pointDrill()}</section></div>
 <details class="panel rolecue"><summary>音の覚え方と参考資料</summary>
 <p>量を少し増やす 一點 は yì diǎn、回数を数える 一次 は yí cì。どちらも 一 の次の音に注目します。不太 は bú tài。語ごとの表は本調です。</p>
 <p>台湾教育部『國語辭典簡編本』${[['指',29158],['清楚',25643],['一點',40027]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}、
 <a href="https://irlib.ntunhs.edu.tw/retrieve/22042/112NTCN0713008-001.pdf#page=32" target="_blank" rel="noopener">台湾でのインタビュー用例</a>、
 <a href="https://www.mpi.nl/tools/elan/docs/manual/Sec_Tier.html" target="_blank" rel="noopener">ELAN の注釈層</a>。華語のやり取りと時刻は練習用です。太魯閣語の発話や調査記録は含みません。</p></details>`
}
function pointAction(act){
 const r=fieldRun
 const take=r.scene===11,motion=r.scene===10,ref=r.scene===9
 if(!take&&!motion&&!ref&&r.scene!==8)return false
 const start=take?startTake:motion?startMotion:ref?startRefer:startPoint,stats=take?'takeStats':motion?'motionStats':ref?'referStats':'pointStats'
 const i=r.queue[r.card],q=(take?takeCases:motion?motionCases:ref?referCases:pointCases)[i]
 const miss=()=>{if(!r.missed.includes(i))r.missed.push(i)}
 if(act==='sheet'){if(take)downloadFieldSheet(takeSheet(),'Truku-takes.tsv');else if(motion)downloadFieldSheet(motionSheet(),'Truku-action.tsv');else if(ref)downloadFieldSheet(referSheet(),'Truku-reference.tsv');else downloadFieldSheet(pointSheet(),'Truku-pointing.tsv');return true}
 if(act==='again')start()
 else if(take&&r.choose){
  if(!chooseTake(r,act))return true
 }else if(motion&&r.choose){
  const j=r.queue.indexOf(+act.at(-1),r.card)
  if(!/^case[1-4]$/.test(act)||j<0)return true
  const chosen=r.queue.splice(j,1)[0]
  r.queue.splice(r.card,0,chosen)
  r.choose=false
 }else if(!q){
  if(act==='retry'&&r.missed.length)start(r.missed)
  else return true
 }else if(q.heard&&(act==='hear'||act==='slow')){
  speaker.say(investigation[q.heard].zh,$('[data-point="'+act+'"]'),act==='slow',take)
  r.heard=true
  $$('.point-work .view-options button').forEach(b=>b.disabled=false)
  const status=$('.point-status')
  if(status&&r.picked<0)status.textContent='次の対応を選んでください。'
  return true
 }else if(act==='show'&&q.heard){r.heard=r.revealed=true;miss()}
 else if(/^pick[0-2]$/.test(act)){
  if(q.heard&&!r.heard)return true
  r.picked=+act.at(-1)
  if(r.picked!==(q.correct||0))miss()
 }else if(act==='answer')r.answer=true
 else if(act==='next'||act==='miss'){
  if(act==='miss')miss()
  r.card++;r.picked=-1;r.answer=r.heard=r.revealed=false
  if(motion&&!r.retry&&r.card<5)r.choose=true
  if(take&&!r.retry&&[0,3,4,5].includes(i)&&r.card<6)r.choose=true
  if(!r.retry&&r.card===r.queue.length){
   state[stats]={first:r.queue.length-r.missed.length,count:(state[stats]?.count||0)+1}
   save()
  }
 }else return true
 syncTW()
 const panel=$('.point-work')
 panel.focus({preventScroll:true})
 const anchor=act==='answer'?$('.point-work .replay-reply'):act.startsWith('pick')?$('.point-work .feedback')||$('.point-work .view-options'):null
 ;(anchor||panel).scrollIntoView({block:'start'})
 return true
}

// Keep the free description distinct from every follow-up.
const referOptions=['同じ質問をもう一度言う','同じ人について短く言い換える','お礼を言って、ここで区切る']
const referCases=[
 {title:'絵を初めて見せる',cue:'太魯閣語で自由に話してもらいます。どの人にも指を向けず、どう始めますか。',reply:0,
 options:['絵全体を示し、自由に話してもらう','受け取る人について先に尋ねる','渡す人の説明から始めてもらう'],
 hint:'最初の発話で何を取り上げるかは、話者に任せます。',why:'最初の説明は独立した資料です。調査者が人や動作を指定する前に、どの人物がどんな形で現れたかを残します。'},
 {title:'こちらが聞き逃した',cue:'話し終わる直前、車の音で発話の一部が聞こえませんでした。人について話していたかも分かりません。もう一度お願いするには？',reply:53,
 why:'まず同じ発話をもう一度お願いします。内容が違って聞こえても、初回の聞き取れない部分を二回目の語で埋めません。'},
 {title:'誰のことか確かめる',cue:'話者が自分から絵の中の一人に言及しました。発話は聞き取れましたが、どの人かは不明です。話が一区切りつきました。',reply:68,
 options:['誰のことかを尋ねる','梨を渡した人のことか尋ねる','どちらか一人を指して反応を待つ'],
 hint:'自分の指先も候補を示します。',why:'話者が一人の人について話していたことだけを手がかりにします。人物への言及がなければ、この問いは飛ばします。'},
 {heard:77,reply:68,options:referOptions,correct:0,hint:'聽 の直後が 清楚 か 懂 かに注目します。',why:'質問がはっきり聞き取れなかったとのこと。雑音が収まってから、先ほどの「どなたのことですか」を同じ言葉で伝えます。'},
 {heard:79,reply:81,options:referOptions,correct:1,hint:'意味が分からなかったときの結果を表す一文字を聞きます。',why:'問いの意味が伝わりませんでした。一人のことを話していた場面なので、人物の役割を付け加えず「どの方」と短く尋ね直せます。'},
 {heard:75,reply:76,options:referOptions,correct:2,hint:'今回は 聽 が聞こえますか。',why:'「よく分からない」という返事です。理由を決めつけず、どの人かは未確認のままにします。'},
 {title:'言い直したときだけ人を表す語があった',cue:'別の記録です。最初の発話では人を表す独立した語を確認できず、聞き返した後で初めてその語が聞こえました。どう記録しますか。',
 options:['発話を二つに分け、語が聞こえた方だけに転写','最初の発話にも同じ語を補って転写','初回はその人が関わっていないと判断'],
 hint:'訳に補いたい情報と、実際に聞いた形を区別します。',why:'動詞の形と人を表す語を発話ごとに照合します。独立した語が聞こえなくても、その人が出来事に関わらないとは限りません。ヴォイスの分析は別欄に残します。'}
]
const referCards=()=>[...new Set(referCases.flatMap(q=>[q.heard,q.reply]).filter(Number.isInteger))].map(i=>investigation[i])
function referSheet(){
 const cols=['匿名ID','資料ID','絵ID','場面ID','発話ID','元の発話ID','自由描写／再発話／説明','開始（秒）','終了（秒）','直前の問い（原文）','発話の転写','聞き取れない区間','動詞の形','人を表す語・形式','指さしの位置と時刻','話者自身の説明','研究者の解釈（指示対象）','役割・ヴォイスの仮説','未確認点']
 return '\uFEFF'+cols.join('\t')+'\r\n'+'\t'.repeat(cols.length-1)+'\r\n'
}
function startRefer(retry){
 const queue=retry?shuffle(retry):[0,1,2,...shuffle([3,4,5]),6]
 fieldRun={scene:9,queue,card:0,retry:!!retry,missed:[],order:queue.map(()=>shuffle([0,1,2])),picked:-1}
}
function referPage(){
 const m=state.referStats
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="2" aria-label="絵だけを大きく表示">${picture(2)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>誰のこと？</h2><p>梨の手渡しを自由に語ってもらい、返事に応じて聞き返します。聞き取りの3問は同じ質問から分かれる別々の場面です。</p>
 ${m?`<p class="fine">前回 ${m.first} / 7 問　練習 ${m.count} 回</p>`:''}
 <details><summary>記録のコツと調査票</summary><p>ELAN の注釈を思い浮かべ、初回と聞き直しに別々の時間区間と発話IDを付けます。聞き直しの行に元の発話IDを入れ、転写・話者の説明・自分の解釈を分けましょう。</p>
 <button class="btn" data-point="sheet">記録票を保存（TSV）</button></details></div></aside>
 <section class="panel work traintext replay-work story-work point-work" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${pointDrill()}</section></div>
 <details class="panel rolecue"><summary>誰と哪一位の使い方・参考資料</summary>
 <p>誰 は「誰」、哪一位 は「どの方」。人を丁寧に数える 位 の前で 一 は上がり、続けると nǎ yí wèi。語ごとの表では 一 の本調 yī を示します。絵の中の一人に言及があったときだけ、この聞き方を練習します。</p>
 <p>台湾教育部『國語辭典簡編本』<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=12151" target="_blank" rel="noopener">哪</a>・<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=43547" target="_blank" rel="noopener">位</a>、
 <a href="https://ir.lib.nycu.edu.tw/server/api/core/bitstreams/099dcbb5-8632-4145-8f9e-62310530fa0e/content#page=26" target="_blank" rel="noopener">交通大学の用例</a>、
 <a href="https://srda.sinica.edu.tw/file/f8fcfb2b-d226-4202-b6d1-a80c5512417a#page=128" target="_blank" rel="noopener">中央研究院の面接調査資料</a>を参照。華語の会話は練習用です。太魯閣語の実例は含みません。</p></details>`
}

// Keep spontaneous speech separate from responses to a person-specific prompt.
const motionCases=[
 {title:'指した人が分かったら',cue:'絵全体の自由な説明を聞きました。話者はまだ動作には触れていません。一人をはっきり指しながら言った返事を聞き、次の問いを選びます。',heard:84,reply:85,
 options:['その人が何をしているか尋ねる','誰に渡しているか尋ねる','何を受け取ったか尋ねる'],
 hint:'人物は一人に絞れました。動作はまだ空欄です。',why:'渡す、受け取る、どちらの動詞もこちらから出さずに尋ねます。指先が曖昧なら、先に「誰のこと？」に戻ります。'},
 {branch:'自由に語る',title:'動作の説明が始まった',cue:'「その人は何をしていますか」と聞くと、話者が太魯閣語で語り始めました。短く間が空き、また口を開きました。',correct:1,
 options:['こちらで人の名前を補う','続きを待って、発話の順に記録する','どちらが渡し手か尋ねて話を絞る'],
 hint:'まだ話す番は相手にあります。',why:'いまの説明は、こちらが一人に注目してもらった後の発話です。初めの自由描写と別の行に残します。誰が最初に話題に出たかと、誰が何をしたかを分けましょう。'},
 {branch:'指さしだけ',title:'声がなく、指だけが動いた',cue:'同じ動作の問いに、話者は絵の一人を指しました。しばらく待っても発話はなく、こちらに視線が戻りました。もう少し話してもらうなら？',reply:73,correct:2,
 options:['指した人を渡し手として復唱する','受け取ったのかと尋ねる','動作の候補を示さず、一度だけ続きを促す'],
 hint:'指先だけでは、動作をどう表すかは分かりません。',why:'指さしの時刻と位置を記録し、転写欄は空けます。話すことを望まない様子なら、そのまま区切ります。'},
 {branch:'華語で返事 A',title:'次の一言を聞く',cue:'同じ動作の問いのあと、話者が華語で一言添えました。どう応じますか。',heard:66,reply:50,
 options:['そのまま話してもらう','こちらの解釈を先に説明する','すぐ別の絵に移る'],
 hint:'還想 の後に続く動詞を聞きましょう。',why:'話者自身が続きを希望しています。短く応じて待ち、動作や人の候補を足しません。'},
 {branch:'華語で返事 B',title:'どこで区切る？',cue:'同じ動作の問いへの別の返事です。何を言うか決める前に、最後まで聞きましょう。',heard:75,reply:76,correct:1,
 options:['二つの動作から選んでもらう','お礼を伝え、動作は未確認にする','同じ答えが出るまで聞き直す'],
 hint:'どの部分が不明かは、まだ分かりません。',why:'この返事だけから、絵が見えない、語を知らない、動作がない、とは決められません。理由は補わずに終えます。'},
 {title:'転写に戻る',cue:'初回には人物を表す独立した語が聞こえず、動作を尋ねた後の説明で初めて聞こえました。動詞の形も違って聞こえます。今、残せるのは？',correct:2,
 options:['初回にも同じ人物の語を書き足す','動詞が違うので、渡し手が替わったと確定する','二つの発話を別々に転写し、直前の問いも残す'],
 hint:'録音を再生して、直接確かめられることを選びます。',why:'同じ絵でも、直前の問いが変わっています。動詞の形・人を表す語・その並びを各行に残し、ヴォイスや項の省略についての仮説は別欄へ。華語の 他 を太魯閣語の転写に移しません。'}
]
const motionCards=()=>[84,85,73,66,50,75,76].map(i=>investigation[i])
function startMotion(retry){
 const queue=retry?shuffle([...retry]):[0,1,2,...shuffle([3,4]),5]
 const labels=motionCases.map(q=>q.branch)
 if(!retry&&queue[3]===4)[labels[3],labels[4]]=[labels[4],labels[3]]
 fieldRun={scene:10,labels,queue,card:0,retry:!!retry,missed:[],order:queue.map(()=>shuffle([0,1,2])),picked:-1}
}
function motionSheet(){
 const cols=['匿名ID','絵ID','区間ID','関連区間ID','自由描写／指さし／動作の問い／応答','開始秒','終了秒','直前の問い（原文）','発話言語','原音の転写','動詞の形','人を表す語と位置','指さしの時刻と位置','話者による説明','指示対象の解釈','役割・ヴォイスの仮説','未確認点']
 return '\uFEFF'+cols.join('\t')+'\r\n'+('\t'.repeat(cols.length-1)+'\r\n').repeat(4)
}
function motionPage(){
 const m=state.motionStats
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="2" aria-label="絵だけを大きく表示">${picture(2)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>何をしている？</h2><p>人が分かっても、動作はまだ空欄。最初の問いを言えたら、同じ問いへの4通りの反応を好きな順で練習します。</p>
 ${m?`<p class="fine">前回 ${m.first} / 6 問　練習 ${m.count} 回</p>`:''}
 <details><summary>ELANで思い出す三つの欄</summary><p>耳で聞いた語は転写欄、目で見た指先は身振り欄、渡し手・受け手という解釈は分析欄へ。時間をそろえて見比べます。問いの前と後には別々の区間IDを付けましょう。</p><button class="btn" data-point="sheet">動作記録票を保存（TSV）</button></details></div></aside>
 <section class="panel work traintext replay-work story-work point-work" tabindex="-1"><div class="smallmiddle">${soundLabel()}</div>${pointDrill()}</section></div>
 <details class="panel rolecue"><summary>人物を指定するタイミングと出典</summary>
 <p>初回は絵全体を見せ、話者が何から話すかを待ちます。一人に注目してもらう問いは、それ自体が後の答えに影響し得ます。話者と同じ人を見ていることを確認してから使いましょう。</p>
 <p>台湾教育部『國語辭典簡編本』<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=34679&amp;la=0" target="_blank" rel="noopener">什麼（語義1の例文）</a>、中央研究院の資料庫で公開された<a href="https://srda.sinica.edu.tw/file/14574bf7-eeab-4246-b906-fd4d87190363#page=90" target="_blank" rel="noopener">訪問調査の追問と中立的な記録</a>を参照。分岐は華語の練習用で、太魯閣語の例文や実際の調査結果は含みません。</p></details>`
}

// Each reply opens a distinct continuation. The last two prompts are independent.
const takeOptions=['お礼を言い、指定した部分だけ再生する','お礼を言い、どちらの操作も見送る','再生後、録り直す前に許可を確かめる']
const takeCue='「私がもう一度再生してもいいですか」と尋ねました。録音は停止中です。最後まで返事を聞きましょう。'
const takeCases=[
 {title:'同じ区間をもう一度',cue:'二人の絵を話者が自由に説明し、同意を得て一緒に一度聞きました。録音機は停止中。今示した区間をもう一度流したいときは？',reply:54,correct:1,
 options:['もう一度話してもらう','私がもう一度再生してよいか尋ねる','もう一度録音してよいか尋ねる'],
 hint:'新しい音声を作る必要はありますか。',why:'同じ波形の開始位置に戻ります。操作する私を主語に、再生の許可を尋ねて返事を待ちます。'},
 {heard:89,reply:49,cue:takeCue,options:takeOptions,correct:0,hint:'前半でよいとされたこと、後半で控えるよう言われたことを分けましょう。',why:'一緒に聞いてよいのは指定した範囲です。録音機は止めたまま、まず短くお礼を伝えます。'},
 {heard:90,reply:88,cue:takeCue,options:takeOptions,correct:2,hint:'もう一度したいのは、話すことですか、録音することですか。',why:'再錄一次 の 錄 が手がかりです。一緒に聞いた後、話者の希望に沿って録り直します。操作するのは私。収録範囲を合わせ、録音を始めてよいかを尋ねます。'},
 {heard:44,reply:49,cue:takeCue,options:takeOptions,correct:1,hint:'いま尋ねたのは再生です。短い返事の範囲を考えましょう。',why:'再生は保留です。録り直しにも進まず、お礼を伝えてここで区切ります。初回の説明を誤りと判断する根拠もありません。'},
 {title:'再生だけを了承したあと',cue:'指定区間を聞き終えると、話者から申し出がありました。録音はしない約束です。',heard:47,reply:50,correct:2,
 options:['録音して言い直しを保存する','言うべき文を先に示す','録音を止めたまま、どうぞと応じる'],
 hint:'「言う」と「録る」を区別しましょう。',why:'再說一次 の 說 は「言う」。言い直したいという希望です。録音は再開しません。メモも許された範囲だけに留め、音源のない言い直しに音声区間を作りません。'},
 {title:'別テイクを収録したあと',cue:'再生後、録り直しの同意を確かめて別に収録し、録音を止めました。続く申し出を聞きます。',heard:66,reply:50,correct:0,
 options:['まず続きを促し、録音は再開しない','すぐに録音を再開する','初回の文を誤りとして消す'],
 hint:'話を足すことと、前の発言を取り消すことは別です。',why:'再說一點 の 一點 は少しだけ。補足したいという申し出です。自由に話してもらいましょう。補足も収録したい場合は、開始前に別途確認します。'},
 {title:'二人のうち誰の話？',cue:'別の調査場面です。再生後の補足で話者が一人に触れました。誰を指すか分からず、指さしもありません。',reply:81,correct:1,
 options:['梨を受け取った人かと聞く','どの方のことかを尋ねる','絵の左の人を指して確かめる'],
 hint:'話者が示していない動作や位置を、こちらから補わずに聞きます。',why:'一人が話題になったところで、その人が誰かだけを尋ねます。人が分かっても、渡し手か受け手かはまだ決められません。'},
 {title:'転写に戻るとき',cue:'許可を得て収録した初回と別テイクを比べます。言及された人や物、動詞の形をどう記録しますか？',correct:2,
 options:['別テイクの人名を初回にも書き足す','動詞の形が違えばヴォイスの交替とする','各区間に聞こえた形と位置を記し、対応は別欄で検討する'],
 hint:'同じ絵でも、再生を聞いた後には語りの条件が変わります。',why:'各発話の人・物を表す語や動詞に付いた形を出現順に記します。聞き取れない箇所と明示されない箇所を分け、役割とヴォイスの分析は仮説欄に残します。'}
]
const takeCards=()=>[54,89,49,90,88,44,47,50,66,81].map(i=>investigation[i])
const takePaths={1:[1,4],2:[2,5],3:[3]}
function startTake(retry){
 const paths=shuffle([1,2,3])
 const queue=retry?shuffle(retry):[0,...paths.flatMap(i=>takePaths[i]),6,7]
 fieldRun={scene:11,paths,queue,card:0,retry:!!retry,missed:[],order:queue.map(()=>shuffle([0,1,2])),picked:-1}
}
function takeMenu(r,btn){
 return `<h2>同じ問いへの別々の返事</h2><p>区間の再生を尋ねたところから始めます。選んだ返事に応じて、その先の場面が変わります。</p>
 <div class="trlabels view-options">${r.paths.map((p,j)=>r.queue.indexOf(p)>=r.card?btn('case'+p,'返事 '+('ABC'[j])):'').join('')}</div>`
}
function chooseTake(r,act){
 if(!/^case[123]$/.test(act))return false
 const path=takePaths[act.at(-1)],at=r.queue.indexOf(path[0],r.card)
 if(at<0)return false
 r.queue.splice(at,path.length)
 r.queue.splice(r.card,0,...path)
 r.choose=false
 return true
}
function takeResult(r,btn){
 return `<h2>${r.retry?'再練習':'再生のあと'}　${r.queue.length-r.missed.length} / ${r.queue.length} 問</h2>
 <p>最初の選択と、見本の前に言えたかを合わせた結果です。初回と録り直しは別の行に、二つのつながりは関連区間IDに残しましょう。</p>
 <div class="row controls">${r.missed.length?btn('retry','迷った'+r.missed.length+'問を再練習',true):''}<button class="btn primary" data-deck="takes">華語10文を復習</button><button class="btn" data-go="sounds/xian-xiang">先と想を聞く</button>${btn('sheet','収録記録票を保存（TSV）')}<button class="btn" data-go="grammar/record">録音と再生の語順へ</button>${btn('again','最初から')}</div>`
}
function takeSheet(){
 const cols=['匿名ID','絵ID','出来事ID','関連区間ID','初回／再生／補足／言い直し／再収録','再生の合意範囲','収録の合意範囲','メモの合意範囲','音源ID','音声区間ID','開始秒','終了秒','直前の問い・再生箇所','発話言語','転写','動詞の形','人の表現・位置','物の表現・位置','話者による説明','役割・ヴォイスの仮説','未確認点']
 return '\uFEFF'+cols.join('\t')+'\r\n'+('\t'.repeat(cols.length-1)+'\r\n').repeat(5)
}
function takePage(){
 const m=state.takeStats
 return `<div class="trainbody view-lab">
 <aside class="panel trpic"><button class="paint" data-picture="2" aria-label="絵だけを大きく表示">${picture(2)}<span>${icon('scan-text',18)}絵だけを表示</span></button>
 <div class="trcaption"><h2>再生のあと</h2><p>二人の絵についての説明をもう一度聞くとき、話者は何を望んでいますか。3通りの返事を好きな順で練習します。</p>
 ${m?`<p class="fine">前回 ${m.first} / 8 問　練習 ${m.count} 回</p>`:''}
 <details><summary>ELAN の波形と調査日誌</summary><p>同じ区間を再生しても、元の発話数は増えません。録り直したら新しい波形。聞いた後の補足や言い直しは、許された範囲で日誌の別の行に書き、元の区間IDで結びます。収録していない行では音源・音声区間・秒数を空欄にします。</p><button class="btn" data-point="sheet">収録記録票を保存（TSV）</button></details></div></aside>
 <section class="panel work traintext replay-work story-work point-work take-work" tabindex="-1"><div class="smallmiddle">音節をつないだ練習音声　全8問</div>${pointDrill()}</section></div>
 <details class="panel rolecue"><summary>聞き方と出典</summary>
 <p>話者が先に語った範囲を手がかりにします。再生後の語りや、人物を尋ねた後の答えは、初回の自由描写と区別しましょう。華語の会話は練習用の作例です。太魯閣語の発話例は含みません。</p>
 <p>台湾教育部『國語辭典簡編本』${[['可以',18015],['先',27274],['不要',2315],['再',37053]].map(([z,id])=>`<a href="https://dict.concised.moe.edu.tw/dictView.jsp?ID=${id}" target="_blank" rel="noopener">${z}</a>`).join('・')}、台湾の教材の用例 <a href="https://www.cp.ptc.edu.tw/storage/134748/134748_114_C-01_6A.pdf#page=45" target="_blank" rel="noopener">再錄一次</a> を参照。参加時の同意については <a href="https://oralhistory.org/oha-statement-on-ethics/" target="_blank" rel="noopener">Oral History Association の倫理声明</a>を参照。操作ごとの確認と記録票はこの実習のための工夫です。</p></details>`
}
