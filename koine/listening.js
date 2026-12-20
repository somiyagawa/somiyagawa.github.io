const hearSets=[
 ['Ἐν ἀρχῇ ἦν ὁ λόγος.','初めに言葉があった。','ἦν','長さと高さ','真ん中の ἦν は「〜があった」に当たる一語です。古典式の目標は、長い母音で一度高くしてから下げる音。コイネー式では短い「エン」、現代式では「イン」に近づきます。','ἀρχῇ','語末の ῇ にも同じ η があります。小さな ι が下に付いていますね。古典式ではその響きも添え、あとの二つの読みでは独立した音を立てません。'],
 ['ὁ θεὸς ἀγάπη ἐστίν.','神は愛である。','ἀγάπη','「愛」の最後の母音','真ん中の γά の後に耳を澄ませましょう。最後の η は、ここで採用した読みでは、古典式で長く開いたエ、コイネー式で短いエ、現代式でイです。','θεὸς','語頭の θ は、古典式では舌を離した直後に息を出す [tʰ]。あとの二つでは、舌先を軽く上の歯に当てて、息を通し続ける [θ] が目標です。'],
 ['ἐγώ εἰμι τὸ φῶς τοῦ κόσμου.','私は世の光である。','φῶς','唇と息の使い方','古典式の φ は、唇を閉じたところからパッと息を放つ [pʰ] です。コイネー式と現代式では、上の前歯を下唇に軽く当てたまま、息が流れる [f] を作ります。','ἐγώ','古典式で γ を発音するときは舌の奥で息を一度せき止めます。あとの二つでは少し隙間を残し、声を響かせたまま [ɣ] を作りましょう。'],
 ['ἐγώ εἰμι ὁ ποιμὴν ὁ καλός.','私はよい羊飼いである。','ποιμὴν','二文字で書く οι','前半の ποι は、古典式ではオからイへ動く一音節。コイネー式では「イ」の舌の位置のまま唇を丸める [y] が目標です。現代式では唇を丸めず [i] にします。','ὁ','古典式では ο の上の小さな印に合わせ、そっと息を出してから母音へ入ります。コイネー式と現代式では、ここは母音だけです。文に戻って二度探しましょう。'],
 ['ὁ πατὴρ ἀγαπᾷ τὸν υἱόν.','父は子を愛している。','πατὴρ','次の語へつなぐ音','πατήρ を一語で示すときの鋭アクセントが、ここでは πατὴρ と重アクセントになります。古典式は大きく上げずに ἀγαπᾷ へ続けます。','υἱόν','コイネー式で最初の母音を練習するには、まずイと言い、舌はそのままで唇を丸めます。現代式と交互に試すと、口の形の違いが分かります。']
];
function listenScreen(){
 const i=cl(idx,hearSets.length),[phrase,jp,t,focus,note,t2,note2]=hearSets[i];
 const word=(s,n,tip)=>`<section class="listenStudy"><h3>${n}　${gr(s)}</h3><p>${esc(tip)}</p>${triple(s)}</section>`;
 const read=READINGS.findIndex(r=>clipKey(r.text)===clipKey(phrase));
 return `<div class="readingPage">${back('home','ホーム')}${banner('3つの発音を聴き比べる','一節を続けて聞き、気になる音を一語ずつ練習しましょう。',link('pitch','古典式の高低アクセント'))}
 <div class="line pitchTabs">${hearSets.map(([,,s],j)=>link('listen/'+j,gr(s),i===j?'primary':'outline')).join('')}</div>
 <section class="panel pad listenHead"><div class="between"><div class="over">${i+1} / ${hearSets.length}　·　${read>=0?esc(READINGS[read].ref):'聴き比べ'}</div>${btn('settings',ic('settings',17)+'速さを調整','textBtn')}</div>
 <div class="exampleGr">${gr(phrase)}</div><p>${esc(jp)}</p>${listenSeries(phrase)}
 <div class="between"><div class="line">${modes(phrase)}${btn('slow',ic('audio',17)+'ゆっくり','textBtn',phrase)}</div>${tags()}</div>
 <div class="readLine">${readingLine(spoken(phrase))}</div>
 </section><section class="panel pad listenPanel"><h2>${focus}</h2>${word(t,'最初に',note)}${word(t2,'もう一語',note2)}
 <div class="between after">${read>=0?link('passage/'+read,'原文を読む','outline'):link('read','聖書を読む','outline')}${link('listen/'+((i+1)%hearSets.length),i+1===hearSets.length?'最初の一節へ':'次の一節へ','primary')}</div></section>
 <details class="panel pad listenPanel"><summary>音声と発音の目安について</summary>${soundInfo}${introSounds().replace(soundInfo,'')}</details></div>`;
}

