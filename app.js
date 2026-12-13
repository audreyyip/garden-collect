// Garden of People — the whole app.
// Plain JavaScript, no build step. Read top to bottom:
//   1. helpers + icons   2. saved state   3. tabs   4. map + walking
//   5. collect flower    6. collect landmark   7. secret garden   8. reward summary
//   9. garden           10. friends + community   11. profile   12. pop-up cards
//  13. party + gifts + achievements   14. start
{

// ============ 1. helpers ============
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const shortDate = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th');
const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const pad2 = (n) => String(n).padStart(2, '0');
const hms = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}`; };
const nameOf = (k) => (FLOWERS[k] || SHOP[k] || RARE_ITEMS[k] || SPECIALS[k] || {}).name || k;

const sv = (inner, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`;
// Five round petals around a center, like the wireframe icon.
function flowerPetals() {
  let h = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    h += `<circle cx="${(12 + Math.cos(a) * 6).toFixed(2)}" cy="${(12 + Math.sin(a) * 6).toFixed(2)}" r="3.4"/>`;
  }
  return h + '<circle cx="12" cy="12" r="2.3"/>';
}
function cogPath() {
  let d = '';
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const q = (t, r) => `${(12 + Math.cos(t) * r).toFixed(2)} ${(12 + Math.sin(t) * r).toFixed(2)}`;
    d += `${i ? 'L' : 'M'}${q(a - 0.42, 7.6)} L${q(a - 0.22, 10)} L${q(a + 0.22, 10)} L${q(a + 0.42, 7.6)} `;
  }
  return d + 'Z';
}
const ICON = {
  flower: sv(flowerPetals()),
  home: sv('<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M12 17.6s-3.3-1.9-3.3-4.1a1.75 1.75 0 0 1 3.3-.8 1.75 1.75 0 0 1 3.3.8c0 2.2-3.3 4.1-3.3 4.1z"/>'),
  people: sv('<circle cx="12" cy="7.5" r="3"/><path d="M6.5 20v-1.2a5.5 5.5 0 0 1 11 0V20"/><circle cx="5" cy="9.3" r="2.2"/><path d="M1.5 18.6v-.6a3.8 3.8 0 0 1 4.4-3.7"/><circle cx="19" cy="9.3" r="2.2"/><path d="M22.5 18.6v-.6a3.8 3.8 0 0 0-4.4-3.7"/>'),
  person: sv('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5v-.8a7.5 7.5 0 0 1 15 0v.8"/>'),
  sliders: sv('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  store: sv('<path d="M3.5 9 5 4h14l1.5 5"/><path d="M3.5 9h17v1a2.8 2.8 0 0 1-5.7 0 2.8 2.8 0 0 1-5.6 0 2.8 2.8 0 0 1-5.7 0z"/><path d="M5 13v7h14v-7M10 20v-4h4v4"/>'),
  gear: sv(`<path d="${cogPath()}"/><circle cx="12" cy="12" r="3"/>`),
  // Exit = leave an experience (flower, landmark, secret garden, party). Not the same as X.
  exit: sv('<path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8"/><path d="M15 8l4 4-4 4M19 12H9"/>'),
  share: sv('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1"/>'),
  userPlus: sv('<circle cx="9.5" cy="8" r="4"/><path d="M2.5 20.5v-.8A7 7 0 0 1 13 13.6"/><path d="M18.5 14v7M15 17.5h7"/>'),
  arrowR: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  locate: sv('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  star: sv('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'),
  bag: sv('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18"/>'),
  pin: sv('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  balloon: sv('<path d="M12 3a6 6 0 0 1 6 6c0 4-3.4 7-6 7s-6-3-6-7a6 6 0 0 1 6-6z"/><path d="M11 18h2l-1-2zM12 18c0 1.6-1.6 2-1.6 3.5"/>'),
  chair: sv('<path d="M7 3h10v9H7zM5 12h14v3H5zM7 15v6M17 15v6"/>'),
  sparkle: sv('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'),
  trophy: sv('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z"/>'),
  gift: sv('<rect x="3.5" y="9" width="17" height="4" rx="1"/><path d="M5 13v7h14v-7M12 9v11M12 9S10.5 4.5 8 4.8 7 9 12 9zM12 9s1.5-4.5 4-4.2S17 9 12 9z"/>'),
  copy: sv('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  search: sv('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  pencil: sv('<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>'),
  swap: sv('<path d="M4 8h13l-3-3M20 16H7l3 3"/>'),
  heart: sv('<path d="M12 20s-7.5-4.6-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'),
};
// Person icon, centered in its circle.
const personSvg = sv('<circle cx="12" cy="8.2" r="4.2" fill="currentColor" stroke="none"/><path d="M4 20.5a8 6.6 0 0 1 16 0z" fill="currentColor" stroke="none"/>');
const avatarPic = (cls = '') => `<span class="avatar-pic ${cls}">${personSvg}</span>`;
// Outline color tells you who it is: blue = you, yellow = friend, teal = everyone else.
function ringFor(user) { return user === state.handle ? 'me' : state.friends.includes(user) ? 'friend' : 'other'; }
const avatarFor = (user, cls = '') => avatarPic(`${ringFor(user)} ${cls}`);

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ============ 2. saved state ============
const SAVE_KEY = 'garden-of-people-v2';
let state;
try { state = JSON.parse(localStorage.getItem(SAVE_KEY)) || freshSave(); } catch { state = freshSave(); }
state = Object.assign(freshSave(), state);
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch { /* private mode: progress lasts this visit */ } }

// Things that only live while the app is open.
const S = {
  tab: 'map',
  pos: { ...CONFIG.START },
  walk: null,
  target: null,
  flowers: [],
  landmarks: [],        // real places near you, filled by refreshLandmarks()
  landmarksAt: null,    // where we last looked up landmarks
  landmarksBusy: false,
  landmarksFailedAt: 0,
  gpsAcc: 0,            // the phone's own guess of how far off GPS is (meters)
  moved: false,
  startedAt: Date.now(),
  secretDemo: CONFIG.SECRET_GARDEN_DEMO,
  gpsWatch: null,
  gpsFirstFix: false,
  placing: null,     // { where:'garden', kind:'decor', key, x, y } waiting for Confirm
  tray: null,        // { where, kind:'flowers'|'decor'|'specials' }
  edit: null,        // furniture edit mode: { sel, orig }
  friendsTab: 'friends',
  friendsView: 'main',
  profileUser: null,
  lastRank: null,
  flowerId: 0,
  party: null,       // { with: [users], code }
  motion: 'unknown', // 'unknown' | 'granted' | 'denied'
  statusFor: null,   // garden flower whose "wilts in" bubble is open
};

const mult = () => (S.party ? CONFIG.PARTY_MULTIPLIER : 1);
function addXp(n) {
  state.xp += n; state.weekXp += n; state.localXp += n;
  let up = false;
  while (state.xp >= CONFIG.XP_PER_LEVEL) { state.xp -= CONFIG.XP_PER_LEVEL; state.level++; up = true; }
  if (up) setTimeout(() => toast(`Level up! You're level ${state.level} now.`), 600);
}
function addActivity(text, extra = {}) {
  state.activity.unshift({ date: shortDate(), text, ...extra });
  state.activity = state.activity.slice(0, 30);
}
function giveSpecial(k, n = 1, from = '') { state.specials[k] = (state.specials[k] || 0) + n; state.itemsTotal += n; logFind('item', k, { n, from }); }
// Remember something you collected, for the history pop-ups on your profile.
function logFind(type, key, extra = {}) {
  state.history.unshift({ type, key, date: shortDate(), ...extra });
  state.history = state.history.slice(0, 500);
}

// ============ 3. tabs ============
const RENDER = { map: () => renderMarkers(), garden: renderGarden, friends: renderFriends, profile: () => renderProfile() };
function setTab(t) {
  S.tab = t;
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'v-' + t));
  document.querySelectorAll('.footer button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
  if (t !== 'garden') { S.placing = null; S.tray = null; S.edit = null; S.statusFor = null; }
  RENDER[t]();
  if (t === 'map') MapView.layout();
}
document.querySelectorAll('.footer button').forEach((b) => {
  b.innerHTML = { map: ICON.flower, garden: ICON.home, friends: ICON.people, profile: ICON.person }[b.dataset.tab];
  b.addEventListener('click', () => {
    if (b.dataset.tab === 'friends' && S.tab === 'friends') { S.friendsView = 'main'; }
    setTab(b.dataset.tab);
  });
});

// ============ 4. map + walking ============
function weightedFlower() {
  const keys = Object.keys(FLOWERS);
  let r = Math.random() * keys.reduce((s, k) => s + FLOWERS[k].weight, 0);
  for (const k of keys) { r -= FLOWERS[k].weight; if (r <= 0) return k; }
  return keys[0];
}
function topUpFlowers() {
  const R = CONFIG.FLOWER_RADIUS_M;
  S.flowers = S.flowers.filter((f) => Geo.meters(f, S.pos) < R * 2);
  while (S.flowers.length < CONFIG.FLOWER_COUNT) {
    const ang = Math.random() * Math.PI * 2, dist = rand(70, R);
    const p = Geo.offset(S.pos, Math.cos(ang) * dist, Math.sin(ang) * dist);
    S.flowers.push({ id: 'f' + (S.flowerId++), key: weightedFlower(), ...p });
  }
}

// Is there a secret garden at this landmark right now? Returns { closes } or null.
function hashOf(str) { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
function secretFor(lm) {
  const now = Date.now();
  const openMs = CONFIG.SECRET_GARDEN_MINUTES_OPEN * 60000;
  if (S.secretDemo) {
    // the two landmarks closest to where we last looked them up
    if (!S.landmarks.slice(0, 2).some((l) => l.id === lm.id)) return null;
    const closes = S.startedAt + openMs;
    return now < closes ? { closes } : null;
  }
  // Each day: a couple of landmarks, picked by the date, open for one hour at a random time.
  const order = S.landmarks.map((l) => [l.id, hashOf(l.id + today())]).sort((a, b) => a[1] - b[1]);
  const idx = order.findIndex(([id]) => id === lm.id);
  if (idx < 0 || idx >= CONFIG.SECRET_GARDENS_PER_DAY) return null;
  const h = order[idx][1];
  const span = CONFIG.SECRET_GARDEN_LATEST_HOUR - CONFIG.SECRET_GARDEN_EARLIEST_HOUR + 1;
  const d = new Date();
  const open = new Date(d.getFullYear(), d.getMonth(), d.getDate(), CONFIG.SECRET_GARDEN_EARLIEST_HOUR + (h % span), (h >> 5) % 60).getTime();
  return now >= open && now < open + openMs ? { closes: open + openMs } : null;
}

// ----- landmarks: real places near you -----
// Looks up named parks, fountains, libraries, museums, statues and so on from OpenStreetMap.
// Free and needs no key. Two servers in case one is busy.
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];

function overpassQuery(p, r) {
  const at = `(around:${r},${p.lat.toFixed(5)},${p.lng.toFixed(5)})["name"]`;
  return `[out:json][timeout:20];(
    nwr${at}["tourism"~"^(attraction|museum|gallery|artwork|viewpoint)$"];
    nwr${at}["historic"~"^(monument|memorial|statue|castle|ruins|building|church|landmark)$"];
    nwr${at}["leisure"~"^(park|garden|playground)$"];
    nwr${at}["amenity"~"^(fountain|library|theatre|arts_centre|place_of_worship)$"];
    nwr${at}["shop"="books"];
  );out center 300;`;
}

// Which LANDMARK_KINDS entry fits these OpenStreetMap tags? null = none.
function kindOf(tags) {
  return LANDMARK_KINDS.find((k) => Object.entries(k.match).some(([key, vals]) =>
    tags[key] && (vals === '*' || vals.includes(tags[key])))) || null;
}

async function fetchPlaces(p) {
  const body = 'data=' + encodeURIComponent(overpassQuery(p, CONFIG.LANDMARK_RADIUS_M));
  for (const url of OVERPASS) {
    try {
      const res = await fetch(url, { method: 'POST', body, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
      if (!res.ok) continue;
      const json = await res.json();
      const out = [];
      for (const el of json.elements || []) {
        const lat = el.lat ?? el.center?.lat, lng = el.lon ?? el.center?.lon;
        const k = kindOf(el.tags || {});
        if (lat == null || !k) continue;
        const name = el.tags.name;
        out.push({ id: `osm-${el.type}-${el.id}`, name, short: name.length > 24 ? name.slice(0, 22) + '…' : name,
          lat, lng, icon: k.icon, float: k.float, photo: null, tint: k.tint, secretTheme: k.secretTheme, secretFlower: k.secretFlower });
      }
      return out;
    } catch { /* try the next server */ }
  }
  return null; // couldn't reach either server
}

// Nearest first, skipping any that sit too close to one we already picked.
function pickSpread(list, from, max) {
  const picked = [];
  for (const l of [...list].sort((a, b) => Geo.meters(a, from) - Geo.meters(b, from))) {
    if (picked.length >= max) break;
    if (picked.every((q) => Geo.meters(q, l) >= CONFIG.LANDMARK_SPACING_M)) picked.push(l);
  }
  return picked;
}

// Call this whenever you move. It only looks things up again once you've gone
// LANDMARK_REFRESH_M from the last look (or a minute after a failed look).
async function refreshLandmarks() {
  const here = { ...S.pos };
  if (S.landmarksBusy) return;
  if (S.landmarksAt && Geo.meters(S.landmarksAt, here) < CONFIG.LANDMARK_REFRESH_M) return;
  if (Date.now() - S.landmarksFailedAt < 60000) return;
  S.landmarksBusy = true;
  // hand-picked ones nearby show straight away; the far-away ones go
  const handPicked = LANDMARKS.filter((l) => Geo.meters(l, here) <= CONFIG.LANDMARK_RADIUS_M).map((l) => ({ ...l }));
  S.landmarks = pickSpread(handPicked, here, CONFIG.LANDMARK_COUNT);
  renderMarkers();
  const found = await fetchPlaces(here);
  S.landmarksBusy = false;
  if (!found) {
    S.landmarksFailedAt = Date.now();
    if (!S.landmarks.length) toast('Couldn\'t look up landmarks near you. Trying again in a minute.');
    return;
  }
  S.landmarksAt = here;
  // hand-picked first (they have photos + stories), then real places to fill up
  const extra = found.filter((p) => handPicked.every((h) => Geo.meters(h, p) > CONFIG.LANDMARK_SPACING_M));
  const keep = pickSpread(handPicked, here, CONFIG.LANDMARK_COUNT);
  for (const p of pickSpread(extra, here, 999)) {
    if (keep.length >= CONFIG.LANDMARK_COUNT) break;
    if (keep.every((q) => Geo.meters(q, p) >= CONFIG.LANDMARK_SPACING_M)) keep.push(p);
  }
  S.landmarks = keep.sort((a, b) => Geo.meters(a, here) - Geo.meters(b, here));
  if (!S.landmarks.length) toast('No landmarks around here. Keep walking!');
  renderMarkers();
}

// How close counts as "close enough to collect" right now.
function collectRange() {
  const slack = state.gps ? Math.min(S.gpsAcc || 0, CONFIG.GPS_FORGIVE_M) : 0;
  return CONFIG.COLLECT_RANGE_M + slack;
}

function renderMarkers() {
  const list = [];
  const range = collectRange();
  MapView.setRange(range);
  for (const f of S.flowers) {
    const near = Geo.meters(S.pos, f) <= range;
    list.push({ id: f.id, lat: f.lat, lng: f.lng, cls: `mk-flower ${near ? 'near' : ''}`, label: FLOWERS[f.key].name,
      html: `<span class="mk-in"><img src="${img(f.key)}" alt=""></span>`, onTap: () => tapThing({ type: 'flower', f }) });
  }
  for (const lm of S.landmarks) {
    const sec = secretFor(lm), done = state.collected[lm.id] === today();
    const near = Geo.meters(S.pos, lm) <= range;
    list.push({ id: 'lm-' + lm.id, lat: lm.lat, lng: lm.lng, label: lm.name,
      cls: `mk-landmark ${sec ? 'secret' : ''} ${done ? 'done' : ''} ${near ? 'near' : ''}`,
      html: `<span class="mk-in"><span class="disc"><img src="${img(lm.icon)}" alt=""></span>${sec ? `<img class="spark" src="${img('sparkles')}" alt="">` : ''}<span class="mk-name">${esc(lm.short)}</span></span>`,
      onTap: () => tapThing({ type: 'landmark', lm }) });
  }
  if (S.target) list.push({ id: 'target', ...S.target, cls: 'mk-target', html: '<span class="mk-in"><span class="ring"></span></span>' });
  MapView.setMarkers(list);
}

function tapMap(p) {
  if (state.gps) return toast('Following your real location. Turn it off in map settings to tap-walk.');
  walkTo(p, null);
}
// You can collect anything within CONFIG.COLLECT_RANGE_M (60 m), plus a little GPS slack.
function tapThing(thing) {
  const where = thing.f || thing.lm;
  if (thing.type === 'flower') askMotion(); // ask for shake permission right away, while we have the tap
  const d = Geo.meters(S.pos, where), range = collectRange();
  if (d <= range) return arrive(thing);
  if (state.gps) return toast(`It's about ${Math.round(d)} m away. Walk about ${Math.round(d - range + 5)} m closer to collect.`);
  // tap-walk: stop once you're in range instead of walking right on top of it
  const stopAt = Geo.lerp(S.pos, where, (d - range + 10) / d);
  walkTo(stopAt, thing);
}

function walkTo(dest, thing) {
  const from = { ...S.pos };
  const dist = Geo.meters(from, dest);
  S.walk = { from, to: dest, t0: performance.now(), dur: clamp(dist / 75, 0.5, 5) * 1000, thing, left: dest.lng < from.lng };
  S.target = thing ? null : dest;
  if (!S.moved) { S.moved = true; $('#mapHint').style.opacity = 0; }
  renderMarkers();
  requestAnimationFrame(walkStep);
}
function walkStep(now) {
  const w = S.walk;
  if (!w) return;
  const t = clamp((now - w.t0) / w.dur, 0, 1);
  S.pos = Geo.lerp(w.from, w.to, t);
  MapView.setAvatar(S.pos, t < 1, w.left);
  if (t < 1) return requestAnimationFrame(walkStep);
  S.walk = null; S.target = null;
  topUpFlowers();
  renderMarkers();
  refreshLandmarks();
  if (w.thing) setTimeout(() => arrive(w.thing), 150);
}
function arrive(thing) {
  if (thing.type === 'flower') flowerShake(thing.f);
  else landmarkStart(thing.lm);
}

// ----- GPS -----
function setGps(on) {
  state.gps = on; save();
  if (S.gpsWatch !== null) { navigator.geolocation.clearWatch(S.gpsWatch); S.gpsWatch = null; }
  if (!on) { updateChip(); return; }
  if (!('geolocation' in navigator)) { state.gps = false; save(); updateChip(); return toast('This browser can\'t share your location.'); }
  S.walk = null; S.target = null; S.gpsFirstFix = false;
  updateChip('Finding you…');
  S.gpsWatch = navigator.geolocation.watchPosition((p) => {
    const me = { lat: p.coords.latitude, lng: p.coords.longitude };
    const acc = p.coords.accuracy || 0;
    // a very fuzzy reading after a good one is usually a jump; skip it
    if (S.gpsFirstFix && acc > CONFIG.GPS_IGNORE_WORSE_THAN_M) return;
    S.gpsAcc = acc;
    if (!S.gpsFirstFix) {
      S.gpsFirstFix = true;
      S.flowers = [];
      MapView.panTo(me);
    }
    const left = me.lng < S.pos.lng;
    const moving = Geo.meters(S.pos, me) > 1.5;
    S.pos = me;
    MapView.setAvatar(me, moving, left);
    clearTimeout(S.stillTimer);
    S.stillTimer = setTimeout(() => MapView.setAvatar(S.pos, false, left), 1500);
    if (!MapView.userMovedAt || Date.now() - MapView.userMovedAt > 8000) MapView.panTo(me);
    topUpFlowers(); renderMarkers(); updateChip(); refreshLandmarks();
  }, (err) => {
    state.gps = false; save(); S.gpsWatch = null; updateChip();
    toast(err.code === 1 ? 'Location is blocked. Allow it in your browser settings, then try again.' : 'Couldn\'t find your location. Using tap-to-walk.');
  }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 });
}
function updateChip(text) {
  const kind = MapView.kind === 'google' ? 'Google Maps' : MapView.kind === 'drawn' ? 'Practice map' : 'Loading map…';
  const mode = state.gps ? 'Live GPS' : 'Tap to walk';
  $('#mapChip').innerHTML = `<span class="dot ${state.gps ? '' : 'off'}"></span>${esc(text || mode)} <span class="muted">· ${kind}</span>`;
  $('#mapHint').textContent = state.gps ? 'Walk to a flower, then tap it' : 'Tap anywhere to walk there';
}

$('#mapSettingsBtn').innerHTML = ICON.sliders;
$('#recenterBtn').innerHTML = ICON.locate;
$('#partyFab').innerHTML = ICON.people;
$('#recenterBtn').addEventListener('click', () => { MapView.userMovedAt = 0; MapView.panTo(S.pos); });
$('#mapSettingsBtn').addEventListener('click', mapSettingsSheet);
$('#partyFab').addEventListener('click', partySheet);

// ============ full-screen flow helpers ============
const flowEl = $('#flow');
let cleanups = [];
const onFlowEnd = (fn) => cleanups.push(fn);
function runCleanups() { cleanups.forEach((fn) => fn()); cleanups = []; }
function showFlow(html, cls = '') {
  runCleanups();
  flowEl.className = cls;
  flowEl.innerHTML = html;
  flowEl.hidden = false;
  $('#app').classList.add('hide-footer');
}
function closeFlow() {
  runCleanups();
  closePeek();
  flowEl.hidden = true; flowEl.innerHTML = '';
  $('#app').classList.remove('hide-footer');
  RENDER[S.tab]();
}
// The exit icon, top-left: for leaving an experience you don't want to finish.
const exitBtn = (label) => `<button class="exit-btn" id="exitBtn" aria-label="${esc(label)}">${ICON.exit}</button>`;

// ----- emoji showers -----
function dropEmoji(box, keys) {
  const i = document.createElement('img');
  i.className = 'drop';
  i.src = img(pick(keys)); i.alt = '';
  const s = rand(26, 48).toFixed(0);
  i.style.cssText = `left:${rand(-4, 94).toFixed(1)}%;width:${s}px;height:${s}px;animation-duration:${rand(2.2, 3.8).toFixed(2)}s`;
  i.addEventListener('animationend', () => i.remove());
  box.appendChild(i);
}
function showerBox() {
  let box = $('.shower', flowEl);
  if (!box) { box = document.createElement('div'); box.className = 'shower'; flowEl.prepend(box); }
  return box;
}
// a few emoji fall at once (each shake)
function burst(keys, n = 6) { const box = showerBox(); for (let i = 0; i < n; i++) setTimeout(() => dropEmoji(box, keys), i * 45); }
// emoji keep falling until the screen changes
function shower(keys, every = 160) {
  const box = showerBox();
  burst(keys, 10);
  const iv = setInterval(() => dropEmoji(box, keys), every);
  onFlowEnd(() => clearInterval(iv));
}

// ============ 5. collect a flower ============
// iPhones need permission for the motion sensor, and only while handling a tap.
const motionNeedsAsk = () => !!(window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission === 'function');
async function askMotion() {
  if (!motionNeedsAsk()) { S.motion = 'granted'; return S.motion; }
  if (S.motion !== 'unknown') return S.motion;
  try { S.motion = (await DeviceMotionEvent.requestPermission()) === 'granted' ? 'granted' : 'denied'; }
  catch { S.motion = 'unknown'; }
  return S.motion;
}
function flowerShake(f) {
  const need = 6;
  let count = 0, last = 0, done = false;
  const askCard = motionNeedsAsk() && S.motion !== 'granted';
  showFlow(`
    ${exitBtn('Leave this flower')}
    <p class="flow-top" id="shakeText">Shake your phone to uncover the flower!</p>
    <div class="flow-center"><button class="shake-hit" id="sfBtn" aria-label="Shake the flower"><img class="shake-flower" id="sf" src="${img(f.key)}" alt="A hidden flower" style="filter: blur(16px) saturate(.6); opacity:.75"></button></div>
    <div class="flow-bottom">
      <div class="shake-dots">${'<i></i>'.repeat(need)}</div>
      <p class="h3 muted" id="shakeTip">${motionNeedsAsk() || 'ontouchstart' in window ? 'Shake your phone' : 'No motion sensor here — tap the flower to shake it'}</p>
    </div>
    ${askCard ? `<div class="perm-card" id="permCard">
      <img src="${img('sparkles')}" alt="">
      <p class="h3">Shaking uses your phone's motion sensor.</p>
      <p class="muted">Allow it to uncover flowers by shaking.</p>
      <button class="btn sm" id="permOk">Allow motion</button>
      <button class="h3 muted" id="permNo">Tap instead</button>
    </div>` : ''}`);
  const sf = $('#sf');
  const shake = () => {
    if (done) return;
    const now = Date.now();
    if (now - last < 250) return;
    last = now; count++;
    sf.classList.remove('wiggle'); void sf.offsetWidth; sf.classList.add('wiggle');
    const k = 1 - count / need;
    sf.style.filter = `blur(${(16 * k).toFixed(1)}px) saturate(${(0.6 + 0.4 * (1 - k)).toFixed(2)})`;
    sf.style.opacity = (0.75 + 0.25 * (1 - k)).toFixed(2);
    sf.style.transform = `scale(${1 + 0.06 * count / need})`;
    flowEl.querySelectorAll('.shake-dots i').forEach((d, i) => d.classList.toggle('on', i < count));
    burst([f.key, 'sparkles', f.key, 'glowstar'], 5);
    if (navigator.vibrate) navigator.vibrate(30);
    if (count === 3) $('#shakeText').textContent = 'Keep going! Almost there!';
    if (count >= need) { done = true; setTimeout(() => flowerGot(f), 450); }
  };
  const onMotion = (e) => {
    const a = e.acceleration && e.acceleration.x != null ? e.acceleration : null;
    const g = e.accelerationIncludingGravity;
    const mag = a ? Math.hypot(a.x, a.y, a.z) : g ? Math.abs(Math.hypot(g.x, g.y, g.z) - 9.8) : 0;
    if (mag > 13) shake();
  };
  window.addEventListener('devicemotion', onMotion);
  onFlowEnd(() => window.removeEventListener('devicemotion', onMotion));
  $('#sfBtn').addEventListener('click', shake);
  $('#exitBtn').addEventListener('click', closeFlow);
  $('#permOk')?.addEventListener('click', async () => {
    const r = await askMotion();
    $('#permCard')?.remove();
    if (r !== 'granted') toast('No problem — tap the flower to shake it instead.');
  });
  $('#permNo')?.addEventListener('click', () => { $('#permCard')?.remove(); $('#shakeTip').textContent = 'Tap the flower to shake it'; });
}

function flowerGot(f) {
  const F = FLOWERS[f.key];
  showFlow(`
    <div class="got" id="got">
      <span class="outlined w1">You've</span>
      <span class="outlined w2">got a</span>
      <img class="big" src="${img(f.key)}" alt="">
      <span class="outlined name">${esc(F.name)}!</span>
      <div class="flow-bottom"><p class="h3">${F.rarity === 'common' ? 'A common flower' : F.rarity === 'uncommon' ? 'An uncommon flower' : `A ${F.rarity} flower!`} · means ${esc(F.meaning)}</p><button class="btn" id="gotOk">Collect</button></div>
    </div>`);
  shower([f.key, f.key, 'sparkles', 'cherry']);
  $('#gotOk').addEventListener('click', () => {
    const xp = CONFIG.XP_FLOWER * mult();
    state.flowers[f.key] = (state.flowers[f.key] || 0) + 1;
    state.flowersTotal++;
    addXp(xp);
    const near = S.landmarks.map((l) => [l, Geo.meters(l, f)]).sort((a, b) => a[1] - b[1])[0];
    addActivity(`Collected ${F.rarity} ${F.name.toLowerCase()}${near ? ` near ${near[0].name}` : ''}.`, { stamp: f.key });
    logFind('flower', f.key, { from: near ? `near ${near[0].name}` : '' });
    S.flowers = S.flowers.filter((x) => x.id !== f.id);
    topUpFlowers();
    save();
    rewardSummary({ items: [{ icon: f.key, name: F.name, xp, x2: !!S.party }], board: 'friends', done: closeFlow });
  });
}

// ============ 6. collect a landmark ============
function landmarkStart(lm) {
  const sec = secretFor(lm);
  if (state.collected[lm.id] === today()) {
    return openSheet(`
      <h2 class="h2">${esc(lm.name)}</h2>
      <p class="lead">You already collected this landmark today. Come back tomorrow for more XP.</p>
      <div class="sheet-actions">
        ${sec ? '<button class="btn" data-act="secret">Enter the secret garden</button>' : ''}
        <button class="btn ghost sm" data-act="close">Okay</button>
      </div>`, { secret: () => { closeSheet(); secretIntro(lm); } });
  }
  landmarkSwipe(lm);
}

// Landmark photos live in assets/photos. If one is missing, use the drawn postcard instead.
const photoOk = {};
LANDMARKS.forEach((l) => l.photo && loadImg(l.photo).then((i) => { photoOk[l.photo] = !!i; }));
const photoOf = (lm) => (lm.photo && photoOk[lm.photo] ? lm.photo : null);

// A drawn "postcard" for landmarks without a photo.
async function landmarkArt(lm, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, lm.tint[0]); g.addColorStop(1, lm.tint[1]);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = 'rgba(143, 211, 102, .9)';
  x.beginPath(); x.ellipse(w / 2, h * 0.98, w * 0.9, h * 0.28, 0, 0, Math.PI * 2); x.fill();
  const [big, small, tree] = await Promise.all([loadImg(img(lm.icon)), loadImg(img(lm.float)), loadImg(img('tree'))]);
  if (tree) { x.drawImage(tree, w * 0.02, h * 0.46, w * 0.34, w * 0.34); x.drawImage(tree, w * 0.68, h * 0.5, w * 0.3, w * 0.3); }
  if (big) { const s = Math.min(w, h) * 0.62; x.drawImage(big, (w - s) / 2, h * 0.5 - s * 0.62, s, s); }
  if (small) [[0.14, 0.18], [0.76, 0.14], [0.82, 0.38], [0.1, 0.4]].forEach(([a, b]) => x.drawImage(small, w * a, h * b, w * 0.12, w * 0.12));
  return c;
}
function drawCover(ctx, src, w, h) {
  const sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
  const s = Math.max(w / sw, h / sh);
  ctx.drawImage(src, (w - sw * s) / 2, (h - sh * s) / 2, sw * s, sh * s);
}

// The landmark hides under a solid sky-blue layer. Swiping wipes it away with a soft brush.
async function landmarkSwipe(lm) {
  showFlow(`
    ${exitBtn('Leave this landmark')}
    <p class="flow-top">Swipe to uncover the landmark!</p>
    <div class="reveal-wrap" id="rw"><canvas id="base"></canvas><canvas id="cover" aria-label="Hidden landmark. Swipe to reveal." style="transition: opacity .5s"></canvas><span class="reveal-hand"></span></div>`);
  $('#exitBtn').addEventListener('click', closeFlow);
  const rw = $('#rw'), base = $('#base'), cover = $('#cover');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = rw.clientWidth, H = rw.clientHeight;
  [base, cover].forEach((c) => { c.width = W * dpr; c.height = H * dpr; });
  const cx = cover.getContext('2d', { willReadFrequently: true });
  cx.fillStyle = '#BFF0FF'; cx.fillRect(0, 0, cover.width, cover.height);
  const src = (lm.photo && await loadImg(lm.photo)) || await landmarkArt(lm, W * dpr, H * dpr);
  if (!$('#base')) return; // left already
  drawCover(base.getContext('2d'), src, base.width, base.height);
  cx.globalCompositeOperation = 'destination-out';

  const R = 48 * dpr;
  const dab = (x, y) => {
    const g = cx.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, R, 0, Math.PI * 2); cx.fill();
  };
  let last = null, strokes = 0, done = false;
  const pt = (e) => { const r = cover.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
  const cleared = () => {
    const d = cx.getImageData(0, 0, cover.width, cover.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 4 * 97) { n++; if (d[i] < 60) clear++; }
    return clear / n;
  };
  cover.addEventListener('pointerdown', (e) => { last = pt(e); dab(...last); cover.setPointerCapture(e.pointerId); rw.querySelector('.reveal-hand')?.remove(); });
  cover.addEventListener('pointermove', (e) => {
    if (!last || done) return;
    const p = pt(e);
    const steps = Math.max(1, Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / (R * 0.3)));
    for (let i = 1; i <= steps; i++) dab(last[0] + (p[0] - last[0]) * i / steps, last[1] + (p[1] - last[1]) * i / steps);
    last = p;
    if (++strokes % 8 === 0 && cleared() > 0.5) {
      done = true; cover.style.opacity = 0;
      if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
      setTimeout(() => landmarkCollected(lm), 650);
    }
  });
  cover.addEventListener('pointerup', () => { last = null; });
}

function landmarkCollected(lm) {
  const isNew = !state.everVisited[lm.id];
  const m = mult();
  const xp = CONFIG.XP_LANDMARK * m, bonusXp = isNew ? CONFIG.XP_NEW_LANDMARK_BONUS * m : 0;
  const stars = (CONFIG.LANDMARK_STARS + (isNew ? CONFIG.NEW_LANDMARK_STARS : 0)) * m;
  state.collected[lm.id] = today();
  state.everVisited[lm.id] = 1;
  state.landmarksTotal++;
  state.stars += stars;
  logFind('landmark', lm.icon, { name: lm.name, photo: photoOf(lm), isNew });
  giveSpecial('sparkles', 1, `from ${lm.name}`);
  addXp(xp + bonusXp);
  addActivity(`Collected the ${lm.name}.`, { photo: photoOf(lm), stamp: lm.icon });
  save();
  const reward = [
    { icon: lm.icon, name: lm.name, xp, x2: m > 1 },
    ...(isNew ? [{ icon: 'glowstar', name: 'New landmark bonus!', xp: bonusXp }] : []),
    { icon: 'star', name: 'Stars', note: `× ${stars}` },
    { icon: 'sparkles', name: SPECIALS.sparkles.name, note: '× 1' },
  ];
  const spots = [[6, 6], [70, 8], [4, 34], [78, 40], [72, 76], [8, 86]];
  const words = lm.name.split(' ');
  showFlow(`
    <div class="collected" role="button" tabindex="0" id="colBox" aria-label="Continue">
      ${photoOf(lm) ? `<img class="bg" src="${photoOf(lm)}" alt="${esc(lm.name)}">` : `<div class="bg" style="background:linear-gradient(180deg, ${lm.tint[0]}, ${lm.tint[1]})"></div><div class="art"><img src="${img(lm.icon)}" alt=""></div>`}
      ${spots.map(([x, y], i) => `<img class="floaty" src="${img(lm.float)}" alt="" style="left:${x}%;top:${y}%;animation-delay:${i * 0.3}s">`).join('')}
      <span class="outlined l1">You've</span>
      <span class="outlined l2">collected the</span>
      <span class="outlined l3">${esc(words.length > 2 ? words.slice(0, 2).join(' ') + '\n' + words.slice(2).join(' ') : lm.name)}</span>
    </div>`);
  shower([lm.float, lm.icon, 'sparkles']);
  $('#colBox .l3').style.whiteSpace = 'pre-line';
  $('#colBox').addEventListener('click', () => landmarkInfo(lm, reward));
  const tm = setTimeout(() => { if ($('#colBox')) toast('Tap anywhere to continue'); }, 2500);
  onFlowEnd(() => clearTimeout(tm));
}

function landmarkInfo(lm, reward) {
  const others = ['julia582', 'cindycandy', 'jellyjelly', 'justin2299', 'daniellej'].sort(() => Math.random() - 0.5).slice(0, 3);
  showFlow(`
    <div class="screen-pad">
      <h1 class="h2" style="text-align:center">You've collected the<br>${esc(lm.name)}!</h1>
      <div class="photo-card">
        ${photoOf(lm) ? `<img class="ph" src="${photoOf(lm)}" alt="${esc(lm.name)}">` : `<div class="ph" style="display:grid;place-items:center;background:linear-gradient(180deg, ${lm.tint[0]}, ${lm.tint[1]})"><img src="${img(lm.icon)}" alt="" style="width:55%"></div>`}
        <img class="stamp" src="${img(lm.icon)}" alt="">
      </div>
      <div class="board-card">
        <p class="h3">Other people who collected this today</p>
        <div class="board">${others.map((u, i) => `<button class="row" data-user="${u}" style="grid-template-columns:44px 1fr auto;width:100%;text-align:left">${avatarFor(u)}<span class="who">${u}</span><span class="lv">${['9:12 am', '11:40 am', '1:05 pm'][i]}</span></button>`).join('')}</div>
      </div>
      <div style="display:grid;justify-items:center;margin-top:8px"><button class="btn" id="liNext">Next</button></div>
    </div>`);
  wireUserLinks(flowEl);
  $('#liNext').addEventListener('click', () => {
    rewardSummary({ items: reward, board: 'local', done: () => (secretFor(lm) ? secretIntro(lm) : closeFlow()) });
  });
}

// ============ 7. secret garden ============
function secretIntro(lm) {
  const sec = secretFor(lm);
  if (!sec) { toast('This secret garden has faded away. Look for another one!'); return closeFlow(); }
  const mins = Math.max(1, Math.round((sec.closes - Date.now()) / 60000));
  showFlow(`
    ${exitBtn('Leave the secret garden')}
    <div class="flow-center"><div class="discover">
      <p class="h2">You've discovered a secret community garden…</p>
      <img src="${img('bug')}" alt="">
      <p class="muted" style="font-size:13px">Open for ${mins} more minute${mins > 1 ? 's' : ''}.</p>
      <ul class="how">
        <li><img src="${img('seedling')}" alt="">Plant a flower here for double the XP</li>
        <li><img src="${img('box')}" alt="">Collect a flower someone else planted and get a rare item</li>
      </ul>
      <button class="btn" id="siGo">Step inside</button>
    </div></div>`);
  $('#siGo').addEventListener('click', () => secretGarden(lm));
  $('#exitBtn').addEventListener('click', closeFlow);
}

const SECRET_NEIGHBORS = [['julia582', 'tulip', 40, 46], ['jellyjelly', 'rose', 14, 8], ['cindycandy', 'hyacinth', 80, 30]];
function secretPlants(lm) {
  const day = lm.id + '|' + today();
  const mine = state.secretPlanted[day] || [];
  return SECRET_NEIGHBORS.map(([user, key, x, y]) => ({ user, key, x, y, taken: !!state.swapped[day + '|' + user] })).concat(mine.map((m) => ({ ...m, user: state.handle })));
}

function secretGarden(lm) {
  const sec = secretFor(lm);
  if (!sec) { toast('This secret garden has faded away. Look for another one!'); return closeFlow(); }
  const plants = secretPlants(lm);
  const placingHere = S.placing && S.placing.where === 'secret';
  showFlow(`
    <div class="scene secret in-secret" id="sg">
      <div class="ground"></div>
      <img class="tree" src="${img('tree')}" alt="">
      <img class="sg-deco" src="${img('chipmunk')}" alt="" style="left:54%;bottom:46%;width:22%">
      <img class="sg-deco" src="${img('seedling')}" alt="" style="right:4%;bottom:46%;width:15%">
      <img class="sg-deco" src="${img('clover')}" alt="" style="left:72%;top:54%;width:13%">
      <img class="sg-deco" src="${img('clover')}" alt="" style="left:20%;top:72%;width:13%">
      ${exitBtn('Leave the secret garden')}
      <span class="chip chip-timer" id="sgTimer"></span>
      <div class="plot" id="sgPlot" style="top:52%;bottom:120px">
        ${plants.map((p, i) => `<button class="thing flower" data-i="${i}" style="left:${p.x}%;top:${p.y}%"><img src="${img(p.key)}" alt="${esc(FLOWERS[p.key].name)} planted by ${esc(p.user)}"></button>`).join('')}
        ${placingHere ? `<div class="thing flower ghost sel" id="ghost" style="left:${S.placing.x}%;top:${S.placing.y}%"><img src="${img(S.placing.key)}" alt=""></div>` : ''}
      </div>
      ${placingHere ? `<div class="place-bar"><button class="btn sm pink" id="placeCancel">${ICON.x}Cancel</button><button class="btn sm" id="placeOk">${ICON.check}Confirm</button></div>` : trayHtml('secret', lm)}
    </div>`, '');
  const timer = () => {
    const left = (secretFor(lm) || { closes: 0 }).closes - Date.now();
    if (left <= 0) { toast('The secret garden faded away.'); S.tray = null; S.placing = null; return closeFlow(); }
    const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
    $('#sgTimer').innerHTML = `<img src="${img('hourglass')}" alt="" style="width:18px;height:18px">Closes in ${m}:${pad2(s)}`;
  };
  timer();
  const iv = setInterval(timer, 1000);
  onFlowEnd(() => clearInterval(iv));

  $('#exitBtn').addEventListener('click', () => { S.tray = null; S.placing = null; closeFlow(); });
  if (placingHere) {
    wireGhost($('#sgPlot'));
    $('#placeCancel').addEventListener('click', () => { S.placing = null; secretGarden(lm); });
    $('#placeOk').addEventListener('click', () => { const p = S.placing; S.placing = null; plantSecret(lm, p.key, p.x, p.y); });
    return;
  }
  $('#sgPlot').addEventListener('click', (e) => {
    const b = e.target.closest('.thing[data-i]');
    $('#sg .planted-by')?.remove();
    if (!b) return;
    const p = plants[+b.dataset.i];
    const mine = p.user === state.handle;
    const who = mine ? { level: state.level } : PEOPLE[p.user];
    // You can collect from one person per secret garden per day.
    const usedHere = collectedHere(lm);
    const card = document.createElement('div');
    card.className = 'planted-by';
    card.innerHTML = `<p class="pb-title">Planted by</p>
      <div class="u">${avatarFor(p.user)}<span><b>${esc(mine ? 'you' : p.user)}</b><span class="lv">lvl ${who.level}</span></span></div>
      ${mine ? '' : p.taken ? '<button class="pb-btn sent" disabled>Collected</button>'
        : `<button class="pb-btn ${usedHere ? 'used' : ''}" id="pbCollect">Collect</button>`}`;
    $('#sgPlot').appendChild(card);
    // sit just under the flower, centered, but never off the edge of the screen
    const plot = $('#sgPlot').getBoundingClientRect(), fl = b.getBoundingClientRect();
    const left = clamp(fl.left + fl.width / 2 - plot.left - card.offsetWidth / 2, 8, plot.width - card.offsetWidth - 8);
    card.style.left = left + 'px';
    card.style.top = (fl.bottom - plot.top + 6) + 'px';
    card.addEventListener('click', (ev) => ev.stopPropagation());
    $('#pbCollect', card)?.addEventListener('click', () => collectFrom(lm, p));
  });
  wireTray('secret', lm);
}

// Plant straight from a drag. Double XP, once per garden per day.
function plantSecret(lm, key, x, y) {
  const k = lm.id + '|' + today();
  if ((state.secretPlanted[k] || []).length) { toast('You already planted here today. One flower per secret garden!'); return; }
  if (!state.flowers[key]) return;
  state.flowers[key]--;
  state.secretPlanted[k] = [{ key, x, y }];
  state.secretTotal++;
  const xp = CONFIG.XP_SECRET_PLANT * 2 * mult();
  addXp(xp);
  addActivity(`Planted a ${FLOWERS[key].name.toLowerCase()} in the secret garden at ${lm.name}.`, { stamp: key });
  S.tray = null;
  save();
  const items = [{ icon: key, name: `Planted ${FLOWERS[key].name}`, xp, x2: true }];
  if (key === lm.secretFlower) { state.stars += 5; save(); items.push({ icon: 'star', name: 'Recommended flower bonus', note: '+5 stars' }); }
  rewardSummary({ items, board: 'friends', done: () => secretGarden(lm) });
}

// Take a flower someone else planted, plus a surprise box. One per garden per day.
const collectedHere = (lm) => Object.keys(state.swapped).some((k) => k.startsWith(lm.id + '|' + today() + '|'));
function collectFrom(lm, p) {
  if (collectedHere(lm)) return toast('You already collected a flower in this garden today. One per garden!');
  state.flowers[p.key] = (state.flowers[p.key] || 0) + 1;
  state.swapped[lm.id + '|' + today() + '|' + p.user] = true;
  state.swapTotal++;
  state.flowersTotal++;
  const rare = pick(Object.keys(RARE_ITEMS));
  state.decor[rare] = (state.decor[rare] || 0) + 1;
  state.itemsTotal++;
  logFind('flower', p.key, { from: `${p.user}'s, in the secret garden at ${lm.name}` });
  logFind('item', rare, { n: 1, from: `surprise box at ${lm.name}` });
  const xp = CONFIG.XP_SWAP * mult();
  addXp(xp);
  addActivity(`Collected ${p.user}'s ${FLOWERS[p.key].name.toLowerCase()} in the secret garden at ${lm.name} and opened a surprise box.`, { stamp: 'box' });
  save();
  openSheet(`<div class="box-open">
    <img class="box" src="${img('box')}" alt="">
    <h2 class="h1">Surprise box!</h2>
    <img class="prize" src="${img(rare)}" alt="">
    <p class="lead">You collected ${esc(p.user)}'s ${esc(FLOWERS[p.key].name.toLowerCase())} and found a <b>${esc(RARE_ITEMS[rare].name)}</b> — you can't buy this in the shop. Place it in your garden!</p>
    <div class="sheet-actions"><button class="btn" data-act="ok">Yay!</button></div></div>`, {
    ok: () => {
      closeSheet();
      rewardSummary({
        items: [
          { icon: p.key, name: `${FLOWERS[p.key].name} from ${p.user}`, xp, x2: !!S.party },
          { icon: rare, name: RARE_ITEMS[rare].name, note: 'Rare item' },
        ],
        board: 'friends', done: () => secretGarden(lm),
      });
    },
  });
}

// ============ 8. reward summary ============
function friendsBoard() {
  const rows = state.friends.filter((u) => PEOPLE[u]).map((u) => ({ user: u, level: PEOPLE[u].level, xp: PEOPLE[u].weekXp }));
  rows.push({ user: state.handle, level: state.level, xp: state.weekXp, me: true });
  rows.sort((a, b) => b.xp - a.xp);
  rows.forEach((r, i) => { r.rank = i + 1; });
  return rows;
}
function localBoard() {
  const myRank = clamp(LOCAL_START_RANK - Math.floor((state.localXp - 2105) / 40), 4, 999);
  const rows = LOCAL_BOARD.map((r, i) => ({ user: r.user, level: PEOPLE[r.user].level, xp: r.xp, rank: i + 1 }));
  rows.push({ user: state.handle, level: state.level, xp: state.localXp, rank: myRank, me: true });
  rows.push({ user: 'serga.99', level: 14, xp: state.localXp - 12, rank: myRank + 1 });
  return rows;
}
const rankCell = (r) => (r.rank === 1 ? `<img src="${img('crown')}" alt="1st">` : r.rank === 2 ? `<img src="${img('medal2')}" alt="2nd">` : r.rank === 3 ? `<img src="${img('medal3')}" alt="3rd">` : r.rank);
function boardRows(rows, animateMe) {
  return rows.map((r) => `<button class="row ${r.me ? 'me' : ''} ${r.me && animateMe ? 'up' : ''}" data-user="${esc(r.user)}" style="width:100%;text-align:left"><span class="rk">${rankCell(r)}</span>${avatarFor(r.user)}<span class="who">${esc(r.user)}</span><span class="lv">lvl ${r.level}</span><span class="pts">${r.xp} XP</span></button>`).join('');
}

function rewardSummary({ items, board, done }) {
  let rows = board === 'local' ? localBoard() : friendsBoard();
  const me = rows.find((r) => r.me);
  const climbed = S.lastRank && me.rank < S.lastRank;
  S.lastRank = me.rank;
  if (board !== 'local' && rows.length > 5) rows = me.rank <= 5 ? rows.slice(0, 5) : rows.slice(0, 4).concat(me);
  showFlow(`
    <div class="screen-pad" style="padding-top:calc(var(--safe-top) + 70px)">
      <h1 class="h1">Reward Summary</h1>
      ${S.party ? `<p class="party-note">${ICON.balloon}Collect party: double rewards!</p>` : ''}
      <div class="reward-list">${items.map((it) => `<div class="reward-item"><span class="ic"><img src="${img(it.icon)}" alt=""></span><span class="nm">${esc(it.name)}</span><span class="xp">${it.xp ? `+${it.xp} XP` : esc(it.note || '')}${it.x2 ? '<span class="x2">2×</span>' : ''}</span></div>`).join('')}</div>
      <div class="board-card">
        <p class="h3">${board === 'local' ? 'Your Local Leaderboard' : 'Your Friends Leaderboard'}</p>
        <div class="board">${boardRows(rows, climbed)}</div>
      </div>
      ${climbed ? `<p class="h3" style="text-align:center;color:var(--teal)">You moved up to ${ordinal(me.rank)} place!</p>` : ''}
      <div style="display:grid;justify-items:center;margin-top:10px"><button class="btn" id="rsOk">Okay!</button></div>
    </div>`);
  wireUserLinks(flowEl);
  $('#rsOk').addEventListener('click', done);
}

// ============ 9. garden ============
const DAY = 24 * 3600 * 1000;
const wiltsAt = (g) => g.planted + FLOWERS[g.key].days * DAY;
const isWilted = (g) => !g.decor && Date.now() >= wiltsAt(g);
// Has stars waiting? Alive flowers: once a day. Wilted ones: only after a butterfly/bee.
const starReady = (g) => !g.decor && (isWilted(g) ? g.revived === 'ready' : g.star !== today());

function trayHtml(where, lm) {
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const count = sum(state.flowers) + (where === 'garden' ? sum(state.decor) + sum(state.specials) : 0);
  if (!S.tray || S.tray.where !== where) {
    return `<button class="round-btn inv-btn" id="invBtn" aria-label="Open your bag">${ICON.flower}<span class="badge">${count}</span></button>`;
  }
  const kind = S.tray.kind;
  const bag = kind === 'flowers' ? state.flowers : kind === 'decor' ? state.decor : state.specials;
  const keys = Object.keys(bag).filter((k) => bag[k] > 0);
  const rec = where === 'secret' ? lm.secretFlower : null;
  const note = where === 'secret' ? `Drag a flower onto the grass, then Confirm · Recommended: ${lm.secretTheme}`
    : kind === 'flowers' ? 'Drag a flower onto the grass, then Confirm'
      : kind === 'decor' ? 'Drag furniture onto the grass to place it'
        : 'Drag a special item onto a flower';
  const kindIcon = { flowers: ICON.flower, decor: ICON.chair, specials: ICON.sparkle }[kind];
  const empty = { flowers: 'No flowers yet. Collect some on the map!', decor: 'No furniture yet. Buy some in the shop.', specials: 'No special items yet. Visit landmarks to find some.' }[kind];
  return `<div class="tray">
    <p class="tray-note">${esc(note)}</p>
    <div class="tray-bar">
      <button class="tray-kind" id="trayKind" aria-label="Switch between flowers, furniture and special items" ${where === 'secret' ? 'disabled' : ''}>${kindIcon}</button>
      <div class="tray-items">${keys.length ? keys.map((k) => `<button class="tray-item ${k === rec ? 'rec' : ''}" data-key="${k}" aria-label="${esc(nameOf(k))}"><img src="${img(k)}" alt="" draggable="false"><span class="n">${bag[k]}</span></button>`).join('')
        : `<p class="tray-empty">${empty}</p>`}</div>
      <button class="tray-close" id="trayClose" aria-label="Close bag">${ICON.x}</button>
    </div></div>`;
}
function rerenderWhere(where, lm) { if (where === 'secret') secretGarden(lm); else renderGarden(); }
function wireTray(where, lm) {
  const root = where === 'secret' ? flowEl : $('#v-garden');
  $('#invBtn', root)?.addEventListener('click', () => { S.tray = { where, kind: 'flowers' }; S.statusFor = null; rerenderWhere(where, lm); });
  $('#trayClose', root)?.addEventListener('click', () => { S.tray = null; rerenderWhere(where, lm); });
  $('#trayKind', root)?.addEventListener('click', () => {
    S.tray.kind = { flowers: 'decor', decor: 'specials', specials: 'flowers' }[S.tray.kind];
    rerenderWhere(where, lm);
  });
  root.querySelectorAll('.tray-item').forEach((b) => wireTrayDrag(b, where, lm));
}

// Drag an item up out of the toolbar and drop it where you want it.
// Sideways swipes still scroll the toolbar.
function wireTrayDrag(btn, where, lm) {
  const key = btn.dataset.key;
  const kind = S.tray.kind;
  let start = null, ghost = null;
  btn.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  btn.addEventListener('pointermove', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!ghost) {
      if (dy < -8 && Math.abs(dy) > Math.abs(dx)) {
        btn.setPointerCapture(start.id);
        ghost = document.createElement('img');
        ghost.className = 'drag-ghost'; ghost.src = img(key); ghost.alt = '';
        document.body.appendChild(ghost);
        btn.classList.add('lifting');
      } else if (Math.abs(dx) > 10) { start = null; return; }
    }
    if (ghost) { e.preventDefault(); ghost.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; markDropTarget(kind, e.clientX, e.clientY); }
  });
  const end = (e) => {
    if (!start) return;
    const wasDrag = !!ghost;
    start = null;
    btn.classList.remove('lifting');
    if (ghost) { ghost.remove(); ghost = null; }
    markDropTarget(null);
    if (wasDrag && e.type === 'pointerup') dropFromTray(where, lm, kind, key, e.clientX, e.clientY);
    else if (!wasDrag && e.type === 'pointerup') tapTrayItem(where, lm, kind, key);
  };
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointercancel', end);
}
function plotPercent(plot, cx, cy) {
  const r = plot.getBoundingClientRect();
  if (cx < r.left || cx > r.right || cy < r.top - 30 || cy > r.bottom + 30) return null;
  return { x: clamp(((cx - r.left) / r.width) * 100, 6, 94), y: clamp(((cy - r.top) / r.height) * 100 + 8, 10, 100) };
}
function flowerUnder(cx, cy) { const el = document.elementFromPoint(cx, cy); return el && el.closest('#plot .thing.flower[data-id]'); }
function markDropTarget(kind, cx, cy) {
  document.querySelectorAll('.drop-on').forEach((el) => el.classList.remove('drop-on'));
  if (kind === 'specials') flowerUnder(cx, cy)?.classList.add('drop-on');
}
function dropFromTray(where, lm, kind, key, cx, cy) {
  if (where === 'secret') {
    const at = plotPercent($('#sgPlot'), cx, cy);
    if (!at) return toast('Drop it on the grass to plant it.');
    if ((state.secretPlanted[lm.id + '|' + today()] || []).length) return toast('You already planted here today. One flower per secret garden!');
    S.placing = { where: 'secret', kind: 'flower', key, x: at.x, y: at.y };
    S.tray = null;
    return secretGarden(lm);
  }
  if (kind === 'specials') {
    const el = flowerUnder(cx, cy);
    if (!el) return toast('Drop special items right on top of a flower.');
    return useSpecial(key, state.garden.find((g) => g.id === el.dataset.id));
  }
  const at = plotPercent($('#plot'), cx, cy);
  if (!at) return toast('Drop it on the grass.');
  // flowers and furniture wait for Confirm, so you can still nudge them
  S.placing = { where: 'garden', kind: kind === 'flowers' ? 'flower' : 'decor', key, x: at.x, y: at.y };
  S.tray = null;
  renderGarden();
}
function tapTrayItem(where, lm, kind, key) {
  if (kind === 'specials') return toast(`${SPECIALS[key].name}: ${SPECIALS[key].does} Drag it onto a flower.`);
  if (kind === 'decor') { S.placing = { where: 'garden', kind: 'decor', key, x: 50, y: 40 }; S.tray = null; return renderGarden(); }
  if (where === 'secret') { S.placing = { where, kind: 'flower', key, x: 50, y: 40 }; S.tray = null; return secretGarden(lm); }
  S.placing = { where: 'garden', kind: 'flower', key, x: 50, y: 40 }; S.tray = null; renderGarden();
}

