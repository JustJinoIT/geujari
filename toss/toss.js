// 토스 미니앱 연결. 웹 버전에서는 쓰이지 않음.
import { Environment, closeView, generateHapticFeedback, getAnonymousKey, getTossShareLink, graniteEvent, share } from '@apps-in-toss/web-framework';
import { clean } from './check.js';
const APP = 'geujari';
const OG = 'https://justjinoit.github.io/geujari/og.png';
let cid = null, scene = null;
try {
  const r = await getAnonymousKey();
  const k = String((r && r.hash) || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (k.length >= 8) cid = k.slice(0, 24);
} catch (e) { /* 키를 못 받으면 기기 임의 번호로 */ }
try {
  // 친구 링크(?s=장면). 테스트 링크는 queryParams={"s":"장면"} 형식
  const p = new URLSearchParams((String(Environment.initialURL || '').split('?')[1] || '').split('#')[0]);
  scene = p.get('s') || JSON.parse(p.get('queryParams') || '{}').s || null;
} catch (e) { /* 일반 진입 */ }
// 장면: 웹에 올린 최신 글을 받아 쓰고, 1.5초 안에 못 받으면 지난번에 받은 것이나 앱에 든 것으로 시작한다. 글자 데이터만 받고 코드는 받지 않는다.
const WEB = 'https://justjinoit.github.io/geujari/', KEEP = 'jarie.scenes';
const inApp = await (await fetch('./scenes.json')).json();
const good = (d) => { const s = clean(d && d.scenes); return s.length >= 10 && d.rev >= inApp.rev ? { rev: d.rev, scenes: s } : null; };
let data = inApp;
try { data = good(JSON.parse(localStorage.getItem(KEEP) || 'null')) || inApp; } catch (e) { /* 앱에 든 것으로 */ }
const newer = fetch(`${WEB}toss-scenes.json`).then((r) => (r.ok ? r.json() : null)).then((d) => {
  const g = good(d); if (g) try { localStorage.setItem(KEEP, JSON.stringify(g)); } catch (e) { /* 저장 못 해도 진행 */ }
  return g;
}).catch(() => null);
data = (await Promise.race([newer, new Promise((ok) => setTimeout(ok, 1500))])) || data;
window.SCENES = data.scenes;
const local = new Set(inApp.local);
// 사진을 못 받으면 글만 보여 준다
document.addEventListener('error', (e) => { const b = e.target && e.target.closest && e.target.closest('.pic'); if (b) b.remove(); }, true);
window.AIT = {
  img: (name) => `${local.has(name) ? './img/' : `${WEB}img/`}${name}.webp`,
  cid,
  scene: scene || new URLSearchParams(location.search).get('s'),
  link: (q) => getTossShareLink(`intoss://${APP}${q || ''}`, OG),
  share: (message) => share({ message }),
  tap: () => { try { Promise.resolve(generateHapticFeedback({ type: 'tickWeak' })).catch(() => {}); } catch (e) { /* 진동 없이 진행 */ } },
  close: () => closeView(),
  onBack: (fn) => { try { graniteEvent.addEventListener('backEvent', { onEvent: fn, onError: () => {} }); } catch (e) { /* 토스 앱 밖이면 기본 동작 */ } },
};
