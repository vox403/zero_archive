const logSeries = [
  {
    "id": "amo",
    "era": 0,
    "title": "아모와의 로그 「종이비행기」",
    "partner": "아모",
    "posts": ["01", "amo", "02"],
    "thumb": "art/0_02.webp"
  },
  {
    "id": "sydney",
    "era": 0,
    "title": "시드니와의 로그 「종이비행기」",
    "partner": "시드니",
    "posts": ["01", "sydney", "03"],
    "thumb": "art/0_03.webp"
  }
];

const tasks = [
  {
    "id": "intro",
    "era": 0,
    "title": "자기소개",
    "label": "입학 과제",
    "subtitle": "가정통신문",
    "heading": "가정통신문",
    "text": "벨라토르 아카데미에 입학한 디스럽터와 커넥터 여러분을 환영합니다. 학생마다 어떤 성향과 희망을 가졌는지 파악해 앞으로의 지도에 반영하고자 합니다. 자신을 소개하는 글이나 자료를 준비해 발표하거나 제출해 주세요.",
    "facts": [
      ["대상", "벨라토르 아카데미 A클래스 · B클래스"],
      ["양식", "정확한 정보를 담은 자유 형식"],
      ["제출처", "교무실 또는 각 클래스 담당 교수"],
      ["목적", "학생별 지도 방향 확인"]
    ],
    "posts": ["00"]
  },
  {
    "id": "manito",
    "era": 0,
    "title": "마니또",
    "label": "친목 이벤트",
    "subtitle": "코코의 안내",
    "heading": "마니또는 누구일까?",
    "text": "코코가 몰래 짝을 정해 주면 마니또는 정체를 숨긴 채 편지나 선물을 보내거나 짝을 돕는다. 정체가 공개되기 전에 자신의 마니또가 누구인지 맞히면 아카데미에서 작은 상품을 준다.",
    "notes": "보석 모양 사탕과 쪽지를 받은 헥타는 명단을 만들고 한 명씩 지워 나갔다. 처음에는 더블유를 지목했다가 틀렸지만, 결국 자신의 마니또가 누구인지 맞혔다.",
    "posts": ["04", "06"],
    "art": ["candy", "note"]
  },
  {
    "id": "base",
    "era": 0,
    "title": "전술 일일과제",
    "label": "전술",
    "subtitle": "제한 시간 30분",
    "heading": "30분 뒤 기지가 폭발합니다",
    "text": "나이트이터의 습격으로 임시 기지가 무너지기 시작한다. 제한 시간 안에 핵심 자료, 부상자 역할을 맡은 인형, 보급품 중 무엇을 먼저 확보할지 결정해야 한다.",
    "rules": ["가장 유력한 통로 하나가 갑자기 폐쇄된다.", "옮길 수 있는 것은 하나뿐이다.", "구조 대상과 임무 목표는 서로 다른 방향에 있다.", "활동할 수 있는 인원은 본인 한 명이며 기회는 한 번뿐이다.", "이동과 회수에 걸리는 시간을 포함해 30분 안에 마쳐야 한다."],
    "notes": "헥타는 핵심 자료를 택했다. 예상 시간은 20분, 실제 기록은 19분 44초. 오차는 16초였다.",
    "posts": ["07"]
  },
  {
    "id": "training",
    "era": 0,
    "title": "체력단련",
    "label": "훈련",
    "subtitle": "종목별 순위",
    "heading": "제로의 체력단련 기록",
    "text": "제로는 신체 훈련과 사격 훈련에서 1등, 구조 시뮬레이션에서 공동 1등을 차지했다.",
    "scores": [
      ["신체 훈련", "200m", "1등"],
      ["사격 훈련", "34,760점", "1등"],
      ["구조 시뮬레이션", "340점", "공동 1등"]
    ],
    "posts": ["08"]
  },
  {
    "id": "assessment",
    "era": 1,
    "title": "B클래스 능력 재평가",
    "label": "능력 테스트",
    "subtitle": "가정통신문",
    "heading": "가정통신문",
    "text": "A클래스 테스트가 끝나고 클래스 재편을 앞두고 있습니다. B클래스 학생 여러분은 자신의 특기를 가장 잘 보여 줄 수 있는 방식으로 이번 평가를 준비해 주세요.",
    "facts": [
      ["대상", "벨라토르 아카데미 B클래스"],
      ["제출 양식", "정확한 정보를 담은 자유 형식"],
      ["제출처", "교무실 또는 각 클래스 담당 교수"],
      ["평가 목적", "학생 역량 확인"]
    ],
    "posts": ["10"],
    "scenes": ["20261103-training"]
  },
  {
    "id": "camp",
    "era": 1,
    "title": "수련회",
    "label": "교내 행사",
    "subtitle": "11.06 – 11.08",
    "heading": "벨라토르 청소년수련캠프장",
    "text": "학생과 교수진 전원이 2박 3일간 함께 생활하며 서로를 존중하고, 조별 활동을 통해 협동심과 책임감을 기르는 시간입니다.",
    "facts": [
      ["11.06 첫째 날", "환영식과 오리엔테이션, 방 배정, 구보, 쿠킹 서바이벌"],
      ["11.07 둘째 날", "오전·오후 행군, 레크리에이션과 장기자랑, 담력 훈련"],
      ["11.08 셋째 날", "특강 「벨라토르의 역사」, 난타 체험, 캠프파이어와 롤링페이퍼"]
    ],
    "notes": "지렁이 젤리가 들어간 파스타로 쿠킹 서바이벌에서 3등. 이튿날 장기자랑에서도 3등을 했다. 기대했던 의상 가산점은 없었다.",
    "posts": ["14", "16", "17"],
    "scenes": ["20261106-pasta", "20261107"]
  },
  {
    "id": "lever",
    "era": 1,
    "title": "트롤리 딜레마",
    "label": "수업 과제",
    "subtitle": "바이블",
    "heading": "레버를 당길 것인가?",
    "text": "그대로 두면 다섯 명이, 레버를 당겨 선로를 바꾸면 한 명이 죽는다. 직접 선로에 뛰어들 경우 성공할 확률은 10%다. 어떤 선택을 할지, 그 결과를 어떻게 감당할지 생각해 보자.",
    "posts": ["20"]
  }
];

