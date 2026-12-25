# 그 자리에 너라면

실제로 있었던 역사·기업의 갈림길에서 고르고, 실제 선택과 결과를 보는 웹 게임. 하루에 한 장면씩 열림. 그날 실제로 있었던 사건(`d: MM-DD`, `y: 연도`)이 있으면 그 장면이, 없으면 날짜 없는 장면이 차례로 열리고, 다 쓰면 다시 돈다.

- `scenes.js` 장면 데이터(출처 포함)
- `index.html` 화면
- `img/` 장면 사진(퍼블릭 도메인·CC0), `img/post/`는 홍보 글용
- 새 화면용 칸: 장면 `tease`, 갈림길 `img` `pos` `cap` `hook` `me` `so` `boom` `hits` `rimg` `rpos` `rcap`. 없으면 글만 나온다
- `toss/` 토스 미니앱 빌드. `cd toss && npm ci && npm run build` → `.ait` 파일. 화면과 장면은 위 두 파일에서 가져옴. **새 화면에 맞게 `prepare.mjs`를 고친 뒤 빌드할 것**(`LESSONS.md` 참고)
