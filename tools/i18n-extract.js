/* 국문 원본(HTML·main.js·clinics.js)에서 번역 대상 한글 문구를 뽑아 i18n/strings.json 으로 저장합니다.
   사용: node tools/i18n-extract.js   (원본이 바뀌면 다시 실행 → 새로 생긴 문구만 각 언어 JSON에 추가) */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PAGES = ['index', 'product', 'clinics', 'press', 'conference', 'blog', 'inquiry', 'demo'];
const HAN = /[가-힣]/;
const ATTRS = ['alt', 'title', 'placeholder', 'aria-label', 'content', 'data-todo', 'data-title', 'data-body'];
const found = new Map(); // ko -> { ctx:Set, where:Set }
const add = (ko, ctx, where) => { const k = ko.trim(); if (!k || !HAN.test(k)) return; if (!found.has(k)) found.set(k, { ctx: ctx, where: new Set() }); found.get(k).where.add(where); };
const lineOf = (src, idx) => { const s = src.lastIndexOf('\n', idx) + 1, e = src.indexOf('\n', idx); return src.slice(s, e < 0 ? src.length : e).trim().slice(0, 260); };

for (const p of PAGES) {
  const f = path.join(ROOT, p + '.html'), src = fs.readFileSync(f, 'utf8');
  let m;
  const textRe = />([^<>]*[가-힣][^<>]*)</g;
  while ((m = textRe.exec(src))) add(m[1], lineOf(src, m.index), p + '.html');
  const attrRe = new RegExp('\\s(' + ATTRS.join('|') + ')="([^"]*[가-힣][^"]*)"', 'g');
  while ((m = attrRe.exec(src))) add(m[2], lineOf(src, m.index), p + '.html@' + m[1]);
}
// JS: 한글을 포함한 문구 조각 (따옴표·태그·보간 경계로 분리)
for (const jf of ['assets/js/main.js']) {
  const src = fs.readFileSync(path.join(ROOT, jf), 'utf8');
  const re = /[^<>'"`$\n{}]*[가-힣][^<>'"`$\n{}]*/g; let m;
  while ((m = re.exec(src))) add(m[0], lineOf(src, m.index), jf);
}
// 주석(/* */, //)에 걸린 조각은 번역 대상에서 제외
for (const k of [...found.keys()]) if (k.includes('/*') || k.includes('*/') || k.includes('// ') || /^;\s/.test(k)) found.delete(k);
// clinics.js 는 병원명·주소(고유명사)는 번역하지 않고, 화면에 보이는 지역명·버튼·안내만 window.CLINIC_I18N 으로 번역
const EXTRA = [
  ['서울', '도입 병원 지역명(시·도)'], ['경기', '도입 병원 지역명(시·도)'], ['인천', '도입 병원 지역명(시·도)'], ['대전', '도입 병원 지역명(시·도)'], ['울산', '도입 병원 지역명(시·도)'],
  ['광명', '병원 카드의 시·구 이름'], ['평택', '병원 카드의 시·구 이름'], ['강서', '병원 카드의 시·구 이름(서울 강서구)'], ['양천', '병원 카드의 시·구 이름(서울 양천구)'], ['일산', '병원 카드의 시·구 이름(고양시 일산)'], ['성북', '병원 카드의 시·구 이름(서울 성북구)'], ['송파', '병원 카드의 시·구 이름(서울 송파구)'], ['성남', '병원 카드의 시·구 이름'], ['검단', '병원 카드의 시·구 이름(인천 검단)'],
  ['구글 지도', '병원 카드의 외부 지도 링크 버튼'], ['네이버 지도', '병원 카드의 외부 지도 링크 버튼'], ['도입 병원', '지도 핀 접근성 라벨 "서울 도입 병원"의 일부'], ['대한민국 도입 병원 분포 지도', '지도 접근성 라벨'], ['해당 조건의 도입 병원 정보가 아직 없습니다.', '병원 목록이 비었을 때 안내문']
];
for (const [ko, ctx] of EXTRA) { if (!found.has(ko)) found.set(ko, { ctx, where: new Set(['assets/js/clinics.js']) }); }
const out = [...found.entries()].map(([ko, v]) => ({ ko, ctx: v.ctx, where: [...v.where] }));
fs.mkdirSync(path.join(ROOT, 'i18n'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'i18n', 'strings.json'), JSON.stringify(out, null, 1));
console.log('문구', out.length, '개 · 글자수', out.reduce((a, b) => a + b.ko.length, 0));
const byFile = {}; out.forEach(o => o.where.forEach(w => { const k = w.split('@')[0]; byFile[k] = (byFile[k] || 0) + 1; })); console.log(byFile);