function plantInGarden(key, x, y) {
  if (!state.flowers[key]) return;
  state.flowers[key]--;
  state.garden.push({ id: 'g' + Date.now(), key, x, y, star: today(), planted: Date.now() });
  state.plantedTotal++;
  save(); renderGarden();
  toast(`Planted a ${FLOWERS[key].name}. It lives ${FLOWERS[key].days} day${FLOWERS[key].days > 1 ? 's' : ''} and has stars for you tomorrow.`);
}

// drag the furniture ghost around the plot (or tap the grass to move it)
function wireGhost(plot) {
  const ghost = $('#ghost', plot);
  const move = (e) => {
    const r = plot.getBoundingClientRect();
    S.placing.x = clamp(((e.clientX - r.left) / r.width) * 100, 6, 94);
    S.placing.y = clamp(((e.clientY - r.top) / r.height) * 100 + 8, 10, 100);
    ghost.style.left = S.placing.x + '%'; ghost.style.top = S.placing.y + '%';
  };
  let drag = false;
  ghost.addEventListener('pointerdown', (e) => { drag = true; ghost.setPointerCapture(e.pointerId); e.stopPropagation(); });
  ghost.addEventListener('pointermove', (e) => { if (drag) move(e); });
  ghost.addEventListener('pointerup', () => { drag = false; });
  plot.addEventListener('click', (e) => { if (!e.target.closest('.thing:not(.ghost)')) move(e); });
}
function placeDecor() {
  const p = S.placing;
  if (p.kind === 'flower') { S.placing = null; return plantInGarden(p.key, p.x, p.y); }
  if (!state.decor[p.key]) { S.placing = null; return renderGarden(); }
  state.decor[p.key]--;
  state.garden.push({ id: 'g' + Date.now(), key: p.key, x: p.x, y: p.y, decor: true });
  S.placing = null; save(); renderGarden();
  toast(`Placed the ${nameOf(p.key)}. Tap the pencil to move it or put it away.`);
}

