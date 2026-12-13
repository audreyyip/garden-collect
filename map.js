// The map. Two kinds:
//  - Google Maps (needs the key in config.js and an internet connection)
//  - a drawn "practice map" used when Google Maps can't load
// Both take the same calls, so the rest of the app doesn't care which one runs.

// Animal Crossing-ish pastel map style.
const MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#F8F4E8' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8A7A6E' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#FFFFFF' }, { weight: 3 }] },
  { featureType: 'poi', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.business', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#C9EDB0' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#5E9C47' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#FFFFFF' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#EFE7D6' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#FFEEA0' }] },
  { featureType: 'road.arterial', elementType: 'geometry', stylers: [{ color: '#FFFBEA' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#9FE7FF' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#3B9BBF' }] },
  { featureType: 'landscape.man_made', elementType: 'geometry', stylers: [{ color: '#F3EDDC' }] },
];

// ---- small geo helpers ----
const Geo = {
  meters(a, b) {
    const k = Math.cos(((a.lat + b.lat) / 2) * Math.PI / 180);
    const dx = (b.lng - a.lng) * 111320 * k;
    const dy = (b.lat - a.lat) * 110540;
    return Math.hypot(dx, dy);
  },
  offset(p, dxMeters, dyMeters) {
    const k = Math.cos(p.lat * Math.PI / 180);
    return { lat: p.lat + dyMeters / 110540, lng: p.lng + dxMeters / (111320 * k) };
  },
  lerp(a, b, t) { return { lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t }; },
};

const MapView = {
  kind: null,      // 'google' | 'drawn'
  root: null,      // element the map lives in
  layer: null,     // element holding markers + avatar
  markers: new Map(), // id -> { el, lat, lng }
  avatarEl: null,
  avatarPos: null,
  ringEl: null,    // dashed circle showing how far you can collect
  rangeM: 60,
  onTap: null,

  start(root, center, onTap, onKind) {
    this.root = root;
    this.onTap = onTap;
    this.avatarPos = center;
    this.layer = document.createElement('div');
    this.layer.className = 'map-layer';
    this.avatarEl = document.createElement('div');
    this.avatarEl.className = 'avatar';
    this.avatarEl.innerHTML = `<span class="avatar-shadow"></span><img class="buddy" src="${img('friendstand')}" alt="" draggable="false" hidden><img class="self" src="${img('woman')}" alt="You" draggable="false">`;
    this.ringEl = document.createElement('div');
    this.ringEl.className = 'range-ring';
    this.layer.appendChild(this.ringEl);
    this.layer.appendChild(this.avatarEl);

    const useDrawn = (why) => {
      if (this.kind === 'drawn') return;
      console.info('Using the drawn practice map:', why);
      this.startDrawn(center);
      onKind && onKind('drawn', why);
    };

    const key = (window.CONFIG && CONFIG.GOOGLE_MAPS_KEY) || '';
    if (!key) return useDrawn('no key');
    window.gm_authFailure = () => useDrawn('key refused');
    window.__gmReady = () => {
      try { this.startGoogle(center); onKind && onKind('google'); }
      catch (e) { useDrawn(e.message); }
    };
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&callback=__gmReady&v=weekly&loading=async`;
    s.async = true;
    s.onerror = () => useDrawn('could not load');
    document.head.appendChild(s);
    setTimeout(() => { if (!this.kind) useDrawn('timed out'); }, 7000);
  },

  // ---------- Google Maps ----------
  startGoogle(center) {
    this.kind = 'google';
    const holder = document.createElement('div');
    holder.className = 'gmap';
    this.root.appendChild(holder);
    const map = new google.maps.Map(holder, {
      center, zoom: 17, styles: MAP_STYLE,
      disableDefaultUI: true, clickableIcons: false, gestureHandling: 'greedy',
      backgroundColor: '#F8F4E8',
    });
    this.gmap = map;
    const self = this;
    class Layer extends google.maps.OverlayView {
      onAdd() { this.getPanes().overlayMouseTarget.appendChild(self.layer); }
      draw() { self.layout(); }
      onRemove() { self.layer.remove(); }
    }
    this.overlay = new Layer();
    this.overlay.setMap(map);
    map.addListener('click', (e) => this.onTap({ lat: e.latLng.lat(), lng: e.latLng.lng() }));
    map.addListener('dragstart', () => { this.userMovedAt = Date.now(); });
  },

  // ---------- Drawn practice map ----------
  startDrawn(center) {
    if (this.gmap) { this.root.innerHTML = ''; this.gmap = null; }
    this.kind = 'drawn';
    this.center = center;   // lat/lng at screen middle
    this.mpp = 0.9;         // meters per pixel
    const holder = document.createElement('div');
    holder.className = 'dmap';
    holder.innerHTML = '<div class="dmap-ground"></div>';
    holder.appendChild(this.layer);
    this.root.appendChild(holder);
    this.dmap = holder;

    let down = null, moved = false;
    holder.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.mk')) return;
      down = { x: e.clientX, y: e.clientY, c: this.center }; moved = false;
      holder.setPointerCapture(e.pointerId);
    });
    holder.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.hypot(dx, dy) > 6) moved = true;
      if (moved) {
        this.center = Geo.offset(down.c, -dx * this.mpp, dy * this.mpp);
        this.userMovedAt = Date.now();
        this.layout();
      }
    });
    holder.addEventListener('pointerup', (e) => {
      if (down && !moved) {
        const r = holder.getBoundingClientRect();
        this.onTap(this.unproject(e.clientX - r.left, e.clientY - r.top));
      }
      down = null;
    });
    this.layout();
    new ResizeObserver(() => this.layout()).observe(holder);
  },

  project(p) {
    if (this.kind === 'google') {
      const proj = this.overlay && this.overlay.getProjection();
      if (!proj) return null;
      const pt = proj.fromLatLngToDivPixel(new google.maps.LatLng(p.lat, p.lng));
      return { x: pt.x, y: pt.y };
    }
    const w = this.dmap.clientWidth, h = this.dmap.clientHeight;
    const k = Math.cos(this.center.lat * Math.PI / 180);
    return {
      x: w / 2 + ((p.lng - this.center.lng) * 111320 * k) / this.mpp,
      y: h / 2 - ((p.lat - this.center.lat) * 110540) / this.mpp,
    };
  },
  unproject(x, y) {
    const w = this.dmap.clientWidth, h = this.dmap.clientHeight;
    return Geo.offset(this.center, (x - w / 2) * this.mpp, -(y - h / 2) * this.mpp);
  },

  // ---------- markers + avatar ----------
  // list: [{ id, lat, lng, html, cls, onTap }]
  setMarkers(list) {
    const keep = new Set(list.map((m) => m.id));
    for (const [id, m] of this.markers) if (!keep.has(id)) { m.el.remove(); this.markers.delete(id); }
    for (const m of list) {
      let cur = this.markers.get(m.id);
      if (!cur) {
        const el = document.createElement('button');
        el.type = 'button';
        el.addEventListener('click', (e) => { e.stopPropagation(); cur.onTap && cur.onTap(); });
        if (this.kind === 'google') google.maps.OverlayView.preventMapHitsAndGesturesFrom(el);
        this.layer.insertBefore(el, this.avatarEl);
        cur = { el };
        this.markers.set(m.id, cur);
      }
      cur.lat = m.lat; cur.lng = m.lng; cur.onTap = m.onTap;
      cur.el.className = 'mk ' + (m.cls || '');
      if (cur.html !== m.html) { cur.el.innerHTML = m.html; cur.html = m.html; }
      cur.el.setAttribute('aria-label', m.label || 'map item');
    }
    this.layout();
  },

  setAvatar(pos, walking, facingLeft) {
    this.avatarPos = pos;
    this.avatarEl.classList.toggle('walking', !!walking);
    this.avatarEl.classList.toggle('left', !!facingLeft);
    const want = walking ? img('womanwalk') : img('woman');
    const im = this.avatarEl.querySelector('img.self');
    if (!im.src.endsWith(want)) im.src = want;
    const bud = this.avatarEl.querySelector('img.buddy');
    const budWant = walking ? img('friendwalk') : img('friendstand');
    if (!bud.src.endsWith(budWant)) bud.src = budWant;
    this.place(this.avatarEl, pos);
    this.placeRing();
  },

  // how far you can collect, in meters
  setRange(m) { if (m !== this.rangeM) { this.rangeM = m; this.placeRing(); } },

  // size the circle by measuring rangeM meters on the map in screen pixels
  placeRing() {
    if (!this.ringEl || !this.avatarPos) return;
    const a = this.project(this.avatarPos);
    const b = this.project(Geo.offset(this.avatarPos, this.rangeM, 0));
    if (!a || !b) return;
    const d = Math.abs(b.x - a.x) * 2;
    this.ringEl.style.width = d + 'px';
    this.ringEl.style.height = d + 'px';
    this.ringEl.style.transform = `translate(${a.x}px, ${a.y}px) translate(-50%, -50%)`;
  },

  // show a friend walking next to you during a collect party
  setBuddy(on) { this.avatarEl.querySelector('img.buddy').hidden = !on; },

  place(el, p) {
    const pt = this.project(p);
    if (!pt) return;
    el.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
  },

  layout() {
    if (!this.kind) return;
    if (this.kind === 'drawn') {
      // slide the painted streets with the map
      const k = Math.cos(this.center.lat * Math.PI / 180);
      const ox = -(this.center.lng * 111320 * k) / this.mpp;
      const oy = (this.center.lat * 110540) / this.mpp;
      this.dmap.firstChild.style.backgroundPosition = `${ox % 240}px ${oy % 240}px`;
    }
    for (const m of this.markers.values()) this.place(m.el, m);
    if (this.avatarPos) this.place(this.avatarEl, this.avatarPos);
    this.placeRing();
  },

  panTo(p) {
    if (this.kind === 'google') this.gmap.panTo(p);
    else if (this.kind === 'drawn') { this.center = p; this.layout(); }
  },
};
