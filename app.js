"use strict";

/* Giroventi — versione statica per GitHub Pages.
   Dati: events.json (stessa cartella). Nessun tracker, nessuna analytics. */

const CATEGORIES = {
  mercatino: { label: "Mercatini", icon: "🛍️", color: "#e8590c" },
  festa:     { label: "Feste",     icon: "🎉", color: "#d6336c" },
  musica:    { label: "Musica",    icon: "🎵", color: "#7048e8" },
  mostra:    { label: "Mostre",    icon: "🖼️", color: "#1971c2" },
  teatro:    { label: "Teatro",    icon: "🎭", color: "#862e9c" },
  cibo:      { label: "Cibo",      icon: "🍝", color: "#e67700" },
  bambini:   { label: "Bambini",   icon: "🧸", color: "#0ca678" },
  sport:     { label: "Sport",     icon: "🏃", color: "#2b8a3e" },
  altro:     { label: "Altro",     icon: "✨", color: "#5c6a63" }
};

const REGIONS = ["Abruzzo","Basilicata","Calabria","Campania","Emilia-Romagna","Friuli-Venezia Giulia","Lazio","Liguria","Lombardia","Marche","Molise","Piemonte","Puglia","Sardegna","Sicilia","Toscana","Trentino-Alto Adige","Umbria","Valle d'Aosta","Veneto"];
const CITIES = ["Roma","Milano","Napoli","Torino","Firenze","Bologna","Venezia","Genova","Palermo","Bari","Catania","Verona","Padova","Trieste","Brescia","Parma","Modena","Perugia","Ancona","Cagliari","Sassari","Trento","Bolzano","Udine","Pescara","L'Aquila","Potenza","Catanzaro","Campobasso","Aosta","Ostia","Frascati","Tivoli"];
const SHORTCUTS = ["Roma","Milano","Napoli","Firenze","Bologna","Torino","Venezia","Toscana","Campania","Sicilia","Puglia"];
const RADII = [3, 5, 10, 25];

const state = {
  events: [], updatedAt: null,
  query: "", category: "tutti", dateFilter: "tutti",
  area: null,            // {kind:"city"|"region", name}
  userPos: null,         // {lat,lng}
  radius: 10
};