// ----- special items -----
function useSpecial(key, g) {
  if (!g || !state.specials[key]) return;
  const F = FLOWERS[g.key];
  const wilted = isWilted(g);
  let msg;
  if (key === 'butterfly' || key === 'bee') {
    if (!wilted) return toast(`${SPECIALS[key].name}s help wilted flowers. This ${F.name.toLowerCase()} is still blooming!`);
    if (g.revived) return toast('This flower already had its extra harvest.');
    g.revived = 'ready';
    msg = `The ${SPECIALS[key].name.toLowerCase()} visited your wilted ${F.name.toLowerCase()}. Harvest it one more time!`;
  } else {
    if (wilted) return toast('This flower has wilted. Try a butterfly or bee instead.');
    if (key === 'sparkles') {
      if (g.star !== today()) return toast('This flower already has stars waiting. Collect them first!');
      g.star = '';
      msg = `Fairy dust! Your ${F.name.toLowerCase()} has more stars for you.`;
    } else if (key === 'fairy') {
      if (g.boost) return toast('A fairy is already helping this flower.');
      g.boost = 2;
      msg = `A fairy moved in. The ${F.name.toLowerCase()}'s next harvest gives double stars.`;
    } else if (key === 'mushroom') {
      const next = RARITY_ORDER[RARITY_ORDER.indexOf(F.rarity) + 1];
      if (!next) return toast(`The ${F.name.toLowerCase()} is already as rare as it gets!`);
      if (Math.random() < 0.5) {
        const options = Object.keys(FLOWERS).filter((k) => FLOWERS[k].rarity === next);
        const old = F.name;
        g.key = pick(options);
        g.planted = Date.now();
        msg = `Magic! Your ${old.toLowerCase()} turned into a ${FLOWERS[g.key].name.toLowerCase()}!`;
      } else msg = 'The mushroom fizzled. No change this time.';
    }
  }
  state.specials[key]--;
  save(); renderGarden(); toast(msg);
}

