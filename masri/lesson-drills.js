'use strict';
function bagDrill417(field=false){
 const hear=(c,label)=>[1,0.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',`data-rate="${rate}" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)).join('');
 const compare=`<details class="detail"><summary>調査の電話と旅先で asīb を使い分ける</summary>
 <p>カイロ口語で何を、誰のところに残しますか。ノビーン語調査の連絡を想定した例と、鞄を預ける例を比べます。</p>
 <div class="line">${hear(phrase(10,172),'電話')}${hear(phrase(358,0),'旅先')}</div>
 <details class="detail"><summary>二つの目的語を言って答え合わせ</summary>
 ${[phrase(10,172),phrase(358,0)].map(c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>').join('')}
 <p>raʔmi は自分の番号。maʕāh は電話に出た人に託すことを示します。旅先では šanṭa を ʕanduku「そちらに」置きます。</p>
 <p>電話で番号を残さないよう頼まれたら、どう答えますか。</p>
 <details class="detail"><summary>返答例を開く</summary>${lineWords(phrase(10,173),'exwords',true)}<p>${phrase(10,173).ja}</p>
 <div class="line">${hear(phrase(10,173),'返答')}</div><p>miš ＋ ha-sīb で「残さない」とこれからの行動を伝えます。</p></details>
 ${field?link('lesson/358/0','ルクソールで鞄を預ける','textbtn'):link('lesson/10/172','ノビーン語調査の電話に戻る','textbtn')}</details></details>`;
 if(field)return compare;
 const places=mix([[358,7,'ドアのそばの事務室'],[161,5,'フロント'],[137,5,'この窓口']]);
 return `<details class="detail"><summary>耳で選ぶ　どこへ、何時に戻る？</summary>
 <p>三つの別々の窓口で「どこで受け取りますか」と聞きました。返答を聞いて、ドアのそばの事務室に案内するものを選んでください。</p>
 ${places.map(([i,j],k)=>'<div class="line">'+hear(phrase(i,j),'ABC'[k])+'</div>').join('')}
 <details class="detail"><summary>行き先を照合</summary>
 ${places.map(([i,j,place],k)=>'<p><b>'+'ABC'[k]+'　'+place+'</b></p>'+lineWords(phrase(i,j),'exwords',true)).join('')}
 </details>
 <p>午後の予定です。締切を聞いてから、間に合う案を声に出しましょう。</p>
 <div class="line">${hear(phrase(358,9),'締切')}${hear(phrase(161,8),'案1')}${hear(phrase(173,6),'案2')}</div>
 <details class="detail"><summary>時刻を照合</summary><p>案1なら30分前。案2は45分遅れます。</p>
 ${[[161,8,'16:30　4時に半時間を足す'],[358,9,'17:00　預かり期限'],[173,6,'17:45　6時から15分を引く']].map(([i,j,t])=>'<p><b>'+t+'</b></p>'+lineWords(phrase(i,j),'exwords',true)).join('')}
 <p>預かり証の原本を持ってドアのそばの事務室へ。紙を差し出して、鞄を受け取る一言をどうぞ。</p>${link('lesson/358/12','受け取りの発話例','textbtn')}</details></details>`+compare;
}
function rowDrill439(i){
 const {pick,repeat}=listeningTools426();
 const desk=i===379?`<details class="detail" open><summary>第14葉表の見取り図｜行を数える</summary>
 <p>左から右に読む架空の資料です。青緑の語と赤い印を探してください。本文と欄外は、それぞれ上から数えます。</p>
 <svg viewBox="0 0 340 166" width="100%" style="display:block;max-width:480px;margin:auto" role="img" aria-label="A17の第14葉表。本文第3行末の語を青緑の枠、欄外第1行の印を赤い丸で表示。">
 <rect x="2" y="2" width="336" height="162" rx="10" fill="#fffbef" stroke="#90745d"/>
 <g fill="#173942" font-size="14"><text x="16" y="25">A17　14r</text><text x="110" y="25">本文</text><text x="256" y="25">欄外</text></g>
 <path d="M219 33V150" stroke="#9c8f70" stroke-dasharray="4 4"/>
 <path stroke="#64747c" stroke-width="5" stroke-linecap="round" d="M24 48h42m11 0h75m9 0h34M24 70h54m10 0h26m11 0h68M24 92h32m10 0h78M24 114h79m11 0h76M24 136h25m12 0h52m10 0h21M257 92h57m-74 22h27m10 0h22"/>
 <rect x="153" y="84" width="46" height="16" rx="4" fill="#d2f2eb" stroke="#00645a" stroke-width="2"/><path d="M160 92h32" stroke="#00645a" stroke-width="4"/>
 <circle cx="242" cy="92" r="6.5" fill="none" stroke="#ac3819" stroke-width="3"/></svg>
 <details><summary>ノートの記入例</summary><p>A17　14r　本文3行目末の語／欄外1行目の印。横に並んでいても行番号は別です。位置だけで印を訂正記号と断定しません。</p></details>
 ${pick(phrase(379,4),'① どの二択を提示しましたか。',['行頭と行末','第1行と第3行','本文と欄外'],0,'awwil と āḫru は同じ行の両端です。')}
 ${pick(phrase(379,9),'② ここで特定されたのは？',['行の先頭','欄外の第1行','本文の第1行'],1,'saṭr が先に聞こえます。欄外の2行のうち、最初の行です。')}
 ${repeat(phrase(379,8),'③ 図の丸を指し、印はどの行にあるか聞いてください。')}
 ${link('lesson/377/8','葉の表裏を復習','textbtn')}${link('talk/373','図書室で会話する','textbtn')}${link('copticlisten/379','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"${i===10?' open':''}><summary>ノビーン語調査｜どこからどこまで読み直す？</summary>
 <p>協力者と転記を見ながら、調査者が読み直す範囲を相談します。星印はノートの目印です。会話は架空で、音声は調査用のカイロ口語です。ノビーン語の読み上げや録音許可は含みません。</p>
 ${pick(phrase(10,268),'① 読み手はどこに戻ろうとしていますか。',['今の行頭','次の行','一つ前の行'],2,'ʔablu はその前。行全体を一つ戻ります。')}
 ${pick(phrase(10,269),'② 今度は何を選んでもらいますか。',['行の途中か行頭か','前の行か次の行か','読むか録音するか'],0,'min が2回。hina と awwil is-saṭr が二つの開始点です。')}
 ${repeat(phrase(10,295),'③ 一行全部か、その一部かを相手に尋ねましょう。')}
 ${repeat(phrase(10,299),'④ 星の位置から行末までと指定されました。範囲を復唱してください。')}
 <p>起点で min、終点で laḥadd。指を二本置き、読み始める前に相手の返事を待ちます。</p>
 ${i===10?link('lesson/379/4','訪問133で行頭・行末を復習','textbtn'):link('lesson/10/269','調査編で読み直しを練習','textbtn')}</details>`;
}

function claimDrill440(i){
 const {pick,repeat}=listeningTools426();
 const desk=i===380?`<details class="detail" open><summary>スエズの窓口｜三つの番号を照合する</summary>
 <p>引換証を手にしたまま、担当者の返事を聞きましょう。最後に聞こえた数字をそのまま書いてよいでしょうか。</p>
 ${pick(phrase(380,5),'① 係員はいま何をしていますか。',['13に訂正','13か30か確認','30に訂正'],1,'walla の両側は候補です。まだどちらにも決めていません。')}
 ${pick(phrase(380,11),'② 台帳の番号と合うものは？',['13の札','引換証と札の両方','30の引換証'],2,'miš の後の13を除くと30が残ります。')}
 <details><summary>引換証・荷札・台帳を図で確認</summary>
 <svg viewBox="0 0 342 158" width="100%" style="max-width:500px;display:block;margin:auto" role="img" aria-label="左の引換証と右の台帳は30。中央の鞄の荷札だけが13。">
 <rect width="342" height="158" rx="12" fill="#eef6f5"/>
 <g fill="#164946" font-size="14" text-anchor="middle"><text x="56" y="24">引換証</text><text x="169" y="24">鞄の札</text><text x="285" y="24">台帳</text></g>
 <g stroke="#18635a" stroke-width="2" fill="#fff"><path d="M14 44H98V68a8 8 0 0 0 0 16v26H14V84a8 8 0 0 0 0-16Z"/><rect x="242" y="40" width="86" height="74" rx="5"/><path d="M251 40v74m0-57h77m-77 40h77"/></g>
 <rect x="118" y="57" width="100" height="58" rx="9" fill="#395169"/><path d="M152 57V43q0-5 6-5h20q6 0 6 5v14M129 75h79" fill="none" stroke="#395169" stroke-width="5"/>
 <path d="M168 53l30 15v38h-60V68Z" fill="#fff3df" stroke="#a33e1c" stroke-width="2"/><circle cx="168" cy="65" r="3" fill="#a33e1c"/>
 <g fill="#105b52" font-size="25" font-weight="bold" text-anchor="middle"><text x="56" y="86">٣٠</text><text x="168" y="97" fill="#a33e1c">١٣</text><text x="289" y="86">٣٠</text></g>
 <g fill="#164946" font-size="14" text-anchor="middle"><text x="56" y="140">30</text><text x="168" y="140" fill="#923615">13　保留</text><text x="285" y="140">30</text></g></svg>
 <p>数字の並びは左から読みます。引換証と台帳は30。目の前の鞄は13なので、受け取りを待ちます。30の鞄はまだ見つかっていません。</p></details>
 ${repeat(phrase(380,6),'③ 30と復唱して、両方の番号を確かめてほしいと頼みましょう。')}
 ${link('talk/374','担当者と会話する','textbtn')}${link('travellisten/380','聞き取り5問','textbtn')}${link('lesson/378/10','前課で引換証を復習','textbtn')}</details>`:'';
 return desk+`<details class="detail"${i===10?' open':''}><summary>ノビーン語調査｜参照番号の真ん中を確かめる</summary>
 <p>架空の整理番号を一桁ずつ読み合わせます。使うのは調査用のカイロ口語です。ノビーン語の数詞や協力者の実録音は含みません。</p>
 ${pick(phrase(10,127),'① 読み手が復唱した番号は？',['335','353','535'],1,'talāta が両端、ḫamsa が中央。最後は正しいか尋ねています。')}
 ${pick(phrase(10,128),'② 相手の控えでは中央が何ですか。',['3','5','聞き取れない'],0,'fi n-nuṣṣ は真ん中。中央だけを丸で囲み、原票を確かめるまで書き換えません。')}
 ${repeat(phrase(10,129),'③ 真ん中の数字を原票で一緒に確かめたいと申し出ましょう。')}
 ${repeat(phrase(10,130),'④ 照合後、番号の一致だけでは許可にならないと伝えてください。')}
 <p>覚え方は「両端・中央・原票」。一桁ずつ指で追い、食い違った位置と資料名を一緒に言います。録音・公開の許可は別々に確かめます。</p>
 ${i===10?link('lesson/380/5','旅行133で二択を復習','textbtn'):link('lesson/10/127','調査編で番号を復唱','textbtn')}</details>`;
}

function markDrill441(i,j=0){
 const {pick,repeat}=listeningTools426();
 if(i===10)return `<details class="detail" open><summary>ノビーン語調査｜直す語と残す語</summary>
 <p>転記の控えを一緒に見直す架空の場面です。手元の一行の両端に指を置いてください。音声は相談用のカイロ口語で、ノビーン語の語形や実際の協力者の発言は含みません。</p>
 ${pick(phrase(10,482),'① どの語を選んでもらいますか。',['直す語','そのまま残す語','削る語'],1,'asīb は残す。冒頭の wi- は「では」と次の質問につなげます。')}
 ${pick(phrase(10,487),'② 訂正する範囲はどこまでですか。',['語の末尾だけ','最後の行全部','最後の語だけ'],2,'āḫir kilma で最後の一語。bass が範囲をそこに限ります。')}
 ${pick(phrase(10,209),'③ 別の録音です。今度はどこが聞き取れませんか。',['最後の語全部','語の末尾','文の冒頭'],1,'今度は āḫir の後に il- が入りました。先ほどの āḫir kilma と交互に聞き、語全体と末尾の違いを確認しましょう。')}
 ${repeat(phrase(10,480),'④ いったん確認をやり直しましょう。どの語を直すのか尋ねてください。')}
 ${repeat(phrase(10,484),'⑤ 最初の語を指して、そのままにするという意味か確かめましょう。')}
 <p>鉛筆を持つ手で aʕaddil、動かさない手で asīb。返事を待って、合意した範囲だけ控えに反映します。録音・公開の許可は別に確認します。</p>
 ${link('lesson/381/3','最後の語と語末を比べる','textbtn')}${link('lesson/10/486','範囲を復唱する','textbtn')}</details>`;
 return `<details class="detail" ${j===0?"open":""}><summary>A17　14r｜印と語を線で結べるか</summary>
 <p>訪問133と同じ架空の葉です。本文を左から右へ読みます。欄外の丸から水平にたどり、どの語が同じ高さにあるか声に出しましょう。</p>
 <svg viewBox="0 0 340 155" width="100%" style="display:block;max-width:480px;margin:auto" role="img" aria-label="本文の第3行末の語と欄外の第1行の丸が水平に並ぶ。両者を結ぶ線はない。">
 <rect x="2" y="2" width="336" height="151" rx="9" fill="#fff9e8" stroke="#a3835f"/>
 <path d="M216 7V148" stroke="#c1ab8a" stroke-dasharray="3 3"/>
 <g fill="#173942" font-size="13"><text x="87" y="23">本文</text><text x="254" y="23">欄外</text><text x="13" y="89">3</text><text x="318" y="89">1</text></g>
 <path stroke="#766d5c" stroke-width="5" stroke-linecap="round" d="M34 42h37m11 0h60m9 0h44M34 63h44m10 0h29m10 0h66M34 84h30m10 0h66M34 105h66m11 0h79M34 126h26m10 0h45m10 0h22M255 84h51m-72 21h22m10 0h30"/>
 <rect x="150" y="76" width="49" height="16" rx="3" fill="#c6f3e4" stroke="#00645a"/><path d="M157 84h35" stroke="#00645a" stroke-width="4"/>
 <circle cx="236" cy="84" r="6" stroke="#af4023" stroke-width="3" fill="none"/></svg>
 ${pick(phrase(381,6),'① 二度の「この」で何を指しましたか。',['印と語','印と別の印','2行の本文'],0,'di はまず ʕalāma、次に kilma を指定します。')}
 ${pick(phrase(381,7),'② この返答を受けてノートに書けることは？',['訂正の対象が確定した','対応の可能性は残る','対応は否定された'],1,'mumkin に続く bass を聞き逃さず、まだ断定できないと読みます。')}
 ${repeat(phrase(381,2),'③ 真向かいの語を特定するための質問をしましょう。')}
 <details><summary>調査ノートと照らし合わせる</summary><p><b>観察</b>　14r 欄外1行目の印は本文3行目末の語と同じ高さ。</p><p><b>解釈</b>　行内の語の訂正かもしれない。対象語も機能も未確定。資料にない線は描き足しません。</p></details>
 ${link('lesson/379/0','訪問133の図に戻る','textbtn')}${link('copticlisten/381','聞き取り5問','textbtn')}${link('talk/375','担当者と会話する','textbtn')}${link('lesson/10/480','調査編で訂正範囲を聞く','textbtn')}</details>`;
}

function compareDrill443(i,j=0){
 const {pick,repeat}=listeningTools426();
 if(i===10)return `<details class="detail" open><summary>ノビーン語調査｜高さ・長さ・意味を聞き分ける</summary>
 <p>同意を得て収録した二つの発音を協力者と聞き直す架空の場面です。ここで流れるのは比較を依頼するカイロ口語だけです。ノビーン語の録音や実際の判断は含みません。</p>
 ${pick(phrase(10,7),'① 何を比べる質問ですか。',['声の高さ','音の長さ','音量'],1,'ṭūl は長さ。手を横に動かし、母音 ū を引いて覚えます。')}
 ${pick(phrase(10,6),'② 次に注目しているのは？',['声の高さ','語数','発話の長さ'],0,'ṭabaʔit で手を上下に。女性名詞を受ける muḫtalifa と、長さを受ける muḫtalif の末尾も比べます。')}
 ${pick(phrase(10,78),'③ 今度は何が変わったか尋ねていますか。',['話者','音の長さ','意味'],2,'maʕna は意味。音の違いが分かっても、それだけで意味の区別があるとは言えません。')}
 ${repeat(phrase(10,220),'④ 最初に戻り、二つは同じか、違いがあるかを選べる形で質問しましょう。')}
 ${repeat(phrase(10,216),'⑤ 発音が変わるとの返事がありました。変わる箇所を尋ねてください。')}
 <p>最初の問いで「同じ」と言われたら、違いを前提にした⑤には進まず、その返答を記録します。二択に収まらない返事もそのまま残します。</p>
 ${link('lesson/10/6','高さと長さを続けて復習','textbtn')}${link('lesson/383/6','印の意味を比べる問いへ','textbtn')}</details>`;
 return `<details class="detail" ${j===0?"open":""}><summary>A17　14r と 15r｜二つの丸を比べる</summary>
 <p>架空の写本の表面どうしを並べた比較図です。右欄外の丸から本文へ指を動かし、同じ高さの行を数えてください。r は葉の表を示します。</p>
 <svg viewBox="0 0 340 157" width="100%" style="display:block;max-width:510px;margin:auto" role="img" aria-label="14r は3行目、15r は1行目の右側に同じ形の赤い丸がある。">
 ${[14,15].map((n,k)=>`<g transform="translate(${k*174} 0)">
 <rect x="2" y="2" width="162" height="152" rx="8" fill="#fff8e6" stroke="#ae8851"/>
 <path d="M125 34V144M10 32H154" stroke="#c6ac82" stroke-dasharray="3 3"/>
 <text x="14" y="23" fill="#174e49" font-weight="bold" font-size="15">${n}r</text>
 <text x="143" y="22" text-anchor="middle" font-size="11" fill="#694729">欄外</text>
 <path stroke="#696250" stroke-width="4" stroke-linecap="round" d="M14 49h25m9 0h27m9 0h29M14 70h47m9 0h31M14 91h39m10 0h15m10 0h25M14 112h18m10 0h50m9 0h11M14 133h44m10 0h15"/>
 <circle cx="143" cy="${k?49:91}" r="6" stroke="#b33721" stroke-width="3" fill="none"/></g>`).join('')}</svg>
 ${pick(phrase(383,2),'① この質問に答えるには何を比較しますか。',['二つの印の位置','インクの年代','語の読み方'],0,'nafs il-makān は同じ位置。左右だけでなく、何行目の脇かも確かめます。')}
 ${pick(phrase(383,8),'② 話し手が仮説として提示したのは？',['どちらも行番号','片方は署名','どちらも訂正'],2,'l-itnēn が二つの印をまとめて指します。問いかけなので、まだ結論は出ていません。')}
 ${repeat(phrase(383,10),'③ 目に見える違いをメモに残してよいか相談してください。')}
 <details><summary>ノートの記入例を開く</summary><p>共通点は赤い丸と右欄外。相違点は本文との位置関係で、14r は3行目、15r は1行目の脇にある。訂正記号かどうかは両方とも未確定。</p></details>
 ${link('lesson/381/0','訪問134の印を見直す','textbtn')}${link('copticlisten/383','聞き取り5問','textbtn')}${link('talk/377','会話に挑戦','textbtn')}${link('lesson/10/220','調査編で二つの発音を比較','textbtn')}</details>`;
}

function followUp442(i,j){
 const {pick,repeat}=listeningTools426();
 if(i===10)return `<details class="detail" open><summary>ノビーン語調査｜電話に別の人が出たら</summary>
 <p>次の訪問に向け、協力者本人と連絡方法を相談します。三つの返答は別々の条件を想定した作例です。調査用のカイロ口語で、ノビーン語の発話や実際の同意記録は含みません。</p>
 ${repeat(phrase(10,112),'① まず、本人への連絡手段を二択で聞いてください。')}
 ${repeat(phrase(10,166),'② 別の人が出た場合、その人に伝言を頼めるか、事前に本人に尋ねましょう。')}
 <p>次の三つは「残さない」「送らない」と約束する返事。否定の後に来る動詞と、そのすぐ後の名詞を聞きます。</p>
 ${pick(phrase(10,167),'③ 第三者に託さないものは？',['調査者の電話番号','伝言','録音機'],1,'hasīb の後が risāla。電話に出た人に伝言を頼まないという返事です。')}
 ${pick(phrase(10,173),'④ 今度は何を預けませんか。',['調査者自身の番号','訪問の日時','協力者の住所'],0,'raʔmi の -i が「私の」。番号を他の人に渡さないという約束です。')}
 ${pick(phrase(10,117),'⑤ どこまで控える約束ですか。',['メッセージだけ','電話だけ','メッセージも電話も'],2,'miš が二度。habʕat と hattiṣil の両方が否定されています。')}
 <p>指を一本ずつ折って二つの否定を確認。連絡方法の合意と、録音や公開の許可は別々に確かめます。</p>
 ${link('lesson/10/112','連絡手段の男女形を練習','textbtn')}${link('lesson/382/8','旅行編で電話の二択を復習','textbtn')}</details>`;
 return `<details class="detail" ${j===0?'open':''}><summary>スエズの窓口｜二枚の控えを使い分ける</summary>
 <p>調査機材の入った鞄はまだ捜索中です。次の電話で伝える二つの番号を、名詞と一緒に声に出しましょう。</p>
 <svg viewBox="0 0 344 147" width="100%" role="img" aria-label="鞄の引換証は30、電話で使う問い合わせの控えは7。架空の番号。" style="display:block;max-width:480px;margin:auto">
 <rect x="3" y="4" width="162" height="139" rx="10" fill="#edf9f7" stroke="#177062"/>
 <path d="M178 5h162v60a10 10 0 0 0 0 20v57H178V85a10 10 0 0 0 0-20Z" fill="#fff4dd" stroke="#ac6523"/>
 <g stroke="#13665d" stroke-width="3" fill="none"><rect x="61" y="26" width="46" height="30" rx="6"/><path d="M75 26v-8h18v8M70 27v28m28-28v28M58 42h51"/></g>
 <path d="M241 19q-7 3-4 13 9 23 32 26 9 0 11-10l-12-7-6 6q-10-4-14-14l6-5-6-11Z" fill="#934b19"/>
 <path d="M192 75H326" stroke="#b87943" stroke-dasharray="4 4"/>
 <g text-anchor="middle" fill="#143c45" font-size="15"><text x="84" y="81">引換証</text><text x="259" y="98">問い合わせ</text><g font-size="32" font-weight="700"><text x="84" y="120">30</text><text x="259" y="132">7</text></g></g></svg>
 ${repeat(phrase(382,4),'両方の番号を復唱してから、答えと音声を確認します。')}
 ${pick(phrase(382,10),'① 電話をかけるのはどちらですか。',['旅行者','窓口','荷物の運転手'],0,'a- は私、-kum は相手の皆さん。話している旅行者がかけます。')}
 ${pick(phrase(382,11),'② 窓口の返答で電話の向きは変わりましたか。',['今度は窓口からかける','変わらず旅行者がかける','電話をやめる'],1,'窓口側が -na「私たちに」と言っています。二つの発話で指す先は同じです。')}
 <details><summary>電話口で最初に言うこと</summary><p>7番の問い合わせで、30番の鞄について確認したいと伝えます。7は電話番号ではありません。鞄を受け取れるかは返事を聞いてから判断します。</p></details>
 ${link('lesson/380/0','旅行133で番号を復習','textbtn')}${link('travellisten/382','聞き取り5問','textbtn')}${link('talk/376','窓口で会話する','textbtn')}${link('lesson/10/166','調査編で伝言の可否を確認','textbtn')}</details>`;
}

const transferExamples438=[{"ar":"مش لازم نسجّل.","lat":"miš lāzim nisaggil.","ja":"録音する必要はありません。","wg":["否定","必要","録音する〈私たち〉"],"gloss":"否定 / 必要 / 録音する〈私たち〉"},{"ar":"لازم ناخد إذن الأوّل.","lat":"lāzim nāḫud ʔizn il-awwil.","ja":"まず許可を得る必要があります。","wg":["必要","得る〈私たち〉","許可","まず"],"gloss":"必要 / 得る〈私たち〉 / 許可 / まず"},{"ar":"ممكن نتكلّم من غير تسجيل؟","lat":"mumkin nitkallim min ġēr tasgīl?","ja":"録音せずに話してもいいですか。","wg":["可能か","話す〈私たち〉","〜から","〜なし","録音"],"gloss":"可能か / 話す〈私たち〉 / 〜から / 〜なし / 録音"}];
function transferDrill438(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=transferExamples438;
 const desk=i===378?`<details class="detail"><summary>旅のメモ｜乗り換えと引換証、必要なのはどっち？</summary>
 <p>出発前の窓口です。二つの返事を聞き、必要なことだけ手帳に書き出しましょう。</p>
 ${pick(phrase(378,3),'① 「乗り換えが必要ですか」への返事です。',['必要','不要','乗り換え禁止'],1,'miš が lāzim の前に来ると義務がなくなります。禁止の意味はありません。')}
 ${pick(phrase(378,9),'② 「引換証を持っていきますか」への返事です。',['窓口に置いていく','見せるだけ','持っていく'],2,'ḫud は「取って」。この会話では引換証を持っていきます。')}
 <details class="detail"><summary>旅のメモを開いて答え合わせ</summary>
 <svg viewBox="0 0 348 178" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="架空の移動例。イスマイリアからスエズまで乗り換えなし。引換証と鞄の札の番号はともに27。スエズの扉の横の事務所で受け取る。">
 <rect width="348" height="178" rx="12" fill="#edf5f2"/>
 <g fill="#174d48" font-size="13" text-anchor="middle"><text x="66" y="24">イスマイリア</text><text x="278" y="24">スエズ</text>
 <path d="M66 46H278l-9 -7m9 7l-9 7" stroke="#25665d" fill="none" stroke-width="3"/>
 <circle cx="66" cy="46" r="5"/><rect x="118" y="32" width="112" height="27" rx="13" fill="#25665d"/><text x="174" y="50" fill="white">乗り換えなし</text>
 <path d="M26 83H107V94Q95 99 107 104V115H26V104Q38 99 26 94Z" stroke="#a04a2b" stroke-width="2" fill="#fffaf1"/>
 <path d="M52 84V114" stroke="#a04a2b" stroke-dasharray="3 3"/>
 <path d="M253 87V77Q253 72 258 72H276Q281 72 281 77V87" fill="none" stroke="#25665d" stroke-width="4"/>
 <rect x="232" y="84" width="70" height="40" rx="7" fill="#25665d"/>
 <path d="M282 81l-5 10v22h30V91l-5-10Z" fill="#fffaf1" stroke="#a04a2b"/>
 <path d="M117 99H218" stroke="#a04a2b" stroke-dasharray="3 4"/>
 <rect x="132" y="88" width="75" height="22" fill="#edf5f2"/><text x="169" y="103">番号を照合</text>
 <g fill="#91391e" font-size="16" font-weight="bold"><text x="77" y="105">27</text><text x="292" y="105">27</text></g>
 <text x="67" y="145">引換証を持参</text><text x="269" y="145">扉の横の事務所</text><text x="269" y="164">鞄を受け取る</text></g></svg>
 <p>図の27は練習用です。乗り換えなしでも、途中で停車するかどうかは分かりません。</p></details>
 ${repeat(phrase(378,10),'③ 控えと鞄を指して、同じ番号か聞き返してください。')}
 ${link('talk/372','窓口で会話する','textbtn')}${link('travellisten/378','聞き取り5問','textbtn')}${link('lesson/285/4','乗り換えがある場合を復習','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音は任意、許可は必要</summary>
 <p>調査協力者と調査者が録音前に相談する架空の場面です。ここで聞くのは調査用のカイロ口語です。ノビーン語の発話は含みません。</p>
 ${repeat(phrase(10,432),'① 協力者の立場から、自分の声を録音する必要があるか尋ねましょう。')}
 ${pick(a,'② 調査者の返事を聞きます。',['録音は必須ではない','録音してはいけない','録音してよい'],0,'miš lāzim は「必要はない」。許可や禁止の表明とは区別します。')}
 ${pick(b,'③ もし録音を希望するなら、まず何をしますか。',['録音を始める','許可を得る','話者の名前を記す'],1,'lāzim の後の nāḫud は「私たちが得る」。ʔizn が許可です。')}
 ${repeat(c,'④ 録音を断られたら、機器を止めたまま、会話だけ続けてもよいか相談してください。')}
 ${repeat(phrase(10,433),'⑤ 今度は、録音をしなくても話せると伝えます。質問と答えの語尾を比べましょう。')}
 <p>録音なしの会話も相手の希望を確かめ、続けたくない場合はここで終えます。記憶の手がかりは「録音ボタンから手を離して miš、許可を得る前に lāzim」。</p>
 ${i===10?link('lesson/378/2','旅行132で必要・不要を復習','textbtn'):link('lesson/10/432','調査編の会話へ','textbtn')}</details>`;
}
const leafExamples437=[{"ar":"ده نفس الملف؟","lat":"da nafs il-malaff?","ja":"これは同じファイルですか。","wg":["これ","同じ","定・ファイル"],"gloss":"これ / 同じ / 定・ファイル"},{"ar":"لأ، ده ملف تاني.","lat":"laʔ, da malaff tāni.","ja":"いえ、これは別のファイルです。","wg":["いいえ","これ","ファイル","別の〈男〉"],"gloss":"いいえ / これ / ファイル / 別の〈男〉"},{"ar":"طبّ دي نفس الجملة؟","lat":"ṭabb di nafs il-gumla?","ja":"では、これは同じ文ですか。","wg":["では","これ〈女〉","同じ","定・文"],"gloss":"では / これ〈女〉 / 同じ / 定・文"}];
function leafDrill437(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=leafExamples437;
 const desk=i===377?`<details class="detail"><summary>索引の読み方｜隣の葉か、別の写本か</summary>
 <p>第13葉裏の注記を追っています。担当者の返事を聞き、調査ノートにどう書くか考えましょう。</p>
 ${pick(phrase(377,3),'① この時点で分かったのは？',['写本が違う','別の番号がある','葉が違う'],1,'raʔm tāni だけでは、番号が何を指すか分かりません。')}
 ${pick(phrase(377,7),'② 今の返答で、どの欄を共通にできますか。',['写本の欄','葉の欄','筆者の欄'],0,'nafs の直後が il-maḫṭūṭ。写本は共通でも、葉や筆者は別に確認します。')}
 <details class="detail"><summary>照合図で答えを確認する</summary>
 <svg viewBox="0 0 340 154" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="同一所蔵先の同じ写本 A17。左の第13葉裏と右の第14葉表が見開きになる。B09 の第14葉表は別の写本。">
 <rect width="340" height="154" rx="12" fill="#edf5f2"/>
 <path d="M12 38Q64 26 112 40Q158 26 212 38V126Q156 115 112 131Q62 115 12 126Z" fill="#fffcf1" stroke="#25665d" stroke-width="2"/>
 <path d="M112 40V130" stroke="#25665d" stroke-width="2"/>
 <rect x="231" y="34" width="94" height="92" rx="6" fill="#fff7f3" stroke="#994427" stroke-width="2"/>
 <g fill="#174d48" font-size="13" text-anchor="middle"><text x="112" y="20">A17　同じ写本</text><text x="62" y="96">第13葉裏</text><text x="162" y="96">第14葉表</text><text x="277" y="20" fill="#903e22">B09　別写本</text><text x="278" y="96" fill="#903e22">第14葉表</text>
 <g font-size="22" font-weight="bold"><text x="62" y="73">13v</text><text x="162" y="73">14r</text><text x="278" y="73" fill="#903e22">14r</text></g></g></svg>
 <p>同一コレクション内の架空の例です。左開きの写本で、13v の向かいは 14r。B09 にも 14r があります。葉番号だけで同一資料と判断せず、所蔵先・請求記号・葉の順に照合します。目録の30ページは別欄に残します。</p></details>
 ${repeat(phrase(377,10),'③ A17 を記入しました。隣に何を書くか、声に出して尋ねましょう。')}
 ${link('lesson/375/6','訪問131で出版年を復習','textbtn')}${link('talk/371','担当者と相談','textbtn')}${link('copticlisten/377','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜同じファイル？ 同じ文？</summary>
 <p>調査者と協力者が二つの控えを見比べる架空の場面です。ここで話すのは調査用のカイロ口語です。ノビーン語の文や録音は含みません。</p>
 ${repeat(phrase(10,318),'① まず、両方の控えで同じ箇所を探す方法を尋ねましょう。')}
 ${pick(a,'② 何が同じかを質問していますか。',['ファイル','文','話者'],0,'nafs の後が il-malaff なので、ファイルの一致を尋ねています。')}
 ${pick(b,'③ 返事を聞いて、記録できる内容を選びましょう。',['同じ文だ','別のファイルだ','話者が違う'],1,'malaff tāni は別ファイル。中の文や話者まで違うとは限りません。')}
 ${repeat(c,'④ ファイルが違うと分かりました。「では、これは同じ文ですか」と確認しましょう。')}
 <p>指さすものを替えて、男性名詞 malaff には da、女性名詞 gumla には di。nafs の形は共通です。</p>
 ${i===10?link('lesson/377/6','訪問132で nafs を復習','textbtn'):link('lesson/10/318','調査編で控えの照合を復習','textbtn')}</details>`;
}
const roomExamples436=[{"ar":"المكان هنا هادي. ممكن أسجّل تاني؟","lat":"il-makān hina hādi. mumkin asaggil tāni?","ja":"ここは静かですね。もう一度録音してもいいですか。","wg":["場所","ここ","静か〈男単〉","可能か","録音する〈私〉","再び"],"gloss":"場所 / ここ / 静か〈男単〉 / 可能か / 録音する〈私〉 / 再び"},{"ar":"لأ، ممكن نتكلّم من غير تسجيل.","lat":"laʔ, mumkin nitkallim min ġēr tasgīl.","ja":"いえ、録音なしなら話せます。","wg":["いいえ","可能","話す〈私たち〉","～から","～なし","録音"],"gloss":"いいえ / 可能 / 話す〈私たち〉 / ～から / ～なし / 録音"},{"ar":"حاضر، مش هسجّل. نكمّل؟","lat":"ḥāḍir, miš hasaggil. nikammil?","ja":"わかりました。録音しません。話を続けますか。","wg":["承知しました","否定","録音する〈未来・私〉","続ける〈私たち〉"],"gloss":"承知しました / 否定 / 録音する〈未来・私〉 / 続ける〈私たち〉"}];
function roomDrill436(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=roomExamples436;
 const desk=i===376?`<details class="detail"><summary>宿の見取り図と時計｜二つの kām を聞き分ける</summary>
 <p>午後のフロントです。質問を聞いてから、係員として数字をどう答えるか選びます。</p>
 ${pick(phrase(376,6),'① 手元のメモのどこを見ますか。',['移動時刻','宿泊料の総額','1泊の差額'],2,'il-farʔ を聞いたら差額です。最後の wāḥda は泊数を表します。')}
 ${pick(phrase(376,10),'② 今度は何を答えますか。',['移動時刻','部屋番号','鞄の数'],0,'s-sāʕa が聞こえたら時計を見ましょう。')}
 <details class="detail"><summary>見取り図とメモを開く</summary>
 <svg viewBox="0 0 340 181" width="100%" style="display:block;max-width:430px;margin:auto" role="img" aria-label="駅側から中庭側へ移る。1泊の差額は50ポンド。鞄を移すのは午後3時半。">
 <rect width="340" height="181" rx="12" fill="#eef5f2"/>
 <g stroke="#376360" stroke-width="2" fill="#fff"><rect x="16" y="33" width="104" height="76" rx="6"/><rect x="138" y="33" width="104" height="76" rx="6"/></g>
 <path d="M18 22H118M18 13H118" stroke="#5b6872" stroke-width="3"/><path d="M22 18H117" stroke="#5b6872" stroke-width="18" stroke-dasharray="3 12"/>
 <rect x="151" y="42" width="78" height="33" rx="4" fill="#d4eacf"/>
 <circle cx="170" cy="58" r="10" fill="#36705d"/><circle cx="208" cy="57" r="12" fill="#648d46"/>
 <path d="M37 68V54L48 43V79L37 68H29V54H37M56 51Q68 61 56 71M65 45Q84 61 65 77" fill="none" stroke="#95432c" stroke-width="3"/>
 <path d="M92 68H142L131 58M142 68L131 78" fill="none" stroke="#165a51" stroke-width="4"/>
 <circle cx="290" cy="62" r="36" fill="#fff" stroke="#376360" stroke-width="3"/>
 <path d="M290 31V37M321 62H315M290 93V87M259 62H265" stroke="#376360" stroke-width="2"/>
 <path d="M290 89V62L308 67" stroke="#984421" stroke-linecap="round" stroke-width="4" fill="none"/>
 <g fill="#163e3a" font-size="14" text-anchor="middle" font-weight="600"><text x="68" y="99">駅側</text><text x="190" y="99">中庭側</text><text x="170" y="138">1泊の差額　50ポンド</text><text x="170" y="162">機材の移動　午後3時半</text></g></svg>
 ${repeat(phrase(376,7),'1泊の差額を答えます。')}${repeat(phrase(376,11),'鞄を移す時刻を伝えます。')}
 <p>差額の向きはこの会話だけでは分かりません。支払いが必要か、次の一言で確認しましょう。</p>
 ${repeat(phrase(90,4),'差額を払う必要があるか尋ねます。')}</details>
 ${link('talk/370','フロントでの会話','textbtn')}${link('travellisten/376','聞き取り5問','textbtn')}${link('lesson/374/2','旅行130で位置の説明を復習','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜場所を替えたら録音も再開してよい？</summary>
 <p>録音を止めた状態で、調査協力者の希望を尋ねる二つの架空の場面です。ここで使うのは連絡用のカイロ口語です。ノビーン語の発話や現地録音は含みません。</p>
 ${repeat(phrase(10,412),'まず騒音がすると伝え、静かな場所に移るか尋ねます。')}
 ${pick(phrase(10,413),'場面A　この返事を聞いてどうしますか。',['ここにとどまる','別の部屋へ移る','録音を再開する'],0,'ḫallīna hina は「ここにいましょう」。希望されたのは場所だけです。')}
 <details class="detail"><summary>相手に合わせて返事の語尾を変える</summary>${recipientComparison(phrase(10,413),'exwords')}</details>
 <p>場面B　今度は双方が移動に同意し、静かな場所に着きました。まだ録音ボタンは押しません。</p>
 ${repeat(a,'もう一度録音してもいいか、改めて尋ねます。')}
 ${pick(b,'協力者がよいと言ったのは？',['録音だけ','録音なしで話すこと','録音を公開すること'],1,'min ġēr の後ろに聞こえる tasgīl が、しないことです。録音は止めたままにします。')}
 ${repeat(c,'録音しないと伝え、話を続けたいか尋ねて返事を待ちます。')}
 <p>部屋を指すときは ʔōḍa hādya、場所なら makān hādi。語尾は話し手の性別によらず、説明する名詞に合わせます。asaggil の g は口の奥を閉じて重ね、ġēr の ġ は息を擦ります。</p>
 ${i===10?link('lesson/376/3','旅行131で「静かな部屋」を復習','textbtn'):link('lesson/10/412','調査編で移動を相談','textbtn')}</details>`;
}
const volumeExamples435=[{"ar":"ده تاريخ التسجيل ولّا تاريخ التعديل؟","lat":"da tārīḫ it-tasgīl walla tārīḫ it-taʕdīl?","ja":"これは録音日ですか、修正日ですか。","wg":["これ","日付","録音の","それとも","日付","修正の"],"gloss":"これ / 日付 / 録音の / それとも / 日付 / 修正の"},{"ar":"التسجيل كان يوم خمسة يناير.","lat":"it-tasgīl kān yōm ḫamsa yanāyir.","ja":"録音は1月5日でした。","wg":["録音","だった","日","5","1月"],"gloss":"録音 / だった / 日 / 5 / 1月"},{"ar":"أكتب كلّ تاريخ في خانة لوحده؟","lat":"aktib kull tārīḫ fi ḫāna liwaḥdu?","ja":"日付ごとに欄を分けて書きましょうか。","wg":["書こうか〈私〉","各","日付","～に","欄","単独で"],"gloss":"書こうか〈私〉 / 各 / 日付 / ～に / 欄 / 単独で"}];
function volumeDrill435(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=volumeExamples435;
 const desk=i===375?`<details class="detail"><summary>図で復習｜書誌カードを完成させる</summary>
 <p>「2」と「2010」を聞いて、どの欄に入れるか決めましょう。目録のページと写本の葉も区別します。</p>
 ${pick(phrase(375,3),'① 「2」を入れる欄は？',['部','巻','葉'],1,'mugallad に続く番号が巻です。第1部を選んでから、2冊目を探します。')}
 ${pick(phrase(375,10),'② 「2010」を入れる欄をどこに絞っていますか。',['書写年','追記の年','出版年'],2,'in-našr が出版、bass が「だけ」です。')}
 <details class="detail"><summary>図で答え合わせと発話</summary>
 <svg viewBox="0 0 344 190" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="新目録は第1部第2巻、30ページ。出版年は2010年。写本第13葉裏の追記の年は記載なし。">
 <rect width="344" height="190" rx="14" fill="#eaf4f1"/>
 <g fill="#215552" font-size="14" font-weight="600"><text x="17" y="24">新目録　第1部</text><text x="185" y="24">写本　第13葉裏</text></g>
 <rect x="17" y="35" width="39" height="109" rx="5" fill="#708784"/><rect x="61" y="35" width="42" height="109" rx="5" fill="#185d5b"/>
 <path d="M20 47H53M64 47H100M20 131H53M64 131H100" stroke="#e7c88b" stroke-width="3"/>
 <g fill="white" font-size="16" text-anchor="middle"><text x="36" y="80">1</text><text x="36" y="104">巻</text><text x="82" y="80">2</text><text x="82" y="104">巻</text></g>
 <path d="M102 56H155V84H102Z" fill="#ffd989"/><text x="128" y="75" text-anchor="middle" font-size="13" fill="#43321d">p.30</text>
 <path d="M188 35H312V128L295 144H188Z" fill="#fff5d7" stroke="#96683a" stroke-width="2"/>
 <path d="M202 52H270M202 66H261M202 80H270M202 94H257M202 108H270M202 122H261" stroke="#806849" stroke-width="4"/>
 <rect x="277" y="61" width="26" height="48" rx="4" fill="#f6ceb3"/><path d="M281 71H299M281 81H296M281 91H299M281 100H293" stroke="#9c4117" stroke-width="2"/>
 <g font-size="14" font-weight="600"><text x="17" y="171" fill="#164c48">出版年　2010年</text><text x="185" y="171" fill="#883c17">追記の年　記載なし</text></g></svg>
 <p>架空の整理例です。実際の目録では部と巻のどちらか一方だけを使うこともあります。書誌の表示に合わせてください。</p>
 ${repeat(phrase(375,6),'目録がいつ出たのか質問しましょう。')}
 ${repeat(phrase(375,9),'今度は担当者役です。追記の年代は記されていないと答えましょう。')}</details>
 ${link('lesson/373/8','訪問130で余白の追記を復習','textbtn')}${link('talk/369','図書室での会話','textbtn')}${link('copticlisten/375','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音日と修正日を分けて記録する</summary>
 <p>調査ノートに1月の日付が二つ。録音した日と書き起こしを直した日を、調査協力者と確認します。日付は架空で、音声は連絡用のカイロ口語です。ノビーン語の実例は含みません。</p>
 ${repeat(phrase(10,315),'日付の横の見出しを隠し、「これは何の日付ですか」と聞いてみましょう。')}
 ${repeat(a,'答えに迷っている相手に「録音日、それとも修正日」と二択で尋ねます。')}
 <p>両方とも最初は ta。tasgīl では s から g に、taʕdīl では喉を狭めた ʕ から d に移ります。どちらも最後の ī を伸ばし、l の後に母音を足しません。</p>
 ${pick(b,'① 録音日の欄に書くのは？',['1月5日','5月1日','1月7日'],0,'yōm の次は日、最後が月。ḫamsa は5、yanāyir は1月です。')}
 ${repeat(phrase(10,316),'今度は修正したのがいつか尋ねましょう。')}
 ${pick(phrase(10,317),'② その返事です。修正日の欄に書くのは？',['7月1日','1月7日','1月5日'],1,'sabʕa は7。1月5日の録音と区別して、修正の欄に書きます。')}
 ${repeat(c,'二つの日付を別々の欄に書くか相談してください。')}
 ${i===10?link('lesson/375/8','訪問131で年代を区別する','textbtn'):link('lesson/10/315','調査編で日付を復習','textbtn')}</details>`;
}
const lostExamples434=[{"ar":"نراجع الاسم ولّا الرقم؟","lat":"nirāgiʕ il-ism walla r-raʔm?","ja":"照合するのは名前ですか、それとも番号ですか。","wg":["照合する〈私たち〉","名前","それとも","番号"],"gloss":"照合する〈私たち〉 / 名前 / それとも / 番号"},{"ar":"الرقم بسّ، من غير أسامي.","lat":"ir-raʔm bass, min ġēr asāmi.","ja":"番号だけで、名前は抜きで。","wg":["番号","だけ","～から","～なし","名前〈複数〉"],"gloss":"番号 / だけ / ～から / ～なし / 名前〈複数〉"},{"ar":"ما نقولش الاسم. نراجع الرقم بسّ.","lat":"ma niʔūlš il-ism. nirāgiʕ ir-raʔm bass.","ja":"名前は言わず、番号だけ確認しましょう。","wg":["否定","言う〈私たち・否定〉","名前","確認しよう〈私たち〉","番号","だけ"],"gloss":"否定 / 言う〈私たち・否定〉 / 名前 / 確認しよう〈私たち〉 / 番号 / だけ"}];
function lostDrill434(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=lostExamples434;
 const desk=i===374?`<details class="detail"><summary>車内図で復習｜どの席に、何を忘れた？</summary>
 <p>先に声だけ聞き、座席と表紙を思い浮かべてから図を開きましょう。</p>
 ${pick(phrase(374,2),'① 車内のどこを探しますか。',['後ろの窓側','前の窓側','後ろの中央'],0,'wara と gamb iš-šibbāk の二つが手がかりです。左右は未指定です。')}
 ${pick(phrase(374,5),'② 係員がこれから読もうとしたのは？',['住所','名前','番号'],1,'aʔra l-ism は名前を読もうかという提案。ここで断って番号に切り替えます。')}
 <details class="detail"><summary>図を開いて係員に頼む</summary>
 <svg viewBox="0 0 340 179" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="後列の窓側の席に青いノート。表紙に整理番号30。左側は図の一例。">
 <rect width="340" height="179" rx="14" fill="#eef5f3"/>
 <rect x="17" y="10" width="145" height="158" rx="28" fill="#fff" stroke="#356965" stroke-width="2"/>
 <path d="M17 50V135M162 50V135" stroke="#7ccade" stroke-width="6" stroke-dasharray="36 12"/>
 <g fill="#d1e1df" stroke="#356965"><rect x="32" y="42" width="38" height="40" rx="7"/><rect x="109" y="42" width="38" height="40" rx="7"/><rect x="32" y="101" width="115" height="46" rx="7"/><path d="M70 101V147M109 101V147"/></g>
 <path d="M51 125L87 91H240" fill="none" stroke="#a74c23" stroke-dasharray="4 3" stroke-width="2"/>
 <rect x="39" y="108" width="24" height="32" rx="3" fill="#2157ad" transform="rotate(-12 51 124)"/>
 <rect x="216" y="26" width="91" height="117" rx="6" fill="#2157ad"/>
 <path d="M226 26V143" stroke="#143965" stroke-width="4"/><rect x="238" y="48" width="49" height="32" rx="3" fill="#fff9e5"/>
 <g fill="#153a38" text-anchor="middle" font-weight="600" font-size="13"><text x="89" y="30">前</text><text x="89" y="162">後ろ</text><text x="262" y="71" font-size="20">٣٠</text><text x="261" y="163">表紙の番号 30</text></g></svg>
 <p>左右は例です。٣ は 3、٠ は 0。表紙の数字を指し、ノートを開かずに確認を頼みます。</p>
 ${repeat(phrase(374,6),'名前を読む提案を断り、確認する範囲を絞ってください。')}
 ${repeat(phrase(374,10),'照合できたら、受取場所を尋ねましょう。')}</details>
 ${link('lesson/372/6','旅行129で乗合車を復習','textbtn')}${link('talk/368','係員と相談','textbtn')}${link('travellisten/374','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜氏名を口にせず資料を照合する</summary>
 <p>調査協力者と記録の整理方法を相談する架空の場面です。ここで話すのは調査用のカイロ口語です。ノビーン語の実例や個人の録音は含みません。</p>
 ${repeat(phrase(10,68),'まず「実名を書きますか」と尋ねます。書くかどうかは本人の希望を確認します。')}
 ${pick(a,'① walla を境に何と何を比べましたか。',['名前と番号','録音と文字','名前と住所'],0,'walla の前の ism は名前、後ろの raʔm は番号。語末はどちらも唇を閉じて m で止めます。')}
 ${pick(b,'② 使うのはどの情報ですか。',['実名のみ','番号のみ','名前と番号'],1,'bass で一つに絞り、min ġēr の後ろに除くものを置きます。asāmi は ism の複数形です。')}
 <p>声に出す前に、名前の欄を手で隠します。ma と語末の š で「言う」を挟み、次に番号を指して bass で締めましょう。</p>
 ${repeat(c,'「名前は言わず、番号だけ確認しましょう」と提案してください。')}
 <p>番号も対応表などで個人に結び付くことがあります。照合の合意と、保存・公表の許可は分けて確認します。</p>
 ${i===10?link('lesson/374/6','旅行130で照合を復習','textbtn'):link('lesson/10/68','調査編で実名の扱いを復習','textbtn')}</details>`;
}
const catalogExamples433=[{"ar":"الكلمة دي في التسجيل ولّا في التفريغ؟","lat":"il-kilma di fi t-tasgīl walla fi t-tafrīġ?","ja":"この語は録音にありますか、それとも書き起こしにありますか。","wg":["語","この〈女単〉","～に","録音","それとも","～に","書き起こし"],"gloss":"語 / この〈女単〉 / ～に / 録音 / それとも / ～に / 書き起こし"},{"ar":"في التسجيل بسّ.","lat":"fi t-tasgīl bass.","ja":"録音にだけあります。","wg":["～に","録音","だけ"],"gloss":"～に / 録音 / だけ"},{"ar":"في التفريغ بسّ.","lat":"fi t-tafrīġ bass.","ja":"書き起こしにだけあります。","wg":["～に","書き起こし","だけ"],"gloss":"～に / 書き起こし / だけ"},{"ar":"ممكن نسمع الجزء ده من التسجيل تاني؟","lat":"mumkin nismaʕ il-guzʔ da min it-tasgīl tāni?","ja":"録音のこの部分をもう一度聞いてもいいですか。","wg":["可能か","私たちが聞く","部分","この","～から","録音","もう一度"],"gloss":"可能か / 私たちが聞く / 部分 / この / ～から / 録音 / もう一度"}];
function catalogDrill433(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c,d]=catalogExamples433;
 const desk=i===373?`<details class="detail"><summary>図で照合｜どの資料に何が書いてある？</summary>
 <p>第13葉の裏には短い書き込みが見えます。旧目録と新目録について担当者の説明を聞き、どちらの欄に何を残すか選びましょう。</p>
 ${pick(phrase(373,3),'① 旧目録の調査メモに残すのは？',['余白に文字なし','該当の記述を見つけられず','追記ではない'],1,'hina が指すのは開いた目録です。写本の余白については判断を加えません。')}
 ${pick(phrase(373,9),'② 新目録に追記の説明があります。何が未記載ですか。',['ページ番号','追記の有無','追記の年'],2,'is-sana が年。miš maktūba はその項目に限った否定です。')}
 <details class="detail"><summary>図を開いて、写本と出典の番号を復唱する</summary>
 <svg viewBox="0 0 338 162" width="100%" style="display:block;max-width:440px;margin:auto" role="img" aria-label="左は写本の第13葉裏、右は新目録の30ページ。余白の書き込みを目録で調べた。">
 <rect width="338" height="162" rx="12" fill="#eff5f2"/>
 <path d="M32 15H128V105L117 116H32Z" stroke="#906444" fill="#fff1cd" stroke-width="2"/>
 <path d="M45 34H95M45 45H89M45 56H95M45 67H91M45 78H95M45 89H79" stroke="#735337" stroke-width="4"/>
 <rect x="102" y="46" width="21" height="34" rx="3" fill="#f8d4ae" stroke="#ac4416"/>
 <path d="M106 54H119M106 61H118M106 68H115" stroke="#803b25" stroke-width="2"/>
 <path d="M124 63H208" stroke="#ac4416" stroke-width="2" stroke-dasharray="4 4"/>
 <rect x="210" y="19" width="96" height="99" rx="5" fill="#175b54"/>
 <rect x="215" y="14" width="96" height="99" rx="4" fill="white" stroke="#175b54" stroke-width="2"/>
 <path d="M224 35H300M224 44H288M224 84H300M224 93H269" stroke="#476f69" stroke-width="3"/>
 <rect x="220" y="51" width="86" height="24" fill="#fae4ca"/>
 <g fill="#183e3b" font-size="14" font-weight="600" text-anchor="middle"><text x="263" y="68">後から追記</text><text x="80" y="143">写本　第13葉裏</text><text x="262" y="143">新目録　30頁</text></g></svg>
 <p>メモ例　写本第13葉裏、余白に書き込みあり。旧目録では該当記述を確認できず。新目録30頁によれば後の追記。年と筆者は未特定。別筆かどうかは引き続き要検討。</p></details>
 ${repeat(phrase(373,10),'担当者に、ページ番号だけでよいか聞いてみましょう。')}
 ${repeat(phrase(373,11),'担当者役で、記録すべき二つの項目を答えましょう。')}
 ${link('lesson/371/5','訪問129で筆跡の判断を復習','textbtn')}${link('talk/367','図書室で話す','textbtn')}${link('copticlisten/373','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音と書き起こしを照合する</summary>
 <p>共同で本文を見直す架空の場面です。音声は調査連絡用のカイロ口語です。調査対象のノビーン語の語形や実際の録音は含みません。</p>
 ${repeat(phrase(10,74),'公開の前に本文を一緒に確認してよいか尋ねます。見直しと公開の許可は別々に確認します。')}
 ${repeat(a,'食い違いに気づきました。録音と書き起こしのどちらにその語があるか、walla を使って聞きます。')}
 ${pick(b,'① 指摘された語を確認できるのは？',['録音だけ','書き起こしだけ','両方'],0,'tasgīl の g はガ行の子音。続く ī を伸ばして、舌先を上の歯の裏につけて l で閉じます。')}
 ${pick(c,'② 別の語についての返答です。今度は？',['録音だけ','書き起こしだけ','両方'],1,'tafrīġ の最後は、舌の奥で声を伴って摩擦を作る ġ。どちらも bass が範囲を限定します。')}
 ${repeat(d,'書き起こしの修正を急がず、該当区間の再生を依頼してください。')}
 ${i===10?link('lesson/373/3','教会訪問130で記載の有無を復習','textbtn'):link('lesson/10/74','調査編で本文を見直す','textbtn')}</details>`;
}
const seatExamples432=[{"ar":"فاضل كام مرّة؟","lat":"fāḍil kām marra?","ja":"あと何回ですか。","wg":["残っている","いくつ","回"],"gloss":"残っている / いくつ / 回"},{"ar":"مرّتين.","lat":"marratēn.","ja":"2回です。","wg":["回・双数"],"gloss":"回・双数"},{"ar":"مرّة كمان.","lat":"marra kamān.","ja":"あと1回です。","wg":["1回","さらに"],"gloss":"1回 / さらに"},{"ar":"ممكن نسمع التسجيل مرّة كمان؟","lat":"mumkin nismaʕ it-tasgīl marra kamān?","ja":"録音をもう一度聞いてもいいですか。","wg":["可能か","私たちが聞く","録音","1回","さらに"],"gloss":"可能か / 私たちが聞く / 録音 / 1回 / さらに"}];
function seatDrill432(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c,d]=seatExamples432;
 const desk=i===372?`<details class="detail"><summary>乗り場で聞く｜どちらに乗りますか</summary>
 <p>調査が早く終わりました。二台の車が出る条件を聞き、今すぐ出たいときにどちらへ向かうか考えましょう。</p>
 ${pick(phrase(372,5),'① 一台目の出発の合図は？',['最初の客の乗車','最後の客の乗車','運転手の交代'],1,'awwil ma を一息で捉えます。乗る人を示すのは āḫir rākib です。')}
 ${pick(phrase(372,9),'② 二台目を選ぶなら、時計の長針はどこ？',['12','3','6'],2,'wi-nuṣṣ は半時間を足す合図。長針は下です。')}
 <details class="detail"><summary>座席と時計の図で答え合わせ</summary>
 <svg viewBox="0 0 340 170" width="100%" style="display:block;max-width:460px;margin:auto" role="img" aria-label="一台目は残り1席。二台目は3時半に発車する架空の例。">
 <rect width="164" height="170" rx="14" fill="#e5f4f0"/><rect x="176" width="164" height="170" rx="14" fill="#fff1d7"/>
 <g font-size="14" font-weight="600" text-anchor="middle" fill="#183b3a"><text x="82" y="25">一台目</text><text x="258" y="25">二台目</text><text x="82" y="151">残り 1 席</text><text x="258" y="151">3 時 30 分</text></g>
 <rect x="22" y="39" width="120" height="88" rx="19" stroke="#31776c" stroke-width="2" fill="#fff"/>
 <path d="M38 55h17v18H38zM73 55h17v18H73zM108 55h17v18h-17zM38 92h17v18H38zM73 92h17v18H73z" fill="#31776c"/>
 <rect x="108" y="92" width="17" height="18" rx="2" fill="#fff1d7" stroke="#b54a16" stroke-width="2.5" stroke-dasharray="4 2"/>
 <circle cx="258" cy="83" r="46" fill="white" stroke="#a14b28" stroke-width="3"/>
 <path d="M258 40v6M301 83h-6M258 126v-6M215 83h6" stroke="#a14b28" stroke-width="3"/>
 <path d="M258 116V83l23 6.16" fill="none" stroke="#183b3a" stroke-width="5" stroke-linecap="round"/></svg>
 <p>点線の席を指でふさぐと満席。二台目の時計は乗客が何人増えても同じです。座席配置と時刻は練習用です。</p></details>
 ${repeat(phrase(372,10),'一台目を指して、自分が乗ればすぐ出発するか聞いてください。')}
 ${link('lesson/54/0','逆方向の移動を復習','textbtn')}${link('talk/366','係員と話す','textbtn')}${link('travellisten/372','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音をあと何回聞く？</summary>
 <p>協力者と録音を再生する架空の場面です。ここで話すのは調査連絡用のカイロ口語です。ノビーン語の発話や実際の調査録音は含みません。</p>
 ${repeat(phrase(10,446),'まず、再生前に「分かりました。何回ですか」と尋ねます。')}
 ${repeat(a,'途中で残りの回数を聞きます。最初に「残っている」を足しましょう。')}
 ${pick(b,'① 返事を聞いて、残りの回数を選びます。',['2回','1回','0回'],0,'marra の双数形 marratēn。語尾の ē を伸ばして n で閉じます。')}
 ${pick(c,'② 一度再生しました。今の返事の意味は？',['最初から','さらに1回','さらに2回'],1,'指を一本だけ残して marra kamān。kām「いくつ」と kamān「さらに」は長い母音の位置が違います。')}
 ${repeat(d,'続けてもよいか相手に確認します。「録音をもう一度聞いてもいいですか」。返事を待ってから再生します。')}
 ${i===10?link('lesson/372/2','旅行129で残席を尋ねる','textbtn'):link('lesson/10/446','調査編で回数を復習','textbtn')}</details>`;
}
const handExamples431=[{"ar":"أوّل الكلمة واضح.","lat":"awwil il-kilma wāḍiḥ.","ja":"語頭ははっきり聞こえます。","wg":["初め","語の","明瞭だ"],"gloss":"初め / 語の / 明瞭だ"},{"ar":"آخر الكلمة مش واضح.","lat":"āḫir il-kilma miš wāḍiḥ.","ja":"語末ははっきり聞こえません。","wg":["終わり","語の","否定","明瞭だ"],"gloss":"終わり / 語の / 否定 / 明瞭だ"},{"ar":"ممكن نسمع آخر الكلمة تاني؟","lat":"mumkin nismaʕ āḫir il-kilma tāni?","ja":"語末をもう一度聞いてもいいですか。","wg":["可能か","私たちが聞く","終わり","語の","もう一度"],"gloss":"可能か / 私たちが聞く / 終わり / 語の / もう一度"}];
function handDrill431(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c]=handExamples431;
 const desk=i===371?`<details class="detail"><summary>図で確認｜調査メモの「観察」と「推測」を埋める</summary>
 <svg viewBox="0 0 332 172" width="100%" style="display:block;max-width:440px;margin:auto" role="img" aria-label="第13葉の裏。中央の本文と、右の余白の短い書き込みの位置を示す模式図。筆跡の異同は未判定。">
 <rect x="2" y="2" width="328" height="168" rx="12" fill="#f3f6f3"/>
 <path d="M26 13H195V149L176 158H26Z" fill="#fff2d7" stroke="#aa8753" stroke-width="1.5"/>
 <path d="M48 40H139M48 52H133M48 64H139M48 76H124M48 88H137M48 100H132M48 112H139M48 124H90" stroke="#735b44" stroke-width="4" stroke-linecap="round"/>
 <rect x="149" y="56" width="38" height="45" rx="4" fill="#cef1e7" stroke="#147262"/>
 <path d="M156 66H181M156 75H177M156 84H180M156 93H168" stroke="#735b44" stroke-width="3"/>
 <path d="M94 40V26H210M187 76H210" stroke="#147262" stroke-width="1.6" fill="none"/>
 <g font-size="14" font-weight="600" fill="#154d47"><text x="218" y="31">本文</text><text x="218" y="73">余白の</text><text x="218" y="92">書き込み</text><text x="218" y="145">13v（裏）</text></g></svg>
 <p>図は文字の位置だけを示します。音声を聞き、観察できたことと、まだ判断できないことを一行ずつメモしましょう。</p>
 ${pick(phrase(371,3),'① 「観察」の欄に書けることは？',['本文が欠けている','余白の文字が読める','書き手が二人いる'],1,'wāḍiḥ は文字が明瞭ということです。人数は分かりません。')}
 ${pick(phrase(371,5),'② 「担当者の推測」の欄に残すのは？',['同じ手かもしれない','別の葉かもしれない','別の手かもしれない'],2,'yimkin で推測と分かります。tāni が修飾するのは ḫaṭṭ です。')}
 ${repeat(phrase(371,10),'担当者に、筆跡についてどう書くか聞いてみましょう。')}
 ${repeat(phrase(371,11),'今度は担当者として、断定を避けるように伝えます。')}
 ${link('lesson/369/6','訪問128で表裏を復習','textbtn')}${link('talk/365','図書室で相談','textbtn')}${link('copticlisten/371','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜語頭と語末、どこをもう一度聞く？</summary>
 <p>協力者と録音を確認する架空の場面です。音声はすべて調査用のカイロ口語です。調査対象のノビーン語の音や語形は提示しません。</p>
 ${repeat(phrase(10,209),'録音を聞いたあと「でも語末はまだはっきりしません」と伝えてください。')}
 ${pick(a,'① 聞き取れたのはどこですか。',['語頭','語末','語全体'],0,'awwil の w を少し長く保ちます。最初を表す語です。')}
 ${pick(b,'② 記録にどう残しますか。',['語末音なし','語末が不明瞭','語頭が不明瞭'],1,'āḫir では長い ā の後に ḫ が続きます。miš wāḍiḥ は不明瞭という判断です。音の有無は保留します。')}
 ${repeat(c,'指で語の終わりを示し、そこをもう一度聞いてよいか尋ねてください。文末の tāni は「もう一度」、名詞 ḫaṭṭ の後では「別の」です。')}
 ${i===10?link('lesson/371/5','訪問129で推測の言い方を復習','textbtn'):link('lesson/10/209','調査編で語末の聞き取りを復習','textbtn')}</details>`;
}
const museumExamples430=[{"ar":"التسجيل رقم تلاتة.","lat":"it-tasgīl raʔm talāta.","ja":"録音は3番です。","wg":["録音","番号","3"],"gloss":"録音 / 番号 / 3"},{"ar":"الجزء رقم تلاتين.","lat":"il-guzʔ raʔm talatīn.","ja":"区間は30番です。","wg":["区間","番号","30"],"gloss":"区間 / 番号 / 30"},{"ar":"تلاتة رقم التسجيل ولّا رقم الجزء؟","lat":"talāta raʔm it-tasgīl walla raʔm il-guzʔ?","ja":"3は録音番号ですか、それとも区間番号ですか。","wg":["3","番号","録音の","それとも","番号","区間の"],"gloss":"3 / 番号 / 録音の / それとも / 番号 / 区間の"},{"ar":"رقم التسجيل تلاتة، ورقم الجزء تلاتين.","lat":"raʔm it-tasgīl talāta, wi-raʔm il-guzʔ talatīn.","ja":"録音番号は3で、区間番号は30です。","wg":["番号","録音の","3","そして・番号","区間の","30"],"gloss":"番号 / 録音の / 3 / そして・番号 / 区間の / 30"}];
function museumDrill430(i){
 const {pick,repeat}=listeningTools426();
 const [file,part,which,both]=museumExamples430;
 const desk=i===370?`<details class="detail"><summary>案内図を見て、資料までの順路を言う</summary>
 <p>博物館の受付で二つの数字を聞き取ります。まず音だけで、メモに書く欄と数字を組み合わせてください。</p>
 ${pick(phrase(370,2),'① 目録で示した資料の番号は？',['٣（3）','٣٠（30）','٧（7）'],1,'talatīn の後ろで ī が伸び、n で閉じます。')}
 ${pick(phrase(370,5),'② 地図で探す場所は？',['第7室','第30室','第3室'],2,'ʔāʕa に続く番号は talāta。真ん中の ā が長く、最後は短い a です。')}
 <details class="detail"><summary>図を開いて、外側から順に復唱する</summary>
 <svg viewBox="0 0 330 195" width="100%" style="display:block;max-width:430px;margin:auto" role="img" aria-label="架空の第3展示室の中にケース7番。その中に資料30番。">
 <rect width="330" height="195" rx="15" fill="#f9edd4"/>
 <path d="M66 175H17V19H313V175H121" fill="none" stroke="#774829" stroke-width="6"/>
 <path d="M67 175V123A52 52 0 0 1 119 175" stroke="#855e41" stroke-width="1.8" fill="none"/>
 <rect x="100" y="55" width="193" height="103" rx="5" fill="#e1f3f1" stroke="#186b66" stroke-width="3"/>
 <g fill="#1c514e" font-weight="bold" font-size="15"><text x="32" y="43">展示室　٣</text><text x="114" y="79">ケース　٧</text></g>
 <path d="M168 90l30 4-4 12q30 30-1 39h-29q-24-17 7-39Z" fill="#bf6e42" stroke="#763d26" stroke-width="2"/>
 <path d="M160 121q21 6 43 3m-46 5q23 6 48 3" stroke="#ffdf93" stroke-width="3" fill="none"/>
 <rect x="215" y="113" width="68" height="30" fill="#fff8e9" stroke="#866143"/><text x="249" y="133" text-anchor="middle" font-size="14" fill="#663e22">資料 ٣٠</text>
 </svg><p>地図で部屋、室内でケース、ケース内で資料のラベルを指します。図の数字は架空です。</p>
 ${repeat(phrase(370,10),'展示室、ケース、資料の順で、名詞の直後に番号を添えて確認しましょう。')}</details>
 ${repeat(phrase(66,2),'もし展示が見当たらなければ、今は収蔵庫にあるかと尋ねてみましょう。')}
 ${link('lesson/75/4','資料の登録番号と展示室を復習','textbtn')}${link('talk/364','受付と話す','textbtn')}${link('travellisten/370','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音番号と区間番号を聞き直す</summary>
 <p>再生の許可を得た録音の一部を共同で聞く設定です。区間には調査用の番号を付けています。会話は連絡用のカイロ口語の作例です。調査対象のノビーン語や実際の録音は使いません。</p>
 ${pick(part,'① 最初に聞こえた番号はどの欄に書きますか。',['録音3番','区間3番','区間30番'],2,'guzʔ は部分。語末で声を止めます。続く番号は ī が長い talatīn。')}
 ${pick(file,'② もう一方の欄に何と書きますか。',['録音3番','録音30番','区間30番'],0,'tasgīl が録音です。talāta の真ん中の ā を聞いて3と書きます。')}
 <p>覚え方は「3は真ん中、30は後ろ」。ta-lā-ta では真ん中で手を伸ばし、ta-la-tīn では最後で手を伸ばして n で閉じます。</p>
 ${repeat(which,'3が録音か区間か、walla で二択にして聞き返してください。')}
 ${repeat(both,'手帳を見ず、録音と区間の両方を番号付きで復唱してください。')}
 ${repeat(phrase(10,326),'再生位置を指して、この部分をもう一度一緒に聞いてよいか尋ねてください。')}
 ${link('lesson/10/211','2番目と番号2を復習','textbtn')}
 ${i===10?link('lesson/370/5','旅行128の案内図で復習','textbtn'):link('lesson/10/326','調査編で再生を依頼','textbtn')}</details>`;
}
const sideExamples429=[{"ar":"التسجيل التاني؟","lat":"it-tasgīl it-tāni?","ja":"2番目の録音ですか。","wg":["その録音","2番目の"],"gloss":"その録音 / 2番目の"},{"ar":"التسجيل رقم اتنين؟","lat":"it-tasgīl raʔm itnēn?","ja":"録音番号2ですか。","wg":["録音","番号","2"],"gloss":"録音 / 番号 / 2"},{"ar":"التسجيل التاني رقمه تلاتاشر.","lat":"it-tasgīl it-tāni raʔmu talattāšar.","ja":"2番目の録音の番号は13です。","wg":["その録音","2番目の","その番号","13"],"gloss":"その録音 / 2番目の / その番号 / 13"},{"ar":"ممكن نسمع آخر الكلمة تاني؟","lat":"mumkin nismaʕ āḫir il-kilma tāni?","ja":"語末をもう一度聞けますか。","wg":["できる","私たちが聞く","末尾","語の","もう一度"],"gloss":"できる / 私たちが聞く / 末尾 / 語の / もう一度"}];
function sideDrill429(i){
 const {pick,repeat}=listeningTools426();
 const [order,id,pair,again]=sideExamples429;
 const desk=i===369?`<details class="detail"><summary>図書室の照合票｜第13葉の写真を選ぶ</summary>
 <p>この手帳では一枚の葉の表を r（recto）、裏を v（verso）で記します。二つの記号は書誌用の略号です。画像一覧には写真13番・14番があります。担当者の答えを聞いて、手帳の各欄に入る写真を選びましょう。</p>
 ${pick(phrase(369,7),'① 写真13番についての返答です。どの欄に入れますか。',['13r','13v','14v'],1,'liḍ-ḍahr で裏面。写真を替えても葉番号は13のままです。')}
 ${pick(phrase(369,9),'② 写真14番を指して答えています。どの欄に入れますか。',['14r','13v','13r'],2,'lil-wišš は表面。14は画像の番号です。')}
 ${repeat(phrase(369,10),'番号の小さい順に読まず、表を先に、裏を後にして復唱してください。')}
 <details class="detail"><summary>図で照合する</summary>
 <svg viewBox="0 0 328 188" width="100%" style="display:block;max-width:450px;margin:auto" role="img" aria-label="第13葉一枚を裏返す。表13rは写真14番、裏13vは写真13番。見開きではない。">
 <rect width="328" height="188" fill="#faf4e7" rx="15"/>
 <g fill="#fffcf4" stroke="#885831" stroke-width="1.6"><path d="M26 19h77l15 15v93H26Z"/><path d="M210 34l15-15h77v108h-92Z"/></g>
 <path d="M103 19v15h15m92 0h15V19" stroke="#885831" fill="#ead1a4"/>
 <g fill="none" stroke="#ac8c67" stroke-width="3"><path d="M41 74h62m-62 11h50m-50 11h62m-62 11h29M226 74h61m-61 11h61m-61 11h32"/></g>
 <path d="M133 72q31-51 62 0l-15-5m15 5-1-15" fill="none" stroke="#296354" stroke-width="3"/>
 <g text-anchor="middle" font-size="16" font-weight="bold" fill="#164e48"><text x="72" y="56">13r　表</text><text x="256" y="56">13v　裏</text><text x="164" y="94" font-size="12">裏返す</text>
 <text x="72" y="155">写真 14</text><text x="256" y="155">写真 13</text></g>
 <text x="164" y="179" text-anchor="middle" font-size="12" fill="#714321">請求記号 30　同じ一葉の両面</text></svg>
 <p>図は同じ紙の両面を別々に描いたものです。写真13番だけを見て「13r」と推測せず、面の情報も確かめます。実際の記号は所蔵先の目録に合わせます。</p></details>
 ${link('lesson/367/6','訪問127で請求記号を復習','textbtn')}${link('talk/363','担当者と照合する','textbtn')}${link('copticlisten/369','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜2番目と録音番号2を区別する</summary>
 <p>調査用カイロ口語の架空の作例です。再生に同意を得た録音を、番号2、13の順に並べています。調査対象のノビーン語や実際の録音は含みません。</p>
 ${pick(order,'① 確認しているのはどちらの録音ですか。',['番号2','番号13','両方'],1,'it-tāni は一覧の2番目。順に指を滑らせると13で止まります。')}
 ${pick(id,'② 今度はどちらですか。',['番号2','番号13','両方'],0,'raʔm の後の itnēn は番号の値。並べ替えてもこの番号を探します。')}
 ${repeat(pair,'2番目の録音が何番か、順番と番号の両方を言ってください。')}
 ${repeat(phrase(10,211),'どの録音のどこが聞き取りにくいか、「2番目」「語末」を使って伝えます。')}
 ${repeat(again,'もう一度、語末を聞きたいと申し出ましょう。')}
 <p>名詞に続く it-tāni は「2番目の」。最後の依頼では文末の tāni が「もう一度」です。語末が不鮮明なら、音がなかったと決めずに聞き直します。</p>
 ${i===10?link('lesson/369/6','写真の番号でも練習','textbtn'):link('lesson/10/211','調査編で語末の聞き取りに戻る','textbtn')}</details>`;
}
const rideExamples428=[{"ar":"ممكن تستنّى شوية؟","lat":"mumkin tistanna šuwayya?","ja":"少し待っていただけますか。","wg":["できる","待つ〈男〉","少し"],"gloss":"できる / 待つ〈男〉 / 少し"},{"ar":"ممكن ترجع بعدين؟","lat":"mumkin tirgaʕ baʕdēn?","ja":"後でまた来ていただけますか。","wg":["できる","戻る〈男〉","後で"],"gloss":"できる / 戻る〈男〉 / 後で"},{"ar":"نستنى شوية ولّا نرجع للكلمة دي بعدين؟","lat":"nistanna šuwayya walla nirgaʕ lil-kilma di baʕdēn?","ja":"少し待ちましょうか。それとも後でこの語に戻りましょうか。","wg":["私たちが待つ","少し","それとも","私たちが戻る","～へ・語","この〈女単〉","後で"],"gloss":"私たちが待つ / 少し / それとも / 私たちが戻る / ～へ・語 / この〈女単〉 / 後で"},{"ar":"استنّي شوية، لو سمحتي.","lat":"istanni šuwayya, law samaḥti.","ja":"少し待ってください。","wg":["待って〈女〉","少し","もし","許してくれたら〈女〉"],"gloss":"待って〈女〉 / 少し / もし / 許してくれたら〈女〉"},{"ar":"ارجعي بعدين، لو سمحتي.","lat":"irgaʕi baʕdēn, law samaḥti.","ja":"後で戻ってきてください。","wg":["戻って〈女〉","後で","もし","許してくれたら〈女〉"],"gloss":"戻って〈女〉 / 後で / もし / 許してくれたら〈女〉"}];
function rideDrill428(i){
 const {pick,repeat}=listeningTools426();
 const [a,b,c,d,e]=rideExamples428;
 const drive=i===368?`<details class="detail"><summary>配車メモを完成する｜待機と迎え、何時にどこで？</summary>
 <p>架空の行程です。宿を8時に出て、9時に現地で車を降りました。受付の最初の提案と、客の希望を聞き分けましょう。</p>
 ${pick(phrase(368,4),'① 客の希望をメモすると？',['片道に変更','車は一度離れて戻る','運転手が待機'],1,'laʔ は待機案への返事。tirgaʕ と tāḫudni で迎えを頼みます。')}
 ${pick(phrase(368,8),'② 2時間を数え始めるのは？',['8時の出発','予約時','9時の到着'],2,'il-wuṣūl が到着。出発時刻から計算すると1時間ずれます。')}
 ${repeat(phrase(368,10),'受付に、車がいつ戻るかを「到着から」と起点も含めて復唱してください。')}
 <details class="detail"><summary>図で答え合わせ</summary>
 <svg viewBox="0 0 320 160" width="100%" style="display:block;max-width:440px;margin:auto" role="img" aria-label="8時に宿を出発。9時に現地着。車は一度離れ、2時間後の11時に同じ門に戻る。">
 <rect width="320" height="160" rx="14" fill="#fcf4e4"/>
 <g fill="#174e4e" text-anchor="middle" font-size="12" font-weight="600"><text x="38" y="24">8:00</text><text x="124" y="24">9:00</text><text x="277" y="24">11:00</text><text x="38" y="94">宿を出る</text><text x="124" y="94">門で降りる</text><text x="277" y="94">同じ門で乗る</text><text x="200" y="143">到着から2時間</text></g>
 <g fill="#d9a55e" stroke="#70472c" stroke-width="2"><path d="M20 74V36h36v38H43V61H33v13Z"/><path d="M106 74V36h36v38h-9V59a9 9 0 0 0-18 0v15Z M259 74V36h36v38h-9V59a9 9 0 0 0-18 0v15Z"/></g>
 <path stroke="#70472c" stroke-width="5" d="M28 45h6m8 0h6M28 53h6m8 0h6"/>
 <g fill="none" stroke="#146d6a" stroke-width="2.5"><path d="M64 59h33m-7-7 7 7-7 7M124 105v15h153v-15"/><path stroke-dasharray="4 4" d="M150 65Q200 5 250 65"/><path d="M239 61l11 4-1-11"/></g>
 <path fill="#bd562a" d="M180 64v-9l7-3 5-8h17l6 8 7 3v9Z"/><path fill="#fff" d="M191 52l3-6h13l4 6Z"/><g fill="#243d43"><circle cx="189" cy="64" r="5"/><circle cx="213" cy="64" r="5"/></g></svg>
 <p>迎えは11時。往復を頼んでも、運転手が2時間待つとは限りません。門を指して「同じ場所」と念を押しましょう。</p></details>
 ${link('lesson/366/6','旅行126で合流時刻を復習','textbtn')}${link('talk/362','宿で車を相談','textbtn')}${link('travellisten/368','聞き取り5問','textbtn')}</details>`:'';
 return drive+`<details class="detail"><summary>ノビーン語調査｜その場で待つ・後で来る・語に戻る</summary>
 <p>調査の準備がまだ整っていない場面です。やり取りはすべて連絡用のカイロ口語の作例です。調査対象のノビーン語は収録していません。</p>
 ${pick(a,'① 男性の協力者に頼んだことは？',['少し待つ','今すぐ話す','後で来る'],0,'tistanna はその場で待つこと。指を机に置いたまま、重なる n を保ちます。')}
 ${pick(b,'② 今度はどうしてもらいますか。',['すぐに録音する','後で戻る','その場で待つ'],1,'tirgaʕ の最後は ʕ。baʕdēn で後の時点を示します。')}
 ${repeat(d,'今度は女性の協力者に「少し待ってください」と依頼形で言ってみましょう。')}
 ${repeat(e,'同じ相手に、後で戻ってほしいと頼みましょう。語末の -i と、丁寧に添える samaḥti に注意。')}
 <p>面談中に難しい語が出てきました。今度は人の移動から、話題を戻す提案に切り替えます。指を該当語に戻しながら nirgaʕ lil-kilma と言いましょう。</p>
 ${repeat(c,'少し待つか、この語に後で戻るか、walla で二つの案をつないでください。')}
 ${repeat(phrase(10,273),'「後で」を「最後に」に絞り、この語に戻ることを提案してください。')}
 ${i===10?link('lesson/368/4','旅行127で車が戻る表現を復習','textbtn'):link('lesson/10/273','調査編で語に戻る提案を復習','textbtn')}</details>`;
}
const folioExamples427=[{"ar":"ده رقم التسجيل ولّا رقم السطر؟","lat":"da raʔm it-tasgīl walla raʔm is-saṭr?","ja":"これは録音番号ですか、それとも行番号ですか。","wg":["これ","番号","録音の","それとも","番号","行の"],"gloss":"これ / 番号 / 録音の / それとも / 番号 / 行の"},{"ar":"ده رقم السطر، مش رقم التسجيل.","lat":"da raʔm is-saṭr, miš raʔm it-tasgīl.","ja":"これは行番号です。録音番号ではありません。","wg":["これ","番号","行の","～ではない","番号","録音の"],"gloss":"これ / 番号 / 行の / ～ではない / 番号 / 録音の"},{"ar":"التسجيل تلاتاشر، والسطر تلاتين.","lat":"it-tasgīl talattāšar, wis-saṭr talatīn.","ja":"録音は13番、行は30行目です。","wg":["録音","13","そして＋行","30"],"gloss":"録音 / 13 / そして＋行 / 30"},{"ar":"يعني رقم التسجيل تلاتاشر، ورقم السطر تلاتين؟","lat":"yaʕni raʔm it-tasgīl talattāšar, wi-raʔm is-saṭr talatīn?","ja":"つまり、録音番号は13で、行番号が30ですね？","wg":["つまり","番号","録音の","13","そして＋番号","行の","30"],"gloss":"つまり / 番号 / 録音の / 13 / そして＋番号 / 行の / 30"}];
function folioDrill427(i){
 const {pick,repeat}=listeningTools426();
 const [which,line,pair,confirm]=folioExamples427;
 const desk=i===367?`<details class="detail"><summary>電話を聞いて要旨の二欄を訂正する</summary>
 <p>送付済みの要旨では請求記号が13、葉番号が30です。担当者の返事を一つずつ聞き、新しい数字を選んでください。</p>
 ${pick(phrase(367,3),'① 請求記号の欄に入れるのは？',['13（١٣）','30（٣٠）','3（٣）'],1,'talatīn の長い ī を聞き取りましょう。')}
 ${pick(phrase(367,5),'② 葉番号の欄に入れるのは？',['30（٣٠）','3（٣）','13（١٣）'],2,'talattāšar の š が目印。後ろの数字は否定されています。')}
 ${repeat(phrase(367,6),'今選んだ二つを、請求記号から欄名と一緒に復唱しましょう。')}
 <details class="detail"><summary>答えを図で確認する</summary>
 <svg viewBox="0 0 320 126" width="100%" style="max-width:420px;display:block;margin:auto" role="img" aria-label="左は請求記号30の写本。右はその写本の第13葉。">
 <g stroke="#70472c" stroke-width="2"><rect x="26" y="9" width="89" height="91" rx="4" fill="#b46d41"/><path fill="#fff2cc" d="M32 88h80v9H32q-8-4 0-9"/><path d="M47 10v77M26 23h21M26 74h21" fill="none"/><rect x="56" y="30" width="49" height="34" fill="#fff2cc"/>
 <path d="M203 8h81v93h-81z" fill="#fff5df"/><path d="M214 38h57m-57 10h51m-51 10h57m-57 10h45m-45 10h56" opacity=".45"/></g>
 <path d="M132 52h53m-9-8 9 8-9 8" fill="none" stroke="#147064" stroke-width="3"/>
 <g text-anchor="middle" fill="#352416" font-size="23"><text x="80" y="54">٣٠</text><text x="265" y="29">١٣</text></g>
 <g font-size="13" fill="currentColor" text-anchor="middle"><text x="71" y="120">請求記号 30</text><text x="244" y="120">第13葉</text></g></svg>
 <p>一冊を指定して、その中の葉を指定します。表と裏で葉番号は同じです。必要な面は所蔵先の表記に合わせて別に確認しましょう。</p></details>
 ${link('lesson/365/10','訪問126で送付条件を復習','textbtn')}${link('talk/361','図書室に電話する','textbtn')}${link('copticlisten/367','聞き取り5問','textbtn')}</details>`:'';
 return desk+`<details class="detail"><summary>ノビーン語調査｜録音番号と書き起こしの行番号</summary>
 <p>録音と書き起こしを照合する架空の作業です。音声は調査班で使うカイロ口語です。調査対象のノビーン語の発話や実際の記録は含みません。</p>
 ${repeat(phrase(10,192),'まず、どのファイルを確認したのか尋ねましょう。')}
 ${repeat(which,'次に、手帳の数字が録音番号か行番号かを尋ねます。')}
 ${pick(line,'手帳の数字は何を指していますか。',['行番号','録音番号','電話番号'],0,'is-saṭr が行です。録音番号のほうを miš で退けます。')}
 ${pick(pair,'二つの番号を照合します。どの箇所を開きますか。',['録音30・13行目','録音13・30行目','録音13・13行目'],1,'it-tasgīl の次は -tāšar、wis-saṭr の次は -tīn です。')}
 ${repeat(confirm,'耳を指して録音番号、指先で行をなぞって行番号。欄名を両方付けて確認してください。')}
 ${i===10?link('lesson/367/6','訪問127で二つの番号を復唱','textbtn'):link('lesson/10/192','調査編で対象ファイルを確認','textbtn')}</details>`;
}
const pickupExamples426=[{"ar":"الساعة تلاتة إلّا ربع.","lat":"is-sāʕa talāta illa rubʕ.","ja":"3時15分前です。","wg":["～時","3","～を引いて","15分"],"gloss":"～時 / 3 / ～を引いて / 15分"},{"ar":"الساعة تلاتة وربع.","lat":"is-sāʕa talāta wi-rubʕ.","ja":"3時15分です。","wg":["～時","3","＋15分"],"gloss":"～時 / 3 / ＋15分"},{"ar":"قدّام مدخل المكتبة، الساعة تلاتة وربع بعد الضهر، صحّ؟","lat":"ʔuddām madḫal il-maktaba, is-sāʕa talāta wi-rubʕ baʕd iḍ-ḍuhr, ṣaḥḥ?","ja":"図書館の入口の前で、午後3時15分ですね？","wg":["～の前に","入口","図書館の","～時","3","＋15分","～の後","正午","正しい"],"gloss":"～の前に / 入口 / 図書館の / ～時 / 3 / ＋15分 / ～の後 / 正午 / 正しい"},{"ar":"الساعة تمانية إلّا ربع.","lat":"is-sāʕa tamānya illa rubʕ.","ja":"8時15分前（7時45分）です。","wg":["～時","8","～を引いて","15分"],"gloss":"～時 / 8 / ～を引いて / 15分"},{"ar":"الساعة تمانية وربع.","lat":"is-sāʕa tamānya wi-rubʕ.","ja":"8時15分です。","wg":["～時","8","＋15分"],"gloss":"～時 / 8 / ＋15分"}];
function quarterClock426(hour,minute,label){
 const angle=30*hour+minute/2;
 const color=minute===45?'#ae4323':'#00695d';
 return `<svg viewBox="-52 -52 104 104" width="104" height="104" role="img" aria-label="${label}">
 <circle r="49" fill="#fffcf4" stroke="#52666a"/>
 <path d="M0 -46 A46 46 0 0 ${minute===45?0:1} ${minute===45?-46:46} 0" fill="none" stroke="${color}" stroke-width="5"/>
 ${Array.from({length:12},(_,k)=>'<path transform="rotate('+k*30+')" d="M0 -42v4" stroke="#425562" stroke-width="2"/>').join('')}
 <g fill="#17364b" text-anchor="middle" font-size="11"><text y="-27">12</text><text x="31" y="4">3</text><text y="35">6</text><text x="-31" y="4">9</text></g>
 <path d="M0 0V-22" transform="rotate(${angle})" stroke="#17364b" stroke-width="5" stroke-linecap="round"/>
 <path d="M0 0V-39" transform="rotate(${minute*6})" stroke="${color}" stroke-width="2.4"/><circle r="3" fill="#17364b"/></svg>`;
}
function pickupDrill426(i,j){
 const {hear,show,pick,repeat}=listeningTools426();
 const [early,late,confirm,minus,plus]=pickupExamples426;
 const face=(c,h,m,label)=>`<div style="flex:1 1 230px;min-width:0;text-align:center">${quarterClock426(h,m,label)}<p><b>${label}</b></p>${show(c)}<div class="line middle">${hear(c,'聞く')}</div></div>`;
 const travel=i===366?`<details class="detail" ${j===7?'open':''}><summary>時計で比べる｜15分前と15分過ぎ</summary>
 <p>長針だけを見てみましょう。左なら12まであと四分の一周、右なら12から四分の一周進んでいます。短針はどちらも8の近くです。</p>
 <div style="display:flex;flex-wrap:wrap;gap:12px">${face(minus,7,45,'07:45　8時 − 15分')}${face(plus,8,15,'08:15　8時 ＋ 15分')}</div>
 ${pick(phrase(366,3),'旅行者はどう動きますか。',['船着き場へ行く','今いる玄関で待つ','ホテルに戻る'],1,'電話の向こうから見た「そちら」が、旅行者にとっての「ここ」です。')}
 ${pick(phrase(366,7),'手帳の7時45分から何分ずらしますか。',['15分早く','15分遅く','30分遅く'],2,'8時までの15分と8時からの15分を合わせて30分です。')}
 ${repeat(phrase(366,10),'手帳を閉じ、合流場所と新しい時刻を一緒に言ってください。')}
 ${link('talk/360','運転手と話す','textbtn')}${link('travellisten/366','聞き取り5問','textbtn')}${link('time','時間の表現へ','textbtn')}</details>`:'';
 return travel+`<details class="detail"><summary>ノビーン語調査｜図書館前での約束を15分ずらす</summary>
 <p>面談の約束は午後3時、図書館の入口前です。協力者から来た二通りの変更案を聞き分けましょう。音声は調査の連絡に使うカイロ口語で、ノビーン語の資料は含みません。架空の練習です。</p>
 ${repeat(phrase(10,402),'まず元の約束を復唱します。')}
 ${pick(late,'変更案Aは何時ですか。',['14:45','15:15','15:30'],1,'wi- で15分を足します。')}
 ${pick(early,'変更案Bは何時ですか。',['14:45','15:15','15:30'],0,'illa なら3時まであと15分です。')}
 ${repeat(confirm,'Aに決まりました。入口の前という場所を残し、新しい時刻を入れて聞き返します。')}
 ${i===10?link('lesson/366/7','旅行126の時計で復習','textbtn'):link('lesson/10/402','調査編で面談の約束を復習','textbtn')}</details>`;
}
const mailExamples425=[{"ar":"الملاحظة بسّ، مش التسجيل.","lat":"il-mulāḥẓa bass, miš it-tasgīl.","ja":"メモだけです。録音は含めません。","wg":["そのメモ","だけ","～ではない","その録音"],"gloss":"そのメモ / だけ / ～ではない / その録音"},{"ar":"حاضر، مش هبعت التسجيل.","lat":"ḥāḍir, miš habʕat it-tasgīl.","ja":"分かりました。録音は送りません。","wg":["了解","否定","私が送る予定だ","その録音"],"gloss":"了解 / 否定 / 私が送る予定だ / その録音"},{"ar":"العنوان غلط؟ طب مش هبعت دلوقتي.","lat":"il-ʕinwān ġalaṭ? ṭab miš habʕat dilwaʔti.","ja":"宛先が違いますか。では今は送りません。","wg":["その宛先","間違い","では","否定","私が送る予定だ","今"],"gloss":"その宛先 / 間違い / では / 否定 / 私が送る予定だ / 今"}];
function listeningTools426(){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const pick=(c,label,choices,answer,why)=>`<div class="notebox" data-consent="${answer}" data-why="${esc(why)}"><b>${label}</b>
 <div class="line">${hear(c,'聞く')}</div><div class="line">${choices.map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>読みと意味</summary>${show(c)}</details></div>`;
 const repeat=(c,prompt)=>`<p>${prompt}</p><details class="detail"><summary>発話例と音声</summary>${show(c)}<div class="line">${hear(c,'復唱')}</div></details>`;
 return {hear,show,pick,repeat};
}
function mailDrill425(i){
 const {hear,show,pick,repeat}=listeningTools426();
 const [memo,exclude,hold]=mailExamples425;
 return (i===365?`<details class="detail"><summary>送信前に宛先と添付を選ぶ</summary>
 ${pick(phrase(365,7),'宛先を一つだけ残しましょう。',['担当者個人','図書室','学会事務局'],1,'miš より前の īmēl il-maktaba が指定先です。')}
 ${pick(phrase(365,10),'添付するのはどれですか。',['写真入りの要旨','写本の写真','文字だけの要旨'],2,'min ġēr が後ろの写真を除きます。')}
 ${link('lesson/363/4','写真の配布条件を復習','textbtn')}${link('talk/359','担当者と話す','textbtn')}${link('copticlisten/365','聞き取り5問','textbtn')}</details>`:'')+
 `<details class="detail"><summary>ノビーン語調査｜メモだけを送る、宛先が違えば保留する</summary>
 <p>調査協力者と送信前に確認する架空の会話です。ここで話すのは調査用のカイロ口語です。調査対象のノビーン語の発話は含みません。</p>
 ${repeat(phrase(10,242),'送信ボタンに触れる前に、宛先を一緒にもう一度確認したいと伝えましょう。')}
 ${pick(memo,'協力者が受け取りたいものは？',['録音だけ','メモだけ','メモと録音'],1,'bass の直前だけを残し、miš の直後を外します。宛先は別に確認します。')}
 ${repeat(exclude,'添付欄から音声を外し、「了解しました。録音は送りません」と答えてください。')}
 ${pick(hold,'宛先が違うと分かりました。今どうしますか。',['送信を保留','メモだけすぐ送る','別の人へ転送'],0,'miš ＋未来形は「送らない」。dilwaʔti は「今」です。')}
 <p>記憶の手がかりは二つの欄です。添付欄では bass で範囲を絞り、宛先欄に誤りがあれば miš habʕat でいったん止めます。</p>
 ${i===10?link('lesson/365/0','訪問126で送付先を復習','textbtn'):link('lesson/10/242','調査編で宛先確認を復習','textbtn')}</details>`;
}
const printExamples424=[{"ar":"نسختين، كلّ نسخة صفحة واحدة.","lat":"nusḫitēn, kull nusḫa ṣafḥa waḥda.","ja":"2部で、各部は1ページです。","wg":["控え・双数","それぞれの","控え","ページ","1・女単"],"gloss":"控え・双数 / それぞれの / 控え / ページ / 1・女単"},{"ar":"نسخة واحدة، صفحتين.","lat":"nusḫa waḥda, ṣafḥitēn.","ja":"1部で、2ページです。","wg":["控え","1・女単","ページ・双数"],"gloss":"控え / 1・女単 / ページ・双数"},{"ar":"يعني سطرين، مش صفحتين؟","lat":"yaʕni saṭrēn, miš ṣafḥitēn?","ja":"つまり2行で、2ページではないのですね。","wg":["つまり","行・双数","否定","ページ・双数"],"gloss":"つまり / 行・双数 / 否定 / ページ・双数"}];
function printDrill424(i){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const pick=(c,label,choices,answer,why)=>`<div class="notebox" data-consent="${answer}" data-why="${esc(why)}"><b>${label}</b>
 <div class="line">${hear(c,'聞く')}</div><div class="line">${choices.map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>読みと意味</summary>${show(c)}</details></div>`;
 const [copies,pages,check]=printExamples424;
 const labels=['2部','2ページ','2行'];
 const order=i===364?`<details class="detail"><summary>注文票を選び、声に出して確認する</summary>
 <p>店員が最後に読み上げた注文を選びます。投影用の写真は手元に残します。</p>
 ${pick(phrase(364,9),'印刷してよいのはどれ？',['投影資料 × 20部','要旨 × 20部','要旨 × 30部'],1,'ファイル名は「要旨」。20の出だしの ʕ と30の t を聞き分けます。')}
 <p>「はい、要旨だけを20部」と店員に答えましょう。</p><details class="detail"><summary>復唱例</summary>${show(phrase(364,10))}<div class="line">${hear(phrase(364,10),'復唱')}</div></details>
 ${link('lesson/363/4','訪問125で配布条件を復習','textbtn')}${link('talk/358','印刷店で話す','textbtn')}${link('travellisten/364','聞き取り5問','textbtn')}</details>`:'';
 return order+`<details class="detail"><summary>ノビーン語調査｜2部・2ページ・2行を聞き分ける</summary>
 <p>調査メモの控えを二人で確認する架空の場面です。音声は調査用のカイロ口語で、ノビーン語の発話は含みません。</p>
 <p>三つの返事で「二つ」あるのは何でしょう。語末の -ēn が聞こえたら、すぐ前の音に戻りましょう。</p>
 ${pick(pages,'A　控えをどうまとめた？',labels,1,'ṣafḥa → ṣafḥitēn。1部の中でページを一度めくります。')}
 ${pick(phrase(10,323),'B　文言は同じですか、と尋ねたら？',labels,2,'saṭr → saṭrēn。同じ文言が途中で折り返されています。')}
 ${pick(copies,'C　何を二人で一つずつ持てる？',labels,0,'nusḫa → nusḫitēn。各自が1ページ分の控えを1部ずつ持てます。')}
 <p>手のひらを二つ並べて「2部」、めくって「2ページ」、指で横線を二本引いて「2行」。Bの返事を聞き直し、「つまり2行で、2ページではないですね」と確認しましょう。</p>
 <details class="detail"><summary>発話例と次の質問</summary>${show(check)}<div class="line">${hear(check,'復唱')}</div>
 ${show(phrase(10,318))}<div class="line">${hear(phrase(10,318),'箇所を照合する')}</div></details>
 ${i===10?link('lesson/364/0','旅行125で部数を復習','textbtn'):link('lesson/10/318','調査編で控えを照合','textbtn')}</details>`;
}
const sharingExamples423=[{"ar":"حاضر، مش هبعت الملخّص لحدّ تاني.","lat":"ḥāḍir, miš habʕat il-mulaḫḫaṣ li-ḥadd tāni.","ja":"承知しました。ほかの人には要約を送りません。","wg":["承知しました","否定","未来・送る・1単","定・要約","〜に＋人","ほかの"],"gloss":"承知しました / 否定 / 未来・送る・1単 / 定・要約 / 〜に＋人 / ほかの"},{"ar":"ممكن نراجع الملخّص مع بعض؟","lat":"mumkin nirāgiʕ il-mulaḫḫaṣ maʕ baʕḍ?","ja":"一緒に要約を確認してもいいですか。","wg":["許可を求める","確認する・1複","定・要約","一緒に①","一緒に②"],"gloss":"許可を求める / 確認する・1複 / 定・要約 / 一緒に① / 一緒に②"}];
function sharing423(i){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const step=(q,c,options,correct,why,alt)=>`<div class="notebox" data-consent="${correct}" data-why="${esc(why)}"><b>${q}</b>
 <div class="line">${hear(c,alt?'男性宛て':'返事')}${alt?hear(alt,'女性宛て'):''}</div>
 <div class="line">${options.map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>返事の読みと意味</summary>${show(c)}${alt?show(alt):''}</details></div>`;
 const [confirm,ask]=sharingExamples423;
 const choices=['今の条件で可','断られた','別の承認が必要'];
 const visit=i===363?`<p>同じ写真でも、用途ごとに返事が違います。三つの返事を聞いて使い道を決めましょう。</p>
 ${step('会場のスクリーンに映す',phrase(363,1),choices,0,'会場で映すことだけに限定されています。')}
 ${step('参加者全員に写真を送る',phrase(363,3),choices,1,'balāš を聞いたら、写真を外します。')}
 ${step('写真をウェブに掲載する',phrase(363,7),choices,2,'いまの許可は及びません。別の承認を得るまで掲載は控えます。')}
 ${link('lesson/361/8','訪問124で最初の返事を聞く','textbtn')}${link('talk/357','担当者と会話する','textbtn')}`:'';
 return `<details class="detail"><summary>${i===363?'写真の用途を聞き分ける・':''}ノビーン語調査で要約の送り先を確認</summary>${visit}
 <p>ここからは別の架空の調査です。質問と返事はカイロ口語です。調査対象のノビーン語の発話は含みません。</p>
 ${show(phrase(10,466))}<div class="line">${hear(phrase(10,466),'質問')}</div>
 ${step('協力者の返事です。要約は誰が使えますか。',phrase(10,467),['学会の参加者全員','調査者本人だけ','研究室全員'],1,'līk / līki は目の前の調査者を指します。最後の bass がその一人に限定します。',recipientForms(phrase(10,467))[1])}
 <p>「ほかの人には送りません」と約束してから、一緒に内容を確認してよいか尋ねましょう。</p>
 <details class="detail"><summary>発話例と協力者の返事</summary>
 ${show(confirm)}<div class="line">${hear(confirm,'約束')}</div><p>「送る」の前に miš と未来の ha- を置きます。送り先は li-ḥadd tāni です。</p>
 ${show(ask)}<div class="line">${hear(ask,'提案')}</div>${show(phrase(10,471))}<div class="line">${hear(phrase(10,471),'返事')}</div>
 <p>一緒に確認する合意を得ても、第三者に送る許可は得ていません。</p></details>
 ${i===10?link('lesson/363/4','訪問125で要旨の配布を復習','textbtn'):link('lesson/10/466','調査編で送り先を復習','textbtn')}</details>`;
}
const keyExamples422=[{"ar":"ممكن أسيب ميكروفون هنا؟","lat":"mumkin asīb mīkrōfōn hina?","ja":"ここにマイクを置いていってもいいですか。","wg":["許可を求める","置いていく・1単","マイク","ここ"],"gloss":"許可を求める / 置いていく・1単 / マイク / ここ"},{"ar":"أيوه، بس من غير تسجيل.","lat":"aywa, bass min ġēr tasgīl.","ja":"ええ、ただし録音はしないでください。","wg":["はい","ただし","〜なしで①","〜なしで②","録音"],"gloss":"はい / ただし / 〜なしで① / 〜なしで② / 録音"},{"ar":"حاضر، مش هسجّل.","lat":"ḥāḍir, miš hasaggil.","ja":"わかりました。録音はしません。","wg":["承知しました","否定","未来・録音する・1単"],"gloss":"承知しました / 否定 / 未来・録音する・1単"}];
function keys422(i){
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const [ask,reply,confirm]=keyExamples422;
 return `<details class="detail"><summary>ノビーン語調査｜マイクを置く許可と録音の許可</summary>
 <p>調査先での架空の会話です。機材の電源は切ってあります。やり取りはカイロ口語で、調査対象のノビーン語の発話は含みません。</p>
 <b>鞄の代わりにマイクを置いていきたいと尋ねます。</b>
 ${show(ask)}<div class="line">${hear(ask,'依頼')}</div>
 <div class="notebox" data-consent="1" data-why="最初の肯定は機材を置くことだけ。bass の先の min ġēr tasgīl が録音を除きます。">
 <b>返事を聞き、できることを選びましょう。</b><div class="line">${hear(reply,'返事')}</div>
 <div class="line">${['置いて録音する','置くだけにする','録音を公開する'].map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>返事の読みと意味</summary>${show(reply)}</details></div>
 <p>録音ボタンから手を離して、「承知しました。録音しません」と声に出しましょう。</p>
 <details class="detail"><summary>復唱例</summary>${show(confirm)}<div class="line">${hear(confirm,'復唱')}</div>
 <p>miš の次の ha- に注目。これからしないことを伝えます。既存の録音を保管する場合は、それも別に確認します。</p></details>
 ${i===10?link('lesson/362/0','旅行124で預け方を復習','textbtn'):link('lesson/10/95','調査編で元の録音の保管を確認','textbtn')}</details>`;
}
const consentExamples421=[{"ar":"أيوه، بس من غير اسمي.","lat":"aywa, bass min ġēr ismi.","ja":"はい、ただし私の名前は入れないでください。","wg":["はい","ただし","〜なしで①","〜なしで②","名前＝私の"],"gloss":"はい / ただし / 〜なしで① / 〜なしで② / 名前＝私の"},{"ar":"لأ، بلاش.","lat":"laʔ, balāš.","ja":"いいえ、やめておいてください。","wg":["いいえ","やめておこう"],"gloss":"いいえ / やめておこう"},{"ar":"حاضر، مش هنشر التسجيل.","lat":"ḥāḍir, miš hanšur it-tasgīl.","ja":"承知しました。録音は公開しません。","wg":["承知しました","否定","未来・公開する・1単","定・録音"],"gloss":"承知しました / 否定 / 未来・公開する・1単 / 定・録音"}];
function consentAnswer421(b){
 const box=b.closest('[data-consent]'),out=box.querySelector('[role="status"]');
 const ok=b.dataset.answer===box.dataset.consent;
 out.textContent=ok?'正解。'+box.dataset.why:'もう一度、返事の最後まで聞いてみましょう。';
 box.querySelectorAll('[data-answer]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
}
function consent421(i){
 const [yes,no,promise]=consentExamples421;
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const item=(label,c,answer,why)=>`<div class="notebox" data-consent="${answer}" data-why="${esc(why)}"><b>${label}</b>
 <div class="line">${hear(c,'返事')}</div><div class="line">${['可（条件を守る）','不可','確認待ち'].map((s,j)=>btn('consent421',s,'outline','data-answer="'+j+'" aria-pressed="false"')).join('')}</div>
 <p role="status"></p><details class="detail"><summary>返事の読みと意味</summary>${show(c)}</details></div>`;
 const visit=`<details class="detail"><summary>発表前の確認｜可・不可・確認待ち</summary>
 <p>項目ごとに返事を聞き、発表用のスライドに何を残せるか選びます。</p>
 ${item('写真を投影する',phrase(361,9),2,'まず責任者に尋ねます。返事が来るまで画像は外します。')}
 ${item('読みの案を紹介する',phrase(361,1),0,'未確定の提案と明示します。')}
 ${item('提案者の実名を出す',phrase(361,5),1,'本人は名前を出さないように希望しています。')}
 <p>「読みだけ」と先に絞り、続けて除くものを二つ言ってみましょう。</p>
 <details class="detail"><summary>復唱例</summary>${show(phrase(361,10))}<div class="line">${hear(phrase(361,10),'復唱')}</div></details>
 ${link('lesson/359/0','訪問123で補読の根拠に戻る','textbtn')}${link('talk/355','役を演じる','textbtn')}${link('copticlisten/361','5問で復習','textbtn')}</details>`;
 const field=`<details class="detail"><summary>ノビーン語調査｜書き起こしと音声を別々に尋ねる</summary>
 <p>協力者に公開の希望を尋ねる架空の会話です。ここで聞くのは調査用のカイロ口語です。ノビーン語の録音は含みません。</p>
 <p>まず書き起こしだけを公開してよいか、声に出して尋ねます。次に音声についても確認します。</p>
 ${[65,66].map((j,n)=>`<details class="detail"><summary>${n?'音声についての':'本文についての'}質問例</summary>${show(phrase(10,j))}<div class="line">${hear(phrase(10,j),'質問')}</div></details>
 ${item(n?'音声を公開する':'書き起こしを公開する',n?no:yes,n?1:0,n?'balāš で辞退しています。録音は公開しません。':'名前を出さないことが条件です。本文から個人が分かる場合は改めて相談します。')}`).join('')}
 <p>返事を受け、「録音は公開しません」と約束してください。続けて、本文から話者が分かりそうか相談します。</p>
 <details class="detail"><summary>約束と再確認の例</summary>${[promise,phrase(10,71)].map((c,n)=>show(c)+'<div class="line">'+hear(c,n?'再確認':'約束')+'</div>').join('')}
 <p>min ġēr ismi は「私の名前を出さずに」。氏名を省いても内容が手がかりになる場合があります。min ġēr の二語をひと息で言い、最後の -i を聞き落とさないようにしましょう。</p></details>
 ${i===10?link('lesson/361/0','訪問124で実名と写真を確認','textbtn'):link('lesson/10/65','調査編で公開の相談を復習','textbtn')}</details>`;
 return i===10?field:visit+field;
}
const numberExamples420=[{"ar":"التسجيل رقم اتنين.","lat":"it-tasgīl raʔm itnēn.","ja":"録音番号は2です。","wg":["定・録音","番号","二"],"gloss":"定・録音 / 番号 / 二"},{"ar":"التسجيل التاني.","lat":"it-tasgīl it-tāni.","ja":"二つ目の録音です。","wg":["定・録音","定・二番目の"],"gloss":"定・録音 / 定・二番目の"},{"ar":"ممكن نسمع التسجيل مرّتين؟","lat":"mumkin nismaʕ it-tasgīl marratēn?","ja":"その録音を2回聞いてもいいですか。","wg":["可能か","聞く・1複","定・録音","回・双数"],"gloss":"可能か / 聞く・1複 / 定・録音 / 回・双数"},{"ar":"رصيف اتناشر، كرسي اتنين.","lat":"raṣīf itnāšar, kursi itnēn.","ja":"12番ホーム、2番の席です。","wg":["ホーム","十二","座席","二"],"gloss":"ホーム / 十二 / 座席 / 二"}];
function numbers420(i){
 const [id,order,count,swap]=numberExamples420;
 const hear=(c,label)=>[1,.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const train=phrase(360,6),field=phrase(10,325);
 const ticket=`<details class="detail"><summary>聞き比べ｜切符と一致するのはどちら？</summary>
 <p>練習用の切符と案内表示を見て、A と B を聞きます。乗り場と席が両方とも合う方を選び、行き先まで言ってみましょう。</p>
 <div class="notebox"><strong>ルクソール発　アスワン行き</strong><div class="line"><b>ホーム　<bdi lang="ar-EG">٢</bdi></b><b>座席　<bdi lang="ar-EG">١٢</bdi></b></div></div>
 <div class="line">${hear(swap,'A')}${hear(train,'B')}</div>
 <details class="detail"><summary>答えと復唱例</summary><h4>B が一致</h4>${show(train)}<p>A は数字が逆です。٢ は 2、١٢ は十の位に 1 がある 12 です。</p>${show(swap)}
 <h4>次は乗車口で行き先を確認</h4>${show(phrase(360,8))}<div class="line">${hear(phrase(360,8),'行き先')}</div></details>
 ${link('travellisten/360','聞き取り5問','textbtn')}${link('talk/354','係員との会話に挑戦','textbtn')}</details>`;
 const contrast=`<details class="detail"><summary>ノビーン語調査｜番号・順番・回数の「2」</summary>
 <p>録音を 12 → 2 の順で並べました。ファイル番号と再生順が偶然重なっています。並べ替えても同じファイルを指定できるのはどの言い方でしょう。</p>
 <p>音声は調査用カイロ口語です。A〜C は男女それぞれの単語音声を連結します。ノビーン語の発話は含みません。</p>
 ${[[order,'A','順番','it-tāni で再生リストの二つ目。並べ替えると別の録音になり得ます。'],[count,'B','回数','marratēn は marra「回」の双数形。一つの録音を聞くたびに指で机をたたき、二度で止めます。'],[id,'C','番号','正解は C。raʔm の後の数字はファイルに付けた札です。再生順が変わっても同じ札を探せます。']].map(([c,k,title,why])=>`<div class="line">${hear(c,k)}</div><details class="detail"><summary>${k} の意味を確認</summary><h4>${title}</h4>${show(c)}<p>${why}</p></details>`).join('')}
 <p><b>自分で依頼する</b>　今度は番号 2 → 12 の順です。先頭のファイルを番号で指定し、二度聞いてよいか尋ねてください。</p>
 <details class="detail"><summary>発話例と、もう一つの「2回」</summary>${show(id)}${show(count)}
 <div class="line">${hear(field,'調査者の報告')}</div>${show(field)}<p>ここで二度なのは、録音内で表現が出てくる回数です。依頼文の「聞く」と報告文の「言われる」を聞き分けましょう。</p></details>
 ${i===10?link('lesson/360/0','旅行123で番号を復習','textbtn'):link('lesson/10/325','調査編で出現回数を復習','textbtn')}</details>`;
 return i===10?contrast:ticket+contrast;
}
function report419(i){
 const cases=[{"ar":"ده اقتراح من المسؤول.","lat":"da iqtirāḥ min il-masʔūl.","ja":"これは担当者の提案です。","wg":["これ・男単","提案","〜から","定・担当者"],"gloss":"これ・男単 / 提案 / 〜から / 定・担当者","answer":"補読案","why":"「誰の案か」を min 以下で残します。写真で確認できた文字数は、この一言からは分かりません。"},{"ar":"آخر كلمة مش واضحة في الصورة.","lat":"āḫir kilma miš wāḍḥa fi ṣ-ṣūra.","ja":"最後の語は写真でははっきりしません。","wg":["最後の","語","否定","明瞭な・女単","〜で","定・写真"],"gloss":"最後の / 語 / 否定 / 明瞭な・女単 / 〜で / 定・写真","answer":"写真での観察","why":"ピントや陰影の影響かもしれません。原本に欠損があるかどうかは保留します。"},{"ar":"أوّل كلمة باينة في الصورة.","lat":"awwil kilma bāyna fi ṣ-ṣūra.","ja":"最初の語は写真に写っています。","wg":["最初の","語","見えている・女単","〜で","定・写真"],"gloss":"最初の / 語 / 見えている・女単 / 〜で / 定・写真","answer":"写真での観察","why":"写っていることと、全字が読めることは別です。確認できた字だけを転写します。"}];
 const hear=(c,label,join=false)=>[1,0.68].map(rate=>btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',
  `data-rate="${rate}" data-lat="${esc(c.lat)}" data-cairo-only="1"${join?' data-parts="'+esc(c.lat.slice(0,-1))+'"':''}`)).join('');
 const show=c=>lineWords(c,'exwords',true)+'<p>'+c.ja+'</p>';
 const field=[208,209,54].map(n=>phrase(10,n));
 return `<details class="detail"><summary>耳で仕分ける｜写真で見たこと、担当者の案</summary>
 <p>報告用の三文です。一つずつ聞き、「観察」か「補読案」かを声に出しましょう。通常・低速ともカイロ口語の単語音声をつないでいます。</p>
 ${cases.map((c,n)=>`<div class="line">${hear(c,'報告 '+(n+1),true)}</div><details class="detail"><summary>報告 ${n+1} の答え</summary><h4>${c.answer}</h4>${show(c)}<p>${c.why}</p></details>`).join('')}
 <p><b>自分で報告する</b>　写真の最初の一語は見えます。末語は不鮮明です。手元の末語の読みは担当者の案です。この順で三文を言ってみましょう。</p>
 <details class="detail"><summary>順序と記録例</summary><p>報告 3 → 2 → 1。写真欄には「冒頭語は校訂本と一致。末語は写真では不鮮明」、補読欄には「担当者案。根拠は同じ行の字形。原本未照合」と記します。</p></details>
 ${link('talk/353','担当者との会話を練習','textbtn')}${link('copticlisten/359','聞き取りで復習','textbtn')}</details>
 <details class="detail"><summary>ノビーン語調査へ｜一語と語頭を聞き分ける</summary>
 <p>録音を聞き直した場面です。再生されるのは調査用のカイロ口語だけです。ノビーン語の音や綴りは補っていません。</p>
 <div class="line">${hear(field[0],'A')}${hear(cases[2],'B',true)}${hear(field[1],'A の続き')}</div>
 <p>語の一部を話題にしたのはどちらですか。A の続きを聞き、転写できない範囲を特定しましょう。B は写真の報告を単語音声でつないだものです。</p>
 <details class="detail"><summary>答えと語ごとの読み</summary>
 <h4>A　その語の始め</h4>${show(field[0])}${show(field[1])}
 <h4>B　最初の一語</h4>${show(cases[2])}
 <p>A では il- が聞こえます。awwil il-kilma は「その語の始め」で、wāḍiḥ は awwil を説明します。B の awwil kilma は語を丸ごと一つ数えます。bāyna の -a は kilma に対応します。</p>
 <p>指先で一語を囲み、今度はその先頭だけを指して、二つの言い方を交互に発音しましょう。wāḍiḥ の語末の ḥ は母音を足さず、wāḍḥa では ḥ のあとに a を出します。</p></details>
 <p>語末が聞き取れません。該当箇所を空けておくか、カイロ口語で相談してください。</p>
 <details class="detail"><summary>相談の一例</summary>${show(field[2])}<div class="line">${hear(field[2],'相談')}</div><p>空欄にした場合も録音の位置と理由を控え、後の聞き直しで確認します。</p></details>
 ${i===10?link('lesson/359/0','訪問123で写真の例を練習','textbtn'):link('lesson/10/208','調査編で語頭と語末を復習','textbtn')}</details>`;
}
function visitNotes416(i){
 const hear=(j,label,group=i)=>[1,0.68].map(rate=>{
  const c=phrase(group,j);
  return btn('play',ic(rate===1?'speaker':'turtle',16)+label+(rate===1?'':'・低速'),'voice soft',`data-rate="${rate}" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)
 }).join('');
 return `<details class="detail"><summary>写本室の確認メモを完成させる</summary>
 <p>予約を変更し、木曜日に来室しました。写本9番の閲覧と撮影について、順に質問したところです。返事から許可の範囲を判断してください。</p>
 <div class="line">${hear(3,'閲覧の返事')}${hear(5,'撮影の返事')}</div>
 <p>続いて、見せられた資料の種類と、原本を見たいという希望への返事を聞きます。</p>
 <div class="line">${hear(7,'資料の種類')}${hear(9,'原本の返事')}</div>
 <details class="detail"><summary>判断を口に出してから照合する</summary>
 <dl><dt>閲覧</dt><dd>可。手元にあるのは写真複製。</dd><dt>撮影</dt><dd>不可。この日の返答は閲覧だけ。</dd><dt>原本</dt><dd>責任者への確認待ち。まだ実見していない。</dd></dl>
 <p>今度は自分が調査者です。「写真は見ましたが、原本は見ていません」と報告しましょう。</p>
 <details class="detail"><summary>発話例と、二つの bass を比べる</summary>
 ${[10,5].map((j,n)=>'<p><strong>'+(n?'限定　閲覧だけ':'対比　見たけれど')+'</strong></p>'+lineWords(phrase(i,j),'exwords',true)+'<div class="line">'+hear(j,'再生')+'</div>').join('')}
 </details></details>
 <details class="detail"><summary>ノビーン語調査に応用　何を「だけ」にする？</summary>
 <p>調査者がカイロ口語で録音を相談します。最後の bass は何を限定していますか。</p>
 <div class="line">${hear(284,'依頼を聞く',10)}</div>
 <details class="detail"><summary>用途を答えてから確認</summary>
 ${lineWords(phrase(10,284),'exwords',true)}
 <p>${phrase(10,284).ja}</p><p>「この研究」に使用目的を限定します。閲覧だけのときと同じく、bass のすぐ前に注目。これは同意を求める質問です。保存方法や期間も説明し、明確な同意を得るまで録音しません。公開や別の研究への利用は含みません。</p>
 ${link('lesson/10/283','録音せずメモを取る場合も練習する','textbtn')}</details></details></details>`;
}
function pickupRecall(i){
 const player=(j,label)=>{
  const c=phrase(i,j);
  return btn('play',ic('speaker',16)+label,'voice soft',`data-rate="1" data-lat="${esc(c.lat)}" data-voice="${genderVoice(c)}"`)
 };
 return `<details class="detail"><summary>電話メモを直す練習</summary>
 <p>最初のメモは「朝9時・入口」です。返事を2つ聞き、時刻と場所を声に出して訂正してください。</p>
 <div class="line">${player(5,'時刻を聞く')}${player(7,'場所を聞く')}</div>
 <details class="detail"><summary>復唱したらメモを開く</summary>
 <p>集合時刻　<del>09:00</del> → <strong>10:00</strong><br>集合場所　<del>入口</del> → <strong>出口の外</strong></p>
 ${[4,6].map(j=>lineWords(phrase(i,j),'exwords',true)+player(j,'復唱例を聞く')).join('')}
 <p>出口の外まで指定したのは相手の返答です。最後に、時刻を文字でも送ってもらいましょう。</p>${link('lesson/'+i+'/8','メッセージを頼む','textbtn')}</details></details>`;
}
