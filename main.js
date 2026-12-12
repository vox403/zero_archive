'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const main = $('#main');
const finder = $('#finder');
const viewer = $('#viewer');

const navs = [
  ['profile', '프로필'],
  ['rp', '역극'],
  ['log', '로그'],
  ['task', '과제'],
  ['album', '앨범']
];

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('HG/' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem('HG/' + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function loadBookmarks() {
  const keys = read('saved', []);
  if (!Array.isArray(keys)) return [];
  const savedKeys = keys.filter(key => typeof key === 'string');
  const hasOldPortrait = savedKeys.some(key => /^art\/portrait[0-3]$/.test(key));
  const migrated = read('archive2', false);
  if (migrated && !hasOldPortrait) return savedKeys;

  const renumbered = new Map([
    ['read/08', 'read/07'], ['read/09', 'read/08'],
    ['art/cover08', 'art/cover07'], ['art/cover09', 'art/cover08']
  ]);
  const updated = [...new Set(savedKeys.map(key => {
    if (!migrated && renumbered.has(key)) return renumbered.get(key);
    return key.replace(/^art\/portrait([0-3])$/, 'art/figure$1');
  }))];
  if (save('saved', updated)) save('archive2', true);
  return updated;
}

let fav = loadBookmarks();
let fontSize = read('font', 18);
let light = read('light', false);
let viewList = read('list', false);
let route = '', param = '', context = '';
let active = 3;
let era = 'all', kind = '', format = '', order = 'asc';
let gallery = [], showing, zoomed = false;
let toastTimeout;

function toast(message) {
  const box = $('#toast');
  box.textContent = message;
  box.classList.add('on');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => box.classList.remove('on'), 1850);
}

const catalog = [
  ...profiles.map((profile, index) => ({
    key: `profile/${index}/bio`,
    type: '프로필',
    name: `${index}차 헥타 가우스 · ${profile.age}세`,
    img: asset('zero' + index).src,
    body: [
      '제로', profile.rank, profile.group, profile.line, profile.height + 'cm',
      profile.weight, profile.role, profile.classification, profile.ability, profile.music?.title,
      ...profile.sections.flatMap(section => [
        section.heading,
        ...section.parts.flatMap(part => [part.name, ...part.paragraphs])
      ])
    ].join(' ')
  })),
  ...scenes.flatMap(scene => scene.branches.map(branch => ({
    key: sceneKey(scene, branch),
    type: `${label(scene)} · ${sceneType(scene)} · ${date(scene)}`,
    name: `${scene.title} · ${participants(scene, branch)}`,
    body: ['역극', scene.opening, ...branch.comments.flat()].join(' '),
    img: asset('zero' + scene.era).src
  }))),
  ...logSeries.map(series => ({
    key: 'thread/' + series.id,
    type: `${label(series)} 로그 · 이어 읽기`,
    name: series.title,
    body: series.partner,
    img: series.thumb
  })),
  ...tasks.map(task => ({
    key: 'task/' + task.id,
    type: task.label,
    name: task.title,
    body: [
      task.heading, task.subtitle, task.text, task.notes,
      task.facts, task.scores, task.rules
    ].flat(2).join(' '),
    img: task.art ? asset(task.art[0]).src : listingPic(post(task.posts[0]))
  })),
  ...posts.map(entry => ({
    key: 'read/' + entry.id,
    type: `${label(entry)} 로그 · ${entry.category}`,
    name: entry.number !== '답로그' ? `${entry.number} ${entry.title}` : entry.title,
    img: listingPic(entry),
    body: [
      entry.author, entry.partner, entry.place, entry.originalTitle, date(entry),
      mentions[entry.id], entry.description
    ].join(' ')
  })),
  ...albumArt.map(artEntry)
];

function artEntry(item) {
  return {
    key: 'art/' + item.id,
    type: albumArt.includes(item) ? '앨범' : item.kind,
    name: item.name,
    img: item.src,
    body: [item.by, label(item)].join(' ')
  };
}

const entriesByKey = new Map(catalog.map(entry => [entry.key, entry]));

function savedEntry(key) {
  const entry = entriesByKey.get(key);
  if (entry || !key.startsWith('art/')) return entry;
  const item = asset(key.slice(4));
  return item && artEntry(item);
}

function result(entry) {
  const { key, name, type, img } = entry;
  const isArt = key.startsWith('art/');
  const tag = isArt ? 'button' : 'a';
  const target = isArt ? `data-view="${key.slice(4)}"` : `href="#${key}"`;
  const thumb = `<img src="${img}" alt="" loading="lazy">`;

  return `<div class="result">
    <${tag} ${target}>${thumb}<div><small>${esc(type)}</small><strong>${esc(name)}</strong></div></${tag}>
    ${bookmark(key)}
  </div>`;
}

function saved() {
  const entries = fav.map(savedEntry).filter(Boolean);
  const content = entries.length
    ? entries.map(result).join('')
    : '<div class="empty">다시 읽고 싶은 기록에서 책갈피를 누르면 이곳에 저장됩니다.</div>';
  return page('북마크', 'BOOKMARKS') + `<section class="results">${content}</section>`;
}

function searchText(text) {
  return text.normalize('NFC').toLowerCase().replace(/\s+/g, '');
}

const searchIndex = catalog.map(entry => ({
  entry,
  name: searchText(entry.name),
  text: searchText([entry.type, entry.name, entry.body].join(' '))
}));

function find() {
  finder.innerHTML = `<div class="searchBar">
    ${ico('search')}
    <input type="search" id="q" autocomplete="off" aria-label="통합 검색" placeholder="제목, 인물, 본문 검색">
    ${icBtn('close', '닫기', 'data-close')}
  </div>
  <div id="hits" class="results"></div>`;
  finder.showModal();
  finder.scrollTop = 0;
  $('#q').focus();
}

function search() {
  const term = searchText($('#q').value);
  const hits = $('#hits');
  if (!term) {
    hits.innerHTML = '';
    return;
  }

  const matches = searchIndex
    .filter(item => item.text.includes(term))
    .sort((a, b) => Number(b.name.includes(term)) - Number(a.name.includes(term)));
  const content = matches.length
    ? matches.map(item => result(item.entry)).join('')
    : '<p>일치하는 기록이 없습니다.</p>';
  hits.innerHTML = `<div class="count" role="status">검색 결과 ${matches.length}건</div>${content}`;
}

function artGroup(item) {
  if (albumArt.includes(item)) {
    return route === 'album' && gallery.includes(item) ? gallery : albumArt;
  }
  return art.filter(other => other.kind === item.kind && other.post === item.post);
}

function view(id, group) {
  const item = asset(id);
  if (!item) return;

  const set = group || artGroup(item);
  const idx = set.indexOf(item);
  showing = { set, idx };
  zoomed = false;
  if (finder.open) finder.close();

  const info = albumArt.includes(item) ? '' : [label(item), item.kind, item.by].filter(Boolean).join(' · ');
  const related = item.post
    ? `<a href="#read/${item.post}">관련 로그</a>`
    : `<a href="#profile/${item.era}/bio">프로필 보기</a>`;
  const multiple = set.length > 1;

  viewer.innerHTML = `<header>
    <div>${info ? `<small>${esc(info)}</small>` : ''}<strong>${esc(item.name)}</strong></div>
    <div class="tools">
      ${icBtn('zoom', '원본 크기로 보기', 'data-zoom')}
      ${bookmark('art/' + id)}
      ${icBtn('close', '닫기', 'data-close')}
    </div>
  </header>
  <div class="showcase"><div class="lens">
    <img src="${item.src}" alt="${esc(item.name)}" data-zoom>
  </div></div>
  <div class="viewFoot">
    <div>${related}</div>
    <div class="tools">
      ${multiple ? icBtn('back', '이전 작품', 'data-dir="-1"') : ''}
      <span aria-live="polite">${idx + 1} / ${set.length}</span>
      ${multiple ? icBtn('forward', '다음 작품', 'data-dir="1"') : ''}
    </div>
  </div>`;

  if (!viewer.open) viewer.showModal();
}

function move(dir) {
  const { set, idx } = showing;
  if (set.length < 2) return;
  view(set[(idx + dir + set.length) % set.length].id, set);
}

function setButtonLabel(button, text) {
  button.title = text;
  button.setAttribute('aria-label', text);
}

function toggleZoom() {
  zoomed = !zoomed;
  $('.lens').classList.toggle('zoomed', zoomed);
  const button = viewer.querySelector('button[data-zoom]');
  button.innerHTML = ico(zoomed ? 'small' : 'zoom');
  setButtonLabel(button, zoomed ? '화면에 맞추기' : '원본 크기로 보기');
}

const collections = { album, log: logs, rp, task: taskPage, saved };

function listContent() {
  return collections[route]();
}

function refresh() {
  const collection = $('#collection');
  if (collection) collection.innerHTML = listContent();
}

function setEra(value) {
  era = value;
  kind = format = '';
  const hash = era === 'all' ? '#' + route : `#${route}/${era}`;
  if (location.hash !== hash) history.replaceState(null, '', hash);
  refresh();
}

function resolvePage() {
  const current = navs.find(([key]) => key === route);
  if (Object.hasOwn(collections, route)) {
    return {
      section: route,
      heading: current?.[1] || '북마크',
      content: () => `<div class="wrap collection" id="collection">${listContent()}</div>`
    };
  }

  if (route === 'scene') {
    const scene = scenes.find(item => item.id === param);
    const branch = scene?.branches.find(item => item.id === context) || scene?.branches[0];
    if (branch) {
      return {
        section: 'rp',
        heading: `${scene.title} · ${participants(scene, branch)}`,
        content: () => scenePage(scene, branch)
      };
    }
  }

  if (route === 'thread') {
    const series = logSeries.find(item => item.id === param);
    if (series) return { section: 'log', heading: series.title, content: readPage };
  }

  if (route === 'read') {
    if (param === '08' && context === 'base') {
      param = '07';
      history.replaceState(null, '', '#read/' + param + (context ? '/' + context : ''));
    }
    const entry = post(param);
    if (entry) {
      const inTask = tasks.some(task => task.id === context && task.posts.includes(param));
      return { section: inTask ? 'task' : 'log', heading: entry.title, content: readPage };
    }
  }

  route = 'profile';
  return { section: route, heading: '프로필' };
}

function closeDialogs() {
  if (finder.open) finder.close();
  if (viewer.open) viewer.close();
}

function render() {
  const last = route;
  [route, param = '', context = ''] = location.hash.slice(1).split('/');
  const { section, heading, content } = resolvePage();
  const phase = /^[0-3]$/.test(param);

  if (last !== route || !param || (phase && era !== param)) kind = format = '';
  era = phase && Object.hasOwn(collections, route) ? param : 'all';

  closeDialogs();
  document.title = `${heading} · 헥타 가우스 | ZERO ARCHIVE`;
  header(section);
  if (route === 'profile') profile(phase ? Number(param) : active);
  else main.innerHTML = content();

  let target;
  if (route === 'profile' && context === 'bio') target = $('#bio');
  if (route === 'task' && tasks.some(task => task.id === param)) {
    target = document.getElementById(param);
  }
  if (target) target.scrollIntoView({ block: 'start' });
  else scrollTo(0, 0);
}

function toggleBookmark(key) {
  const added = !fav.includes(key);
  fav = added ? [key, ...fav] : fav.filter(id => id !== key);
  const stored = save('saved', fav);
  for (const button of $$('[data-fav]')) {
    if (button.dataset.fav !== key) continue;
    button.setAttribute('aria-pressed', added);
    setButtonLabel(button, added ? '북마크 해제' : '북마크 추가');
  }
  if (route === 'saved') refresh();
  if (viewer.open || finder.open) return;
  const message = added ? '북마크에 저장했습니다.' : '북마크에서 삭제했습니다.';
  toast(stored ? message : '이 창에서만 저장할 수 있습니다.');
}

function changeFontSize(delta) {
  fontSize = Math.min(26, Math.max(16, fontSize + delta));
  $('.reading').style.setProperty('--size', fontSize + 'px');
  $('#size').textContent = fontSize;
  save('font', fontSize);
}

function toggleLight(button) {
  light = !light;
  $('.reading').classList.toggle('light', light);
  button.innerHTML = ico(light ? 'moon' : 'bright');
  setButtonLabel(button, light ? '어둡게' : '밝게');
  save('light', light);
}

function handleClick(event) {
  const button = event.target.closest('button,a,[data-zoom]');
  if (!button) {
    if (event.target === finder) finder.close();
    return;
  }
  if (button.tagName === 'A') {
    closeDialogs();
    if (button.hash === '#main') {
      event.preventDefault();
      main.focus();
    } else if (button.hash && button.hash === location.hash) {
      event.preventDefault();
      render();
    }
    return;
  }

  const data = button.dataset;
  if ('fav' in data) toggleBookmark(data.fav);
  else if ('jump' in data) document.getElementById(data.jump)?.scrollIntoView({ block: 'start' });
  else if ('top' in data) scrollTo(0, 0);
  else if ('era' in data) setEra(data.era);
  else if ('reset' in data) setEra('all');
  else if ('switch' in data) {
    viewList = !viewList;
    save('list', viewList);
    refresh();
  } else if ('view' in data) view(data.view);
  else if ('zoom' in data) toggleZoom();
  else if ('dir' in data) move(Number(data.dir));
  else if ('close' in data) button.closest('dialog').close();
  else if ('find' in data) find();
  else if ('size' in data) changeFontSize(Number(data.size));
  else if ('light' in data) toggleLight(button);
}

function handleKey(event) {
  if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
  if (viewer.open) {
    if (zoomed) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  } else if (event.key === '/' && !finder.open && event.target.tagName !== 'INPUT') {
    event.preventDefault();
    find();
  }
}

let swipeStart;
viewer.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

viewer.addEventListener('touchend', event => {
  if (!swipeStart || zoomed) return;
  const { clientX, clientY } = event.changedTouches[0];
  const dx = clientX - swipeStart.clientX;
  const dy = clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) > 65 && Math.abs(dy) < 45) move(dx > 0 ? -1 : 1);
}, { passive: true });

viewer.addEventListener('close', () => {
  if (!viewer.open) viewer.innerHTML = '';
});

document.addEventListener('change', ({ target }) => {
  if (target.id === 'type') kind = target.value;
  else if (target.id === 'format') {
    format = target.value;
    kind = '';
  } else if (target.id === 'order') order = target.value;
  else return;
  refresh();
});
document.addEventListener('input', ({ target }) => {
  if (target.id === 'q') search();
});
document.addEventListener('keydown', handleKey);
document.addEventListener('click', handleClick);
window.addEventListener('hashchange', render);
render();
