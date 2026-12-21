// Optional cross-lesson practice. No new storage keys or changes to card order.
(() => {
  const lessons = DATA.lessons;
  function quiz(i,j,prompt,answer) {
    const card=lessons[i].cards[j], lat=card.lat.split(' '), ar=card.ar.split(' ');
    const hear=(rate,label)=>'<button type="button" class="soft voice" data-act="play" data-lat="'+card.lat+'" data-rate="'+rate+'">'+label+'</button>';
    const words=ar.map((w,k)=>'<span class="iw" dir="ltr" style="display:inline-flex;flex-direction:column;align-items:center"><span class="ia" lang="ar-EG" dir="rtl">'+w+'</span><span class="ir">'+lat[k]+'</span><span class="ik">'+Kana.html(lat[k])+'</span><span class="ig">'+card.wg[k]+'</span></span>').join('');
    return '<section style="padding:1em 0;border-top:1px solid #887e6433"><b>'+prompt+'</b><div class="line">'+hear(1,'聞く')+hear(0.68,'ゆっくり')+'</div><details class="detail"><summary>答えと読みを確認</summary><div dir="rtl" style="display:flex;flex-wrap:wrap;gap:.55em;padding:.7em 0">'+words+'</div><strong>'+card.ja+'</strong><p>'+answer+'</p><a class="textbtn" href="#lesson/'+i+'/'+j+'">例文を復習する</a></details></section>';
  }
  const field='</p><details class="detail"><summary>聞き取りと復唱 ｜ 誰が言い直す？</summary><p>ノビーン語の語を含む文を聞いたところです。使える場面を聞く前に、聞き取った形を確かめましょう。下の音声は調査用のカイロ口語の作例です。</p>'+
  quiz(3,4,'① 言い直すのは調査者？　女性の協力者？','協力者です。tiʔulīha の長い ī は女性一人に頼む手がかり。最後の -ha は言い直してほしい語を受けます。')+
  quiz(3,3,'② 同じ語を男性一人に頼むなら？　先に自分で言い、音声と比べます。','tiʔulha には先ほどの ī がありません。聞き手が男性でも「その語」kilma を指す -ha は残ります。')+
  quiz(10,5,'③ 今度は自分で復唱してから、男性の協力者に感想を求めます。何についての質問ですか？','気づいた点を自由に答えてもらいます。許可を得た原音を聞き直し、調査者の復唱と協力者の訂正を別々に記録します。音の高さや長さを先に選ばせません。')+
  quiz(10,12,'④ 言い換えてもらった文の使いどころを尋ねます。どの語が「いつ」ですか？','冒頭の imta。ここで -ha が指すのは直前の gumla「文」です。自然な場面を説明してもらい、復唱が通じたことと区別して記録します。')+
  quiz(10,17,'⑤ 訂正されたのはどの範囲？　指で始まりと終わりを示しながら尋ねます。','liwaḥdu で「それだけ」と範囲を絞ります。指した部分が一語かどうかは、まだ決めません。')+
  quiz(10,18,'⑥ もう一度、速さを変えてもらいます。反復と速度を表す語を一つずつ拾ってください。','tāni が「もう一度」、bir-rāḥa が「ゆっくり」。手で囲った部分だけをもう一度頼んでみましょう。')+
  quiz(10,19,'⑦ 今度は部分か全文か。速さはどうしますか？　聞いたら自分でも頼んでみましょう。','kulliha で文全体、bi-nafs is-surʕa l-ʔūla で最初と同じ速さに戻します。教材の低速ボタンは再生速度を変えます。現地で協力者がゆっくり言い直した発話は、別の発話として記録します。')+
  quiz(10,20,'⑧ 言い直しの前後で違いがあると聞きました。変化の中身を決めつけずにどう尋ねますか？','ēh で内容を相手に委ねます。itġayyar の ġ は声を伴う摩擦音、yy は母音へ滑らかにつなげます。')+
  quiz(10,21,'⑨ どちらの文に戻りますか？　手元の二枚の札から選んでください。','l-ʔūla は最初の文。文末の barḍu「も」が、元の言い方も使えるかを確かめる手がかりです。')+
  quiz(10,22,'⑩ 使えると聞いたら、場面の例を頼んでみましょう。二つの短い代名詞が何を指すかも確認します。','biniʔūlha の -ha は文を、fīh の -h は場面を受けます。最初の文の札の裏に、協力者が挙げた場面を記しましょう。')+
  quiz(10,23,'⑪ 二度出てくる「誰」。言葉を受け取る人を指すのはどちらですか？','最後の li-mīn です。最初の mīn を話し手、最後の li-mīn を聞き手の札に書きましょう。')+
  quiz(10,24,'⑫ 何を入れ替えますか？　手元の札で実演しましょう。','il-adwār は役割。二人の札を交換し、発話の札と場面は変えません。')+
  quiz(10,25,'⑬ 最初の発話が今も自然か、まず日本語を見て自分で尋ねてから聞きます。','lissa は「まだ」。前の場面で自然でも、役を交換するとどうなるかは協力者の判断に委ねます。')+
  quiz(10,26,'⑭ 二つ目の文に戻り、もう一つの例を頼みます。二つの「別の・二つ目の」の語尾を聞き比べましょう。','tānya は文を、tāni は例を受けます。元の場面と役を替えた場面について、二つの発話への答えを別々に記します。')+
  quiz(10,27,'⑮ 今回、動かさないのはどの札ですか？','話し手です。nafs を手掛かりにします。')+
  quiz(10,28,'⑯ 誰に話しかけていますか？','一人だけです。wāḥid の後の bass に注意。')+
  quiz(10,29,'⑰ 聞き手の札は合計何枚ですか？','三枚です。前の問いで省略せずに言った biyʔūl ēh を足して復唱しましょう。')+
  quiz(10,30,'⑱ 場面ごとに一例をお願いしてください。','li-kull ḥāla を最後に添えます。協力者のノビーン語の二つの答えを聞き比べ、違いがなくてもそのまま記録します。')+
  quiz(10,31,'⑲ 動かさない札は何枚ですか？','三枚です。その場にいる人数は同じにします。')+
  quiz(10,32,'⑳ 先に、選択肢を示さず発話の宛先を尋ねましょう。','huwwa が話し手、mīn が尋ねたい相手です。')+
  quiz(10,33,'㉑ 三人のうち何人に矢印を向けますか？','wāḥid と bass を聞いて、一人だけに向けます。')+
  quiz(10,34,'㉒ 全員に話す場合の言い方を頼んでください。','biyikallimhum の後に kulluhum。二つの場面で得たノビーン語の例を分けて記録します。')+
  '<p>記憶の手がかりは「耳・口・場面」。相手の発話を聞く、自分で復唱する、使える場面を聞く。ノビーン語の例は協力者の実際の発話を使います。</p><a class="textbtn" href="https://coelang.tufs.ac.jp/modules/ar-eg/gmod/contents/card/068.html">東京外国語大学・動詞と目的語の接尾代名詞</a></details><p>復習では聞き手だけを替え、同じ語をもう一度頼んでみましょう。';
  const church='</p><details class="detail"><summary>聖金曜日の予習 ｜ 行列と「前・後」</summary><p>教会の典礼解説では、十字架とイコンを携えて巡った後に埋葬の儀式が始まります。埋葬を描いたイコンを運ぶ場面と、埋葬の儀式そのものを区別しましょう。以下は別々の場面から選んだカイロ口語の作例です。コプト語の祈祷文や実際の参列・撮影条件は扱いません。</p>'+
  quiz(136,2,'① 行列で尋ねたのは、場所と持ち物のどちら？','持ち物です。枝の主日の例文から質問だけを借りています。fi‿d-dōra では冠詞の l が d に同化し、重なった d を「ッ」で示します。答えは行事によって変わります。')+
  quiz(142,3,'② 聖木曜日の洗足は、この返答では聖体礼儀の前？　後？','ʔabl は「前」。声門を閉じて始め、語末の bl に母音を足さず、続く il-ʔoddās に移ります。')+
  quiz(128,9,'③ 神父様に質問するのはいつ？　条件も聞き取ります。','baʕd は「後」。短い a の後にアインがあり、最後は d。law 以下は「時間があれば」という条件です。')+
  '<p>輪を描いて行列、花を描いて埋葬の儀式とします。輪を基準に花の位置を baʕd、花を基準に輪の位置を ʔabl と声に出し、紙を伏せて逆順でも試します。</p><a class="textbtn" href="https://copticorthodox.church/الكنيسة-القبطية/coptic-rites/">コプト正教会・典礼解説</a> ／ <a class="textbtn" href="https://www.coelang.tufs.ac.jp/mt/ar-eg/gmod/contents/explanation/031.html">東京外国語大学・定冠詞</a></details><p>聖木曜日と聖金曜日の出来事は、ノートを二段に分けて整理しましょう。';
  lessons[10].tip+=field;
  lessons[142].tip+=church;
})();
