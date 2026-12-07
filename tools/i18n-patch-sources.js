/* 국문 원본에 다국어 연결에 필요한 최소 수정을 한 번 적용합니다 (이미 적용돼 있으면 건너뜀).
   - main.js: 언어 선택 메뉴가 실제 언어별 주소로 이동하도록 연결
   - clinics.js: 지역명·버튼·안내 문구를 window.CLINIC_I18N 으로 바꿔 쓸 수 있게 하고, 필터는 data-group(국문 키)로 동작
   - clinics.html: 지역 칩에 data-group
   - 모든 페이지: hreflang(언어 대응 주소) 선언 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), wr = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const SITE = 'https://elementlaser.co.kr';
const PAGES = ['index', 'product', 'clinics', 'press', 'conference', 'blog', 'inquiry', 'demo'];
const CODES = [['ko', 'ko', ''], ['en', 'en', 'en/'], ['zh-CN', 'zh-cn', 'zh-cn/'], ['zh-TW', 'zh-tw', 'zh-tw/'], ['ja', 'ja', 'ja/']];

function sub(src, a, b, label) { if (src.includes(b)) return src; if (!src.includes(a)) throw new Error('패턴 없음: ' + label); return src.replace(a, () => b); }

/* main.js */
let j = rd('assets/js/main.js');
j = sub(j, "  const LANGS = [['한국어 (KO)', true], ['English (EN)'], ['简体中文'], ['繁體中文'], ['日本語']];",
`  /* 언어 선택: 같은 페이지의 언어별 주소로 이동 (국문=루트, 그 외=/en/ /zh-cn/ /zh-tw/ /ja/) */
  const LANG_LIST = [['ko', '한국어 (KO)', 'KOR'], ['en', 'English (EN)', 'ENG'], ['zh-cn', '简体中文', '简体'], ['zh-tw', '繁體中文', '繁體'], ['ja', '日本語', '日本語']];
  const CUR_LANG = document.documentElement.dataset.lang || 'ko';
  const PAGE_FILE = (location.pathname.split('/').pop() || 'index.html');
  const langHref = code => (CUR_LANG === 'ko' ? '' : '../') + (code === 'ko' ? '' : code + '/') + PAGE_FILE;
  const LANGS = LANG_LIST.map(([c, l]) => [l, c === CUR_LANG, langHref(c)]);
  const LANG_BTN = (LANG_LIST.find(x => x[0] === CUR_LANG) || LANG_LIST[0])[2];`, 'main LANGS');
j = sub(j, '<button class="lang__btn" type="button" aria-haspopup="true">KOR ${CHEV}</button>', '<button class="lang__btn" type="button" aria-haspopup="true">${LANG_BTN} ${CHEV}</button>', 'lang btn');
j = sub(j, "${LANGS.map(([l, on]) => `<a href=\"#\"${on ? ' aria-current=\"true\"' : ''}>${l}</a>`).join('')}", "${LANGS.map(([l, on, h]) => `<a href=\"${h}\" hreflang=\"${l === '한국어 (KO)' ? 'ko' : ''}\"${on ? ' aria-current=\"true\"' : ''}>${l}</a>`).join('').replace(/ hreflang=\"\"/g, '')}", 'lang list');
j = sub(j, "${LANGS.map(([l, on]) => `<a class=\"chip${on ? ' is-active' : ''}\" href=\"#\">${l.replace(/ \\(.+\\)/, '')}</a>`).join('')}", "${LANGS.map(([l, on, h]) => `<a class=\"chip${on ? ' is-active' : ''}\" href=\"${h}\">${l.replace(/ \\(.+\\)/, '')}</a>`).join('')}", 'lang chips');
wr('assets/js/main.js', j);

/* clinics.js */
let c = rd('assets/js/clinics.js');
c = sub(c, "  const list = document.querySelector('.clinic-list');",
"  /* 외국어 페이지에서는 assets/js/i18n/<언어>/clinics-i18n.js 가 window.CLINIC_I18N 을 채웁니다(지역명·버튼·안내). 병원명·주소는 번역하지 않습니다. */\n  const I18N = window.CLINIC_I18N || {}, tr = k => I18N[k] || k;\n  const list = document.querySelector('.clinic-list');", 'clinics I18N');
c = sub(c, "'aria-label': '대한민국 도입 병원 분포 지도'", "'aria-label': tr('대한민국 도입 병원 분포 지도')", 'svg label');
c = sub(c, "'aria-label': g + ' 도입 병원'", "'aria-label': tr(g) + ' ' + tr('도입 병원')", 'pin label');
c = sub(c, '<span>${c.area}</span>', '<span>${tr(c.area)}</span>', 'area');
c = sub(c, 'rel="noopener">구글 지도</a><a href="${naver(c)}" target="_blank" rel="noopener">네이버 지도</a>', 'rel="noopener">${tr(\'구글 지도\')}</a><a href="${naver(c)}" target="_blank" rel="noopener">${tr(\'네이버 지도\')}</a>', 'map buttons');
c = sub(c, "empty.textContent = '해당 조건의 도입 병원 정보가 아직 없습니다.';", "empty.textContent = tr('해당 조건의 도입 병원 정보가 아직 없습니다.');", 'empty');
c = c.split("(c.name + c.area + c.group + c.addr).includes(query)").join("(c.name + c.area + c.group + c.addr + tr(c.area) + tr(c.group)).toLowerCase().includes(query.toLowerCase())");
c = sub(c, "p.t.textContent = g + ' ' + n;", "p.t.textContent = tr(g) + ' ' + n;", 'pin text');
c = sub(c, "chips.forEach(c => c.classList.toggle('is-active', c.textContent.trim() === g));", "chips.forEach(c => c.classList.toggle('is-active', (c.dataset.group || c.textContent.trim()) === g));", 'chip active');
c = sub(c, "pickGroup(chip.textContent.trim()); }));", "pickGroup(chip.dataset.group || chip.textContent.trim()); }));", 'chip click');
wr('assets/js/clinics.js', c);

/* clinics.html: 칩에 국문 키 data-group */
let ch = rd('clinics.html');
for (const g of ['전체', '서울', '경기', '인천', '대전', '울산']) {
  ch = ch.replace(new RegExp('(<a class="chip(?: is-active)?" )(href="#")(>' + g + '</a>)'), (m, a, b, d) => m.includes('data-group') ? m : a + 'data-group="' + g + '" ' + b + d);
}
wr('clinics.html', ch);

/* hreflang */
for (const p of PAGES) {
  let h = rd(p + '.html');
  if (h.includes('hreflang=')) continue;
  const tag = CODES.map(([hl, dir, d]) => `  <link rel="alternate" hreflang="${hl}" href="${SITE}/${d}${p === 'index' ? '' : p + '.html'}">`).join('\n') + `\n  <link rel="alternate" hreflang="x-default" href="${SITE}/${p === 'index' ? '' : p + '.html'}">`;
  const m = h.match(/(\s*<link rel="canonical" href="[^"]*">)/);
  if (!m) throw new Error('canonical 없음: ' + p);
  h = h.replace(m[1], () => m[1] + '\n' + tag);
  wr(p + '.html', h);
}
console.log('원본 패치 완료');
