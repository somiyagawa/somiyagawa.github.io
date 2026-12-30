import {runInNewContext} from 'node:vm';
// Accept either build.mjs output or the lossless Sites bundle.
import {readFileSync as read,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const {lessons,sims,grammar,words,sounds,listen,chapters,collections,forms}=runInNewContext(read('dist/content.js','utf8')+'\nDATA',{TextDecoder,atob});
assert(lessons.length>=12);
let i=0;
for(const lesson of lessons){
 if(i<11)assert(existsSync('dist/assets/spot'+i+'.webp'));else assert(['coptic','dig','travel'].includes(lesson.series)); i++;
 assert(lesson.series?lesson.cards.length>=8&&lesson.cards.length<=12:lesson.cards.length===(i===11?520:8))
 for(const card of lesson.cards){
  assert(/[ء-ي]/u.test(card.ar))
  for(const key of ['lat','ja','memo','note','gloss']) assert(card[key].trim())
 }
}
assert(Object.values(words).flat().length>=1520)
assert(chapters.length>=28&&grammar.length>=198&&forms.length>=12)
assert.equal(chapters.reduce((n,c)=>n+c.size,0),grammar.length)
assert.equal(collections.reduce((n,c)=>n+c.size,0),Object.keys(words).length)
for(const f of forms)assert(f.ar.length===8&&f.lat.length===8)
assert.equal(new Set(grammar.map(x=>x.title)).size,grammar.length)
for(const g of grammar)assert(g.title&&g.explanation&&g.pattern&&g.hook&&g.drill.why&&g.drill.ja&&g.examples.every(e=>e.ja&&e.wg))
for(const r of Object.values(words).flat()) assert(r.length===4&&r.every(Boolean))
assert.equal(listen.length,8)
for(const track of listen) assert(track.src.startsWith('https://opentext.uoregon.edu/'))
for(const sim of sims)for(const q of sim.rounds){
 assert(q.options[q.key])
 assert.equal(new Set(q.options).size,3)
 for(const entry of q.options){
   let [i,j]=entry.split('-')
   assert(lessons[i]?.cards[j]?.ja)
 }
}
for(const gr of grammar) assert(gr.examples.length===3&&gr.drill.tokens.length>=3)
for(const t of sounds) assert(t.options[t.correct])
console.log('Verified',lessons.flatMap(l=>l.cards).length,'cards,',sims.flatMap(s=>s.rounds).length,'scenes,',grammar.length,'grammar drills,',sounds.length,'sound drills,',listen.length,'listening tasks')
