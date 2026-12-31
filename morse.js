// 한글 모스 부호: 부호표, 풀어 쓰기, 길이 셈, 가장 빠른 배치
const CODE = Object.fromEntries('ㄱ.-.. ㄴ..-. ㄷ-... ㄹ...- ㅁ-- ㅂ.-- ㅅ--. ㅇ-.- ㅈ.--. ㅊ-.-. ㅋ-..- ㅌ--.. ㅍ--- ㅎ.--- ㅏ. ㅑ.. ㅓ- ㅕ... ㅗ.- ㅛ-. ㅜ.... ㅠ.-. ㅡ-.. ㅣ..- ㅐ--.- ㅔ-.--'.split(' ').map(x => [x[0], x.slice(1)]));
const LATIN = Object.fromEntries('A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--..'.split(' ').map(x => [x.slice(1), x[0]]));
const CHO = 'ㄱ ㄱㄱ ㄴ ㄷ ㄷㄷ ㄹ ㅁ ㅂ ㅂㅂ ㅅ ㅅㅅ ㅇ ㅈ ㅈㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split(' ');
const JUNG = 'ㅏ ㅐ ㅑ ㅑㅣ ㅓ ㅔ ㅕ ㅕㅣ ㅗ ㅗㅏ ㅗㅐ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅔ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ'.split(' ');
const JONG = ' ㄱ ㄱㄱ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅅㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split(' ');
// 글자 하나를 자모로. 겹자모는 나누어 친다(ㄲ은 ㄱㄱ, ㅘ는 ㅗㅏ)
const split = s => { const n = s.charCodeAt(0) - 0xAC00; return n >= 0 && n < 11172 ? [...CHO[Math.floor(n / 588)] + JUNG[Math.floor(n % 588 / 28)] + JONG[n % 28]] : CODE[s] ? [s] : []; };
// 점 1, 선 3, 부호 안의 틈 1
const length = c => [...c].reduce((a, x) => a + (x === '.' ? 1 : 3), c.length - 1);
// 많이 쓰는 자모부터 짧은 부호를 준다. 같은 부호 26개를 쓸 때 이보다 빠른 배치는 없다
const best = (count, codes = CODE) => { const k = Object.keys(codes).sort((a, b) => count[b] - count[a]), c = Object.values(codes).sort((a, b) => length(a) - length(b)); return Object.fromEntries(k.map((j, i) => [j, c[i]])); };
// 자모 사이 3, 글자 사이 5, 낱말 사이 7
const time = (text, code) => text.trim().split(/\s+/).map(w => [...w].map(split).filter(j => j.length)).filter(w => w.length)
  .reduce((t, w, i) => t + (i ? 7 : 0) + w.reduce((a, js, k) => a + (k ? 5 : 0) + js.reduce((b, j, m) => b + (m ? 3 : 0) + length(code[j]), 0), 0), 0);
// 다시 나누면 줄어드는 시간의 비율. 자모마다 뒤에 틈 3을 붙이고, syllables를 주면 글자마다 2를 더 띈다
const saving = (count, codes, syllables = 0) => { const sum = c => Object.keys(codes).reduce((a, j) => a + count[j] * (length(c[j]) + 3), 2 * syllables); return 1 - sum(best(count, codes)) / sum(codes); };
// 영어 글자의 비율(%). Lewand의 표
const ENGLISH = { E: 12.702, T: 9.056, A: 8.167, O: 7.507, I: 6.966, N: 6.749, S: 6.327, H: 6.094, R: 5.987, D: 4.253, L: 4.025, C: 2.782, U: 2.758, M: 2.406, W: 2.36, F: 2.228, G: 2.015, Y: 1.974, P: 1.929, B: 1.492, V: .978, K: .772, J: .153, X: .15, Q: .095, Z: .074 };
if (typeof module !== 'undefined') module.exports = { CODE, LATIN, split, length, best, time, saving, ENGLISH };