// ----- the garden screen -----
let statusTimer = null;
function renderGarden() {
  clearInterval(statusTimer);
  const v = $('#v-garden');
  const placing = S.placing && S.placing.where === 'garden';
  const editing = !!S.edit;
  const items = state.garden.slice().sort((a, b) => a.y - b.y);
  const thing = (g) => {
    const wilted = isWilted(g);
    const cls = `thing ${g.decor ? 'decor' : 'flower'} ${wilted ? 'wilted' : ''} ${editing ? 'editable' : ''} ${S.edit && S.edit.sel === g.id ? 'sel' : ''}`;
    return `<button class="${cls}" data-id="${g.id}" style="left:${g.x}%;top:${g.y}%" aria-label="${esc(nameOf(g.key))}${wilted ? ' (wilted)' : ''}">
      <img src="${img(wilted ? 'wilted' : g.key)}" alt="">
      ${g.boost && !wilted ? `<img class="helper" src="${img('fairy')}" alt="fairy helping">` : ''}
      ${g.revived === 'ready' ? `<img class="helper" src="${img('butterfly')}" alt="">` : ''}
      ${!editing && starReady(g) ? `<span class="star-pop"><img src="${img('star')}" alt="Collect stars"></span>` : ''}</button>`;
  };
  v.innerHTML = `
    <div class="scene ${editing ? 'editing' : ''}">
      <div class="ground"></div>
      <img class="tree" src="${img('tree')}" alt="">
      <img class="house" src="${img('house')}" alt="Your house">
      <img class="me" src="${img('woman')}" alt="You">
      <div class="garden-top">
        <span class="stars" id="stars">${ICON.star}${state.stars}</span>
        <span class="top-btns">
          ${editing || placing ? '' : `<button class="round-btn" id="shopBtn" aria-label="Shop">${ICON.store}</button>`}
          ${placing ? '' : `<button class="round-btn ${editing ? 'on' : ''}" id="editBtn" aria-label="${editing ? 'Editing furniture' : 'Move furniture'}">${ICON.pencil}</button>`}
        </span>
      </div>
      ${editing ? '<p class="edit-note">Drag flowers and furniture to move them.<br>Tap furniture to put it back in your bag.</p>' : ''}
      <div class="plot" id="plot">
        ${items.map(thing).join('')}
        ${placing ? `<div class="thing ${S.placing.kind === 'flower' ? 'flower' : 'decor'} ghost sel" id="ghost" style="left:${S.placing.x}%;top:${S.placing.y}%"><img src="${img(S.placing.key)}" alt=""></div>` : ''}
      </div>
      ${placing || editing
        ? `${editing ? `<div class="away-bar" id="awayBar" hidden><button class="btn sm yellow" id="putAway">${ICON.bag}Put away</button></div>` : ''}<div class="place-bar"><button class="btn sm pink" id="placeCancel">${ICON.x}Cancel</button><button class="btn sm" id="placeOk">${ICON.check}Confirm</button></div>`
        : trayHtml('garden')}
    </div>`;
  $('#shopBtn')?.addEventListener('click', shopSheet);
  $('#editBtn')?.addEventListener('click', () => {
    if (S.edit) return cancelEdit();
    const orig = {};
    state.garden.forEach((g) => { orig[g.id] = { x: g.x, y: g.y }; });
    if (!state.garden.length) return toast('Your garden is empty. Plant a flower first!');
    S.edit = { sel: null, orig, away: [] }; S.tray = null; S.statusFor = null;
    renderGarden();
  });
  $('#placeCancel')?.addEventListener('click', () => (placing ? (S.placing = null, renderGarden()) : cancelEdit()));
  $('#placeOk')?.addEventListener('click', () => {
    if (placing) return placeDecor();
    S.edit = null; save(); renderGarden(); toast('Garden saved.');
  });
  if (placing) wireGhost($('#plot'));
  if (editing) wireEdit($('#plot'));
  else if (!placing) {
    $('#plot').addEventListener('click', (e) => {
      const b = e.target.closest('.thing[data-id]');
      if (!b) { S.statusFor = null; $('#plot .fl-status')?.remove(); return; }
      tapGardenThing(state.garden.find((x) => x.id === b.dataset.id), b);
    });
    wireTray('garden');
  }
  if (S.statusFor) { const el = $(`#plot .thing[data-id="${S.statusFor}"]`); if (el) showStatus(state.garden.find((g) => g.id === S.statusFor), el); }
}
function cancelEdit() {
  // bring back anything put away, and undo every move
  for (const g of S.edit.away) { state.garden.push(g); state.decor[g.key]--; }
  for (const g of state.garden) if (S.edit.orig[g.id]) Object.assign(g, S.edit.orig[g.id]);
  S.edit = null; renderGarden();
}
// edit mode: tap to select, drag to move. Selected furniture can go back in your bag.
function wireEdit(plot) {
  let drag = null;
  const awayBar = $('#awayBar');
  plot.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.thing[data-id]');
    if (!b) return;
    S.edit.sel = b.dataset.id;
    plot.querySelectorAll('.thing.sel').forEach((x) => x.classList.remove('sel'));
    b.classList.add('sel');
    drag = { el: b, g: state.garden.find((g) => g.id === b.dataset.id) };
    awayBar.hidden = !drag.g.decor;
    plot.setPointerCapture(e.pointerId);
  });
  $('#putAway').addEventListener('click', () => {
    const g = state.garden.find((x) => x.id === S.edit.sel);
    if (!g || !g.decor) return;
    state.garden = state.garden.filter((x) => x !== g);
    state.decor[g.key] = (state.decor[g.key] || 0) + 1;
    S.edit.away.push(g); S.edit.sel = null;
    renderGarden();
    toast(`The ${nameOf(g.key).toLowerCase()} is back in your bag.`);
  });
  plot.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const r = plot.getBoundingClientRect();
    drag.g.x = clamp(((e.clientX - r.left) / r.width) * 100, 6, 94);
    drag.g.y = clamp(((e.clientY - r.top) / r.height) * 100 + 8, 10, 100);
    drag.el.style.left = drag.g.x + '%'; drag.el.style.top = drag.g.y + '%';
  });
  plot.addEventListener('pointerup', () => { drag = null; });
}

