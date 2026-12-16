(() => {
  'use strict';
  const {student: s, cover, groups, values, cv, texts, introduction, certificate, readings, journals, domains} = window.PORTFOLIO;
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const main = $('#main'), sidebar = $('#sidebar'), workspace = $('.workspace');
  const viewer = $('#viewer'), search = $('#search'), input = $('input', search);
  const mobile = matchMedia('(max-width: 960px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => (
    {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]
  ));
  const pad = n => String(n).padStart(2, '0');
  const paths = {
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0Z',
    mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
    phone: 'M6 3h3l2 5-3 2q2 4 6 6l2-3 5 2v3q0 4-4 3C10 20 4 14 3 7Q2 3 6 3Z',
    home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
    heart: 'M12 21S2 15 2 8.5C2 3 9 1 12 6c3-5 10-3 10 2.5C22 15 12 21 12 21Z',
    prayer: 'M2 18l4-5 3-9q1.8-3 2 0l-1 9-4 8m16-3-4-5-3-9q-1.8-3-2 0l1 9 4 8M4 16l4 3m12-3-4 3',
    scroll: 'M6 3h13q3 0 3 4h-4m0 11V6q0-3 2-3M6 3Q3 3 3 6v11m0-1h11q0 5 3 5H5q-3 0-3-5h1m14 5q2 0 1-4M7 8h7M7 12h5',
    bulb: 'M9 17h6c0-4 4-4 4-9A7 7 0 0 0 5 8c0 5 4 5 4 9Zm1 3h4m-3 2h2',
    person: 'M5 2h10l4 4v16H5ZM10 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm-2 7c0-4 8-4 8 0M9 19h6',
    list: 'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
    book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
    award: 'M5 9a7 7 0 1 0 14 0A7 7 0 1 0 5 9Zm2 5-1 8 6-3 6 3-1-8M9 9l2 2 4-4',
    library: 'M4 3v18M8 3v18m4-16v16m3-17 5 16',
    journal: 'M5 3h14v18H5ZM8 3v18m3-13h5M3 7h3m-3 5h3m-3 5h3',
    layers: 'M2 7 12 2l10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
    feather: 'M3 21 17 7M6 18l1-8 6-6a5 5 0 0 1 7 7l-2 2h-4l2 2-2 2-8 1Z',
    people: 'M3 21v-2c0-6 13-6 13 0v2M5.5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM17 4q5 3 0 7m1 4q4 1 3 6',
    check: 'M8 4H4v17h16V4h-4M8 2h8v5H8Zm0 12 3 3 5-6',
    globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Zm0 0h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
    school: 'M2 8 12 2l10 6H2Zm1 11h18M1 22h22M5 11v5m5-5v5m4-5v5m5-5v5',
    cap: 'M1 9 12 4l11 5-11 5Zm5 3v5q6 5 12 0v-5m4-2v7',
    menu: 'M3 5h18M3 12h18M3 19h18',
    panel: 'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM9 3v18',
    print: 'M6 9V3h12v6M6 18H2v-8q0-1 2-1h16q2 0 2 1v8h-4m-12-4h12v8H6Zm12-2h1',
    search: 'M3 10.5a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0ZM16 16l5 5',
    sun: 'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    moon: 'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
    calendar: 'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18',
    close: 'M5 5l14 14M5 19 19 5', down: 'M6 9l6 6 6-6', chevron: 'M9 6l6 6-6 6',
    arrow: 'M3 12h18m-7-7 7 7-7 7', left: 'M21 12H3m7-7-7 7 7 7', up: 'M12 21V3m-7 7 7-7 7 7',
    diagonal: 'M5 19 19 5M6 5h13v13', plus: 'M4 12h16M12 4v16', minus: 'M4 12h16',
    photo: 'M3 4h18v16H3Zm0 13 5-5 5 5 4-4 4 4M14 9a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z',
    file: 'M5 2h9l5 5v15H5Zm9 0v6h5M9 12h6m-6 4h6',
    download: 'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',
    expand: 'M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const button = (action, name, label, extra = '') => `<button type="button" data-action="${action}" class="icon-button"
    aria-label="${esc(label)}" title="${esc(label)}" ${extra}>${icon(name)}</button>`;

  // Original decorative line drawings, independent of academic evidence.
  function illustration(kind) {
    const motifs = {
      book: `<path d="M8 33Q33 27 60 46 81 28 112 33v60Q83 88 60 103 35 89 8 93Z"/>
        <path d="M8 39H3v61q35-4 57 6 20-9 57-6V39h-5M60 46v57M13 29q24-3 47 14 22-17 47-14"/>
        <path d="M83 36v30l8-8 7 3V33M16 43q20 0 36 11m-36-3q20 0 36 11m-36-3q20 0 36 11m-36-3q20 0 36 11m-36-3q20 0 30 8M68 76q15-11 35-11M68 84q15-11 35-11M68 92q15-11 35-11"/>`,
      feather: `<path d="M17 107Q50 53 99 18M32 83Q47 28 111 8q-2 13-11 26l-13 5 9 1Q81 59 74 61l-17 3 9 2Q58 75 32 83Z"/>
        <path d="M40 71 52 48m1 10 12-23m0 13 11-20m0 11 9-15M53 60l27-10M43 70l19-7M8 109h78m-56-9q31-18 18-3t19 1q5-2 4 3t31-6"/>`,
      globe: `<g transform="rotate(23 60 51)"><circle cx="60" cy="51" r="39"/><ellipse cx="60" cy="51" rx="19" ry="39"/>
        <path d="M21 51h78M60 12v78M26 32q34 15 68 0M26 70q34-15 68 0M60 3a48 48 0 0 0 0 96M60 0v12m0 78v12"/></g>
        <path d="M56 99v10l-21 5v3h50v-3l-21-5V99m-15 11h22M35 114h50"/>`
    };
    return `<svg class="drawing" viewBox="0 0 120 120" aria-hidden="true">${motifs[kind]}</svg>`;
  }

  function contours() {
    const lines = Array.from({length: 22}, (_, i) =>
      `<path transform="translate(${i * 7} ${i * 8})" d="M-170 445 C82 270 104 560 322 340 S484 84 705 142 790 -30 886 -38"/>`).join('');
    return `<svg class="contours" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>`;
  }

  function portraitArt() {
    return `<svg class="bust" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated portrait placeholder">
      <path fill="var(--sky)" d="M0 0h300v400H0z"/>
      <g fill="none" stroke="var(--mountain)" opacity=".46" stroke-width=".8">
        <circle cx="141" cy="178" r="127"/><circle cx="141" cy="178" r="121"/>
        <ellipse cx="141" cy="178" rx="83" ry="121"/>
        <path d="M20 178h242M49 100q102 35 184 0M30 135q110 29 222 0M141 57v242"/>
      </g>
      <circle cx="46" cy="172" r="24" fill="var(--butter)"/>
      <path d="M0 215 44 183 60 193 97 167 181 231 249 164 300 201V400H0Z" fill="var(--mountain)" opacity=".44"/>
      <path d="M0 240 48 228 63 234 111 251 176 259 244 214 258 215 300 179V400H0Z" fill="var(--mountain)"/>
      <path d="M0 274 19 259 46 248 70 254 138 281 225 245 270 239 300 220V400H0Z" fill="var(--foothill)" opacity=".52"/>
      <path d="M0 308 26 287 46 282 77 269 201 305 300 247V400H0Z" fill="var(--foothill)"/>
      <path d="M25 123q6-1 10 4 2-7 11-9m1-16q6 0 9 4 3-6 9-6M34 144q5-1 8 3 2-5 8-6" fill="none" stroke="var(--foothill)" stroke-width="1.6"/>
      <g fill="var(--blackberry)">
        <path d="M92 105C89 58 155 25 199 72Q226 86 225 119C255 148 213 188 202 195L187 229 136 205Z"/>
        <path d="M209 99C226 66 278 100 264 130Q275 156 238 160L213 154Z"/>
        <path d="M229 100Q257 63 263 111 249 75 229 100M243 145Q282 146 262 114 279 151 243 145M209 159Q226 186 203 198 224 181 209 159"/>
      </g>
      <path fill="var(--portrait-lit)" d="M103 104c-16 18-11 31-16 42l-16 24q-3 6 10 8l1 10-3 5 6 4-2 5 6 6q2 4 0 10-1 16 35 11 10 17-1 47l28 72 68-77q-33-24-24-85l-10-68Z"/>
      <path fill="var(--portrait-shade)" d="M98 127q12-19 23-21 18 26 43 33l9 25 28-9-6 44q-5 42 17 64l-67 51-22-38q14-25 1-44 37-10 47-34l-1-29-16-15q-22-7-47-39Z"/>
      <path fill="var(--blackberry)" d="M100 99q27 40 65 48l5 18q0-12 10-13c18-2 13 27 0 31l16 34q4-34 29-49c28-26-4-86-34-95Z"/>
      <path fill="none" stroke="var(--orange)" stroke-linecap="round" opacity=".56" d="M94 99q35-65 102-22M105 95q31-45 98-12M109 95q47-37 99-4M115 98q49-30 99 1M114 103q53-19 95 1M120 111q45 35 101 2M134 127q48 23 82-2M160 143q33 8 56-10M227 98q26-3 28 28t-26 19M233 105q20 7 14 29t-23 12M234 111q17 28-11 31M201 158q13-4 14-13"/>
      <circle cx="177" cy="184" r="4.5" fill="var(--butter)"/>
      <path fill="var(--butter)" d="m125 253 16 53 63-61 24 38-75 117H95l-5-89Z"/>
      <path fill="var(--burgundy)" d="M1 400q2-56 22-69l74-44 28-34-25 68 14 79Zm117 0q27-98 86-155l31 32q51 25 65 46v77Z"/>
      <g fill="none" stroke="var(--butter)" stroke-width="1.3" opacity=".82">
        <path d="m206 252 33 54-37 8 18 17-79 69m-41-115-36 40 24 2-9 18 25 55M242 400q12-57 32-70M44 400q-2-44-21-57"/>
        <path d="m124 262-5 75 21-31m1-1 18 21" stroke="var(--foothill)"/>
      </g>
    </svg>`;
  }

  function frame() {
    return `<div class="frame">
      <svg class="ornament" viewBox="0 0 440 470" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <path d="M56 441V186a164 164 0 0 1 328 0v255Z"/>
          <path opacity=".56" d="M46 296V186a174 174 0 0 1 348 0v141M32 441h376M34 425h372"/>
          <g transform="translate(378 83)" fill="var(--panel)">
            <circle r="28"/><circle r="23" fill="none" stroke-dasharray="1 3"/>
            <path d="M-22-22 0-5 22-22 5 0 22 22 0 5-22 22-5 0Z"/>
            <path d="M0-44 6-6 40 0 6 6 0 44-6 6-40 0-6-6Z"/>
            <path fill="currentColor" d="M0-44 6-6 0 0-6 6-40 0H0v44l6-38-6-6h40L6-6Z"/>
          </g>
        </g>
        <path fill="currentColor" d="M56 75q0 17 14 17-14 0-14 17 0-17-14-17 14 0 14-17m-24 37q0 10 9 10-9 0-9 10 0-10-9-10 9 0 9-10m370 191q0 15 13 15-13 0-13 15 0-15-13-15 13 0 13-15"/>
      </svg>
      <div class="portrait">${picture(s.portrait, portraitArt())}</div>
      <svg class="sprig" viewBox="0 0 120 184" aria-hidden="true" fill="var(--panel)" stroke="currentColor" stroke-width="1.3">
        <path d="M88 182Q43 138 34 49M55 132q22-69 41-88M52 118Q16 99 10 61M78 169Q36 146 5 145" fill="none"/>
        <path d="M35 70Q2 34 28 4q17 26 7 66Zm3 12Q36 55 65 32 65 63 38 82ZM24 98Q-4 86 3 52q21 13 21 46Zm40 16Q57 75 85 57q0 34-21 57Zm-5 19q22-36 55-40-20 34-55 40Zm-7-4Q19 128 4 104q23-6 48 25Zm13 28q-43 14-63-16 38-7 63 16Zm7 2q11-31 45-28-16 23-45 28Z"/>
        <path fill="none" d="M35 70 28 17m10 65 21-39M24 98 8 66m56 48 15-42m-20 61 42-33m-49 29-36-21m49 49-53-13m60 15 31-24"/>
      </svg>
    </div>`;
  }

  const sections = [];
  const collections = {
    readings: [readings, 'reading', 'Reading'],
    journals: [journals, 'journal', 'Journal'],
    domains: [domains, 'domain', 'PPST Domain']
  };
  groups.forEach(group => group.items.forEach(([id, label, symbol, title]) => {
    sections.push({id, label, symbol, title: title || label, group: group.name});
    if (!collections[id]) return;
    const [items, type, name] = collections[id];
    items.forEach((item, i) => sections.push({
      id: type + '-' + (i + 1), label: name + ' ' + (i + 1), title: item.title, group: group.name,
      symbol: item.icon || symbol, n: i + 1, parent: id, item
    }));
  }));
  const pages = Object.fromEntries(sections.map(p => [p.id, p]));
  const children = id => sections.filter(p => p.parent === id);
  let active;
  const images = [], files = [];
  function filePath(file, type) {
    const name = file[type]?.trim();
    if (!name) return '';
    return file.folder + name.split('/').map(encodeURIComponent).join('/');
  }

  // Real images only replace the fallback after successful decoding.
  function picture(file, fallback) {
    const path = filePath(file, 'image');
    return `<span class="picture" title="${esc(file.title)}${path ? '' : ' placeholder'}">
      ${fallback}${path ? `<img hidden data-src="${esc(path)}" alt="${esc(file.alt || file.title)}">` : ''}</span>`;
  }
  function buildSidebar() {
    sidebar.innerHTML = `<div class="brand">
      <a href="#home" aria-label="Home, ${esc(s.name)}">
        <span class="monogram">${picture(s.portrait, esc(s.initials))}</span>
        <span class="brand-copy"><strong>${esc(s.shortName)}</strong><span>${esc(cover.label)}</span></span>
      </a>
      ${button('collapse', 'panel', 'Collapse sidebar', 'aria-controls="sidebar" aria-expanded="true"')}
      ${button('drawer-close', 'close', 'Close menu')}
    </div>
    <nav aria-label="Portfolio">${groups.map(group => `<div class="nav-group">
      <h2>${esc(group.name)}</h2>
      ${group.items.map(([id, label, symbol]) => {
        const link = `<a class="nav-link" href="#${id}" title="${esc(label)}" aria-label="${esc(label)}">${icon(symbol)}<span>${esc(label)}</span></a>`;
        return id === 'domains' ? `<div class="domain-row">${link}
          ${button('ppst', 'down', 'Toggle PPST domains', 'aria-expanded="false" aria-controls="domains-nav"')}</div>
          <div id="domains-nav" hidden>${children('domains').map(p =>
            `<a class="nav-link" href="#${p.id}" title="${esc(p.title)}">${p.label}</a>`).join('')}</div>` : link;
      }).join('')}
    </div>`).join('')}</nav>
    <div class="sidebar-foot"><button type="button" data-action="print" aria-label="Print Entire Portfolio" title="Print Entire Portfolio">
      ${icon('print')}<span>Print Entire Portfolio</span></button></div>`;
  }
  function identity() {
    return `<div class="identity"><div class="seals">
        ${picture(s.universityLogo, icon('school'))}${picture(s.collegeLogo, icon('cap'))}</div>
      <div><strong>${esc(s.university)}</strong><span>${esc(s.college)}<span class="mobile-year"> · ${esc(s.year)}</span></span></div></div>`;
  }
  function masthead() {
    $('#masthead').innerHTML = `${button('menu', 'menu', 'Open menu', 'aria-controls="sidebar" aria-expanded="false"')}
      ${identity()}<div class="tools">
        <span class="year" title="Academic year">${icon('calendar')}${esc(s.year)}</span>
        ${button('search', 'search', 'Search portfolio (/)')}
        ${button('theme', 'sun', 'Switch theme')}</div>`;
    $('#back-top').innerHTML = icon('up');
    $('#back-top').dataset.action = 'top';
    all('dialog [data-action="close"]').forEach(b => b.innerHTML = icon('close'));
    $('.search-field').insertAdjacentHTML('afterbegin', icon('search'));
    themeIcon();
  }
  function themeIcon() {
    const light = document.documentElement.dataset.theme === 'light';
    const control = $('[data-action="theme"]');
    control.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    control.setAttribute('aria-label', control.title);
    control.innerHTML = icon(light ? 'moon' : 'sun');
  }

  const quote = () => `<blockquote>“${esc(cover.quote)}”</blockquote>`;
  function home() {
    const first = s.name.endsWith(s.surname) ? s.name.slice(0, -s.surname.length).trim() : s.name;
    return `<section class="hero">
      ${contours()}
      <div class="hero-copy">
        <p class="eyebrow"><span class="flourish"></span>${esc(cover.welcome)}</p>
        <h1>${esc(first)}${first !== s.name ? ` <em>${esc(s.surname)}</em>` : ''}</h1>
        <p class="degree">${esc(cover.lead)}</p>
        <p class="title-line">${esc(cover.title)}</p>
        <div class="actions">
          <a class="btn primary" href="#contents">Explore My Portfolio ${icon('arrow')}</a>
          <a class="btn" href="#cv">${icon('file')} View My Curriculum Vitae</a>
        </div>
      </div>
      ${frame()}
    </section>
    <section class="journey"><h2>${esc(cover.heading)}<span class="flourish"></span></h2>
      <div class="journey-grid">${cover.links.map(([id, top, bottom, description, motif], i) => `
        <a href="#${id}" class="journey-card">
          <span class="card-index">${pad(i+1)}</span>${icon('diagonal')}
          <h3>${esc(top)}<br>${esc(bottom)}</h3>
          <span class="sub">${esc(description)}</span>${illustration(motif)}
        </a>`).join('')}</div>
    </section>
    <div class="about" data-reveal><p class="eyebrow">${esc(s.course)} · ${esc(s.year)}</p><p>${esc(cover.intro)}</p>${quote()}</div>`;
  }

  const note = label => `<p class="pending">${icon('feather')}${esc(label)} to be added.</p>`;
  function prose(value, placeholder, emphasis = '') {
    const format = text => emphasis
      ? esc(text).replace(esc(emphasis), match => `<em>${match}</em>`)
      : esc(text);
    const paragraphs = (Array.isArray(value) ? value : [value]).filter(t => t?.trim());
    return paragraphs.length ? `<div class="prose">${paragraphs.map(t => `<p>${format(t)}</p>`).join('')}</div>` : note(placeholder);
  }
  const block = (label, body) => `<section class="block" data-reveal><h2>${esc(label)}</h2>${body}</section>`;
  const points = items => `<ul class="points">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
  function facts(rows) {
    return `<dl class="facts">${rows.map(([name, value]) =>
      `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
  }
  function resume(page) {
    const {location, email, phone} = cv.contact;
    const list = items => `<ul>${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    const extra = (title, items) => items.length
      ? `<section><h2>${esc(title)}</h2>${list(items)}</section>` : '';
    const contact = [
      email && `<a href="mailto:${esc(email)}">${icon('mail')}${esc(email)}</a>`,
      phone && `<a href="tel:${phone.replace(/[^+0-9]/g, '')}">${icon('phone')}${esc(phone)}</a>`,
      location && `<span>${icon('pin')}${esc(location)}</span>`
    ].filter(Boolean).join('');
    return `<div class="cv-sheet">
      <header class="cv-intro">
        <p class="eyebrow">${esc(page.title)}</p>
        <h1>${esc(s.name)}</h1>
        <p class="cv-role">${esc(cv.role)}</p>
        <p class="cv-profile">${esc(cv.profile)}</p>
      </header>
      <div class="cv-side">
        ${contact ? `<section><h2>Contact</h2><address>${contact}</address></section>` : ''}
        <section><h2>Expertise</h2>${list(cv.skills)}</section>
        <section><h2>Education</h2>
          ${cv.education.map(item => `<div class="cv-school">
            <h3>${esc(item.program)}</h3><p>${esc(item.school)}</p>
            <p>${esc([item.strand, item.years].filter(Boolean).join(' · '))}</p>
          </div>`).join('')}
        </section>
        ${extra('Seminars and Training Attended', cv.training)}
        ${extra('Character References', cv.references)}
      </div>
      <div class="cv-main">
        <section><h2>Professional Experience</h2>
          ${cv.experience.map(item => `<div class="cv-job">
            <div class="cv-position"><h3>${esc(item.title)}</h3><time>${esc(item.year)}</time></div>
            <p class="cv-institution">${esc(item.institution)}</p>
            ${list(item.activities)}
          </div>`).join('')}
        </section>
        <section class="cv-outputs"><h2>Achievements and Academic Outputs</h2>
          ${cv.outputs.map(item => `<div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div>`).join('')}
        </section>
      </div>
    </div>`;
  }
  function contents() {
    return groups.map(group => block(group.name, `<ol class="toc">${sections.map((p,i) => {
      if (p.group !== group.name) return '';
      const label = p.parent ? p.label + ' · ' + p.title : p.label;
      return `<li class="${p.parent ? 'indent' : ''}"><a href="#${p.id}"><span>${pad(i+1)}</span>${esc(label)}${icon('chevron')}</a></li>`;
    }).join('')}</ol>`)).join('');
  }

  // Data slots are registered per view, so a gallery can span all evidence on the page.
  const missing = symbol => `<span class="missing">${icon(symbol)}Evidence to be added.</span>`;
  function artifact(file, type = 'evidence', tag = '') {
    const cert = type === 'certificate', pdfOnly = type === 'reading' && !file.image;
    const index = files.push(file) - 1;
    const path = filePath(file, 'image');
    const media = !path && (pdfOnly || (type === 'documentation' && file.pdf)) ? '' : `<div class="media">${missing(cert ? 'award' : 'photo')}
      ${path ? `<button class="thumb" type="button" data-action="image" hidden aria-label="Enlarge ${esc(file.title)}">
        <img data-src="${esc(path)}" alt="${esc(file.alt || file.title)}">${icon('expand')}</button>` : ''}</div>`;
    return `<figure class="artifact ${type}" data-file="${index}">
      ${tag ? `<span class="eyebrow">${tag}</span>` : ''}
      ${media}
      <figcaption><strong>${esc(file.title)}</strong>
        ${file.description ? `<p>${esc(file.description)}</p>` : ''}
        ${file.caption ? `<p class="caption">${esc(file.caption)}</p>` : ''}
      </figcaption>
      <div class="file-actions">
        ${cert ? `<button class="btn primary" type="button" data-action="certificate" disabled>${icon('expand')}View Certificate</button>
          <a class="btn cert-save" aria-disabled="true">${icon('download')}Download Certificate</a>` : ''}
        <div class="pdf-slot">${pdfOnly ? missing('file') : ''}${(pdfOnly || cert || file.pdf || (type === 'documentation' && !file.image))
          ? `<span class="pdf-status">${icon('file')}PDF ${file.pdf ? 'pending' : 'to be added'}</span>` : ''}</div>
      </div>
    </figure>`;
  }
  const gallery = (items, type) => `<div class="gallery">${items.map(file => artifact(file, type)).join('')}</div>`;
  function overview(id) {
    return `<div class="overview ${id}">${children(id).map(p => {
      const item = p.item;
      const byline = id === 'journals' ? item.activity || [item.week, item.topic].filter(Boolean).join(' · ') :
        id === 'domains' ? item.description : [item.author, item.publication, item.year].filter(Boolean).join(' · ');
      return `<a class="entry" href="#${p.id}" data-reveal>
        <div class="eyebrow">${icon(p.symbol)}${esc(p.label)} ${item.date ? ' · ' + esc(item.date) : ''}</div>
        <h2>${esc(p.title)}</h2><p>${esc(byline)}</p>
        ${item.file?.image ? picture(item.file, '') : ''}
        <span class="read-more">View ${id === 'readings' ? 'Reading' : id === 'journals' ? 'Journal' : 'Domain'} ${icon('arrow')}</span>
      </a>`;
    }).join('')}</div>`;
  }
  function reading(item) {
    const author = item.author || 'Author or organization to be added';
    const byline = [author, item.publication, item.year].filter(Boolean).join(' · ');
    const attachment = artifact(item.file, 'reading');
    const withPreview = Boolean(item.file.image);
    return `<div class="reading-layout${withPreview ? ' with-preview' : ''}">
      <div class="reading-meta">
        <p class="byline">${esc(byline)}</p>
        <a class="btn primary" href="${esc(item.source)}" target="_blank" rel="noopener noreferrer">View Reading ${icon('diagonal')}</a>
        <p class="source">Original source · <a target="_blank" rel="noopener noreferrer" href="${esc(item.source)}">${esc(item.source)}</a></p>
        ${item.alternate ? `<p class="source">Alternative PDF · <a target="_blank" rel="noopener noreferrer" href="${esc(item.alternate.url)}">${esc(item.alternate.label)}</a></p>` : ''}
      </div>
      ${withPreview ? attachment : ''}
      ${block('Summary', prose(item.summary, 'Article summary'))}
      ${block('Reflection', prose(item.reflection, 'Personal reflection', s.topic))}
      ${withPreview ? '' : block('Original Publication', attachment)}
    </div>`;
  }
  function journal(item) {
    const details = [
      ['Date', item.date], ['Resource Teacher', item.teacher], ['Grade Level', item.grade],
      ['Topic', item.topic], ['Activity', item.activity]
    ].filter(([, value]) => value);
    return `<div class="journal-entry">
      ${facts(details)}
      ${block('Experiences', prose(item.experience, 'Experiences', s.topic))}
      ${block('Reflection', prose(item.reflection, 'Reflection'))}
    </div>`;
  }
  function evidenceTable(item) {
    const rows = item.artifacts.map(([file, relevance]) => {
      const name = file.section
        ? `<a href="#${esc(file.section)}">${esc(file.title)} ${icon('arrow')}</a>`
        : esc(file.title);
      return `<tr><th scope="row">${name}</th><td>${esc(relevance)}</td></tr>`;
    });
    const attached = item.artifacts.map(([file]) => file)
      .filter(file => (file.image || file.pdf) && !item.comparison?.includes(file));
    return `<table class="evidence-table" aria-label="Evidence and artifacts">
      <thead><tr><th scope="col">Evidence</th><th scope="col">Relevance to the Domain</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>
    ${attached.length ? gallery(attached) : ''}`;
  }
  function detail(p) {
    const item = p.item;
    if (p.parent === 'readings') return reading(item);
    if (p.parent === 'journals') return journal(item);
    const comparison = item.comparison
      ? `<div class="comparison" role="group" aria-label="Assessment comparison">
          ${item.comparison.map((file, i) => artifact(file, 'evidence', i ? 'After' : 'Before')).join('')}
        </div>`
      : '';
    return `<div class="domain-entry">
      <p class="theme-line">${esc(item.theme)}</p>
      ${block('Experiences', prose(item.experience, 'Experiences'))}
      ${item.artifacts.length ? block('Evidence and Artifacts', evidenceTable(item)) : ''}
      ${block('Reflection', prose(item.reflection, 'Reflection'))}
      ${block('Documentation', gallery(item.gallery, 'documentation') + comparison)}
    </div>`;
  }
  function body(p) {
    if (p.parent) return detail(p);
    if (collections[p.id]) return overview(p.id);
    const copy = () => prose(texts[p.id], p.label);
    switch (p.id) {
      case 'contents': return contents();
      case 'certificate': return artifact(certificate, 'certificate');
      case 'philosophy': return copy() + `<div class="values">${values.map(([v,i]) =>
        `<div>${icon(i)}${esc(v)}</div>`).join('')}</div>`;
      case 'prayer': return `<div class="prayer-copy">${icon('prayer')}${copy()}<span class="flourish"></span></div>`;
      case 'creed': return `<div class="creed-copy">${copy()}</div>`;
      case 'introduction': return `${prose(texts.introduction, p.label, s.topic)}
        ${block('Classroom Observation', facts([['Grade level', s.grade], ['Observation dates', s.dates.join(' and ')],
          ['Resource teacher', s.teacher], ['Topic', s.topic]]))}
        ${block('Areas of Focus', points(introduction.focus))}
        ${block('Classroom Documentation', gallery(introduction.gallery))}`;
      case 'reflection': return `${copy()}
        <figure class="reflection-closing">
          ${quote()}
          <figcaption>
            ${s.portrait.image ? `<div class="avatar">${picture(s.portrait, portraitArt())}</div>` : ''}
            <div><strong>${esc(s.name)}</strong><span>${esc(s.closingRole)}</span></div>
          </figcaption>
        </figure>
        <a class="btn primary" href="#home">${icon('home')} Back to Home</a>`;
      default: return copy();
    }
  }

  function heading(p) {
    let label = p.parent ? p.label : p.group;
    if (p.id === 'introduction') label = introduction.heading;
    if (p.id === 'reflection') label = 'VI. ' + p.label;
    if (p.id === 'domains' || p.parent === 'domains') {
      label = 'Philippine Professional Standards for Teachers' + (p.n ? ' · Domain ' + p.n : '');
    }
    if (p.parent === 'readings') label = 'Professional Reading No. ' + p.n;
    if (p.parent === 'journals') label = p.item.week
      ? p.item.week + ' · Journal Entry No. ' + p.n
      : 'Reflective Journal No. ' + p.n;
    return `<header class="section-heading"><p class="eyebrow"><span class="flourish"></span>${esc(label)}</p>
      <h1>${esc(p.title)}</h1></header>`;
  }
  const normalize = text => text.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').replace(/\s+/g, ' ').trim();
  function preparePages() {
    const template = document.createElement('template');
    sections.forEach(p => {
      if (p.id === 'home') p.html = home();
      else if (p.id === 'cv') p.html = resume(p);
      else p.html = heading(p) + body(p);
      template.innerHTML = p.html;
      all('.missing, .pending, .file-actions, .read-more, svg', template.content).forEach(node => node.remove());
      const text = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
      const words = [p.label, p.title];
      while (text.nextNode()) words.push(text.currentNode.data);
      p.index = normalize(words.join(' '));
    });
  }
  function breadcrumb(p) {
    return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>${icon('chevron')}
      ${p.parent ? `<a href="#${p.parent}">${esc(pages[p.parent].label)}</a>${icon('chevron')}` : ''}
      <span aria-current="page">${esc(p.label)}</span></nav>`;
  }
  function pager(p) {
    const i = sections.indexOf(p);
    function link(item, previous) {
      if (!item) return '';
      const domain = item.parent === 'domains' && p.parent === 'domains';
      return `<a href="#${item.id}">${previous ? icon('left') : ''}<span>
        <small>${previous ? 'Previous' : 'Next'} ${domain ? 'Domain' : 'Section'}</small>
        ${esc(item.label)}</span>${previous ? '' : icon('arrow')}</a>`;
    }
    return `<nav class="pager" aria-label="Section navigation">${link(sections[i-1], true)}${link(sections[i+1], false)}</nav>`;
  }

  function disclosure(open) {
    $('#domains-nav').hidden = !open;
    $('[data-action="ppst"]').setAttribute('aria-expanded', String(open));
  }
  function highlight(p) {
    const id = p.parent && p.parent !== 'domains' ? p.parent : p.id;
    all('.nav-link').forEach(a => {
      const match = a.hash === '#' + id;
      if (match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
      a.classList.toggle('in-group', p.parent === 'domains' && a.hash === '#domains');
    });
    if (p.parent === 'domains' || id === 'domains') disclosure(true);
    const current = $('.nav-link[aria-current]');
    if (current && current.offsetHeight) {
      const nav = $('nav', sidebar);
      const bounds = current.getBoundingClientRect();
      const box = nav.getBoundingClientRect();
      if (bounds.top < box.top) nav.scrollTop += bounds.top - box.top - 12;
      if (bounds.bottom > box.bottom) nav.scrollTop += bounds.bottom - box.bottom + 12;
    }
  }
  const isDrawerOpen = () => document.body.classList.contains('drawer-open');
  function setDrawer(open, restore = true) {
    open = open && mobile.matches;
    const hadFocus = isDrawerOpen();
    document.body.classList.toggle('drawer-open', open);
    $('.scrim').hidden = !open;
    sidebar.inert = mobile.matches && !open;
    workspace.inert = open;
    $('.skip').inert = open;
    $('[data-action="menu"]').setAttribute('aria-expanded', String(open));
    if (open) {
      sidebar.setAttribute('role', 'dialog');
      sidebar.setAttribute('aria-modal', 'true');
      $('[data-action="drawer-close"]').focus();
      highlight(active);
    } else {
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
      if (hadFocus && restore && mobile.matches) $('[data-action="menu"]').focus();
    }
  }
  function progress() {
    const length = document.documentElement.scrollHeight - innerHeight;
    $('.meter').style.transform = 'scaleX(' + (length > 0 ? Math.min(1, Math.max(0, scrollY / length)) : 0) + ')';
    $('#back-top').hidden = scrollY < 360;
  }
  function topOfPage() {
    main.focus({preventScroll: true});
    scrollTo({top: 0, behavior: reduced.matches ? 'instant' : 'smooth'});
  }
  const reveal = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown');
        reveal.unobserve(entry.target);
      }
    });
  }) : null;
  function render(initial = false) {
    const id = location.hash.slice(1);
    const p = Object.hasOwn(pages, id) ? pages[id] : pages.home;
    active = p;
    all('dialog[open]').forEach(d => d.close());
    setDrawer(false, false);
    highlight(p);
    document.title = (p.id === 'home' ? s.name : p.title) + ' | ' + cover.label;
    reveal?.disconnect();
    main.innerHTML = `<article class="view page-${p.id}${p.parent ? ' detail' : ''}">
      ${p.id === 'home' ? '' : breadcrumb(p)}${p.html}${pager(p)}</article>`;
    images.length = 0;
    loadMedia(main);
    if (!initial) main.focus({preventScroll: true});
    scrollTo({top: 0, behavior: 'instant'});
    if (reveal && !reduced.matches) {
      all('[data-reveal]', main).forEach(node => {
        if (node.getBoundingClientRect().top > innerHeight) {
          node.classList.add('waiting');
          reveal.observe(node);
        }
      });
    }
    progress();
  }
  function results() {
    const query = normalize(input.value);
    const matches = sections.filter(p => query.split(' ').every(word => p.index.includes(word)));
    $('#match-count').textContent = query ? matches.length + (matches.length === 1 ? ' result' : ' results') : 'All sections';
    $('.results').innerHTML = matches.length ? matches.map(p => `<a href="#${p.id}">${icon(p.symbol)}
      <span><small>${esc(p.parent ? p.label : p.group)}</small>${esc(p.title === p.label ? p.label : p.parent ? p.title : p.label + ' · ' + p.title)}</span>${icon('chevron')}</a>`).join('')
      : '<p>No matches. Try a different title, topic or keyword.</p>';
    $('.results').scrollTop = 0;
  }
  function openSearch() {
    setDrawer(false);
    input.value = '';
    results();
    search.showModal();
    input.focus();
  }

  // Local files may open in the browser viewer even with the download attribute.
  function localSaveHint(container) {
    if (location.protocol !== 'file:' || $('.save-hint', container)) return;
    const hint = document.createElement('p');
    hint.className = 'caption save-hint';
    hint.textContent = 'If the file opens in a new tab, use your browser’s Save or Download command.';
    container.append(hint);
  }
  function configureSave(a, path) {
    a.removeAttribute('aria-disabled');
    a.href = path;
    a.download = '';
    a.target = '_blank';
    a.rel = 'noopener';
    localSaveHint(a.closest('.file-actions'));
  }
  function enableCertificate(figure, path) {
    $('[data-action="certificate"]', figure).disabled = false;
    configureSave($('.cert-save', figure), path);
  }
  const pdfAvailability = new Map();
  function checkPdf(path) {
    if (!pdfAvailability.has(path)) {
      const check = new Promise(resolve => {
        if (!/\.pdf$/i.test(path)) return resolve(false);
        const test = document.createElement('object');
        const done = ok => {
          clearTimeout(timeout);
          test.onload = test.onerror = null;
          test.remove();
          resolve(ok);
        };
        const timeout = setTimeout(() => done(false), 20000);
        test.className = 'pdf-check';
        test.setAttribute('aria-hidden', 'true');
        test.tabIndex = -1;
        test.type = 'application/pdf';
        test.onload = () => done(true);
        test.onerror = () => done(false);
        test.data = path;
        document.body.append(test);
      });
      pdfAvailability.set(path, check);
    }
    return pdfAvailability.get(path);
  }
  function loadMedia(root, print = false) {
    const tasks = [];
    all('img[data-src]', root).forEach(img => {
      const figure = img.closest('figure');
      const thumb = img.closest('.thumb');
      const task = new Promise(resolve => {
        img.onload = () => {
          if (thumb) {
            thumb.hidden = false;
            $('.missing', thumb.parentElement).hidden = true;
            if (!print && figure.isConnected) {
              images.push(thumb);
              images.sort((a,b) => Number(a.closest('figure').dataset.file) - Number(b.closest('figure').dataset.file));
              if (figure.classList.contains('certificate') && !figure.dataset.pdf) enableCertificate(figure, img.src);
            }
          } else {
            img.hidden = false;
            img.parentElement.replaceChildren(img);
          }
          resolve();
        };
        img.onerror = () => {
          if (thumb) thumb.remove();
          else img.remove();
          resolve();
        };
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
      tasks.push(task);
    });
    all('figure[data-file]', root).forEach(figure => {
      const file = files[figure.dataset.file];
      const path = filePath(file, 'pdf');
      if (!path) return;
      tasks.push(checkPdf(path).then(ok => {
        if (!figure.isConnected) return;
        const slot = $('.pdf-slot', figure);
        if (!ok) {
          $('.pdf-status', slot).textContent = 'PDF unavailable';
          return;
        }
        if (print) {
          const label = document.createElement('p');
          label.className = 'caption';
          label.textContent = 'PDF · ' + file.pdf;
          $('figcaption', figure).append(label);
          const blank = $('.media .missing', figure);
          if (blank) blank.hidden = true;
          return;
        }
        figure.dataset.pdf = path;
        slot.innerHTML = `<button type="button" class="btn" data-action="pdf">${icon('file')}View PDF</button>
          <a class="btn" href="${esc(path)}" download target="_blank" rel="noopener">${icon('download')}Download PDF</a>`;
        if (figure.classList.contains('certificate')) {
          enableCertificate(figure, path);
          slot.innerHTML = '<span class="pdf-status">' + icon('file') + 'PDF attached</span>';
        }
        localSaveHint($('.file-actions', figure));
        const placeholder = $('.media .missing', figure);
        if (placeholder) placeholder.innerHTML = icon('file') + 'PDF attached';
      }));
    });
    return Promise.all(tasks);
  }

  let imageIndex = 0, scale = 1;
  const stage = $('.stage'), controls = $('.viewer-footer');
  const percent = () => Math.round(scale * 100) + '%';
  function zoom(delta) {
    const img = $('img', stage);
    if (!img) return;
    const ratio = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth;
    const vertical = (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
    scale = delta ? Math.max(1, Math.min(4, scale + delta)) : 1;
    const width = Math.min(stage.clientWidth, stage.clientHeight * img.naturalWidth / img.naturalHeight);
    img.style.width = width * scale + 'px';
    stage.scrollLeft = stage.scrollWidth * ratio - stage.clientWidth / 2;
    stage.scrollTop = stage.scrollHeight * vertical - stage.clientHeight / 2;
    $('[data-action="reset"]', controls).textContent = percent();
    $('[data-action="zoom-in"]', controls).disabled = scale >= 4;
    $('[data-action="zoom-out"]', controls).disabled = scale <= 1;
  }
  function showImage(idx) {
    if (!images.length) return;
    imageIndex = (idx + images.length) % images.length;
    const thumb = images[imageIndex];
    const file = files[thumb.closest('figure').dataset.file];
    const img = $('img', thumb).cloneNode();
    $('#viewer-title').textContent = file.title;
    stage.replaceChildren(img);
    const many = images.length > 1;
    controls.innerHTML = `<p aria-live="polite">${many ? imageIndex+1 + ' / ' + images.length + ' · ' : ''}${esc(file.caption || file.alt || file.title)}</p>
      <div class="zoom-controls">${many ? button('previous', 'left', 'Previous image') : ''}
        ${button('zoom-out', 'minus', 'Zoom out')}
        <button type="button" data-action="reset" title="Reset zoom" aria-label="Reset zoom">100%</button>
        ${button('zoom-in', 'plus', 'Zoom in')}
        ${many ? button('next', 'arrow', 'Next image') : ''}</div>`;
    if (!viewer.open) viewer.showModal();
    if (img.complete) zoom(0);
    else img.onload = () => zoom(0);
  }
  function showPdf(figure) {
    const path = figure.dataset.pdf;
    if (!path) return;
    const file = files[figure.dataset.file];
    $('#viewer-title').textContent = file.title;
    stage.innerHTML = `<object type="application/pdf" data="${esc(path)}" aria-label="${esc(file.title)}">
      <p>Inline preview unavailable. Open or download the PDF below.</p></object>`;
    controls.innerHTML = `<a href="${esc(path)}" target="_blank" rel="noopener" class="btn">Open PDF ${icon('diagonal')}</a>
      <a href="${esc(path)}" class="btn primary" download target="_blank" rel="noopener">${icon('download')}Download PDF</a>`;
    localSaveHint(controls);
    viewer.showModal();
  }

  const paper = $('#paper');
  let readyToPrint;
  function preparePrint() {
    if (!readyToPrint) {
      paper.innerHTML = sections.map(p => `<article class="page-${p.id}">
        ${p.id === 'home' ? identity() : ''}${p.html}</article>`).join('');
      readyToPrint = loadMedia(paper, true);
    }
    return readyToPrint;
  }
  async function printAll() {
    setDrawer(false);
    await preparePrint();
    window.print();
  }
  function collapse() {
    const compact = document.body.classList.toggle('compact');
    const control = $('[data-action="collapse"]');
    control.title = compact ? 'Expand sidebar' : 'Collapse sidebar';
    control.setAttribute('aria-label', control.title);
    control.setAttribute('aria-expanded', String(!compact));
  }
  const actions = {
    collapse, search: openSearch, top: topOfPage, print: printAll,
    'drawer-close': () => setDrawer(false), menu: () => setDrawer(true),
    ppst: () => disclosure($('#domains-nav').hidden),
    theme() {
      const root = document.documentElement;
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      themeIcon();
      try { localStorage.setItem('teaching-theme', root.dataset.theme); } catch {}
    },
    close: node => node.closest('dialog').close(),
    image: node => showImage(images.indexOf(node)),
    certificate(node) {
      const figure = node.closest('figure');
      if (figure.dataset.pdf) showPdf(figure);
      else showImage(images.indexOf($('.thumb', figure)));
    },
    pdf: node => showPdf(node.closest('figure')),
    previous: () => showImage(imageIndex-1), next: () => showImage(imageIndex+1),
    'zoom-in': () => zoom(0.25), 'zoom-out': () => zoom(-0.25), reset: () => zoom(0)
  };
  document.addEventListener('click', event => {
    const node = event.target.closest('[data-action]');
    if (node) {
      const action = node.dataset.action;
      actions[action](node);
      if ((action === 'next' || action === 'previous') && viewer.open) $('[data-action="' + action + '"]', viewer).focus();
    }
    if (event.target === $('.scrim')) setDrawer(false);
    if (event.target === search) {
      const rect = search.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) search.close();
    }
    if (event.target === stage) viewer.close();
    if (event.target.matches('.stage img')) zoom(scale > 1 ? 0 : 1);
    const link = event.target.closest('a[href^="#"]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      if (search.open) search.close();
      setDrawer(false, false);
      if (link.hash === location.hash || link.hash === '#main') {
        event.preventDefault();
        topOfPage();
      }
    }
  });
  document.addEventListener('keydown', e => {
    if (viewer.open) {
      if (!$('img', stage) || e.ctrlKey || e.metaKey) return;
      const command = {ArrowLeft:'previous', ArrowRight:'next', '+':'zoom-in', '=':'zoom-in', '-':'zoom-out', '0':'reset'}[e.key];
      if (command) {
        e.preventDefault();
        actions[command]();
      }
      return;
    }
    if (search.open) {
      if (['ArrowDown','ArrowUp'].includes(e.key)) {
        e.preventDefault();
        const items = [input, ...all('.results a')];
        const i = items.indexOf(document.activeElement);
        items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
      }
      return;
    }
    if (e.key === 'Escape' && isDrawerOpen()) setDrawer(false);
    if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      openSearch();
    }
  });
  $('form', search).addEventListener('submit', e => { e.preventDefault(); $('.results a')?.click(); });
  input.addEventListener('input', results);
  viewer.addEventListener('close', () => {
    // A queued close event can arrive after another preview has opened.
    if (viewer.open) return;
    stage.replaceChildren();
    controls.replaceChildren();
  });
  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('afterprint', () => { paper.replaceChildren(); readyToPrint = null; });
  window.addEventListener('scroll', progress, {passive: true});
  window.addEventListener('resize', () => { progress(); if (viewer.open) zoom(0); });
  mobile.addEventListener('change', () => setDrawer(false));
  window.addEventListener('hashchange', () => render());
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  buildSidebar();
  masthead();
  loadMedia(sidebar);
  loadMedia($('#masthead'));
  preparePages();
  render(true);
})();
