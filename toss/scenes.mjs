// ../scenes.js → ../toss-scenes.json (토스판 장면, 해요체). 앱은 이 파일을 웹에서 받아 쓰므로 장면 추가·수정에 토스 검토가 필요 없다.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { polite } from './tone.mjs';
import { TEASE, SHORT, FIX } from './text.mjs';
import { clean } from './check.js';
const win = {}; new Function('window', readFileSync(new URL('../scenes.js', import.meta.url), 'utf8'))(win);
const p = (t) => { if (typeof t !== 'string') return t; for (const [a, b] of FIX) t = t.replaceAll(a, b); return polite(t); };
const TXT = ['h', 's', 'r', 'rt', 'alt', 'hook', 'me', 'cap', 'rcap', 'when'], ARR = ['o', 'so', 'clues'];
const scenes = win.SCENES.map((s) => ({ ...s, title: p(s.title), ...(s.tease ? { tease: TEASE[s.id] || p(s.tease) } : {}), stages: s.stages.map((x) => {
  const y = { ...x };
  for (const f of TXT) if (y[f]) y[f] = p(y[f]);
  for (const f of ARR) if (y[f]) y[f] = y[f].map(p);
  if (x.hook) { const t = SHORT[x.id]; if (!t || t[1].length !== x.hits.length) throw new Error('text.mjs에 짧은 글이 없음: ' + x.id); [y.boom, y.hits] = t; }
  return y;
}) }));
if (clean(scenes).length !== scenes.length) throw new Error('형식이 틀린 장면이 있음');
const out = new URL('../toss-scenes.json', import.meta.url);
const old = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : null;
const rev = old && JSON.stringify(old.scenes) === JSON.stringify(scenes) ? old.rev : Date.now();  // 내용이 바뀔 때만 번호가 오른다
writeFileSync(out, JSON.stringify({ rev, scenes }));
export { scenes };
console.log(`toss-scenes.json ${scenes.length}장면, rev ${rev}`);