function tapGardenThing(g, el) {
  if (g.decor) return toast(`Your ${nameOf(g.key).toLowerCase()} looks lovely. Tap the pencil to move it or put it away.`);
  const harvesting = starReady(g);
  if (harvesting) {
    const n = FLOWERS[g.key].stars * (g.boost || 1) * mult();
    const last = isWilted(g);
    if (last) g.revived = 'used'; else g.star = today();
    g.boost = 0;
    state.stars += n; save();
    el.classList.add('collected-star');
    const st = $('#stars'); st.innerHTML = ICON.star + state.stars; st.classList.remove('bump'); void st.offsetWidth; st.classList.add('bump');
    toast(`+${n} star${n > 1 ? 's' : ''}${last ? ' — its last harvest!' : ''}`);
    setTimeout(() => { el.querySelector('.star-pop')?.remove(); el.querySelectorAll('.helper').forEach((h) => h.remove()); }, 700);
  }
  if (isWilted(g)) {
    if (harvesting) return;
    state.garden = state.garden.filter((x) => x.id !== g.id);
    save(); renderGarden();
    return toast(`Your wilted ${FLOWERS[g.key].name.toLowerCase()} was cleared away.`);
  }
  S.statusFor = g.id;
  showStatus(g, el);
}
// little card under a flower: how long until it wilts
function showStatus(g, el) {
  clearInterval(statusTimer);
  $('#plot .fl-status')?.remove();
  if (isWilted(g)) return;
  const box = document.createElement('div');
  box.className = 'fl-status';
  box.style.left = el.style.left; box.style.top = el.style.top;
  const life = FLOWERS[g.key].days * DAY;
  const tick = () => {
    const left = wiltsAt(g) - Date.now();
    if (left <= 0) { clearInterval(statusTimer); S.statusFor = null; return renderGarden(); }
    box.innerHTML = `<div class="mini-bar"><i style="width:${(left / life) * 100}%"></i></div><p>wilts in ${hms(left)}</p>`;
  };
  tick();
  el.after(box);
  statusTimer = setInterval(tick, 1000);
}
// ============ 10. friends + community ============
function podium(rows, title, kind) {
  const me = rows.find((r) => r.me);
  const top = rows.filter((r) => r.rank <= 3);
  const byRank = (n) => top.find((r) => r.rank === n);
  const cell = (r, cls) => r ? `<button class="pod ${cls} ${r.me ? 'me' : ''}" data-user="${esc(r.user)}">
      ${r.rank === 1 ? `<img class="crown" src="${img('crown')}" alt="">` : `<img class="medal" src="${img(r.rank === 2 ? 'medal2' : 'medal3')}" alt="">`}
      ${avatarFor(r.user)}<span class="u">${esc(r.user)}</span></button>` : '<span></span>';
  const meCell = me.rank > 3
    ? `<button class="pod me" data-user="${esc(me.user)}"><span class="num">${me.rank}</span>${avatarFor(me.user)}<span class="u">${esc(me.user)}</span></button>` : '<span></span>';
  return `<section class="card-w podium-card"><h2 class="h2">${title}</h2>
    <div class="podium">${cell(byRank(2), 'second')}${cell(byRank(1), 'first')}${cell(byRank(3), 'third')}${meCell}</div>
    <button class="btn sm" data-more="${kind}" style="margin-top:16px">See More</button></section>`;
}
// Tabs stay put: Friends on the left, Local Community on the right.
function tabsHtml() {
  return `<div class="tabs" role="tablist">
    <button class="tab ${S.friendsTab === 'friends' ? 'on' : ''}" role="tab" aria-selected="${S.friendsTab === 'friends'}" data-ftab="friends">Friends</button>
    <button class="tab ${S.friendsTab === 'community' ? 'on' : ''}" role="tab" aria-selected="${S.friendsTab === 'community'}" data-ftab="community">Local Community</button></div>`;
}
function renderFriends() {
  const v = $('#v-friends');
  if (S.friendsView === 'profile') return renderProfile(S.profileUser, v, () => { S.friendsView = 'main'; renderFriends(); });
  let body = '';
  if (S.friendsTab === 'friends' && S.friendsView === 'add') {
    const recs = RECOMMENDED.filter((u) => PEOPLE[u]);
    body = `
      <section class="panel peach"><p class="h3">Add Friend by Code</p>
        <form class="field" id="codeForm"><input id="codeIn" maxlength="6" autocomplete="off" placeholder="Enter a 6-letter code" aria-label="Friend code"><button aria-label="Add friend">${ICON.arrowR}</button></form>
        <p class="err" id="codeErr"></p></section>
      <section class="panel rose"><p class="h3">Share &amp; Invite</p>
        <div class="me-card">${avatarFor(state.handle)}<span style="flex:1"><b class="h3" style="display:block">${esc(state.name)}</b><span>@${esc(state.handle)}</span></span><span class="code">${state.code}</span><button class="share" id="shareBtn" aria-label="Share your code">${ICON.share}</button></div></section>
      <section class="panel cream"><p class="h3">Recommended</p>
        ${recs.map((u) => { const on = state.friends.includes(u), req = isRequested(u); return `<div class="person"><button data-user="${u}" class="person-link">${avatarFor(u)}<span class="who"><b>${u}</b><span>${esc(PEOPLE[u].note || '')}</span></span></button><span class="lv">lvl ${PEOPLE[u].level}</span>${req ? '<span class="following requested">Requested</span>' : `<button class="add ${on ? 'done' : ''}" data-add="${u}" aria-label="${on ? 'Already friends' : 'Send friend request to ' + u}" ${on ? 'disabled' : ''}>${on ? `<img src="${img('glowstar')}" alt="" style="width:26px">` : ICON.userPlus}</button>`}</div>`; }).join('')}
      </section>`;
  } else if (S.friendsTab === 'friends') {
    const acts = FRIEND_ACTIVITY.filter((a) => state.friends.includes(a.user) || a.user === 'julia582');
    body = `
      <div class="btn-row"><button class="pill-btn" id="addFriendBtn">Add friend ${ICON.userPlus}</button><button class="pill-btn" id="partyBtn">${S.party ? 'Your Collect Party' : 'Start Collect Party'} ${ICON.balloon}</button></div>
      ${podium(friendsBoard(), 'Your Friends Leaderboard', 'friends')}
      <h2 class="section-title">Your Friends' Recent Activities</h2>
      ${acts.map((a) => `<article class="card-w activity">
        <button class="act-head" data-user="${a.user}" style="text-align:left">${avatarFor(a.user)}<span class="who">${esc(a.user)}</span><span class="lv">lvl ${PEOPLE[a.user].level}</span></button>
        <p>${esc(a.text)}</p>
        ${a.photo ? `<div class="act-photo"><img class="ph" src="${a.photo}" alt=""><span class="stamp"><img src="${img(a.stamp)}" alt=""></span></div>` : `<div class="act-emoji"><img src="${img(a.stamp)}" alt=""></div>`}
        <p class="when">${esc(a.when)}</p></article>`).join('')}`;
  } else {
    const meets = MEETUPS.filter((m) => !m.group || state.groups.length);
    body = `
      <div class="btn-row"><button class="pill-btn" id="joinGroupBtn">Join Community Group ${ICON.people}</button><button class="pill-btn" id="partyBtn">${S.party ? 'Your Collect Party' : 'Start Collect Party'} ${ICON.balloon}</button></div>
      ${state.groups.length ? `<div>${state.groups.map((g) => `<span class="group-chip">${ICON.people.replace('<svg', '<svg style="width:16px;height:16px;color:var(--gold)"')}${esc(g)}</span>`).join(' ')}</div>` : ''}
      ${podium(localBoard(), 'Local Leaderboard', 'local')}
      <h2 class="section-title">Community Meet Ups</h2>
      ${meets.map((m) => { const r = state.rsvp[m.id]; return `<button class="card-w meetup" data-meet="${m.id}" style="display:block;width:100%;text-align:left">
        <div class="em">${m.emojis.map((e) => `<img src="${img(e)}" alt="">`).join('')}</div>
        <p class="t">${esc(m.title)}${r ? `<span class="going">${r === 'going' ? 'Going' : 'Interested'}</span>` : ''}</p>
        <p class="d">${esc(m.when)} · ${esc(m.where)}</p>
        <p class="n">${m.going + (r === 'going' ? 1 : 0)} going · ${m.interested + (r === 'interested' ? 1 : 0)} interested${m.group ? ' · group members' : ''}</p></button>`; }).join('')}`;
  }
  v.innerHTML = tabsHtml() + body;

  v.querySelectorAll('[data-ftab]').forEach((b) => b.addEventListener('click', () => { S.friendsTab = b.dataset.ftab; S.friendsView = 'main'; renderFriends(); v.scrollTop = 0; }));
  wireUserLinks(v);
  v.querySelectorAll('[data-more]').forEach((b) => b.addEventListener('click', () => seeMoreSheet(b.dataset.more)));
  v.querySelectorAll('[data-meet]').forEach((b) => b.addEventListener('click', () => meetupSheet(b.dataset.meet)));
  v.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => addFriend(b.dataset.add)));
  $('#addFriendBtn', v)?.addEventListener('click', () => { S.friendsView = 'add'; renderFriends(); v.scrollTop = 0; });
  $('#partyBtn', v)?.addEventListener('click', partySheet);
  $('#joinGroupBtn', v)?.addEventListener('click', groupSheet);
  $('#shareBtn', v)?.addEventListener('click', shareCode);
  $('#codeForm', v)?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = $('#codeIn').value.trim().toUpperCase();
    const err = $('#codeErr');
    if (code.length !== 6) return (err.textContent = 'Friend codes are 6 letters or numbers, like JULIA5.');
    if (code === state.code) return (err.textContent = 'That\'s your own code. Share it with a friend instead!');
    const user = Object.keys(PEOPLE).find((u) => PEOPLE[u].code === code);
    if (!user) return (err.textContent = 'No one has that code yet. Check the spelling and try again.');
    if (state.friends.includes(user)) return (err.textContent = `You're already friends with ${user}.`);
    if (isRequested(user)) return (err.textContent = `You already sent ${user} a friend request.`);
    addFriend(user);
  });
}

