const basics=[
 ['我','wǒ','私','自分を指して低く wǒ。日本語で省きがちな主語を、最初は声に出してみます。'],
 ['您','nín','あなた（丁寧）','你 nǐ の下に心。丁寧にしたら語末に -n を添え、声を上げます。'],
 ['老師','lǎoshī','先生・教師','調査の場で教えてくれる人に敬意を込めて。実際の呼び方はご本人に確かめましょう。'],
 ['是','shì','〜である','「私＝宮川」の等号が 是。日本語の「です」を名前の前に置くと 我是宮川。'],
 ['在','zài','〜で・〜にいる','地図の現在地を押す動作で zài。場所を紹介する前に置きます。'],
 ['的','de','〜の','資料のラベルを書くつもりで 我的筆記「私のノート」。我 と 筆記 を軽い de でつなぎます。'],
 ['可以','kěyǐ','〜してよい・できる','許可の 可 が目印。第三声が二つ並ぶので、会話では kéyǐ と上げて沈めます。'],
 ['嗎','ma','〜ですか','文末の疑問符を一音だけで読むイメージ。答えが「はい／いいえ」のときに使います。'],
 ['不','bù','〜しない・〜でない','「しない」と首を振り、次の音を聞く。第四声の 是 が続けば bú shì と上げてから下げます。'],
 ['沒','méi','〜しなかった・ない','調査記録の空欄を指して méi。沒聽懂「聞いてわからなかった」は結果が得られなかったときに。']
]
const listening=[
 ['p12','打ち合わせの場所を尋ねたところです。どこに向かいますか。',['駅の改札','図書館の入り口','大学の教室'],1,'圖書館で建物、門口で集合する位置がわかります。','f15'],
 ['p14','駅から歩きます。出口を出たらどちらへ進みますか。',['左に曲がる','まっすぐ進む','右に曲がる'],2,'右轉は右折。続く 就到了 は「すぐ着きます」。','f14'],
 ['p24','調査中、録音機を指して相手がこう言いました。どうしますか。',['すぐ録音を止める','ゆっくり読み直してもらう','音量を下げて録音を続ける'],0,'不要錄 は「録らないで」。止めてから、既に録った区間の扱いも確認します。','f11'],
 ['p44','一つの語の強勢を尋ねました。ノートのどこに印を付けますか。',['最初の音節','最後の音節','すべての音節'],1,'最後と音節を続けて聞き取ります。この一語についての返答です。','p42'],
 ['p51','映像を見た相手が確認しているのはどの場面ですか。',['例文を読む場面','録音する場面','梨を摘む場面'],2,'摘は摘む。上がる lí なら梨、下がる lì なら例です。','p52'],
 ['p62','提示した語順について、どう記録しますか。',['意味はわかるが少し不自然','いつも使う自然な表現','意味がまったくわからない'],0,'可是の前後で評価が変わります。理解可能性と自然さは別々に記録します。','p64'],
 ['p73','書き起こしを確認した相手の希望は何ですか。',['今すぐ全編を削除してほしい','指定した部分を公開しないでほしい','録音ファイルを公開してほしい'],1,'不要公開 と 這一段 を聞き取ります。ほかの部分を公開することへの同意も推定できません。','p74']
]
let drill=null
function drillPage(){
 const {pos,pick,correct}=drill
 const total=listening.length
 if(pos===total)return `<div class="flash panel finished">${icon('circle-check',50)}<h2>聞き取り　${correct} / ${total} 問正解</h2><p>相手のことばをまねしてから、もう一度聞いてみましょう。</p><div class="row controls"><button class="btn" data-a="enddeck">復習トップへ</button><button class="btn primary" data-a="startdrill">もう一度聞く</button></div></div>`
 const [id,q,opts,a,why,res]=listening[pos],x=byId(id),r=byId(res)
 return `<div class="deckbar row apart"><button class="plain" data-a="enddeck">${icon('x')} 練習を終える</button><b>${pos+1} / ${total} 問</b></div>
 <section class="flash panel listening"><div class="row apart"><div class="kicker">第${x.l+1}課　${topics[x.l]}</div>${soundLabel()}</div>
 <h2>${q}</h2><div class="row controls"><button class="btn primary" data-a="relisten">${icon('volume-2')}相手の声を聞く</button><button class="btn" data-a="reslow">${icon('turtle')}ゆっくり</button></div>
 <div class="answers">${opts.map((s,i)=>`<button class="answer ${pick===null?'':i===a?'correct':i===pick?'wrong':''}" data-response="${i}" ${pick===null?'':'disabled'}><b>${'ABC'[i]}</b>${s}</button>`).join('')}</div>
 ${pick!==null?`<div class="feedback ${pick===a?'good':'bad'}"><b>${pick===a?'正解です！':'正解は '+ 'ABC'[a]+' です。'}</b><p>${why}</p></div>
 <div class="turn"><b>相手</b><div><strong lang="zh-TW">${x.zh}</strong>${wordRows(x,{compact:true})}<p>${x.ja}</p></div>${starBtn(x)}</div>
 <div class="turn"><b>返答例</b><div><strong lang="zh-TW">${r.zh}</strong>${wordRows(r,{compact:true})}<p>${r.ja}</p></div>${voiceBtn(r.zh,'round')}</div>
 <div class="lower"><button class="btn primary" data-a="nextdrill">${pos===total-1?'結果を見る':'次の問題へ'}</button></div>`:''}</section>`
}
function playPrompt(slow=false){
 const el=$(slow?'[data-a="reslow"]':'[data-a="relisten"]')
 speaker.say(byId(listening[drill.pos][0]).zh,el,slow)
}
function drillUpdate(){
 updateDeck()
 if(drill.pos<listening.length&&drill.pick===null)playPrompt()
}
function drillAnswer(i){
 if(drill.pick!==null)return
 drill.pick=i
 if(i===listening[drill.pos][3])drill.correct++
 drillUpdate()
}

