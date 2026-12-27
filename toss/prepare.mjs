// 웹 버전(../index.html, ../scenes.js, ../img)에서 토스용 index.html과 public/을 만든다.
// 토스 기준: 라이트 모드만, 화면 문구는 해요체. 바꿀 문구를 못 찾으면 멈춘다(웹 화면이 바뀌었다는 뜻).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { scenes } from './scenes.mjs';
let s = readFileSync('../index.html', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); s = s.replaceAll(a, b); };
rep('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">');
s = s.replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<meta name="(twitter:|claude:)[^>]*>\n?/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/, '');
rep('color-scheme:dark;--bg:#0f0e0d;--ink:#f6f1e7;--soft:#a9a196;--line:#3a3631;--acc:#ffd23e;--hit:#ff5a3c;--pane:#1c1a18', 'color-scheme:light;--bg:#fff;--ink:#17181a;--soft:#5c6370;--line:#e3e5e9;--acc:#2a5bd7;--hit:#d2341a;--pane:#f2f4f6');
rep('font-family:"Black Han Sans",sans-serif;font-weight:400', 'font-family:inherit;font-weight:800;letter-spacing:-.02em');
rep('</style>', `.year,.tag.me,.btn.go{color:#fff}.tag{color:#fff;display:inline-block;white-space:nowrap}
.pic small{color:#fff}.pic::after{height:50%}.pic img{height:calc(100% - 3px)}.pic+.lead{margin-top:-64px}
.lead h1{font-size:clamp(27px,7.6vw,36px);line-height:1.24}.boom{font-size:clamp(36px,11vw,54px);line-height:1.12}.big{font-size:clamp(28px,8vw,40px);line-height:1.22}
button.opt{background:var(--pane);color:var(--ink);border-radius:16px}.opt .fill{background:rgba(42,91,215,.14)}div.opt,.card,.seen div{border-radius:14px}.btn{border-radius:14px}
</style>`);
rep('<script src="scenes.js"></script>\n<script>', '<script type="module">\nimport "/toss.js";');
rep('src="img/${esc(img)}.webp"', 'src="${esc(AIT.img(img))}"');
rep('im.src = `img/${f.img}.webp`', 'im.crossOrigin = "anonymous"; im.src = AIT.img(f.img)');
// 토스 상단 바에 뒤로가기가 있어 '처음으로' 버튼은 뺀다(동작이 같다)
rep(`'<button id="home">처음으로</button>'`, `''`);
for (const [a, b] of [
  ['전부 진짜 있었던 일. 장면마다 출처가 있고, 고른 보기와 방문 수만 이름 없이 셉니다.', '전부 진짜 있었던 일이에요. 장면마다 출처가 있고, 고른 보기와 방문 수만 이름 없이 세요.'],
  ['불러오는 중', '불러오고 있어요'],
  ['이것도 진짜임', '이것도 진짜예요'],
  ['실제랑 똑같이 고름', '실제와 똑같이 골랐어요'],
  ['근데 여기서 끝이 아님', '다음 갈림길 보기'],
  ['명이 고름', '명이 골랐어요'],
  ['그 사람이랑 똑같이 골랐다', '그 사람과 똑같이 골랐어요'],
  ['완전히 다른 역사를 썼다', '완전히 다른 역사를 썼어요'],
  ['번 똑같았다`', '번 똑같았어요`'],
  ['실제랑 같음', '실제와 같아요'],
  ['친구한테 보내기', '친구에게 보내기'],
  ['내일 나오는 거', '내일 열리는 장면'],
  ['자세한 얘기', '자세한 이야기'],
]) rep(a, b);
writeFileSync('index.html', s);

rmSync('public', { recursive: true, force: true });
mkdirSync('public/img', { recursive: true });
// 앱에 넣어 두는 장면(인터넷이 느릴 때용)과 사진. 최신 장면은 toss.js가 웹에서 받는다
const imgs = new Set(scenes.flatMap((x) => x.stages.flatMap((st) => [st.img, st.rimg])).filter(Boolean));
for (const i of imgs) copyFileSync(`../img/${i}.webp`, `public/img/${i}.webp`);
const { rev } = JSON.parse(readFileSync('../toss-scenes.json', 'utf8'));
writeFileSync('public/scenes.json', JSON.stringify({ rev, local: [...imgs], scenes }));
console.log(`toss index.html ready, 사진 ${imgs.size}장`);
