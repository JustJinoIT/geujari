// 웹 버전(../index.html, ../scenes.js)에서 토스용 index.html을 만든다
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
let s = readFileSync('../index.html', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); s = s.replaceAll(a, b); };
rep('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">');
s = s.replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<meta name="(twitter:|claude:)[^>]*>\n?/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/, '');
rep('<html lang="ko">', '<html lang="ko" data-theme="light">');  // 토스는 라이트 모드만
rep('font-family:"Black Han Sans",sans-serif;font-weight:400', 'font-family:inherit;font-weight:800');
rep('font-family:"Black Han Sans",sans-serif;', 'font-family:inherit;font-weight:800;');
rep('h1{font-family:inherit;font-weight:800;font-size:clamp(30px,7.5vw,46px);line-height:1.08;', 'h1{font-family:inherit;font-weight:800;letter-spacing:-.02em;font-size:28px;line-height:1.28;');
rep('</style>', `.opt{min-height:62px;padding:16px 18px;border-radius:18px;border-width:1.5px;font-weight:600;transition:transform .12s}
.btn{min-height:54px;border-radius:16px;flex:1;white-space:nowrap}button:active{transform:scale(.975)}
.today{border-radius:24px;padding:24px 22px}.today b{font-size:27px;line-height:1.25;margin:8px 0 10px}.card{border-radius:18px;padding:14px 16px}
.row{position:sticky;bottom:0;padding:22px 0 calc(14px + env(safe-area-inset-bottom));background:linear-gradient(transparent,var(--bg) 20px)}
.reveal h2{font-size:23px;line-height:1.3}.score{color:var(--acc)}
@keyframes up{from{opacity:0;transform:translateY(12px)}}#view>*{animation:up .4s cubic-bezier(.2,.8,.2,1) backwards}.reveal{animation-delay:.25s!important}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`);
rep('<script src="scenes.js"></script>\n<script>', '<script src="./scenes.js"></script>\n<script type="module">\nimport "/toss.js";');
// 화면 문구는 토스 기준(해요체). 장면 이야기는 원문 그대로
for (const [a, b] of [
  ['모든 장면은 실제로 있었던 일입니다. 장면마다 출처를 달았고, 기록이 엇갈리는 부분은 엇갈린다고 적었습니다. 고른 보기와 방문 수만 이름 없이 집계합니다.', '모든 장면은 실제로 있었던 일이에요. 장면마다 출처를 적었고, 고른 보기와 방문 수만 이름 없이 모아요.'],
  ['실제로 있었던 갈림길에 서 봅니다. 고를 때는 그때 알 수 있던 것만 보입니다. 그날 있었던 사건이 있으면 그 장면이 열립니다.', '실제로 있었던 갈림길에서 골라 보세요. 그때 알 수 있던 것만 보여 줘요.'],
  ['지난 갈림길: 너는 「', '지난 갈림길: 나는 「'], ['실제와 같은 선택. ', '실제와 같아요. '],
  ['명이 골랐다.', '명이 골랐어요.'], ['다른 사람들이 고른 비율은 5명 넘게 모이면 보입니다.', '5명이 고르면 비율을 보여 줘요.'],
  ['그 사람과 똑같이 골랐다', '그 사람과 똑같이 골랐어요'], ['완전히 다른 역사를 썼다', '완전히 다른 역사를 썼어요'],
  ['번 같은 길`', '번 같은 길이에요`'], ['너의 선택과 실제', '나의 선택과 실제'], [': 너 「', ': 나 「'],
  ['●는 실제와 같은 선택, ○는 다른 선택.', '●는 실제와 같은 선택, ○는 다른 선택이에요.'], ['다 풀었음', '다 풀었어요'],
]) rep(a, b);
writeFileSync('index.html', s);
mkdirSync('public', { recursive: true });
copyFileSync('../scenes.js', 'public/scenes.js');
console.log('toss index.html ready');