const $ = (id) => document.getElementById(id);
const els = {};
["metaLine","searchInput","clearSearch","nearBtn","radiusRow","radiusChips","clearPos",
 "dateChips","catChips","map","listTitle","listSub","emptyState","eventList",
 "shortcutChips","regionSelect","citySelect","resetArea",
 "detailOverlay","detailContent","detailClose",
 "geoOverlay","geoConfirm","geoCancel","geoMsg",
 "cookieBanner","cookieAccept","cookieReject","cookieCustomize",
 "cookieOverlay","prefAnalytics","prefMarketing","cookieSave","cookieClose","cookiePrefsBtn"
].forEach((id) => { els[id] = $(id); });

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text != null) n.textContent = text;
  return n;
}
function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function catOf(e) { return CATEGORIES[e.category] || CATEGORIES.altro; }
function parseDate(s) {
  if (!s) return null;
  const d = new Date(s + "T00:00:00");
  return isNaN(d) ? null : d;
}
function fmtDate(s) {
  const d = parseDate(s);
  return d ? d.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }) : null;
}
function dateRange(e) {
  const a = fmtDate(e.startDate), b = fmtDate(e.endDate);
  if (a && b) return a === b ? a : "Dal " + a + " al " + b;
  if (b) return "Fino al " + b;
  if (a) return "Dal " + a;
  return "Date da verificare sulla fonte";
}
function haversineKm(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtKm(km) {
  return km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(km < 10 ? 1 : 0).replace(".", ",") + " km";
}

/* ---------- filtri ---------- */
function overlaps(e, from, to) {
  const s = parseDate(e.startDate), en = parseDate(e.endDate);
  if (en && en < from) return false;
  if (s && s > to) return false;
  return true;
}
function dateOk(e) {
  if (state.dateFilter === "tutti") return true;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  if (state.dateFilter === "oggi") return overlaps(e, today, today);
  if (state.dateFilter === "weekend") {
    const day = today.getDay(); // 0 dom, 6 sab
    const toSat = day === 0 ? -1 : 6 - day;
    const sat = new Date(today); sat.setDate(today.getDate() + toSat);
    const sun = new Date(sat); sun.setDate(sat.getDate() + 1);
    return overlaps(e, sat, sun);
  }
  return true;
}
function queryOk(e) {
  const q = norm(state.query);
  if (!q) return true;
  const hay = norm([e.title, e.zone, e.city, e.region, e.venue, e.address,
                    catOf(e).label, e.category].join(" "));
  return q.split(/\s+/).every((w) => hay.includes(w));
}
function areaOk(e) {
  if (!state.area) return true;
  return state.area.kind === "city"
    ? norm(e.city) === norm(state.area.name)
    : norm(e.region) === norm(state.area.name);
}
function filteredEvents() {
  let list = state.events.filter((e) =>
    areaOk(e) && queryOk(e) && dateOk(e) &&
    (state.category === "tutti" || e.category === state.category));
  if (state.userPos) {
    // Il raggio "vicino a me" non deve nascondere i risultati di una
    // ricerca testuale o di una città/regione scelta a mano.
    const applyRadius = !norm(state.query) && !state.area;
    list = list.map((e) => ({ e, km: haversineKm(state.userPos, e) }))
      .filter((x) => !applyRadius || state.radius == null || x.km <= state.radius)
      .sort((a, b) => a.km - b.km)
      .map((x) => Object.assign({}, x.e, { _km: x.km }));
  } else {
    list = list.slice().sort((a, b) =>
      String(a.startDate || "9999").localeCompare(String(b.startDate || "9999")));
  }
  return list;
}
function knownPlaceWithoutEvents() {
  // Ricerca libera di una città/regione nota ma non ancora caricata.
  const q = norm(state.query);
  if (!q) return null;
  const place = CITIES.concat(REGIONS).find((p) => norm(p) === q);
  if (!place) return null;
  const has = state.events.some((e) => norm(e.city) === q || norm(e.region) === q);
  return has ? null : place;
}

/* ---------- mappa ---------- */
let map = null, markersLayer = null, userMarker = null;
function initMap() {
  if (typeof L === "undefined") {
    els.map.textContent = "Mappa non disponibile: controlla la connessione. L'elenco qui sotto funziona comunque.";
    return;
  }
  map = L.map("map", { scrollWheelZoom: true }).setView([41.9028, 12.4964], 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
}
function pinIcon(e) {
  const c = catOf(e);
  const wrap = el("div", "pin");
  wrap.style.background = c.color;
  wrap.appendChild(el("span", null, c.icon));
  return L.divIcon({ className: "", html: wrap.outerHTML, iconSize: [34, 34], iconAnchor: [17, 32] });
}
function renderMap(list) {
  if (!map || !markersLayer) return;
  markersLayer.clearLayers();
  const pts = [];
  list.forEach((e) => {
    if (typeof e.lat !== "number" || typeof e.lng !== "number") return;
    const m = L.marker([e.lat, e.lng], { icon: pinIcon(e), title: e.title });
    m.on("click", () => openDetail(e));
    m.addTo(markersLayer);
    pts.push([e.lat, e.lng]);
  });
  if (userMarker) { userMarker.remove(); userMarker = null; }
  if (state.userPos) {
    userMarker = L.marker([state.userPos.lat, state.userPos.lng], {
      icon: L.divIcon({ className: "", html: '<div class="user-dot"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }),
      title: "Sei qui"
    }).addTo(map);
    pts.push([state.userPos.lat, state.userPos.lng]);
  }
  if (pts.length === 1) map.setView(pts[0], 13);
  else if (pts.length > 1) map.fitBounds(pts, { padding: [36, 36], maxZoom: 13 });
}

/* ---------- elenco ---------- */
function heroBlock(e, big) {
  const c = catOf(e);
  const hero = el("div", big ? "detail-hero" : "card-hero");
  hero.style.background = "linear-gradient(135deg," + c.color + ",#0f5132)";
  hero.appendChild(el("span", "cat", c.label));
  hero.appendChild(el("span", "hero-icon", c.icon));
  return hero;
}
function cardFor(e) {
  const card = el("button", "card");
  card.type = "button";
  card.appendChild(heroBlock(e, false));
  const body = el("div", "card-body");
  body.appendChild(el("h3", null, e.title));
  const where = [e.zone, e.city].filter(Boolean).join(" · ");
  if (where) body.appendChild(el("p", "card-meta", "📍 " + where));
  body.appendChild(el("p", "card-meta", "🗓️ " + dateRange(e) + (e.hours ? " · " + e.hours : "")));
  if (typeof e._km === "number")
    body.appendChild(el("span", "badge", "A " + fmtKm(e._km) + " da te"));
  if (e.parking && e.parking.length)
    body.appendChild(el("span", "badge", "🅿️ " + e.parking.length + " parcheggi consigliati"));
  card.appendChild(body);
  card.addEventListener("click", () => openDetail(e));
  return card;
}
function render() {
  const list = filteredEvents();
  const areaLabel = state.area ? state.area.name : null;
  els.listTitle.textContent = state.userPos
    ? "Eventi vicino a te"
    : areaLabel ? "Eventi a " + areaLabel : "Eventi";
  els.listSub.textContent = list.length === 1
    ? "1 evento trovato"
    : list.length + " eventi trovati";
  els.eventList.replaceChildren();
  els.emptyState.hidden = list.length > 0;
  if (!list.length) {
    const missing = knownPlaceWithoutEvents() ||
      (state.area && !state.events.some(areaOk) ? state.area.name : null);
    els.emptyState.replaceChildren();
    if (missing) {
      els.emptyState.appendChild(el("strong", null, "Eventi a " + missing + " non ancora caricati"));
      els.emptyState.appendChild(el("p", null,
        "Stiamo allargando la copertura regione per regione. Intanto puoi esplorare Roma e dintorni, Milano, Napoli, Firenze e Bologna."));
    } else if (state.userPos) {
      els.emptyState.appendChild(el("strong", null, "Nessun evento entro " + state.radius + " km"));
      els.emptyState.appendChild(el("p", null, "Prova ad allargare il raggio qui sopra."));
    } else {
      els.emptyState.appendChild(el("strong", null, "Nessun evento trovato"));
      els.emptyState.appendChild(el("p", null, "Prova a cambiare ricerca o filtri."));
    }
  } else {
    list.forEach((e) => els.eventList.appendChild(cardFor(e)));
  }
  renderMap(list);
  syncChips();
}

/* ---------- dettaglio ---------- */
function fact(label, value) {
  if (!value) return null;
  const p = el("p", "fact");
  p.appendChild(el("span", "k", label + " "));
  p.appendChild(document.createTextNode(value));
  return p;
}
function openDetail(e) {
  const box = els.detailContent;
  box.replaceChildren();
  box.appendChild(heroBlock(e, true));
  const h = el("h2", null, e.title); h.id = "detailTitle";
  box.appendChild(h);
  if (typeof e._km === "number")
    box.appendChild(el("span", "badge", "A " + fmtKm(e._km) + " da te"));
  [
    fact("🗓️ Quando:", dateRange(e)),
    fact("🕐 Orari:", e.hours || "Da verificare sulla fonte"),
    fact("🎟️ Prezzo:", e.price),
    fact("📍 Dove:", [e.venue, e.address, e.zone, e.city].filter(Boolean).join(" · "))
  ].forEach((n) => { if (n) box.appendChild(n); });
  if (e.description) box.appendChild(el("p", null, e.description));

  const park = el("div", "parking");
  park.appendChild(el("h3", null, "🅿️ Dove parcheggiare con calma"));
  if (e.parking && e.parking.length) {
    e.parking.forEach((p) => {
      const item = el("div", "park-item");
      const info = el("div");
      info.appendChild(el("strong", null, p.name || "Parcheggio"));
      if (p.address) info.appendChild(el("p", null, p.address));
      if (p.note) info.appendChild(el("p", null, p.note));
      item.appendChild(info);
      const dest = (typeof p.lat === "number" && typeof p.lng === "number")
        ? p.lat + "," + p.lng
        : encodeURIComponent([p.name, p.address, e.city].filter(Boolean).join(", "));
      const go = el("a", "go-btn", "Vai");
      go.href = "https://www.google.com/maps/dir/?api=1&destination=" + dest;
      go.target = "_blank"; go.rel = "noopener";
      item.appendChild(go);
      park.appendChild(item);
    });
  } else {
    park.appendChild(el("p", null, "Parcheggi consigliati non ancora disponibili per questo evento."));
  }
  box.appendChild(park);

  if (e.sourceUrl) {
    const p = el("p", "fact");
    p.appendChild(document.createTextNode("Fonte: "));
    const a = el("a", null, e.sourceName || "sito ufficiale");
    a.href = e.sourceUrl; a.target = "_blank"; a.rel = "noopener";
    p.appendChild(a);
    p.appendChild(document.createTextNode(" — verifica orari e biglietti prima di partire."));
    box.appendChild(p);
  }
  els.detailOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeDetail() {
  els.detailOverlay.hidden = true;
  document.body.style.overflow = "";
}

/* ---------- chip e picker ---------- */
function chip(label, pressed, onClick) {
  const b = el("button", "chip", label);
  b.type = "button";
  b.setAttribute("aria-pressed", pressed ? "true" : "false");
  b.addEventListener("click", onClick);
  return b;
}
function syncChips() {
  els.dateChips.replaceChildren(
    chip("Tutti", state.dateFilter === "tutti", () => { state.dateFilter = "tutti"; render(); }),
    chip("Oggi", state.dateFilter === "oggi", () => { state.dateFilter = "oggi"; render(); }),
    chip("Weekend", state.dateFilter === "weekend", () => { state.dateFilter = "weekend"; render(); })
  );
  const cats = [chip("Tutte le categorie", state.category === "tutti",
    () => { state.category = "tutti"; render(); })];
  Object.keys(CATEGORIES).forEach((key) => {
    if (!state.events.some((e) => e.category === key)) return;
    cats.push(chip(CATEGORIES[key].icon + " " + CATEGORIES[key].label,
      state.category === key, () => { state.category = key; render(); }));
  });
  els.catChips.replaceChildren(...cats);

  els.radiusChips.replaceChildren(...RADII.map((r) =>
    chip(r + " km", state.radius === r, () => { state.radius = r; render(); })));

  els.shortcutChips.replaceChildren(...SHORTCUTS.map((name) =>
    chip(name, !!state.area && norm(state.area.name) === norm(name), () => setArea(name))));
}
function setArea(name) {
  if (!name) { state.area = null; }
  else if (REGIONS.some((r) => norm(r) === norm(name))) state.area = { kind: "region", name };
  else state.area = { kind: "city", name };
  els.regionSelect.value = state.area && state.area.kind === "region" ? state.area.name : "";
  els.citySelect.value = state.area && state.area.kind === "city" ? state.area.name : "";
  render();
  document.querySelector(".list-wrap").scrollIntoView({ behavior: "smooth" });
}
function fillPickers() {
  const mk = (select, items, placeholder) => {
    select.replaceChildren();
    const first = el("option", null, placeholder); first.value = "";
    select.appendChild(first);
    items.forEach((name) => {
      const o = el("option", null, name); o.value = name;
      select.appendChild(o);
    });
  };
  mk(els.regionSelect, REGIONS, "Tutte le regioni");
  mk(els.citySelect, CITIES, "Tutte le città");
}

/* ---------- geolocalizzazione ---------- */
function askPosition() {
  els.geoMsg.textContent = "";
  if (!("geolocation" in navigator)) {
    els.geoMsg.textContent = "Questo dispositivo non supporta la geolocalizzazione: cerca a mano una zona o una città.";
    return;
  }
  els.geoConfirm.disabled = true;
  els.geoConfirm.textContent = "Ti sto localizzando…";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      els.radiusRow.hidden = false;
      els.geoOverlay.hidden = true;
      resetGeoBtn();
      render();
    },
    () => {
      els.geoMsg.textContent = "Posizione non disponibile o permesso negato. Nessun problema: cerca a mano una zona, una città o una regione con la lente.";
      resetGeoBtn();
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
  );
}
function resetGeoBtn() {
  els.geoConfirm.disabled = false;
  els.geoConfirm.textContent = "Usa la mia posizione";
}

/* ---------- cookie ---------- */
const CONSENT_KEY = "giroventi-consent";
function getConsent() {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY)); } catch (_) { return null; }
}
function setConsent(analytics, marketing) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({
      technical: true, analytics: !!analytics, marketing: !!marketing,
      savedAt: new Date().toISOString()
    }));
  } catch (_) { /* storage non disponibile: il banner ricomparirà */ }
  els.cookieBanner.hidden = true;
  els.cookieOverlay.hidden = true;
}
function initCookies() {
  if (!getConsent()) els.cookieBanner.hidden = false;
  els.cookieAccept.addEventListener("click", () => setConsent(true, true));
  els.cookieReject.addEventListener("click", () => setConsent(false, false));
  els.cookieCustomize.addEventListener("click", openCookiePrefs);
  els.cookiePrefsBtn.addEventListener("click", openCookiePrefs);
  els.cookieSave.addEventListener("click", () =>
    setConsent(els.prefAnalytics.checked, els.prefMarketing.checked));
  els.cookieClose.addEventListener("click", () => { els.cookieOverlay.hidden = true; });
}
function openCookiePrefs() {
  const c = getConsent() || {};
  els.prefAnalytics.checked = !!c.analytics;
  els.prefMarketing.checked = !!c.marketing;
  els.cookieOverlay.hidden = false;
}