const mentions = {
  "04": "오닉스 힐데가르트 프레이야 비틀 윙 맥퀸 플레어 스페이스 서프 시그마 프레이",
  "03": "네르바 밀러 시드니",
  "sydney": "종이비행기 네르바 밀러",
  "amo": "종이비행기",
  "15": "시드니 웨일 플레어 베스퍼 다이아 노스 나오 제스터 비틀 더블유 머핀 친구 그려보기",
  "16": "장기자랑 레크리에이션 차가운 제로 아가씨",
  "20": "트롤리 딜레마"
};

for (const entry of posts) {
  entry.era ??= 0;
  entry.number = /^\d+$/.test(entry.id) ? '#' + entry.id : '답로그';
  entry.description = entry.blocks.map(block => typeof block === 'string' ? block : block.alt).join(' ');
}

const numberedPosts = posts.filter(entry => /^\d+$/.test(entry.id));
const albumArt = profiles.map((_, era) => ({
  id: 'figure' + era,
  era,
  name: era + '차 프로필',
  kind: '프로필',
  src: `art/figure-${era}.webp`
}));

const art = [
  ...albumArt,
  ...albumArt.slice(1).map(({ era }) => ({
    id: 'zero' + era,
    era,
    name: era + '차 제로',
    kind: '두상',
    src: `art/zero-${era}.webp`
  })),
  ...numberedPosts.filter(entry => entry.cover).map(entry => ({
    id: entry.id === '00' ? 'zero0' : 'cover' + entry.id,
    era: entry.era,
    name: `${entry.number} ${entry.title}`,
    kind: '로그 표지',
    src: entry.cover,
    post: entry.id
  })),
  ...numberedPosts.filter(entry => entry.era === 1).flatMap(entry =>
    entry.blocks.filter(block => block.img).map((block, index) => ({
      id: 'log-' + entry.id + '-' + index,
      era: entry.era,
      name: entry.title,
      kind: '그림 로그',
      src: block.img,
      post: entry.id
    }))
  ),
  { id: 'chibi', era: 0, eras: [0, 1], name: '교복 차림의 제로', kind: 'SD', src: 'art/chibi.png' },
  { id: 'chibi-uniform', era: 2, eras: [2, 3], name: '군복 차림의 제로', kind: 'SD', src: 'art/chibi-uniform.png' },
  { id: 'cat1', era: 0, name: '고양이와 책 Ⅰ', kind: '그림 로그', src: 'art/cat-1.jpg', post: '05' },
  { id: 'cat2', era: 0, name: '고양이와 책 Ⅱ', kind: '그림 로그', src: 'art/cat-2.jpg', post: '05' },
  { id: 'cat3', era: 0, name: '고양이와 책 · 옆모습', kind: '그림 로그', src: 'art/cat-detail.jpg', post: '05' },
  { id: 'sydney', era: 0, name: '종이비행기 · 시드니의 답로그', kind: '그림 로그', src: 'art/sydney.jpg', post: 'sydney', by: '시드니' },
  { id: 'sydney2', era: 0, name: '시드니와 제로', kind: '그림 로그', src: 'art/sydney-detail.jpg', post: 'sydney', by: '시드니' },
  { id: 'candy', era: 0, name: '마니또의 선물 · 사탕', kind: '소품', src: 'art/candy.png', post: '04' },
  { id: 'note', era: 0, name: '마니또의 선물 · 인형', kind: '소품', src: 'art/gift.png', post: '06' }
];

const postsById = new Map(posts.map(entry => [entry.id, entry]));
const artById = new Map(art.map(item => [item.id, item]));
const post = id => postsById.get(id);
const asset = id => artById.get(id);
const date = entry => entry.date.replaceAll('-', '.');
const label = item => (item.eras?.join('·') ?? item.era) + '차';
const sceneKey = (scene, branch) => `scene/${scene.id}/${branch.id}`;

const sceneType = scene => scene.sender ? '지목 역극' : '주제극';
const participants = (scene, branch) => scene.sender
  ? scene.sender + ' → ' + (scene.sender === '제로' ? branch.partner : '제로')
  : branch.partner;

function storyGroup(entry) {
  return logSeries.find(series => series.posts.at(-1) === entry.id);
}

function storyKey(entry) {
  const series = storyGroup(entry);
  return series ? 'thread/' + series.id : 'read/' + entry.id;
}

const logThumbs = {
  '04': asset('candy').src,
  '05': asset('cat3').src,
  '06': asset('note').src,
  '07': 'timer.svg',
  amo: post('02').cover,
  sydney: asset('sydney2').src
};

function listingPic(entry) {
  const first = entry.blocks[0];
  return entry.thumb || logThumbs[entry.id] || entry.cover || first.img || first.poster;
}
