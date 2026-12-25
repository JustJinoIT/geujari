// 토스 미니앱 연결. 웹 버전에서는 쓰이지 않음.
import { Environment, closeView, generateHapticFeedback, getAnonymousKey, getTossShareLink, graniteEvent, share } from '@apps-in-toss/web-framework';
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
window.AIT = {
  cid,
  scene: scene || new URLSearchParams(location.search).get('s'),
  link: (q) => getTossShareLink(`intoss://${APP}${q || ''}`, OG),
  share: (message) => share({ message }),
  tap: () => { try { Promise.resolve(generateHapticFeedback({ type: 'tickWeak' })).catch(() => {}); } catch (e) { /* 진동 없이 진행 */ } },
  close: () => closeView(),
  onBack: (fn) => { try { graniteEvent.addEventListener('backEvent', { onEvent: fn, onError: () => {} }); } catch (e) { /* 토스 앱 밖이면 기본 동작 */ } },
};