// Any name or picture with data-user opens that person's profile.
function wireUserLinks(root) {
  root.querySelectorAll('[data-user]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); openProfile(b.dataset.user); }));
}
// From a full-screen moment (rewards, landmark, secret garden) the profile slides over it,
// and Back returns you to where you were. Otherwise it opens in the Friends tab.
const peekEl = $('#peek');
function openProfile(user) {
  if (!PEOPLE[user] && user !== state.handle) return;
  closeSheet();
  if (!flowEl.hidden) {
    peekEl.hidden = false; peekEl.scrollTop = 0;
    return renderProfile(user, peekEl, closePeek);
  }
  if (user === state.handle) return setTab('profile');
  S.profileUser = user; S.friendsView = 'profile';
  setTab('friends');
  $('#v-friends').scrollTop = 0;
}
function closePeek() { peekEl.hidden = true; peekEl.innerHTML = ''; }

// Following someone sends a friend request. They have to accept before you're friends.
// In this prototype they accept a few seconds later.
const isRequested = (u) => !!state.requests[u];
function addFriend(user, after) {
  if (state.friends.includes(user) || isRequested(user)) return;
  state.requests[user] = Date.now();
  save();
  openSheet(`
    <div class="new-friend">
      <div class="burst">${avatarFor(user, 'lg')}</div>
      <h2 class="h1">Friend request sent</h2>
      <p class="lead">${esc(user)} needs to accept before you're friends. We'll let you know!</p>
      <div class="sheet-actions"><button class="btn" data-act="ok">Okay</button></div>
    </div>`, { ok: () => { closeSheet(); after ? after() : refreshPeople(user); } });
  setTimeout(() => acceptRequest(user), 4000);
}
function acceptRequest(user) {
  if (!isRequested(user)) return;
  delete state.requests[user];
  if (!state.friends.includes(user)) state.friends.push(user);
  if (!PEOPLE[user].weekXp) PEOPLE[user].weekXp = 90;
  state.friendship[user] = state.friendship[user] || { pts: 0, lastGift: '', since: Date.now() };
  addActivity(`Became friends with ${user}.`, { stamp: 'heart' });
  save();
  refreshPeople(user);
  if (!sheetEl.hidden || !flowEl.hidden) return toast(`${user} accepted your friend request!`);
  const spots = [[-6, 10], [88, 0], [-10, 64], [92, 60], [40, -12]];
  openSheet(`
    <div class="new-friend">
      <div class="burst">${spots.map(([x, y], i) => `<img src="${img(['party', 'sparkles', 'cherry', 'glowstar', 'balloon'][i])}" alt="" style="left:${x}%;top:${y}%">`).join('')}${avatarPic('lg friend')}</div>
      <h2 class="h1">New friend!</h2>
      <p class="lead">${esc(user)} accepted your friend request. You'll see them on your leaderboard and can send them gifts.</p>
      <div class="sheet-actions"><button class="btn" data-act="ok">Yay!</button></div>
    </div>`, { ok: closeSheet });
}
// redraw whatever screen is showing this person
function refreshPeople(user) {
  if (!peekEl.hidden) return renderProfile(user, peekEl, closePeek);
  if (S.tab === 'friends') renderFriends();
}
async function shareCode() {
  const text = `Add me on Garden of People! My friend code is ${state.code}.`;
  try { if (navigator.share) { await navigator.share({ title: 'Garden of People', text }); return; } } catch { /* fall through to copy */ }
  try { await navigator.clipboard.writeText(text); toast('Invite copied. Paste it to a friend!'); } catch { toast(`Your code is ${state.code}`); }
}

// ============ 11. profile ============
const badgeCount = () => Object.keys(state.achievements).length;
function renderProfile(user, into, onBack) {
  const v = into || $('#v-profile');
  const isMe = !user || user === state.handle;
  if (isMe) user = state.handle;
  const P = isMe ? null : PEOPLE[user];
  const isFriend = !isMe && state.friends.includes(user);
  const lvl = isMe ? state.level : P.level;
  const xp = isMe ? state.xp : Math.round(P.weekXp * 0.6) % CONFIG.XP_PER_LEVEL;
  const stats = isMe ? [badgeCount(), state.flowersTotal, state.itemsTotal, state.landmarksTotal] : [P.badges || 0, P.flowers || 40, P.items || 10, P.landmarks || 12];
  const acts = isMe ? state.activity : FRIEND_ACTIVITY.filter((a) => a.user === user).map((a) => ({ date: a.when.split(',')[0], text: a.text, photo: a.photo, stamp: a.stamp }))
    .concat([{ date: 'Nov 30', text: 'Collected common sunflower on 3rd Ave / 14th Street.', stamp: 'sunflower' }]);
  const days = [];
  for (const a of acts) { let d = days.find((x) => x.date === a.date); if (!d) days.push(d = { date: a.date, list: [] }); if (d.list.length < 4) d.list.push(a); }
  const rank = isFriend ? (friendsBoard().find((r) => r.user === user) || {}).rank : null;
  const fs = isFriend ? friendInfo(user) : null;

  v.innerHTML = `
    ${onBack ? `<button class="back-btn" id="backBtn">${ICON.back}Back</button>` : ''}
    <header class="prof-head">
      ${avatarFor(user, 'lg')}
      <div class="nm"><h1 class="h1">${esc(isMe ? state.name : P.name)}<br>@${esc(user)}</h1><p class="joined">Joined in ${isMe ? state.joined : 2026}</p>
        ${fs ? `<p class="fr-level">${ICON.heart}Friendship level ${fs.level}</p>` : ''}</div>
      <div class="head-btns">
        ${isMe ? `<button class="round-btn" id="setBtn" aria-label="Settings">${ICON.gear}</button>` : ''}
        ${!isMe && !isFriend && !isRequested(user) ? `<button class="round-btn add-c" id="addBtn" aria-label="Send friend request">${ICON.userPlus}</button>` : ''}
        ${!isMe && !isFriend && isRequested(user) ? '<span class="following requested">Requested</span>' : ''}
        ${isFriend ? `<button class="round-btn gift-c" id="giftBtn" aria-label="Send a gift">${ICON.gift}</button>` : ''}
      </div>
    </header>
    ${isFriend ? `<div class="stats">
      <div class="stat"><div class="top"><img src="${img(rank === 1 ? 'crown' : rank === 2 ? 'medal2' : rank === 3 ? 'medal3' : 'trophy')}" alt="">${rank ? ordinal(rank) : '—'}</div><p class="l">leaderboard</p></div>
      <div class="stat"><div class="top"><img src="${img('heart')}" alt="">${fs.days}</div><p class="l">days as friends</p></div>
      <div class="stat"><div class="top"><img src="${img('party')}" alt="">${P.parties || 0}</div><p class="l">collect parties</p></div></div>` : ''}
    <div class="level">
      <div><p class="num">${lvl}</p><p class="lbl">Level</p></div>
      <div><div class="bar ${isMe ? '' : isFriend ? 'friend' : 'other'}"><i style="width:${(xp / CONFIG.XP_PER_LEVEL) * 100}%"></i></div><p class="bar-meta">${xp} / ${CONFIG.XP_PER_LEVEL}</p></div>
      ${isMe ? `<button class="go" id="lvlBtn" aria-label="See level rewards">${ICON.arrowR}</button>` : '<span></span>'}
    </div>
    <h2 class="section-title">Achievements</h2>
    <div class="stats four">
      <button class="stat" id="badgesBtn"><div class="top"><span style="color:#5C9E3C">${ICON.trophy}</span>${stats[0]}</div><p class="l">badges</p></button>
      <button class="stat" data-hist="flower"><div class="top"><span style="color:var(--pink)">${ICON.flower}</span>${stats[1]}</div><p class="l">flowers</p></button>
      <button class="stat" data-hist="item"><div class="top"><span style="color:var(--blue)">${ICON.bag}</span>${stats[2]}</div><p class="l">items</p></button>
      <button class="stat" data-hist="landmark"><div class="top"><span style="color:var(--gold)">${ICON.pin}</span>${stats[3]}</div><p class="l">landmarks</p></button>
    </div>
    ${isMe && state.rewardsBanner ? `<div class="unlock"><p class="h3">Unlock these rewards and more at level ${state.level + 1}!</p><button class="x" id="unlockX" aria-label="Hide">${ICON.x}</button>
      <div class="items"><span class="it"><img src="${img('mushroom')}" alt="Mushroom"><span>New!</span></span><span class="it"><img src="${img('fairy')}" alt="Fairy"><span>x3</span></span><span class="it"><img src="${img('butterfly')}" alt="Butterfly"><span>x10</span></span></div></div>` : ''}
    <h2 class="section-title">${isMe ? 'Your Recent Activities' : esc(P.name) + '\'s Recent Activities'}</h2>
    ${days.length ? days.map((d) => `<article class="card-w hist"><p class="dt">${esc(d.date)}</p>${d.list.map((a) => `<div class="ln"><p>${esc(a.text)}</p>${a.photo ? `<span class="mini"><img class="ph" src="${a.photo}" alt=""><img class="s" src="${img(a.stamp)}" alt=""></span>` : a.stamp ? `<img src="${img(a.stamp)}" alt="">` : ''}</div>`).join('')}</article>`).join('')
      : '<p class="muted">Nothing yet. Go collect a flower!</p>'}`;

  const again = () => renderProfile(user, v, onBack);
  $('#backBtn', v)?.addEventListener('click', onBack);
  $('#setBtn', v)?.addEventListener('click', settingsSheet);
  $('#lvlBtn', v)?.addEventListener('click', levelSheet);
  $('#badgesBtn', v)?.addEventListener('click', () => (isMe ? achievementsSheet() : toast(`${P.name} has earned ${stats[0]} badges.`)));
  v.querySelectorAll('[data-hist]').forEach((b, i) => b.addEventListener('click', () => (isMe ? historySheet(b.dataset.hist)
    : toast(`${P.name} has collected ${stats[i + 1]} ${b.dataset.hist}s.`))));
  $('#unlockX', v)?.addEventListener('click', () => { state.rewardsBanner = false; save(); again(); });
  $('#addBtn', v)?.addEventListener('click', () => addFriend(user, again));
  $('#giftBtn', v)?.addEventListener('click', () => giftSheet(user, again));
}

// ============ 12. pop-up cards ============
const sheetEl = $('#sheet');
function openSheet(html, actions = {}) {
  sheetEl.innerHTML = `<div class="sheet-card" role="dialog" aria-modal="true"><button class="sheet-x" data-act="close" aria-label="Close">${ICON.x}</button>${html}</div>`;
  sheetEl.hidden = false;
  sheetEl.onclick = (e) => {
    if (e.target === sheetEl) return closeSheet();
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'close') return closeSheet();
    actions[b.dataset.act] && actions[b.dataset.act](b, e);
  };
}
function closeSheet() { sheetEl.hidden = true; sheetEl.innerHTML = ''; }
const switchHtml = (id, on) => `<button class="switch" role="switch" aria-checked="${on}" data-act="${id}" aria-label="${id}"></button>`;

