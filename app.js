// Garden of People — the whole app.
// Plain JavaScript, no build step. Read top to bottom:
//   1. helpers + icons   2. saved state   3. tabs   4. map + walking
//   5. collect flower    6. collect landmark   7. secret garden   8. reward summary
//   9. garden           10. friends + community   11. profile   12. pop-up cards   13. start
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

const sv = (inner, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`;
function flowerPath() {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180, s = 36 * Math.PI / 180, r = 4.4, R = 12.5;
    const p = (ang, rad) => `${(12 + Math.cos(ang) * rad).toFixed(2)} ${(12 + Math.sin(ang) * rad).toFixed(2)}`;
    d += (i ? '' : `M${p(a - s, r)} `) + `C${p(a - s * 1.25, R)} ${p(a + s * 1.25, R)} ${p(a + s, r)} `;
  }
  return d + 'Z';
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
  flower: sv(`<path d="${flowerPath()}"/><circle cx="12" cy="12" r="2.6"/>`),
  home: sv('<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M12 17.6s-3.3-1.9-3.3-4.1a1.75 1.75 0 0 1 3.3-.8 1.75 1.75 0 0 1 3.3.8c0 2.2-3.3 4.1-3.3 4.1z"/>'),
  people: sv('<circle cx="12" cy="7.5" r="3"/><path d="M6.5 20v-1.2a5.5 5.5 0 0 1 11 0V20"/><circle cx="5" cy="9.3" r="2.2"/><path d="M1.5 18.6v-.6a3.8 3.8 0 0 1 4.4-3.7"/><circle cx="19" cy="9.3" r="2.2"/><path d="M22.5 18.6v-.6a3.8 3.8 0 0 0-4.4-3.7"/>'),
  person: sv('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5v-.8a7.5 7.5 0 0 1 15 0v.8"/>'),
  sliders: sv('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  store: sv('<path d="M3.5 9 5 4h14l1.5 5"/><path d="M3.5 9h17v1a2.8 2.8 0 0 1-5.7 0 2.8 2.8 0 0 1-5.6 0 2.8 2.8 0 0 1-5.7 0z"/><path d="M5 13v7h14v-7M10 20v-4h4v4"/>'),
  gear: sv(`<path d="${cogPath()}"/><circle cx="12" cy="12" r="3"/>`),
  exit: sv('<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4M19 12H9"/>'),
  share: sv('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1"/>'),
  userPlus: sv('<circle cx="9.5" cy="8" r="4"/><path d="M2.5 20.5v-.8A7 7 0 0 1 13 13.6"/><path d="M18.5 14v7M15 17.5h7"/>'),
  arrowR: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  locate: sv('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  star: sv('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'),
  bag: sv('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18"/>'),
  pin: sv('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  balloon: sv('<path d="M12 3a6 6 0 0 1 6 6c0 4-3.4 7-6 7s-6-3-6-7a6 6 0 0 1 6-6z"/><path d="M11 18h2l-1-2zM12 18c0 1.6-1.6 2-1.6 3.5"/>'),
  chair: sv('<path d="M7 3h10v9H7zM5 12h14v3H5zM7 15v6M17 15v6"/>'),
};
const avatarPic = (cls = '') => `<span class="avatar-pic ${cls}">${sv('<circle cx="12" cy="8" r="4.2" fill="currentColor" stroke="none"/><path d="M3.5 22a8.5 7 0 0 1 17 0z" fill="currentColor" stroke="none"/>')}</span>`;

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ============ 2. saved state ============
const SAVE_KEY = 'garden-of-people-v1';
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
  landmarks: LANDMARKS.map((l) => ({ ...l })),
  moved: false,
  startedAt: Date.now(),
  secretDemo: CONFIG.SECRET_GARDEN_DEMO,
  gpsWatch: null,
  gpsFirstFix: false,
  placing: null,     // { where:'garden'|'secret', kind, key, x, y }
  tray: null,        // 'flowers' | 'decor' | null
  friendsTab: 'friends',
  friendsView: 'main',
  profileUser: null,
  lastRank: null,
  flowerId: 0,
};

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

// ============ 3. tabs ============
const RENDER = { map: () => renderMarkers(), garden: renderGarden, friends: renderFriends, profile: renderProfile };
function setTab(t) {
  S.tab = t;
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'v-' + t));
  document.querySelectorAll('.footer button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
  if (t !== 'garden') { S.placing = null; S.tray = null; }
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

function secretFor(lm) {
  const now = Date.now();
  if (S.secretDemo) {
    if (lm.id !== 'wsp' && lm.id !== 'cube') return null;
    const closes = S.startedAt + 15 * 60 * 1000;
    return now < closes ? { closes } : null;
  }
  // deterministic "today" roll per landmark
  let h = 0; for (const c of lm.id + today()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  if ((h % 1000) / 1000 >= CONFIG.SECRET_GARDEN_CHANCE) return null;
  const d = new Date();
  for (const hr of CONFIG.SECRET_GARDEN_HOURS) {
    const open = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hr).getTime();
    const closes = open + CONFIG.SECRET_GARDEN_MINUTES_OPEN * 60000;
    if (now >= open && now < closes) return { closes };
  }
  return null;
}

function renderMarkers() {
  const list = [];
  for (const f of S.flowers) {
    list.push({ id: f.id, lat: f.lat, lng: f.lng, cls: 'mk-flower', label: FLOWERS[f.key].name,
      html: `<span class="mk-in"><img src="${img(f.key)}" alt=""></span>`, onTap: () => tapThing({ type: 'flower', f }) });
  }
  for (const lm of S.landmarks) {
    const sec = secretFor(lm), done = state.collected[lm.id] === today();
    list.push({ id: 'lm-' + lm.id, lat: lm.lat, lng: lm.lng, label: lm.name,
      cls: `mk-landmark ${sec ? 'secret' : ''} ${done ? 'done' : ''}`,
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
function tapThing(thing) {
  const where = thing.f || thing.lm;
  if (state.gps) {
    const d = Geo.meters(S.pos, where);
    if (d > CONFIG.COLLECT_RANGE_M) return toast(`Walk about ${Math.round(d - CONFIG.COLLECT_RANGE_M + 5)} m closer to collect.`);
    return arrive(thing);
  }
  walkTo({ lat: where.lat, lng: where.lng }, thing);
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
    if (!S.gpsFirstFix) {
      S.gpsFirstFix = true;
      // far from the demo landmarks? bring them along so you can test anywhere
      const nearest = Math.min(...LANDMARKS.map((l) => Geo.meters(l, me)));
      S.landmarks = LANDMARKS.map((l) => (nearest > CONFIG.LANDMARKS_FOLLOW_ME_FROM_M
        ? { ...l, lat: me.lat + (l.lat - CONFIG.START.lat), lng: me.lng + (l.lng - CONFIG.START.lng) } : { ...l }));
      if (nearest > CONFIG.LANDMARKS_FOLLOW_ME_FROM_M) toast('Landmarks moved near you for testing.');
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
    topUpFlowers(); renderMarkers(); updateChip();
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
$('#recenterBtn').addEventListener('click', () => { MapView.userMovedAt = 0; MapView.panTo(S.pos); });
$('#mapSettingsBtn').addEventListener('click', mapSettingsSheet);

// ============ full-screen flow helpers ============
const flowEl = $('#flow');
let flowCleanup = null;
function showFlow(html, cls = '') {
  if (flowCleanup) { flowCleanup(); flowCleanup = null; }
  flowEl.className = cls;
  flowEl.innerHTML = html;
  flowEl.hidden = false;
  $('#app').classList.add('hide-footer');
}
function closeFlow() {
  if (flowCleanup) { flowCleanup(); flowCleanup = null; }
  flowEl.hidden = true; flowEl.innerHTML = '';
  $('#app').classList.remove('hide-footer');
  RENDER[S.tab]();
}

// ============ 5. collect a flower ============
let motionAsked = false;
async function askMotion() {
  if (motionAsked) return;
  motionAsked = true;
  try { if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) await DeviceMotionEvent.requestPermission(); } catch { /* tap still works */ }
}
function flowerShake(f) {
  const need = 6;
  let count = 0, last = 0, done = false;
  const F = FLOWERS[f.key];
  showFlow(`
    <p class="flow-top" id="shakeText">Shake your phone to uncover the flower!</p>
    <div class="flow-center"><img class="shake-flower" id="sf" src="${img(f.key)}" alt="A hidden flower" style="filter: blur(16px) saturate(.6); opacity:.75"></div>
    <div class="flow-bottom">
      <div class="shake-dots">${'<i></i>'.repeat(need)}</div>
      <button class="btn yellow" id="shakeBtn">Shake!</button>
      <button class="h3 muted" id="shakeLater">Leave it for now</button>
    </div>`);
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
  flowCleanup = () => window.removeEventListener('devicemotion', onMotion);
  $('#shakeBtn').addEventListener('click', () => { askMotion(); shake(); });
  $('#shakeLater').addEventListener('click', closeFlow);
  void F;
}

function petals(keyList, n = 14) {
  let h = '';
  for (let i = 0; i < n; i++) {
    h += `<img class="petal" src="${img(pick(keyList))}" alt="" style="left:${rand(-4, 96).toFixed(0)}%; width:${rand(20, 36).toFixed(0)}px; animation-duration:${rand(3.5, 6.5).toFixed(1)}s; animation-delay:${rand(0, 2.5).toFixed(1)}s">`;
  }
  return h;
}
function flowerGot(f) {
  const F = FLOWERS[f.key];
  showFlow(`
    <div class="got" id="got" role="button" tabindex="0" aria-label="Continue">
      ${petals([f.key, 'cherry', 'blossom'])}
      <span class="outlined w1">You've</span>
      <span class="outlined w2">got a</span>
      <img class="big" src="${img(f.key)}" alt="">
      <span class="outlined name">${esc(F.name)}!</span>
      <div class="flow-bottom"><p class="h3">${F.rarity === 'common' ? 'A common flower' : F.rarity === 'rare' ? 'A rare flower!' : 'An uncommon flower'} · means ${esc(F.meaning)}</p><button class="btn" id="gotOk">Collect</button></div>
    </div>`);
  const go = () => {
    // save it
    state.flowers[f.key] = (state.flowers[f.key] || 0) + 1;
    state.flowersTotal++;
    addXp(CONFIG.XP_FLOWER);
    const near = S.landmarks.map((l) => [l, Geo.meters(l, f)]).sort((a, b) => a[1] - b[1])[0];
    addActivity(`Collected ${F.rarity} ${F.name.toLowerCase()} near ${near[0].name}.`, { stamp: f.key });
    S.flowers = S.flowers.filter((x) => x.id !== f.id);
    topUpFlowers();
    save();
    rewardSummary({ items: [{ icon: f.key, name: F.name, xp: CONFIG.XP_FLOWER }], board: 'friends', done: closeFlow });
  };
  $('#gotOk').addEventListener('click', (e) => { e.stopPropagation(); go(); });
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
      </div>`, { secret: () => { closeSheet(); secretGarden(lm); } });
  }
  landmarkSwipe(lm);
}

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