/* ---------- avvio ---------- */
function bindEvents() {
  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    els.clearSearch.hidden = !state.query;
    const q = norm(state.query);
    if (q) {
      // La ricerca con la lente vince su area scelta dai menu.
      state.area = null;
      els.regionSelect.value = "";
      els.citySelect.value = "";
      // Cercare una città/regione per nome azzera anche categoria e data,
      // così "Firenze" mostra sempre tutti gli eventi di Firenze.
      const isPlace = CITIES.concat(REGIONS).some((p) => norm(p) === q);
      if (isPlace) { state.category = "tutti"; state.dateFilter = "tutti"; }
    }
    render();
  });
  els.searchInput.addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter") return;
    ev.preventDefault();
    els.searchInput.blur();
    document.querySelector(".list-wrap").scrollIntoView({ behavior: "smooth" });
  });
  els.clearSearch.addEventListener("click", () => {
    els.searchInput.value = ""; state.query = "";
    els.clearSearch.hidden = true; render(); els.searchInput.focus();
  });
  els.nearBtn.addEventListener("click", () => { els.geoOverlay.hidden = false; });
  els.geoConfirm.addEventListener("click", askPosition);
  els.geoCancel.addEventListener("click", () => {
    els.geoOverlay.hidden = true; els.searchInput.focus();
  });
  els.clearPos.addEventListener("click", () => {
    state.userPos = null; els.radiusRow.hidden = true; render();
  });
  els.regionSelect.addEventListener("change", () => setArea(els.regionSelect.value || null));
  els.citySelect.addEventListener("change", () => setArea(els.citySelect.value || null));
  els.resetArea.addEventListener("click", () => setArea(null));
  els.detailClose.addEventListener("click", closeDetail);
  els.detailOverlay.addEventListener("click", (ev) => {
    if (ev.target === els.detailOverlay) closeDetail();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      closeDetail();
      els.geoOverlay.hidden = true;
      els.cookieOverlay.hidden = true;
    }
  });
}

async function load() {
  initMap();
  fillPickers();
  bindEvents();
  initCookies();
  try {
    const res = await fetch("events.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    state.events = Array.isArray(data) ? data : (data.events || []);
    state.updatedAt = data.updatedAt || null;
  } catch (err) {
    els.metaLine.textContent = "Eventi non caricati: controlla la connessione e ricarica la pagina.";
    els.emptyState.hidden = false;
    els.emptyState.replaceChildren(
      el("strong", null, "Non riesco a caricare gli eventi"),
      el("p", null, "Ricarica la pagina tra qualche istante."));
    return;
  }
  const when = state.updatedAt ? fmtDate(state.updatedAt) : null;
  els.metaLine.textContent = state.events.length + " eventi caricati" +
    (when ? " · aggiornato il " + when : "") +
    " · Roma e dintorni, Milano, Napoli, Firenze, Bologna";
  render();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => { /* PWA opzionale */ });
  }
}

document.addEventListener("DOMContentLoaded", load);
