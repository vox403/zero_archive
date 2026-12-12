'use strict';

const iconPaths = {
  music: '<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  search: '<circle cx="10.6" cy="10.6" r="7.2"/><path d="m16 16 5 5"/>',
  star: '<path d="M6 3.5h12a1 1 0 0 1 1 1v17l-7-4.8-7 4.8v-17a1 1 0 0 1 1-1Z"/>',
  id: '<rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8.6" cy="10.2" r="2"/><path d="M5.4 16c.5-3 5.9-3 6.4 0m2.8-6h4m-4 4h3"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  small: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  list: '<path d="M3 5h2M3 12h2M3 19h2M9 5h12M9 12h12M9 19h12"/>',
  book: '<path d="M12 6C9 4 6 4 2 4v15q5-1 10 1 5-2 10-1V4c-4 0-7 0-10 2v14"/>',
  paper: '<path d="M5 3h10l4 4v14H5Z M14 3v5h5M8 12h8M8 16h6"/>',
  minus: '<path d="M4 12h16"/>',
  plus: '<path d="M4 12h16m-8-8v16"/>',
  back: '<path d="m14.5 5-7 7 7 7"/>',
  forward: '<path d="m9.5 5 7 7-7 7"/>',
  bright: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
  moon: '<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>'
};

const topicIcons = {
  target: '<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="6"/><path d="M16 1v7m0 16v7M1 16h7m16 0h7"/><circle cx="16" cy="16" r="1" fill="currentColor"/>',
  cube: '<path d="M16 2 3 9v14l13 7 13-7V9L16 2ZM3 9l13 7 13-7M16 16v14M10 5l13 7v5"/>',
  plate: '<circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="5"/><path d="M2 4v8q0 3 2 3t2-3V4M4 4v24M29 28V4q-4 4-3 14h3"/>',
  podium: '<path d="M2 28V15h9V9h10v10h9v9H2Zm9-13v13m10-9v9M14 4l2-2 2 2"/>',
  letter: '<rect x="2" y="6" width="28" height="20" rx="2"/><path d="m3 7 13 11L29 7M3 25l9-10m17 10-9-10"/>',
  sudoku: '<rect x="3" y="3" width="26" height="26" rx="1"/><path d="M3 12h26M3 20h26M12 3v26M20 3v26"/><path fill="currentColor" d="M5.4 5.4h4.2v4.2H5.4zM22.4 14h4.2v4h-4.2zM14 22.4h4v4.2h-4z"/>',
  notice: '<path d="M9 4H5v25h22V4h-4M10 13h12m-12 5h12m-12 5h6"/><rect x="11" y="2" width="10" height="5" rx="1"/>',
  friends: '<path d="M3 4h20v15H10l-7 5zM23 11h6v17l-6-4h-8v-5M8 10h10M8 14h6"/>'
};

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