async function landmarkSwipe(lm) {
  showFlow(`
    <p class="flow-top">Swipe to uncover the landmark!</p>
    <div class="reveal-wrap" id="rw"><canvas id="base"></canvas><canvas id="cover" aria-label="Blurred landmark photo. Swipe to reveal." style="transition: opacity .5s"></canvas><span class="reveal-hand"></span></div>`);
  const rw = $('#rw'), base = $('#base'), cover = $('#cover');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = rw.clientWidth, H = rw.clientHeight;
  [base, cover].forEach((c) => { c.width = W * dpr; c.height = H * dpr; });
  const src = (lm.photo && await loadImg(lm.photo)) || await landmarkArt(lm, W * dpr, H * dpr);
  const bx = base.getContext('2d'); drawCover(bx, src, base.width, base.height);
  const cx = cover.getContext('2d', { willReadFrequently: true });
  cx.filter = 'blur(22px)'; drawCover(cx, src, cover.width, cover.height); cx.filter = 'none';
  cx.fillStyle = 'rgba(217, 246, 255, .35)'; cx.fillRect(0, 0, cover.width, cover.height);
  // Safari ignores ctx.filter: fall back to heavy pixelation
  if (!('filter' in cx)) { cx.imageSmoothingEnabled = true; const t = document.createElement('canvas'); t.width = 18; t.height = 30; t.getContext('2d').drawImage(base, 0, 0, 18, 30); cx.drawImage(t, 0, 0, cover.width, cover.height); }
  cx.globalCompositeOperation = 'destination-out';
  cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.lineWidth = 90 * dpr;

  let last = null, strokes = 0, done = false;
  const pt = (e) => { const r = cover.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
  const cleared = () => {
    const d = cx.getImageData(0, 0, cover.width, cover.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 4 * 97) { n++; if (d[i] < 40) clear++; }
    return clear / n;
  };
  cover.addEventListener('pointerdown', (e) => { last = pt(e); cover.setPointerCapture(e.pointerId); rw.querySelector('.reveal-hand')?.remove(); });
  cover.addEventListener('pointermove', (e) => {
    if (!last || done) return;
    const p = pt(e);
    cx.beginPath(); cx.moveTo(...last); cx.lineTo(...p); cx.stroke();
    last = p;
    if (++strokes % 10 === 0 && cleared() > 0.5) {
      done = true; cover.style.opacity = 0;
      if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
      setTimeout(() => landmarkCollected(lm), 650);
    }
  });
  cover.addEventListener('pointerup', () => { last = null; });
}

function landmarkCollected(lm) {
  state.collected[lm.id] = today();
  state.landmarksTotal++;
  addXp(CONFIG.XP_LANDMARK);
  addActivity(`Collected the ${lm.name}.`, { photo: lm.photo, stamp: lm.icon });
  save();
  const spots = [[6, 6], [70, 8], [4, 34], [78, 40], [72, 76], [8, 86]];
  const words = lm.name.split(' ');
  showFlow(`
    <div class="collected" role="button" tabindex="0" id="colBox" aria-label="Continue">
      ${lm.photo ? `<img class="bg" src="${lm.photo}" alt="${esc(lm.name)}">` : `<div class="bg" style="background:linear-gradient(180deg, ${lm.tint[0]}, ${lm.tint[1]})"></div><div class="art"><img src="${img(lm.icon)}" alt=""></div>`}
      ${spots.map(([x, y], i) => `<img class="floaty" src="${img(lm.float)}" alt="" style="left:${x}%;top:${y}%;animation-delay:${i * 0.3}s">`).join('')}
      <span class="outlined l1">You've</span>
      <span class="outlined l2">collected the</span>
      <span class="outlined l3">${esc(words.length > 2 ? words.slice(0, 2).join(' ') + '\n' + words.slice(2).join(' ') : lm.name)}</span>
    </div>`);
  $('#colBox .l3').style.whiteSpace = 'pre-line';
  $('#colBox').addEventListener('click', () => landmarkInfo(lm));
  setTimeout(() => { if ($('#colBox')) toast('Tap anywhere to continue'); }, 2500);
}

function landmarkInfo(lm) {
  const others = ['julia582', 'cindycandy', 'jellyjelly', 'justin2299', 'daniellej'].sort(() => Math.random() - 0.5).slice(0, 3);
  showFlow(`
    <div class="screen-pad">
      <h1 class="h2" style="text-align:center">You've collected the<br>${esc(lm.name)}!</h1>
      <div class="photo-card">
        ${lm.photo ? `<img class="ph" src="${lm.photo}" alt="${esc(lm.name)}">` : `<div class="ph" style="display:grid;place-items:center;background:linear-gradient(180deg, ${lm.tint[0]}, ${lm.tint[1]})"><img src="${img(lm.icon)}" alt="" style="width:55%"></div>`}
        <img class="stamp" src="${img(lm.icon)}" alt="">
      </div>
      <div class="board-card">
        <p class="h3">Other people who collected this today</p>
        <div class="board">${others.map((u, i) => `<button class="row" data-user="${u}" style="grid-template-columns:44px 1fr auto;width:100%;text-align:left">${avatarPic()}<span class="who">${u}</span><span class="lv">${['9:12 am', '11:40 am', '1:05 pm'][i]}</span></button>`).join('')}</div>
      </div>
      <div style="display:grid;justify-items:center;margin-top:8px"><button class="btn" id="liNext">Next</button></div>
    </div>`);
  $('#liNext').addEventListener('click', () => {
    rewardSummary({
      items: [{ icon: lm.icon, name: lm.name, xp: CONFIG.XP_LANDMARK }], board: 'local',
      done: () => (secretFor(lm) ? secretIntro(lm) : closeFlow()),
    });
  });
}

// ============ 7. secret garden ============
function secretIntro(lm) {
  const sec = secretFor(lm);
  const mins = Math.max(1, Math.round((sec.closes - Date.now()) / 60000));
  showFlow(`
    <div class="flow-center"><div class="discover">
      <p class="h2">You've discovered a secret community garden…</p>
      <img src="${img('bug')}" alt="">
      <p class="muted" style="font-size:13px">It's only open for ${mins} more minute${mins > 1 ? 's' : ''}. Plant a flower here for double XP and a rare item.</p>
      <button class="btn" id="siGo">Step inside</button>
      <button class="h3 muted" id="siLater">Maybe later</button>
    </div></div>`);
  $('#siGo').addEventListener('click', () => secretGarden(lm));
  $('#siLater').addEventListener('click', closeFlow);
}

const SECRET_NEIGHBORS = [['julia582', 'tulip', 40, 46], ['jellyjelly', 'rose', 12, 6], ['cindycandy', 'hyacinth', 80, 30]];
function secretPlants(lm) {
  const mine = state.secretPlanted[lm.id + '|' + today()] || [];
  return SECRET_NEIGHBORS.map(([user, key, x, y]) => ({ user, key, x, y })).concat(mine.map((m) => ({ ...m, user: state.handle })));
}

function secretGarden(lm) {
  const sec = secretFor(lm);
  if (!sec) { toast('This secret garden has faded away. Look for another one!'); return closeFlow(); }
  const plants = secretPlants(lm);
  const placing = S.placing && S.placing.where === 'secret';
  showFlow(`
    <div class="scene secret in-secret" id="sg">
      <div class="ground"></div>
      <img class="tree" src="${img('tree')}" alt="">
      <img src="${img('chipmunk')}" alt="" style="position:absolute;left:54%;top:42%;width:22%">
      <img src="${img('seedling')}" alt="" style="position:absolute;right:4%;top:40%;width:15%">
      <img src="${img('clover')}" alt="" style="position:absolute;left:72%;top:52%;width:13%">
      <img src="${img('clover')}" alt="" style="position:absolute;left:20%;top:70%;width:13%">
      <button class="round-btn" id="sgExit" aria-label="Leave the secret garden" style="position:absolute;top:calc(var(--safe-top) + 18px);left:16px;z-index:5">${ICON.exit}</button>
      <span class="chip chip-timer" id="sgTimer"></span>
      <div class="plot" id="sgPlot" style="top:52%;bottom:120px">
        ${plants.map((p, i) => `<button class="thing flower" data-i="${i}" style="left:${p.x}%;top:${p.y}%"><img src="${img(p.key)}" alt="${esc(FLOWERS[p.key].name)} planted by ${esc(p.user)}"></button>`).join('')}
        ${placing ? `<div class="thing flower ghost" id="ghost" style="left:${S.placing.x}%;top:${S.placing.y}%"><img src="${img(S.placing.key)}" alt=""></div>` : ''}
      </div>
      ${trayHtml('secret', lm)}
    </div>`, '');
  const timer = () => {
    const left = (secretFor(lm) || { closes: 0 }).closes - Date.now();
    if (left <= 0) { toast('The secret garden faded away.'); S.placing = null; S.tray = null; return closeFlow(); }
    const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
    $('#sgTimer').innerHTML = `<img src="${img('hourglass')}" alt="" style="width:18px;height:18px">Closes in ${m}:${String(s).padStart(2, '0')}`;
  };
  timer();
  const iv = setInterval(timer, 1000);
  flowCleanup = () => clearInterval(iv);

  $('#sgExit').addEventListener('click', () => { S.placing = null; S.tray = null; closeFlow(); });
  $('#sgPlot').addEventListener('click', (e) => {
    const b = e.target.closest('.thing[data-i]');
    $('#sg .planted-by')?.remove();
    if (b) {
      const p = plants[+b.dataset.i];
      const who = p.user === state.handle ? { level: state.level } : PEOPLE[p.user];
      b.insertAdjacentHTML('afterend', `<div class="planted-by" style="left:${p.x}%;top:${p.y}%"><p class="h3">Planted by</p><div class="u">${avatarPic(p.user === state.handle ? 'me' : '')}<span><b>${esc(p.user)}</b><span class="muted">lvl ${who.level}</span></span></div></div>`);
    }
  });
  wireTray('secret', lm);
  if (placing) wireGhost($('#sgPlot'));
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
  return rows.map((r) => `<button class="row ${r.me ? 'me' : ''} ${r.me && animateMe ? 'up' : ''}" data-user="${esc(r.user)}" style="width:100%;text-align:left"><span class="rk">${rankCell(r)}</span>${avatarPic(r.me ? 'me' : '')}<span class="who">${esc(r.user)}</span><span class="lv">lvl ${r.level}</span><span class="pts">${r.xp} XP</span></button>`).join('');
}

function rewardSummary({ items, board, done }) {
  let rows = board === 'local' ? localBoard() : friendsBoard();
  const me = rows.find((r) => r.me);
  const climbed = S.lastRank && me.rank < S.lastRank;
  S.lastRank = me.rank;
  if (board !== 'local' && rows.length > 5) rows = me.rank <= 5 ? rows.slice(0, 5) : rows.slice(0, 4).concat(me);
  showFlow(`
    <div class="screen-pad" style="padding-top:calc(var(--safe-top) + 90px)">
      <h1 class="h1">Reward Summary</h1>
      ${items.map((it) => `<div class="reward-item"><span class="ic"><img src="${img(it.icon)}" alt=""></span><span class="nm">${esc(it.name)}</span><span class="xp">${it.xp ? `+${it.xp} XP` : esc(it.note || '')}${it.x2 ? '<span class="x2">2×</span>' : ''}</span></div>`).join('')}
      <div class="board-card">
        <p class="h3">${board === 'local' ? 'Your Local Leaderboard' : 'Your Friends Leaderboard'}</p>
        <div class="board">${boardRows(rows, climbed)}</div>
      </div>
      ${climbed ? `<p class="h3" style="text-align:center;color:var(--teal)">You moved up to ${ordinal(me.rank)} place!</p>` : ''}
      <div style="display:grid;justify-items:center;margin-top:10px"><button class="btn" id="rsOk">Okay!</button></div>
    </div>`);
  $('#rsOk').addEventListener('click', done);
}

// ============ 9. garden ============
function trayHtml(where, lm) {
  if (S.placing && S.placing.where === where) {
    return `<div class="place-bar"><button class="btn ghost sm" id="placeCancel">Cancel</button><button class="btn sm" id="placeOk">${S.placing.kind === 'flower' ? 'Plant' : 'Place'}</button></div>`;
  }
  const count = Object.values(state.flowers).reduce((a, b) => a + b, 0) + (where === 'garden' ? Object.values(state.decor).reduce((a, b) => a + b, 0) : 0);
  if (!S.tray || S.tray.where !== where) {
    return `<button class="round-btn inv-btn" id="invBtn" aria-label="Open your bag" style="width:56px;height:56px">${ICON.flower}<span class="badge">${count}</span></button>`;
  }
  const kind = S.tray.kind;
  const bag = kind === 'flowers' ? state.flowers : state.decor;
  const keys = Object.keys(bag).filter((k) => bag[k] > 0);
  const rec = where === 'secret' ? lm.secretFlower : null;
  const note = where === 'secret' ? `Recommended: associated with ${lm.secretTheme}` : kind === 'flowers' ? 'Pick a flower, then drag it where you want it' : 'Pick a decoration to place it';
  return `<div class="tray">
    <p class="tray-note">${esc(note)}</p>
    <div class="tray-bar">
      <button class="tray-kind" id="trayKind" aria-label="${kind === 'flowers' ? 'Show decorations' : 'Show flowers'}" ${where === 'secret' ? 'disabled' : ''}>${kind === 'flowers' ? ICON.flower : ICON.chair}</button>
      <div class="tray-items">${keys.length ? keys.map((k) => `<button class="tray-item ${k === rec ? 'rec' : ''}" data-key="${k}" aria-label="${esc((FLOWERS[k] || SHOP[k] || RARE_ITEMS[k] || {}).name || k)}"><img src="${img(k)}" alt=""><span class="n">${bag[k]}</span></button>`).join('')
        : `<p class="tray-empty">${kind === 'flowers' ? 'No flowers yet. Collect some on the map!' : 'No decorations yet. Buy some in the shop.'}</p>`}</div>
      <button class="tray-close" id="trayClose" aria-label="Close bag">${ICON.x}</button>
    </div></div>`;
}
function rerenderWhere(where, lm) { if (where === 'secret') secretGarden(lm); else renderGarden(); }
function wireTray(where, lm) {
  const root = where === 'secret' ? flowEl : $('#v-garden');
  $('#invBtn', root)?.addEventListener('click', () => { S.tray = { where, kind: 'flowers' }; rerenderWhere(where, lm); });
  $('#trayClose', root)?.addEventListener('click', () => { S.tray = null; rerenderWhere(where, lm); });
  $('#trayKind', root)?.addEventListener('click', () => { S.tray.kind = S.tray.kind === 'flowers' ? 'decor' : 'flowers'; rerenderWhere(where, lm); });
  root.querySelectorAll('.tray-item').forEach((b) => b.addEventListener('click', () => {
    S.placing = { where, kind: S.tray.kind === 'flowers' ? 'flower' : 'decor', key: b.dataset.key, x: 50, y: 40 };
    S.tray = null;
    rerenderWhere(where, lm);
  }));
  $('#placeCancel', root)?.addEventListener('click', () => { S.placing = null; rerenderWhere(where, lm); });
  $('#placeOk', root)?.addEventListener('click', () => (where === 'secret' ? plantSecret(lm) : placeInGarden()));
}
// drag the ghost around the plot (or tap the grass to move it)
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

function placeInGarden() {
  const p = S.placing;
  const bag = p.kind === 'flower' ? state.flowers : state.decor;
  if (!bag[p.key]) { S.placing = null; return renderGarden(); }
  bag[p.key]--;
  state.garden.push({ id: 'g' + Date.now(), key: p.key, x: p.x, y: p.y, decor: p.kind === 'decor', star: p.kind === 'decor' ? 'never' : today() });
  const name = (FLOWERS[p.key] || SHOP[p.key] || RARE_ITEMS[p.key]).name;
  S.placing = null; save(); renderGarden();
  toast(p.kind === 'flower' ? `Planted a ${name}. It'll have a star for you tomorrow.` : `Placed the ${name}.`);
}

function plantSecret(lm) {
  const k = lm.id + '|' + today();
  const p = S.placing;
  if ((state.secretPlanted[k] || []).length) { S.placing = null; toast('You already planted here today. One flower per secret garden!'); return secretGarden(lm); }
  if (!state.flowers[p.key]) { S.placing = null; return secretGarden(lm); }
  state.flowers[p.key]--;
  state.secretPlanted[k] = [{ key: p.key, x: p.x, y: p.y }];
  const xp = CONFIG.XP_SECRET_PLANT * 2;
  addXp(xp);
  const rare = pick(Object.keys(RARE_ITEMS));
  state.decor[rare] = (state.decor[rare] || 0) + 1;
  state.itemsTotal++;
  const recBonus = p.key === lm.secretFlower ? 5 : 0;
  state.stars += recBonus;
  addActivity(`Planted a ${FLOWERS[p.key].name.toLowerCase()} in the secret garden at ${lm.name} and found a ${RARE_ITEMS[rare].name.toLowerCase()}.`, { stamp: rare });
  S.placing = null;
  save();
  const items = [
    { icon: p.key, name: `Planted ${FLOWERS[p.key].name}`, xp, x2: true },
    { icon: rare, name: RARE_ITEMS[rare].name, note: 'Rare item' },
  ];
  if (recBonus) items.push({ icon: 'star', name: 'Recommended flower bonus', note: `+${recBonus} stars` });
  rewardSummary({ items, board: 'friends', done: () => secretGarden(lm) });
}

function starValue(key) { const r = (FLOWERS[key] || {}).rarity; return r === 'rare' ? 3 : r === 'uncommon' ? 2 : 1; }
function renderGarden() {
  const v = $('#v-garden');
  const placing = S.placing && S.placing.where === 'garden';
  const items = state.garden.slice().sort((a, b) => a.y - b.y);
  v.innerHTML = `
    <div class="scene">
      <div class="ground"></div>
      <img class="tree" src="${img('tree')}" alt="">
      <img class="house" src="${img('house')}" alt="Your house">
      <img class="me" src="${img('woman')}" alt="You">
      <div class="garden-top">
        <span class="stars" id="stars">${ICON.star}${state.stars}</span>
        <button class="round-btn" id="shopBtn" aria-label="Shop">${ICON.store}</button>
      </div>
      <div class="plot" id="plot">
        ${items.map((g) => `<button class="thing ${g.decor ? 'decor' : 'flower'}" data-id="${g.id}" style="left:${g.x}%;top:${g.y}%" aria-label="${esc((FLOWERS[g.key] || SHOP[g.key] || RARE_ITEMS[g.key] || {}).name || '')}"><img src="${img(g.key)}" alt="">${!g.decor && g.star !== today() ? `<span class="star-pop"><img src="${img('star')}" alt="Collect stars"></span>` : ''}</button>`).join('')}
        ${placing ? `<div class="thing ${S.placing.kind === 'decor' ? 'decor' : 'flower'} ghost" id="ghost" style="left:${S.placing.x}%;top:${S.placing.y}%"><img src="${img(S.placing.key)}" alt=""></div>` : ''}
      </div>
      ${trayHtml('garden')}
    </div>`;
  $('#shopBtn').addEventListener('click', shopSheet);
  $('#plot').addEventListener('click', (e) => {
    const b = e.target.closest('.thing[data-id]');
    if (!b || placing) return;
    const g = state.garden.find((x) => x.id === b.dataset.id);
    if (g.decor) return toast(`Your ${(SHOP[g.key] || RARE_ITEMS[g.key]).name.toLowerCase()} looks lovely.`);
    if (g.star === today()) return toast(`${FLOWERS[g.key].name}: come back tomorrow for more stars.`);
    const n = starValue(g.key);
    g.star = today(); state.stars += n; save();
    b.classList.add('collected-star');
    const st = $('#stars'); st.innerHTML = ICON.star + state.stars; st.classList.remove('bump'); void st.offsetWidth; st.classList.add('bump');
    toast(`+${n} star${n > 1 ? 's' : ''}`);
    setTimeout(() => b.querySelector('.star-pop')?.remove(), 700);
  });
  wireTray('garden');
  if (placing) wireGhost($('#plot'));
}

// ============ 10. friends + community ============
function podium(rows, title, kind) {
  const me = rows.find((r) => r.me);
  const top = rows.filter((r) => r.rank <= 3);
  const byRank = (n) => top.find((r) => r.rank === n);
  const cell = (r, cls) => r ? `<button class="pod ${cls} ${r.me ? 'me' : ''}" data-user="${esc(r.user)}">
      ${r.rank === 1 ? `<img class="crown" src="${img('crown')}" alt="">` : `<img class="medal" src="${img(r.rank === 2 ? 'medal2' : 'medal3')}" alt="">`}
      ${avatarPic(r.me ? 'me' : '')}<span class="u">${esc(r.user)}</span></button>` : '<span></span>';
  const meCell = me.rank > 3
    ? `<button class="pod me" data-user="${esc(me.user)}"><span class="num">${me.rank}</span>${avatarPic('me')}<span class="u">${esc(me.user)}</span></button>` : '<span></span>';
  return `<section class="card-w podium-card"><h2 class="h2">${title}</h2>
    <div class="podium">${cell(byRank(2), 'second')}${cell(byRank(1), 'first')}${cell(byRank(3), 'third')}${meCell}</div>
    <button class="btn sm" data-more="${kind}" style="margin-top:16px">See More</button></section>`;
}
function tabsHtml() {
  const f = `<button class="tab ${S.friendsTab === 'friends' ? 'on' : ''}" data-ftab="friends">Friends</button>`;
  const c = `<button class="tab ${S.friendsTab === 'community' ? 'on' : ''}" data-ftab="community">Local Community</button>`;
  return `<div class="tabs" role="tablist">${S.friendsTab === 'friends' ? f + c : c + f}</div>`;
}
function renderFriends() {
  const v = $('#v-friends');
  if (S.friendsView === 'profile') return renderProfile(S.profileUser, v);
  let body = '';
  if (S.friendsTab === 'friends' && S.friendsView === 'add') {
    const recs = RECOMMENDED.filter((u) => PEOPLE[u]);
    body = `
      <section class="panel peach"><p class="h3">Add Friend by Code</p>
        <form class="field" id="codeForm"><input id="codeIn" maxlength="6" autocomplete="off" placeholder="Enter a 6-letter code" aria-label="Friend code"><button aria-label="Add friend">${ICON.arrowR}</button></form>
        <p class="err" id="codeErr"></p></section>
      <section class="panel rose"><p class="h3">Share &amp; Invite</p>
        <div class="me-card">${avatarPic('me')}<span style="flex:1"><b class="h3" style="display:block">${esc(state.name)}</b><span>@${esc(state.handle)}</span></span><span class="code">${state.code}</span><button class="share" id="shareBtn" aria-label="Share your code">${ICON.share}</button></div></section>
      <section class="panel cream"><p class="h3">Recommended</p>
        ${recs.map((u) => { const on = state.friends.includes(u); return `<div class="person"><button data-user="${u}" style="display:contents">${avatarPic()}<span class="who"><b>${u}</b><span>${esc(PEOPLE[u].note || '')}</span></span></button><span class="lv">lvl ${PEOPLE[u].level}</span><button class="add ${on ? 'done' : ''}" data-add="${u}" aria-label="${on ? 'Already friends' : 'Add ' + u}" ${on ? 'disabled' : ''}>${on ? `<img src="${img('glowstar')}" alt="" style="width:26px">` : ICON.userPlus}</button></div>`; }).join('')}
      </section>`;
  } else if (S.friendsTab === 'friends') {
    const acts = FRIEND_ACTIVITY.filter((a) => state.friends.includes(a.user) || a.user === 'julia582');
    body = `
      <div class="btn-row"><button class="pill-btn" id="addFriendBtn">Add friend ${ICON.userPlus}</button><button class="pill-btn" id="partyBtn">Start Collect Party ${ICON.balloon}</button></div>
      ${podium(friendsBoard(), 'Your Friends Leaderboard', 'friends')}
      <h2 class="section-title">Your Friends' Recent Activities</h2>
      ${acts.map((a) => `<article class="card-w activity">
        <button class="act-head" data-user="${a.user}" style="text-align:left">${avatarPic()}<span class="who">${esc(a.user)}</span><span class="lv">lvl ${PEOPLE[a.user].level}</span></button>
        <p>${esc(a.text)}</p>
        ${a.photo ? `<div class="act-photo"><img class="ph" src="${a.photo}" alt=""><span class="stamp"><img src="${img(a.stamp)}" alt=""></span></div>` : `<div class="act-emoji"><img src="${img(a.stamp)}" alt=""></div>`}
        <p class="when">${esc(a.when)}</p></article>`).join('')}`;
  } else {
    const meets = MEETUPS.filter((m) => !m.group || state.groups.length);
    body = `
      <div class="btn-row"><button class="pill-btn" id="joinGroupBtn">Join Community Group ${ICON.people}</button><button class="pill-btn" id="partyBtn">Start Collect Party ${ICON.balloon}</button></div>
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
  v.querySelectorAll('[data-user]').forEach((b) => b.addEventListener('click', () => openProfile(b.dataset.user)));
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
    addFriend(user);
  });
}
function openProfile(user) {
  if (user === state.handle) return setTab('profile');
  if (!PEOPLE[user]) return;
  closeSheet();
  if (!flowEl.hidden) closeFlow();
  S.profileUser = user; S.friendsView = 'profile';
  setTab('friends');
  $('#v-friends').scrollTop = 0;
}
function addFriend(user) {
  state.friends.push(user);
  if (!PEOPLE[user].weekXp) PEOPLE[user].weekXp = 90;
  save();
  const spots = [[-6, 10], [88, 0], [-10, 64], [92, 60], [40, -12]];
  openSheet(`
    <div class="new-friend">
      <div class="burst">${spots.map(([x, y], i) => `<img src="${img(['party', 'sparkles', 'cherry', 'glowstar', 'balloon'][i])}" alt="" style="left:${x}%;top:${y}%">`).join('')}${avatarPic('lg friend')}</div>
      <h2 class="h1">New friend!</h2>
      <p class="lead">${esc(user)} is now your friend. You'll see them on your leaderboard.</p>
      <div class="sheet-actions"><button class="btn" data-act="board">See leaderboard</button></div>
    </div>`, { board: () => { closeSheet(); S.friendsTab = 'friends'; S.friendsView = 'main'; renderFriends(); $('#v-friends').scrollTop = 0; } });
}
async function shareCode() {
  const text = `Add me on Garden of People! My friend code is ${state.code}.`;
  try { if (navigator.share) { await navigator.share({ title: 'Garden of People', text }); return; } } catch { /* fall through to copy */ }
  try { await navigator.clipboard.writeText(text); toast('Invite copied. Paste it to a friend!'); } catch { toast(`Your code is ${state.code}`); }
}

// ============ 11. profile ============
function renderProfile(user, into) {
  const v = into || $('#v-profile');
  const isMe = !user || user === state.handle;
  const P = isMe ? null : PEOPLE[user];
  const isFriend = !isMe && state.friends.includes(user);
  const lvl = isMe ? state.level : P.level;
  const xp = isMe ? state.xp : Math.round(P.weekXp * 0.6) % CONFIG.XP_PER_LEVEL;
  const stats = isMe ? [state.flowersTotal, state.itemsTotal, state.landmarksTotal] : [P.flowers || 40, P.items || 10, P.landmarks || 12];
  const acts = isMe ? state.activity : FRIEND_ACTIVITY.filter((a) => a.user === user).map((a) => ({ date: a.when.split(',')[0], text: a.text, photo: a.photo, stamp: a.stamp }))
    .concat([{ date: 'Nov 30', text: 'Collected common sunflower on 3rd Ave / 14th Street.', stamp: 'sunflower' }]);
  const days = [];
  for (const a of acts) { let d = days.find((x) => x.date === a.date); if (!d) days.push(d = { date: a.date, list: [] }); if (d.list.length < 4) d.list.push(a); }
  const rank = isMe ? null : (friendsBoard().find((r) => r.user === user) || {}).rank;

  v.innerHTML = `
    ${isMe ? '' : `<button class="back-btn" id="backBtn">${ICON.back}Back</button>`}
    <header class="prof-head">
      ${avatarPic('lg ' + (isMe ? 'me' : isFriend ? 'friend' : 'other'))}
      <div class="nm"><h1 class="h1">${esc(isMe ? state.name : P.name)}<br>@${esc(isMe ? state.handle : user)}</h1><p class="joined">Joined in ${isMe ? state.joined : 2025}</p></div>
      ${isMe ? `<button class="round-btn" id="setBtn" aria-label="Settings">${ICON.gear}</button>` : isFriend ? `<img src="${img('glowstar')}" alt="Friend" style="width:40px">` : `<button class="round-btn" id="addBtn" aria-label="Add friend" style="color:var(--teal)">${ICON.userPlus}</button>`}
    </header>
    ${isMe ? '' : `<div class="stats">
      <div class="stat"><div class="top">${rank ? ordinal(rank) : '—'}</div><p class="l">friend rank</p></div>
      <div class="stat"><div class="top"><img src="${img('dizzy')}" alt="">${P.streak || 3}</div><p class="l">day streak</p></div>
      <div class="stat"><div class="top"><img src="${img('glowstar')}" alt="">${P.weekXp}</div><p class="l">XP this week</p></div></div>`}
    <div class="level">
      <div><p class="num">${lvl}</p><p class="lbl">Level</p></div>
      <div><div class="bar"><i style="width:${(xp / CONFIG.XP_PER_LEVEL) * 100}%"></i></div><p class="bar-meta">${xp} / ${CONFIG.XP_PER_LEVEL}</p></div>
      ${isMe ? `<button class="go" id="lvlBtn" aria-label="See level rewards">${ICON.arrowR}</button>` : '<span></span>'}
    </div>
    <div class="stats">
      <div class="stat"><div class="top"><span style="color:var(--pink)">${ICON.flower}</span>${stats[0]}</div><p class="l">flowers</p></div>
      <div class="stat"><div class="top"><span style="color:var(--blue)">${ICON.bag}</span>${stats[1]}</div><p class="l">items</p></div>
      <div class="stat"><div class="top"><span style="color:var(--gold)">${ICON.pin}</span>${stats[2]}</div><p class="l">landmarks</p></div>
    </div>
    ${isMe && state.rewardsBanner ? `<div class="unlock"><p class="h3">Unlock these rewards and more at level ${state.level + 1}!</p><button class="x" id="unlockX" aria-label="Hide">${ICON.x}</button>
      <div class="items"><span class="it"><img src="${img('mushroom')}" alt="Mushroom"><span>New!</span></span><span class="it"><img src="${img('bee')}" alt="Bee"><span>x3</span></span><span class="it"><img src="${img('butterfly')}" alt="Butterfly"><span>x10</span></span></div></div>` : ''}
    ${!isMe && !isFriend ? '<div style="display:grid;justify-items:center;margin-top:16px"><button class="btn sm" id="addBtn2">Add friend</button></div>' : ''}
    <h2 class="section-title">${isMe ? 'Your Recent Activities' : esc(user) + '\'s Recent Activities'}</h2>
    ${days.length ? days.map((d) => `<article class="card-w hist"><p class="dt">${esc(d.date)}</p>${d.list.map((a) => `<div class="ln"><p>${esc(a.text)}</p>${a.photo ? `<span class="mini"><img class="ph" src="${a.photo}" alt=""><img class="s" src="${img(a.stamp)}" alt=""></span>` : a.stamp ? `<img src="${img(a.stamp)}" alt="">` : ''}</div>`).join('')}</article>`).join('')
      : '<p class="muted">Nothing yet. Go collect a flower!</p>'}`;

  $('#backBtn', v)?.addEventListener('click', () => { S.friendsView = 'main'; renderFriends(); });
  $('#setBtn', v)?.addEventListener('click', settingsSheet);
  $('#lvlBtn', v)?.addEventListener('click', levelSheet);
  $('#unlockX', v)?.addEventListener('click', () => { state.rewardsBanner = false; save(); renderProfile(); });
  [$('#addBtn', v), $('#addBtn2', v)].forEach((b) => b?.addEventListener('click', () => { addFriend(user); renderProfile(user, v); }));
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
    <div class="opt"><span class="tx"><b>Secret garden demo</b><span>Keeps two secret gardens open for 15 minutes.</span></span>${switchHtml('demo', S.secretDemo)}</div>
    <button class="opt" data-act="center" style="width:100%;text-align:left"><span class="tx"><b>Center on me</b><span>${state.gps ? 'Jump back to where you are' : 'Jump back to your avatar'}</span></span>${ICON.locate.replace('<svg', '<svg style="width:24px;height:24px"')}</button>
    <h3 class="section-title" style="font-size:15px">Secret gardens open now</h3>
    ${open.length ? open.map(([l, s]) => `<button class="opt" data-act="goto" data-id="${l.id}" style="width:100%;text-align:left"><img src="${img(l.icon)}" alt="" style="width:30px"><span class="tx"><b>${esc(l.name)}</b><span>Closes in ${Math.max(1, Math.round((s.closes - Date.now()) / 60000))} min</span></span></button>`).join('')
      : '<p class="muted" style="margin:0 6px">None right now. They pop up at different times of day.</p>'}
    <p class="muted" style="margin:16px 6px 0;font-size:11px">${esc(why)}</p>`, {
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
  const next = [['mushroom', 'Lucky Mushroom', 'New!'], ['bee', 'Garden Bees', 'x3'], ['butterfly', 'Butterflies', 'x10'], ['lantern', 'Paper Lantern', 'x1']];
  openSheet(`<h2 class="h2">Level ${state.level + 1} rewards</h2>
    <p class="lead">${CONFIG.XP_PER_LEVEL - state.xp} XP to go. Flowers give ${CONFIG.XP_FLOWER} XP, landmarks ${CONFIG.XP_LANDMARK}, secret garden planting ${CONFIG.XP_SECRET_PLANT * 2}.</p>
    ${next.map(([k, n, c]) => `<div class="opt"><img src="${img(k)}" alt="" style="width:36px"><span class="tx"><b>${n}</b></span><span class="h3">${c}</span></div>`).join('')}`);
}

function shopSheet() {
  const draw = () => openSheet(`
    <h2 class="h2">Nook-ish Shop</h2>
    <p class="lead">You have <b>${state.stars}</b> stars. Collect more from your flowers each day.</p>
    <div class="shop">${Object.entries(SHOP).map(([k, it]) => `<button class="shop-it ${state.stars < it.price ? 'cant' : ''}" data-act="buy" data-key="${k}"><img src="${img(k)}" alt=""><b>${esc(it.name)}</b><span>${ICON.star}${it.price}</span></button>`).join('')}</div>`, {
    buy: (b) => {
      const k = b.dataset.key, it = SHOP[k];
      if (state.stars < it.price) return toast(`You need ${it.price - state.stars} more stars for the ${it.name.toLowerCase()}.`);
      state.stars -= it.price; state.decor[k] = (state.decor[k] || 0) + 1; save();
      closeSheet();
      S.placing = { where: 'garden', kind: 'decor', key: k, x: 50, y: 40 };
      renderGarden();
      toast(`Bought the ${it.name}! Drag it where you like.`);
    },
  });
  draw();
}

function seeMoreSheet(kind) {
  const rows = kind === 'local' ? localBoard() : friendsBoard();
  openSheet(`<h2 class="h2">${kind === 'local' ? 'Local Leaderboard' : 'Friends Leaderboard'}</h2>
    <p class="lead">${kind === 'local' ? 'Everyone collecting around Greenwich Village' : 'XP earned this week'}</p>
    <div class="board">${boardRows(rows)}</div>`, {});
  sheetEl.querySelectorAll('[data-user]').forEach((b) => b.addEventListener('click', () => openProfile(b.dataset.user)));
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

function partySheet() {
  const code = 'P' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const invited = new Set();
  const draw = () => openSheet(`
    <h2 class="h2">Start a collect party</h2>
    <p class="lead">Walk together for an hour. Everyone in the party gets bonus stars for each flower.</p>
    <div class="me-card" style="margin-bottom:12px"><img src="${img('party')}" alt="" style="width:44px"><span style="flex:1" class="h3">Party code</span><span class="code">${code}</span></div>
    ${state.friends.filter((u) => PEOPLE[u]).map((u) => `<div class="person">${avatarPic()}<span class="who"><b>${u}</b><span>lvl ${PEOPLE[u].level}</span></span><button class="btn sm ${invited.has(u) ? 'yellow' : 'ghost'}" data-act="inv" data-u="${u}">${invited.has(u) ? 'Invited' : 'Invite'}</button></div>`).join('')}
    <div class="sheet-actions"><button class="btn" data-act="start" ${invited.size ? '' : 'disabled'}>Start party</button></div>`, {
    inv: (b) => { const u = b.dataset.u; invited.has(u) ? invited.delete(u) : invited.add(u); draw(); },
    start: () => { closeSheet(); toast(`Party started with ${invited.size} friend${invited.size > 1 ? 's' : ''}. Happy collecting!`); },
  });
  draw();
}

// ============ 13. start ============
topUpFlowers();
MapView.start($('#map'), S.pos, tapMap, (kind, why) => {
  MapView.why = why;
  MapView.setAvatar(S.pos, false, false);
  renderMarkers();
  updateChip();
  if (state.gps) setGps(true);
});
updateChip();
setTab('map');
// refresh secret garden sparkles now and then
setInterval(() => { if (S.tab === 'map' && flowEl.hidden) renderMarkers(); }, 20000);

}