function mapSettingsSheet() {
  const open = S.landmarks.map((l) => [l, secretFor(l)]).filter(([, s]) => s);
  const why = MapView.kind === 'google' ? 'Google Maps is loaded with your key.' : `The practice map is showing because Google Maps couldn't load${MapView.why ? ` (${MapView.why})` : ''}.`;
  openSheet(`
    <h2 class="h2">Map settings</h2>
    <div class="opt"><span class="tx"><b>Use my location</b><span>Follows your phone's GPS. Needs https and permission.</span></span>${switchHtml('gps', state.gps)}</div>
    <div class="opt"><span class="tx"><b>Secret garden demo</b><span>Keeps two secret gardens open for the next hour.</span></span>${switchHtml('demo', S.secretDemo)}</div>
    <button class="opt" data-act="center" style="width:100%;text-align:left"><span class="tx"><b>Center on me</b><span>${state.gps ? 'Jump back to where you are' : 'Jump back to your avatar'}</span></span>${ICON.locate.replace('<svg', '<svg style="width:24px;height:24px"')}</button>
    <h3 class="section-title" style="font-size:15px">Secret gardens open now</h3>
    ${open.length ? open.map(([l, s]) => `<button class="opt" data-act="goto" data-id="${l.id}" style="width:100%;text-align:left"><img src="${img(l.icon)}" alt="" style="width:30px"><span class="tx"><b>${esc(l.name)}</b><span>Closes in ${Math.max(1, Math.round((s.closes - Date.now()) / 60000))} min</span></span></button>`).join('')
      : '<p class="muted" style="margin:0 6px">None right now. Each day a couple of landmarks open one for an hour.</p>'}
    <p class="muted" style="margin:16px 6px 0;font-size:11px">You can collect anything inside the dashed circle (${CONFIG.COLLECT_RANGE_M} m${state.gps && S.gpsAcc ? `, GPS accurate to about ${Math.round(S.gpsAcc)} m` : ''}). Landmarks are real places from OpenStreetMap. ${esc(why)}</p>`, {
    gps: (b) => { const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); setGps(on); },
    demo: (b) => { S.secretDemo = !S.secretDemo; b.setAttribute('aria-checked', S.secretDemo); renderMarkers(); },
    center: () => { closeSheet(); MapView.userMovedAt = 0; MapView.panTo(S.pos); },
    goto: (b) => { const l = S.landmarks.find((x) => x.id === b.dataset.id); closeSheet(); MapView.panTo(l); },
  });
}

function settingsSheet() {
  openSheet(`
    <h2 class="h2">Settings</h2>
    <div class="opt"><span class="tx"><b>Use my location</b><span>Walk in real life to move on the map</span></span>${switchHtml('gps', state.gps)}</div>
    <div class="opt"><span class="tx"><b>Friend code</b><span>Share it so friends can add you</span></span><span class="h3">${state.code}</span></div>
    <button class="opt" data-act="reset" style="width:100%;text-align:left"><span class="tx"><b style="color:#C2456D">Reset progress</b><span id="resetTx">Start over with the demo garden</span></span></button>`, {
    gps: (b) => { const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); setGps(on); },
    reset: (b) => {
      if (!b.dataset.sure) { b.dataset.sure = 1; $('#resetTx').textContent = 'Tap again to erase everything'; return; }
      state = freshSave(); save(); closeSheet(); renderProfile(); toast('Progress reset.');
    },
  });
}

function levelSheet() {
  const next = [['mushroom', 'Lucky Mushroom', 'New!'], ['fairy', 'Garden Fairy', 'x3'], ['butterfly', 'Butterflies', 'x10'], ['lotus', 'Lotus seeds', 'x1']];
  openSheet(`<h2 class="h2">Level ${state.level + 1} rewards</h2>
    <p class="lead">${CONFIG.XP_PER_LEVEL - state.xp} XP to go. Flowers give ${CONFIG.XP_FLOWER} XP, landmarks ${CONFIG.XP_LANDMARK}, secret garden planting ${CONFIG.XP_SECRET_PLANT * 2}. Collect parties double it all.</p>
    ${next.map(([k, n, c]) => `<div class="opt"><img src="${img(k)}" alt="" style="width:36px"><span class="tx"><b>${n}</b></span><span class="h3">${c}</span></div>`).join('')}`);
}

function shopSheet() {
  openSheet(`
    <h2 class="h2">Nook-ish Shop</h2>
    <p class="lead">You have <b>${state.stars}</b> stars. Collect more from your flowers each day.</p>
    <div class="shop">${Object.entries(SHOP).map(([k, it]) => `<button class="shop-it ${state.stars < it.price ? 'cant' : ''}" data-act="buy" data-key="${k}"><img src="${img(k)}" alt=""><b>${esc(it.name)}</b><span>${ICON.star}${it.price}</span></button>`).join('')}</div>`, {
    buy: (b) => {
      const k = b.dataset.key, it = SHOP[k];
      if (state.stars < it.price) return toast(`You need ${it.price - state.stars} more stars for the ${it.name.toLowerCase()}.`);
      state.stars -= it.price; state.decor[k] = (state.decor[k] || 0) + 1; save();
      closeSheet();
      S.placing = { where: 'garden', kind: 'decor', key: k, x: 50, y: 40 };
      S.statusFor = null;
      renderGarden();
      toast(`Bought the ${it.name}! Drag it where you like, then Confirm.`);
    },
  });
}

function seeMoreSheet(kind) {
  const rows = kind === 'local' ? localBoard() : friendsBoard();
  openSheet(`<h2 class="h2">${kind === 'local' ? 'Local Leaderboard' : 'Friends Leaderboard'}</h2>
    <p class="lead">${kind === 'local' ? 'Everyone collecting around Greenwich Village' : 'XP earned this week'}</p>
    <div class="board">${boardRows(rows)}</div>`, {});
  wireUserLinks(sheetEl);
}

function meetupSheet(id) {
  const m = MEETUPS.find((x) => x.id === id);
  const draw = () => {
    const r = state.rsvp[m.id];
    openSheet(`
      <div class="big-emojis">${m.emojis.map((e) => `<img src="${img(e)}" alt="">`).join('')}</div>
      <h2 class="h2">${esc(m.title)}</h2>
      <div class="kv"><span><b>When</b> · ${esc(m.when)}</span><span><b>Where</b> · ${esc(m.where)}</span><span><b>Who</b> · ${m.going + (r === 'going' ? 1 : 0)} going, ${m.interested + (r === 'interested' ? 1 : 0)} interested</span></div>
      <p style="margin:0 4px;font-size:13px">${esc(m.about)}</p>
      <div class="sheet-actions">
        <button class="btn ${r === 'going' ? 'yellow' : ''}" data-act="going">${r === 'going' ? 'You\'re going!' : 'RSVP — I\'m going'}</button>
        <button class="btn ghost sm" data-act="interested">${r === 'interested' ? 'Marked interested' : 'I\'m interested'}</button>
      </div>`, {
      going: () => { state.rsvp[m.id] = r === 'going' ? undefined : 'going'; save(); draw(); renderFriends(); if (state.rsvp[m.id]) toast('RSVP sent. See you there!'); },
      interested: () => { state.rsvp[m.id] = r === 'interested' ? undefined : 'interested'; save(); draw(); renderFriends(); },
    });
  };
  draw();
}

function groupSheet() {
  openSheet(`
    <h2 class="h2">Join a community group</h2>
    <p class="lead">Groups get their own meet ups. Try the code BLOOM1.</p>
    <form class="field" id="gCode"><input maxlength="6" placeholder="Group code" aria-label="Group code"><button aria-label="Join">${ICON.arrowR}</button></form>
    <p class="err" id="gErr"></p>
    <p class="h3" style="text-align:center;margin:10px 0">or make a new group</p>
    <form class="field" id="gNew"><input maxlength="28" placeholder="Group name" aria-label="New group name" style="text-transform:none;letter-spacing:0"><button aria-label="Create group">${ICON.arrowR}</button></form>`);
  const joined = (name) => {
    if (!state.groups.includes(name)) state.groups.push(name);
    save(); closeSheet(); S.friendsTab = 'community'; renderFriends();
    toast(`You joined ${name}. New group meet ups unlocked!`);
  };
  $('#gCode').addEventListener('submit', (e) => {
    e.preventDefault();
    const c = e.target[0].value.trim().toUpperCase();
    if (GROUP_CODES[c]) joined(GROUP_CODES[c]);
    else $('#gErr').textContent = 'That code doesn\'t match a group. Codes are 6 letters or numbers.';
  });
  $('#gNew').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = e.target[0].value.trim();
    if (n.length < 3) return ($('#gErr').textContent = 'Give your group a name with at least 3 letters.');
    joined(n);
  });
}

