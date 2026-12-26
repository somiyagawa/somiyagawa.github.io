'use strict';
const PictureGames=(()=>{
 const {ids,draw}=PictureArt, names=['発掘と遺物','教会と写本','研究旅行','調査の道具','ナイルの風景','食卓'];
 const modes=[
 ['絵に名前を','絵に合うアラビア文字を選ぶ','cards'],
 ['耳でさがす','音だけを手がかりに絵を選ぶ','phones'],
 ['発掘ルーペ','一部分から全体を思い浮かべる','search'],
 ['消えた一枚','絵を覚え、消えたものの名前を選ぶ','review'],
 ['絵と文字のペア','同じ意味の札を一組ずつ結ぶ','copy'],
 ['記憶の道順','見た順に絵をタップする','map'],
 ['文字を組み立てる','右から読む順に一文字ずつ選ぶ','book'],
 ['声に出す','絵を見て言い、見本と聞き比べる','mic'],
 ['ダ？ ディ？','絵の名詞に合う「これ」を選ぶ','chat'],
 ['現場でひと言','絵と状況を見てカイロ口語で応じる','compass']];
 // Stable source lesson/card references. The pictures cue the situation, not a translation of the sentence.
 const tasks=[
 [36,195,0,'印章の痕が見えるか尋ねる','封泥の表面を指し、見えているものを尋ねる。'],
 [36,195,3,'線は見える。紐の痕かもしれない','溝を指でなぞり、推定に入る手前で一拍置く。'],
 [36,195,6,'可能性を別の欄に分けるか相談する','ノートに観察欄と推定欄を描く。'],
 [18,69,10,'定規を入れて撮り直してよいか聞く','まず定規を思い浮かべ、撮影前に許可を待つ。'],
 [8,22,4,'絵の呼び名を尋ねる','絵を指して、名称の答えを先取りしない。'],
 [8,22,5,'イコンだと紹介する','絵を一枚思い浮かべ、最初の di と結ぶ。'],
 [6,21,4,'教会で賛歌の録音許可を尋ねる','押す前に手を止めて尋ねる。撮影と録音は別。'],
 [6,21,6,'写真を論文に掲載したいと相談する','写真の先に論文を思い浮かべ、掲載を別に確認。'],
 [17,167,2,'地図を両面で2部頼む','両面を裏返してから指を2本立てる。'],
 [17,167,6,'まず1部だけ試したい','試し刷りを一枚だけ受け取る動作で。'],
 [17,167,10,'もう1部だけと伝える','手元にある試し刷りを数に入れる。'],
 [26,9,2,'ノビーン語での呼び名を尋ねる','絵を指す。調査者の問いだけを練習し、答えは待つ。'],
 [26,9,3,'島が一つならどう言うか聞く','島を一つだけ丸で囲む。'],
 [25,9,7,'帆船が向かう先を聞く','帆先から行き先へ視線を動かす。'],
 [22,10,150,'保存の前に読み上げを希望するか聞く','保存ボタンの前で止まって返答を待つ。'],
 [22,10,151,'既に確認した選択だけを保存すると伝える','選択の欄だけ囲み、理由は書かない。'],
 [11,72,8,'保存前に、選択を書いた文の訂正許可を求める','ペンを置いて返事を待つ。許可があった箇所だけを直す。'],
 [22,10,78,'訂正案を見せて意味が変わったか聞く','元の文と訂正案を指す。本人の選択と一致するか確かめるまで保存を保留。'],
 [19,10,152,'後日相談なら録音せずに再度聞くと伝える','マイクをしまい、次回の予定だけを思い浮かべる。'],
 [36,197,0,'表を撮ったか確認する','封泥の印影を自分の手のひらと重ね、撮影済みか尋ねる。'],
 [18,197,6,'縁をもう一度撮ってよいか聞く','同じ縁にもう一度カメラを向けるところを想像する。'],
 [36,197,10,'小片を裏返す前に返事を待つか確認する','両手を膝に置いて、責任者の返事を待つ。'],
 [22,10,156,'訂正前の控えに話を移す','ノートの元の行を指す。訂正後の行と区別する。'],
 [22,10,157,'元の控えを今消すことを希望するか聞く','消去はせずに、本人に意向を尋ねる。'],
 [22,10,158,'後で決める選択肢を示す','古い控えの扱いは本人の答えを待つ。'],
 [12,198,2,'帰りの列車がどこから出るか尋ねる','列車の絵を始点へ置く。自分が乗る駅は次の問い。'],
 [16,198,4,'では自分はどの駅から乗るか尋ねる','胸を指し、切符を見せる。'],
 [17,198,8,'ミスル駅かスィーディ・ガーベル駅か、乗車駅を聞き直す','地図の二つの駅を指し、間に「それとも」を置く。'],
 [22,10,159,'決めるまで訂正前の控えを手元に置いてよいか聞く','保管を始める前に本人の許可を待つ。'],
 [11,10,160,'保管の許可が出た。いつまでよいか尋ねる','ペンで期限に一本の線を引く。'],
 [23,10,161,'もう一度いつ聞いてよいか尋ねる','次に話す日は保管期限とは別に丸で囲む。'],
 [9,199,2,'二つ目の版で条件が抜けたか尋ねる','一行目が終わっても下の行を見て確認する。'],
 [9,199,4,'同じ文言なのかを確認する','版を二つ重ねる。「同じ」を前に置く。'],
 [11,199,8,'指示か文言そのものか、どちらが抜けたのか聞く','星と本文を別々に指す。「そのもの」は後ろ。'],
 [23,10,162,'再連絡を希望するか尋ねる','日付を聞く前に、連絡の希望を確かめる。'],
 [23,10,163,'再連絡は不要と聞き、もう連絡しないと伝える','携帯をしまい、ここで終了。'],
 [22,10,164,'連絡は希望、日時は未定。後で日時を決めるか聞く','手帳を開き、日時だけ空欄にする。'],
 [22,200,0,'元の写真番号を台帳で確認しようと提案する','元の写真の欄を指し、番号を照合する。'],
 [36,200,6,'二枚とも同じ小片の写真か聞く','写真は二枚、小片は一つ。'],
 [11,200,10,'新しい番号の記入位置を尋ねる','鉛筆を止めて、記入位置を確認。'],
 [23,10,165,'再連絡を希望した相手に方法を尋ねる','日付から方法へ質問を移す。'],
 [23,10,166,'本人以外が電話に出た場合の伝言の可否を本人に尋ねる','伝言の許可を別に確認する。'],
 [22,10,167,'伝言不要と聞き、誰にも伝言を残さないと答える','伝言用紙を白紙にしておく。'],
 [17,201,2,'乗換場所を短く尋ねる','車を替える位置に丸。'],
 [13,201,8,'二台目を降りる場所を尋ねる','最後の降車位置に四角。'],
 [17,201,10,'橋の手前か渡った先か聞き返す','二つの候補の間に walla。'],
 [23,10,168,'調査者自身の名前を伝えてよいか尋ねる','本人にまず名前の欄だけを示す。'],
 [23,10,169,'電話した理由も伝えてよいか尋ねる','用件は別に確認。'],
 [22,10,170,'自分の名前だけを伝えると復唱する','名前の後に限定の一語。'],
 [9,202,2,'初版が出た年を聞く','初版は女性形。語尾をそろえる。'],
 [22,202,4,'二つ目の日付が何を示すか尋ねる','日付は男性形。版次はまだ空けておく。'],
 [11,202,8,'第2版ということか聞き返す','再印刷としか書いていなければ、版次は保留。'],
 [23,10,171,'相手の方から電話をかけたいか尋ねる','矢印の先は自分。'],
 [23,10,172,'別の人が出たら調査者の電話番号を預けてよいか尋ねる','番号は名前と別の欄。'],
 [22,10,173,'断られたので自分の番号を誰にも預けないと約束する','番号は書かずに終える。'],
 [17,203,2,'図面で北矢印の位置を尋ねる','矢印の場所を先に確認。'],
 [18,203,6,'北から撮ったのか確認する','カメラの側で min。'],
 [22,203,8,'撮影方向欄には北か南かを尋ねる','レンズの向きと位置を分けて聞く。'],
 [23,10,174,'折り返しに一番都合のよい時間を尋ねる','相手が選べるよう時計を空ける。'],
 [23,10,175,'午前と午後の二択で聞き直す','昼の両側を手で示す。'],
 [23,10,176,'私が電話に出なかった場合、後でこちらからかけてほしいか尋ねる','自分を指してから条件を述べる。'],
 [22,204,0,'朝ここに鞄を二つ預けたと伝える','鞄二つは双数一語。'],
 [16,204,4,'小さい方の23番を指定する','一の位の三が先。'],
 [16,204,10,'32番の札を持って戻ればよいか確認する','残す一枚を手元に。'],
 [23,10,177,'協力者役で、考えが変わったと伝える','意見の持ち主は私。'],
 [23,10,178,'協力者役で、男性調査者にもう電話しないでほしいと伝える','否定で動詞と目的語を包む。'],
 [23,10,179,'調査者役で、男性の協力者にもう電話しないと応じる','未来の電話を否定する。'],
 [9,205,2,'日付の下の行を指定する','指を一行下げる。'],
 [10,205,4,'印刷所名が発行者名でもあるか尋ねる','兼任かどうかを確認。'],
 [22,205,8,'発行者欄に何を書くか相談する','発行者の欄に鉛筆を置く。'],
 [23,10,180,'男性調査者に自分の電話番号の削除を頼む','私の番号を指す。'],
 [23,10,181,'男性の協力者に、今から電話番号を消すと伝える','同じ番号を今度はあなたの番号と言う。'],
 [19,10,182,'録音はどうしてほしいか、あらためて尋ねる','連絡先から録音へ話題を切り替える。'],
 [18,206,2,'紙の上のどの線を測るか尋ねる','紙の線に目を移す。'],
 [18,206,5,'つまり現地で60センチだと答える','地面を指して換算する。'],
 [18,206,10,'物差しの長さをどこに書くか尋ねる','写真台帳の欄を思い出す。'],
 [23,10,183,'男性の協力者の番号をノートからこれから消すと伝える','まだ手を止めておく。'],
 [23,10,184,'ノートからだけかと尋ねる','ノートだけを指す。'],
 [23,10,185,'はい、私があなたの番号をノートから消しましたと答える','消した後にチェック。'],
 [17,207,0,'男性係員に、渡し船はここから乗るか聞く','地図の現在地から船を指す。'],
 [17,207,7,'女性に、人が降りるまで待つよう伝える','人の流れが止まるまで手を止める。'],
 [17,207,10,'ではポートフアードではどの門から降りるか聞く','地図の対岸を指す。'],
 [22,10,186,'その紙の控えがもう一部あるか尋ねる','同じ紙を二枚重ねる。'],
 [22,10,187,'チームでまだ確認中だと伝える','まだ紙をめくっている。'],
 [22,10,188,'確認した結果、ほかに写しがなかったと伝える','紙を閉じて確認済み。'],
 [9,208,2,'では、印の下のものは何か尋ねる','印から目線を一段下へ。'],
 [9,208,4,'写本を寄贈した人の署名かと尋ねる','署名と寄贈者をつなぐ線に疑問符。'],
 [22,208,8,'備考に何と書くか尋ねる','メモの空欄を指す。'],
 [23,10,189,'このファイルに自分の番号が入っているか尋ねる','画面のファイル一つに注目。'],
 [23,10,190,'まだファイルを確認していないと答える','閉じたファイルに疑問符。'],
 [23,10,191,'確認したが、その中に相手の番号はないと男性に伝える','対象をそのファイルに限る。'],
 [18,209,1,'割れ口の位置だと説明する','ぎざぎざを指す。'],
 [18,209,6,'では破線で描こうかと提案する','指を少しずつ浮かせる。'],
 [18,209,11,'女性の記録者に、底部が残っていないと書くよう頼む','資料がない底を空白に。'],
 [23,10,192,'どのファイルを確認したか尋ねる','二つのファイルを並べる。'],
 [23,10,193,'このファイルだけだと答える','片方にチェック。'],
 [23,10,194,'もう一つのファイルはまだ確認していないと伝える','片方はまだ閉じたまま。'],
 [17,210,2,'市場の中で待つのか外で待つのか尋ねる','門の内と外を指す。'],
 [17,210,4,'運転手もそこで私たちを待つのか尋ねる','門と車を思い浮かべる。'],
 [17,210,11,'銀行まで一緒に歩こうと誘う','指二本で歩く。'],
 [23,10,195,'もう一つのファイルの担当を尋ねる','ファイルの横に人の印。'],
 [23,10,196,'担当は自分だと答え、いつ一緒に確認するか尋ねる','一人から二人へ。'],
 [23,10,197,'男性の同僚に、明日の朝、私とあなたでと答える','朝日から二人へ。'],
 [9,211,0,'台帳を指して何の日付か尋ねる','数字の後に疑問符を置く。'],
 [9,211,4,'つまり書写日ですかと聞き返す','写すペン先を思い描く。'],
 [22,211,8,'書写日欄に何と書くか尋ねる','空欄とペン先を結ぶ。'],
 [23,10,198,'男性の同僚に一人で照合を終えたか尋ねる','指を一本、相手へ。'],
 [23,10,199,'はい、私一人で終えましたと答える','指一本を自分へ。'],
 [23,10,200,'いいえ、二人で一緒に終えましたと答える','指二本を並べる。'],
 [18,212,3,'幅だけ直し、長さは正しいと伝える','横を直して縦はそのまま。'],
 [18,212,5,'女性の記録係に6を8に直すよう頼む','新しい数字を先に。'],
 [18,212,7,'測定は正しく図の数字が違うと答える','物差しにチェック、図の数字に丸。'],
 [23,10,201,'どこが違うか尋ねる','二つの書き取りを重ねる。'],
 [23,10,202,'語の最後だと答える','指を語末に置く。'],
 [23,10,203,'この部分をもう一度一緒に聞こうと誘う','再生位置を戻し、指を二本そろえる。'],
 [17,213,2,'大きいバッグだけを預けると伝える','両手で大きな四角を作る。'],
 [17,213,8,'バッグを何時まで預けられるか尋ねる','時計の上限を指す。'],
 [17,213,10,'4時にバッグを取りに戻ると伝える','指を4本立てる。'],
 [23,10,204,'この部分はまだ明瞭でないと伝える','迷った位置に鉛筆で点を打つ。'],
 [23,10,205,'今はその箇所を保留にしようと提案する','鉛筆を置く。'],
 [23,10,206,'次回この部分を確認しようと誘う','次のページにも点を打つ。'],
 [9,214,0,'番号が二つある理由を尋ねる','人差し指と中指で二つの札を示す。'],
 [9,214,4,'二つとも同じ写本の番号か確認する','二本の指を一冊に寄せる。'],
 [11,214,8,'どちらの番号を書くか尋ねる','ペンを二枚の札の間で止める。'],
 [22,10,207,'何が確認できたか尋ねる','照合メモを並べる。'],
 [21,10,208,'語頭は明瞭だと報告する','波形の始めに丸を描く。'],
 [21,10,209,'でも語末はまだ不明瞭だと続ける','波形の終わりに疑問符を書く。'],
 [37,215,0,'図のどちらの版を送るか相談する','二枚の図を並べる。'],
 [38,215,6,'古い方を残すか尋ねる','旧版を手元に引き寄せる。'],
 [39,215,10,'つまり新版だけを送るのですねと確認する','一枚だけ封筒に入れる。'],
 [40,10,210,'どの録音をもう一度聞くか相談する','再生ボタンをもう一度押す。'],
 [41,10,211,'二つ目を指定し、語末が不明瞭だと説明する','二本指で二つ目の録音を選ぶ。'],
 [42,10,212,'この語とその前後の語を聞こうと誘う','中央の語、その前、その後の順に指す。'],
 [43,216,0,'ベニハサンで私たちをどこで降ろすか尋ねる','車から二本の指を降ろす。'],
 [44,216,4,'帰りはここで私たちを待つか尋ねる','窓口に指を置いて帰りの矢印を描く。'],
 [45,216,8,'木のところで落ち合うのですねと確認する','二本の指を木に集める。'],
 [46,10,213,'男性の協力者にこの語を単独で言ってもらう','注目する札を一枚抜き出す。'],
 [47,10,214,'続けてその語を文の中で言ってもらう','抜いた札を列の中央に戻す。'],
 [48,10,215,'文の中で発音が変わるかどうか尋ねる','二つの読みを並べ、疑問符を置く。'],
 [18,217,0,'画面の数字が葉番号か画像番号かを尋ねる','一枚の葉と画面を順に指す。'],
 [9,217,4,'話を葉番号に移して聞き返す','紙の端へ指を戻す。'],
 [11,217,8,'葉番号の欄に何を書くか尋ねる','ペンを持って空欄を指す。'],
 [21,10,216,'発音が変わると聞いて、どこで変わるか尋ねる','時間軸の上に指を浮かせる。'],
 [22,10,217,'語の初めか終わりか聞き返す','一本の線の両端を指す。'],
 [47,10,218,'男性に同じ文をもう一度言ってもらう','文全体を囲んで先頭へ戻る。'],
 [49,218,0,'実測担当の男性に図面番号の照合を頼む','図面と台帳を机の上で近づける。'],
 [50,218,6,'この日付は何の日付か聞く','カレンダーの見出しを指す。'],
 [51,218,10,'図面10番と訂正日1月7日を復唱する','紙の隅、鉛筆の順に指す。'],
 [52,10,219,'男性に二度目は何が聞こえたか尋ねる','二つ目の波形の下を空けて待つ。'],
 [53,10,220,'二つが同じか、違いがあるか尋ねる','等号と不等号を並べてみる。'],
 [54,10,221,'二つとも一緒にもう一度聞くことを提案する','二つの波形の頭に戻る。'],
 [55,219,2,'ここにかばんを預けてよいか尋ねる','かばんから手を離す。'],
 [56,219,4,'ノートを持って入ってよいか尋ねる','ノートを自分に引き寄せる。'],
 [57,219,10,'では預かり証をいただけますか、と頼む','手を差し出して控えを受け取る。'],
 [58,10,222,'再生を断られ、承知してここで止めると伝える','再生を止めて手を離す。'],
 [59,10,223,'調査を続けたい相手にメモだけ取ってよいか尋ねる','ペンを紙から浮かせて待つ。'],
 [60,10,224,'メモも断られ、何も書かないと返答する','ノートを閉じて終了する。'],
 [61,220,0,'写本の画像をもう一度一緒に見たいと頼む','同じ画面に戻る。'],
 [62,220,4,'右側をお願いしますと伝える','画像の右を指す。'],
 [63,220,6,'はい、この単語は本文の一部ですか、と聞く','一語を本文の枠に入れてよいか。'],
 [64,10,225,'筆記後、書いたことを読み上げてよいか尋ねる','紙から相手へ声を届ける。'],
 [65,10,226,'訂正の希望を受けて、何を直せばよいか尋ねる','紙にペンを近づけて待つ。'],
 [66,10,227,'訂正後にメモを読み返してよいか確認する','直した行へもう一度戻る。'],
 [67,221,0,'図面10と写真10が同じ遺物か尋ねる','同じ対象を表す li-nafs。'],
 [68,221,6,'つまりこれは別の遺物かと聞き返す','7と8を離す。'],
 [69,221,10,'つまり図面10、写真9ですねと復唱する','図面と写真を並べる。'],
 [70,10,228,'訂正前のメモを残すか消すか尋ねる','二つの選択肢の間に walla。'],
 [71,10,229,'つまり新しいメモだけ残すのですねと確認する','新しい一枚を指す。'],
 [72,10,230,'では新旧両方を残すのか確認する','二つを並べる。'],
 [73,222,2,'地図で示していただけるか頼む','地図を広げる。'],
 [74,222,4,'こちらの墓にはこの券で入れるか聞く','墓を指してから券を示す。'],
 [75,222,8,'窓口は右か左か尋ねる','右から先に言う。'],
 [76,10,231,'訂正後のメモの控えを希望するか尋ねる','紙を一枚重ねる。'],
 [77,10,232,'どのように渡すかを自由に答えてもらう','方法を問う語を最後に。'],
 [78,10,233,'メールか紙かの二案を示す','画面から紙へ。'],
 [79,223,2,'右に写る葉の番号を尋ねる','illi の後に右の位置。'],
 [80,223,4,'続けて左の方はと聞く','w と illi をつなぐ。'],
 [81,223,10,'二つの番号を同じ欄に書くか尋ねる','二本の指を一つの欄に置く。'],
 [82,10,234,'控えに名前を書くかどうかを相談する','二案を walla で結ぶ。'],
 [83,10,235,'名前をどのように書くか尋ねる','方法を聞く語は最後に。'],
 [84,10,236,'名前を書かないと伝える','ペンを置き、未来を否定する。'],
 [85,224,2,'遺物5はもう撮ったか、それともまだか聞く','5本の指を立て、walla lissa。'],
 [86,224,4,'書いていないのは番号だけか聞き返す','番号のすぐ後に bass。'],
 [87,224,10,'未撮影の欄を空けておくか相談する','欄の状態を最後に。'],
 [88,10,237,'メールの宛先を画面で一緒に確認してよいか尋ねる','宛先、画面の順。'],
 [89,10,238,'声に出して読まずに確認することを提案','min ġēr ma で始める。'],
 [90,10,239,'画面を指して宛先が正しいか尋ねる','宛先を読まず、da で示す。'],
 [91,225,0,'予約と、私たちの真夜中過ぎの到着を伝える','12時の境目に baʕd。'],
 [92,225,4,'どのドアから入るか聞く','二つから選ぶ anhi。'],
 [93,225,10,'閉まっていたらどうするか聞く','閉じた鍵を見て law。'],
 [94,10,240,'宛先が違うか尋ねて、今は送らないと伝える','送信の前に miš。'],
 [95,10,241,'宛先のどこを直すか聞く','何を、は ēh。'],
 [96,10,242,'送信前に宛先を再確認してもよいか尋ねる','一緒に確認する動詞は n から。'],
 [97,226,0,'画像2枚が同じ葉か聞く','画像は双数、葉は単数。'],
 [98,226,2,'1枚目は表か、それとも裏か聞く','手を返すときに walla。'],
 [99,226,10,'番号の前に文字を書くのか聞く','前は ʔabl。'],
 [100,10,243,'メモだけ送るか聞く','限定の bass。'],
 [101,10,244,'録音も送ってほしいか尋ねる','追加の kamān。'],
 [102,10,245,'希望を了解し、録音は送らないと伝える','未来形の前に miš。'],
 [103,227,2,'写真の7番が表か裏か尋ねる','7から始め、walla で向きを変える。'],
 [104,227,6,'私が二つの番号を逆に書いたか聞く','交差する矢印は bil-ʕaks。'],
 [105,227,10,'表は8番、裏は7番でよいか読み返す','表から tamānya、裏は sabʕa。'],
 [106,10,246,'メモからお名前を外すか聞く','ašīl で札を外す。'],
 [107,10,247,'送る前に名前を外すか尋ねる','送信の前に ʔabl ma。'],
 [108,10,248,'希望を了解し、写しにはお名前を書かないと伝える','書かないと言う前に ḥāḍir。'],
 [109,228,2,'切符はある。ギザとカイロのどちらから乗るか聞く','乗る場所は min。'],
 [110,228,6,'アシュートに停まるか聞く','列車が一瞬止まるところを思い浮かべる。'],
 [111,228,10,'ギザから乗ってアシュートで降りる予定を確認する','車内へ harkab、外へ hanzil。'],
 [112,10,249,'この写しは名前を外してあると伝える','空欄を指して min ġēr。'],
 [113,10,250,'写しを一緒に読んでもいいか尋ねる','二人で読むので niʔra。'],
 [114,10,251,'送る前にもう一度一緒に見直すことを提案する','送信の前は ʔabl ma。'],
 [115,229,2,'現番号を尋ねる','今の台帳を指して il-ḥāli。'],
 [116,229,4,'閲覧申請には旧番号と現番号のどちらを書くか聞く','選択肢を walla でつなぐ。'],
 [117,229,8,'7の代わりに9と書くと復唱する','先に残す9を言う。'],
 [118,10,252,'写しのどの部分を外すか聞く','どの部分かは anhi guzʔ。'],
 [119,10,253,'この部分だけ外すか確かめる','限定する bass を最後に。'],
 [120,10,254,'この部分を送らないと約束する','送る予定を miš で否定。'],
 [121,230,0,'どの遺物を撮った写真か聞く','li-anhi で対象を尋ねる。'],
 [122,230,4,'どちらが4番か尋ねる','anhi waḥda の後に番号。'],
 [123,230,10,'4番が手前で6番が奥だと復唱する','手を引いて ʔuddām、伸ばして wara。'],
 [124,10,255,'修正後の写しを示す','修正の後は baʕd it-taʕdīl。'],
 [125,10,256,'残りを本人に送ってよいか聞く','許可は mumkin、残りは il-bāʔi。'],
 [126,10,257,'今は何も送らないと約束する','miš と未来形を使う。'],
 [127,231,2,'入口か出口か聞き返す','語末の l と g に集中。'],
 [128,231,6,'外にいると伝え、自分が入口に行くか聞く','barra と言って、行き先は lil-。'],
 [129,231,10,'着いたら電話をもらえるか尋ねる','lamma の次に相手の動作。'],
 [130,10,258,'次の面談でもう一度写しを見せてよいか聞く','tāni と次回の表現を並べる。'],
 [131,10,259,'一緒に読むかどうか尋ねる','sawa と言ってから walla laʔ。'],
 [132,10,260,'もう写しを見せないと約束する','miš で予定を否定。'],
 [133,232,4,'受付番号をどこで見つけられるか聞く','alāʔi で始める。'],
 [134,232,8,'写本を話題にして番号を聞く','raʔmu で受ける。'],
 [135,232,10,'電話でどちらの番号を伝えるか聞く','lamma と anhi。'],
 [136,10,261,'どちらが先に読むか相談する','inta と ana、間に walla。'],
 [137,10,262,'自分は聞くだけにするか尋ねる','asmaʕ の後に bass。'],
 [138,10,263,'自分の読み上げを聞きたいか尋ねる','tismaʕni の後に w-ana。'],
 [139,233,0,'写真7が遺物全体の写真か尋ねる','最後に kullaha。'],
 [140,233,4,'最初の写真で印の位置を尋ねる','il-ʕalāma di と指す。'],
 [141,233,10,'両方の写真の遺物番号が4か確かめる','最後に二枚を -ēn で。'],
 [142,10,264,'行ごとに止めるか最後まで読むかを聞く','kull saṭr と lil-āḫir。'],
 [143,10,265,'ここで止めるか聞く','aʔaf と場所の二語。'],
 [144,10,266,'続けるかここまでで十分か相談する','kifāya kida を後半に。'],
 [145,234,2,'集合場所を短く尋ねる','動詞と場所の疑問詞。'],
 [146,234,4,'車がいつ動くか尋ねる','車が主語の未来形。'],
 [147,234,10,'3時15分集合、3時半出発と復唱する','最後に ṣaḥḥ。'],
 [148,10,267,'今の行をもう一度読むか聞く','nafs と tāni。'],
 [149,10,268,'一行前に戻るか尋ねる','illi ʔablu で前の行を指す。'],
 [150,10,269,'ここからか行頭からかを相談する','起点の min を二回。'],
 [151,235,2,'申請が承認されたか、まだかを聞く','walla lissa で二択に。'],
 [152,235,6,'後日、受付番号5で返事を問い合わせる','再度の電話と返事の有無。'],
 [153,235,10,'撮影の許可も出たかを尋ねる','許可の名詞に注目。'],
 [154,10,270,'指した語か次の語かを相談する','walla で指を移す。'],
 [155,10,271,'指した語も読むか確かめる','最後に kamān。'],
 [156,10,272,'指した語を飛ばして次からか確認する','asīb と abdaʔ。'],
 [157,236,2,'印をもう一度撮ったか尋ねる','動詞を先頭に。'],
 [158,236,4,'同じ角度からか確かめる','同じは nafs。'],
 [159,236,8,'8は7の拡大と復唱する','元画像を最後に。'],
 [160,10,273,'最後にこの語に戻るかを相談する','戻ると最後を組に。'],
 [161,10,274,'それとも今回は保留にするか聞く','walla で始める。'],
 [162,10,275,'保留にして先へ進むか確かめる','yaʕni で始める。'],
 [163,237,6,'車で上がってきてもらう','mumkin から。'],
 [164,237,8,'薬局の中か外かを尋ねる','guwwa と barra を対に。'],
 [165,237,10,'上の薬局の前ですねと確認する','薬局を lli fōʔ で絞る。'],
 [166,10,276,'保留した語に戻るかここで終わるかを聞く','希望の確認と二択。'],
 [167,10,277,'その語を今回は保留にすると伝える','予定の ha- を添える。'],
 [168,10,278,'時間をいただいたことに感謝し、今日は終わりと告げる','šukran で始める。'],
 [169,238,2,'土曜がまだ仮か尋ねる','yaʕni で始める。'],
 [170,238,4,'何時に電話するか聞く','自分から連絡する。'],
 [171,238,10,'日曜9時に伺うと復唱する','āgi に曜日と時刻を続ける。'],
 [172,10,279,'前回の話題の続きを希望するか聞く','tiḥibb で始める。'],
 [173,10,280,'続きか新しい話題か選んでもらう','二択の間は walla。'],
 [174,10,281,'次は何について話したいか尋ねる','最後に ʕan ēh。'],
 [175,239,0,'写真10の撮影方向を聞く','向きは nāḥyit。'],
 [176,239,4,'何の左かを聞き返す','šimāl の後に疑問詞。'],
 [177,239,10,'物差しの右か左かを確認する','右を先に、左は -ha で。'],
 [178,10,282,'記録せずに会話だけにするか尋ねる','書くことと録音を両方除く。'],
 [179,10,283,'録音せずメモを取ってよいか尋ねる','min ġēr ma に動詞を続ける。'],
 [180,10,284,'この研究に限った録音の許可を尋ねる','用途を限定して最後に bass。'],
 [181,240,0,'地図で降りた所を示してもらう','自分が降りたので ana nizilt。'],
 [182,240,6,'門か木か、待つ場所を聞く','walla を間に。'],
 [183,240,10,'降車は四角、合流は星と復唱する','makān を二度使います。'],
 [184,10,285,'メモを声に出して読んでよいか聞く','aʔra lak で相手に読む。'],
 [185,10,286,'指摘された一語を変えるか消すか聞く','二つの動詞の間に walla。'],
 [186,10,287,'一語だけ消し、残りは保つと伝える','消す範囲を bass で絞ります。'],
 [187,241,2,'予約の変更を尋ねる','mumkin で切り出します。'],
 [188,241,4,'日曜から木曜に替えたい','希望の日を先に言います。'],
 [189,241,10,'木曜の朝10時と確かめる','yibʔa でまとめます。'],
 [190,10,288,'一行直したと報告する','ʕaddilt は私が直した。'],
 [191,10,289,'一行だけ読むか終了するか尋ねる','walla の後に終了の案。'],
 [192,10,290,'ここまでにして感謝する','kifāya kida で終了。']
 ];
 const key='masri.pictures.v1',byLat=lat=>vocab.find(c=>c.lat===lat);
 const noun=i=>byLat(ids[i]), feminine=[1,2,6,8,9,14,15,16,17,18,20,21,24,25,26,27,35];
 const gender=i=>feminine.includes(i)?'di':'da';
 const full=c=>lineWords(c,'compactwords','audio');
 function fieldCue(i){
  const label=['幅8と6の図面','幅6の図面を保管','幅8の図面を送付','二つの録音から選択','二番目の録音の語末','中央の語と前後の語'][i-37];
  const sheet=(x,n)=>'<g transform="translate('+x+' 8)"><rect width="49" height="73" rx="4" fill="#fffaf0"/><path d="M11 28H38V64H11Z" fill="#f1c489"/><path d="M16 30L31 42 22 55 35 60M31 42L37 39M10 19V24M10 22H39M39 19V24" fill="none" stroke="#825236"/><text x="25" y="17" font-size="16" font-weight="bold" text-anchor="middle" stroke="none" fill="#134950">'+n+'</text></g>';
  const wave=(x,y,color)=>'<path transform="translate('+x+' '+y+')" d="M0 0V6M5 -2V8M10 -6V12M15 -10V16M20 -4V10M25 -2V8M30 0V6" stroke="'+color+'" stroke-width="3"/>';
  const row=(y,n,active)=>'<g transform="translate(6 '+y+')"><rect width="108" height="34" rx="8" fill="'+(active?'#ffdf93':'#ecf6f4')+'"/><text x="11" y="23" stroke="none" fill="#173c45" font-size="16" font-weight="bold">'+n+'</text>'+wave(30,14,'#197e7c')+wave(69,14,active?'#be4126':'#197e7c')+'</g>';
  const art=i===37?sheet(6,8)+sheet(65,6):i===38?sheet(36,6)+'<path d="M15 52H105L98 88H22Z" fill="#c99052"/><rect x="45" y="62" width="30" height="10" rx="3" fill="#fff6d3"/>':i===39?sheet(36,8)+'<rect x="16" y="47" width="88" height="42" rx="4" fill="#7dcac2"/><path d="M16 48L60 75 104 48" fill="#dbf4eb"/>':i===40||i===41?row(9,1,false)+row(53,2,i===41):'<rect x="41" y="14" width="38" height="59" rx="6" fill="#ffdf93" stroke="#cc9049"/>'+wave(5,42,'#197e7c')+wave(45,42,'#9b371f')+wave(85,42,'#197e7c')+'<path d="M6 82H114L108 77M114 82L108 87" fill="none"/>';
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+label+'" stroke="#173c45" stroke-width="2" stroke-linecap="round">'+art+'</svg>';
 }
 function pickupCue(i){
  const title=['車を降りる','窓口の前で帰りを尋ねる','木のそばで集合','一語だけ','文の中の一語','二つの発音を比較'][i-43];
  const car='<path d="M9 65V48L21 44 29 26H69L82 43 96 48V65Z" fill="#f2b43c"/><path d="M25 44L32 30H48V44ZM54 30H67L76 44H54Z" fill="#fffdf3"/><circle cx="27" cy="65" r="9" fill="#45636a"/><circle cx="77" cy="65" r="9" fill="#45636a"/>';
  const booth='<path d="M16 80V22H90V80Z" fill="#edbf80"/><path d="M9 27L16 13H90L97 27Z" fill="#b65136"/><rect x="30" y="36" width="46" height="25" fill="#b8e6e5"/><path d="M53 36V61M26 62H80"/>';
  const tree='<path stroke="#87492d" stroke-width="8" d="M60 80V44M60 65L40 42M60 61L80 40"/><g fill="#579553"><circle cx="43" cy="35" r="20"/><circle cx="77" cy="35" r="20"/><circle cx="60" cy="23" r="20"/></g>';
  const arrow='<g fill="none" stroke="#075d59" stroke-width="5"><path d="M9 74H40L31 65M40 74L31 83M111 74H80L89 65M80 74L89 83"/></g>';
  const card=(x,y,on)=>'<rect x="'+x+'" y="'+y+'" width="32" height="34" rx="5" fill="'+(on?'#086862':'#f3d495')+'"/>'+(on?'<path d="M4 17H9L12 10 17 24 22 13 24 17H28" transform="translate('+x+' '+y+')" fill="none" stroke="white"/>':'');
  const row=y=>card(6,y,false)+card(44,y,true)+card(82,y,false);
  const art=i===43?car+'<path d="M106 31V75L98 66M106 75L114 66" stroke="#b0482b" stroke-width="5" fill="none"/>':i===44?booth+'<path d="M68 73H94Q114 73 109 51Q106 41 97 41H84L92 34M84 41L92 48" stroke="#0a6966" stroke-width="5" fill="none"/>':i===45?tree+arrow:i===46?card(44,30,true):i===47?row(30):card(44,4,true)+row(56)+'<text x="87" y="33" fill="#964f27" stroke="none" font-size="30">?</text>';
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" stroke="#173c45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
 }
 function receiptCue(i){
  const title=['図面番号を確認','何の日付か','番号と訂正日','二度目の発話','同じか違うか','二つを再生'][i-49];
  const page='<rect x="9" y="6" width="68" height="83" rx="5" fill="#fff4d8"/><path d="M21 31H54V80H21Z" fill="#efbf7e"/><path d="M27 35L42 49 32 66 48 77M42 49L52 44" fill="none"/>';
  const tag=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="19" font-weight="bold" text-anchor="middle" stroke="none" fill="#143e48">'+t+'</text>';
  const cal='<rect x="50" y="25" width="63" height="60" rx="6" fill="#fffdf6"/><path d="M50 42V30Q50 25 56 25H107Q113 25 113 30V42Z" fill="#ce6545"/><path d="M64 18V32M99 18V32" stroke-width="4"/>';
  const wave=(y,c)=>'<rect x="6" y="'+y+'" width="79" height="34" rx="8" fill="'+c+'"/><path transform="translate(14 '+(y+16)+')" d="M0 -3V3M7 -9V9M14 -5V5M21 -12V12M28 -5V5M35 -8V8M42 -10V10M49 -3V3M56 -7V7M63 -3V3" stroke-width="3"/>';
  const art=i===49?page+tag(53,24,'No. ?')+'<circle cx="86" cy="44" r="20" fill="#b9e8eb" fill-opacity=".7"/><path d="M99 59L114 78" stroke-width="6"/>':i===50?cal+tag(82,69,'1 / 9')+tag(25,57,'?'):i===51?page+tag(49,24,'No. 10')+cal+tag(82,69,'1 / 7')+'<path d="M26 68L46 25 54 29 33 71 25 77Z" fill="#ffba44"/>':wave(7,'#d5eeeb')+wave(53,i===52?'#ffde9d':'#d5eeeb')+(i===52?tag(103,76,'?'):i===53?tag(103,31,'=')+tag(103,77,'≠'):'<path d="M89 71Q115 71 109 46T93 22L100 13M93 22L101 29" stroke-width="4" fill="none"/>');
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" stroke="#173c45" stroke-width="2" stroke-linecap="round">'+art+'</svg>';
 }
 function libraryCue(i){
  const title=['かばんを預ける','ノートを持ち込む','預かり証を受け取る','再生停止','筆記の許可を待つ','書かずに閉じる'][i-55];
  const bag='<path d="M41 34V24Q41 12 56 12H64Q79 12 79 24V34" fill="none" stroke-width="6"/><rect x="18" y="29" width="84" height="51" rx="8" fill="#c07945"/><path d="M30 29V80M90 29V80M18 48H102"/><rect x="53" y="42" width="14" height="12" fill="#ffdc78"/><path d="M6 82H114" stroke-width="4"/>';
  const book='<rect x="20" y="11" width="61" height="75" rx="6" fill="#3a928a"/><path d="M30 11V86M40 28H71V42H40Z" fill="#fff9dd"/>';
  const receipt='<path d="M30 10H93V73L83 68 72 74 62 68 52 74 41 68 30 74Z" fill="#fffbea"/><path d="M42 26H81M42 36H70M42 58H80M42 64H80"/><path d="M39 43H81V53H39Z" fill="#efc468"/><path d="M14 76L29 87H91L106 76" stroke-width="5" fill="none"/>';
  const stop='<rect x="6" y="14" width="108" height="68" rx="11" fill="#143c4b"/><path d="M16 44V52M22 37V59M28 29V67M34 36V60M40 43V53M46 32V64M52 41V55" stroke="#84e4cd" stroke-width="4"/><rect x="66" y="31" width="34" height="34" rx="5" fill="#ff8868" stroke="white"/>';
  const wait='<path d="M13 30H72V86H13Z" fill="#fff9ec"/><path d="M52 65L58 49 94 13 105 24 69 60Z" fill="#ffbd49"/><path d="M58 49L69 60M87 20L98 31"/><text x="37" y="54" text-anchor="middle" fill="#964325" font-size="30" stroke="none">?</text>';
  const art=[bag,book+'<path d="M98 78V20L87 31M98 20L109 31" stroke-width="6" fill="none"/>',receipt,stop,wait,book+'<path d="M21 66H80" stroke="#ffd582" stroke-width="7"/><path d="M95 22V72M88 27V67L95 80 102 67V27Z" fill="#ecae51"/>'][i-55];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" stroke="#173c45" stroke-width="2" stroke-linecap="round">'+art+'</svg>';
 }
 function marginCue(i){
  const title=['画像を再表示','右側を拡大','本文と欄外','読み上げの確認','訂正箇所を質問','訂正後の再確認'][i-61];
  const sheet='<rect x="15" y="11" width="78" height="73" rx="5" fill="#fff0ce"/><path d="M24 25H57M24 38H61M24 51H52M24 64H57" stroke-width="4"/>';
  const again='<path d="M61 50A24 24 0 1 1 68 72M49 36L61 50 74 35" stroke="#ae4726" stroke-width="6" fill="none"/>';
  const note='<path d="M70 38H83" stroke="#ae4726" stroke-width="5"/>';
  const art=[again,note+'<circle cx="77" cy="38" r="23" fill="#74d9eb" fill-opacity=".4"/><path d="M93 55L111 75" stroke-width="8"/>',note+'<rect x="19" y="16" width="46" height="59" fill="none" stroke="#198774" stroke-dasharray="4 3"/><text x="77" y="66" text-anchor="middle" font-size="25">?</text>','<path d="M49 39H59L76 26V68L59 55H49Z" fill="#ecae51"/><path d="M83 37Q93 47 83 57M93 25Q115 47 93 69" fill="none" stroke-width="4"/>','<path d="M49 73L55 55 93 17 105 29 67 67Z" fill="#ecae51"/><path d="M55 55L67 67M86 24L98 36"/><text x="74" y="29" font-size="24">?</text>',again+'<path d="M21 38H65" stroke="#bd3d1d" stroke-width="3"/><path d="M27 45L38 55 56 30" fill="none" stroke="#00816e" stroke-width="5"/>'][i-61];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" stroke="#173c45" stroke-width="2" stroke-linecap="round">'+sheet+art+'</svg>';
 }
 function ledgerCue(i){
  const title=['図面10と写真10','別々の遺物','図面10と写真9','元のメモの扱いを尋ねる','新しいメモだけ','両方を残す'][i-67];
  const card=(x,t,b,ink)=>'<g transform="translate('+x+' 14)"><rect width="48" height="65" rx="5" fill="'+ink+'"/><text x="24" y="19" font-size="12">'+t+'</text><path d="M5 27H43"/><text x="24" y="53" font-size="21">'+b+'</text></g>';
  const draw=card(5,'図面','10','#ffe5a9'),old=card(5,'訂正前','旧','#ffe5a9'),fresh=card(67,'訂正後','新','#a6e7db');
  const art=[draw+card(67,'写真','10','#a6e7db')+'<circle cx="60" cy="50" r="14" fill="white"/><text x="60" y="57" font-size="20">?</text>',card(5,'遺物','7','#ffe5a9')+card(67,'遺物','8','#ffab98')+'<path d="M65 19L55 74" stroke="#a93820" stroke-width="4"/>',draw+card(67,'写真','9','#a6e7db')+'<path d="M29 79V87H91V79" stroke-width="3" fill="none"/>',old+'<text x="85" y="58" font-size="36">?</text>','<g opacity=".4">'+old+'</g>'+fresh+'<path d="M8 19L50 74M8 74L50 19" stroke="#9a391b" stroke-width="4"/>',old+fresh+'<path d="M29 79V87H91V79" stroke-width="3" fill="none"/>'][i-67];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" text-anchor="middle" stroke="#173c45" stroke-width="1.6" fill="#173c45"><g>'+art.replaceAll('<text ','<text stroke="none" ')+'</g></svg>';
 }
 function ticketCue(i){
  const title=['地図に位置を示す','墓と入場券','右か左か','訂正版の写しが必要か','渡す方法は何か','メールか紙か'][i-73];
  const paper=(x,y,c)=>'<g transform="translate('+x+' '+y+')"><rect width="39" height="52" rx="3" fill="'+c+'"/><path d="M7 12H32M7 21H32M7 30H22M16 40l4 4 10-10" fill="none"/></g>';
  const mark='<text x="88" y="62" font-size="32" fill="#914318" stroke="none">?</text>';
  const art=[
   '<path d="M8 24L43 13 78 24 112 13V73L78 84 43 73 8 84Z" fill="#ffdfa0"/><path d="M43 13V73M78 24V84M18 65Q45 32 64 55T103 37" stroke-dasharray="4 3" fill="none"/><path d="M64 55Q37 20 64 17Q91 20 64 55" fill="#cf5d42"/><circle cx="64" cy="31" r="5" fill="white"/>',
   '<path d="M7 70V25H51V70H37V42H22V70Z" fill="#dda65e"/><path d="M62 29H115V41Q104 49 115 57V69H62V57Q73 49 62 41Z" fill="#91ddd0"/>'+mark,
   '<path d="M50 36H26V24L5 47 26 70V58H50Z" fill="#ffc56c"/><path d="M70 36H94V24L115 47 94 70V58H70Z" fill="#91ddd0"/>',
   paper(9,14,'#ffdfab')+paper(26,29,'#91ddd0')+mark,
   paper(5,22,'#91ddd0')+'<path d="M49 48H72L63 40M72 48L63 56" fill="none"/>'+mark,
   '<path d="M5 31H57V67H5Z" fill="#91ddd0"/><path d="M5 31L31 52 57 31" fill="none"/>'+paper(74,23,'#ffdfab')
  ][i-73];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" text-anchor="middle" stroke="#173c45" stroke-linejoin="round" stroke-width="2">'+art+'</svg>';
 }
 function folioCue(i){
  const title=['右の葉','次は左の葉','二つの番号を同じ欄に？','名前を入れるか選ぶ','名前の書き方を聞く','名前欄を空ける'][i-79];
  const ink='#1a4653',sun='#ffd479',mint='#96e0d2';
  const label=(x,y,t)=>'<text stroke="none" fill="'+ink+'" x="'+x+'" y="'+y+'" font-size="17">'+t+'</text>';
  const leaf=x=>'<path fill="'+(x===i?sun:'#fff8e2')+'" d="M60 24Q83 15 110 19V78Q84 74 60 82Z"/><path d="M71 34H99M71 41H99M71 48H95" fill="none"/>';
  const entry='<rect x="6" y="8" width="108" height="80" fill="#fff6da" rx="6"/><circle cx="27" cy="28" r="8" fill="'+mint+'"/><path d="M14 48Q27 26 40 48Z" fill="'+mint+'"/><path d="M45 28H103M45 39H85"/><rect x="16" y="55" width="88" height="24" fill="white" rx="3"/>';
  const pen='<path fill="'+sun+'" d="M37 70L41 57 87 11 97 21 51 67Z"/><path d="M41 57L51 67M79 19L89 29"/>';
  const art=i<81?'<g transform="translate(120 0) scale(-1 1)">'+leaf(80)+'</g>'+leaf(79)+label(i===79?85:35,69,'?'):
   i===81?'<rect x="10" y="32" width="100" height="39" rx="4" fill="'+mint+'"/>'+label(40,57,'7   8')+label(93,57,'?'):
   i===82?entry+label(60,74,'✓  /  ×'):i===83?entry+pen+label(88,74,'?'):entry+'<circle cx="60" cy="49" r="36" fill="none" stroke="#b83b23" stroke-width="5"/><path d="M35 24L85 74" stroke="#b83b23" stroke-width="5"/>';
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" stroke="'+ink+'" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art+'</svg>';
 }
 function photoLogCue(i){
  const title=['遺物5とカメラ','写真はあるが番号欄が空白','6の欄を空けるか','画面で宛先を確認','声に出さない','宛先の確認'][i-85];
  const label=(x,y,t)=>'<text stroke="none" fill="#173e47" x="'+x+'" y="'+y+'" font-size="19">'+t+'</text>';
  const camera='<path d="M10 27H21L26 19H46L51 27H62V60H10Z" fill="#6fd9c4"/><circle cx="36" cy="43" r="12" fill="#fff2d8"/>';
  const form='<rect x="8" y="10" width="104" height="76" rx="7" fill="#ffebc2"/><path d="M8 48H112M43 10V86"/><rect x="52" y="54" width="52" height="25" fill="white" stroke-dasharray="4 3"/>';
  const screen='<rect x="6" y="12" width="108" height="64" rx="5" fill="#d8f4e8"/><path d="M60 76V85M39 85H81"/>';
  const mail='<path d="M16 29H66V61H16Z" fill="#ffdb86"/><path d="M16 29L41 48 66 29" fill="none"/>';
  const art=[camera+label(36,82,'5')+label(89,50,'?'),form+label(25,36,'✓')+label(77,36,'写真')+label(25,74,'#'),form+label(25,36,'5')+label(77,36,'12')+label(25,74,'6')+label(78,74,'?'),screen+mail+label(89,51,'@'),'<path d="M20 39H35L55 23V73L35 57H20Z" fill="#eeb05d"/><path d="M66 33Q81 48 66 63M76 24Q102 48 76 72" fill="none"/><path d="M23 13L95 84" stroke="#bc4320" stroke-width="6"/>',screen+mail+'<path d="M74 44L84 54 102 32" stroke="#0c775e" stroke-width="6" fill="none"/>'][i-85];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art+'</svg>';
 }
 function nightCue(i){
  const title=['真夜中を過ぎて到着','左右二つの扉','閉じた鍵','メール送信の保留','宛先の修正箇所','送信前に再確認'][i-91];
  const mail='<rect x="6" y="20" width="80" height="55" rx="5" fill="#fff4db"/><path d="M7 24L46 51 85 24" fill="none"/>';
  const art=['<rect x="4" y="6" width="112" height="84" rx="10" fill="#163655"/><path d="M31 15Q23 37 49 37A18 18 0 1 1 31 15" fill="#ffdb75"/><circle cx="75" cy="52" r="32" fill="#fef7e4"/><path d="M75 24V52L86 32" fill="none" stroke-width="4"/>','<path d="M7 79V16H44V79ZM76 79V16H113V79Z" fill="#79cbe8"/><circle cx="36" cy="51" r="3"/><circle cx="84" cy="51" r="3"/><text x="60" y="58" font-size="25">?</text>','<path d="M34 48V33A26 26 0 0 1 86 33V48" fill="none" stroke-width="8"/><rect x="21" y="40" width="78" height="47" rx="6" fill="#ffce70"/><circle cx="60" cy="59" r="5"/><path d="M60 60V74" stroke-width="4"/>',mail+'<circle cx="88" cy="60" r="26" fill="#ff957d"/><path d="M80 45V74M96 45V74" stroke-width="8"/>',mail+'<path d="M46 69L96 19 109 32 59 82 39 88Z" fill="#ffce70"/><path d="M46 69L59 82"/>',mail+'<circle cx="81" cy="48" r="24" fill="#95e7cb"/><path d="M67 47L77 57 94 39M98 65L115 82" stroke-width="5" fill="none"/>'];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-91]+'</svg>';
 }
 function sideCue(i){
  const title=['同じ番号の画像2枚','最初の画像の表裏','数字の前の文字','メモだけ','録音も追加','録音の送付を取りやめる'][i-97];
  const sheet='<rect x="12" y="9" width="61" height="78" rx="4" fill="#ffedc5"/><path d="M22 22H62M22 31H62M22 40H47"/>';
  const rec='<rect x="10" y="10" width="85" height="75" rx="15" fill="#174951"/><path d="M19 48H27L32 32 38 61 45 22 53 73 60 32 67 57 72 48H84" stroke="#99ecd7" fill="none" stroke-width="4"/>';
  const art=[sheet+'<text x="42" y="70">12v</text><path d="M62 17H112V91H62Z" fill="#b8e9de"/><text x="87" y="70">12r</text>',sheet+'<text x="42" y="71">1</text><path d="M82 27Q122 48 82 71L95 73M82 71L84 56" fill="none" stroke-width="4"/><text x="96" y="22">?</text>','<rect x="8" y="25" width="42" height="46" stroke-dasharray="4 4" fill="#ffe0ac"/><text x="29" y="56">r</text><text x="80" y="56">12 ?</text>',sheet+'<circle cx="88" cy="63" r="23" fill="#94e4ce"/><text x="88" y="71">1</text>',rec+'<circle cx="91" cy="67" r="23" fill="#ffdb75"/><path d="M91 54V80M78 67H104" stroke-width="5"/>',rec+'<circle cx="91" cy="67" r="23" fill="#ff977b"/><path d="M80 56L102 78M80 78L102 56" stroke-width="5"/>'];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" font-size="21" fill="#173e47" stroke="#173e47" stroke-width="1.5" text-anchor="middle" stroke-linejoin="round">'+art[i-97]+'</svg>';
 }
 function logCue(i){
  const title=['7番はどの面？','番号の取り違え','表8と裏7','名前を外す','送る前に外す','写しは無記名'][i-103];
  const sides='<path d="M5 26L40 13 54 35 44 61 12 53ZM115 26L80 13 66 35 76 61 108 53Z" fill="#eba568"/><path d="M17 28L28 47M25 25L36 44M33 22L44 41" stroke-width="3"/>';
  const sheet='<rect x="10" y="12" width="61" height="76" rx="5" fill="#fff1d0"/><path d="M20 55H61M20 64H61M20 73H45"/>';
  const tag='<rect x="17" y="20" width="46" height="24" rx="4" fill="#96ddcb"/><circle cx="27" cy="28" r="3"/><path d="M21 39Q26 27 33 39M38 32H55"/>';
  const art=[sides+'<text x="60" y="86">7 ?</text>','<text x="20" y="25">7</text><text x="100" y="25">8</text><path d="M20 32L97 73M82 75L97 73 91 58" stroke="#a64226" fill="none" stroke-width="5"/><path d="M100 32L23 73M38 75L23 73 29 58" fill="none" stroke-width="5"/>',sides+'<text x="30" y="86">8</text><text x="90" y="86">7</text>',sheet+tag+'<path d="M70 32H110L98 21M110 32L98 43" fill="none" stroke-width="4"/>',sheet+tag+'<path d="M15 44L62 19" stroke="#b73729" stroke-width="5"/><path d="M56 63L114 40 96 88 85 67Z" fill="#94d6eb"/><path d="M85 67L114 40"/>','<g transform="translate(29 -8)">'+sheet+tag+'</g>'+sheet+'<rect x="17" y="20" width="46" height="24" fill="none" stroke-dasharray="4 4"/><path d="M76 65L89 78 113 48" fill="none" stroke="#11745a" stroke-width="6"/>'];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" font-size="21" fill="#173e47" stroke="#173e47" stroke-width="1.5" text-anchor="middle" stroke-linejoin="round">'+art[i-103]+'</svg>';
 }
 function trainCue(i){
  const title=['二つの乗車駅候補','途中で停まる列車','乗車と降車','名前欄は空白','一枚を二人で読む','送信前の見直し','乗り込む','降りる'][i-109];
  const train='<rect x="33" y="9" width="78" height="68" rx="9" fill="#74c8c0"/><path d="M41 77V22H73V77Z" fill="#ffefcf"/><path d="M81 22H103V45H81Z" fill="#1c4f59"/><circle cx="51" cy="81" r="6"/><circle cx="96" cy="81" r="6"/>';
  const paper='<rect x="27" y="8" width="64" height="79" rx="4" fill="#fff1d0"/><path d="M37 49H79M37 58H79M37 67H65"/>';
  const arrow='<path d="M6 49H60L47 36M60 49L47 62" stroke="#b13d21" stroke-width="6" fill="none"/>';
  const art=['<rect x="5" y="23" width="110" height="52" rx="8" fill="#fff1d0"/><text x="60" y="57">A　?　B</text>',train+'<circle cx="26" cy="53" r="23" fill="#ffe095"/><path d="M18 41V65M34 41V65" stroke-width="7"/>',train+arrow+'<path d="M65 68H116L105 57M116 68L105 79" fill="none" stroke-width="5"/>',paper+'<rect x="36" y="20" width="44" height="18" stroke-dasharray="4 4" fill="none"/>',paper+'<g fill="#78cbbf"><circle cx="17" cy="33" r="12"/><path d="M5 80V58Q17 39 29 58V80Z"/></g><g fill="#f6b258"><circle cx="103" cy="33" r="12"/><path d="M91 80V58Q103 39 115 58V80Z"/></g>',paper+'<circle cx="67" cy="36" r="25" fill="#9ddfd2"/><path d="M54 35L65 45 82 26M85 54L108 77" fill="none" stroke-width="5"/>',train+arrow,train+'<g transform="translate(66 0) scale(-1 1)">'+arrow+'</g>'];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" font-size="20" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-109]+'</svg>';
 }
 function shelfCue(i){
  const title=['今の番号は？','古い台帳と今の台帳','7を9に直す','写しのどこ？','一行だけ選ぶ','一行を除いて送る','旧番号7','現番号9'][i-115];
  const label=(x,y,str)=>'<text x="'+x+'" y="'+y+'" stroke="none" font-size="23" font-weight="bold">'+str+'</text>';
  const book=(x,old,n)=>'<g transform="translate('+x+' 10)"><rect width="46" height="72" rx="5" fill="'+(old?'#f7bb88':'#82dfce')+'"/><path d="M8 1V71"/>'+label(27,28,old?'旧':'現')+label(27,58,n)+'</g>';
  const paper='<rect x="12" y="6" width="73" height="84" rx="5" fill="#fff2d3"/><path d="M22 20H73M22 30H73M22 68H73M22 78H57"/><rect x="19" y="39" width="59" height="20" stroke-dasharray="4 3" fill="#ffc382"/>';
  const art=[book(37,false,'?'),book(3,true,7)+book(71,false,9)+label(60,56,'?'),book(2,true,7)+book(72,false,9)+'<path stroke="#ac392c" stroke-width="4" d="M18 73L39 46M49 54H69L61 46M69 54L61 62" fill="none"/>',paper+label(98,57,'?'),paper+'<path d="M93 39H103V59H93M26 49H70" fill="none" stroke-width="4"/>',paper+'<path d="M21 40L76 58M21 58L76 40" stroke="#aa3522" stroke-width="4"/><path d="M87 15L118 23 94 38 98 26Z" fill="#82dfce"/>',book(37,true,7),book(37,false,9)];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-115]+'</svg>';
 }
 function depthCue(i){
  const title=['撮影の主対象は？','4番はどちら？','手前4と奥6','修正後の写し','残りの送付を確認','送信を保留','手前を選ぶ','奥を選ぶ'][i-121];
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" stroke="none" font-size="19" font-weight="bold">'+t+'</text>';
  const frame='<path d="M25 4H95L116 76H4Z" fill="#ffe3b9"/><path d="M12 48H108M60 4V76" stroke="#d0ac80"/><rect x="47" y="79" width="26" height="15" rx="3" fill="#89cabe"/><circle cx="60" cy="86" r="5" fill="white"/>';
  const pair=frame+'<path d="M61 18L84 10 89 26 72 37Z" fill="#ac5738"/><path d="M17 49L55 43 47 65 29 70Z" fill="#ac5738"/>';
  const paper='<rect x="16" y="6" width="68" height="84" rx="6" fill="#fff5dc"/><path d="M26 21H73M26 30H73M26 61H73M26 70H59"/><path d="M27 46H72" stroke="#b34327" stroke-dasharray="5 5"/>';
  const ring=(x,y)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="24" ry="17" stroke-width="5" stroke="#07555d" fill="none"/>';
  const art=[pair+label(39,32,'?'),pair+label(80,64,'4 ?'),pair+label(36,30,'6')+label(82,65,'4'),paper+'<circle cx="85" cy="57" r="22" fill="#86d8c5"/><path d="M73 57L82 66 98 47" fill="none" stroke-width="5"/>',paper+'<path d="M55 45L113 19 95 72 82 49Z" fill="#95dbce"/>'+label(96,88,'?'),paper+'<circle cx="81" cy="50" r="26" fill="#ffc289"/><path d="M72 37V63M90 37V63" stroke-width="7"/>',pair+ring(37,56),pair+ring(75,23)];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-121]+'</svg>';
 }
 function gateCue(i){
  const title=['入口か出口か','外から入口へ？','到着したら電話','次回の写し','二人で読む？','再提示しない','建物に入る','建物を出る'][i-127];
  const gate=(x,out)=>'<g transform="translate('+x+' 0)"><path d="M2 55V19L24 5 46 19V55Z" fill="#f4c988"/><path d="M9 55V24H39V55Z" fill="#fffcf2"/><path d="M24 83V32M15 42L24 32 33 42" transform="'+(out?'translate(0 115) scale(1 -1)':'translate(0 0)')+'" fill="none" stroke="'+(out?'#b74222':'#087363')+'" stroke-width="6" stroke-linecap="round"/></g>';
  const mark='<text x="60" y="57" font-size="25" stroke="none">?</text>';
  const person='<circle cx="15" cy="55" r="10" fill="#83d9cb"/><path d="M3 88Q15 41 27 88Z" fill="#83d9cb"/>';
  const sheet='<rect x="28" y="7" width="64" height="78" rx="5" fill="#fff5dc"/><path d="M38 21H80M38 30H80M38 39H65"/>';
  const art=[gate(1,false)+mark+gate(71,true),person+mark+gate(69,false),'<path d="M4 69V49L16 43 28 22H57L70 44 79 49V69Z" fill="#80d8c8"/><circle cx="21" cy="70" r="9"/><circle cx="60" cy="70" r="9"/><rect x="76" y="17" width="35" height="64" rx="6" fill="#ffd388"/><path d="M81 25H106V68H81Z" fill="white"/><circle cx="94" cy="74" r="2"/>',sheet+'<path d="M47 61H109L96 48M109 61L96 74" fill="none" stroke-width="6" stroke="#087363"/>',sheet+person+'<g transform="translate(90 0)">'+person+'</g>'+mark,sheet+'<circle cx="60" cy="51" r="32" stroke="#af3924" stroke-width="6" fill="none"/><path d="M37 28L83 74" stroke="#af3924" stroke-width="6"/>',gate(36,false),gate(36,true)];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-127]+'</svg>';
 }
 function numberCue(i){
  const title=['受付票を探す','写本の番号','電話の照会','読み手を選ぶ','聞くだけ','相手に読み聞かせる','受付票の5','写本の9'][i-133];
  const number=t=>'<text x="60" y="62" font-weight="bold" font-size="32" stroke="none">'+t+'</text>';
  const ticket='<path d="M29 8H91V86L80 78 70 86 60 78 50 86 40 78 29 86Z" fill="#e7f6ed"/><path d="M38 20H82M38 26H71"/>';
  const book='<rect x="20" y="9" width="77" height="78" rx="7" fill="#efb474"/><path d="M32 9V87M40 20H88M40 75H88"/>';
  const people='<circle cx="20" cy="50" r="10" fill="#83d9cb"/><circle cx="99" cy="50" r="10" fill="#efb474"/><path d="M4 86Q20 39 36 86Z" fill="#83d9cb"/><path d="M83 86Q99 39 115 86Z" fill="#efb474"/>';
  const ear='<path d="M37 39C30 1 89 1 85 41Q84 52 71 63T60 79Q41 92 40 69M49 36C45 13 81 24 69 42L56 54" stroke-width="7" fill="none"/>';
  const art=[ticket+number('?'),book+number('?'),'<rect x="35" y="5" width="50" height="86" rx="8" fill="#83d9cb"/><rect x="40" y="16" width="40" height="60" fill="white"/><circle cx="60" cy="83" r="2"/>'+number('?'),people+number('?')+'<path d="M23 20H97M34 9L23 20 34 31M86 9L97 20 86 31" fill="none" stroke-width="4"/>',ear,people+'<path d="M37 40Q48 50 37 60M47 33Q64 50 47 67M58 26Q81 50 58 74" fill="none" stroke-width="4"/>',ticket+number('5'),book+number('9')];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-133]+'</svg>';
 }
 function detailCue(i){
  const title=['写真7の全景','印の位置','二枚とも4番？','一行ずつか最後までか','ここで停止','続けるか終えるか','破片全体','山形の印だけ'][i-139];
  const label=t=>'<text x="60" y="60" font-size="29" stroke="none" font-weight="bold">'+t+'</text>';
  const whole='<rect x="3" y="4" width="114" height="88" rx="7" fill="#f9e2bd"/><path d="M12 25Q52 35 98 11L110 55 75 85 35 76Z" fill="#ac5031"/><path d="M16 33Q52 44 101 19M74 42L82 36 90 42M74 50L82 44 90 50" stroke="#ffefcf" stroke-width="3" fill="none"/>';
  const zoom='<rect x="4" y="4" width="112" height="88" rx="7" fill="#ac5031"/><path d="M26 47L60 20 94 47M26 77L60 50 94 77" fill="none" stroke="#ffefcf" stroke-width="9"/>';
  const page='<rect x="21" y="4" width="78" height="88" rx="6" fill="#fff6e3"/><path d="M31 19H87M31 30H78M31 41H84M31 52H70M31 63H85M31 74H65" stroke-width="3"/>';
  const art=[whole+'<circle cx="51" cy="50" r="19" fill="white"/>'+label('7').replace('60" y','51" y'),whole+'<circle cx="82" cy="43" r="18" fill="none" stroke-width="4" stroke="#02816d"/>','<g transform="scale(.49)">'+whole+'</g><g transform="translate(60 0) scale(.49)">'+zoom+'</g><g transform="translate(0 23)">'+label('4?')+'</g>',page+'<path d="M108 12V83M100 73L108 83 116 73M8 15V30M8 44V59" stroke="#087663" fill="none" stroke-width="5"/>',page+'<circle cx="85" cy="42" r="18" fill="#a73624"/><path d="M80 33V51M90 33V51" stroke="white" stroke-width="6"/>',page+'<rect x="16" y="22" width="88" height="50" fill="#8bdcca" rx="5"/>'+label('▶ ? ■'),whole,zoom];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+title+'" fill="#173e47" stroke="#173e47" stroke-width="2" text-anchor="middle" stroke-linejoin="round">'+art[i-139]+'</svg>';
 }
 function timeCue(i){
  const name=['集合場所','車の出発','集合と出発','同じ行','前の行','途中と行頭','3時15分','3時半'][i-145];
  const dial=(half,x,scale)=>'<g transform="translate('+x+' 48) scale('+scale+')"><circle r="41" fill="#fff7dd"/>'+Array.from({length:12},(_,n)=>'<path d="M0 -36V-32" transform="rotate('+n*30+')"/>').join('')+'<path d="M0 0V-19" stroke-width="6" transform="rotate('+(half?105:97.5)+')"/><path d="M0 0V-30" stroke-width="4" stroke="#b03c20" transform="rotate('+(half?180:90)+')"/><circle r="3"/></g>';
  const page='<rect x="10" y="7" width="100" height="82" rx="6" fill="#fff5dc"/><path d="M23 25H97M23 45H97M23 65H97" stroke="#9c8a69" stroke-width="4"/>';
  const art=['<circle cx="25" cy="30" r="11"/><circle cx="58" cy="30" r="11"/><path d="M9 72Q25 16 41 72M42 72Q58 16 74 72" fill="#63bdaa"/><text x="78" y="66" font-size="46">?</text>','<path d="M8 71V49L23 43 36 25H68L80 44 103 50V71Z" fill="#82cebf"/><circle cx="27" cy="71" r="10"/><circle cx="82" cy="71" r="10"/><text x="83" y="37" font-size="32">?</text>',dial(false,30,.67)+dial(true,90,.67),page+'<path d="M24 45H95L83 35M95 45L83 55"/>',page+'<path d="M51 58V25L40 36M51 25L62 36"/>',page+'<circle cx="52" cy="45" r="6"/><circle cx="96" cy="45" r="6"/>',dial(false,60,1),dial(true,60,1)];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="#173e47" stroke="#173e47" stroke-width="2" stroke-linecap="round"><g '+(i>=148&&i<=150?'stroke="#007565" stroke-width="5"':'')+'>'+art[i-145]+'</g></svg>';
 }
 function statusCue(i){
  const name=['承認はまだ？','再照会','撮影も？','どちらから？','この語も？','次の語から','申請を受領','審査中','閲覧可'][i-151];
  const paper='<rect x="23" y="9" width="66" height="76" rx="4" fill="#fff4cd"/><path d="M34 23H71M34 35H65"/>';
  const words='<path d="M12 53H47M70 53H105" stroke-width="9"/>';
  const mark='<text x="87" y="40" font-size="35" fill="#a34120" stroke="none">?</text>';
  const yes='<path d="M41 57L53 69 78 44" stroke="#007064" stroke-width="7"/>';
  const art=[paper+yes+mark,paper+'<text x="39" y="72" font-size="35">5</text><path d="M72 74C109 75 109 23 74 24L85 14M74 24L85 34"/>','<path d="M13 79V35H31L39 23H63L71 35H85V79Z" fill="#8dd8cb"/><circle cx="49" cy="56" r="15" fill="white"/>'+mark,words+'<path d="M60 20L30 38M60 20L88 38" stroke="#b35420"/>',words+'<circle cx="87" cy="53" r="25" stroke="#007064"/>',words+'<path d="M75 40L99 66M75 66L99 40" stroke="#b35420"/><path d="M30 20V38L19 27M30 38L41 27" stroke="#007064"/>',paper+'<path d="M10 55H39L46 65H73L80 55H110V86H10Z" fill="#8dd8cb"/>',paper+'<circle cx="62" cy="45" r="23" fill="#d8f5ff" fill-opacity=".7"/><path d="M79 62L104 86" stroke-width="8"/>','<path d="M60 84Q31 69 8 78V19Q35 12 60 25Q85 12 112 19V78Q89 69 60 84V25" fill="#fff4cd"/>'+yes];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#173e47" stroke-width="3" stroke-linecap="round">'+art[i-151]+'</svg>';
 }
 function sourceCue(i){
  const name=['再撮影','同じ角度','拡大元','末尾から戻る','今回は保留','次へ進む','写真7から拡大','別角度の接写'][i-157];
  const camera='<path d="M7 65V30H19L25 23H40L46 30H55V65Z" fill="#8ed7cf"/><circle cx="31" cy="47" r="12" fill="#fff9dc"/>';
  const frame='<rect x="71" y="21" width="42" height="52" rx="4" fill="#fff0d0"/><path d="M76 52L89 35 106 55" stroke="#a34920" stroke-width="5"/>';
  const seven='<rect x="6" y="26" width="38" height="43" fill="#fff0d0"/><text x="17" y="57" stroke="none" fill="#183844" font-size="28">7</text>';
  const paper='<rect x="14" y="8" width="92" height="80" rx="7" fill="#fff0d0"/><path d="M28 26H91M28 47H91M28 68H91" stroke="#baa790" stroke-width="6"/><circle cx="60" cy="47" r="8" fill="#ad4823"/>';
  const crop=seven+'<path d="M48 47H68L59 38M68 47L59 56"/>'+frame;
  const angle='<g transform="translate(-2 16) rotate(-22 31 47)">'+camera+'</g><path d="M55 53L68 39 58 40M68 39V49"/>'+frame;
  const art=[camera+frame+'<path d="M23 14Q59 -8 93 14L81 14M93 14L88 5"/>',camera+frame+'<path d="M57 47H69M59 36L69 27M59 59L69 68"/>',crop,paper+'<path d="M31 68Q8 46 47 46L38 38M47 46L38 54"/>',paper+'<path d="M48 33V61M72 33V61" stroke-width="6"/>',paper+'<path d="M47 47H21L31 37M21 47L31 57"/>',crop,angle];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#183844" stroke-width="3" stroke-linecap="round">'+art[i-157]+'</svg>';
 }
 function hillCue(i){
  const name=['車で上がる','店の中と外','上の薬局の前','保留語に戻るか終了','保留のまま','手帳を閉じる','坂の下','坂の上'][i-163];
  const slope='<path d="M4 80H37L82 35H116V92H4Z" fill="#efcf96"/>';
  const pin=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M0 0Q-22 -29 0 -29Q22 -29 0 0Z" fill="#b0442a"/><circle cy="-18" r="5" stroke="none" fill="white"/></g>';
  const shop='<path d="M8 74V33L36 12 65 33V74Z" fill="#fbebc5"/><path d="M25 74V40H48V74" fill="#b7e0cd"/>';
  const note='<rect x="23" y="7" width="74" height="82" rx="5" fill="#fff0d0"/><path d="M34 26H84M34 47H84M34 68H84" stroke="#b79b81" stroke-width="5"/><circle cx="60" cy="47" r="7" fill="#b0442a"/>';
  const art=[slope+'<path d="M4 71V58L12 55 18 44H36L43 56 51 58V71Z" fill="#71c7bb"/><circle cx="15" cy="72" r="6" fill="white"/><circle cx="40" cy="72" r="6" fill="white"/><path d="M53 46L88 11H71M88 11V28"/>',shop+pin(36,70)+pin(92,70),slope+pin(86,34)+'<g transform="translate(92 4) scale(.4)">'+shop+'</g>',note+'<path d="M29 73Q7 47 47 47L37 37M47 47L37 57"/><rect x="76" y="35" width="24" height="24" fill="#86cabc"/>',note+'<path d="M46 34V60M74 34V60" stroke-width="6"/>','<rect x="26" y="8" width="68" height="80" rx="6" fill="#89cbbd"/><path d="M40 9V87M52 45L63 56 82 31" stroke-width="5"/>',slope+pin(20,79),slope+pin(98,34)];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#173e47" stroke-width="3" stroke-linecap="round">'+art[i-163]+'</svg>';
 }
 function dateCue(i){
  const name=['土曜はまだ仮','電話の時刻','日曜9時','前回のページ','前回か白紙か','話したいこと','土曜','日曜'][i-169];
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" stroke="none" fill="#173e47" font-size="23" font-weight="bold">'+t+'</text>';
  const cal=(t,ok)=>'<rect x="17" y="13" width="86" height="72" rx="8" fill="#fff7df"/><path d="M17 34H103V21Q103 13 95 13H25Q17 13 17 21Z" fill="'+(ok?'#6abbac':'#f3b45f')+'"/><path d="M36 6V21M84 6V21"/>'+label(60,68,t);
  const page='<rect x="6" y="14" width="47" height="67" rx="5" fill="#ffeece"/><path d="M15 32H44M15 45H44M15 58H35"/>';
  const art=[cal('土 ？',false),'<path d="M15 10L36 14 38 34 27 40Q36 60 53 65L61 54 81 60 79 81Q30 91 10 34Z" fill="#71c7bb"/><circle cx="85" cy="30" r="24" fill="#fff7df"/>'+label(85,39,'？'),cal('日 9時',true),page+'<path d="M104 71Q108 35 66 35L79 23M66 35L79 47"/>',page+'<rect x="68" y="14" width="47" height="67" rx="5" fill="white"/>'+label(60,55,'？'),'<path d="M17 13H102Q110 13 110 22V59Q110 67 101 67H52L30 84V67H17Q9 67 9 58V22Q9 13 17 13Z" fill="#93d6c9"/>'+label(60,49,'？'),cal('土',false),cal('日',true)];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#173e47" stroke-linecap="round" stroke-width="3">'+art[i-169]+'</svg>';
 }
 function bearingCue(i){
  const name=['写真10の撮影方向','何の左','物差しの左右','会話だけ','メモのみ','研究用の録音','北向き','物差しの左'][i-175];
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" stroke="none" fill="#173e47" font-size="21" font-weight="bold">'+t+'</text>';
  const photo='<rect x="6" y="9" width="108" height="78" rx="5" fill="#fff1d5"/>';
  const rule='<path fill="#edbd74" d="M51 20H69V76H51ZM51 33H61M51 45H57M51 57H61M51 69H57"/>';
  const mark='<circle cx="27" cy="48" r="8" fill="#ba4526"/>';
  const mic='<rect x="48" y="6" width="24" height="50" rx="12" fill="#63baad"/><path d="M36 36V46A24 24 0 0 0 84 46V36M60 70V88M45 88H75"/>';
  const art=[photo+label(27,34,'10')+'<rect x="42" y="57" width="36" height="20" rx="4" fill="#87ccc1"/><circle cx="60" cy="67" r="7"/>'+label(60,43,'？'),photo+mark+label(70,55,'？'),photo+rule+label(27,55,'？')+label(93,55,'？'),'<path d="M7 10H75V50H40L21 63V50H7Z" fill="#8acebf"/><path d="M48 37H112V76H98V88L79 76H48Z" fill="#ffdf9a"/>','<rect x="22" y="6" width="68" height="84" rx="5" fill="#fff1d5"/><path d="M32 26H77M32 42H71M32 58H59"/><path d="M55 76L57 62 98 21 108 31 67 72Z" fill="#eec15f"/>',mic+label(100,60,'？'),label(60,22,'N')+'<path d="M60 29L82 81 60 71 38 81Z" fill="#6dc1af"/>',photo+rule+mark];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#173e47" stroke-linecap="round" stroke-width="3">'+art[i-175]+'</svg>';
 }
 function saqqaraCue(i){
  const name=['降車地点を尋ねる','門か木か','四角と星','メモの読み上げ','書き換えか削除か','一語だけ消す','四角と門','星と木'][i-181];
  const q='<text x="60" y="58" text-anchor="middle" stroke="none" fill="#173e47" font-size="26" font-weight="bold">？</text>';
  const road='<path d="M4 73H116" stroke="#e6cb9c" stroke-width="25"/><path d="M4 73H116" stroke="white" stroke-dasharray="5 5"/>';
  const gate='<path d="M9 51V10H49V51H38V29Q29 18 20 29V51Z" fill="#da9e6d"/>';
  const tree='<path d="M90 52V19" stroke-width="6"/><path d="M90 7Q68 8 69 28Q72 41 90 34Q104 42 111 28Q114 8 90 7Z" fill="#82bf88"/>';
  const square='<rect x="18" y="62" width="22" height="22" fill="#3587bd"/>';
  const star='<path d="M90 55L95 66 107 68 98 76 100 88 90 82 79 88 81 76 73 68 85 66Z" fill="#f3b32f"/>';
  const note='<rect x="22" y="7" width="76" height="82" rx="5" fill="#fff1d5"/><path d="M31 26H86M31 47H46M74 47H86M31 68H86"/>';
  const art=[road+square+'<path d="M30 12V46L21 36M30 46L39 36"/><g transform="translate(20 -14)">'+q+'</g>',road+gate+tree+q,road+gate+tree+square+star,note+'<path d="M43 41H51L64 31V61L51 52H43Z" fill="#6dc1af"/><path d="M71 36Q80 45 71 55M78 30Q93 45 78 61"/>',note+q+'<path d="M6 81L7 68 33 42 43 52 17 78Z" fill="#ffca68"/><path d="M76 62L97 41 114 58 93 79H87Z" fill="#95c9ca"/>',note+'<path d="M52 39L68 55M52 55L68 39" stroke="#ae371f" stroke-width="5"/>',road+gate+square,road+tree+star];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#173e47" stroke-linecap="round" stroke-width="3">'+art[i-181]+'</svg>';
 }
 function rescheduleCue(i){
  const name=['日時の変更','日曜を木曜に','木曜10時の確認','直した行','読むか終了か','手帳を閉じる','日曜9時','木曜10時'][i-187];
  const label=t=>'<text x="60" y="65" text-anchor="middle" stroke="none" fill="#173e47" font-size="21" font-weight="bold">'+t+'</text>';
  const cal=(t,col)=>'<rect x="9" y="13" width="102" height="72" rx="8" fill="#fff7df"/><path d="M9 34H111V21Q111 13 103 13H17Q9 13 9 21Z" fill="'+col+'"/><path d="M36 6V21M84 6V21"/>'+label(t);
  const page='<rect x="16" y="7" width="88" height="82" rx="5" fill="#fff7df"/><path d="M28 20H92M28 32H85M28 76H80"/>';
  const art=[cal('変更？','#ffd079'),cal('日　木','#ffd079')+'<path d="M31 45L53 69" stroke="#a04030"/><circle cx="81" cy="57" r="18" stroke="#13816d"/>',cal('木 10時？','#68c4ad'),page+'<path d="M27 55H91" stroke-width="12" stroke="#85cbaa"/><path d="M39 54L46 61 64 43"/>',page+label('一行？'),'<rect x="27" y="10" width="66" height="75" rx="6" fill="#46847f"/><path d="M38 10V85M65 10V50L72 45 79 50V10" fill="#f3ce86"/>',cal('日 9時','#ffd079'),cal('木 10時','#68c4ad')];
  return '<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+name+'" fill="none" stroke="#173e47" stroke-linecap="round" stroke-width="3">'+art[i-187]+'</svg>';
 }
 const face=i=>i>=187&&i<=192?rescheduleCue(i):i>=181&&i<=186?saqqaraCue(i):i>=175&&i<=180?bearingCue(i):i>=169&&i<=174?dateCue(i):i>=163&&i<=168?hillCue(i):i>=157&&i<=162?sourceCue(i):i>=151&&i<=156?statusCue(i):i>=145&&i<=150?timeCue(i):i>=139&&i<=144?detailCue(i):i>=133&&i<=138?numberCue(i):i>=127&&i<=132?gateCue(i):i>=121&&i<=126?depthCue(i):i>=115&&i<=120?shelfCue(i):i>=109&&i<=114?trainCue(i):i>=103&&i<=108?logCue(i):i>=97&&i<=102?sideCue(i):i>=91&&i<=96?nightCue(i):i>=85&&i<=90?photoLogCue(i):i>=79&&i<=84?folioCue(i):i>=73&&i<=78?ticketCue(i):i>=67&&i<=72?ledgerCue(i):i>=61&&i<=66?marginCue(i):i>=55&&i<=60?libraryCue(i):i>=49&&i<=54?receiptCue(i):i>=43&&i<=48?pickupCue(i):i>=37&&i<=42?fieldCue(i):i===36?'<svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="印影の残る粘土の小片"><path d="M10 43L30 15 76 9 110 33 97 69 46 85 16 69Z" fill="#ce8052" stroke="#5f3926" stroke-width="3"/><g fill="none" stroke="#7b3925" stroke-width="4"><ellipse cx="53" cy="43" rx="25" ry="22"/><path d="M33 45Q53 13 69 45L43 57 38 35M77 51l23-14M74 60l23-15"/></g></svg>':draw(ids[i],noun(i).ja), sound=c=>'<div class="pgSound">'+pacePlay(c.lat,'聞く')+'</div>';
 const tile=(a,v,t,cl='',attrs='')=>`<button type="button" data-act="picture" data-op="${a}" data-v="${v}" class="pgBtn ${cl}" ${attrs}>${t}</button>`;
 const thumb=i=>`<span class="pgThumb">${face(i)}</span>`;
 const bare=i=>ar(esc(noun(i).ar));
 const entry=(i,m)=>m===9?phrase(tasks[i][1],tasks[i][2]):noun(i);
 const artIndex=(i,m)=>m===9?tasks[i][0]:i;
 const eligible=i=>![5,29,31,32,33].includes(i);
 const pickMode=(d,m)=>m===9?tasks.map((_,i)=>i):ids.map((_,i)=>i).filter(i=>(d===6||Math.floor(i/6)===d)&&(m!==8||eligible(i)));
 let deck=6,r=null,log={},canSave=true;
 try{log=JSON.parse(localStorage.getItem(key)||'{}')||{};if(typeof log!=='object'||Array.isArray(log))log={}}catch{canSave=false}
 const saveLog=()=>{try{localStorage.setItem(key,JSON.stringify(log))}catch{canSave=false}};
 const weak=()=>ids.map((_,i)=>i).filter(i=>log[ids[i]]===-1);
 const count=()=>ids.filter(id=>log[id]>0).length;
 const cues=["頂点から斜面を下り、haram の最後は唇を閉じて m。","細い塔の中ほどで一拍止め、misalla の ll をしっかり保つ。","四角いレンガの長い辺を指でなぞり、ṭūba の ū を伸ばす。","石の角を三つたどって ḥa・ga・r。最後は舌先だけを当てる。","棺の両端に t を一つずつ置き、間を ā と ū でつなぐ。","壺の細い口で ḫ、ふくらみで za、底で息だけの f。","屋根の下の長い窓に合わせ、kinīsa の ī を伸ばす。","長い囲いの壁を端から端へ。dēr の ē は一息で。","額の縦辺を ī、光輪の丸を ū に見立てる。","写本の左右のページに ṭ が一つずつ。間の ū を長く読む。","インクを一滴落として ḥi、ペン先を上げる間に b・r。","ペン先で点を打つように声門を閉じてから ʔalam。","線路の継ぎ目で ʔ、重い車輪で ṭ、最後は r だけ。","バスの長い車体を指でたどって utubīs の ī を伸ばす。","前輪で喉を狭めて ʕa、後輪まで gala と転がす。","滑走路で ṭay、離陸で yā を伸ばし、着陸で ra。","切符の左半券で taz、切り取り線を越えて kara。","地図の折り目を開きながら ḫa・rī・ṭa。真ん中を長く。","レンズの輪を大きく描き、最初の kā を伸ばす。","マイクの丸い先に向かって fōn。最後の n で止める。","電池の二つの極を ṭ・ṭ に見立て、中ほどで一拍止める。","左右二つのイヤホンで mm、コードの分かれ目で ʕ。","表紙を開くと kaš、次のページで kūl。k が二度出る。","画面の丸いボタンをなぞって mō、指を滑らせて bāyl。","枝の分かれ目で ḫ の息を出して naḫ・la。","大きな帆が風を受ける間、falūka の ū を伸ばす。","島を囲む水面を長くなぞって gizīra の ī。","太陽の光を š で広げて、最後は m と s。指す時は di。","三日月の先で一度声を切り、ʔamar の ʔ を作る。","尾びれを一振りして samak。最後は k で止める。","丸いパンを広げるように ʕē を伸ばし、š で息を抜く。","丸い実を二つ思い描き、ṭa と ṭim の二つの ṭ を結ぶ。","バナナの弧に沿って mō を長く、最後は z だけ。","房の上で喉を狭めて ʕi、最後の一粒で唇を閉じて b。","湯気を š、グラスの縦の長さを ā に見立てる。","卵の丸みに沿って bē、殻を割る位置で強い ḍa。"];
 const footer=()=>`<p class="pgNote">調査者の言葉もすべてカイロ口語です。ノビーン語の回答やコプト語典礼文は含みません。絵と会話は練習用の作例です。${canSave?'成績はこのブラウザ内だけに保存します。':'この端末では成績を保存できません。'}</p>`;
 function menu(){
 const samples=deck===6?[0,8,12,19,25,32]:pickMode(deck,0);
 return `<div class="pgTop"><a href="#quest">ゲーム一覧</a><span>正解した絵札　${count()} / 36</span></div>
 <section class="pgHero"><div><h1>絵で覚えるカイロ口語</h1><p>絵を見て声に出し、迷った札はもう一度。</p>
 ${tile('start',0,'絵から始める','pgGold')} ${weak().length?tile('weak',0,'苦手な札 '+weak().length+' 枚','pgLight'):''}</div>
 <div class="pgFan">${[samples[2],samples[0],samples[4]].map(thumb).join('')}</div></section>
 <div class="pgDeck">${[...names,'全部'].map((s,i)=>tile('deck',i,s,deck===i?'pgOn':'',`aria-pressed="${deck===i}"`)).join('')}</div>
 <div class="pgStrip">${samples.map(i=>tile('study',i,face(i)+'<span>'+esc(noun(i).ja.split(/[・〈]/)[0])+'</span>',log[ids[i]]>0?'pgWon':'' )).join('')}</div>
 <div class="pgTrack">${tile('earStart',26,ic('play')+'語頭の聞き分け　ḥ・h・ʔ の三択9問')}</div>
 <div class="pgTrack">${tile('photoStart',1,ic('play')+'乗る？ 降りる？　矢印で聞き取る6問')}</div>
 <div class="pgTrack">${tile('photoStart',2,ic('play')+'旧番号？ 現番号？　台帳を選ぶ4問')}</div>
 <div class="pgTrack">${tile('photoStart',3,ic('play')+'手前？ 奥？　写真の位置を聞く4問')}</div>
 <div class="pgTrack">${tile('photoStart',4,ic('play')+'入口？ 出口？　電話で聞き分ける4問')}</div>
 <div class="pgTrack">${tile('photoStart',5,ic('play')+'受付票？ 写本？　番号を聞く4問')}</div>
 <div class="pgTrack">${tile('photoStart',14,ic('play')+'予約変更　手帳を選ぶ4問')}</div>
 <div class="pgTrack">${tile('track',89,ic('mic')+'訪問の3問　日時を変更する')}</div>
 <div class="pgTrack">${tile('track',90,ic('mic')+'調査の3問　修正した一行')}</div>
 <div class="pgTrack">${tile('photoStart',13,ic('play')+'降車と迎え　地図を選ぶ4問')}</div>
 <div class="pgTrack">${tile('track',87,ic('mic')+'旅行の3問　地図で待ち合わせ')}</div>
 <div class="pgTrack">${tile('track',88,ic('mic')+'調査の3問　メモを読み返す')}</div>
 <div class="pgTrack">${tile('photoStart',12,ic('play')+'北と左　短母音を聞く4問')}</div>
 <div class="pgTrack">${tile('track',85,ic('mic')+'発掘の3問　撮影方向と印の位置')}</div>
 <div class="pgTrack">${tile('track',86,ic('mic')+'調査の3問　記録方法を相談する')}</div>
 <div class="pgTrack">${tile('photoStart',11,ic('play')+'候補日と確定日　曜日を聞く4問')}</div>
 <div class="pgTrack">${tile('track',83,ic('mic')+'訪問の3問　閲覧日時の相談')}</div>
 <div class="pgTrack">${tile('track',84,ic('mic')+'調査の3問　話題を選ぶ')}</div>
 <div class="pgTrack">${tile('photoStart',10,ic('play')+'坂の上？ 下？　迎えの電話を聞く4問')}</div>
 <div class="pgTrack">${tile('track',81,ic('mic')+'旅行の3問　迎えを頼む')}</div>
 <div class="pgTrack">${tile('track',82,ic('mic')+'写しの3問　最後の確認とお礼')}</div>
 <div class="pgTrack">${tile('photoStart',9,ic('play')+'写真8と9　拡大か接写かを聞く4問')}</div>
 <div class="pgTrack">${tile('track',79,ic('mic')+'発掘の3問　写真の由来')}</div>
 <div class="pgTrack">${tile('track',80,ic('mic')+'写しの3問　保留と再開')}</div>
 <div class="pgTrack">${tile('photoStart',8,ic('play')+'受領・審査中・閲覧可を聞き分ける3問')}</div>
 <div class="pgTrack">${tile('track',77,ic('mic')+'訪問の3問　申請後の電話')}</div>
 <div class="pgTrack">${tile('track',78,ic('mic')+'写しの3問　指した語を含めるか')}</div>
 <div class="pgTrack">${tile('photoStart',7,ic('play')+'集合？ 出発？　時計で答える4問')}</div>
 <div class="pgTrack">${tile('track',75,ic('mic')+'旅行の3問　見学後の時刻')}</div>
 <div class="pgTrack">${tile('track',76,ic('mic')+'写しの3問　再開位置を相談する')}</div>
 <div class="pgTrack">${tile('photoStart',6,ic('play')+'全景？ 部分拡大？　写真台帳の4問')}</div>
 <div class="pgTrack">${tile('track',73,ic('mic')+'発掘の3問　全景と部分拡大')}</div>
 <div class="pgTrack">${tile('track',74,ic('mic')+'写しの3問　読むのを止める位置')}</div>
 <div class="pgTrack">${tile('track',71,ic('mic')+'窓口の3問　受付番号と写本番号')}</div>
 <div class="pgTrack">${tile('track',72,ic('mic')+'写しの3問　読み手を決める')}</div>
 <div class="pgTrack">${tile('track',69,ic('mic')+'合流の3問　アシュートの帰りの車')}</div>
 <div class="pgTrack">${tile('track',70,ic('mic')+'写しの3問　次の面談で')}</div>
 <div class="pgTrack">${tile('track',67,ic('mic')+'発掘の3問　写り込んだ別の遺物')}</div>
 <div class="pgTrack">${tile('track',68,ic('mic')+'写しの3問　残りを送る前に')}</div>
 <div class="pgTrack">${tile('track',65,ic('mic')+'写本の3問　申請欄を直す')}</div>
 <div class="pgTrack">${tile('track',66,ic('mic')+'写しの3問　送らない範囲')}</div>
 <div class="pgTrack">${tile('track',63,ic('mic')+'列車の3問　ギザからアシュートへ')}</div>
 <div class="pgTrack">${tile('track',64,ic('mic')+'写しの3問　一緒に読み返す')}</div>
 <div class="pgTrack">${tile('track',61,ic('mic')+'写真の3問　逆に書いた番号')}</div>
 <div class="pgTrack">${tile('track',62,ic('mic')+'送付の3問　名前を外す')}</div>
 <div class="pgTrack">${tile('earStart',25,ic('play')+'語頭の聞き分け　ḥ と ʔ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',59,ic('mic')+'写本の3問　同じ葉の表裏')}</div>
 <div class="pgTrack">${tile('track',60,ic('mic')+'送付の3問　メモと録音')}</div>
 <div class="pgTrack">${tile('earStart',24,ic('play')+'語頭の聞き分け　h と ʔ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',57,ic('mic')+'深夜の3問　宿に電話')}</div>
 <div class="pgTrack">${tile('track',58,ic('mic')+'送信前の3問　宛先の修正')}</div>
 <div class="pgTrack">${tile('earStart',23,ic('play')+'語頭の聞き分け　h と ʕ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',55,ic('mic')+'空欄の3問　写真番号')}</div>
 <div class="pgTrack">${tile('track',56,ic('mic')+'宛先の3問　画面で確認')}</div>
 <div class="pgTrack">${tile('earStart',22,ic('play')+'語頭の聞き分け　ḫ と h の絵札6問')}</div>
 <div class="pgTrack">${tile('track',53,ic('mic')+'見開きの3問　左右の葉')}</div>
 <div class="pgTrack">${tile('track',54,ic('mic')+'記名の3問　名前欄の相談')}</div>
 <div class="pgTrack">${tile('earStart',21,ic('play')+'語頭の聞き分け　ḫ と ʕ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',51,ic('mic')+'別券の3問　地図と窓口')}</div>
 <div class="pgTrack">${tile('track',52,ic('mic')+'控えの3問　渡し方を聞く')}</div>
 <div class="pgTrack">${tile('earStart',20,ic('play')+'語頭の聞き分け　ʕ と ʔ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',49,ic('mic')+'台帳の3問　図面と写真')}</div>
 <div class="pgTrack">${tile('track',50,ic('mic')+'新旧の3問　残すメモは？')}</div>
 <div class="pgTrack">${tile('earStart',19,ic('play')+'語頭の聞き分け　ḥ と ʕ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',47,ic('mic')+'欄外の3問　画像を見直す')}</div>
 <div class="pgTrack">${tile('track',48,ic('mic')+'訂正の3問　メモの読み返し')}</div>
 <div class="pgTrack">${tile('earStart',18,ic('play')+'語頭の聞き分け　ḫ と k の絵札6問')}</div>
 <div class="pgTrack">${tile('track',45,ic('mic')+'図書館の3問　かばんとノート')}</div>
 <div class="pgTrack">${tile('track',46,ic('mic')+'停止の3問　再生を断られたら')}</div>
 <div class="pgTrack">${tile('earStart',17,ic('play')+'語頭の聞き分け　ġ と g の絵札6問')}</div>
 <div class="pgTrack">${tile('track',43,ic('mic')+'受領の3問　図面と二つの日付')}</div>
 <div class="pgTrack">${tile('track',44,ic('mic')+'再発話の3問　二度目の聞こえ方')}</div>
 <div class="pgTrack">${tile('earStart',16,ic('play')+'語頭の聞き分け　ḫ と ġ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',41,ic('mic')+'照合の3問　紙の8と画面の20')}</div>
 <div class="pgTrack">${tile('track',42,ic('mic')+'位置の3問　発音はどこで変わる？')}</div>
 <div class="pgTrack">${tile('earStart',15,ic('play')+'語頭の聞き分け　h と ḫ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',39,ic('mic')+'送迎の3問　窓口から木の下へ')}</div>
 <div class="pgTrack">${tile('track',40,ic('mic')+'発音比較の3問　単独と文中')}</div>
 <div class="pgTrack">${tile('earStart',14,ic('play')+'語頭の聞き分け　l と r の絵札6問')}</div>
 <div class="pgTrack">${tile('track',37,ic('mic')+'新旧の3問　送るのはどちら？')}</div>
 <div class="pgTrack">${tile('track',38,ic('mic')+'前後の3問　二つ目をもう一度')}</div>
 <div class="pgTrack">${tile('earStart',13,ic('play')+'語頭の聞き分け　m と n の絵札6問')}</div>
 <div class="pgTrack">${tile('track',35,ic('mic')+'番号の3問　二枚の札と一冊の写本')}</div>
 <div class="pgTrack">${tile('track',36,ic('mic')+'再確認の3問　どこまで聞こえた？')}</div>
 <div class="pgTrack">${tile('earStart',12,ic('play')+'語頭の聞き分け　k と g の絵札6問')}</div>
 <div class="pgTrack">${tile('track',33,ic('mic')+'荷物の3問　預けるのはどっち？')}</div>
 <div class="pgTrack">${tile('track',34,ic('mic')+'保留の3問　次回に確かめよう')}</div>
 <div class="pgTrack">${tile('earStart',11,ic('play')+'語頭の聞き分け　t と d の絵札6問')}</div>
 <div class="pgTrack">${tile('track',31,ic('mic')+'訂正の3問　幅・数値・理由')}</div>
 <div class="pgTrack">${tile('track',32,ic('mic')+'語末の3問　もう一度聞こう')}</div>
 <div class="pgTrack">${tile('earStart',10,ic('play')+'語頭の聞き分け　s と z の絵札6問')}</div>
 <div class="pgTrack">${tile('track',29,ic('mic')+'日付の3問　受入れと書写')}</div>
 <div class="pgTrack">${tile('track',30,ic('mic')+'照合の3問　一人で？ 二人で？')}</div>
 <div class="pgTrack">${tile('earStart',9,ic('play')+'語頭の聞き分け　f と b の絵札6問')}</div>
 <div class="pgTrack">${tile('track',27,ic('mic')+'待ち合わせの3問　門・車・徒歩')}</div>
 <div class="pgTrack">${tile('track',28,ic('mic')+'担当の3問　誰がいつ確認する？')}</div>
 <div class="pgTrack">${tile('earStart',8,ic('play')+'語頭の聞き分け　b と m の絵札6問')}</div>
 <div class="pgTrack">${tile('track',25,ic('mic')+'割れ口の3問　位置・破線・注記')}</div>
 <div class="pgTrack">${tile('track',26,ic('mic')+'ファイル二つの3問　どちらを確認？')}</div>
 <div class="pgTrack">${tile('earStart',7,ic('play')+'語頭の聞き分け　s と š の絵札6問')}</div>
 <div class="pgTrack">${tile('track',23,ic('mic')+'蔵書印の3問　位置・署名者・備考')}</div>
 <div class="pgTrack">${tile('track',24,ic('mic')+'ファイルの3問　番号・未確認・不在')}</div>
 <div class="pgTrack">${tile('earStart',6,ic('play')+'語頭の聞き分け　k と ʔ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',21,ic('mic')+'渡し船の3問　乗る・待つ・降りる')}</div>
 <div class="pgTrack">${tile('track',22,ic('mic')+'控えの3問　有無・途中・結果')}</div>
 <div class="pgTrack">${tile('earStart',5,ic('play')+'語頭の聞き分け　d と ḍ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',19,ic('mic')+'縮尺の3問　線・長さ・記録欄')}</div>
 <div class="pgTrack">${tile('track',20,ic('mic')+'ノートの3問　予定・範囲・完了')}</div>
 <div class="pgTrack">${tile('earStart',4,ic('play')+'語頭の聞き分け　s と ṣ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',17,ic('mic')+'刊記の3問　行・役割・記録')}</div>
 <div class="pgTrack">${tile('track',18,ic('mic')+'削除の3問　依頼・応答・録音')}</div>
 <div class="pgTrack">${tile('earStart',3,ic('play')+'語頭の聞き分け　t と ṭ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',15,ic('mic')+'引換札の3問　二つ・一つ・残り')}</div>
 <div class="pgTrack">${tile('track',16,ic('mic')+'再連絡の3問　変更・辞退・応答')}</div>
 <div class="pgTrack">${tile('earStart',2,ic('play')+'語頭の聞き分け　ḫ と ḥ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',13,ic('mic')+'撮影方向の3問　北矢印・位置・向き')}</div>
 <div class="pgTrack">${tile('track',14,ic('mic')+'電話の3問　都合・時間帯・不在時')}</div>
 <div class="pgTrack">${tile('earStart',1,ic('play')+'語頭の聞き分け　h と ḥ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',11,ic('mic')+'奥付の3問　初版・日付・版次')}</div>
 <div class="pgTrack">${tile('track',12,ic('mic')+'折り返しの3問　方向・番号・辞退')}</div>
 <div class="pgTrack">${tile('earStart',0,ic('play')+'語頭の聞き分け　ʔ と ʕ の絵札6問')}</div>
 <div class="pgTrack">${tile('track',9,ic('mic')+'ラシードの3問　乗換・降車・橋の両側')}</div>
 <div class="pgTrack">${tile('track',10,ic('mic')+'伝言の範囲の3問　名前・理由・限定')}</div>
 <div class="pgTrack">${tile('photoStart',0,ic('play')+'写真番号を聞き取る　24と42の音声ゲーム')}</div>
 <div class="pgTrack">${tile('track',0,ic('mic')+'調査で使う3問　読み上げ・訂正・意味の確認')}</div>
 <div class="pgTrack">${tile('track',1,ic('mic')+'撮影班の3問　表・縁・返事を待つ')}</div>
 <div class="pgTrack">${tile('track',2,ic('mic')+'訂正前の控えの3問　対象・消去・保留')}</div>
 <div class="pgTrack">${tile('track',3,ic('mic')+'帰りの列車の3問　始発・乗車・聞き直し')}</div>
 <div class="pgTrack">${tile('track',4,ic('mic')+'一時保管の3問　許可・期限・再確認')}</div>
 <div class="pgTrack">${tile('track',5,ic('mic')+'二版の照合の3問　改行・文言・指示')}</div>
 <div class="pgTrack">${tile('track',6,ic('mic')+'再連絡の3問　希望・辞退・日時未定')}</div>
 <div class="pgTrack">${tile('track',7,ic('mic')+'写真台帳の3問　番号・小片・記入位置')}</div>
 <div class="pgTrack">${tile('track',8,ic('mic')+'伝言の3問　連絡方法・別の人・断る')}</div>
 <div class="pgModes">${modes.map(([t,d,ico],m)=>tile('start',m,`<span>${ic(ico,24)}</span><div><b>${t}</b><small>${d}${m===9?'（全分野）':''}</small></div>`)).join('')}</div>${footer()}`
 }
 function start(m,targets){
  let pool=pickMode(deck,m);
  if(targets||pool.length<3)pool=pickMode(6,m);
  let order=targets||mix(pool).sort((a,b)=>Number(log[ids[b]]===-1&&m!==9)-Number(log[ids[a]]===-1&&m!==9)).slice(0,6);
  if(m===9&&!targets)order=[...mix([0,1,2,3,19,20,21,37,38,39,55,56,57,73,74,75,91,92,93,109,110,111,127,128,129,145,146,147,163,164,165,181,182,183,205,206,207,223,224,225,241,242,243,247,248,249,265,266,267,283,284,285]).slice(0,2),...mix([4,5,6,7,31,32,33,49,50,51,61,62,63,79,80,81,97,98,99,115,116,117,133,134,135,151,152,153,169,170,171,193,194,195,211,212,213,229,230,231,253,254,255,271,272,273]).slice(0,1),...mix([8,9,10,25,26,27,43,44,45,67,68,69,85,86,87,103,104,105,121,122,123,139,140,141,157,158,159,175,176,177,187,188,189,199,200,201,217,218,219,235,236,237,259,260,261,277,278,279]).slice(0,1),...mix([11,12,13,14,15,16,17,18,22,23,24,28,29,30,34,35,36,40,41,42,46,47,48,52,53,54,58,59,60,64,65,66,70,71,72,76,77,78,82,83,84,88,89,90,94,95,96,100,101,102,106,107,108,112,113,114,118,119,120,124,125,126,130,131,132,136,137,138,142,143,144,148,149,150,154,155,156,160,161,162,166,167,168,172,173,174,178,179,180,184,185,186,190,191,192,196,197,198,202,203,204,208,209,210,214,215,216,220,221,222,226,227,228,232,233,234,238,239,240,244,245,246,250,251,252,256,257,258,262,263,264,268,269,270,274,275,276,280,281,282,286,287,288]).slice(0,2)];
  if(m===4)order=order.slice(0,4);
  if(m===5)order=order.slice(0,4);
  r={m,order,pool,at:0,hits:0,miss:new Set(),left:mix(order),right:mix(order),solved:[]};
  prepare();
 }
 function prepare(){
  const {order,at,m,pool}=r,i=order[at];
  if(i===undefined)return;
  const options=mix([i,...mix(pool.filter(j=>i!==j)).slice(0,3)]);
  const letters=m===6?noun(i).ar.normalize('NFC').match(/\P{M}\p{M}*/gu):[];
  Object.assign(r,{i,options,letters,tiles:mix(letters.map((_,j)=>j)),used:[],peek:m===3||m===5,wrong:false,revealed:false,hint:false,answered:false,selected:null});
  if(m===5)r.peek=at===0;
  if(m===3||m===5)r.shuffle=mix(m===3?options:order);
 }
 function grade(ok){
  const {i,m}=r;
  if(!ok||r.hint)r.miss.add(i);
  else r.hits++;
  if(m!==9)log[ids[i]]=ok&&!r.hint?1:-1;
  r.answered=true;r.ok=ok;
  if(m===4)r.solved.push(i);
  saveLog()
 }
 function report(){
  const {i,m,ok,hint,wrong}=r, c=entry(i,m);
  const result=ok?(hint?'手がかりを使って正解':'正解！'):'ここで覚えよう';
  let note=cues[i];
  if(m===9)note=tasks[i][4]+' '+(c.note||'');
  if(m!==9&&i===8)note+=' 単語帳の īqūna と訪問編の ayʔūna は同じ語の読み分けです。';
  if(m===8)note=(gender(i)==='di'?'女性名詞。di を選びます。':'男性名詞。da を選びます。')+(i===27?' 太陽は語末に ة がなくても女性です。':'');
  const contrast=!ok&&Number.isInteger(wrong)&&[0,1,2,3,4,5].includes(m)?`<div class="pgContrast">選んだ札 ${thumb(wrong)}${full(noun(wrong))}</div>`:'';
  return `<div class="pgResult"><h2>${result}</h2><div class="pgShow">${thumb(artIndex(i,m))}<div>${m===8?'<div>指示詞　'+full(byLat(gender(i)))+'</div>':''}${full(c)}${sound(c)}</div></div>
   ${m===9?'<strong>'+esc(c.ja)+'</strong>':''}<p>${esc(note)}</p>${contrast}
   ${tile('next',0,r.at+1===r.order.length?'結果を見る':'次へ','pgGold')}
   ${m===9?`<a href="#lesson/${tasks[i][1]}/${tasks[i][2]}">会話の元の課へ</a>`:''}</div>`
 }
 function game(){
  const {i,at,m,order,options,answered,peek,letters,tiles,used,selected,solved,revealed,hint}=r;
  const top=`<div class="pgTop">${tile('menu',0,'絵札一覧')}<b>${modes[m][0]}</b><span>${Math.min(at+1,order.length)} / ${order.length}</span></div>`+bar(at+Number(answered),order.length);
  if(at>=order.length)return top+`<section class="pgEnd"><h1>${r.hits} / ${order.length} 枚を自力で正解</h1><p>${r.miss.size?'迷った札をもう一度。今度は声に出してから選びましょう。':'全問クリア！ 次は別の形で思い出してみましょう。'}</p>
   <div class="pgStrip">${order.map(j=>tile('study',j,face(artIndex(j,m))+'<span>'+(r.miss.has(j)?'もう一度':'正解')+'</span>',r.miss.has(j)?'':'pgWon')).join('')}</div>
   ${r.miss.size?tile('retry',0,'迷った '+r.miss.size+' 枚','pgGold'):''}
   ${tile(r.track==null?'start':'track',r.track??m,'もう一回')}${tile('start',(m+1)%10,'次の遊び・'+modes[(m+1)%10])}</section>`;
  if(answered)return top+report();
  const c=entry(i,m);
  const lead=`<h1>${modes[m][1]}</h1>`;
  const hero=`<div class="pgFocus ${m===2&&!hint?'pgZoom':''}">${face(artIndex(i,m))}</div>`;
  const row=(arr,html,op='pick')=>`<div class="pgRow">${arr.map(j=>tile(op,j,html(j))).join('')}</div>`;
  const clue=hint?`<div class="pgClue">${m===1?bare(i)+esc(c.lat):m===2?'全体を見てみよう':esc(c.lat)+' ・ '+Kana.html(c.lat)}${m===1?'':sound(c)}</div>`:tile('hint',0,m===2?'全体を見る':'ヒント','pgHint');
  const evaluate=tile('mark',1,'言えた','pgGold')+tile('mark',0,'もう一度練習');
  let body='';
  switch(m){
   case 0:case 2:body=hero+row(options,bare)+clue;break;
   case 1:body=sound(c)+row(options,face)+clue;break;
   case 3:case 5:{
    const list=m===3?options:order;
    body=peek?`<div class="pgRow">${list.map((j,k)=>`<div>${thumb(j)}${m===5?'<b>'+(k+1)+'</b>':''}${bare(j)}</div>`).join('')}</div>`+tile('hide',0,'覚えた！','pgGold'):
     m===3?`<div class="pgRow">${list.map(j=>j===i?'<div class="pgHole">?</div>':thumb(j)).join('')}</div>`+row(r.shuffle,bare):
     `<p>${at+1} 番目に見た絵は？</p>`+row(r.shuffle,face);
    if(!peek)body+=tile('again',0,'見直す','pgHint');
    break;
   }
   case 4:body=`<p>上の絵を一つ選び、下の文字と組にしよう。</p>`+
    [r.left,r.right].map((arr,k)=>`<div class="pgRow">${arr.map(j=>tile(k?'pick':'select',j,solved.includes(j)?'✓':(k?bare(j):face(j)),!k&&selected===j?'pgOn':'',solved.includes(j)||(k&&selected===null)?'disabled':'')).join('')}</div>`).join('');break;
   case 6:body=hero+`<div class="pgBuild" dir="rtl">${ar(used.map(n=>letters[n]).join('')||'…')}</div><div class="pgKeys">${tiles.map(n=>tile('letter',n,ar(letters[n]),'',used.includes(n)?'disabled':'')).join('')}</div>`+
      tile('undo',0,'一字戻す','pgHint')+clue;break;
   case 7:case 9:body=hero+`<p>${m===9?tasks[i][3]:esc(c.ja)}。声に出してみよう。</p>`+(revealed?`<div>${full(c)}${sound(c)}${esc(c.ja)}</div>`+evaluate:tile('reveal',0,'見本を開く','pgGold'))+'<p class="pgNote">録音せず、自分で判定します。</p>';break;
   case 8:body=hero+full(c)+`<div class="pgKeys">${['da','di'].map((id,k)=>tile('gender',k,barePronoun(id))).join('')}</div><p>男性名詞なら da、女性名詞なら di。名詞の性を思い出そう。</p>`;break;
  }
  return top+`<section class="pgPlay">${lead}${body}</section>`
 }
 const barePronoun=id=>ar(byLat(id).ar)+' '+id;
 function study(j){
  const m=r?.m??0,c=entry(j,m);
  return `<div class="pgTop">${tile('back',0,'戻る')}<b>絵札で復習</b></div><section class="pgResult">${thumb(artIndex(j,m))}<div>${full(c)}${sound(c)}</div><p>${esc(c.ja)}</p><p>${esc(m===9?tasks[j][4]:cues[j])}</p><p>${esc(c.memo)}</p>${m===9?`<a href="#lesson/${tasks[j][1]}/${tasks[j][2]}">元の課を開く</a>`:''}</section>`
 }
 const shell=html=>'<div class="pgBox">'+html+'</div>';
 // Hear the same numbers in two tasks. Keep this short round independent of the stored word scores.
 let photos=null;
 const boardingPairs=[[228,2],[228,9],[38,8],[132,6],[198,4],[182,4]];
 function boardingGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>乗る？ 降りる？</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>乗るときは r-k-b、降りるときは n-z-l。動作をまねてもう一度言ってみよう。</p>'+(miss.length?tile('photoRetry',1,'間違えた問題だけ','pgGold'):'')+tile('photoStart',1,'もう一回')+' <a href="#lesson/228/0">ギザからアシュートへ</a></section>';
  const id=order[at],k=id%2,c=phrase(...boardingPairs[id]);
  const heading='<section class="pgPlay"><h1>音声と合う動きは？</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>駅や乗り場での一言です。音声を聞いて、動詞をまねてから矢印を選びましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+[0,1].map(j=>tile('photoPick',j,'<span class="pgThumb">'+trainCue(115+j)+'</span>'+(j?'降りる':'乗る'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'降りる':'乗る')+'</h2><span class="pgThumb">'+trainCue(115+k)+'</span>'+full(c)+'<p>'+(k?'n-z-l の順に耳を澄ませる。':'r-k-b が乗車の目印。')+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function shelfGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>台帳を選ぼう</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>今の番号を先に言って、7を9に直してみよう。</p>'+(miss.length?tile('photoRetry',2,'間違えた問題だけ','pgGold'):'')+tile('photoStart',2,'もう一回')+' <a href="#lesson/229/0">閲覧申請に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(229,[1,3,0,9][id]);
  const heading='<section class="pgPlay"><h1>'+['説明された番号は？','説明された番号は？','最初に書いた番号は？','訂正後に残す番号は？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>申請の会話を聞いて、数字を声に出してから台帳を選びます。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+shelfCue(121+j)+'</span>'+(j?'現番号 9':'旧番号 7'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'現番号 9':'旧番号 7')+'</h2><span class="pgThumb">'+shelfCue(121+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function depthGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>手前と奥</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>手前で手を引き、奥へ伸ばす。今度は位置と番号を続けて言ってみよう。</p>'+(miss.length?tile('photoRetry',3,'間違えた問題だけ','pgGold'):'')+tile('photoStart',3,'もう一回')+' <a href="#lesson/230/0">写真の説明に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(230,[1,3,5,7][id]);
  const heading='<section class="pgPlay"><h1>'+['主対象はどっち？','もう一点はどっち？','4番はどっち？','6番はどっち？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>下端がカメラ側。位置を聞き取り、該当する破片に丸を付けた図を選びます。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+depthCue(127+j)+'</span>'+(j?'奥':'手前'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'奥':'手前')+'</h2><span class="pgThumb">'+depthCue(127+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function gateGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>入口と出口</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>入口 madḫal は l、出口 maḫrag は g で終わります。最後に車を動かしたのはどちらへ？</p>'+(miss.length?tile('photoRetry',4,'間違えた問題だけ','pgGold'):'')+tile('photoStart',4,'もう一回')+' <a href="#lesson/231/0">合流の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(231,[1,4,3,11][id]);
  const heading='<section class="pgPlay"><h1>'+['車は今どこ？','調査者はどこに立っている？','運転手が今いるのは？','車が向かうのは？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>電話のひと言を聞き、扉の名前をまねしてから矢印を選びましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+gateCue(133+j)+'</span>'+(j?'出口':'入口'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'出口':'入口')+'</h2><span class="pgThumb">'+gateCue(133+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function numberGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>受付票と写本</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>iṭ-ṭalab は受付票の5、il-maḫṭūṭ は写本の9。数字を隠して、電話で必要な番号を伝えてみましょう。</p>'+(miss.length?tile('photoRetry',5,'間違えた問題だけ','pgGold'):'')+tile('photoStart',5,'もう一回')+' <a href="#lesson/232/0">窓口の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(232,[1,3,11,8][id]);
  const heading='<section class="pgPlay"><h1>'+['どの番号を聞いている？','9が指すものは？','電話で伝えるのは？','どちらの番号を確かめている？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>番号が付いたものを聞き取り、数字を声に出してから選びましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+numberCue(139+j)+'</span>'+(j?'写本':'受付票'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'写本':'受付票')+'</h2><span class="pgThumb">'+numberCue(139+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function statusGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>閲覧申請</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>トレイ、虫眼鏡、開いた本の順に、担当者のつもりで返事を言ってみましょう。</p>'+(miss.length?tile('photoRetry',8,'間違えた問題だけ','pgGold'):'')+tile('photoStart',8,'もう一回')+' <a href="#lesson/235/0">閲覧申請の会話に戻る</a></section>';
  const k=order[at],c=phrase(235,[1,3,7][k]),labels=['申請の受領','審査中','閲覧可'];
  const heading='<section class="pgPlay"><h1>この返事でどこまで分かる？</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>電話の相手が伝えたことを一つ選びましょう。</p><div class="pgRow" style="grid-template-columns:repeat(3,minmax(0,1fr))">'+mix([0,1,2]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+statusCue(157+j)+'</span>'+labels[j])).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+labels[k]+'</h2><span class="pgThumb">'+statusCue(157+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function sourceGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>写真の由来</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>8は写真7の印を拡大、9は別角度で新規撮影。元画像と撮影角度をそれぞれ声に出しましょう。</p>'+(miss.length?tile('photoRetry',9,'間違えた問題だけ','pgGold'):'')+tile('photoStart',9,'もう一回')+' <a href="#lesson/236/0">写真台帳の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(236,[7,3,9,11][id]);
  const heading='<section class="pgPlay"><h1>'+['元画像を尋ねたときの返事です。どの札に記録する？','担当者はどの写真を撮ったと話している？','この説明を添えるのはどちら？','指示された説明はどちらの欄に書く？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>印が大きく見える二枚。画像の出所か、撮ったときの状況かを聞き分けましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+sourceCue(163+j)+'</span>'+(j?'9・別角度の接写':'8・写真7から拡大'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'9・別角度の接写':'8・写真7から拡大')+'</h2><span class="pgThumb">'+sourceCue(163+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function bearingGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>北と左</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>レンズは北へ、印は物差しの左。šamāl と šimāl を指で示しながら言ってみましょう。</p>'+(miss.length?tile('photoRetry',12,'間違えた問題だけ','pgGold'):'')+tile('photoStart',12,'もう一回')+' <a href="#lesson/239/0">写真台帳の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(239,[1,3,7,5][id]);
  const prompt=id<2?{lat:['iš-šamāl','iš-šimāl'][id]}:c;
  const heading='<section class="pgPlay"><h1>'+(id<2?'単語を聞いて選ぶ':'文を聞いて選ぶ')+'</h1>'+sound(prompt);
  if(answer===null)return top+heading+'<p>š のすぐ後の短母音を聞き、合う絵を選びましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+bearingCue(181+j)+'</span>'+(j?'画面の左':'北向き'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'画面の左':'北向き')+'</h2><span class="pgThumb">'+bearingCue(181+k)+'</span>'+full(c)+(id<2?sound(c):'')+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function rescheduleGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>閲覧予約の変更</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>元の予約は日曜9時、新しい予約は木曜10時です。新しい曜日を先に言い、badal の後に元の曜日を添えましょう。</p>'+(miss.length?tile('photoRetry',14,'間違えた問題だけ','pgGold'):'')+tile('photoStart',14,'もう一回')+' <a href="#lesson/241/0">写本閲覧の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(241,[1,10,9,11][id]);
  const heading='<section class="pgPlay"><h1>'+['担当者が最初に読み上げた予約は？','研究者が最後に復唱したのは？','取り消したのはどちら？','担当者が最後に確認したのは？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>手帳のどちらの欄ですか。曜日と時刻に注目しましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+rescheduleCue(193+j)+'</span>'+(j?'木曜10時':'日曜9時'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'木曜10時':'日曜9時')+'</h2><span class="pgThumb">'+rescheduleCue(193+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function pickupGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>降車と迎え</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>行きは四角のある門、帰りは星のある木です。二つの記号を空中に描き、降車と合流の場所を復唱しましょう。</p>'+(miss.length?tile('photoRetry',13,'間違えた問題だけ','pgGold'):'')+tile('photoStart',13,'もう一回')+' <a href="#lesson/240/0">サッカラの会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(240,[1,3,5,9][id]);
  const heading='<section class="pgPlay"><h1>'+['車から降りたのは？','帰りに車が来るのは？','運転手が隣の目印まで説明したのは？','帰るときに見るよう言われたのは？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>架空の地図で場所を選びましょう。否定の miš に注意。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+saqqaraCue(187+j)+'</span>'+(j?'星・木':'四角・門'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'星・木':'四角・門')+'</h2><span class="pgThumb">'+saqqaraCue(187+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function dateGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>閲覧の曜日</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>土曜は仮で、決まったのは日曜。電話は10時、閲覧は9時です。手帳を閉じて訪問日時を復唱しましょう。</p>'+(miss.length?tile('photoRetry',11,'間違えた問題だけ','pgGold'):'')+tile('photoStart',11,'もう一回')+' <a href="#lesson/238/0">写本閲覧の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(238,[1,9,2,11][id]);
  const heading='<section class="pgPlay"><h1>'+['最初に候補に挙がったのは？','午前9時に来る案は何曜日？','まだ仮かと聞き返したのは？','担当者が確定と答えたのは？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>聞こえた曜日を選びましょう。miš の有無にも耳を澄ませてください。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+dateCue(175+j)+'</span>'+(j?'日曜':'土曜'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'日曜':'土曜')+'</h2><span class="pgThumb">'+dateCue(175+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function hillGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>迎えの電話</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>車は下、調査者は上。下りる案が出たあと、車が上がることになりました。合流地点を一文で復唱しましょう。</p>'+(miss.length?tile('photoRetry',10,'間違えた問題だけ','pgGold'):'')+tile('photoStart',10,'もう一回')+' <a href="#lesson/237/0">モカッタムの会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(237,[1,2,5,11][id]);
  const heading='<section class="pgPlay"><h1>'+['最初に車がいたのは？','電話をかけた調査者の現在地は？','運転手が最初に提案した場所は？','二人が最後に決めた場所は？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>地図のピンを選びましょう。否定の後に続く場所にも注意。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+hillCue(169+j)+'</span>'+(j?'坂の上':'坂の下'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'坂の上':'坂の下')+'</h2><span class="pgThumb">'+hillCue(169+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function timeGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>集合と出発</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>集合は長針が右、出発は下。手帳を閉じて、両方の時刻を続けて言ってみましょう。</p>'+(miss.length?tile('photoRetry',7,'間違えた問題だけ','pgGold'):'')+tile('photoStart',7,'もう一回')+' <a href="#lesson/234/0">ベニハサンの会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(234,[1,5,7,11][id]);
  const heading='<section class="pgPlay"><h1>'+['落ち合うのは何時？','車が動くのは何時？','訂正後の集合時刻は？','全員で出発するのは何時？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>数字の後まで聞いて、長針を指でまねてから時計を選びましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+timeCue(151+j)+'</span>'+(j?'3時半':'3時15分'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'3時半':'3時15分')+'</h2><span class="pgThumb">'+timeCue(151+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function detailGame(){
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>全景と部分拡大</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>kullaha なら輪郭全体、takbīr なら細部に注目。写真8の説明を、元の写真番号も含めて言ってみましょう。</p>'+(miss.length?tile('photoRetry',6,'間違えた問題だけ','pgGold'):'')+tile('photoStart',6,'もう一回')+' <a href="#lesson/233/0">写真台帳の会話に戻る</a></section>';
  const id=order[at],k=id%2,c=phrase(233,[0,3,1,9][id]);
  const heading='<section class="pgPlay"><h1>'+['どちらの構図かを確認している？','担当者が説明しているのは？','見えている範囲に合う図は？','これから説明を記入するのはどちら？'][id]+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>担当者とのやりとりを一文聞き、写っている範囲を指で囲んでから選びましょう。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,'<span class="pgThumb">'+detailCue(145+j)+'</span>'+(j?'部分拡大':'全景'))).join('')+'</div></section>';
  return top+heading+'<div class="pgResult"><h2>'+(answer===k?'正解！':'聞き直そう。')+(k?'部分拡大':'全景')+'</h2><span class="pgThumb">'+detailCue(145+k)+'</span>'+full(c)+'<p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function photoGame(){
  if(photos.reschedule)return rescheduleGame();
  if(photos.pickup)return pickupGame();
  if(photos.bearing)return bearingGame();
  if(photos.date)return dateGame();
  if(photos.hill)return hillGame();
  if(photos.source)return sourceGame();
  if(photos.status)return statusGame();
  if(photos.time)return timeGame();
  if(photos.detail)return detailGame();
  if(photos.number)return numberGame();
  if(photos.gate)return gateGame();
  if(photos.depth)return depthGame();
  if(photos.shelf)return shelfGame();
  if(photos.boarding)return boardingGame();
  const {order,at,hits,answer,miss}=photos;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>写真番号を聞き取る</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>元の写真は24番、撮り直しは42番。小片は一つです。</p>'+(miss.length?tile('photoRetry',0,'間違えた問題だけ','pgGold'):'')+tile('photoStart',0,'もう一回')+' <a href="#lesson/200/0">写真台帳に戻る</a></section>';
  const id=order[at], k=id%2, role=id>=2,c=phrase(200,k?3:1);
  const title=role?'聞こえた番号はどちらの写真？':'聞こえた写真番号を選ぼう';
  const choices=role?['元の写真','撮り直し']:['24　٢٤','42　٤٢'];
  const heading='<section class="pgPlay"><h1>'+title+'</h1>'+sound(c);
  if(answer===null)return top+heading+'<p>発掘57の写真台帳です。音声を聞き、一の位を声に出してから選びます。</p><div class="pgRow" style="grid-template-columns:1fr 1fr">'+mix([0,1]).map(j=>tile('photoPick',j,thumb(role?18:22)+'<b dir="ltr" style="font-size:1.2rem">'+choices[j]+'</b>')).join('')+'</div></section>';
  const verdict=answer===k?'正解！':'選んだ札は '+choices[answer]+'。もう一度聞きましょう。';
  return top+heading+'<div class="pgResult"><h2>'+verdict+'</h2>'+full(c)+'<p><b>'+(k?'2 ＋ 40 ＝ 42　撮り直し':'4 ＋ 20 ＝ 24　元の写真')+'</b></p><p>'+esc(c.memo)+'</p>'+tile('photoNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 // Initial consonants alone determine the answer. Reveal the picture only after a choice.
 const earSets=[[11,12,28,14,30,33],['haram','hawa','hidiyya','ḥagar','ḥabl','ḥibr'],['ḫarīṭa','ḫātim','ḫamsa','ḥagar','ḥabl','ḥibr'],['talāta','tābūt','tazkara','ṭayyāra','ṭūba','ṭamāṭim'],['samak','sāʕa','sammāʕa','ṣūra','ṣafḥa','ṣandūʔ'],['dēr','daftar','dušš','ḍēf','ḍuhr','ḍiḥik'],['kinīsa','kaškūl','kāmira','ʔalam','ʔamar','ʔaṭr'],['samak','sāʕa','sammāʕa','šams','šāy','šōka'],['bēt','bēḍa','baṣal','mayya','mōz','markib'],['bēt','bēḍa','baṣal','fingān','fūl','falūka'],['samak','sāʕa','sammāʕa','zēt','zabādi','zaḥma'],['talāta','tābūt','tazkara','dēr','daftar','dušš'],['kinīsa','kaškūl','kāmira','gabal','gibna','gazar'],['mayya','mōz','markib','naḫla','nigma','naḍḍāra'],['lamba','lamūn','laban','rummān','rādyō','rīmōt'],['haram','hawa','hidiyya','ḫarīṭa','ḫātim','ḫamsa'],['ḫarīṭa','ḫātim','ḫamsa','ġilāf','ġassāla','ġada'],['ġilāf','ġassāla','ġada','gabal','gibna','gazar'],['ḫarīṭa','ḫātim','ḫamsa','kaškūl','kāmira','kinīsa'],['ḥagar','ḥabl','ḥibr','ʕagala','ʕēš','ʕinab'],['ʕagala','ʕēš','ʕinab','ʔalam','ʔamar','ʔaṭr'],['ḫarīṭa','ḫātim','ḫamsa','ʕagala','ʕēš','ʕinab'],['ḫarīṭa','ḫātim','ḫamsa','haram','hawa','hidiyya'],['haram','hawa','hidiyya','ʕagala','ʕēš','ʕinab'],['haram','hawa','hidiyya','ʔalam','ʔamar','ʔaṭr'],['ḥagar','ḥabl','ḥibr','ʔalam','ʔamar','ʔaṭr'],['ḥagar','ḥabl','ḥibr','haram','hawa','hidiyya','ʔalam','ʔamar','ʔaṭr']];
 const earCard=i=>typeof i==='number'?noun(i):byLat(i);
 const earKey=i=>ear.mode===26?"ḥhʔ".indexOf(i[0]):Number((ear.mode===25?/^ʔ/:ear.mode===24?/^ʔ/:ear.mode===23?/^ʕ/:ear.mode===22?/^h/:ear.mode===21?/^ʕ/:ear.mode===20?/^ʔ/:ear.mode===19?/^ʕ/:ear.mode===18?/^k/:ear.mode===17?/^g/:ear.mode===16?/^ġ/:ear.mode===15?/^ḫ/:ear.mode===14?/^r/:ear.mode===13?/^n/:ear.mode===12?/^g/:ear.mode===11?/^d/:/^[ʕḥṭṣḍkšmfz]/).test(earCard(i).lat));
 const extraArt={
  ġilāf:'<path d="M29 8H94V85H29Q19 85 19 76V17Q19 8 29 8Z" fill="#448987"/><path d="M30 75H94V85H30Q19 80 30 75" fill="#fff8e1"/><path d="M31 8V75M41 18H84V64H41Z" stroke="#ffc55e" fill="none"/><path d="M62 23L76 41 62 59 48 41Z" fill="#fbc868"/>',
  ġassāla:'<rect x="23" y="5" width="74" height="86" rx="7" fill="#f1efe9"/><path d="M23 24H97M31 14H54"/><circle cx="84" cy="15" r="4" fill="#f69b5a"/><circle cx="60" cy="56" r="25" fill="#b4dae4"/><path d="M38 54Q50 44 62 55T82 54A22 22 0 0 1 38 54Z" fill="#37a7c9"/><circle cx="52" cy="46" r="5" fill="white"/>',
  ġada:'<circle cx="60" cy="52" r="36" fill="#fffbeb"/><circle cx="60" cy="52" r="28" fill="#fff4d5"/><path d="M37 54Q41 20 70 37L63 57Z" fill="#70af69"/><path d="M45 63L72 43Q88 47 77 62L58 73Z" fill="#d77e48"/><circle cx="43" cy="50" r="6" fill="#db4c3f"/><path d="M14 23V82M8 21V39Q14 45 20 39V21M106 45V82" fill="none"/><ellipse cx="106" cy="33" rx="7" ry="13" fill="#d1e1e5"/>',
  lamba:'<path fill="#ffd456" d="M47 68C47 55 34 54 34 36A26 26 0 0 1 86 36C86 54 73 55 73 68Z"/><path fill="#82b2b7" d="M47 68H73V82L65 90H55L47 82Z"/><path fill="none" d="M47 75H73M49 82H71M57 68L52 40 60 47 68 40 63 68"/><path stroke="#d18715" d="M9 38H24M96 38H111M16 12L28 21M92 21L104 12M15 64L27 55M93 55L105 64"/>',
  lamūn:'<path fill="#568d39" d="M78 28Q72 0 38 7Q48 29 78 28Z"/><path fill="#ffe044" d="M15 64Q17 30 51 25Q71 23 83 15Q96 11 94 28Q110 52 80 75Q62 89 31 80Q4 91 15 64Z"/><path d="M27 57Q31 39 53 36" stroke="#fffbbd" stroke-width="6" fill="none"/><path d="M73 64L74 63M83 50L84 49" stroke="#c68616"/>',
  laban:'<path fill="#e0f1f4" d="M40 15H78V28Q93 40 93 50V80Q93 89 86 89H32Q25 89 25 80V50Q25 40 40 28Z"/><path fill="#fffef6" d="M29 48Q51 53 89 48V83H29Z" stroke="none"/><rect x="35" y="7" width="48" height="12" rx="4" fill="#297cae"/><rect x="33" y="51" width="52" height="29" rx="6" fill="#387cba"/><path d="M59 54Q42 74 59 76Q76 74 59 54Z" fill="white" stroke="none"/>',
  rummān:'<path d="M45 25L40 8 52 15 61 5 69 15 82 9 76 25C113 36 103 88 64 89C11 94 10 36 45 25Z" fill="#d84441"/><circle cx="64" cy="56" r="28" fill="#ffdfb1"/><g fill="#b3193f" stroke="none">'+[[64,56],[64,39],[50,48],[79,48],[50,64],[78,64],[64,73]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6"/>').join('')+'</g>',
  rādyō:'<path d="M23 31L90 5"/><rect x="8" y="27" width="104" height="60" rx="8" fill="#d58d51"/><rect x="15" y="34" width="90" height="13" rx="3" fill="#e6f5ea"/><path d="M30 35V41M46 35V41M62 35V41M78 35V41M94 35V41M52 34V47"/><rect x="16" y="54" width="55" height="25" rx="5" fill="#6c4942"/><path stroke="#ecc39b" d="M22 61H65M22 71H65"/><circle cx="90" cy="66" r="12" fill="#fff0c8"/>',
  rīmōt:'<g transform="rotate(24 60 48)"><rect x="40" y="5" width="40" height="86" rx="8" fill="#334755"/><circle cx="51" cy="16" r="5" fill="#ff654a"/><circle cx="60" cy="40" r="13" fill="#95c9cf"/><circle cx="60" cy="40" r="5" fill="#fff"/><path d="M49 61H55M65 61H71M49 70H55M65 70H71M49 79H55M65 79H71" stroke="white" stroke-width="4"/></g>',
  naḫla:'<circle cx="91" cy="26" r="17" fill="#ffcc58" stroke="none"/><path d="M13 87Q54 72 107 87" fill="#f5c57b"/><path d="M50 83Q64 57 57 27L66 26Q74 51 64 83Z" fill="#c68148"/><path d="M58 70L66 67M60 57L69 53M61 42L68 39"/><path d="M61 29Q25 2 12 39Q34 26 57 31Q28 31 31 58Q44 40 61 32Q85 38 87 54Q95 35 68 30Q88 24 104 35Q93 10 65 25Q70 7 50 6Q60 16 61 29Z" fill="#5ea462"/>',
  nigma:'<rect x="5" y="3" width="110" height="90" rx="15" fill="#20385e"/><path d="M60 10L71 35 99 38 78 57 84 83 60 70 36 83 42 57 21 38 49 35Z" fill="#ffd567" stroke="#ffe9ad"/><path d="M18 17H26M22 13V21M95 73H103M99 69V77M16 68H20M18 66V70" stroke="white"/>',
  naḍḍāra:'<path d="M9 49L22 18Q26 10 35 17M111 49L98 18Q94 10 85 17" fill="none" stroke-width="5"/><g fill="#c3ebfa" stroke-width="5"><circle cx="32" cy="56" r="22"/><circle cx="88" cy="56" r="22"/><path d="M54 54Q60 46 66 54" fill="none"/></g><path d="M20 55L31 44M76 55L87 44" stroke="white" stroke-width="5"/>',
  gabal:'<circle cx="88" cy="22" r="15" fill="#ffc44b" stroke="none"/><path fill="#d3794c" d="M5 80L42 26 71 53 85 42 115 80Z"/><path fill="#f4bb6f" d="M5 80L42 26 35 55 47 60 38 80Z"/><path d="M51 80L85 42 75 65 85 80Z" fill="#b45838"/><path d="M8 86H112" stroke="#b97e47"/>',
  gibna:'<path d="M12 47L76 14Q100 22 108 43L107 73 12 82Z" fill="#e9a434"/><path d="M12 47L76 14Q100 22 108 43Z" fill="#ffe282"/><g fill="#c57821" stroke="none"><ellipse cx="68" cy="31" rx="8" ry="4"/><circle cx="34" cy="63" r="6"/><circle cx="62" cy="57" r="5"/><circle cx="90" cy="62" r="8"/></g>',
  gazar:'<path d="M77 37Q61 2 84 11L86 27Q105 2 108 19L94 32Q119 26 110 42L86 45Z" fill="#539150"/><path d="M12 85Q28 38 67 25Q94 24 91 52Q72 77 12 85Z" fill="#fa9140"/><path stroke="#ac4e1f" d="M48 36L58 48M35 51L43 60M63 72L56 62M81 61L72 49"/>',
  zēt:'<rect x="35" y="6" width="24" height="11" rx="3" fill="#346847"/><path fill="#fff7d8" d="M37 17H57V32Q73 42 73 50V85H21V50Q21 42 37 32Z"/><path fill="#ecb333" d="M22 49Q34 43 49 49T72 49V84H22Z"/><path d="M94 36Q71 68 94 70Q116 68 94 36Z" fill="#ffc749"/><ellipse cx="47" cy="66" rx="12" ry="7" fill="#78a051"/>',
  zabādi:'<path fill="#4eaaa7" d="M16 36L26 86H84L94 36Z"/><path fill="#fff9ed" d="M20 52L23 69H87L91 52Z"/><ellipse cx="55" cy="36" rx="41" ry="13" fill="#fffcf5"/><path stroke="#889694" stroke-width="7" d="M65 35L104 8"/><path d="M34 38Q43 33 47 23Q48 34 62 37" fill="#fff" stroke="#b5d9dc"/>',
  zaḥma:'<g fill="#edaf55"><path d="M7 84V53Q29 33 51 53V84ZM69 84V53Q91 33 113 53V84Z"/><circle cx="29" cy="31" r="15"/><circle cx="91" cy="31" r="15"/></g><circle cx="60" cy="19" r="15" fill="#fabf91"/><path fill="#2b7978" d="M34 89V67Q60 40 86 67V89Z"/><circle cx="60" cy="43" r="17" fill="#ffd3a9"/>',
  fingān:'<ellipse cx="58" cy="78" rx="49" ry="10" fill="#efb560"/><path d="M81 39C115 26 113 67 82 62" fill="none" stroke-width="7"/><path d="M21 33Q21 78 53 78T85 33Z" fill="#fff2dc"/><ellipse cx="53" cy="33" rx="32" ry="8" fill="#834832"/><path d="M26 51Q50 61 80 51" stroke="#14928b" stroke-width="5"/><path d="M42 21Q49 17 43 9M60 21Q67 15 60 6" fill="none" stroke="#7c8583"/>',
  fūl:'<path d="M12 39Q17 85 60 85T108 39Z" fill="#58afac"/><path d="M22 62Q59 74 98 62" fill="none" stroke="#ffedc5" stroke-width="5"/><ellipse cx="60" cy="39" rx="48" ry="18" fill="#fac077"/><g fill="#a25434" stroke="#702e1c" stroke-width="2"><ellipse cx="28" cy="37" rx="9" ry="6"/><ellipse cx="52" cy="31" rx="10" ry="6"/><ellipse cx="75" cy="32" rx="9" ry="6"/><ellipse cx="92" cy="40" rx="8" ry="5"/><ellipse cx="44" cy="45" rx="10" ry="6"/><ellipse cx="69" cy="46" rx="11" ry="6"/></g><path d="M34 31L40 36M60 40L68 38M82 45L85 49" stroke="#4a772e" stroke-width="4"/>',
  bēt:'<path d="M18 34H102V85H18Z" fill="#f0bd71"/><path d="M12 23H108V34H12Z" fill="#d97846"/><path d="M34 85V60A11 11 0 0 1 56 60V85" fill="#2e7980"/><path d="M70 48H91V68H70ZM80 48V68M70 58H91" fill="#fff3cf"/>',
  baṣal:'<path d="M54 30L41 10L55 14L61 4L67 16L79 11L66 30" fill="#739447"/><path d="M55 23C54 39 19 34 20 60C21 94 99 94 100 60C101 35 68 38 65 23Z" fill="#cf785e"/><path d="M54 33Q28 55 51 79M65 32Q88 60 68 79M60 36V79" fill="none" stroke="#ffe1b3"/><path d="M58 84L51 91M61 84V92M64 84L70 91"/>',
  mayya:'<path d="M28 15H92L84 87H36Z" fill="#eaf4fa"/><path d="M31 40Q44 35 60 40T89 40L84 87H36Z" fill="#5dc6dc"/><path d="M42 51L45 73" stroke="white" stroke-width="5"/>',
  markib:'<path d="M12 66H108L89 82H32Z" fill="#b8663d"/><path d="M68 66V7L21 57H68M75 26L97 56H75Z" fill="#ffdf91"/><path d="M8 85Q21 78 34 85T60 85T86 85T112 85" stroke="#218898" fill="none" stroke-width="5"/>',
  'šōka':'<g transform="rotate(26 60 48)" fill="#d0e1e4"><path d="M43 8V33Q43 43 55 46L52 81Q52 90 60 90T68 81L65 46Q77 43 77 33V8H71L69 30H64L63 8H57L56 30H51L49 8Z"/><path d="M60 54V78" stroke="white"/></g>',
  'daftar':'<g transform="rotate(8 60 48)"><rect x="24" y="8" width="72" height="80" rx="5" fill="#da963b"/><rect x="29" y="6" width="67" height="77" rx="4" fill="#fffae8"/><path d="M22 19H34M22 32H34M22 45H34M22 58H34M22 71H34M44 25H82M44 38H82M44 51H82M44 64H68"/></g>',
  'dušš':'<path d="M20 88V33C20 2 68 2 68 30" stroke-width="7" fill="none"/><path d="M43 42Q68 11 93 42Z" fill="#f4ae4e"/><path d="M51 51L45 66M68 51V66M85 51L91 66M42 75L38 85M68 75V85M95 75L99 85" stroke="#14848f" stroke-width="5"/>',
  'ḍēf':'<rect x="16" y="6" width="58" height="82" rx="5" fill="#f6cf90"/><path d="M17 6L42 20V92L17 88Z" fill="#b86a36"/><circle cx="34" cy="52" r="2"/><circle cx="79" cy="32" r="15" fill="#fff1bb"/><path d="M57 86V71Q57 49 79 49T101 71V86Z" fill="#40afad"/><path d="M60 61L50 53V34" fill="none" stroke-width="5"/>',
  'ḍuhr':'<circle cx="60" cy="32" r="18" fill="#ffc346"/><path d="M60 2V8M31 32H37M83 32H89M39 11L43 15M81 11L77 15M60 56V62M38 52L43 47M82 52L77 47M9 89H110"/><path d="M21 89L41 64L60 89L76 71L94 89Z" fill="#e2a74e"/><circle cx="94" cy="65" r="21" fill="#fff9df"/><path d="M94 65V48" stroke-width="5"/>',
  'ḍiḥik':'<circle cx="60" cy="48" r="40" fill="#ffce61"/><path d="M35 40Q43 27 51 40M69 40Q77 27 85 40" fill="none" stroke-width="4"/><path d="M35 52Q60 60 85 52Q60 99 35 52Z" fill="#b9443e"/><path d="M10 43L4 35M110 43L116 35M12 55H4M108 55H116"/>',
  'sāʕa':'<circle cx="60" cy="48" r="41" fill="#d09134"/><circle cx="60" cy="48" r="34" fill="#fff6df"/><path d="M60 14v6M26 48h6M88 48h6M60 76v6M46 34l14 14 23-9" fill="none" stroke-width="4"/><circle cx="60" cy="48" r="3" fill="#e25b36"/>',
  'ṣūra':'<g transform="rotate(-7 60 48)"><rect x="14" y="12" width="92" height="72" rx="3" fill="#fff9df"/><rect x="21" y="19" width="78" height="51" fill="#90d9e2"/><circle cx="78" cy="32" r="8" fill="#ffbd49"/><path d="M21 70L45 33L70 70Z" fill="#e4a855"/><path d="M60 70L82 47L99 70Z" fill="#c35738"/></g>',
  'ṣafḥa':'<path d="M27 6H78L94 22V90H27Z" fill="#fff8de"/><path d="M78 6V22H94" fill="#f9bc51"/><path d="M41 31H79M41 42H79M41 53H79M54 64H79M57 80H63" fill="none"/>',
  'ṣandūʔ':'<path d="M11 27L60 8L109 27V70L60 89L11 70Z" fill="#ffd27e"/><path d="M60 47L109 27V70L60 89Z" fill="#d58844"/><path d="M11 27L60 47M35 17L85 37V53" fill="none"/><path d="M24 46L46 55V67L24 58Z" fill="#fffae8"/>',
  'talāta':'<g fill="#f0ad38"><circle cx="60" cy="23" r="16"/><circle cx="32" cy="70" r="16"/><circle cx="88" cy="70" r="16"/></g>',
  'ḫātim':'<circle cx="60" cy="54" r="28" fill="none" stroke="#b16d15" stroke-width="13"/><circle cx="60" cy="54" r="28" fill="none" stroke="#ffcf69" stroke-width="7"/><path d="M39 17L49 7H71L81 17L60 36Z" fill="#6ec4d0"/><path d="M39 17H81M49 7L55 17L60 36L65 17L71 7" fill="none" stroke-width="2"/>',
  'ḫamsa':'<g fill="#f0ad38"><circle cx="30" cy="18" r="12"/><circle cx="90" cy="18" r="12"/><circle cx="60" cy="48" r="12"/><circle cx="30" cy="78" r="12"/><circle cx="90" cy="78" r="12"/></g>',
  hawa:'<path d="M9 36H69a13 13 0 1 0-13-13M18 50h77a11 11 0 1 0-11-11M8 64h56a12 12 0 1 1-12 12" stroke="#19898a" stroke-width="6" fill="none"/>',
  hidiyya:'<path d="M24 36H96V84H24Z" fill="#e9a649"/><path d="M18 29H102V44H18Z" fill="#ffcf69"/><path d="M60 30C12 28 46-14 60 30C74-14 108 28 60 30V84" stroke="#b74530" stroke-width="8" fill="none"/>',
  'ḥabl':'<path d="M15 80C8-5 103-4 98 48C95 96 22 85 30 45C37 9 89 29 80 52C73 70 46 63 47 48Q50 34 106 83" fill="none" stroke="#b46829" stroke-width="10"/><path d="M15 80C8-5 103-4 98 48C95 96 22 85 30 45C37 9 89 29 80 52C73 70 46 63 47 48Q50 34 106 83" fill="none" stroke="#f7d690" stroke-width="6" stroke-dasharray="4 5"/>'
 };
 const earArt=c=>extraArt[c.lat]?'<span class="pgThumb"><svg class="picArt" viewBox="0 0 120 96" role="img" aria-label="'+esc(c.ja)+'" stroke="#173c45" stroke-width="3" stroke-linecap="round">'+extraArt[c.lat]+'</svg></span>':thumb(ids.indexOf(c.lat));
 let ear=null;
 function earGame(){
  const {order,at,hits,answer,miss,mode}=ear;
  const top='<div class="pgTop">'+tile('menu',0,'絵札一覧')+'<b>語頭の聞き分け　'+(mode===26?'ḥ・h・ʔ':mode===25?'ḥ と ʔ':mode===24?'h と ʔ':mode===23?'h と ʕ':mode===22?'ḫ と h':mode===21?'ḫ と ʕ':mode===20?'ʕ と ʔ':mode===19?'ḥ と ʕ':mode===18?'ḫ と k':mode===17?'ġ と g':mode===16?'ḫ と ġ':mode===15?'h と ḫ':mode===14?'l と r':mode===13?'m と n':mode===12?'k と g':mode===11?'t と d':mode===10?'s と z':mode===9?'f と b':mode===8?'b と m':mode===7?'s と š':mode===6?'k と ʔ':mode===5?'d と ḍ':mode===4?'s と ṣ':mode===3?'t と ṭ':mode===2?'ḫ と ḥ':mode?'h と ḥ':'ʔ と ʕ')+'</b><span>'+Math.min(at+1,order.length)+' / '+order.length+'</span></div>'+bar(at+Number(answer!==null),order.length);
  if(at===order.length)return top+'<section class="pgEnd"><h1>'+hits+' / '+order.length+' 問正解</h1><p>'+(mode===26?'ḥagar で喉の奥を狭め、haram で息を軽く通し、ʔalam で声門を一瞬閉じます。':mode===25?'ḥagar は喉の奥を狭めて息を通し、ʔalam は一瞬閉じてから母音へ。':mode===24?'haram は軽く息を出し、ʔalam は声門を閉じてから母音へ。最初の a の手前に集中しましょう。':mode===23?'贈り物 hidiyya は h で軽く息を通し、ぶどう ʕinab は ʕ で喉の奥を響かせます。母音 i の直前に耳を向けてもう一度。':mode===22?'指輪 ḫātim の ḫ は舌の奥で摩擦を作り、ピラミッド haram の h は喉から軽く息を出します。どちらも子音の間は無声です。':mode===21?'地図 ḫarīṭa の ḫ は無声の摩擦音。ぶどう ʕinab の ʕ は喉の奥で声を響かせます。ʕala l-ḫarīṭa と続けてみましょう。':mode===20?'ぶどう ʕinab は喉の奥で声を響かせ、ペン ʔalam は声門を閉じてから開きます。遺物 ʔiṭʕa には両方の音が入っています。':mode===19?'石 ḥagar の ḥ は息、ぶどう ʕinab の ʕ は声。母音に入る前の喉の響きに注目します。':mode===18?'地図 ḫarīṭa は紙をこするように息を通し、ノート kaškūl は表紙を一度閉じて開くように k。どちらも無声です。':mode===17?'表紙 ġilāf は摩擦を伸ばし、チーズ gibna は一度閉じて開放します。二つとも有声です。':mode===16?'地図 ḫarīṭa から表紙 ġilāf へ。舌の奥の狭めを保ち、語頭の摩擦に声を重ねてみましょう。':mode===15?'風 hawa の h は口の中を広く。地図 ḫarīṭa の ḫ は舌の奥で狭めて摩擦を作ります。':mode===14?'ランプ lamba の l は舌先を上の歯茎に付けたまま。ラジオ rādyō の r は舌先を軽くはじきます。':mode===13?'水 mayya を飲む前に唇を合わせ、星 nigma を見上げて舌先を上の歯茎へ。どちらも鼻に響きます。':mode===12?'カメラ kāmira で山 gabal を撮る場面を想像します。どちらも舌の奥で閉じ、山の g で声を加えます。':mode===11?'切符 tazkara をノート daftar にはさみます。舌で息を止める位置を保ち、声の有無を変えて t と d を交互に言いましょう。':mode===10?'魚 samak に油 zēt。魚の s から舌の位置を保って声を加えると油の z です。':mode===9?'朝食に煮豆 fūl と卵 bēḍa。豆は歯と唇の間で息を流し、卵は両唇を閉じてから開きます。':mode===8?'家 bēt で水 mayya を飲む。唇をいったん閉じ、b は開いて弾き、m は閉じたまま鼻に響かせましょう。':mode===7?'魚 samak を食べて紅茶 šāy を飲む。どちらも息を流し、紅茶で舌の狭めを少し後ろへ移動。':mode===6?'カメラ kāmira で月 ʔamar を撮る。カメラは舌の奥、月は声門で一瞬止めます。':mode===5?'修道院 dēr に客 ḍēf が来る。最初はどちらも声を出して舌先で閉じ、客の時だけ奥舌も引きます。':mode===4?'魚 samak と写真 ṣūra を交互に思い浮かべ、どちらも息を止めずに、写真のときだけ舌の奥を引きます。':mode===3?'切符と飛行機を交互に指して tazkara、ṭayyāra。舌先は同じ位置、飛行機では奥舌も引きます。':mode===2?'地図と石を交互に思い浮かべ、ḫ は口蓋垂の近く、ḥ は咽頭で息をこすります。':mode?'手のひらに息を当て、h は軽く、ḥ は喉の奥を軽く狭めて言い分けましょう。':'絵を見たら、語頭で声を切るか、響かせるかを思い出して発音しましょう。')+'</p>'+(miss.length?tile('earRetry',0,'間違えた音だけ','pgGold'):'')+tile('earStart',mode,'全問やり直す')+'</section>';
  const i=order[at],c=earCard(i),k=earKey(i);
  const labels=mode===26?['ḥ　喉の奥を狭める','h　軽く息を通す','ʔ　一瞬止める']:mode===25?['ḥ　喉の奥で息を通す','ʔ　一瞬止める']:mode===24?['h　息を通す','ʔ　一瞬止める']:mode===23?['h　息を通す','ʕ　喉の奥を響かせる']:mode===22?['ḫ　舌の奥でこする','h　軽く息を出す']:mode===21?['ḫ　息をこする','ʕ　声を響かせる']:mode===20?['ʕ　喉で響かせる','ʔ　声門を閉じて開く']:mode===19?['ḥ　無声・息を通す','ʕ　有声・声を響かせる']:mode===18?['ḫ　摩擦を続ける','k　閉鎖して開放']:mode===17?['ġ　こすり続ける','g　閉じて開く']:mode===16?['ḫ　無声の摩擦','ġ　有声の摩擦']:mode===15?['h　息を通す','ḫ　舌の奥で摩擦']:mode===14?['l　舌先を付ける','r　舌先をはじく']:mode===13?['m　両唇を閉じる','n　舌先を歯茎へ']:mode===12?['k　舌の奥・無声','g　舌の奥・有声']:mode===11?['t　無声の破裂音','d　有声の破裂音']:mode===10?['s　息だけ','z　声帯が振動']:mode===9?['b　両唇を開いて破裂','f　上の歯と下唇で摩擦']:mode===8?['b　唇を開いて破裂','m　鼻に響かせる']:mode===7?['s　歯茎のあたり','š　歯茎の少し後ろ']:mode===6?['ʔ　声門で閉じる','k　舌の奥で閉じる']:mode===5?['d　舌先で閉じる','ḍ　奥舌も引いて閉じる']:mode===4?['s　前で息をこする','ṣ　奥舌も引いてこする']:mode===3?['t　舌先で閉じる','ṭ　奥舌も引く']:mode===2?['ḫ　口蓋垂の近く','ḥ　咽頭の奥']:mode?['h　息を楽に通す','ḥ　咽頭を狭める']:['ʔ　声門を閉じる','ʕ　喉を狭めて響かせる'];
  const prompt='<section class="pgPlay"><h1>最初の子音はどれ？</h1>'+sound(c);
  const paths=mode===26?['M4 3Q38 24 75 3M4 17H75M4 31Q38 10 75 31','M4 7H75M4 17H75M4 27H75','M4 17H32M32 4V30M46 4V30M46 17H75']:mode===25?['M4 3Q38 24 75 3M4 17H75M4 31Q38 10 75 31','M4 17H32M32 4V30M46 4V30M46 17H75']:mode===24?['M4 8Q35 9 75 5M4 17H75M4 26Q35 25 75 29','M4 17H32M32 4V30M46 4V30M46 17H75']:mode===23?['M4 8Q35 9 75 5M4 17H75M4 26Q35 25 75 29','M5 17L12 6 19 28 26 6 33 28 40 6 47 28 54 6 61 28 68 6 75 17']:mode===22?['M4 8H34L40 14 46 8H75M4 17H31L40 21 49 17H75M4 26H75','M4 8Q35 9 75 5M4 17H75M4 26Q35 25 75 29']:mode===21?['M4 8H34L40 14 46 8H75M4 17H31L40 21 49 17H75M4 26H75','M5 17L12 6 19 28 26 6 33 28 40 6 47 28 54 6 61 28 68 6 75 17']:mode===20?['M5 17L12 6 19 28 26 6 33 28 40 6 47 28 54 6 61 28 68 6 75 17','M5 17H32M32 5V29M43 5V29M43 17L50 6 57 28 64 6 71 28 78 17']:mode===19?['M5 8H27L38 15H80M5 26H27L38 19H80','M5 8H27L38 15L44 6 50 24 56 6 62 24 68 6 74 24 80 15M5 26H27L38 19']:mode===18?['M4 6Q27 21 49 6M4 28Q27 13 49 28M25 17L34 16 39 19 44 13 50 20 56 12 64 19 71 13 80 17','M6 6H35V28H6M38 6V28H54M38 6H54M51 17H80M70 8L80 17 70 26']:mode===17?['M3 5Q24 21 48 5M3 29Q24 13 48 29M50 17L54 10 60 24 66 10 72 24 78 10 82 17','M4 5H24V29H4M26 5V29H47M26 5H47M49 17H79M68 6L80 17 68 28']:mode===16?['M3 5Q24 21 48 5M3 29Q24 13 48 29M50 17H82','M3 5Q24 21 48 5M3 29Q24 13 48 29M50 17L54 10 60 24 66 10 72 24 78 10 82 17']:mode===15?['M6 9H80L72 3M80 9L72 15M6 24H80L72 18M80 24L72 30','M4 5Q40 24 78 5M4 29Q40 10 78 29M55 17L60 13 65 21 70 13 75 21 80 17']:mode===14?['M9 16H83M28 7H64M56 2L64 7 56 12M28 25H64M56 20L64 25 56 30','M9 6H83M13 28Q34 28 42 7Q49 28 80 28M39 3L34 1M45 3L50 1']:mode===13?['M7 17Q27 4 46 17Q27 30 7 17ZM7 17H46M60 24V6L54 12M60 6L66 12','M8 10Q28 1 51 12M8 25Q33 30 40 9M37 8L43 10M60 24V6L54 12M60 6L66 12']:mode===12?['M5 26Q28 30 51 9T90 20M6 8H48M60 13H86L78 7M86 13L78 19','M5 26Q28 30 51 9T90 20M6 10Q10 0 14 10T22 10T30 10T38 10M60 13H86L78 7M86 13L78 19']:mode===11?['M6 19H38M44 6V30M50 18H86L78 11M86 18L78 25','M6 18Q10 3 14 18T22 18T30 18T38 18M44 6V30M50 18H86L78 11M86 18L78 25']:mode===10?['M6 13H89M6 23H89','M6 18Q13 0 20 18T34 18T48 18T62 18T76 18T90 18']:mode===9?['M45 4Q38 11 51 14H87M45 31Q38 24 51 21H87M39 17H10L17 11M10 17L17 23','M48 4L52 16H60V4M35 32Q40 20 55 21L88 29M43 18H8L15 12M8 18L15 24M31 11H17M31 26H17']:mode===8?['M45 4Q38 11 51 14H87M45 31Q38 24 51 21H87M39 17H10L17 11M10 17L17 23','M40 9H82Q89 9 89 28M42 18H71M42 18L42 28H72M39 9H11L17 3M11 9L17 15']:mode===7?['M5 5H91M5 30Q19 1 36 20T90 28M27 10H5L10 15M19 21V14','M5 5H91M5 30Q16 29 32 16Q41 7 56 21T90 28M47 10H5L10 15M39 21V14']:mode===6?['M5 6H62Q76 6 77 18T91 29M5 29H62Q76 29 77 18T91 6M78 11V25','M5 7H90M5 30H35Q51 30 56 7H65Q66 26 90 30M51 17L59 8L66 16']:mode===4?['M7 6H89M7 29Q19 0 30 20T89 29M7 14H23','M7 6H89M7 29Q19 0 30 20Q40 34 66 17T89 27M7 14H23M48 32L66 20M57 19L66 20L64 27']:(mode===3||mode===5)?['M6 9Q38 1 88 9M6 30L19 7Q32 31 87 29','M6 9Q38 1 88 9M6 30L19 7Q30 28 48 22T80 12L87 29M42 32L67 19M59 18L67 19L65 26']:mode===2?['M8 5Q24 22 40 5H88M8 31Q24 14 40 31H88M15 18H78L71 13M78 18L71 23','M8 5H56Q72 22 88 5M8 31H56Q72 14 88 31M15 18H78L71 13M78 18L71 23']:mode?['M6 5H90M6 31H90M18 18H76L70 13M76 18L70 23','M6 4Q48 20 90 4M6 32Q48 16 90 32M18 18H76L70 13M76 18L70 23']:['M5 18H37M43 5V31M53 5V31M59 18H91','M5 18Q16 0 27 18T49 18T71 18T93 18'];
  const gesture=j=>'<svg aria-hidden="true" viewBox="0 0 96 36" style="width:90px;display:block;margin:8px auto"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="'+paths[j]+'"/></svg>';
  const cue=mode===26?'母音のすぐ前を聞きます。息を絞る、軽く通す、一瞬止める、のどれですか。':mode===25?'語頭で喉の奥に息を通しますか、一瞬止めますか。':mode===24?'語頭で息を通しますか、一瞬止めてから母音を出しますか。':mode===23?'最初の子音は、軽く息を通す音ですか、喉の奥で声を響かせる音ですか。':mode===22?'語頭で舌の奥を狭める音か、軽く息を出す音かを聞き分けます。':mode===21?'最初の子音で息がこすれますか、声が響きますか。':mode===20?'最初の子音に集中。喉で声を響かせますか、声門を一度閉じて開きますか。':mode===19?'母音の直前を聞きます。最初の子音で既に声が響いていますか。':mode===18?'最初の子音を聞き、息をこすり続ける音か、一度止めて放す音か選びましょう。':mode===17?'語頭の有声音。摩擦が続きますか、一度閉じてから開きますか？':mode===16?'母音の前のこすれる音を聞きましょう。声帯の振動が重なっていますか？':mode===15?'語頭に注目。息が軽く抜けますか、舌の奥でこすれる音がしますか？':mode===14?'最初の音をまねしましょう。舌先を上の歯茎に当て続けますか、一瞬だけ触れますか？':mode===13?'語頭の鼻音を聞いてまねしましょう。唇と舌先、どちらで息の通り道を閉じましたか？':mode===12?'語頭を聞きます。舌の奥で息を止めてから開くとき、声を伴いますか？':mode===11?'舌を離すところに注目。語頭は t と d のどちらですか？':mode===10?'最初の摩擦音に声が重なっていますか？ 母音の直前に注目。':mode===9?'語頭の息を聞きましょう。唇で一度止めますか、細い隙間を通しますか？':mode===8?'最初の音に注目。矢印は息の出口。口から一気に出ますか、鼻を通りますか？':mode===7?'左が唇、右が喉。最初の子音で息をこすっている位置を選びます。':mode===6?'左が口の前、右が喉。最初の音で息がいったん止まる場所を選びます。':mode===5?'左が唇、右が喉。どちらも声を出す破裂音です。語頭で舌の奥も引くのはどちら？':mode===4?'左が唇、右が喉。舌先で隙間を作り、息を流し続けます。語頭で舌の奥も引くのはどちら？':mode===3?'左が唇、右が喉。最初の音で、舌先に加えて舌の奥も引くかを聞き分けます。':mode===2?'図は左が口の側、右が喉の奥です。最初に息をこする位置を選びましょう。':mode?'どちらも無声音。息の通り道が広い図と、途中で狭くなる図から選びます。':'音声を聞いて、縦線で一度止めるか、波線のように声をつなぐか選びます。';
  if(answer===null)return top+prompt+'<p>'+cue+'</p><div class="pgRow" style="grid-template-columns:'+(mode===26?'1fr':'1fr 1fr')+'">'+labels.map((label,j)=>tile('earPick',j,gesture(j)+labels[j])).join('')+'</div></section>';
  const hint=mode===26?['ḥ は喉の奥を狭めて息を通します。','h は声門を開いて軽く息を通します。','ʔ は声門を閉じてから母音を出します。'][k]:mode===25?(k?'ʔ は声門を閉じ、開くと同時に母音を出します。':'ḥ は喉の奥を狭めて息を通します。'):mode===24?(k?'ʔ は声門を閉じ、開くと同時に母音を出します。':'h は声門を開いて息を通します。'):mode===23?(k?'ʕ は舌の根元を咽頭の壁に近づけ、声を出して母音へ。':'h は声門を開いて息を通し、次の母音から声を出します。'):mode===22?(k?'h は舌の奥を狭めず、喉から軽く息を出します。':'ḫ は舌の奥を上げ、息がこすれる音を作ります。'):mode===21?(k?'ʕ は舌の根元を喉の奥に寄せ、声を響かせます。':'ḫ は舌の奥で隙間を作り、声を出さずに息をこすります。'):mode===20?(k?'ʔ は声門を閉じてから開きます。この3語ではカイロ口語で q に対応する音です。':'ʕ は舌の根元を喉の奥に寄せ、有声のまま母音へ。濁点が目印です。'):mode===19?(k?'ʕ は舌の根元を奥に寄せ、声を響かせます。濁点が声の目印。':'ḥ は喉の奥を狭めて息を通します。声は続く母音から。'):mode===18?(k?'k は舌の奥を軟口蓋に付けて息を止めてから、一気に放します。':'ḫ は舌の奥と口蓋垂の間を狭め、隙間に息を通して摩擦を作ります。'):mode===17?(k?'g はカイロ口語の ج。舌の奥を軟口蓋に付けて一度閉じ、すぐ開きます。':'ġ は غ。舌の奥で狭めを保ち、声と一緒に摩擦を続けます。'):mode===16?(k?'ġ は舌の奥で摩擦を作り、同時に声帯を震わせます。息を完全に止める g と区別しましょう。':'ḫ は舌の奥で摩擦を作り、母音に入るところで声を出します。'):mode===15?(k?'ḫ は舌の奥を口蓋垂の方へ近づけ、隙間に息を通す摩擦音です。':'h は口の中に狭めを作らない声門音。hi でも日本語の「ヒ」のように舌の中央を持ち上げません。'):mode===14?(k?'r は上の歯茎を舌先で軽くはじきます。短く一度触れる練習から。':'l は舌先を歯茎に付けたまま、舌の両側に息を通します。カナの上の L が目印です。'):mode===13?(k?'n は舌先を上の歯茎に付ける鼻音。唇は開いたままです。':'m は両唇を閉じる鼻音。鼻に響かせてから母音に移ります。'):mode===12?(k?'g はガ行のように声を伴う破裂音。ここではカイロ口語の g として練習します。':'k はカ行のように声を伴わない破裂音。舌の奥で一度閉じて開きます。'):mode===11?(k?'d は有声。舌先を上の歯茎のあたりに当て、声を伴って開放します。':'t は無声。上の歯茎のあたりで一度息を止め、短く開放します。'):mode===10?(k?'z は声を添えて摩擦を続けます。喉の振動を感じながら、出だしで息をせき止めずに。':'s は息だけで始めます。母音に入ったところで声を出しましょう。'):mode===9?(k?'f は上の前歯を下唇に軽く当て、隙間から息を流します。日本語のフのように両唇だけで吹かず、歯を使います。':'b は両唇を合わせて息を止め、開いた瞬間に短く破裂させます。'):mode===8?(k?'m は唇を閉じたまま鼻に声を響かせてから、次の母音へ。':'b は唇で息を止め、開いた瞬間に短く破裂させます。'):mode===7?(k?'š は s より少し後ろ。舌を歯茎の後ろに近づけ、息を流します。':'s は舌を歯茎付近に近づけます。隙間を残し、息を流しましょう。'):mode===6?(k?'k は舌の奥を軟口蓋につけて離します。今回の三語はカーフ（kāf）で始まります。':'ʔ は声門をいったん閉じて離します。この三語の語頭はカイロ口語で ʔ と読むカーフ（qāf）です。すべての語でこの読みになるわけではありません。'):mode===5?(k?'ḍ は翻字の下に点。舌先で閉じるのと一緒に舌の奥も引きます。':'d は舌の奥を引かず、前で短く閉じて声を出します。'):mode===4?(k?'ṣ は翻字の下に点。舌先の隙間を保ちながら、舌の奥も引きます。':'s は舌の奥を引かず、前の細い隙間で息をこすります。'):mode===3?(k?'ṭ は翻字の下に点。奥舌も引きます。強く叫ぶ必要はありません。':'t は奥舌を引かず、舌先で短くせき止めて離します。'):mode===2?(k?'ḥ は文字に点がなく、翻字は下に点。咽頭を軽く狭めます。':'ḫ は文字の上に点。舌の奥を口蓋垂に近づけて息を通します。'):mode?(k?'下に点のある ḥ。手を温めるように、咽頭を軽く狭めて息を通します。':'h は声門で作る軽い息の音。舌の奥を引かずに言ってみましょう。'):(k?'アイン。濁点の付いた母音を目印に、喉の奥で声を保ちます。':'この語の最初の文字はカイロ口語で ʔ。母音の出だしをくっきり切ります。');
  return top+prompt+'<div class="pgResult"><h2>'+(answer===k?'正解！':'もう一度聞こう。')+labels[k]+'</h2>'+earArt(c)+full(c)+'<p>'+hint+'</p>'+tile('earNext',0,at+1===order.length?'結果を見る':'次の音へ','pgGold')+'</div></section>';
 }
 function act(b){
  const {op,v}=b.dataset,n=Number(v);
  let panel;
  if(op.startsWith('ear')){
   r=null;
   if(op==='earStart'||op==='earRetry')ear={mode:op==='earStart'?n:ear.mode,at:0,hits:0,answer:null,miss:[],order:mix([...(op==='earStart'?earSets[n]:ear.miss)])};
   else if(op==='earPick'&&ear.answer===null&&ear.at<ear.order.length){
    const index=ear.order[ear.at];
    ear.answer=n;
    if(n===earKey(index))ear.hits++;else ear.miss.push(index);
   }else if(op==='earNext'&&ear.answer!==null){ear.at++;ear.answer=null}
   panel=earGame();
  }
  if(op.startsWith('photo')){
   r=null;
   if(op==='photoStart'||op==='photoRetry')photos={reschedule:op==='photoStart'?n===14:photos.reschedule,pickup:op==='photoStart'?n===13:photos.pickup,bearing:op==='photoStart'?n===12:photos.bearing,date:op==='photoStart'?n===11:photos.date,hill:op==='photoStart'?n===10:photos.hill,source:op==='photoStart'?n===9:photos.source,status:op==='photoStart'?n===8:photos.status,time:op==='photoStart'?n===7:photos.time,detail:op==='photoStart'?n===6:photos.detail,number:op==='photoStart'?n===5:photos.number,gate:op==='photoStart'?n===4:photos.gate,depth:op==='photoStart'?n===3:photos.depth,shelf:op==='photoStart'?n===2:photos.shelf,boarding:op==='photoStart'?n===1:photos.boarding,at:0,hits:0,answer:null,miss:[],order:op==='photoStart'?(n===8?mix([0,1,2]):n===2?mix([0,1,2,3]):n===1?mix(boardingPairs.map((_,i)=>i)):[...mix([0,1]),...mix([2,3])]):mix([...photos.miss])};
   else if(op==='photoPick'&&photos.answer===null&&photos.at<photos.order.length){
    photos.answer=n;
    if(n===(photos.status?photos.order[photos.at]:photos.order[photos.at]%2))photos.hits++;else photos.miss.push(photos.order[photos.at]);
   }else if(op==='photoNext'&&photos.answer!==null){photos.at++;photos.answer=null}
   panel=photoGame();
  }
  stop();
  if(op==='deck')deck=n;
  if(op==='menu')r=null;
  if(op==='study')panel=study(n);
  if(op==='start')start(n);
  if(op==='track'){start(9,[[14,16,17],[19,20,21],[22,23,24],[25,26,27],[28,29,30],[31,32,33],[34,35,36],[37,38,39],[40,41,42],[43,44,45],[46,47,48],[49,50,51],[52,53,54],[55,56,57],[58,59,60],[61,62,63],[64,65,66],[67,68,69],[70,71,72],[73,74,75],[76,77,78],[79,80,81],[82,83,84],[85,86,87],[88,89,90],[91,92,93],[94,95,96],[97,98,99],[100,101,102],[103,104,105],[106,107,108],[109,110,111],[112,113,114],[115,116,117],[118,119,120],[121,122,123],[124,125,126],[127,128,129],[130,131,132],[133,134,135],[136,137,138],[139,140,141],[142,143,144],[145,146,147],[148,149,150],[151,152,153],[154,155,156],[157,158,159],[160,161,162],[163,164,165],[166,167,168],[169,170,171],[172,173,174],[175,176,177],[178,179,180],[181,182,183],[184,185,186],[187,188,189],[190,191,192],[193,194,195],[196,197,198],[199,200,201],[202,203,204],[205,206,207],[208,209,210],[211,212,213],[214,215,216],[217,218,219],[220,221,222],[223,224,225],[226,227,228],[229,230,231],[232,233,234],[235,236,237],[238,239,240],[241,242,243],[244,245,246],[247,248,249],[250,251,252],[253,254,255],[256,257,258],[259,260,261],[262,263,264],[265,266,267],[268,269,270],[271,272,273],[274,275,276],[277,278,279],[280,281,282],[283,284,285],[286,287,288]][n]);r.track=n}
  if(op==='weak')start(0,weak().slice(0,6));
  if(op==='retry')start([4,5].includes(r.m)?0:r.m,mix([...r.miss]));
  if(op==='next'){r.at++;r.answered=false;prepare()}
  if(op==='hint')r.hint=true;
  if(op==='hide')r.peek=false;
  if(op==='again'){r.peek=true;r.hint=true}
  if(op==='select')r.selected=n;
  if(op==='reveal')r.revealed=true;
  if(op==='mark')grade(n===1);
  if(op==='gender')grade(gender(r.i)===['da','di'][n]);
  if(op==='pick'){
   if(r.m===4)r.i=r.selected;
   r.wrong=n;grade(n===r.i);
  }
  if(op==='undo')r.used.pop();
  if(op==='letter'&&!r.used.includes(n)){
   r.used.push(n);
   if(r.used.length===r.letters.length)grade(r.used.map(j=>r.letters[j]).join('')===noun(r.i).ar.normalize('NFC'));
  }
  main.innerHTML=shell(panel??(r?game():menu()));
  applyKana();
  if(!['letter','undo','select','hint','deck'].includes(op))window.scrollTo(0,0);
  const focus=main.querySelector(op==='select'?'[data-op=pick]:not(:disabled)':op==='letter'?'[data-op=letter]:not(:disabled)':op==='deck'?'.pgOn':'.pgResult h2,.pgPlay h1,.pgEnd h1,.pgHero h1');
  if(focus){if(focus.tagName!=='BUTTON')focus.tabIndex=-1;focus.focus({preventScroll:true})}
  if((panel&&op.startsWith("ear")&&op!=="earPick")||(panel&&op.startsWith("photo")&&op!=="photoPick")||!panel&&r&&r.at<r.order.length&&(r.answered||op==='reveal'||(r.m===1&&['next','start','retry'].includes(op)))){
   const a=main.querySelector('.pgSound [data-rate="1"]');if(a)play(a);
  }
 }
 return {open(){r=null;return shell(menu())},act, test:{start,game,entry,tasks,get ear(){return ear},get photo(){return photos},get round(){return r},noun}};
})();