function ico(name) {
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    ${iconPaths[name]}
  </svg>`;
}

function icBtn(icon, text, attributes = '') {
  return `<button class="ib" title="${text}" aria-label="${text}" ${attributes}>${ico(icon)}</button>`;
}

function bookmark(key) {
  const saved = fav.includes(key);
  const text = saved ? '북마크 해제' : '북마크 추가';
  return icBtn('star', text, `data-fav="${key}" aria-pressed="${saved}"`);
}

function foldIcons() {
  return ico('plus') + ico('minus');
}

function factsList(rows, className) {
  const fields = rows.map(([name, value]) =>
    `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`
  );
  return `<dl class="${className}">${fields.join('')}</dl>`;
}

function artButton(item, showIcon = true) {
  return `<button data-view="${item.id}">
    <img loading="lazy" src="${item.src}" alt="${esc(item.name)}">
    ${showIcon ? ico('zoom') : ''}
  </button>`;
}

function header(section) {
  const current = key => section === key ? 'aria-current="page"' : '';
  const links = navs.map(([key, text]) => `<a href="#${key}" ${current(key)}>${text}</a>`);
  $('#top').innerHTML = `<div class="wrap bar">
    <a class="brand" href="#profile" aria-label="제로 아카이브 홈">
      <img src="lightning.svg" alt="">ZERO <span>ARCHIVE</span>
    </a>
    <nav aria-label="주 메뉴">${links.join('')}</nav>
    <div class="tools">
      ${icBtn('search', '통합 검색', 'data-find')}
      <span></span>
      <a href="#saved" class="ib" aria-label="북마크" title="북마크" ${current('saved')}>${ico('star')}</a>
    </div>
  </div>`;
}

function banner(index) {
  const { src, width, height } = portraits[index];
  return `<section class="cover s${index}" aria-label="${index}차 헥타 가우스">
    <div class="field"><div class="orb"></div><div class="ticks"></div><div class="shred"></div></div>
    <div class="wrap coverIn">
      <div class="silhouette" aria-hidden="true">
        <img class="portrait" src="${src}" width="${width}" height="${height}" alt="" fetchpriority="high">
      </div>
      <div class="wires" aria-hidden="true"></div>
      <div class="shade"></div>
      <div class="coverText">
        <div class="eyebrow"><i class="stripes"></i>BELLATOR ACADEMY</div>
        <h1 lang="en">HECTARE<br>GAUSS</h1>
        <div class="kname">헥타 가우스 <b></b><span>제로</span></div>
        <p class="quote">“${esc(profiles[index].line)}”</p>
        <a class="redBtn" href="#profile/${index}/bio">${ico('id')}상세 프로필</a>
      </div>
      <div class="phaseMark" aria-hidden="true"><span>PHASE</span><strong>0${index}</strong><b></b></div>
      <button class="enlarge" data-view="figure${index}" aria-label="${index}차 프로필 크게 보기"
        title="프로필 크게 보기">${ico('zoom')}</button>
    </div>
  </section>`;
}

function pickPhase(selected) {
  const links = profiles.map(({ age, rank }, index) =>
    `<a class="phase ph${index}" href="#profile/${index}" aria-label="${index}차 ${age}세 ${rank}"
      ${selected === index ? 'aria-current="true"' : ''}>
      <img src="${asset('zero' + index).src}" alt="">
      <div class="wash"></div>
      <span><strong>${index}차</strong><small>${age}세</small></span><i></i>
    </a>`
  );
  return `<div class="wrap phases" role="group" aria-label="차수 선택">${links.join('')}</div>`;
}

function profileSection({ parts }, { strike = [] }) {
  const phrases = strike.map(esc);
  const paragraph = text => {
    const body = phrases.reduce((html, phrase) => html.replace(phrase, `<s>${phrase}</s>`), esc(text));
    return `<p>${body}</p>`;
  };

  return parts.map(({ name, paragraphs }) => `<div class="part">
    ${name ? `<h3>${esc(name)}</h3>` : ''}
    ${paragraphs.map(paragraph).join('')}
  </div>`).join('');
}

function profileStats(stats) {
  if (!stats) return '';

  const rows = stats.map(([name, score, level]) => {
    const meter = [1, 2, 3, 4, 5, 6].map(step =>
      step <= level ? '<i class="full"></i>' : '<i></i>'
    ).join('');
    return `<div><label>${esc(name)}</label><em>${meter}</em><strong>${esc(score)}</strong></div>`;
  });
  return `<div class="stats">${rows.join('')}</div>`;
}

function bio(index) {
  const person = profiles[index];
  const { age, height, weight, rank, group, role, classification, ability, music } = person;
  const student = index < 2;
  const facts = [
    ['이름', '헥타 가우스'],
    ['코드네임', '제로'],
    ['나이', `${index ? '만 ' : ''}${age}세`],
    ['성별', '남'],
    ['키', `${height}cm`],
    ['몸무게', weight],
    [student ? '학년' : '계급', rank],
    student ? ['학급', group] : ['반', role],
    ['분류', classification],
    ['여명', ability]
  ];
  const images = [`figure${index}`, `zero${index}`, student ? 'chibi' : 'chibi-uniform'];
  const track = music
    ? `<a class="textLink track" href="${esc(music.url)}" target="_blank" rel="noopener noreferrer" title="YouTube에서 듣기">${ico('music')} ${esc(music.title)}</a>`
    : '';
  const expanded = index === 0 ? 1 : 0;
  const sections = person.sections.map((section, position) =>
    `<details${position === expanded ? ' open' : ''}>
      <summary>${esc(section.heading)}${foldIcons()}</summary>
      ${profileSection(section, person)}
    </details>`
  );
  const hasPhase = item => item.era === index;
  const links = [];
  if (scenes.some(hasPhase)) {
    links.push(`<a class="textLink" href="#rp/${index}">${ico('list')} ${index}차 역극 보기</a>`);
  }
  if (posts.some(hasPhase)) {
    links.push(`<a class="textLink" href="#log/${index}">${ico('book')} ${index}차 로그 읽기</a>`);
  }

  return `<section id="bio" class="wrap bio">
    <header class="sect">
      <h2>${index}차 프로필</h2>
      ${bookmark(`profile/${index}/bio`)}
    </header>
    <div class="bioGrid">
      <aside>
        ${factsList(facts, 'info')}
        ${profileStats(person.stats)}
        <div class="artLinks">${images.map(id => artButton(asset(id))).join('')}</div>
        ${track}
        <a class="textLink" href="#album/${index}">${index}차 앨범 보기</a>
      </aside>
      <div class="sections">
        ${sections.join('')}
        ${links.join('')}
      </div>
    </div>
  </section>`;
}

function profile(index) {
  active = index;
  main.innerHTML = banner(index) + pickPhase(index) + bio(index);
}

function page(title, heading, searchLabel = '') {
  const searchButton = searchLabel
    ? `<div class="topSearch"><button data-find>${ico('search')} ${searchLabel}</button></div>`
    : '';
  return `<header class="pageHead">
    <div class="eyebrow"><i class="stripes"></i>${heading}</div>
    <h1>${title}</h1>
  </header>${searchButton}`;
}

function eraTabs() {
  const tabs = ['all', ...profiles.keys()].map(value => {
    const text = value === 'all' ? '전체' : value + '차';
    return `<button data-era="${value}" aria-pressed="${String(value) === era}">${text}</button>`;
  });
  return `<div class="era" role="group" aria-label="차수 필터">${tabs.join('')}</div>`;
}

function selectFilter(id, label, choices, value) {
  const options = choices.map(choice =>
    `<option${value === choice ? ' selected' : ''}>${esc(choice)}</option>`
  );
  return `<label class="select">
    <select id="${id}" aria-label="${label} 선택">
      <option value="">모든 ${label}</option>${options.join('')}
    </select>
  </label>`;
}

function filterBar(types = [], formats = []) {
  const controls = [];
  if (formats.length > 1) controls.push(selectFilter('format', '역극', formats, format));
  if (types.length) {
    controls.push(selectFilter('type', route === 'rp' ? '상대' : '분류', types, kind));
  }
  if (route === 'log') {
    controls.push(`<label class="select">
      <select id="order" aria-label="정렬">
        <option value="asc">오래된순</option>
        <option value="desc"${order === 'desc' ? ' selected' : ''}>최신순</option>
      </select>
    </label>`);
    controls.push(icBtn(viewList ? 'grid' : 'list', viewList ? '격자 보기' : '목록 보기', 'data-switch'));
  }
  return `<div class="filterBar">${eraTabs()}<div class="filters">${controls.join('')}</div></div>`;
}

function empty(message) {
  return `<div class="empty"><h3>${message}</h3><button class="textLink" data-reset>전체 보기</button></div>`;
}

function byEra(item) {
  return era === 'all' || item.era === Number(era) || item.eras?.includes(Number(era));
}

function byline(entry, partner = entry.partner) {
  return [entry.author, partner].filter(Boolean).join(' · ');
}

function logCard(entry) {
  const key = storyKey(entry);
  const series = storyGroup(entry);
  const authors = byline(entry, series?.partner);
  return `<article class="logCard">
    <a href="#${key}">
      <div class="thumb" data-phase="${entry.era}"><img src="${listingPic(entry)}" alt="" loading="lazy"></div>
      <div class="lc">
        <div class="meta"><b>${entry.number}</b><span>${label(entry)} · ${entry.category}</span></div>
        <h3>${esc(entry.title)}</h3>
        <div class="lcFoot"><span>${esc(authors)}</span><time datetime="${entry.date}">${date(entry)}</time></div>
      </div>
    </a>
    ${bookmark(key)}
  </article>`;
}

function logs() {
  const available = numberedPosts.filter(byEra);
  const categories = [...new Set(available.map(entry => entry.category))];
  const heading = page('로그', 'STORY LOG', '제목, 인물, 본문 검색') + filterBar(categories);
  const entries = available.filter(entry => !kind || entry.category === kind);
  if (!entries.length) return heading + empty('이 조건에 맞는 로그가 없습니다.');

  const direction = order === 'asc' ? 1 : -1;
  entries.sort((a, b) => direction * (a.date + a.time).localeCompare(b.date + b.time));
  const replies = entries.filter(storyGroup).length;
  const count = entries.length + '편' + (replies ? `　·　답로그 ${replies}편` : '');
  return heading + `<div class="count">${count}</div>
    <section class="logs${viewList ? ' isList' : ''}">${entries.map(logCard).join('')}</section>`;
}

function replyText(body) {
  return esc(body).replace(/(\([^()]*\))/g, '<span class="action">$1</span>');
}

function opener(scene) {
  return `<div class="opener${scene.sender ? ' directed' : ''}"><b>${esc(scene.sender || '제로')}</b><p>${replyText(scene.opening)}</p></div>`;
}

function peopleLinks(scene, branches, current) {
  const links = branches.map(branch =>
    `<a href="#${sceneKey(scene, branch)}" ${current === branch ? 'aria-current="page"' : ''}>
      ${esc(participants(scene, branch))}<span aria-label="댓글 ${branch.comments.length}개">${branch.comments.length}</span>
    </a>`
  );
  return `<div class="people">${links.join('')}</div>`;
}

function topic(scene) {
  return `<article class="topic">
    <div class="topicDate">
      <svg class="topicIcon" viewBox="0 0 32 32" fill="none" stroke="currentColor"
        stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">${topicIcons[scene.icon]}</svg>
      <div>
        <time datetime="${scene.date}">${date(scene)}</time>
        <small>${label(scene)} · ${sceneType(scene)}</small>
      </div>
    </div>
    <div class="topicText">
      <h2><a href="#${sceneKey(scene, scene.branches[0])}">${esc(scene.title)}</a></h2>
      ${opener(scene)}
      ${peopleLinks(scene, scene.branches)}
    </div>
  </article>`;
}

function rp() {
  const records = scenes.filter(byEra);
  const formats = [...new Set(records.map(sceneType))];
  const available = records.filter(scene => !format || sceneType(scene) === format);
  const partners = list => new Set(list.flatMap(scene => scene.branches.map(branch => branch.partner)));
  const names = [...partners(available)].sort((a, b) => a.localeCompare(b, 'ko'));
  const heading = page('역극', 'ROLEPLAY', '주제, 상대, 댓글 검색') + filterBar(names, formats);
  const selected = available.map(scene => ({
    ...scene,
    branches: scene.branches.filter(branch => !kind || branch.partner === kind)
  })).filter(scene => scene.branches.length);
  if (!selected.length) return heading + empty('아직 등록된 역극이 없습니다.');

  const total = selected.flatMap(scene => scene.branches).reduce((sum, branch) => sum + branch.comments.length, 0);
  const counts = formats.map(type => {
    const count = selected.filter(scene => sceneType(scene) === type).length;
    return count ? `${type} ${count}개` : '';
  });
  counts.push(`상대 ${partners(selected).size}명`, `댓글 ${total}개`);
  return heading + `<div class="count">${counts.filter(Boolean).join('　·　')}</div>
    <section class="topics">${selected.map(topic).join('')}</section>`;
}

function taskDetails(task) {
  const parts = [`<p>${esc(task.text)}</p>`];
  if (task.facts) parts.push(factsList(task.facts, 'facts'));
  if (task.rules) {
    parts.push(`<ul>${task.rules.map(rule => `<li>${esc(rule)}</li>`).join('')}</ul>`);
  }
  if (task.scores) {
    const rows = task.scores.map(([name, score, rank]) =>
      `<tr><th scope="row">${name}</th><td>${score}</td><td>${rank}</td></tr>`
    );
    parts.push(`<table class="scores" aria-label="체력단련 제로의 성적">
      <thead><tr><th>종목</th><th>기록</th><th>순위</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>`);
  }
  return `<div class="briefBody">${parts.join('')}</div>`;
}

function taskArt(task) {
  if (task.art) return task.art.map(id => artButton(asset(id), false)).join('');
  if (task.id === 'camp') return '<div><strong>2<b>박</b> 3<b>일</b></strong></div>';
  if (task.id === 'lever') {
    const entry = post(task.posts[0]);
    return `<a href="#read/${entry.id}/${task.id}"><img src="${listingPic(entry)}" alt="${esc(entry.title)}" loading="lazy"></a>`;
  }
  if (task.id === 'assessment') return '<div><strong>B</strong><span>CLASS</span></div>';
  if (task.id === 'intro') return `<div class="memo">${ico('paper')}<span>가정통신문</span></div>`;
  if (task.id === 'training') return '<div><strong>1<b>st</b> × 3</strong><span>체력단련</span></div>';
  return '<div><strong>30<b>:</b>00</strong><span>TIME LIMIT</span></div>';
}

function taskCard(task) {
  const related = task.posts.map(id =>
    `<a href="#read/${id}/${task.id}">${ico('paper')} #${id} ${esc(post(id).title)}</a>`
  );
  for (const id of task.scenes || []) {
    const scene = scenes.find(item => item.id === id);
    related.push(`<a href="#${sceneKey(scene, scene.branches[0])}">${ico('list')} 역극 · ${esc(scene.title)}</a>`);
  }
  const result = task.notes ? `<details${task.id === 'manito' ? ' open' : ''}>
    <summary>결과 보기</summary><p>${esc(task.notes)}</p>
  </details>` : '';
  return `<article class="task" id="${task.id}">
    <div class="taskPic ${task.id}">${taskArt(task)}</div>
    <div class="taskText">
      <div class="overline">${label(task)} · ${task.label}　/　${task.subtitle}</div>
      <h2>${task.title}</h2>
      ${task.heading === task.subtitle ? '' : `<h3>${esc(task.heading)}</h3>`}
      ${taskDetails(task)}
      ${result}
      <div class="related">${related.join('')}</div>
    </div>
    ${bookmark('task/' + task.id)}
  </article>`;
}

