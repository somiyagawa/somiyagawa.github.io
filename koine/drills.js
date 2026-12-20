/* Compact, curated practice tables. The corpus explorer has its own controls. */
;(() => {
  'use strict';
  const person = ['1人称', '2人称', '3人称'];
  const cases = ['主格', '属格', '与格', '対格', '呼格'];
  const numbers = ['単数', '複数'];
  const subjects = ['私', 'あなた', '彼・彼女・それ', '私たち', 'あなたがた', '彼ら・彼女ら・それら'];
  const roles = [
    '主語を探すときの手がかりです。「〜が」と置いてみましょう。',
    '「〜の」と、ほかの名詞につないでみましょう。',
    '「〜に」と、渡す相手や話しかける相手を示すことがあります。',
    '動作の対象を表すときは「〜を」と読みます。',
    '相手に「〜よ」と直接呼びかける形です。'
  ];
  const sets = Object.create(null);
  let current = 'v', request = '';
  const verb = () => current === 'v';
  const data = () => verb() ? VERBS : NOUNS;
  const slots = () => verb() ? person : cases;
  const state = () => sets[current];
  const row = () => data()[state().index];
  const forms = () => row()[verb() ? 4 : 3];
  const note = () => row()[verb() ? 5 : 4] || '';
  const valid = () => forms().map((w,i)=>w ? i : -1).filter(i=>i>=0);
  const distinct = a => [...new Set(a)];
  const names = () => distinct(data().map(r => r[0]));
  const personOrCase = i => slots()[i % slots().length];
  const cellLabel = i => verb()
    ? personOrCase(i)+numbers[+(i>=3)]
    : numbers[+(i>=5)]+personOrCase(i);
  const clean = s => s.normalize('NFC').replace(/[()]/g,'');
  const same = (a,b) => clean(a)===clean(b);
  const explanation = i => verb()
    ? '動作の主体を「'+subjects[i]+'」と置いてみましょう。'
    : roles[i%5];
  const keyName = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('ς','σ').trim();
  const match = name => name ? names().find(x=>x===name) || names().find(x=>keyName(x)===keyName(name)) : null;
  function changeRow(index) {
    if (!data()[index]) return;
    sets[current] = {index, hidden:new Set(), quiz:null};
  }
  function chooseWord(name) {
    const choices = data().map((r,i)=>r[0]===name?i:-1).filter(i=>i>=0);
    if (!choices.length) return;
    const prev = state() && row();
    if (prev && verb()) {
      const exact = choices.find(i=>[1,2,3].every(j=>data()[i][j]===prev[j]));
      if (exact!=null) return changeRow(exact);
    }
    changeRow(choices[0]);
  }
  function button(action,label,cls='smallbtn',attrs='') {
    return '<button type="button" class="'+cls+'" data-fd="'+action+'" '+attrs+'>'+label+'</button>';
  }
  function select(key,title,options,value) {
    const list = options.map(([k,t])=>'<option value="'+k+'"'+(k===value?' selected':'')+'>'+esc(t)+'</option>').join('');
    return '<label><span>'+title+'</span><select data-fd-select="'+key+'"'+(options.length===1?' disabled':'')+'>'+list+'</select></label>';
  }
  function toolbar() {
    const r=row(), lemmas=names(), lemma=r[0], pos=lemmas.indexOf(lemma);
    const types=[['v','動詞の活用'],['n','名詞の格変化']].map(([k,t])=>
      button(k,t,'fd-switch','aria-pressed="'+(k===current)+'"')).join('');
    const meaning = w => typeof LEXICON==='undefined' ? '' : LEXICON.find(l=>l[0]===w)?.[1] || '';
    const words = lemmas.map((w,i)=>[i,[w,meaning(w)].filter(Boolean).join('　')]);
    const prev = button('prev',ic('prev',18),'fd-nav',titleAttr('前の単語'));
    const next = button('next',ic('next',18),'fd-nav',titleAttr('次の単語'));
    const arrows = lemmas.length>1 ? '<div class="fd-arrows">'+prev+next+'</div>' : '';
    const pick = '<div class="fd-word">'+select('word','辞書形',words,pos)+arrows+'</div>';
    let extra;
    if (verb()) {
      const rows=data().map((a,i)=>[a,i]).filter(([a])=>a[0]===lemma);
      const moods=distinct(rows.map(([a])=>a[1]));
      const mood=select('mood','法',moods.map((m,i)=>[i,m]),moods.indexOf(r[1]));
      // An active intransitive aorist may have the same tags as a transitive one.
      // Retain its row index and include a sample form to distinguish the series.
      const op=rows.filter(([a])=>a[1]===r[1]).map(([a,i])=>[i,a[2]+'・'+a[3]+'　'+(a[4].find(Boolean)||'')]);
      extra=mood+select('series','時制・態と代表形',op,state().index);
    } else {
      extra='<div class="fd-noun"><span>性・変化の種類</span><b>'+esc(r[1])+'・'+esc(r[2])+'</b></div>';
    }
    return '<div class="fd-tabs" role="group" aria-label="練習する品詞">'+types+'</div>'+
      '<div class="fd-controls '+(verb()?'fd-verbs':'fd-nouns')+'">'+pick+extra+'</div>';
  }
  const coverIcon=()=>'<svg class="icon" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3l18 18M3.5 8.3A21 21 0 0 0 2 11.9Q8.4 22 16 17M9.4 5.4Q17 3 22 12l-2.4 3.6M9 11a3.4 3.4 0 0 0 4 4"/></svg>';
  function groupButton(side,i,t,set) {
    const a=set.filter(j=>forms()[j]);
    if (!a.length) return t;
    const allHidden=a.every(j=>state().hidden.has(j));
    const title=t+'を'+(allHidden?'表示':'隠す');
    return button(side+i,t+(allHidden?ic('eye',15):coverIcon()),'fd-axis'+(allHidden?' fd-hidden':''),titleAttr(title));
  }
  function cell(i) {
    const w=forms()[i], label=cellLabel(i);
    if(!w) return '<td><span class="fd-empty" aria-label="該当する形なし">—</span></td>';
    if(state().hidden.has(i)) return '<td>'+button('cell'+i,ic('eye',16)+'答え','fd-covered',titleAttr(label+'の答えを表示'))+'</td>';
    const hide=button('cell'+i,coverIcon(),'fd-hide',titleAttr(label+'を隠す'));
    return '<td><div class="fd-form">'+btn('gram',gr(w),'textBtn',w)+hide+'</div></td>';
  }
  function table() {
    const r=row(), a=slots(), n=a.length, s=state(), ids=valid();
    const caption=esc(r[0])+'　'+r.slice(1,verb()?4:3).map(esc).join('・');
    const head=numbers.map((t,i)=>'<th scope="col">'+groupButton('col',i,t,a.map((_,j)=>i*n+j))+'</th>').join('');
    const body=a.map((t,i)=>'<tr><th scope="row">'+groupButton('row',i,t,[i,n+i])+'</th>'+cell(i)+cell(n+i)+'</tr>').join('');
    const gaps=ids.length<forms().length;
    const action=(s.hidden.size<ids.length?button('hide','すべて隠す'):'')+
      (s.hidden.size?button('reveal',ic('eye',15)+'すべて表示'):'')+
      (distinct(ids.map(i=>clean(forms()[i]))).length>1?button('start',ic('pen',16)+'ミニテスト','primary'):'');
    const info=note()?'<div class="fd-note">'+ic('bulb',19)+'<div>'+esc(note())+'</div></div>':'';
    return '<div class="fd-actions">'+action+'</div>'+
      '<p class="fd-hint">語形を押すと発音を確認できます。行や列の見出しを押すと、まとめて隠したり戻したりできます。</p>'+
      '<div class="fd-scroll"><table aria-label="'+caption+'"><thead><tr><th scope="col">'+(verb()?'人称':'格')+'</th>'+head+'</tr></thead><tbody>'+body+'</tbody></table></div>'+
      (gaps?'<p class="fd-hint">「—」はこの表で扱う形がない欄です。'+(verb()&&r[1]==='命令法'?'命令法には1人称の形がありません。':'')+'</p>':'')+info;
  }
  function ask(q) {
    const i=q.ids[q.at], answer=forms()[i];
    const used=new Set([clean(answer)]);
    const distractors=[];
    for(const j of mix(valid())){
      const key=clean(forms()[j]);
      if(!used.has(key)) { distractors.push(j);used.add(key); }
      if(distractors.length===2) break;
    }
    q.options=mix([i,...distractors]);
    q.pick=null;
  }
  function begin(ids) {
    const q=state().quiz={ids:mix(ids),at:0,wrong:[],pick:null,options:[]};
    ask(q);
  }
  function test() {
    const q=state().quiz, words=forms(), n=q.ids.length, i=q.ids[q.at];
    const back=button('back','表に戻る','outline');
    if(q.at===n) {
      const missed=q.wrong.map(j=>'<li>'+cellLabel(j)+' '+btn('gram',gr(words[j]),'textBtn',words[j])+'</li>').join('');
      return '<div class="fd-quiz"><h3 tabindex="-1" data-fd-focus>'+n+'問中 '+(n-q.wrong.length)+' 問正解</h3>'+
        (missed?'<p>もう一度確かめたい語形</p><ul class="fd-missed">'+missed+'</ul>':'<p>すべての語形を選べました。</p>')+
        '<div class="fd-actions">'+back+(missed?button('retry','間違えた問題だけ','primary'):'')+button('start','もう一度','soft')+'</div></div>';
    }
    const picked=q.pick!==null, good=q.pick===i;
    const choices=q.options.map((j,t)=>{
      const mark=picked&&j===i?ic('check',17):picked&&j===q.pick?ic('close',17):'';
      return button('pick'+j,'<span class="fd-letter">'+'ABC'[t]+'</span>'+gr(words[j])+mark,
        'fd-option'+(picked&&j===i?' fd-right':picked&&j===q.pick?' fd-wrong':''),picked?'disabled':'');
    }).join('');
    const r=row(), duplicate=verb()&&data().some(a=>a!==r&&[0,1,2,3].every(k=>a[k]===r[k]));
    const summary=gr(r[0])+'　'+r.slice(1,verb()?4:3).map(esc).join('・')+(duplicate?'　'+esc(note().split('。')[0]):'');
    const extra=valid().filter(j=>j!==i&&same(words[j],words[i])).map(cellLabel);
    let feedback='';
    if(picked) {
      const key=cellLabel(i)+'は '+btn('gram',gr(words[i]),'textBtn',words[i])+' です。';
      const why=good?'':('選んだ '+gr(words[q.pick])+' は、この表では '+valid().filter(j=>same(words[j],words[q.pick])).map(cellLabel).join('・')+' の形です。');
      feedback='<div class="fd-reply '+(good?'fd-yes':'fd-no')+'" role="status" tabindex="-1" data-fd-focus>'+
        '<strong>'+(good?'正解です。':'答えを確認しましょう。')+'</strong> '+key+
        '<p>'+why+explanation(i)+(extra.length?' '+extra.join('・')+' も同じ形です。':'')+'</p></div>';
    }
    return '<div class="fd-quiz"><div class="between"><span class="over">第 '+(q.at+1)+' 問 / '+n+' 問</span>'+prog(q.at+Number(picked),n)+'</div>'+
      '<p class="fd-summary">'+summary+'</p><h3 tabindex="-1" '+(picked?'':'data-fd-focus')+'>'+cellLabel(i)+'の形はどれですか。</h3>'+
      '<div class="fd-choices">'+choices+'</div>'+feedback+'<div class="fd-actions">'+back+
      (picked?button('nextq',q.at+1===n?'結果を見る':'次の問題','primary'):'')+'</div></div>';
  }
  function body() {
    return state().quiz?test():toolbar()+table();
  }
  window.drills=function drills(kind='v',lemma='') {
    const k=kind==='n'?'n':'v', word=String(lemma||''), token=k+'|'+word;
    if(request!==token){
      current=k;request=token;
      const name=match(word);
      if(name&&(!state()||row()[0]!==name)) chooseWord(name);
      else if(!state()) changeRow(0);
    }
    return '<section class="fd-root panel pad" aria-label="語形の練習">'+body()+'</section>';
  };
  function repaint(el,selector) {
    const root=el.closest('.fd-root');
    root.innerHTML=body();
    const f=root.querySelector(selector)||root.querySelector('[data-fd-focus]')||root.querySelector('[data-fd="start"]');
    if(f) f.focus({preventScroll:!f.hasAttribute('data-fd-focus')});
  }
  document.addEventListener('change',e=>{
    const el=e.target.closest('.fd-root [data-fd-select]');
    if(!el) return;
    const key=el.dataset.fdSelect, index=Number(el.value);
    if(key==='word') chooseWord(names()[index]);
    if(key==='mood') {
      const r=row(), moods=distinct(data().filter(a=>a[0]===r[0]).map(a=>a[1]));
      const rows=data().map((a,i)=>[a,i]).filter(([a])=>a[0]===r[0]&&a[1]===moods[index]);
      changeRow((rows.find(([a])=>a[2]===r[2]&&a[3]===r[3])||rows[0])[1]);
    }
    if(key==='series') changeRow(index);
    repaint(el,'[data-fd-select="'+key+'"]');
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('.fd-root [data-fd]');
    if(!el) return;
    const action=el.dataset.fd;
    const s=state(),q=s.quiz;
    let selector='[data-fd="'+action+'"]';
    if(action==='v'||action==='n'){
      current=action;if(!state()) changeRow(0);
    } else if(action==='prev'||action==='next'){
      const list=names(),i=list.indexOf(row()[0]);
      chooseWord(list[(i+(action==='next'?1:-1)+list.length)%list.length]);
    } else if(action==='hide'||action==='reveal'){
      s.hidden=new Set(action==='hide'?valid():[]);
      selector='[data-fd="'+(action==='hide'?'reveal':'hide')+'"]';
    } else if(/^(row|col|cell)\d+$/.test(action)){
      const j=Number(action.match(/\d+$/)[0]),n=slots().length;
      const group=valid().filter(i=>action.startsWith('row')?i%n===j:action.startsWith('col')?Math.floor(i/n)===j:i===j);
      const show=group.every(i=>s.hidden.has(i));
      group.forEach(i=>show?s.hidden.delete(i):s.hidden.add(i));
    } else {
      selector='[data-fd-focus]';
      if(action==='back') {s.quiz=null;selector='[data-fd="start"]'}
      else if(action==='start') begin(valid());
      else if(action==='retry'&&q?.wrong.length) begin(q.wrong);
      else if(action.startsWith('pick')&&q&&q.pick===null) {
        q.pick=Number(action.slice(4));
        if(q.pick!==q.ids[q.at]) q.wrong.push(q.ids[q.at]);
      } else if(action==='nextq'&&q&&q.pick!==null){
        q.at++;if(q.at<q.ids.length)ask(q);
      } else return;
    }
    repaint(el,selector);
  });
})();
