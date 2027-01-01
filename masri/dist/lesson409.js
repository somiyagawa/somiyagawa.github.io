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
  if(!apply()&&typeof setInterval==='function'){const t=setInterval(()=>{if(apply())clearInterval(t)},50);setTimeout(()=>clearInterval(t),10000)}
})();