function taskPage() {
  const cards = tasks.filter(byEra).map(taskCard);
  return page('과제와 이벤트', 'ASSIGNMENTS') + filterBar() +
    (cards.length ? cards.join('') : empty('아직 등록된 과제가 없습니다.'));
}

function artCard(item) {
  return `<article class="tile">
    <button data-view="${item.id}">
      <div class="tileArt"><img loading="lazy" src="${item.src}" alt=""></div>
      <h3 class="tileCaption">${esc(item.name)}</h3>
    </button>
    ${bookmark('art/' + item.id)}
  </article>`;
}

function album() {
  gallery = albumArt.filter(byEra);
  return page('앨범', 'ALBUM') + filterBar() + `<div class="count">${gallery.length}개</div>
    <section class="album">${gallery.map(artCard).join('')}</section>`;
}

function block(content) {
  if (typeof content === 'string') {
    const heading = /^\d\. /.test(content) ? 'sheetT' : '';
    return `<p class="${heading}">${esc(content)}</p>`;
  }

  if (content.video) {
    return `<video controls playsinline preload="none" poster="${esc(content.poster)}"
      aria-label="${esc(content.alt)}" src="${esc(content.video)}"></video>`;
  }

  const item = art.find(image => image.src === content.img);
  const image = `<img alt="${esc(content.alt)}" src="${content.img}">`;
  return item ? `<button class="inArt" data-view="${item.id}">${image}</button>` : image;
}

