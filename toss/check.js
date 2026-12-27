// 받은 장면이 화면에서 쓸 수 있는 모양인지 확인. 틀린 장면만 빼고 나머지를 돌려준다. (앱과 만들 때 같이 씀)
const str = (v, n = 900) => typeof v === 'string' && v.length > 0 && v.length <= n;
const opt = (v, n) => v == null || str(v, n);
const list = (v, min, max) => Array.isArray(v) && v.length >= min && v.length <= max && v.every((x) => str(x, 300));
const img = (v) => v == null || (typeof v === 'string' && /^[\w-]{1,40}$/.test(v));
const stage = (x) => x && /^[a-z0-9]{2,16}$/.test(x.id) && str(x.h) && str(x.when) && str(x.s) && list(x.o, 3, 3) && (x.so == null || list(x.so, 3, 3))
  && Number.isInteger(x.real) && x.real >= 0 && x.real < 3 && str(x.r) && str(x.rt) && opt(x.alt) && list(x.src, 2, 2) && (x.clues == null || list(x.clues, 1, 8)) && (x.hits == null || list(x.hits, 1, 6))
  && ['hook', 'me', 'boom', 'cap', 'rcap', 'pos', 'rpos'].every((k) => opt(x[k], 200)) && img(x.img) && img(x.rimg);
const scene = (s) => s && /^[a-z0-9]{2,16}$/.test(s.id) && opt(s.d, 5) && str(s.title, 80) && opt(s.tease, 80) && str(s.who, 80) && Array.isArray(s.stages) && s.stages.length > 0 && s.stages.every(stage);
export const clean = (a) => (Array.isArray(a) ? a.filter(scene) : []);
