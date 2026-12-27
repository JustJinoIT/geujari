# 그 자리에 너라면

실제로 있었던 역사·기업의 갈림길에서 고르고, 실제 선택과 결과를 보는 웹 게임. 하루에 한 장면씩 열림. 그날 실제로 있었던 사건(`d: MM-DD`, `y: 연도`)이 있으면 그 장면이, 없으면 날짜 없는 장면이 차례로 열리고, 다 쓰면 다시 돈다.

- `scenes.js` 장면 데이터(출처 포함)
- `index.html` 화면
- `img/` 장면 사진(퍼블릭 도메인·CC0), `img/post/`는 홍보 글용
- 새 화면용 칸: 장면 `tease`, 갈림길 `img` `pos` `cap` `hook` `me` `so` `boom` `hits` `rimg` `rpos` `rcap`. 없으면 글만 나온다
- `toss/` 토스 미니앱 빌드. `cd toss && npm ci && npm run build` → `.ait` 파일. 화면과 장면은 위 두 파일에서 가져옴. 토스판은 밝은 색과 해요체로 자동 변환됨(`LESSONS.md` 참고)
- `toss-scenes.json` 토스 앱이 켜질 때 받는 장면(해요체). **장면을 고치거나 더할 때**: `scenes.js` 수정 → 새 화면 장면이면 `toss/text.mjs`의 `SHORT`에도 해요체 글 추가 → `cd toss && npm run scenes` → push. 토스 검토 없이 약 10분 안에 반영된다. 화면·기능(`index.html`, `toss.js`)을 바꿀 때만 새 빌드와 검토가 필요하다
- `toss/tone.mjs` 해요체 변환, `toss/check.js` 받은 장면의 모양 검사(틀린 장면만 뺌)

## 1월 첫 주 사진 출처

모두 퍼블릭 도메인 또는 CC0.

| 사진 | 출처 |
|---|---|
| decca1, decca2, decca2r | 네덜란드 국립문서보관소 Anefo 916-5134, 916-5132, 916-7424 (위키미디어 공용) |
| decca1r | Fotoburo de Boer, NL-HlmNHA 1478 2587K 12 (위키미디어 공용) |
| speed1 | 미국 국립문서보관소 NARA 555405 |
| speed1r | 미국 국방부, 닉슨 대통령 공식 초상 |
| apple1 | stiefkind, Apple 1 clone (복제품) |
| apple2 | stiefkind, ITT 2020 (애플 2 호환 기종) https://www.flickr.com/photos/52924836@N00/17367090281 |
| burj1 | Tomas Forgac https://www.flickr.com/photos/94173538@N00/7617271702 |
| ford1 | Ford assembly line - 1913 (위키미디어 공용) |
| ford2 | Fred Hartsook, 1918 https://www.rawpixel.com/image/10058082/henry-ford-1918-fred-hartsook |
| monte1, monte2 | Maria Montessori (portrait), Maria Montessori1913 (위키미디어 공용) |
| galileo1 | Justus Sustermans, 1636년 무렵 |
| galileo2 | NASA/JPL/DLR, 목성과 갈릴레이 위성 합성 사진 |