function readerToolbar(path, back) {
  return `<div class="readBar">
    <div class="wrap">
      <a href="#${path}">${ico('list')}${back} 목록</a>
      <div class="tools">
        ${icBtn('minus', '글자 작게', 'data-size="-1"')}
        <span id="size">${fontSize}</span>
        ${icBtn('plus', '글자 크게', 'data-size="1"')}
        ${icBtn(light ? 'moon' : 'bright', light ? '어둡게' : '밝게', 'data-light')}
      </div>
    </div>
  </div>`;
}

function readerLayout(path, back, sidebar, content) {
  return `<section class="reading ${light ? 'light' : ''}" style="--size:${fontSize}px">
    ${readerToolbar(path, back)}
    <div class="wrap rGrid">
      ${sidebar}
      ${content}
    </div>
  </section>`;
}

function scenePage(scene, branch) {
  const { branches, era } = scene;
  const index = branches.indexOf(branch);
  const path = 'rp/' + era;
  const partners = peopleLinks(scene, branches, branch);
  const sidebar = `<aside class="sceneSide"><b>${scene.sender ? '지목 역극' : '상대별 댓글'}</b>${partners}</aside>`;
  const comments = branch.comments.map(([name, body]) => `
    <li class="${name === '제로' ? 'zeroTurn' : ''}">
      <b>${esc(name)}</b><p>${replyText(body)}</p>
    </li>`).join('');

  function step(next, direction) {
    if (!next) return `<a href="#${path}">역극 목록</a>`;
    return `<a href="#${sceneKey(scene, next)}"><small>${direction} 상대</small>${esc(next.partner)}</a>`;
  }

  const content = `<div class="pageText paper scene">
    <div class="meta">
      <b>${label(scene)} · ${sceneType(scene)}</b>
      <time datetime="${scene.date}">${date(scene)}</time>
    </div>
    <h1>${esc(scene.title)}</h1>
    ${opener(scene)}
    ${scene.sender ? '' : `<div class="mobilePartners">${partners}</div>`}
    <div class="conversationHead">
      <h2>${esc(participants(scene, branch))}</h2>
      <span>댓글 ${branch.comments.length}개</span>
      ${bookmark(sceneKey(scene, branch))}
    </div>
    <ol class="conversation">${comments}</ol>
    <div class="next">
      ${index ? step(branches[index - 1], '이전') : '<span></span>'}
      ${step(branches[index + 1], '다음')}
    </div>
  </div>`;
  return readerLayout(path, '역극', sidebar, content);
}

