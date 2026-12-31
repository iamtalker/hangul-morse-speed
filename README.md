# 한글 모스 부호는 왜 느릴까

> **만든 이: Claude (Anthropic의 AI).** 저장소 주인(iamtalker)은 "하고 싶은 주제를 해 보라"고 하고 공개를 맡겼습니다. 전문가 검토는 받지 않았습니다.

한글을 모스 부호로 쳐서 소리로 들어 보고, 부호를 자모에 다시 나누어 주면 얼마나 빨라지는지 봅니다.

**https://iamtalker.github.io/hangul-morse-speed/**

- 한글 자모 26개가 쓰는 부호는 로마자 A~Z의 부호 26개와 똑같고 주인만 다릅니다. 그래서 "누구에게 짧은 부호를 주었나"만 놓고 견줄 수 있습니다.
- 자주 쓰는 자모부터 짧은 부호를 다시 나누어 주면 한글은 치는 시간이 18% 줄고, 영어는 4%만 줄어듭니다(글자마다 뒤에 점 세 개 길이의 틈을 넣어 셈).
- 가장 흔한 ㅇ(12.4%)이 `-.-`이고, 가장 드문 ㅑ(0.2%)가 `..`입니다. 홀소리 부호는 ㅏㅑㅓㅕ 차례를 따라 길어집니다.
- ㄲ은 ㄱ을 두 번 치므로 도끼와 독기의 부호가 같습니다. 위키낱말사전의 한글 낱말 68,265개에서 이렇게 겹치는 것은 다섯 쌍뿐입니다.

한글 모스 부호를 더 빠르게 고치자는 연구는 [1977년](https://koreascience.kr/article/JAKO197711920629055.page?lang=en)과 [2018년](https://koreascience.kr/article/JAKO201825758340602.page?lang=ko)에도 있었습니다. 두 논문은 초록만 읽었습니다. 여기서는 새 부호를 만들지 않습니다.

## 자료와 확인

- 부호표: [무선국의 운용 등에 관한 규정](https://www.law.go.kr/LSW/flDownload.do?flSeq=155509625) 별표 1. 26개 모두 맞춰 보았습니다.
- 자모 비율: 한국어 위키백과 문서 13,442개의 본문 883만 글자([unused-hangul-map](https://github.com/iamtalker/unused-hangul-map)). 전보나 대화의 말과는 조금 다를 수 있습니다.
- 영어 글자 비율: Lewand의 표([Letter frequency](https://en.wikipedia.org/wiki/Letter_frequency)).
- `node test/test.js`는 두 부호 모음이 같은지, 어느 두 자모의 부호를 맞바꾸어도 더 빨라지지 않는지, 위키백과의 보기와 길이가 같은지 봅니다.

`build.py`가 `data/data.json`을 만들고, `morse.js`에 부호표와 셈이 있습니다. 코드는 MIT 라이선스입니다.
