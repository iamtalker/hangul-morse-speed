"""위키백과 본문의 글자 횟수(unused-hangul-map의 body.py가 만든 body.json)에서 자모 횟수를 세고, 위키낱말사전 제목에서 부호가 같은 낱말을 찾아 data/data.json에 적는다.

    python build.py body.json kowiktionary.gz
"""
import collections
import gzip
import json
import sys
from pathlib import Path

CHO = 'ㄱ ㄱㄱ ㄴ ㄷ ㄷㄷ ㄹ ㅁ ㅂ ㅂㅂ ㅅ ㅅㅅ ㅇ ㅈ ㅈㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split()
JUNG = 'ㅏ ㅐ ㅑ ㅑㅣ ㅓ ㅔ ㅕ ㅕㅣ ㅗ ㅗㅏ ㅗㅐ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅔ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ'.split()
JONG = [''] + 'ㄱ ㄱㄱ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅅㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split()


def hangul(s):
    return '가' <= s <= '힣'


def split(s):
    n = ord(s) - 0xAC00
    return CHO[n // 588] + JUNG[n % 588 // 28] + JONG[n % 28]


if __name__ == '__main__':
    count, syllables = collections.Counter(), 0
    for s, n in json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))['count'].items():
        if hangul(s):
            syllables += n
            for j in split(s):
                count[j] += n
    same = collections.defaultdict(set)
    with gzip.open(sys.argv[2], 'rt', encoding='utf-8') as f:
        words = {w for w in map(str.strip, f) if w and all(map(hangul, w))}
    for w in words:
        same[''.join(map(split, w))].add(w)
    out = {'syllables': syllables, 'count': dict(count.most_common()), 'words': len(words), 'same': sorted(sorted(v) for v in same.values() if len(v) > 1)}
    Path(__file__).with_name('data').joinpath('data.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(out)