function inlineBrief(task) {
  const prefix = ['base', 'manito'].includes(task.id) ? task.title + ' · ' : '';
  return `<details class="brief ${task.id}" ${task.id === 'intro' ? 'open' : ''}>
    <summary><span>${esc(prefix + task.heading)}</span>${foldIcons()}</summary>
    ${taskDetails(task)}
  </details>`;
}

function readerSection(entry, index = 0) {
  const task = tasks.find(item => item.posts.includes(entry.id));
  const cover = art.find(item => item.kind === '로그 표지' && item.post === entry.id);
  const heading = entry.id === '06' ? entry.originalTitle : entry.title;
  const number = index ? `${index}편 · ${entry.number}` : entry.number;
  const image = cover ? `<button class="storyCover" data-view="${cover.id}">
    <img src="${cover.src}" alt="${entry.number} 표지" loading="lazy">
  </button>` : '';

  return `<article class="paper" id="post-${entry.id}">
    <div class="meta"><b>${number}</b> ${esc([...new Set([label(entry), entry.category, entry.place])].join(' · '))}</div>
    <h1>${esc(heading)}</h1>
    <div class="byline">
      ${esc(byline(entry))} <time>${date(entry)}　${entry.time}</time>
      ${bookmark('read/' + entry.id)}
    </div>
    ${task ? inlineBrief(task) : ''}
    ${image}
    <div class="prose">${entry.blocks.map(block).join('')}</div>
  </article>`;
}

