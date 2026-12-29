import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const K=vm.runInNewContext(readFileSync('dist/kana.js','utf8')+'\nKana')
const examples={
  'ʕuṭl':'ア゛ウㇳㇽ','ʕēn':'ア゛エーン',
  'ʕa':'ア゛','ʕi':'ア゛イ','ʕu':'ア゛ウ','ʕe':'ア゛エ','ʕo':'ア゛オ',
  'ʕā':'ア゛ー','ʕī':'ア゛イー','ʕū':'ア゛ウー','ʕē':'ア゛エー','ʕō':'ア゛オー',
  'simiʕt':'スィミァ゛ㇳ','ʕalam':'ア゛ラㇺ','ʔalam':'アラㇺ',
  'ḥamām':'ハマーㇺ','ḥammām':'ハッマーㇺ','marra':'マッラ',
  'kammil':'カッミㇽ','maḥaṭṭa':'マハッタ','nuṣṣ':'ヌッㇲ',
  'iṣ-ṣōt':'イッソーㇳ','t-tānya':'ッターンヤ','il-itnēn':'イㇽイㇳネーン',
  'mumkin':'ムㇺキン','izzayyak':'イッザイヤㇰ','amsaḥha':'アㇺサㇵハ','amsaḥḥa':'アㇺサッハ',
  'iyya':'エィヤ','hiyya':'ヘィヤ','ʕarabiyya':'ア゛ラベィヤ','mayya':'マイヤ',
  'izzayyuku':'イッザイユク','il-fayyūm':'イㇽファイユーㇺ','huwwa':'フゥワ','guwwa':'グゥワ',
  'sawwāʔ':'サウワー','hiyā':'ヒヤー','ʕiyyā':'ア゛エィヤー','ʕayyenit':'ア゛イイェニㇳ',
  'ʕ':'ァ゛','ʕʕa':'ッア゛','babb':'バッブ','rann':'ラッン'
}
for(const [lat,want] of Object.entries(examples))assert.equal(K.plain(lat),want,lat)
for(const [lat,n] of [['ḥammām',1],['izzayyak',2],['hiyya',1],['huwwa',1],['mayya',1],['izzayyuku',2],['nuṣṣ',1],['maḥaṭṭa',1],['iṣ-ṣōt',1],['mumkin',0],['ʕalam',0]]){
 const u=K.parse(lat);assert.equal(u.filter(x=>x.geminate).length,n,lat)
 assert.equal(u.map(x=>x.lat).join(''),lat.replaceAll('-',''),lat)
 assert(u.filter(x=>x.geminate).every(x=>x.closed&&('yw'.includes(x.c)?'イィウゥ'.includes(x.k):x.k==='ッ')&&!x.small))
}
assert(K.html('huwwa').includes('<sup>h</sup>フ'))
assert.equal(K.search(K.plain('hiyya')),K.search('へぃや'))
assert.equal(K.search(K.plain('huwwa')),K.search('ふぅわ'))
assert(K.parse('ʕ')[0].closed)
assert(K.html('ʕa').includes('<sup>ʕ</sup>ア゛'))
assert(K.html('ʔa').includes('<sup>ʔ</sup>ア'))
assert.equal(K.search('ヴ'),K.search('ヴ'));assert.equal(K.search('ア゛'),K.search('ア゙'))
assert.notEqual(K.search('ア゙'),K.search('ア'))
assert.notEqual(K.search('ハッマーㇺ'),K.search('ハマーㇺ'))
console.log('Geminate & ayn convention, contrasts, final consonants, title units and search passed')

assert.equal(K.html('ʕuṭl').replace(/<\/?span[^>]*>/g,''),'<sup>ʕ</sup>ア゛ウ<sup>ṭ</sup>ㇳ<sup>L</sup>ㇽ')
for (const q of ['ア゛ウㇳㇽ','ア゙ウㇳㇽ','ヴㇳㇽ','ヴトル','あ゛うとる'])assert.equal(K.search(q),K.search(K.plain('ʕuṭl')),q)
assert.notEqual(K.search(K.plain('ʕu')),K.search(K.plain('ʔu')))
const data=vm.runInNewContext(readFileSync('dist/content.js','utf8')+';DATA')
const index=vm.runInNewContext(readFileSync('dist/cairo-index.js','utf8')+';window.CairoAudio',{window:{}})
let count=0
for(const lat of Object.keys(index).filter(s=>s.includes('ʕ'))){
 const cue=K.plain(lat)
 assert(!/[゙ヴ]/u.test(cue),lat)
 assert(/[アァ]゛/u.test(cue),lat)
 count++
}
assert.deepEqual(Array.from(data.words['故障とトラブル'][2]).slice(0,3),['عطل','ʕuṭl','故障'])
assert.equal(index['ʕuṭl'].length,2)
console.log(count,'ayn readings verified across audio keys, including ʕuṭl')
