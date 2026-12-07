/* 국문 원본 → 언어별 페이지 생성 (영어 /en/ · 중국어 간체 /zh-cn/ · 대만 번체 /zh-tw/ · 일본어 /ja/)
   사용: node tools/build-i18n.js
   입력: 국문 *.html · assets/js/main.js · i18n/<언어>.json(국문 문구 → 번역) · i18n/<언어>.overrides.json(수동 보정, 선택)
   출력: <언어>/*.html · assets/js/i18n/<언어>/main.js · assets/js/i18n/<언어>/clinics-i18n.js
   번역 문구를 고친 뒤 다시 실행하면 결과물이 갱신됩니다. (결과물은 직접 수정하지 마세요) */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PAGES = ['index', 'product', 'clinics', 'press', 'conference', 'blog', 'inquiry', 'demo'];
const SITE = 'https://elementlaser.co.kr';
const LANGS = {
  'en': { html: 'en', font: null },
  'zh-cn': { html: 'zh-CN', font: 'Noto+Sans+SC:wght@300;400;500;600;700' },
  'zh-tw': { html: 'zh-TW', font: 'Noto+Sans+TC:wght@300;400;500;600;700' },
  'jp': { html: 'ja', font: 'Noto+Sans+JP:wght@300;400;500;600;700' },
};
const NOTRANSLATE = new Set(['한국어 (KO)']);
const ATTRS = ['alt', 'title', 'placeholder', 'aria-label', 'content', 'data-todo', 'data-title', 'data-body'];
const CLINIC_KEYS = ['서울', '경기', '인천', '대전', '울산', '광명', '평택', '강서', '양천', '일산', '성북', '송파', '성남', '검단', '구글 지도', '네이버 지도', '도입 병원', '대한민국 도입 병원 분포 지도', '해당 조건의 도입 병원 정보가 아직 없습니다.'];
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const HAN = /[가-힣]/;
const missing = {};