// ============ 13. party + gifts + achievements ============
// ----- collect party -----
// In a real app the friend confirms first. For this prototype they say yes right away.
function partySheet() {
  const code = S.party ? S.party.code : 'P' + Math.random().toString(36).slice(2, 7).toUpperCase();
  let query = '';
  const draw = () => {
    const q = query.toLowerCase();
    const pool = Object.keys(PEOPLE).filter((u) => !q || u.toLowerCase().includes(q) || PEOPLE[u].name.toLowerCase().includes(q));
    const list = q ? pool : pool.filter((u) => state.friends.includes(u));
    const inParty = (u) => S.party && S.party.with.includes(u);
    openSheet(`
      <h2 class="h2">${S.party ? 'Your collect party' : 'Start a collect party'}</h2>
      <p class="lead">Walk together and everyone gets double XP and stars.</p>
      <div class="me-card party-code"><img src="${img('party')}" alt="" style="width:40px"><span style="flex:1" class="h3">Party code</span><span class="code">${code}</span><button class="share" data-act="copy" aria-label="Copy party code">${ICON.copy}</button></div>
      <label class="field search-field">${ICON.search}<input id="pSearch" placeholder="Search for people" aria-label="Search for people" value="${esc(query)}" autocomplete="off"></label>
      <p class="list-label">${q ? 'Search results' : 'Your friends'}</p>
      ${list.length ? list.map((u) => `<div class="person"><button data-user="${u}" class="person-link">${avatarFor(u)}<span class="who"><b>${u}</b><span>${esc(PEOPLE[u].name)} · lvl ${PEOPLE[u].level}</span></span></button><button class="btn sm ${inParty(u) ? 'yellow' : 'ghost'}" data-act="inv" data-u="${u}" ${inParty(u) ? 'disabled' : ''}>${inParty(u) ? 'In party' : 'Invite'}</button></div>`).join('')
        : '<p class="muted" style="text-align:center">No one found with that name.</p>'}
      ${S.party ? '<div class="sheet-actions"><button class="btn ghost sm" data-act="leave">Leave party</button></div>' : ''}`, {
      copy: async () => { try { await navigator.clipboard.writeText(code); toast('Party code copied!'); } catch { toast(`Party code: ${code}`); } },
      inv: (b) => {
        const u = b.dataset.u;
        const first = !S.party;
        if (first) { S.party = { with: [], code }; state.partyTotal++; }
        S.party.with.push(u); save();
        toast(first ? `${u} said yes! Your party has started.` : `${u} joined the party!`);
        updateParty(); draw();
      },
      leave: () => { leaveParty(); closeSheet(); },
    });
    const inp = $('#pSearch');
    inp.addEventListener('input', () => { query = inp.value; draw(); const n = $('#pSearch'); n.focus(); n.setSelectionRange(query.length, query.length); });
    wireUserLinks(sheetEl);
  };
  draw();
}
function leaveParty() { S.party = null; updateParty(); toast('You left the collect party.'); }
function updateParty() {
  const ban = $('#partyBanner');
  const on = !!S.party;
  ban.hidden = !on; $('#mapChip').hidden = on;
  $('#partyFab').classList.toggle('on', on);
  if (MapView.kind) MapView.setBuddy(on);
  if (on) {
    const names = S.party.with.map((u) => PEOPLE[u].name);
    const who = names.length > 2 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names.join(' and ');
    ban.innerHTML = `<button class="exit-inline" id="partyExit" aria-label="Leave the collect party">${ICON.exit}</button><span>You are in a Collect Party with ${esc(who)}.</span>`;
    $('#partyExit').addEventListener('click', leaveParty);
  }
  if (S.tab === 'friends') renderFriends();
}

// ----- gifts + friendship -----
function friendInfo(u) {
  const f = state.friendship[u] || { pts: 0, lastGift: '' };
  let level = 0;
  CONFIG.FRIENDSHIP_LEVELS.forEach((need, i) => { if (f.pts >= need) level = i + 1; });
  const days = PEOPLE[u] && PEOPLE[u].since ? PEOPLE[u].since + Math.floor((Date.now() - S.startedAt) / DAY) : Math.max(1, Math.floor((Date.now() - (f.since || Date.now())) / DAY) + 1);
  return { ...f, level, days };
}
function giftSheet(user, after) {
  const fi = friendInfo(user);
  if (fi.lastGift === today()) return toast(`You already exchanged gifts with ${user} today. Try again tomorrow!`);
  const choices = [
    ...Object.keys(state.flowers).filter((k) => state.flowers[k] > 0).map((k) => ['flower', k, state.flowers[k]]),
    ...Object.keys(state.specials).filter((k) => state.specials[k] > 0).map((k) => ['special', k, state.specials[k]]),
  ];
  openSheet(`
    <h2 class="h2">Send ${esc(user)} a gift</h2>
    <p class="lead">You can exchange gifts once a day. Friendship level ${fi.level}: ${fi.level >= 4 ? 'rare flower bonus!' : fi.level >= 3 ? 'special item bonus' : fi.level >= 2 ? 'star bonus' : 'level up for bonus gifts'}.</p>
    ${choices.length ? `<div class="pick-grid">${choices.map(([t, k, n]) => `<button class="pick" data-act="send" data-t="${t}" data-key="${k}"><img src="${img(k)}" alt=""><b>${esc(nameOf(k))}</b><span>×${n}</span></button>`).join('')}</div>`
      : '<p class="muted" style="text-align:center">Nothing to give yet. Collect flowers or visit landmarks first!</p>'}`, {
    send: (b) => {
      const k = b.dataset.key, bag = b.dataset.t === 'flower' ? state.flowers : state.specials;
      bag[k]--;
      const f = state.friendship[user] = state.friendship[user] || { pts: 0, lastGift: '', since: Date.now() };
      f.pts++; f.lastGift = today();
      state.giftTotal++;
      // they send something back, plus bonuses that grow with friendship level
      const lvl = friendInfo(user).level;
      const back = weightedFlower();
      state.flowers[back] = (state.flowers[back] || 0) + 1;
      const got = [[back, FLOWERS[back].name]];
      if (lvl >= 2) { state.stars += 3; got.push(['star', '3 stars']); }
      if (lvl >= 3) { const sp = pick(Object.keys(SPECIALS)); giveSpecial(sp, 1, `gift from ${user}`); got.push([sp, SPECIALS[sp].name]); }
      if (lvl >= 4) { const rf = pick(['hyacinth', 'lotus']); state.flowers[rf] = (state.flowers[rf] || 0) + 1; got.push([rf, FLOWERS[rf].name]); }
      addActivity(`Exchanged gifts with ${user}.`, { stamp: 'gift' });
      save();
      openSheet(`<div class="box-open">
        <img class="box" src="${img('gift')}" alt="">
        <h2 class="h1">Gift sent!</h2>
        <p class="lead">${esc(user)} loved the ${esc(nameOf(k).toLowerCase())} and sent you:</p>
        <div class="got-list">${got.map(([ic, nm]) => `<span><img src="${img(ic)}" alt="">${esc(nm)}</span>`).join('')}</div>
        <p class="fr-level" style="justify-content:center">${ICON.heart}Friendship level ${lvl}</p>
        <div class="sheet-actions"><button class="btn" data-act="ok">Yay!</button></div></div>`, { ok: () => { closeSheet(); after && after(); } });
    },
  });
}

// ----- achievements -----
function statValue(a) { return a.stat === 'friendCount' ? state.friends.length : state[a.stat] || 0; }
function achievementsSheet() {
  const draw = () => openSheet(`
    <h2 class="h2">Achievements</h2>
    <p class="lead">${badgeCount()} badge${badgeCount() === 1 ? '' : 's'} earned. Finish challenges for special rewards.</p>
    ${ACHIEVEMENTS.map((a) => {
      const v = Math.min(statValue(a), a.goal), done = v >= a.goal, claimed = state.achievements[a.id];
      const r = a.reward;
      const rewardTx = r.stars ? `${r.stars} stars` : `${r.n} × ${nameOf(r.special || r.flower || r.decor)}`;
      return `<div class="ach ${claimed ? 'claimed' : ''}"><img src="${img(a.icon)}" alt="">
        <span class="tx"><b>${esc(a.name)}</b><span>${esc(a.text)} · reward: ${esc(rewardTx)}</span>
        <span class="mini-bar"><i style="width:${(v / a.goal) * 100}%"></i></span><span class="prog">${v} / ${a.goal}</span></span>
        ${claimed ? `<img class="badge-ic" src="${img('trophy')}" alt="Badge earned">` : done ? `<button class="btn sm" data-act="claim" data-id="${a.id}">Claim</button>` : ''}</div>`;
    }).join('')}`, {
    claim: (b) => {
      const a = ACHIEVEMENTS.find((x) => x.id === b.dataset.id), r = a.reward;
      if (r.stars) state.stars += r.stars;
      if (r.special) giveSpecial(r.special, r.n, `${a.name} badge`);
      if (r.flower) state.flowers[r.flower] = (state.flowers[r.flower] || 0) + r.n;
      if (r.decor) { state.decor[r.decor] = (state.decor[r.decor] || 0) + r.n; state.itemsTotal += r.n; logFind('item', r.decor, { n: r.n, from: `${a.name} badge` }); }
      state.achievements[a.id] = true;
      addActivity(`Earned the ${a.name} badge.`, { stamp: 'trophy' });
      save(); draw(); toast(`Badge earned: ${a.name}!`);
      if (S.tab === 'profile') renderProfile();
    },
  });
  draw();
}

// ----- history: flowers, items, landmarks you've collected -----
const HISTORY = {
  flower: { title: 'Flowers', total: 'flowersTotal', word: 'flower', kinds: () => Object.keys(FLOWERS), empty: 'No flowers yet. Go for a walk and find one!' },
  item: { title: 'Items', total: 'itemsTotal', word: 'item', kinds: () => [...Object.keys(SPECIALS), ...Object.keys(RARE_ITEMS)], empty: 'No items yet. Visit a landmark or a secret garden!' },
  landmark: { title: 'Landmarks', total: 'landmarksTotal', word: 'landmark', empty: 'No landmarks yet. Look for signposts on the map!' },
};
function historySheet(type) {
  const H = HISTORY[type];
  const list = state.history.filter((h) => h.type === type);
  const total = state[H.total];
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  // collection grid: every kind you can find, greyed out until you find one
  let grid;
  if (type === 'landmark') {
    const places = [];
    for (const h of list) { const p = places.find((x) => x.name === h.name); if (p) p.n++; else places.push({ key: h.key, name: h.name, n: 1 }); }
    grid = places.map((p) => `<div class="pick"><img src="${img(p.key)}" alt=""><b>${esc(p.name)}</b><span>${p.n === 1 ? '1 visit' : `${p.n} visits`}</span></div>`).join('');
  } else {
    grid = H.kinds().map((k) => {
      const n = list.filter((h) => h.key === k).reduce((s, h) => s + (h.n || 1), 0);
      const sub = type === 'flower' ? FLOWERS[k].rarity : RARE_ITEMS[k] ? 'surprise box' : 'special';
      return n ? `<div class="pick"><img src="${img(k)}" alt=""><b>${esc(nameOf(k))}</b><span>${sub} · ×${n}</span></div>`
        : `<div class="pick locked"><img src="${img(k)}" alt=""><b>???</b><span>not found yet</span></div>`;
    }).join('');
  }

  // dated list, newest first
  const days = [];
  for (const h of list) { let d = days.find((x) => x.date === h.date); if (!d) days.push(d = { date: h.date, list: [] }); d.list.push(h); }
  const line = (h) => {
    const name = h.name || nameOf(h.key);
    const what = `<b>${h.n > 1 ? `${h.n} × ` : ''}${esc(name)}</b>${h.isNew ? ' · first visit!' : ''}${h.from ? `<br><span class="muted">${esc(h.from)}</span>` : ''}`;
    const pic = h.photo ? `<span class="mini"><img class="ph" src="${h.photo}" alt=""><img class="s" src="${img(h.key)}" alt=""></span>` : `<img src="${img(h.key)}" alt="">`;
    return `<div class="ln"><p>${what}</p>${pic}</div>`;
  };
  const logged = list.reduce((s, h) => s + (h.n || 1), 0);
  const earlier = total - logged;

  openSheet(`
    <h2 class="h2">${H.title}</h2>
    <p class="lead">${plural(total, H.word)} collected. Here's everything you've found.</p>
    ${grid ? `<h3 class="h3 hist-sub">${type === 'landmark' ? 'Places you\'ve been' : 'Collection'}</h3><div class="pick-grid">${grid}</div>` : ''}
    <h3 class="h3 hist-sub">History</h3>
    ${days.length ? days.map((d) => `<article class="card-w hist"><p class="dt">${esc(d.date)}</p>${d.list.map(line).join('')}</article>`).join('')
      : `<p class="muted hist-more">${H.empty}</p>`}
    ${earlier > 0 ? `<p class="muted hist-more">+ ${plural(earlier, H.word)} from before your history started</p>` : ''}`);
}

// ============ 14. start ============
topUpFlowers();
MapView.start($('#map'), S.pos, tapMap, (kind, why) => {
  MapView.why = why;
  MapView.setAvatar(S.pos, false, false);
  MapView.setBuddy(!!S.party);
  renderMarkers();
  updateChip();
  if (state.gps) setGps(true);
  else refreshLandmarks(); // with GPS on, we look once we know where you are
});
updateChip();
setTab('map');
Object.keys(state.requests).forEach((u, i) => setTimeout(() => acceptRequest(u), 4000 + i * 1500));
// refresh secret garden sparkles now and then
setInterval(() => { if (S.tab === 'map' && flowEl.hidden) renderMarkers(); }, 20000);

}