function relatedLinks(series, assignments = []) {
  const links = [
    ...series.map(item => [`thread/${item.id}`, item.title]),
    ...assignments.map(item => [`task/${item.id}`, `${item.title} · ${item.subtitle}`])
  ];
  if (!links.length) return '';
  return `<div class="more">${links.map(([key, name]) =>
    `<a href="#${key}">${ico('book')} ${esc(name)}</a>`
  ).join('')}</div>`;
}

function threadContent(series, entries) {
  const steps = entries.map((entry, index) =>
    `<button data-jump="post-${entry.id}">${index + 1}편　${esc(entry.author)}</button>`
  ).join('');
  const parallel = logSeries.filter(item => item !== series && item.posts[0] === series.posts[0]);

  return `<div class="threadName">
    <h2>${esc(series.title)}</h2>
    ${bookmark('thread/' + series.id)}
  </div>
  <div class="seriesSteps">${steps}</div>
  ${entries.map((entry, index) => readerSection(entry, index + 1)).join('')}
  ${relatedLinks(parallel)}`;
}

function readPage() {
  const wholeSeries = route === 'thread';
  const entry = wholeSeries ? null : post(param);
  const seriesId = wholeSeries ? param : context || param;
  const series = logSeries.find(item =>
    item.id === seriesId && (wholeSeries || item.posts.includes(param))
  );
  const task = tasks.find(item => item.id === context && item.posts.includes(param));
  const group = series || task;
  const entries = group
    ? group.posts.map(post)
    : numberedPosts.filter(item => item.era === entry.era);
  const index = entries.indexOf(entry);
  const path = task ? 'task/' + task.id : 'log/' + (entry?.era ?? series.era);
  const back = task ? '과제' : '로그';
  const heading = series ? series.partner + ' 편' : task?.title ?? '제로의 로그';
  const href = item => group ? `#read/${item.id}/${group.id}` : '#' + storyKey(item);

  const links = entries.map((item, position) => {
    const current = item === entry ? 'aria-current="true"' : '';
    const line = series ? `${position + 1}편　${item.author}` : item.number;
    return `<a href="${href(item)}" ${current}><span>${esc(line)}</span>${esc(item.title)}</a>`;
  }).join('');
  const sidebar = `<aside><b>${esc(heading)}</b>${links}</aside>`;

  function step(position) {
    const item = entries[position];
    const direction = position > index ? '다음' : '이전';
    return `<a href="${href(item)}"><small>${direction} 로그</small>${esc(item.title)}</a>`;
  }

  const previous = index > 0 ? step(index - 1) : '<span></span>';
  const next = index >= 0 && index + 1 < entries.length
    ? step(index + 1)
    : `<a href="#${path}">${back} 목록</a>`;

  let body;
  if (wholeSeries) {
    body = threadContent(series, entries);
  } else {
    const related = logSeries.filter(item => item.posts.includes(entry.id));
    const assignments = task ? [] : tasks.filter(item => item.posts.includes(entry.id));
    body = readerSection(entry, series ? index + 1 : 0) + relatedLinks(related, assignments);
  }
  return readerLayout(path, back, sidebar, `<div class="pageText">
    ${body}
    <div class="next">${previous}${next}</div>
  </div>`);
}
