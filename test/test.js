const assert = require('assert'), M = require('../morse.js'), d = require('../data/data.json'), page = require('fs').readFileSync(__dirname + '/../index.html', 'utf8');
const { CODE, LATIN, split, length, best, time, saving, ENGLISH } = M, bag = o => Object.values(o).sort().join(' ');
assert.equal(Object.keys(CODE).length, 26); assert.equal(new Set(Object.values(CODE)).size, 26);
assert.equal(bag(CODE), Object.keys(LATIN).sort().join(' ')); // 한글과 로마자의 부호 모음이 같다
assert.deepEqual(['까', '왜', '값', '예', '꿇'].map(s => split(s).join('')), ['ㄱㄱㅏ', 'ㅇㅗㅐ', 'ㄱㅏㅂㅅ', 'ㅇㅕㅣ', 'ㄱㄱㅜㄹㅎ']);
for (let i = 0xAC00; i < 0xD7A4; i++) assert(split(String.fromCharCode(i)).every(j => CODE[j]));
assert.equal(length('.'), 1); assert.equal(length('-.-'), 7 + 0 + 2); assert.equal(time('SOS', CODE), 0);
// 위키백과의 "못 했다" 보기를 그대로 그려 센 길이
const wiki = '---_---___-_---___---_---_-_______-_---_---_---___---_---_-_---___---_---_-___---_---_-_____---_-_-_-___-'; assert.equal(time('못 했다', CODE), wiki.length);
// 무작위로 자리를 바꾸어도 best보다 빠르지 않다
const cost = c => Object.keys(CODE).reduce((a, j) => a + d.count[j] * length(c[j]), 0), b = best(d.count); assert.equal(bag(b), bag(CODE));
const k = Object.keys(CODE); for (let i = 0; i < 26; i++) for (let j = 0; j < i; j++) assert(cost({ ...b, [k[i]]: b[k[j]], [k[j]]: b[k[i]] }) >= cost(b));
const en = Object.fromEntries(Object.entries(LATIN).map(([c, l]) => [l, c]));
assert(Math.abs(saving(d.count, CODE) - .177) < .001); assert(Math.abs(saving(ENGLISH, en) - .043) < .001); assert(Math.abs(saving(d.count, CODE, d.syllables) - .165) < .001);
assert(Math.abs(Object.values(ENGLISH).reduce((a, x) => a + x) - 100) < .1);
const top = Object.keys(d.count); assert.equal(top[0], 'ㅇ'); assert.equal(top[25], 'ㅑ'); assert.equal(top.length, 26);
assert.equal(d.same.length, 5); for (const w of d.same) assert.equal(new Set(w.map(x => [...x].flatMap(split).join(''))).size, 1);
assert(page.includes('다섯 쌍') && page.includes(`${Math.round(d.syllables / 1e4)}만 글자`));
console.log('모두 맞음');
