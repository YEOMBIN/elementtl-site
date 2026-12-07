/* 엘레멘트티엘 Gen2 — 홈페이지 시안 공통 스크립트 */
(function () {
  const ARROW = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV = '<svg viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
  const BLOG = 'https://blog.naver.com/element_tl';

  const MENU = [
    { key: 'product', label: 'Product', en: 'Product', href: 'product.html', sub: [['ELEMENT-TL Gen2', 'product.html']] },
    { key: 'news', label: 'News', en: 'News', href: 'press.html', sub: [['Press Releases', 'press.html'], ['Conferences & Exhibitions', 'conference.html'], ['Blog', 'blog.html']] },
    { key: 'support', label: 'Support', en: 'Support', href: 'inquiry.html', sub: [['Product Inquiry', 'inquiry.html'], ['Request a Demo', 'demo.html']] },
    { key: 'clinics', label: 'Clinics', en: 'Clinics', href: 'clinics.html', sub: [['Find a Clinic', 'clinics.html']] },
  ];
  /* 언어 선택: 같은 페이지의 언어별 주소로 이동 (국문=루트, 그 외=/en/ /zh-cn/ /zh-tw/ /ja/) */
  const LANG_LIST = [['ko', '한국어 (KO)', 'KOR'], ['en', 'English (EN)', 'ENG'], ['zh-cn', '简体中文', '简体'], ['zh-tw', '繁體中文', '繁體'], ['ja', '日本語', '日本語']];
  const CUR_LANG = document.documentElement.dataset.lang || 'ko';
  const PAGE_FILE = (location.pathname.split('/').pop() || 'index.html');
  const langHref = code => (CUR_LANG === 'ko' ? '' : '../') + (code === 'ko' ? '' : code + '/') + PAGE_FILE;
  const LANGS = LANG_LIST.map(([c, l]) => [l, c === CUR_LANG, langHref(c)]);
  const LANG_BTN = (LANG_LIST.find(x => x[0] === CUR_LANG) || LANG_LIST[0])[2];

  const active = document.body.dataset.page || '';

  /* ---------- Header ---------- */
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = `
      <div class="hd">
        <a class="logo" href="index.html" aria-label="ELEMENT-TL home"><img src="../assets/img/logo-white.png" alt="ELEMENT-TL"></a>
        <ul class="gnb">${MENU.map(m => `<li><a href="${m.href}" class="${m.key === active ? 'is-active' : ''}">${m.label}</a><div class="gnb__sub">${m.sub.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</div></li>`).join('')}</ul>
        <div class="util">
          <div class="lang"><button class="lang__btn" type="button" aria-haspopup="true">${LANG_BTN} ${CHEV}</button>
            <div class="lang__list">${LANGS.map(([l, on, h]) => `<a href="${h}" hreflang="${l === '한국어 (KO)' ? 'ko' : ''}"${on ? ' aria-current="true"' : ''}>${l}</a>`).join('').replace(/ hreflang=""/g, '')}</div></div>
          <a class="btn btn--primary" href="inquiry.html">Product Inquiry ${ARROW}</a>
          <button class="menu-btn" type="button" aria-label="Open menu"><span></span></button>
        </div>
      </div>
      <div class="mega"><div class="mega__in">
        <div class="mega__quick">
          <a href="demo.html"><span><b>Request a Demo</b><small>Arrange an on-site demo</small></span>${ARROW}</a>
        </div>
      </div></div>
      <nav class="mnav" aria-label="Mobile menu">
        ${MENU.map(m => `<div class="mnav__item"><a href="${m.href}">${m.label}<small>${m.en}</small></a><div class="mnav__sub">${m.sub.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</div></div>`).join('')}
        <div class="mnav__lang"><span class="overline">Language</span><div class="chips">${LANGS.map(([l, on, h]) => `<a class="chip${on ? ' is-active' : ''}" href="${h}">${l.replace(/ \(.+\)/, '')}</a>`).join('')}</div></div>
        <a class="btn btn--white" href="inquiry.html">Product Inquiry ${ARROW}</a>
      </nav>`;

    const gnb = header.querySelector('.gnb');
    const mega = header.querySelector('.mega');
    let megaTimer;
    const openMega = () => { clearTimeout(megaTimer); header.classList.add('is-mega'); };
    const closeMega = () => { megaTimer = setTimeout(() => header.classList.remove('is-mega'), 160); };
    gnb.addEventListener('mouseenter', openMega);
    gnb.addEventListener('mouseleave', closeMega);
    mega.addEventListener('mouseenter', openMega);
    mega.addEventListener('mouseleave', closeMega);

    const lang = header.querySelector('.lang');
    lang.querySelector('.lang__btn').addEventListener('click', e => { e.stopPropagation(); lang.classList.toggle('is-open'); });
    document.addEventListener('click', () => lang.classList.remove('is-open'));

    header.querySelector('.menu-btn').addEventListener('click', () => {
      header.classList.toggle('is-open');
      document.body.style.overflow = header.classList.contains('is-open') ? 'hidden' : '';
    });

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 공통 CTA 섹션 (메인 기준 · Footer 바로 위 · 고객지원 페이지 제외) ---------- */
  const footer = document.getElementById('site-footer');
  if (footer && document.body.dataset.page !== 'support' && !document.getElementById('site-cta')) {
    const cta = document.createElement('section');
    cta.id = 'site-cta';
    cta.className = 'section section--dark contact';
    cta.innerHTML = `
      <div class="laser"></div>
      <div class="glow" style="width:1200px;height:700px;left:50%;transform:translateX(-50%);top:0"></div>
      <div class="wrap reveal" style="position:relative">
        <p class="overline">Professional Inquiry</p>
        <h2>ELEMENT-TL Gen2.</h2>
        <p class="h3">Laser systems for medical practice</p>
        <p class="body">A dedicated representative will guide you through adoption and demo scheduling.</p>
        <div class="contact__btns">
          <a class="btn btn--primary" href="inquiry.html">Product Inquiry ${ARROW}</a>
          <a class="btn btn--ghost" href="demo.html">Request a Demo ${ARROW}</a>
          <a class="btn btn--ghost" href="clinics.html">Find a Clinic ${ARROW}</a>
        </div>
      </div>`;
    footer.parentNode.insertBefore(cta, footer);
  }

  /* ---------- Footer ---------- */
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="wrap">
        <div class="ft-top">
          <div>
            <a class="logo" href="index.html" aria-label="ELEMENT-TL home"><img src="../assets/img/logo-white.png" alt="ELEMENT-TL"></a>
            <p class="ft-info"><span>Official Distributor YNY Medical Co., Ltd. · Representative Yu Jong-hwa · Business Registration No. 399-88-03448</span><br><span>Address 157 Yangpyeong-ro, Yeongdeungpo-gu, Seoul, 17F, Room 1702 (Yangpyeong-dong 5-ga, Seonyudo Twenty-first Valley)</span><br><span>Manufacturer ELEMENIC</span></p>
          </div>
          <div class="ft-links"><a href="#" data-todo="The privacy policy will be posted once finalized.">Privacy Policy</a><a href="#" data-todo="The terms of use will be posted once finalized.">Terms of Use</a><a href="inquiry.html">Product Inquiry</a><a href="${BLOG}" target="_blank" rel="noopener">Blog</a><a href="https://www.instagram.com/element_tl_official/" target="_blank" rel="noopener">Instagram</a></div>
        </div>
      </div>
      <div class="ft-mark" aria-hidden="true"><img src="../assets/img/logo-white.png" alt=""></div>
      <div class="wrap"><p class="ft-bottom">© 2026 ELEMENT-TL. All rights reserved.<span>This product is a medical device. Please read the precautions and instructions for use carefully before use.</span></p></div>`;
  }

  /* ---------- Floating CTA ---------- */
  if (!document.body.dataset.noFloat) {
    const f = document.createElement('nav');
    f.className = 'quick';
    f.setAttribute('aria-label', 'Quick menu');
    f.innerHTML = `<a class="q-item" href="${BLOG}" target="_blank" rel="noopener" aria-label="Naver Blog"><span class="q-ic"><img src="../assets/img/quick-blog.png" alt="" width="26" height="24"></span><span class="q-tx">Naver Blog</span></a><a class="q-item" href="https://www.instagram.com/element_tl_official/" target="_blank" rel="noopener" aria-label="Instagram"><span class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7h.01"/></svg></span><span class="q-tx">Instagram</span></a><a class="q-item" href="inquiry.html" aria-label="Product Inquiry"><span class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg></span><span class="q-tx">Product Inquiry</span></a><a class="q-item quick__top" href="#top" aria-label="TOP"><span class="q-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V6M6 12l6-6 6 6"/></svg></span><span class="q-tx">TOP</span></a>`;
    f.querySelector('.quick__top').addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    document.body.appendChild(f);
    /* 호버 시 [아이콘+텍스트]가 버튼 안에서 좌우 여백이 같도록 항목별 확장 폭을 텍스트 길이에 맞춰 계산 */
    const fit = () => f.querySelectorAll('.q-item').forEach(el => el.style.setProperty('--qe', (el.querySelector('.q-ic').offsetWidth + el.querySelector('.q-tx').offsetWidth) + 'px'));
    fit(); addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  /* ---------- Laser line field (original graphic) ---------- */
  function laserSVG(w, h, n, seed) {
    let paths = '';
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const amp = h * 0.18 * (0.6 + 0.8 * Math.sin(t * Math.PI));
      const ph = seed + t * 2.2;
      const base = h * 0.55 + (t - 0.5) * h * 0.35;
      let d = '';
      for (let x = 0; x <= w; x += 16) {
        const u = x / w;
        const y = base + amp * Math.sin(u * Math.PI * 2.1 + ph) * Math.sin(u * Math.PI) + h * 0.06 * Math.sin(u * Math.PI * 5 + ph * 1.7);
        d += (x === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
      }
      const op = (0.12 + 0.55 * Math.pow(Math.sin(t * Math.PI), 3)).toFixed(2);
      paths += `<path d="${d}" stroke="url(#lg${seed})" stroke-width="${i % 6 === 0 ? 1.4 : 0.8}" stroke-opacity="${op}" fill="none" vector-effect="non-scaling-stroke"/>`;
    }
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lg${seed}" x1="0" y1="0" x2="${w}" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2F6BFF" stop-opacity="0"/><stop offset="0.3" stop-color="#2F6BFF"/><stop offset="0.62" stop-color="#A9C3FF"/><stop offset="0.85" stop-color="#2F6BFF"/><stop offset="1" stop-color="#2F6BFF" stop-opacity="0"/></linearGradient></defs>${paths}</svg>`;
  }
  document.querySelectorAll('.laser').forEach((el, i) => { el.innerHTML = laserSVG(1440, 560, 42, i + 0.4); });

  /* ---------- Wavelength beam stage (400–1100nm, true scale) ---------- */
  const beam = document.querySelector('.beam');
  if (beam) {
    const W = 1200, AX = 360, X = l => (l - 400) / 700 * W;
    const C = { 532: '#EE4540', 755: '#F3A31B', 1064: '#2F7FE0' };
    let s = `<svg viewBox="0 -30 ${W} 450" aria-label="Positions of 532, 755 and 1064nm on the 400–1100nm wavelength scale"><defs>
      <linearGradient id="axis" x1="0" x2="1"><stop offset="0" stop-color="#9AABB9" stop-opacity=".15"/><stop offset=".43" stop-color="#9AABB9" stop-opacity=".6"/><stop offset="1" stop-color="#9AABB9" stop-opacity=".25"/></linearGradient>`;
    for (const l of [532, 755, 1064]) s += `<linearGradient id="b${l}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[l]}" stop-opacity="0"/><stop offset="1" stop-color="${C[l]}"/></linearGradient><radialGradient id="g${l}"><stop offset="0" stop-color="${C[l]}" stop-opacity=".7"/><stop offset="1" stop-color="${C[l]}" stop-opacity="0"/></radialGradient>`;
    // Unselected wavelengths: same beam drawn in the axis silver (grayscale)
    s += `<linearGradient id="bGray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AABB9" stop-opacity="0"/><stop offset="1" stop-color="#9AABB9" stop-opacity=".7"/></linearGradient><radialGradient id="gGray"><stop offset="0" stop-color="#9AABB9" stop-opacity=".35"/><stop offset="1" stop-color="#9AABB9" stop-opacity="0"/></radialGradient>`;
    s += `</defs><rect x="0" y="${AX}" width="${W}" height="2" fill="url(#axis)"/>`;
    for (let l = 400; l <= 1100; l += 50) {
      const major = l % 100 === 0, keep = [400, 700, 1100].includes(l);
      s += `<rect class="${keep ? '' : 'minor'}" x="${X(l)}" y="${AX + 8}" width="1" height="${major ? 10 : 5}" fill="#fff" fill-opacity="${major ? 0.4 : 0.12}"/>`;
      if (major) s += `<text class="${keep ? '' : 'minor'}" x="${X(l)}" y="${AX + 40}" fill="#fff" fill-opacity=".4" font-size="13" text-anchor="middle">${l}</text>`;
    }
    s += `<text x="6" y="${AX - 16}" fill="#fff" fill-opacity=".4" font-size="12" font-weight="600">VISIBLE</text><text x="${X(700) + 6}" y="${AX - 16}" fill="#fff" fill-opacity=".4" font-size="12" font-weight="600">NEAR-INFRARED</text><rect x="${X(700)}" y="${AX - 30}" width="1" height="24" fill="#fff" fill-opacity=".1"/>`;
    for (const l of [532, 755, 1064]) {
      const x = X(l);
      s += `<g class="beam-l" data-w="${l}" style="--c:${C[l]}">
        <g class="beam-gray"><rect x="${x - 1}" y="20" width="2" height="${AX - 20}" fill="url(#bGray)"/><circle cx="${x}" cy="${AX}" r="60" fill="url(#gGray)"/></g>
        <g class="beam-color"><rect x="${x - 1}" y="20" width="2" height="${AX - 20}" fill="url(#b${l})"/><circle cx="${x}" cy="${AX}" r="60" fill="url(#g${l})"/></g>
        <circle cx="${x}" cy="${AX}" r="6" fill="#fff"/>
        <text class="lbl" x="${Math.min(x, W - 50)}" y="6" fill="#fff" font-size="22" text-anchor="middle">${l}nm</text></g>`;
    }
    beam.innerHTML = s + '</svg>';
  }

  const WAVES = {
    1064: { med: 'Nd:YAG · Near-Infrared', t: 'Longest wavelength in the near-infrared range', d: 'The longest of the three wavelengths, reaching relatively deep layers.' },
    755: { med: 'Alexandrite · Near-Infrared', t: 'Near-infrared wavelength close to the visible light boundary', d: 'The middle wavelength of the three, acting at a middle depth.' },
    532: { med: 'KTP · Visible Green', t: 'Shortest wavelength in the visible light range', d: 'The shortest of the three wavelengths, acting on relatively shallow layers.' },
  };
  const panel = document.querySelector('.w-panel');
  const tabs = [...document.querySelectorAll('.w-tab')];
  const ORDER = [532, 755, 1064];
  const panelHTML = w => { const d = WAVES[w]; return `<div class="w-panel__num"><span>${w}<small>nm</small></span></div><div class="w-panel__body"><p class="overline" style="color:var(--blue-200)">${d.med}</p><h3 class="h3">${d.t}</h3><p class="body">${d.d}</p></div>`; };
  let current = null;
  function select(w, animate = true) {
    w = String(w);
    if (current === w) return;
    current = w;
    tabs.forEach(t => { const on = t.dataset.w === w; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    document.querySelectorAll('.beam-l').forEach(g => {
      const on = g.dataset.w === w;
      g.classList.toggle('is-on', on); // selected = color + glow, others = grayscale (CSS crossfade)
      g.querySelector('.lbl').setAttribute('fill-opacity', on ? 1 : 0.4);
    });
    if (panel) {
      panel.innerHTML = panelHTML(w);
      if (animate) { panel.removeAttribute('data-anim'); void panel.offsetWidth; panel.setAttribute('data-anim', ''); }
    }
  }
  /* 설명 영역 높이 고정: 가장 긴 설명 기준 min-height (전환 시 레이아웃 흔들림 방지) */
  function fitPanel() {
    if (!panel) return;
    const keep = current; panel.style.minHeight = '';
    let max = 0;
    ORDER.forEach(w => { panel.innerHTML = panelHTML(w); max = Math.max(max, panel.offsetHeight); });
    panel.innerHTML = panelHTML(keep || 1064);
    panel.style.minHeight = max + 'px';
  }
  /* 자동 순환 (532 → 755 → 1064, 4초) · 호버/클릭 시 일시정지(호버 해제 또는 마지막 클릭 6초 후 재개) · 탭 비활성/화면 밖 정지 */
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tabsEl = document.querySelector('.w-tabs');
  let timer = 0, hovering = false, lastClick = 0, inView = true;
  const stop = () => { clearTimeout(timer); timer = 0; };
  const schedule = delay => {
    stop();
    if (reduceMotion || hovering || document.hidden || !inView) return;
    timer = setTimeout(() => { select(ORDER[(ORDER.indexOf(+current) + 1) % ORDER.length]); schedule(4000); }, delay);
  };
  tabs.forEach(tab => {
    tab.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; hovering = true; stop(); select(tab.dataset.w); });
    tab.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; hovering = false; schedule(Math.max(4000, 6000 - (Date.now() - lastClick))); });
    tab.addEventListener('click', () => { lastClick = Date.now(); select(tab.dataset.w); schedule(6000); });
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else schedule(4000); });
  if (tabsEl && 'IntersectionObserver' in window) new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) schedule(4000); else stop(); }, { threshold: 0.2 }).observe(tabsEl);
  const firstTab = document.querySelector('.w-tab.is-active');
  select(firstTab ? firstTab.dataset.w : 1064, false);
  fitPanel();
  addEventListener('resize', fitPanel);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPanel);
  schedule(4000);

  /* ---------- Carousels ---------- */
  /* Infinite, centered carousel: [clones][originals][clones]; the active card sits at the viewport center
     and the index is silently re-based into the middle set after each move. */
  document.querySelectorAll('[data-carousel]').forEach(root => {
    const view = root.querySelector('.carousel');
    const cards = [...view.querySelectorAll('.ncard')];
    const N = cards.length;
    if (!N) return;
    const bar = root.querySelector('.car-bar i');
    const track = document.createElement('div');
    track.className = 'carousel__track';
    const clone = c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; return k; };
    cards.forEach(c => track.appendChild(clone(c)));
    cards.forEach(c => track.appendChild(c));
    cards.forEach(c => track.appendChild(clone(c)));
    view.appendChild(track);
    const all = [...track.children];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = N + (N > 1 ? 1 : 0); // Figma: second item (first blog post) starts centered
    let dragX = 0;

    const pitch = () => all[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0);
    const offset = () => view.clientWidth / 2 - all[0].offsetWidth / 2 - i * pitch() + dragX;
    function render(animate = true) {
      track.classList.toggle('no-anim', !animate);
      track.style.transform = `translate3d(${offset()}px,0,0)`;
      all.forEach((c, k) => c.classList.toggle('is-center', k === i));
      if (bar) { const pos = ((i - N) % N + N) % N; bar.style.width = 100 / N + '%'; bar.style.left = pos * 100 / N + '%'; }
    }
    function rebase() {
      if (i < 2 * N && i >= N) return;
      i = ((i - N) % N + N) % N + N;
      render(false);
      void track.offsetWidth; // commit the jump before the next animated move
    }
    let busy = false, pending = 0, busyT = 0;
    const release = () => { clearTimeout(busyT); busy = false; rebase(); if (pending) { const d = Math.sign(pending); pending -= d; go(d); } };
    function go(d) { if (busy) { pending = Math.max(-2, Math.min(2, pending + d)); return; } rebase(); busy = true; busyT = setTimeout(release, 900); i += d; render(true); }
    track.addEventListener('transitionend', e => { if (e.target === track && e.propertyName === 'transform') release(); });
    root.querySelector('[data-prev]')?.addEventListener('click', () => go(-1));
    root.querySelector('[data-next]')?.addEventListener('click', () => go(1));

    // Drag / swipe
    let startX = null, moved = false;
    view.addEventListener('pointerdown', e => { if (e.button !== 0) return; startX = e.clientX; moved = false; });
    window.addEventListener('pointermove', e => {
      if (startX === null) return;
      dragX = e.clientX - startX;
      if (Math.abs(dragX) > 6 && !moved) { moved = true; view.classList.add('is-dragging'); }
      if (moved) render(false);
    });
    window.addEventListener('pointerup', () => {
      if (startX === null) return;
      const d = dragX; startX = null; dragX = 0; view.classList.remove('is-dragging');
      if (Math.abs(d) > 60) go(d < 0 ? 1 : -1); else render(true);
    });
    window.addEventListener('pointercancel', () => { if (startX === null) return; startX = null; dragX = 0; view.classList.remove('is-dragging'); render(true); });
    view.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);

    // Slow autoplay; pauses while hovered / focused / dragged, off for reduced motion
    let timer = 0, hov = false, foc = false, vis = true;
    const stop = () => { clearInterval(timer); timer = 0; };
    const play = () => { stop(); if (reduce || hov || foc || !vis || document.hidden) return; timer = setInterval(() => { if (startX === null) go(1); }, 5000); };
    root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hov = true; stop(); } });
    root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hov = false; play(); } });
    root.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { foc = true; stop(); } });
    root.addEventListener('focusout', () => { foc = false; play(); });
    document.addEventListener('visibilitychange', play);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; play(); }, { threshold: 0.2 }).observe(root);

    window.addEventListener('resize', () => render(false));
    render(false);
    play();
  });

  /* ---------- Clinical case carousel dots (tablet / mobile) ---------- */
  const cases = document.querySelector('.cases'), caseDots = document.querySelector('.cases-dots');
  const visibleCases = () => [...document.querySelectorAll('.case')].filter(c => !c.hidden);
  function buildCaseDots() {
    if (!cases || !caseDots) return;
    caseDots.innerHTML = '';
    visibleCases().forEach(c => {
      const d = document.createElement('button');
      d.type = 'button';
      d.addEventListener('click', () => cases.scrollTo({ left: c.offsetLeft - cases.offsetLeft - parseFloat(getComputedStyle(cases).scrollPaddingLeft || 0), behavior: 'smooth' }));
      caseDots.appendChild(d);
    });
    cases.scrollLeft = 0;
    syncCaseDots();
  }
  function syncCaseDots() {
    if (!cases || !caseDots) return;
    const list = visibleCases(), x = cases.scrollLeft;
    let on = 0;
    list.forEach((c, i) => { if (Math.abs(c.offsetLeft - cases.offsetLeft - x) < Math.abs(list[on].offsetLeft - cases.offsetLeft - x)) on = i; });
    [...caseDots.children].forEach((d, i) => d.classList.toggle('is-on', i === on));
  }
  if (cases) { cases.addEventListener('scroll', syncCaseDots, { passive: true }); buildCaseDots(); }

  /* ---------- Clinical case filter ---------- */
  document.querySelectorAll('.ftab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.ftab').forEach(x => x.classList.toggle('is-active', x === b));
    const f = b.dataset.filter;
    let n = 0;
    document.querySelectorAll('.case').forEach(c => { const show = f === 'all' || c.dataset.w.split(' ').includes(f); c.hidden = !show; if (show) { n++; c.classList.remove('is-swap'); void c.offsetWidth; c.classList.add('is-swap'); } });
    const cnt = document.querySelector('.ftabs__count b');
    if (cnt) cnt.textContent = n;
    buildCaseDots();
  }));

  /* ---------- Chip groups (visual toggle only) ---------- */
  document.querySelectorAll('[data-chips]').forEach(g => g.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    e.preventDefault();
    g.querySelectorAll('.chip').forEach(x => x.classList.toggle('is-active', x === c));
  }));

  /* ---------- Anchor tabs (product page) ---------- */
  const anchors = document.querySelectorAll('.anchors a');
  if (anchors.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) anchors.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    anchors.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
  }

  /* ---------- Reveal on enter (short, eased) ---------- */
  const rv = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('is-in'));

  /* ---------- Toast for placeholder actions ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast';
  document.body.appendChild(toast);
  let tt;
  const say = msg => { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 2600); };
  /* 검색 폼 등 문의 외 폼 */
  document.querySelectorAll('form:not(.form)').forEach(f => { if (f.dataset.live) return; f.addEventListener('submit', e => { e.preventDefault(); if (!f.closest('.clinic-filter')) say('Search is coming soon.'); }); });
  /* 보도자료 · 학회&전시 검색: 제목/내용 기준으로 목록을 거릅니다 */
  document.querySelectorAll('form[data-live]').forEach(f => {
    const list = document.getElementById(f.dataset.live === 'press' ? 'press-list' : 'sched'); if (!list) return;
    const items = [...list.children].filter(el => el.dataset.title);
    const empty = document.createElement('p'); empty.className = 'list-empty'; empty.textContent = 'No results found.'; empty.hidden = true; list.after(empty);
    const run = () => {
      const q = f.querySelector('input').value.trim().toLowerCase(), by = f.querySelector('select').selectedIndex === 1 ? 'body' : 'title';
      let n = 0; items.forEach(el => { const ok = !q || (el.dataset[by] || '').toLowerCase().includes(q); el.hidden = !ok; if (ok) n++; });
      empty.hidden = n > 0;
    };
    f.addEventListener('submit', e => { e.preventDefault(); run(); });
    f.querySelector('input').addEventListener('input', run);
  });
  /* 제품 도입 문의 · 데모 신청: /api/inquiry 로 전송. 접수 기능이 연결되지 않으면(503 등) 접수 완료로 표시하지 않습니다. */
  document.querySelectorAll('form.form').forEach(f => {
    f.setAttribute('novalidate', '');
    const t0 = Date.now();
    const hp = document.createElement('input'); hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.setAttribute('aria-hidden', 'true'); hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0'; f.appendChild(hp); // 스팸 방지용 허니팟
    const btn = f.querySelector('button[type="submit"]');
    const note = document.createElement('p');
    note.className = 'form-note'; note.setAttribute('role', 'status'); note.style.cssText = 'margin-top:14px;font-size:14px;line-height:1.6';
    btn.after(note);
    f.addEventListener('submit', async e => {
      e.preventDefault();
      f.querySelectorAll('.is-invalid').forEach(x => x.classList.remove('is-invalid')); f.querySelectorAll('.err').forEach(x => x.remove());
      const bad = [...f.querySelectorAll('[required]')].filter(el => el.type === 'checkbox' ? !el.checked : (!el.value.trim() || el.value === 'Select' || (el.type === 'email' && !el.checkValidity()) || (el.type === 'tel' && !/^[0-9+\-\s()]{9,}$/.test(el.value.trim()))));
      if (bad.length) {
        bad.forEach(el => { const box = el.closest('.field') || el.closest('.consent'); if (!box) return; box.classList.add('is-invalid'); const m = document.createElement('p'); m.className = 'err'; m.textContent = el.type === 'checkbox' ? 'Please agree to the collection and use of personal information.' : (el.value.trim() && (el.type === 'email' || el.type === 'tel') ? 'Please enter the information in the correct format.' : 'This field is required.'); box.appendChild(m); });
        note.textContent = ''; bad[0].focus(); return;
      }
      const fields = {};
      f.querySelectorAll('input[id], select[id], textarea[id]').forEach(el => { if (el.type !== 'checkbox' && el.type !== 'radio' && el.value && el.value !== 'Select') fields[el.id] = el.value; });
      const t = f.querySelector('input[type="radio"]:checked'); if (t) fields.time = t.nextElementSibling ? t.nextElementSibling.textContent : '';
      const w = [...f.querySelectorAll('.opts input[type="checkbox"]:checked')].map(c => c.nextElementSibling.textContent); if (w.length) fields.waves = w;
      btn.disabled = true; btn.classList.add('is-loading'); note.style.color = '';
      note.textContent = 'Sending…';
      try {
        const r = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: location.pathname.includes('demo') ? 'demo' : 'inquiry', fields, website: hp.value, elapsed: Date.now() - t0, consent: true }) });
        if (r.ok) { note.textContent = 'Your inquiry has been received. A representative will review it and contact you.'; f.reset(); }
        else throw new Error(r.status);
      } catch (err) {
        note.style.color = '#c0392b';
        const st = Number(err && err.message);
        note.textContent = st === 429 ? 'Your submission was not received because too many were sent in a short time. Please try again shortly.' : st === 400 ? 'Please check your entries and try again. (Your input will be kept as is)' : st === 502 ? 'Your inquiry could not be submitted due to a temporary error. Please try again shortly. (Your input will be kept as is)' : 'Your inquiry could not be sent because the inquiry form is not yet available. Your input has not been saved.';
      }
      btn.disabled = false; btn.classList.remove('is-loading');
    });
    f.addEventListener('input', e => { const b = e.target.closest('.field, .consent'); if (b && b.classList.contains('is-invalid')) { b.classList.remove('is-invalid'); b.querySelector('.err')?.remove(); } });
    f.addEventListener('change', e => { const b = e.target.closest('.field, .consent'); if (b && b.classList.contains('is-invalid')) { b.classList.remove('is-invalid'); b.querySelector('.err')?.remove(); } });
  });
  document.querySelectorAll('[data-todo]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); say(a.dataset.todo); }));

  /* ---------- 헤더: ESC · 바깥 클릭 · 링크 클릭 시 닫기 / 접근성 상태 ---------- */
  const hd = document.getElementById('site-header'), mb = hd && hd.querySelector('.menu-btn');
  if (hd && mb) {
    mb.setAttribute('aria-expanded', 'false');
    const closeAll = () => { hd.classList.remove('is-open', 'is-mega'); document.body.style.overflow = ''; mb.setAttribute('aria-expanded', 'false'); hd.querySelector('.lang')?.classList.remove('is-open'); };
    mb.addEventListener('click', () => mb.setAttribute('aria-expanded', hd.classList.contains('is-open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
    document.addEventListener('click', e => { if (hd.classList.contains('is-open') && !e.target.closest('.mnav') && !e.target.closest('.menu-btn')) closeAll(); });
    hd.querySelector('.mnav')?.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('href') !== '#') closeAll(); });
    addEventListener('resize', () => { if (innerWidth > 1024) closeAll(); });
  }

  /* ---------- 블로그: 카테고리 버튼 → 실제 게시글 필터링 ---------- */
  const bgrid = document.querySelector('.blog-grid'), bchips = document.querySelector('[data-chips]');
  if (bgrid && bchips) {
    const bempty = document.createElement('p'); bempty.className = 'list-empty'; bempty.textContent = 'There are no posts in this category yet.'; bempty.hidden = true; bgrid.after(bempty);
    bchips.addEventListener('click', e => {
      const chip = e.target.closest('.chip'); if (!chip) return;
      const cat = chip.textContent.trim(); let n = 0;
      bgrid.querySelectorAll('.bcard').forEach(c => {
        const ok = cat === 'All' || (c.querySelector('.meta span')?.textContent.trim() === cat);
        c.hidden = !ok;
        if (ok) { n++; c.classList.remove('is-swap'); void c.offsetWidth; c.classList.add('is-swap'); }
      });
      bempty.hidden = n > 0;
    });
  }

  /* ---------- 연결되지 않은 링크(#)는 이동하지 않고 안내 ---------- */
  document.querySelectorAll('a[href="#"]:not([data-todo])').forEach(a => {
    if (a.closest('[data-chips]') || a.classList.contains('is-active') || a.closest('.sub-tabs') && a.classList.contains('is-active')) return;
    a.addEventListener('click', e => { e.preventDefault(); say('This feature is coming soon.'); });
  });
})();
