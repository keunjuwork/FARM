/* =========================================================
   느린 책장 — 독서모임 기록장 (1단계 인터랙티브 시안)
   · 샘플 데이터 + 내가 올린 기록(localStorage)
   · 화면: 메인 / 사람별 / 책별
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- 기본 정보 ---------------- */
  const CLUB = {
    name: '느린 책장',
    subtitle: '한 달에 한 권, 마음에 남은 문장'
  };

  const BOOKS = {
    seneca: {
      id: 'seneca',
      title: '인생은 짧지 않다',
      author: '루키우스 안나이우스 세네카',
      latin: 'DE BREVITATE VITAE',
      band: '#4f6b52',
      ink: '#2f3a2e',
      paper: '#f4ead6',
      accent: '#a8563e',
      quote: '우리에게 주어진 시간은 짧지 않다. 다만 우리가 그 시간을 짧게 쓰고 있을 뿐이다.',
      desc: '시간은 모자라지 않는다. 모자란 쪽은 늘 우리 쪽이다. 세네카가 오래전에 던진 이 문장은, 오늘도 책장을 넘기는 손을 잠깐 멈추게 합니다.',
      meeting: '2026-11-28'
    },
    prince: { id: 'prince', title: '어린 왕자', author: '앙투안 드 생텍쥐페리', latin: 'LE PETIT PRINCE', band: '#c79a4b', ink: '#4a3a1f', paper: '#fbf1d9', accent: '#a8563e', quote: '가장 중요한 것은 눈에 보이지 않아.', desc: '다음 달 후보로 올라온 책.', meeting: null },
    walden: { id: 'walden', title: '월든', author: '헨리 데이비드 소로', latin: 'WALDEN', band: '#5d7a63', ink: '#2c3a2f', paper: '#eef0e2', accent: '#4f6b52', quote: '나는 숲 속으로 들어갔다. 온전히 살아 보려고.', desc: '다음 달 후보로 올라온 책.', meeting: null },
    demian: { id: 'demian', title: '데미안', author: '헤르만 헤세', latin: 'DEMIAN', band: '#6c6a92', ink: '#2f2d45', paper: '#eee9f4', accent: '#6c6a92', quote: '새는 알에서 나오려고 투쟁한다.', desc: '다음 달 후보로 올라온 책.', meeting: null }
  };

  const CANDIDATES = ['prince', 'walden', 'demian'];

  const MEMBERS = [
    { id: 'keunju', name: '근주', role: '모임지기', tagline: '먼저 읽고, 먼저 밑줄 긋는 사람', shirt: '#a8563e', hair: '#4a3730', skin: '#f4d3ba', back: '#f0dfcb', read: [{ book: 'seneca', finished: '2026-12-02' }] },
    { id: 'seonhwa', name: '선화', role: '문장 수집가', tagline: '좋은 구절은 꼭 적어 두는 사람', shirt: '#4f6b52', hair: '#6b4a3a', skin: '#f7dac4', back: '#e9e5d4', read: [{ book: 'seneca', finished: '2026-12-01' }] },
    { id: 'jaein', name: '재인', role: '질문하는 독자', tagline: '답보다 질문이 많은 사람', shirt: '#5c6b86', hair: '#2f2a28', skin: '#f2cfb4', back: '#e3e4ea', read: [{ book: 'seneca', finished: '2026-11-30' }] }
  ];

  const SAMPLE_MOMENTS = [
    { id: 'm1', member: 'keunju', book: 'seneca', scene: 'cafe', note: '짧은 건 시간이 아니라, 미루는 내 쪽이었다.', date: '2026-12-02', likes: 4, keywords: ['시간', '미루는 습관', '문장'], place: '동네 카페 창가' },
    { id: 'm2', member: 'seonhwa', book: 'seneca', scene: 'desk', note: '오늘 오후 세 시, 창가에서 읽은 한 문장이 오래 남았다.', date: '2026-12-01', likes: 3, keywords: ['문장', '오후', '창가'] },
    { id: 'm3', member: 'jaein', book: 'seneca', scene: 'park', note: '“삶은 짧은 게 아니라, 우리가 짧게 쓰고 있다.” 밑줄을 세 번 그었다.', date: '2026-11-30', likes: 5, keywords: ['밑줄', '삶'] },
    { id: 'm4', member: 'keunju', book: 'seneca', scene: 'night', note: '잠들기 전 두 쪽. 그걸로 오늘은 충분했다.', date: '2026-11-29', likes: 2, keywords: ['밤', '두 쪽'] },
    { id: 'm5', member: 'seonhwa', book: 'seneca', scene: 'rain', note: '비 오는 날엔 문장이 더 천천히 지나간다.', date: '2026-11-28', likes: 3, keywords: ['비', '천천히'] },
    { id: 'm6', member: 'jaein', book: 'seneca', scene: 'train', note: '출근길 지하철에서 읽었는데, 갑자기 창밖을 봤다.', date: '2026-11-27', likes: 1, keywords: ['출근길', '창밖'] },
    { id: 'm7', member: 'keunju', book: 'seneca', scene: 'sun', note: '오늘은 책을 덮고, 남은 햇빛을 조금 읽었다.', date: '2026-11-26', likes: 2, keywords: ['햇빛', '쉼'] },
    { id: 'm8', member: 'seonhwa', book: 'seneca', scene: 'sea', note: '바다 끝까지 읽고 나서야, 첫 장이 이해됐다.', date: '2026-11-25', likes: 4, keywords: ['바다', '첫 장'] }
  ];

  const GROUP_SHOTS = [
    { id: 'g1', book: 'seneca', scene: 'group', date: '2026-11-28', title: '첫 모임, 작은 서점 카페', cap: '11월 28일 · 천안의 작은 서점 카페', text: '세 사람이 처음 마주 앉은 날. 각자 책을 펼쳐 놓고, 가장 먼저 밑줄 그은 문장부터 천천히 읽어 주었습니다. 한 시간 반이 금방 지나갔어요.' },
    { id: 'g2', book: 'seneca', scene: 'cups', date: '2026-12-02', title: '두 번째 모임, 늦은 오후', cap: '12월 2일 · 창가 자리', text: '한 사람은 벌써 다 읽었고, 한 사람은 절반. 읽는 속도는 달라도 괜찮다고, 그렇게 정했어요.' }
  ];

  const FALLBACK_SCENES = ['cafe', 'desk', 'park', 'night', 'rain', 'sun'];

  /* ---------------- 작은 도구들 ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => (n < 10 ? '0' + n : '' + n);
  const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  const fmtDate = (iso) => { if (!iso) return ''; const p = iso.split('-'); return (+p[1]) + '월 ' + (+p[2]) + '일'; };
  const fmtFull = (iso) => { if (!iso) return ''; const p = iso.split('-'); return p[0] + '.' + p[1] + '.' + p[2]; };
  const memberOf = (id) => MEMBERS.filter((m) => m.id === id)[0] || MEMBERS[0];
  const bookOf = (id) => BOOKS[id] || BOOKS.seneca;
  let uidc = 0;
  const uid = () => 'g' + (++uidc);

  /* ---------------- 저장 ---------------- */
  const KEY = 'slow-bookshelf-v1';
  function loadSaved() {
    try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  const saved = loadSaved() || {};
  const state = {
    added: Array.isArray(saved.added) ? saved.added : [],
    likes: (saved.likes && typeof saved.likes === 'object') ? saved.likes : {},
    me: typeof saved.me === 'string' ? saved.me : 'keunju'
  };
  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ added: state.added, likes: state.likes, me: state.me }));
      return true;
    } catch (e) {
      toast('저장 공간이 가득 찼어요. 사진을 줄이거나 ‘샘플 상태로 되돌리기’를 눌러 주세요.');
      return false;
    }
  }

  const allMoments = () => state.added.concat(SAMPLE_MOMENTS).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const likeCount = (m) => (m.likes || 0) + (state.likes[m.id] ? 1 : 0);

  /* =========================================================
     일러스트 (모두 인라인 SVG — 외부 이미지 없음)
     ========================================================= */
  function avatar(id) {
    const m = memberOf(id);
    const u = uid();
    let back = '';
    let hairBack = '';
    let hair = '';
    let extra = '';

    if (id === 'seonhwa') {
      hairBack = '<path d="M25 44c0-16 11-26 25-26s25 10 25 26c0 14 3 30-4 42-4 7-9 5-10-2l-2-16H41l-2 16c-1 7-6 9-10 2-7-12-4-28-4-42z" fill="' + m.hair + '"/>';
      hair = '<path d="M27 47c0-14 10-24 23-24s23 10 23 24c0-3-2-5.4-4.8-6.6-5.4 3.4-11 4.6-18.2 4.6-6.6 0-12-1.4-16.6-4.2-3.6 1.4-6.4 3.4-6.4 6.2z" fill="' + m.hair + '"/>';
      extra = '<circle cx="74" cy="55" r="2.2" fill="#d9a76a"/>';
    } else if (id === 'jaein') {
      hair = '<path d="M28 46c0-14 10-23 22-23s22 9 22 23c0-2.6-1.6-4.8-4-6-4.8 3-10.4 4.2-18 4.2-6.8 0-12.2-1.4-16.4-4-3.2 1.2-5.6 3.4-5.6 5.8z" fill="' + m.hair + '"/>';
      extra = '<g fill="none" stroke="#4a4038" stroke-width="1.7"><circle cx="42" cy="47" r="7.4"/><circle cx="58" cy="47" r="7.4"/><path d="M49.4 47h1.2M34.6 47h-3M65.4 47h3"/></g>';
    } else {
      hairBack = '<path d="M26 46c0-15 10.5-25 24-25s24 10 24 25c0 8 1.5 14 1 19-4 3-8-1-8-7l-1-11H34l-1 11c0 6-4 10-8 7-.5-5 1-11 1-19z" fill="' + m.hair + '"/>';
      hair = '<path d="M27 47c0-14 10-24 23-24s23 10 23 24c0-3-1.4-5-4-6.2-5.6 3.4-11.4 4.8-19.4 4.8-6.4 0-11.8-1.6-16-4.4C30 42.4 27 44.4 27 47z" fill="' + m.hair + '"/>';
      extra = '<path d="M66 66l3 5-3 5-3-5z" fill="#e0b573" opacity=".9"/>';
    }

    return '<svg viewBox="0 0 100 100" role="img" aria-label="' + esc(m.name) + ' 캐릭터">' +
      '<rect width="100" height="100" fill="' + m.back + '"/>' +
      '<circle cx="50" cy="96" r="46" fill="#ffffff" opacity=".35"/>' +
      hairBack +
      '<path d="M15 100c0-13.5 15.6-21.5 35-21.5S85 86.5 85 100z" fill="' + m.shirt + '"/>' +
      '<path d="M43 61h14v10.5c0 3.4-14 3.4-14 0z" fill="' + m.skin + '"/>' +
      '<path d="M43 64c3 2.4 11 2.4 14 0v3.5c-3 2.8-11 2.8-14 0z" fill="#000" opacity=".07"/>' +
      '<ellipse cx="50" cy="45" rx="19.5" ry="20.5" fill="' + m.skin + '"/>' +
      '<circle cx="30" cy="47.5" r="3.2" fill="' + m.skin + '"/>' +
      '<circle cx="70" cy="47.5" r="3.2" fill="' + m.skin + '"/>' +
      hair +
      '<g stroke="#4a3a32" stroke-width="1.9" stroke-linecap="round" fill="none"><path d="M39.5 46.5c1.8 2 4.4 2 6.2 0"/><path d="M54.3 46.5c1.8 2 4.4 2 6.2 0"/></g>' +
      '<ellipse cx="37.5" cy="53" rx="4.2" ry="2.6" fill="#eda794" opacity=".5"/>' +
      '<ellipse cx="62.5" cy="53" rx="4.2" ry="2.6" fill="#eda794" opacity=".5"/>' +
      '<path d="M47.4 54.6c1.6 1.7 3.6 1.7 5.2 0" stroke="#b9705c" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
      extra +
      '</svg>';
  }

  /* --- 풍경/사물 일러스트 --- */
  const SCENES = {
    cafe: function () {
      const u = uid();
      return '<defs>' +
        '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf3dc"/><stop offset="1" stop-color="#f4d7ab"/></linearGradient>' +
        '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe4d0"/><stop offset="1" stop-color="#e4d3b8"/></linearGradient>' +
        '</defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'b)"/>' +
        '<rect x="16" y="18" width="228" height="200" rx="7" fill="#c9ab86"/>' +
        '<rect x="23" y="25" width="214" height="186" rx="3" fill="url(#' + u + 'a)"/>' +
        '<circle cx="176" cy="74" r="25" fill="#fff8e6" opacity=".85"/>' +
        '<path d="M23 146h214v65H23z" fill="#ded0ae" opacity=".45"/>' +
        '<path d="M23 146c34-16 62-10 92 0s64 12 122-6v-6H23z" fill="#cbd2b0" opacity=".55"/>' +
        '<path d="M52 146V98h40v48zM120 146v-30h34v30zM176 146v-44h30v44z" fill="#c6ab8b" opacity=".45"/>' +
        '<g stroke="#b48e67" stroke-width="7"><path d="M130 25v186M23 112h214"/></g>' +
        '<path d="M23 180l207 60v40H23z" fill="#fff6e2" opacity=".18"/>' +
        '<rect x="8" y="212" width="244" height="10" rx="4" fill="#d6b78f"/>' +
        '<rect x="0" y="248" width="400" height="52" fill="#c59b6e"/>' +
        '<rect x="0" y="248" width="400" height="7" fill="#d9b185"/>' +
        '<ellipse cx="268" cy="252" rx="36" ry="7" fill="#a8774f" opacity=".35"/>' +
        '<path d="M250 214h36v20c0 8.6-8 13.5-18 13.5s-18-4.9-18-13.5z" fill="#fdf8ee"/>' +
        '<path d="M286 219c10-1 12.5 11 3.6 13.4" fill="none" stroke="#fdf8ee" stroke-width="5"/>' +
        '<ellipse cx="268" cy="214" rx="18" ry="4.6" fill="#8a5a3d"/>' +
        '<g stroke="#ffffff" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"><path d="M260 201c4-6-2-10 2-16"/><path d="M274 199c4-6-2-10 2-16"/></g>' +
        '<g transform="translate(74 226)"><path d="M0 8c16-9 30-9 44-2 14-7 28-7 44 2-16 7-30 7-44 0-14 7-28 7-44 0z" fill="#fbf3e4"/><path d="M0 8c16-9 30-9 44-2v6c-14-7-28-7-44 2z" fill="#f2e7d2"/><path d="M44 6v6" stroke="#ddd0b8" stroke-width="1.4"/></g>' +
        '<rect x="334" y="192" width="46" height="46" rx="7" fill="#bd795a"/>' +
        '<path d="M357 194c-17-8-25-27-18-42 15 2 23 19 21 36z" fill="#7d9a6d"/>' +
        '<path d="M358 194c15-6 23-25 18-40-14 3-21 18-20 34z" fill="#92b07f"/>' +
        '<path d="M356 196c-4-19 1-36 5-46 8 11 8 30 1 46z" fill="#6f8a62"/>';
    },
    desk: function () {
      const u = uid();
      return '<defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcbd93"/><stop offset="1" stop-color="#c9a374"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<g stroke="#a9835a" stroke-width="1" opacity=".35"><path d="M0 52h400M0 128h400M0 208h400M0 276h400M70 0v300M240 0v300M330 0v300"/></g>' +
        '<g transform="rotate(-5 150 176)">' +
        '<rect x="70" y="66" width="170" height="208" rx="7" fill="#fdf8ee" stroke="#eee0ca"/>' +
        '<path d="M98 66v208" stroke="#f2e4cd" stroke-width="2"/>' +
        '<g stroke="#e6d8c1" stroke-width="1.6" stroke-linecap="round"><path d="M112 104h108M112 126h108M112 148h108M112 170h108M112 192h92M112 214h100"/></g>' +
        '<path d="M240 66v208" stroke="#c05f47" stroke-width="7" opacity=".8"/>' +
        '</g>' +
        '<circle cx="310" cy="106" r="40" fill="#fbf5e9" stroke="#eddfc8"/>' +
        '<circle cx="310" cy="106" r="31" fill="#8b5638"/>' +
        '<ellipse cx="304" cy="99" rx="13" ry="9" fill="#a26c49" opacity=".7"/>' +
        '<path d="M346 100c12-2 14 14 3 17" fill="none" stroke="#fbf5e9" stroke-width="7"/>' +
        '<g transform="rotate(24 300 214)"><rect x="292" y="164" width="11" height="96" rx="2.5" fill="#c8875c"/><path d="M292 260h11l-5.5 14z" fill="#e3c9a5"/><path d="M292 260h11l-5.5 6z" fill="#4a4038"/></g>' +
        '<g stroke="#7d9a6d" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M62 262c-6-18 2-38 16-48"/><path d="M62 262c2-20 14-34 30-38"/><path d="M62 262c-2-14-10-24-20-28"/></g>' +
        '<circle cx="78" cy="214" r="3.4" fill="#c79a4b"/><circle cx="92" cy="224" r="2.8" fill="#a8563e"/>';
    },
    park: function () {
      const u = uid();
      return '<defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8ecd8"/><stop offset="1" stop-color="#f0ddbd"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<circle cx="300" cy="70" r="30" fill="#fff5dd" opacity=".9"/>' +
        '<path d="M0 168c40-14 78-8 112 4s70 12 108-2 88-10 180 6v124H0z" fill="#cdd6b4"/>' +
        '<path d="M0 200c50-10 96-2 140 8s90 8 130-4 74-8 130 4v92H0z" fill="#bccaa4"/>' +
        '<path d="M0 246c60-8 120-4 190 6s150 6 210-6v54H0z" fill="#d9d3ba"/>' +
        '<path d="M148 300c-18-40-14-70 2-96 10-16 26-16 36 0 16 26 20 56 2 96z" fill="#d8cdb2" opacity=".75"/>' +
        '<path d="M62 96c-8 30-6 62-2 92h22c-2-34 0-64 6-92z" fill="#8a6a4e"/>' +
        '<path d="M70 120c-14-26-10-46 2-58M74 132c16-22 30-30 40-28" stroke="#7a5b42" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<circle cx="58" cy="62" r="34" fill="#9fb389"/><circle cx="94" cy="48" r="30" fill="#b1c09a"/><circle cx="118" cy="78" r="26" fill="#8fa87c"/><circle cx="74" cy="92" r="26" fill="#a9bb92"/>' +
        '<g fill="#b98a5f"><rect x="256" y="196" width="120" height="12" rx="4"/><rect x="262" y="178" width="108" height="11" rx="4"/><rect x="268" y="214" width="96" height="10" rx="4"/><rect x="264" y="196" width="9" height="42" rx="3"/><rect x="360" y="196" width="9" height="42" rx="3"/></g>' +
        '<g fill="#c98a5e"><ellipse cx="196" cy="122" rx="7" ry="4" transform="rotate(-24 196 122)"/><ellipse cx="238" cy="152" rx="6" ry="3.5" transform="rotate(18 238 152)"/><ellipse cx="176" cy="176" rx="6" ry="3.5" transform="rotate(30 176 176)"/><ellipse cx="222" cy="206" rx="7" ry="4" transform="rotate(-14 222 206)"/></g>' +
        '<g fill="#d4a05f"><ellipse cx="152" cy="140" rx="6" ry="3.5" transform="rotate(40 152 140)"/><ellipse cx="206" cy="86" rx="6" ry="3.5" transform="rotate(-40 206 86)"/><ellipse cx="134" cy="212" rx="6" ry="3.5" transform="rotate(10 134 212)"/></g>';
    },
    rain: function () {
      const u = uid();
      let drops = '';
      for (let i = 0; i < 26; i++) {
        const x = 20 + (i * 37) % 360;
        const y = (i * 53) % 240;
        drops += '<path d="M' + x + ' ' + y + 'l-7 26" stroke="#ffffff" stroke-width="1.3" opacity="' + (0.12 + (i % 4) * 0.05).toFixed(2) + '"/>';
      }
      return '<defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa1a6"/><stop offset="1" stop-color="#b7c2c0"/></linearGradient>' +
        '<radialGradient id="' + u + 'b"><stop offset="0" stop-color="#ffd79a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd79a" stop-opacity="0"/></radialGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<g fill="#7d8f95" opacity=".55"><rect x="30" y="120" width="54" height="120"/><rect x="96" y="86" width="42" height="154"/><rect x="150" y="134" width="66" height="106"/><rect x="228" y="98" width="48" height="142"/><rect x="290" y="126" width="80" height="114"/></g>' +
        '<g fill="#fff2c9" opacity=".55"><circle cx="70" cy="106" r="4"/><circle cx="112" cy="76" r="3"/><circle cx="168" cy="122" r="4.5"/><circle cx="246" cy="88" r="3.5"/><circle cx="318" cy="116" r="4"/></g>' +
        drops +
        '<g stroke="#4c4a45" stroke-width="12" fill="none"><rect x="10" y="24" width="380" height="212" rx="4" fill="none"/><path d="M200 24v212M10 130h380"/></g>' +
        '<rect x="0" y="236" width="400" height="64" fill="#5c5952"/>' +
        '<rect x="0" y="236" width="400" height="6" fill="#767068"/>' +
        '<circle cx="60" cy="290" r="46" fill="url(#' + u + 'b)"/>' +
        '<path d="M40 292h34v-6c0-4-4-6-9-6h-16c-5 0-9 2-9 6z" fill="#f2d9ac" opacity=".9"/>' +
        '<rect x="46" y="272" width="22" height="14" rx="3" fill="#e8c895"/>' +
        '<path d="M320 292c-8-14-6-26 2-34 8 8 10 20 2 34z" fill="#6f8a62" opacity=".9"/>' +
        '<rect x="306" y="286" width="34" height="14" rx="4" fill="#a9705a"/>';
    },
    night: function () {
      const u = uid();
      return '<defs>' +
        '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3452"/><stop offset="1" stop-color="#4b5274"/></linearGradient>' +
        '<radialGradient id="' + u + 'b"><stop offset="0" stop-color="#ffcf8f" stop-opacity=".75"/><stop offset=".55" stop-color="#ffc983" stop-opacity=".22"/><stop offset="1" stop-color="#ffc983" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<rect x="236" y="24" width="138" height="152" rx="6" fill="#1c2740"/>' +
        '<rect x="236" y="24" width="138" height="152" rx="6" fill="none" stroke="#6d7796" stroke-width="4"/>' +
        '<circle cx="316" cy="74" r="22" fill="#f8ecc4"/>' +
        '<circle cx="308" cy="68" r="20" fill="#1c2740"/>' +
        '<g fill="#f6eccb"><circle cx="266" cy="56" r="1.8"/><circle cx="288" cy="44" r="1.2"/><circle cx="342" cy="52" r="1.6"/><circle cx="352" cy="112" r="1.3"/><circle cx="262" cy="118" r="1.4"/><circle cx="300" cy="140" r="1.1"/></g>' +
        '<path d="M236 152c34-8 70-10 138 4v20H236z" fill="#221d33" opacity=".55"/>' +
        '<circle cx="94" cy="150" r="92" fill="url(#' + u + 'b)"/>' +
        '<path d="M62 176h64l-10 34H72z" fill="#e6b273"/>' +
        '<rect x="90" y="208" width="8" height="46" fill="#b98a5f"/>' +
        '<ellipse cx="94" cy="256" rx="26" ry="6" fill="#b98a5f"/>' +
        '<path d="M0 244c40-12 84-6 120 8s96 16 140 2 96-8 140 4v42H0z" fill="#3c3f60"/>' +
        '<path d="M0 268c48-8 90 0 132 12s110 10 148-2 82-8 120 2v20H0z" fill="#33365a"/>' +
        '<g transform="translate(196 244) rotate(-4)"><path d="M0 10c22-12 42-12 60-2 18-10 38-10 60 2-22 10-42 10-60 0-18 10-38 10-60 0z" fill="#f6efdf"/><path d="M0 10c22-12 42-12 60-2v8c-18-10-38-10-60 2z" fill="#e9dfca"/><path d="M60 8v10" stroke="#d7c9ad" stroke-width="1.5"/></g>';
    },
    sun: function () {
      const u = uid();
      return '<defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2e6d2"/><stop offset="1" stop-color="#e9dcc4"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<g opacity=".85"><path d="M40 0h58l-46 300H0z" fill="#fdf6e4"/><path d="M150 0h30l-60 300H96z" fill="#fdf6e4"/><path d="M232 0h18l-52 300h-22z" fill="#fdf6e4"/></g>' +
        '<rect x="0" y="238" width="400" height="62" fill="#d9c3a2"/>' +
        '<path d="M0 238h400v6H0z" fill="#c8ae8b"/>' +
        '<g><rect x="286" y="188" width="66" height="52" rx="6" fill="#c17c5c"/><path d="M318 190c-20-10-28-34-20-52 18 3 26 24 24 44z" fill="#7d9a6d"/><path d="M320 190c18-8 26-32 20-50-16 4-24 22-23 42z" fill="#93b07f"/><path d="M318 192c-4-22 2-42 8-54 10 13 8 36 0 54z" fill="#6f8a62"/></g>' +
        '<path d="M276 240l40-6 6 8-40 6z" fill="#cdb493" opacity=".55"/>' +
        '<ellipse cx="112" cy="252" rx="58" ry="10" fill="#cbb08c" opacity=".45"/>' +
        '<g transform="translate(58 206)">' +
        '<rect x="0" y="28" width="108" height="16" rx="3" fill="#b98a5f"/>' +
        '<rect x="9" y="14" width="90" height="14" rx="3" fill="#8fae7c"/>' +
        '<rect x="18" y="1" width="78" height="13" rx="3" fill="#d9b48a"/>' +
        '<path d="M28 8h42M28 21h50M28 35h64" stroke="#c9a97e" stroke-width="1.4" opacity=".75"/>' +
        '</g>' +
        '<circle cx="150" cy="120" r="4" fill="#e8c793" opacity=".8"/>';
    },
    sea: function () {
      const u = uid();
      return '<defs>' +
        '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd9b3"/><stop offset="1" stop-color="#f6c193"/></linearGradient>' +
        '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3bab4"/><stop offset="1" stop-color="#7e9691"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<circle cx="286" cy="150" r="42" fill="#fff0cd" opacity=".95"/>' +
        '<path d="M0 150h400v92H0z" fill="url(#' + u + 'b)"/>' +
        '<g stroke="#fff3d8" stroke-width="1.6" opacity=".45"><path d="M0 168h400M0 186h400M0 204h400M0 222h400"/></g>' +
        '<path d="M264 152h46l-10 88h-26z" fill="#ffeccb" opacity=".3"/>' +
        '<path d="M0 150c48 6 92 2 120-8 22-8 34-2 30 8H0z" fill="#8fa39c" opacity=".6"/>' +
        '<path d="M0 244h400v56H0z" fill="#e3c9a2"/>' +
        '<path d="M0 244c60-8 120-4 190 2s140 4 210-6v12c-70 10-140 12-210 6S60 254 0 256z" fill="#f0dcbb"/>' +
        '<g fill="#5d4a44"><ellipse cx="120" cy="236" rx="9" ry="4"/><path d="M114 236h13l4 22h-5l-4-16-4 16h-5z"/><circle cx="122" cy="222" r="6"/></g>' +
        '<g fill="#5d4a44"><ellipse cx="152" cy="240" rx="8" ry="3.6"/><path d="M147 240h11l3 19h-4.5l-3.5-14-3.5 14H146z"/><circle cx="153" cy="228" r="5.2"/></g>' +
        '<path d="M124 262h44l-6 6h-34z" fill="#c9ab84" opacity=".5"/>' +
        '<g stroke="#7d6a5f" stroke-width="1.4" fill="none" opacity=".6"><path d="M300 66c4-4 8 0 12-4M318 78c4-4 8 0 12-4"/></g>';
    },
    train: function () {
      const u = uid();
      return '<defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e3d6"/><stop offset="1" stop-color="#ded6c6"/></linearGradient>' +
        '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0dd"/><stop offset="1" stop-color="#e8eccd"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<rect x="34" y="40" width="244" height="156" rx="10" fill="#a9b8b6"/>' +
        '<rect x="40" y="46" width="232" height="144" rx="6" fill="url(#' + u + 'b)"/>' +
        '<path d="M40 150c40-26 78-20 116-6s86 10 116-14v60H40z" fill="#b9c795" opacity=".9"/>' +
        '<path d="M40 176c46-14 90-10 128 0s82 4 104-6v20H40z" fill="#a3b881"/>' +
        '<g fill="#8fa87c" opacity=".8"><circle cx="96" cy="160" r="12"/><circle cx="112" cy="152" r="9"/><circle cx="292" cy="166" r="10"/></g>' +
        '<g fill="#ffffff" opacity=".7"><ellipse cx="120" cy="90" rx="26" ry="10"/><ellipse cx="150" cy="84" rx="18" ry="8"/><ellipse cx="276" cy="76" rx="22" ry="8"/></g>' +
        '<rect x="34" y="40" width="244" height="156" rx="10" fill="none" stroke="#8d8a80" stroke-width="7"/>' +
        '<path d="M156 40v156" stroke="#8d8a80" stroke-width="6"/>' +
        '<rect x="0" y="188" width="400" height="112" fill="#cdbfae"/>' +
        '<path d="M0 188h400v8H0z" fill="#b9a894"/>' +
        '<path d="M286 300V196c0-14 10-24 24-24h66v128z" fill="#b07f76"/>' +
        '<path d="M300 300v-92c0-8 6-14 14-14h50v106z" fill="#c08b81"/>' +
        '<g transform="translate(58 210) rotate(-3)"><path d="M0 12c26-14 50-14 72-2 22-12 46-12 72 2-26 12-50 12-72 0-22 12-46 12-72 0z" fill="#f8f1e1"/><path d="M0 12c26-14 50-14 72-2v10c-22-12-46-12-72 2z" fill="#ebe1cc"/><path d="M72 8v12" stroke="#d9cbaf" stroke-width="1.6"/></g>' +
        '<path d="M0 300v-34h400v34z" fill="#bfae98"/>';
    },
    group: function () {
      const u = uid();
      return '<defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e7d6"/><stop offset="1" stop-color="#e8d8c1"/></linearGradient>' +
        '<radialGradient id="' + u + 'b"><stop offset="0" stop-color="#fff6e2"/><stop offset="1" stop-color="#e9d9c1"/></radialGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<ellipse cx="200" cy="196" rx="176" ry="112" fill="#cfa87d"/>' +
        '<ellipse cx="200" cy="192" rx="160" ry="98" fill="url(#' + u + 'b)"/>' +
        '<g fill="#fdf8ee" stroke="#e6d9c3"><rect x="176" y="128" width="48" height="30" rx="3" transform="rotate(-8 200 143)"/><rect x="150" y="196" width="52" height="32" rx="3" transform="rotate(6 176 212)"/><rect x="228" y="200" width="52" height="32" rx="3" transform="rotate(-5 254 216)"/></g>' +
        '<g fill="#c3ac8c"><rect x="182" y="136" width="36" height="3" rx="1.5" transform="rotate(-8 200 138)"/><rect x="182" y="143" width="26" height="3" rx="1.5" transform="rotate(-8 196 145)"/></g>' +
        '<g><ellipse cx="116" cy="212" rx="26" ry="9" fill="#b98f66"/><ellipse cx="116" cy="208" rx="24" ry="7.5" fill="#fbf5e9"/><ellipse cx="116" cy="207" rx="18" ry="5" fill="#8a5a3d"/><path d="M140 204c9-1 11 10 2 12" fill="none" stroke="#fbf5e9" stroke-width="4"/></g>' +
        '<g><ellipse cx="286" cy="146" rx="24" ry="8" fill="#b98f66"/><ellipse cx="286" cy="142" rx="22" ry="7" fill="#fbf5e9"/><ellipse cx="286" cy="141" rx="16" ry="4.6" fill="#8a5a3d"/></g>' +
        '<g><ellipse cx="300" cy="234" rx="24" ry="8" fill="#b98f66"/><ellipse cx="300" cy="230" rx="22" ry="7" fill="#fbf5e9"/><ellipse cx="300" cy="229" rx="16" ry="4.6" fill="#a06a45"/></g>' +
        '<g><rect x="206" y="88" width="30" height="40" rx="3" fill="#fdf8ee" transform="rotate(9 221 108)"/><circle cx="221" cy="160" r="7" fill="#f4d9b4"/><path d="M221 152c-1-8 4-14 10-17-1 8-4 14-10 17z" fill="#7d9a6d"/><path d="M221 152c-4-7-10-10-16-10 3 7 8 11 16 10z" fill="#93b07f"/><path d="M221 152v22" stroke="#7d9a6d" stroke-width="2"/></g>' +
        '<g opacity=".8"><rect x="72" y="112" width="40" height="26" rx="3" fill="#fbf3e3" transform="rotate(-12 92 125)"/><path d="M80 122h24M80 128h16" stroke="#d8c7ab" stroke-width="2" transform="rotate(-12 92 125)"/></g>' +
        '<path d="M0 268c50-14 100-10 150 0s110 8 160-4 90-4 90-4v40H0z" fill="#dccdb6" opacity=".5"/>';
    },
    cups: function () {
      const u = uid();
      function cup(x, y, s, tone) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
          '<ellipse cx="0" cy="30" rx="34" ry="9" fill="#9c6f48" opacity=".22"/>' +
          '<ellipse cx="0" cy="21" rx="31" ry="9" fill="#f8f0e0"/>' +
          '<path d="M-18 -2h36l-4.4 21c-1.2 6-26 6-27.2 0z" fill="' + tone + '"/>' +
          '<path d="M18 4c9-1 11 11 2 14" fill="none" stroke="' + tone + '" stroke-width="5" stroke-linecap="round"/>' +
          '<ellipse cx="0" cy="-2" rx="18" ry="5.6" fill="#fdf9ef"/>' +
          '<ellipse cx="0" cy="-2" rx="13.4" ry="3.9" fill="#7d5136"/>' +
          '<ellipse cx="-4" cy="-3" rx="6" ry="1.8" fill="#a5714b" opacity=".85"/>' +
          '</g>';
      }
      return '<defs><radialGradient id="' + u + 'a" cx=".28" cy=".2" r=".95"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#efe0c8"/></radialGradient></defs>' +
        '<rect width="400" height="300" fill="url(#' + u + 'a)"/>' +
        '<path d="M0 0h112l56 300H0z" fill="#fff8ea" opacity=".42"/>' +
        '<path d="M0 134h400v166H0z" fill="#c9a172"/>' +
        '<path d="M0 134h400v7H0z" fill="#deba8e"/>' +
        '<g stroke="#b78e61" stroke-width="1" opacity=".3"><path d="M0 180h400M0 232h400M0 274h400"/></g>' +
        '<g transform="rotate(-4 150 190)">' +
        '<path d="M90 180c24-13 46-13 68-2 22-11 44-11 68 2-24 11-46 11-68 0-22 11-44 11-68 0z" fill="#fdf7e8"/>' +
        '<path d="M90 180c24-13 46-13 68-2v9c-22-11-44-11-68 2z" fill="#f0e4cd"/>' +
        '<path d="M158 178v9" stroke="#dccfb5" stroke-width="1.4"/>' +
        '<path d="M104 186h34M112 192h28M180 186h30M186 192h24" stroke="#e2d3b6" stroke-width="1.2"/>' +
        '</g>' +
        cup(272, 146, 1, '#fdf8ee') + cup(322, 196, .86, '#f8f1e2') + cup(214, 214, .8, '#fcf6ea') +
        '<g transform="translate(352 178)"><rect x="-14" y="0" width="28" height="24" rx="5" fill="#c58a68"/><path d="M0 2c-8-7-6-20 2-22" stroke="#7d9a6d" stroke-width="2.4" fill="none"/><circle cx="5" cy="-20" r="3.4" fill="#93b07f"/></g>' +
        '<g fill="#d3ae83" opacity=".7"><circle cx="180" cy="152" r="2"/><circle cx="196" cy="242" r="2.4"/><circle cx="356" cy="252" r="2"/></g>';
    }
  };
  const sceneSVG = (key, label) => '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(label || '기록 사진') + '">' + (SCENES[key] || SCENES.cafe)() + '</svg>';

  /* --- 책 표지 --- */
  function cover(b) {
    if (b.id === 'seneca') {
      return '<svg viewBox="0 0 200 282" role="img" aria-label="' + esc(b.title) + ' 표지">' +
        '<rect width="200" height="282" rx="3" fill="' + b.paper + '"/>' +
        '<rect x="0" y="0" width="13" height="282" fill="' + b.band + '"/>' +
        '<circle cx="134" cy="76" r="34" fill="#e8c793" opacity=".9"/>' +
        '<path d="M0 160c42-16 74-8 102 4s64 16 98 2v116H0z" fill="#e3dcc1" opacity=".65"/>' +
        '<text x="34" y="120" font-family="\'Gowun Batang\',serif" font-size="27" fill="' + b.ink + '">인생은</text>' +
        '<text x="34" y="154" font-family="\'Gowun Batang\',serif" font-size="27" fill="' + b.ink + '">짧지 않다</text>' +
        '<line x1="34" y1="174" x2="88" y2="174" stroke="' + b.accent + '" stroke-width="1.8"/>' +
        '<text x="34" y="202" font-family="\'Gowun Batang\',serif" font-size="14" fill="#6d7d64">세네카</text>' +
        '<text x="34" y="256" font-family="Helvetica,Arial,sans-serif" font-size="7" letter-spacing="2.2" fill="#a3937c">' + esc(b.latin) + '</text>' +
        '</svg>';
    }
    const words = b.title.split(' ');
    let lines = '';
    let line = '';
    const out = [];
    words.forEach(function (w) {
      if ((line + ' ' + w).trim().length > 4) { if (line) out.push(line); line = w; } else { line = (line + ' ' + w).trim(); }
    });
    if (line) out.push(line);
    out.slice(0, 3).forEach(function (t, i) { lines += '<text x="32" y="' + (116 + i * 30) + '" font-family="\'Gowun Batang\',serif" font-size="24" fill="' + b.ink + '">' + esc(t) + '</text>'; });
    const ruleY = 116 + (Math.min(out.length, 3) - 1) * 30 + 26;
    return '<svg viewBox="0 0 200 282" role="img" aria-label="' + esc(b.title) + ' 표지">' +
      '<rect width="200" height="282" rx="3" fill="' + b.paper + '"/>' +
      '<rect x="0" y="0" width="13" height="282" fill="' + b.band + '"/>' +
      '<circle cx="140" cy="66" r="28" fill="#ffffff" opacity=".45"/>' +
      lines +
      '<line x1="32" y1="' + ruleY + '" x2="76" y2="' + ruleY + '" stroke="' + b.accent + '" stroke-width="1.5" opacity=".8"/>' +
      '<text x="32" y="238" font-family="\'Gowun Batang\',serif" font-size="12" fill="' + b.band + '">' + esc(b.author) + '</text>' +
      '</svg>';
  }

  /* =========================================================
     화면 조각
     ========================================================= */
  function photoOf(m) {
    if (m.img) return '<img src="' + m.img + '" alt="' + esc(m.note).slice(0, 50) + '" loading="lazy">';
    return sceneSVG(m.scene, m.note);
  }

  function likeBtn(m, extraClass) {
    const on = !!state.likes[m.id];
    return '<button class="like-btn' + (on ? ' on' : '') + (extraClass ? ' ' + extraClass : '') + '" type="button" data-like="' + esc(m.id) + '" aria-pressed="' + on + '" aria-label="좋아요">' +
      '<svg viewBox="0 0 24 24" fill="' + (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 20s-7.2-4.6-8.8-9.1C1.9 7.4 3.9 4.5 7 4.5c2 0 3.6 1.3 5 3 1.4-1.7 3-3 5-3 3.1 0 5.1 2.9 3.8 6.4C19.2 15.4 12 20 12 20z"/></svg>' +
      '<span>' + likeCount(m) + '</span></button>';
  }

  function momentCard(m, opts) {
    opts = opts || {};
    const mem = memberOf(m.member);
    const b = bookOf(m.book);
    return '<article class="card moment" data-mid="' + esc(m.id) + '">' +
      '<div class="moment-photo">' + photoOf(m) + '<span class="book-tag">' + esc(b.title) + '</span></div>' +
      '<div class="moment-body">' +
      '<p class="moment-note">' + esc(m.note) + '</p>' +
      '<div class="moment-meta">' +
      '<span class="avatar">' + avatar(mem.id) + '</span>' +
      '<span class="who">' + esc(mem.name) + '</span><span class="dot-sep"></span><span>' + fmtDate(m.date) + '</span>' +
      likeBtn(m) +
      '</div></div></article>';
  }

  function memberCard(mem) {
    const latest = allMoments().filter((m) => m.member === mem.id)[0];
    const done = mem.read.length;
    const dots = Array.apply(null, Array(10)).map(function (_, i) { return '<span class="dot' + (i < done ? ' on' : '') + '"></span>'; }).join('');
    return '<article class="card member-card" data-person="' + mem.id + '" tabindex="0" role="link" aria-label="' + esc(mem.name) + '님의 기록 보기">' +
      '<div class="member-top">' +
      '<span class="avatar">' + avatar(mem.id) + '</span>' +
      '<span class="member-name"><strong>' + esc(mem.name) + '</strong><small>' + esc(mem.role) + '</small></span>' +
      '</div>' +
      '<div class="member-moment">' + (latest ? photoOf(latest) : '') + '<span class="cap">' + (latest ? esc(latest.note) : '아직 기록이 없어요') + '</span></div>' +
      '<div class="member-foot">' +
      '<span class="stamp-mini"><span class="dots">' + dots + '</span>' + done + '/10</span>' +
      '<span class="go">기록 보기 →</span>' +
      '</div></article>';
  }

  function notFound() {
    return '<div class="view"><div class="empty"><strong>찾을 수 없는 페이지예요</strong>처음 화면으로 돌아가 다시 골라 주세요.</div>' +
      '<p style="text-align:center;margin-top:18px"><a class="btn btn-ghost" href="#/">처음으로</a></p></div>';
  }

  /* ---------------- 메인 ---------------- */
  function homeView() {
    const book = BOOKS.seneca;
    const ms = allMoments();
    const g = GROUP_SHOTS[0];

    const hero = '<section class="sec"><div class="hero-grid">' +
      '<article class="card book-feature" data-book="seneca" tabindex="0" role="link" aria-label="이달의 책 ' + esc(book.title) + ' 상세 보기">' +
      '<div class="cover-wrap">' + cover(book) + '</div>' +
      '<div class="book-feature-body">' +
      '<div class="badge-row"><span class="badge">12월의 책</span><span class="badge green">함께 읽는 중</span></div>' +
      '<h1>' + esc(book.title) + '</h1>' +
      '<div class="author">' + esc(book.author) + '</div>' +
      '<blockquote>' + esc(book.quote) + '</blockquote>' +
      '<div class="feature-foot">' +
      '<span class="avatars-mini">' + MEMBERS.map(function (m) { return '<span class="mini">' + avatar(m.id) + '</span>'; }).join('') + '</span>' +
      '<span>' + MEMBERS.length + '명이 함께 읽고 있어요</span>' +
      '<span class="go-book">후기 모아보기 →</span>' +
      '</div></div></article>' +
      '<aside class="card next-card">' +
      '<h3>다음 달, 어떤 책을 읽을까요?</h3>' +
      '<p class="hint">1월 선정 후보 · 부담 없이 골라 주세요</p>' +
      CANDIDATES.map(function (id, i) {
        const c = BOOKS[id];
        return '<div class="cand"><span class="cand-spine" style="background:' + c.band + '"></span>' +
          '<span class="cand-body"><strong>' + esc(c.title) + '</strong><span>' + esc(c.author) + '</span></span>' +
          '<span class="cand-votes">후보 ' + (i + 1) + '</span></div>';
      }).join('') +
      '<div class="next-foot">🌿 아직 정해지지 않았어요 · 모임에서 이야기해요</div>' +
      '</aside></div></section>';

    const members = '<section class="sec"><div class="sec-head"><div><span class="eyebrow">people</span><h2>함께 읽는 사람들</h2><p>이름을 누르면 그 사람의 책장으로 들어가요.</p></div>' +
      '<span class="sec-note">1년에 10권 · 천천히</span></div>' +
      '<div class="members">' + MEMBERS.map(memberCard).join('') + '</div></section>';

    const feed = '<section class="sec"><div class="sec-head"><div><span class="eyebrow">moments</span><h2>요즘 남긴 문장들</h2><p>사진 한 장, 한 줄 감상. 그게 이 모임의 기록이에요.</p></div>' +
      '<button class="btn btn-ghost" type="button" data-open-upload>+ 나도 남기기</button></div>' +
      '<div class="feed">' + ms.map(function (m) { return momentCard(m); }).join('') + '</div></section>';

    const group = '<section class="sec"><div class="sec-head"><div><span class="eyebrow">together</span><h2>모임 인증샷</h2></div></div>' +
      '<article class="card group-card">' +
      '<div class="group-photo">' + sceneSVG(g.scene, g.title) + '</div>' +
      '<div class="group-body"><span class="when">' + esc(g.cap) + '</span><h3>' + esc(g.title) + '</h3>' +
      '<p>' + esc(g.text) + '</p>' +
      '<p class="quote">“읽는 속도는 달라도 괜찮아요.”</p></div></article></section>';

    const nextStep = '<section class="sec"><div class="card" style="padding:22px 24px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;background:linear-gradient(180deg,#fffdf8,#fbf5e9)">' +
      '<div style="flex:1;min-width:220px"><div class="eyebrow" style="font-size:11px;letter-spacing:.2em;color:#a8563e;font-weight:700;margin-bottom:5px">NEXT</div>' +
      '<div style="font-family:var(--serif);font-size:17px;letter-spacing:-.01em">이 화면이 마음에 드시면, 다음 단계에서 세 분이 함께 쓰는 진짜 기록장이 됩니다.</div>' +
      '<div style="font-size:12.5px;color:var(--ink-3);margin-top:6px">지금은 이 브라우저에만 저장돼요. 무료 서버(Supabase)를 붙이면 사진·후기·하트가 함께 쌓여요.</div></div>' +
      '</div></section>';

    return '<div class="view">' + hero + members + feed + group + nextStep + '</div>';
  }

  /* ---------------- 사람별 ---------------- */
  function personView(id) {
    const mem = MEMBERS.filter((m) => m.id === id)[0];
    if (!mem) return notFound();
    const mine = allMoments().filter((m) => m.member === mem.id);
    const hearts = mine.reduce(function (s, m) { return s + likeCount(m); }, 0);
    const done = mem.read.length;
    const keywords = [];
    mine.forEach(function (m) { (m.keywords || []).forEach(function (k) { if (keywords.indexOf(k) < 0) keywords.push(k); }); });

    let stamps = '';
    for (let i = 0; i < 10; i++) {
      const r = mem.read[i];
      if (r) {
        stamps += '<div class="stamp on" title="' + esc(bookOf(r.book).title) + ' · ' + fmtFull(r.finished) + '">' +
          '<svg class="stamp-book" viewBox="0 0 24 24" fill="none" stroke="#b8765c" stroke-width="1.5" stroke-linejoin="round"><path d="M4 5.5h6.5A2.5 2.5 0 0 1 13 8v11a2.5 2.5 0 0 0-2.5-2.5H4z"/><path d="M20 5.5h-4.5A2.5 2.5 0 0 0 13 8v11a2.5 2.5 0 0 1 2.5-2.5H20z"/></svg>' +
          '<span class="stamp-title">' + esc(bookOf(r.book).title) + '</span></div>';
      } else {
        stamps += '<div class="stamp"><span class="num">' + (i + 1) + '권</span></div>';
      }
    }

    const readRows = mem.read.map(function (r) {
      const b = bookOf(r.book);
      return '<a class="readrow" href="#/book/' + b.id + '">' +
        '<span class="readcover">' + cover(b) + '</span>' +
        '<span><span class="readtitle">' + esc(b.title) + '</span><span class="readmeta" style="display:block">' + esc(b.author) + ' · ' + fmtFull(r.finished) + ' 완독</span></span>' +
        '<span class="arrow">→</span></a>';
    }).join('');

    return '<div class="view">' +
      '<a class="backlink" href="#/">← 처음으로</a>' +
      '<header class="person-head">' +
      '<span class="avatar">' + avatar(mem.id) + '</span>' +
      '<div><div class="role">' + esc(mem.role) + '</div><h1>' + esc(mem.name) + '의 책장</h1>' +
      '<div class="tagline">' + esc(mem.tagline) + '</div></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + done + '</b><span>읽은 책</span></div>' +
      '<div class="stat"><b>' + mine.length + '</b><span>남긴 기록</span></div>' +
      '<div class="stat"><b>' + hearts + '</b><span>받은 하트</span></div>' +
      '</div></header>' +

      '<section class="card panel" style="margin-bottom:18px">' +
      '<div class="panel-head"><h2>1년 10권, 나의 스탬프</h2><span class="sub">' + done + ' / 10</span></div>' +
      '<div class="stamps">' + stamps + '</div>' +
      '<p class="stamp-empty-note">한 권을 마칠 때마다 한 칸씩. 연말에 모아서 작은 보상으로 바꿔요.</p>' +
      '</section>' +

      '<section class="card panel" style="margin-bottom:18px">' +
      '<div class="panel-head"><h2>읽은 책</h2><span class="sub">' + done + '권</span></div>' +
      '<div class="readlist">' + readRows + '</div>' +
      '</section>' +

      '<section class="card panel">' +
      '<div class="panel-head"><h2>남긴 순간들</h2><span class="sub" id="galleryCount">' + mine.length + '개의 기록</span></div>' +
      '<div class="search-row">' +
      '<div class="searchbar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
      '<input id="searchInput" type="text" placeholder="그때 그 구절 뭐였더라 — 키워드로 찾아보기" autocomplete="off"></div>' +
      '</div>' +
      '<div class="chatline" id="kwLine">' + keywords.slice(0, 6).map(function (k) { return '<button class="kw" type="button" data-kw="' + esc(k) + '">#' + esc(k) + '</button>'; }).join('') + '</div>' +
      '<div class="feed" id="galleryGrid">' + mine.map(function (m) { return momentCard(m); }).join('') + '</div>' +
      '<div class="empty" id="galleryEmpty" style="display:none"><strong>그 문장은 아직 못 찾았어요</strong>다른 키워드로 한 번 더 찾아볼까요?</div>' +
      '</section>' +
      '</div>';
  }

  /* ---------------- 책별 ---------------- */
  function bookView(id) {
    const b = BOOKS[id];
    if (!b) return notFound();
    const reviews = allMoments().filter((m) => m.book === b.id);
    const readers = [];
    reviews.forEach(function (m) { if (readers.indexOf(m.member) < 0) readers.push(m.member); });
    const shots = GROUP_SHOTS.filter((g) => g.book === b.id);
    const isCurrent = b.id === 'seneca';

    const reviewList = reviews.length ? reviews.map(function (m) {
      const mem = memberOf(m.member);
      return '<article class="review">' +
        '<span class="avatar">' + avatar(mem.id) + '</span>' +
        '<div><div class="review-head"><strong>' + esc(mem.name) + '</strong><time>' + fmtFull(m.date) + '</time>' +
        (m.place ? '<span class="badge" style="font-size:10.5px;padding:2px 9px">' + esc(m.place) + '</span>' : '') +
        '</div>' +
        '<p class="review-note">' + esc(m.note) + '</p>' +
        (m.img ? '<div class="review-photo"><img src="' + m.img + '" alt="' + esc(m.note).slice(0, 40) + '" loading="lazy"></div>' : '') +
        likeBtn(m) + '</div></article>';
    }).join('') : '<div class="empty"><strong>아직 후기가 없어요</strong>이 책을 읽고 첫 문장을 남겨 주세요.</div>';

    const shotHTML = shots.length ? shots.map(function (g) {
      return '<figure class="shot">' + sceneSVG(g.scene, g.title) + '<figcaption>' + esc(g.cap) + ' · ' + esc(g.title) + '</figcaption></figure>';
    }).join('') : '<div class="empty" style="grid-column:1/-1"><strong>아직 모임 사진이 없어요</strong>함께 읽는 날, 한 장 남겨 보세요.</div>';

    return '<div class="view">' +
      '<a class="backlink" href="#/">← 처음으로</a>' +
      '<section class="card book-hero" style="margin-bottom:18px">' +
      '<div class="cover-wrap">' + cover(b) + '</div>' +
      '<div>' +
      '<div class="badge-row">' + (isCurrent ? '<span class="badge">12월의 책</span><span class="badge green">함께 읽는 중</span>' : '<span class="badge gold">다음 달 후보</span>') + '</div>' +
      '<h1>' + esc(b.title) + '</h1>' +
      '<div class="author">' + esc(b.author) + '</div>' +
      '<blockquote class="quote">“' + esc(b.quote) + '”</blockquote>' +
      '<p class="desc">' + esc(b.desc) + '</p>' +
      '<div class="book-meta">' +
      '<span>읽은 사람 <b>' + readers.length + '명</b></span>' +
      '<span>남긴 후기 <b>' + reviews.length + '개</b></span>' +
      (b.meeting ? '<span>모임 <b>' + fmtFull(b.meeting) + '</b></span>' : '<span>선정 <b>아직</b></span>') +
      '</div></div></section>' +

      '<section class="card panel" style="margin-bottom:18px">' +
      '<div class="panel-head"><h2>모임 인증 사진</h2><span class="sub">' + shots.length + '장</span></div>' +
      '<div class="shot-grid">' + shotHTML + '</div></section>' +

      '<section class="card panel">' +
      '<div class="panel-head"><h2>함께 읽은 사람들의 후기</h2><span class="sub">하트는 한 사람에게 몰리지 않게, 마음에 닿은 만큼만</span></div>' +
      '<div class="review-list">' + reviewList + '</div></section>' +
      '</div>';
  }

  /* =========================================================
     라우팅 / 이벤트
     ========================================================= */
  const app = $('#app');

  function currentRoute() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'home', id: parts[1] || '' };
  }

  function render() {
    const r = currentRoute();
    if (r.name === 'person') app.innerHTML = personView(decodeURIComponent(r.id));
    else if (r.name === 'book') app.innerHTML = bookView(decodeURIComponent(r.id));
    else app.innerHTML = homeView();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    bindSearch();
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  window.addEventListener('hashchange', render);

  /* --- 검색 --- */
  function bindSearch() {
    const input = $('#searchInput');
    if (!input) return;
    const r = currentRoute();
    const mem = MEMBERS.filter((m) => m.id === decodeURIComponent(r.id))[0];
    if (!mem) return;
    const mine = allMoments().filter((m) => m.member === mem.id);

    function apply(q) {
      const query = q.trim().toLowerCase();
      const list = query ? mine.filter(function (m) {
        const hay = [m.note, bookOf(m.book).title, (m.keywords || []).join(' '), m.place || ''].join(' ').toLowerCase();
        return hay.indexOf(query) >= 0;
      }) : mine;
      $('#galleryGrid').innerHTML = list.map(function (m) { return momentCard(m); }).join('');
      $('#galleryCount').textContent = list.length + '개의 기록';
      $('#galleryEmpty').style.display = list.length ? 'none' : 'block';
    }
    input.addEventListener('input', function () { apply(input.value); });
  }

  document.addEventListener('click', function (e) {
    const like = e.target.closest ? e.target.closest('[data-like]') : null;
    if (like) {
      e.preventDefault();
      const id = like.getAttribute('data-like');
      state.likes[id] = !state.likes[id];
      persist();
      like.classList.add('pop');
      setTimeout(function () { like.classList.remove('pop'); }, 400);
      // 같은 기록이 여러 곳에 보일 수 있으니 개수/상태를 모두 갱신
      $$('[data-like="' + id + '"]').forEach(function (btn) {
        const on = !!state.likes[id];
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-pressed', String(on));
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', on ? 'currentColor' : 'none');
        const m = SAMPLE_MOMENTS.concat(state.added).filter(function (x) { return x.id === id; })[0];
        if (m) { const sp = btn.querySelector('span'); if (sp) sp.textContent = likeCount(m); }
      });
      return;
    }

    const personEl = e.target.closest ? e.target.closest('[data-person]') : null;
    if (personEl) { e.preventDefault(); go('#/person/' + personEl.getAttribute('data-person')); return; }

    const bookEl = e.target.closest ? e.target.closest('[data-book]') : null;
    if (bookEl) { e.preventDefault(); go('#/book/' + bookEl.getAttribute('data-book')); return; }

    if (e.target.closest && e.target.closest('[data-open-upload]')) { e.preventDefault(); openUpload(); return; }

    const kw = e.target.closest ? e.target.closest('[data-kw]') : null;
    if (kw) {
      const input = $('#searchInput');
      if (input) { input.value = kw.getAttribute('data-kw'); input.dispatchEvent(new Event('input')); input.focus(); }
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest) {
      const el = e.target.closest('[data-book],[data-person]');
      if (el && el.getAttribute('role') === 'link') {
        e.preventDefault();
        if (el.hasAttribute('data-book')) go('#/book/' + el.getAttribute('data-book'));
        else go('#/person/' + el.getAttribute('data-person'));
      }
    }
  });

  /* =========================================================
     기록 올리기
     ========================================================= */
  const dlg = $('#uploadDialog');
  const dz = $('#dropzone');
  const photoInput = $('#photoInput');
  const previewImg = $('#previewImg');
  const noteInput = $('#noteInput');
  const noteCount = $('#noteCount');
  const noteError = $('#noteError');
  const bookSelect = $('#bookSelect');
  const memberSeg = $('#memberSeg');
  let pending = { img: null, member: state.me };

  // 책 선택지
  const bookOptions = ['seneca'].concat(CANDIDATES).map(function (id) {
    const b = BOOKS[id];
    return '<option value="' + id + '">' + esc(b.title) + (id === 'seneca' ? ' — 이달의 책' : ' — 다음 달 후보') + '</option>';
  }).join('');
  bookSelect.innerHTML = bookOptions;

  function renderSeg() {
    memberSeg.innerHTML = MEMBERS.map(function (m) {
      return '<button type="button" data-mem="' + m.id + '" class="' + (pending.member === m.id ? 'on' : '') + '">' +
        '<span class="avatar">' + avatar(m.id) + '</span>' + esc(m.name) + '</button>';
    }).join('');
  }
  renderSeg();

  memberSeg.addEventListener('click', function (e) {
    const b = e.target.closest('[data-mem]');
    if (!b) return;
    pending.member = b.getAttribute('data-mem');
    state.me = pending.member;
    persist();
    renderSeg();
  });

  function openUpload() {
    pending = { img: null, member: state.me };
    renderSeg();
    dz.classList.remove('has-img');
    previewImg.removeAttribute('src');
    photoInput.value = '';
    noteInput.value = '';
    noteCount.textContent = '0';
    noteError.classList.remove('show');
    bookSelect.value = 'seneca';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    setTimeout(function () { noteInput.focus(); }, 120);
  }
  function closeUpload() {
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }

  $('#openUpload').addEventListener('click', openUpload);
  $('#closeUpload').addEventListener('click', closeUpload);
  $('#cancelUpload').addEventListener('click', closeUpload);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeUpload(); });

  noteInput.addEventListener('input', function () {
    noteCount.textContent = String(noteInput.value.length);
    if (noteInput.value.trim()) noteError.classList.remove('show');
  });

  ['dragenter', 'dragover'].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('drag'); });
  });
  ['dragleave', 'drop'].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('drag'); });
  });
  dz.addEventListener('drop', function (e) {
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) handleFile(f);
  });

  photoInput.addEventListener('change', function () {
    const f = photoInput.files && photoInput.files[0];
    if (f) handleFile(f);
  });

  function handleFile(file) {
    if (!/^image\//.test(file.type)) { toast('이미지 파일만 올릴 수 있어요.'); return; }
    readCompressed(file).then(function (dataUrl) {
      pending.img = dataUrl;
      previewImg.src = dataUrl;
      dz.classList.add('has-img');
    }).catch(function () {
      toast('사진을 읽지 못했어요. 다른 사진으로 해 볼까요?');
    });
  }

  function readCompressed(file) {
    return new Promise(function (resolve, reject) {
      const fr = new FileReader();
      fr.onerror = reject;
      fr.onload = function () {
        const img = new Image();
        img.onerror = reject;
        img.onload = function () {
          const MAX = 1000;
          const scale = Math.min(1, MAX / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * scale));
          c.height = Math.max(1, Math.round(img.height * scale));
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#fffdf8';
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          try { resolve(c.toDataURL('image/jpeg', 0.8)); } catch (err) { reject(err); }
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  $('#uploadForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const note = noteInput.value.trim();
    if (!note) { noteError.classList.add('show'); noteInput.focus(); return; }
    const id = 'u' + Date.now().toString(36);
    const moment = {
      id: id,
      member: pending.member,
      book: bookSelect.value,
      scene: FALLBACK_SCENES[state.added.length % FALLBACK_SCENES.length],
      img: pending.img || null,
      note: note,
      date: todayISO(),
      likes: 0,
      keywords: [],
      mine: true
    };
    state.added.unshift(moment);
    state.me = pending.member;
    persist();
    closeUpload();
    if (currentRoute().name !== 'home') { location.hash = '#/'; }
    else { render(); }
    setTimeout(function () {
      const el = $('[data-mid="' + id + '"]');
      if (el) {
        el.classList.add('highlight');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
    toast('책장에 기록을 올렸어요. 고마워요!');
  });

  /* --- 샘플로 되돌리기 --- */
  $('#resetBtn').addEventListener('click', function () {
    if (!confirm('이 브라우저에 올린 기록과 하트를 지우고 처음 샘플 상태로 돌아갈까요?')) return;
    state.added = [];
    state.likes = {};
    state.me = 'keunju';
    try { localStorage.removeItem(KEY); } catch (e) {}
    render();
    toast('처음 샘플 상태로 돌아왔어요.');
  });

  /* --- 토스트 --- */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>' + esc(msg) + '</span>';
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  /* --- 시작 --- */
  if (!location.hash) location.replace('#/');
  render();
})();