function loadDict(code) {
  const d = JSON.parse(rd('i18n/' + code + '.json'));
  const ovPath = path.join(ROOT, 'i18n', code + '.overrides.json');
  if (fs.existsSync(ovPath)) Object.assign(d, JSON.parse(fs.readFileSync(ovPath, 'utf8')));
  return d;
}
const escText = s => s.replace(/<(?!\/?(?:br|b|i|em|strong|small|span)\b)/g, '&lt;');
const escAttr = s => s.replace(/"/g, '&quot;');
const jsEsc = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/"/g, '\\"');

function tHtml(src, dict, code, page) {
  const look = (ko, kind) => {
    const k = ko.trim(); if (!k || !HAN.test(k) || NOTRANSLATE.has(k)) return null;
    const v = dict[k]; if (v === undefined) { (missing[code] = missing[code] || new Set()).add(k); return null; }
    return v;
  };
  // 텍스트 노드
  src = src.replace(/>([^<>]*[가-힣][^<>]*)</g, (m, t) => {
    const v = look(t); if (v === null) return m;
    const lead = t.match(/^\s*/)[0], trail = t.match(/\s*$/)[0];
    return '>' + lead + escText(v) + trail + '<';
  });
  // 속성
  src = src.replace(new RegExp('(\\s(?:' + ATTRS.join('|') + ')=")([^"]*[가-힣][^"]*)(")', 'g'), (m, a, t, z) => { const v = look(t); return v === null ? m : a + escAttr(v) + z; });
  return src;
}

function tJs(src, dict, code) {
  return src.replace(/[^<>'"`$\n{}]*[가-힣][^<>'"`$\n{}]*/g, m => {
    const k = m.trim(); if (!k || NOTRANSLATE.has(k)) return m;
    // 주석 조각은 그대로 둔다
    if (k.includes('/*') || k.includes('*/') || k.includes('// ') || /^;\s/.test(k)) return m;
    const v = dict[k]; if (v === undefined) { (missing[code] = missing[code] || new Set()).add(k); return m; }
    const lead = m.match(/^\s*/)[0], trail = m.match(/\s*$/)[0];
    return lead + jsEsc(v) + trail;
  });
}

for (const [code, cfg] of Object.entries(LANGS)) {
  if (!fs.existsSync(path.join(ROOT, 'i18n', code + '.json'))) { console.log('건너뜀(번역 파일 없음):', code); continue; }
  const dict = loadDict(code);
  for (const p of PAGES) {
    let h = rd(p + '.html');
    h = tHtml(h, dict, code, p);
    h = h.replace(/<html lang="ko"/, '<html lang="' + cfg.html + '" data-lang="' + code + '"');
    // 경로: 언어 폴더 한 단계 아래에서 공용 자산을 가리키도록
    h = h.replace(/((?:src|href)=")assets\//g, '$1../assets/').replace(/url\(assets\//g, 'url(../assets/');
    // 언어별 스크립트
    h = h.replace('../assets/js/main.js', '../assets/js/i18n/' + code + '/main.js');
    if (p === 'clinics') h = h.replace('<script src="../assets/js/clinics.js"></script>', '<script src="../assets/js/i18n/' + code + '/clinics-i18n.js"></script>\n  <script src="../assets/js/clinics.js"></script>');
    // 자기 언어 주소를 canonical / og:url 로
    const url = SITE + '/' + code + '/' + (p === 'index' ? '' : p + '.html');
    h = h.replace(/(<link rel="canonical" href=")[^"]*(">)/, '$1' + url + '$2').replace(/(property="og:url" content=")[^"]*(")/, '$1' + url + '$2');
    // 한중일 폰트
    if (cfg.font) h = h.replace('</head>', '  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=' + cfg.font + '&display=swap">\n</head>');
    wr(code + '/' + p + '.html', h);
  }
  // main.js
  let j = rd('assets/js/main.js');
  j = tJs(j, dict, code).replace(/assets\/img\//g, '../assets/img/');
  wr('assets/js/i18n/' + code + '/main.js', j);
  // clinics-i18n.js
  const ci = {}; for (const k of CLINIC_KEYS) ci[k] = dict[k] !== undefined ? dict[k] : k;
  /* 병원명·주소(참고용 번역): i18n/clinics-names.json — 링크(네이버·구글 지도 검색)는 원문 한글로 유지 */
  { const cn = JSON.parse(rd('i18n/clinics-names.json'))[code] || {}; Object.assign(ci, cn); }
  wr('assets/js/i18n/' + code + '/clinics-i18n.js', '/* 자동 생성: tools/build-i18n.js */\nwindow.CLINIC_I18N = ' + JSON.stringify(ci, null, 2) + ';\n');
  console.log(code, '생성 완료');
}
const miss = Object.entries(missing).map(([c, s]) => c + ': ' + [...s].length + '개 미번역');
if (miss.length) { console.log('--- 번역 사전에 없는 문구(국문 그대로 둠)'); miss.forEach(x => console.log(x)); for (const [c, s] of Object.entries(missing)) [...s].slice(0, 8).forEach(k => console.log('  ' + c + ' |', k.slice(0, 60))); }

/* 사이트맵: 언어별 페이지 주소 추가 (이미 있으면 건너뜀) */
{
  let sm = rd('sitemap.xml');
  const today = new Date().toISOString().slice(0, 10);
  const add = [];
  for (const code of Object.keys(LANGS)) for (const p of PAGES) {
    const loc = SITE + '/' + code + '/' + (p === 'index' ? '' : p + '.html');
    if (fs.existsSync(path.join(ROOT, code, p + '.html')) && !sm.includes('<loc>' + loc + '</loc>')) add.push('  <url><loc>' + loc + '</loc><lastmod>' + today + '</lastmod></url>');
  }
  if (add.length) { sm = sm.replace('</urlset>', add.join('\n') + '\n</urlset>'); wr('sitemap.xml', sm); console.log('sitemap.xml 에 ' + add.length + '개 주소 추가'); }
}
