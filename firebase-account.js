// Giroventi — account facoltativo Firebase (Google / email e password).
// Pronto da pubblicare SOLO dopo Auth + Firestore + regole confermati.
// Senza account Giroventi resta identico: preferiti solo sul dispositivo.
import { GIROVENTI_FIREBASE } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/13.5.1";
const KEYS = {
  favorites: "giroventi-preferiti",
  participations: "giroventi-partecipazioni",
  history: "giroventi-storico-partecipati",
  alerts: "giroventi-avvisi-preferiti",
  backup: "giroventi-account-backup-locale",
  owner: "giroventi-account-owner",
  importDecision: "giroventi-account-import-decision"
};

export function normalizeState(input = {}) {
  const history = Array.isArray(input.historyAttended)
    ? input.historyAttended.filter(x => x && x.id != null).slice(0, 500) : [];
  const historyIds = new Set(history.map(x => String(x.id)));
  const participations = {};
  for (const [id, value] of Object.entries(input.participations || {})) {
    if (!value || value.status === "not" || value.status === "missed") continue;
    if (value.status === "going" || value.status === "attended")
      participations[String(id)] = value;
    if (Object.keys(participations).length >= 500) break;
  }
  for (const item of history) {
    const id = String(item.id);
    if (!participations[id])
      participations[id] = { status: "attended", snapshot: item, updatedAt: item.attendedAt || "" };
  }
  return {
    schemaVersion: 1,
    favorites: [...new Set((input.favorites || []).map(String))]
      .filter(id => !historyIds.has(id)).slice(0, 500),
    participations,
    historyAttended: history,
    favoriteAlerts: !!input.favoriteAlerts,
    migrationId: String(input.migrationId || "").slice(0, 100)
  };
}

export function mergeStates(local, cloud) {
  const a = normalizeState(local), b = normalizeState(cloud);
  const historyById = new Map();
  for (const item of [...b.historyAttended, ...a.historyAttended])
    historyById.set(String(item.id), item);
  const participations = { ...b.participations };
  for (const [id, value] of Object.entries(a.participations)) {
    const old = participations[id];
    if (!old || String(value.updatedAt || "") >= String(old.updatedAt || ""))
      participations[id] = value;
  }
  return normalizeState({
    favorites: [...b.favorites, ...a.favorites],
    participations,
    historyAttended: [...historyById.values()],
    favoriteAlerts: a.favoriteAlerts || b.favoriteAlerts,
    migrationId: a.migrationId || b.migrationId
  });
}

export function readLocalState(storage = localStorage) {
  const parse = (key, fallback) => {
    try { return JSON.parse(storage.getItem(key) || "null") ?? fallback; }
    catch { return fallback; }
  };
  const favorites = parse(KEYS.favorites, []);
  const participations = parse(KEYS.participations, {});
  const history = parse(KEYS.history, []);
  return normalizeState({
    favorites: Array.isArray(favorites) ? favorites : [],
    participations: participations && typeof participations === "object" && !Array.isArray(participations)
      ? participations : {},
    historyAttended: Array.isArray(history) ? history : [],
    favoriteAlerts: storage.getItem(KEYS.alerts) === "on"
  });
}

export function writeLocalState(state, storage = localStorage) {
  const s = normalizeState(state);
  storage.setItem(KEYS.favorites, JSON.stringify(s.favorites));
  storage.setItem(KEYS.participations, JSON.stringify(s.participations));
  storage.setItem(KEYS.history, JSON.stringify(s.historyAttended));
  storage.setItem(KEYS.alerts, s.favoriteAlerts ? "on" : "off");
  window.dispatchEvent(new CustomEvent("giroventi-account-state-applied", { detail: s }));
  return s;
}

/* A logout/eliminazione non restano sul dispositivo il backup locale
   (istantanea preferiti/storico) né le decisioni di importazione. */
function clearAccountLocalTraces() {
  try {
    localStorage.removeItem(KEYS.backup);
    const prefix = `${KEYS.importDecision}:`;
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) localStorage.removeItem(k);
    }
  } catch {}
}

let servicesPromise, services = null, currentUser = null, unsubscribeDoc = null;
const FIRST_SCREEN_LOGIN = new URLSearchParams(location.search).get("accesso") === "1";
let firstScreenDone = false, pendingDeleteAfterReauth = false, authKnown = false;
// true solo mentre l'utente sta facendo login dal popup (Google/email):
// appena l'accesso riesce il popup si chiude da solo e si torna alla mappa,
// senza dover toccare la ×. Se invece l'utente loggato apre Account dal
// menu burger, il pannello resta aperto (esporta dati, elimina, esci).
let closeAfterLogin = false;
function closeAccountOverlay() {
  const overlay = document.getElementById("accountOverlay");
  if (overlay) overlay.hidden = true;
}
function finishLogin() {
  closeAfterLogin = false;
  closeAccountOverlay();
  loginGateReady();
  // Torna alla home/mappa: chiudere il popup rivela la pagina sotto, ma se
  // l'utente era sceso ai filtri riportiamolo in alto dove c'è la mappa.
  try { document.getElementById("map")?.scrollIntoView({ block: "start" }); }
  catch { window.scrollTo(0, 0); }
}
function loginGateReady() {
  if (firstScreenDone) return;
  firstScreenDone = true;
  try { window.GiroventiNative?.onLoginGateReady?.(); } catch {}
}
let applyingCloud = false, saveTimer = null, analyticsStarted = false;

async function loadFirebase() {
  if (!GIROVENTI_FIREBASE.enabled) throw new Error("Account non attivo");
  if (!servicesPromise) servicesPromise = (async () => {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${SDK}/firebase-app.js`),
      import(`${SDK}/firebase-auth.js`),
      import(`${SDK}/firebase-firestore.js`)
    ]);
    const app = appMod.initializeApp(GIROVENTI_FIREBASE.config);
    // Persistenza esplicita: sessione salvata sul dispositivo (IndexedDB,
    // fallback localStorage), così l'accesso resta anche chiudendo il browser.
    const auth = authMod.initializeAuth(app, {
      persistence: [authMod.indexedDBLocalPersistence, authMod.browserLocalPersistence],
      popupRedirectResolver: authMod.browserPopupRedirectResolver
    });
    services = { app, auth, db: fsMod.getFirestore(app), authMod, fsMod };
    return services;
  })();
  return servicesPromise;
}

// Firebase Analytics: MAI inizializzato senza consenso Statistiche.
// La revoca spegne la raccolta; senza consenso il modulo non viene scaricato.
export async function syncAnalyticsConsent() {
  let allowed = false;
  try { allowed = !!JSON.parse(localStorage.getItem("giroventi-consent") || "null")?.analytics; }
  catch { allowed = false; }
  if (!allowed && !analyticsStarted) return;
  const { app } = await loadFirebase();
  const analyticsMod = await import(`${SDK}/firebase-analytics.js`);
  if (!(await analyticsMod.isSupported().catch(() => false))) return;
  const analytics = analyticsMod.getAnalytics(app);
  analyticsMod.setAnalyticsCollectionEnabled(analytics, allowed);
  analyticsStarted = allowed;
}

function setStatus(text) {
  const el = document.getElementById("accountStatus");
  if (el) el.textContent = text || "";
}
function renderAccount(user) {
  currentUser = user;
  const btn = document.getElementById("accountBtn");
  const signedOut = document.getElementById("accountSignedOut");
  const signedIn = document.getElementById("accountSignedIn");
  const email = document.getElementById("accountEmail");
  document.documentElement.classList.toggle("giroventi-logged-in", !!user);
  if (btn) { btn.querySelector("span").textContent = "Accedi"; btn.hidden = !!user; btn.style.display = user ? "none" : ""; }
  const burger = document.getElementById("burgerBtn");
  if (burger) { burger.hidden = !user; burger.style.display = user ? "" : "none"; }
  if (!user && window.giroventiCloseBurger) window.giroventiCloseBurger();
  if (user) { const tt=document.getElementById("accountTitle"); if(tt) tt.textContent="Account Giroventi";
    const ss=document.getElementById("accountSubtitle"); if(ss) ss.textContent="I tuoi preferiti sono sincronizzati su sito e app."; }
  if (signedOut) signedOut.hidden = !!user;
  if (signedIn) signedIn.hidden = !user;
  if (email) email.textContent = user?.email || "Account Giroventi";
  const needsVerify = !!user && user.providerData.some(p => p.providerId === "password") && !user.emailVerified;
  const verifyNote = document.getElementById("accountVerifyNote");
  const verifyBtn = document.getElementById("accountVerifyBtn");
  if (verifyNote) verifyNote.hidden = !needsVerify;
  if (verifyBtn) verifyBtn.hidden = !needsVerify;
  if (user && (FIRST_SCREEN_LOGIN || closeAfterLogin)) finishLogin();
}

async function saveCloudNow() {
  if (!currentUser || applyingCloud) return;
  const { db, fsMod } = await loadFirebase();
  const state = readLocalState();
  await fsMod.setDoc(fsMod.doc(db, "users", currentUser.uid),
    { ...state, updatedAt: fsMod.serverTimestamp() });
  setStatus("Preferiti sincronizzati ✓");
}

export function queueCloudSave() {
  if (!currentUser || applyingCloud) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveCloudNow().catch(() =>
    setStatus("Sincronizzazione non riuscita: riproveremo. I preferiti restano sul dispositivo.")), 800);
}

async function startSync(user) {
  const { db, fsMod } = await loadFirebase();
  const ref = fsMod.doc(db, "users", user.uid);
  const snap = await fsMod.getDoc(ref);
  const cloud = snap.exists() ? snap.data() : {};
  const local = readLocalState();
  const hasLocal = local.favorites.length || local.historyAttended.length ||
    Object.keys(local.participations).length;
  const decisionKey = `${KEYS.importDecision}:${user.uid}`;
  const owner = localStorage.getItem(KEYS.owner);
  let importLocal = true;
  if (owner && owner !== user.uid) {
    // Preferiti locali di un ALTRO account: mai mischiarli in questo.
    importLocal = false;
  } else if (hasLocal && !localStorage.getItem(decisionKey)) {
    importLocal = window.confirm(
      "Importare nel tuo account i preferiti e lo storico salvati su questo dispositivo?");
    localStorage.setItem(decisionKey, importLocal ? "yes" : "no");
  } else if (localStorage.getItem(decisionKey) === "no") importLocal = false;

  localStorage.setItem(KEYS.backup, JSON.stringify({ at: new Date().toISOString(), local }));
  const merged = importLocal ? mergeStates(local, cloud) : normalizeState(cloud);
  localStorage.setItem(KEYS.owner, user.uid);
  if (!merged.migrationId) merged.migrationId = `mig-${user.uid}-${Date.now()}`;
  applyingCloud = true;
  try {
    await fsMod.setDoc(ref, { ...merged, updatedAt: fsMod.serverTimestamp() });
    writeLocalState(merged);
  } finally { applyingCloud = false; }
  setStatus("Preferiti sincronizzati ✓");

  unsubscribeDoc?.();
  unsubscribeDoc = fsMod.onSnapshot(ref, docSnap => {
    if (!docSnap.exists() || docSnap.metadata.hasPendingWrites) return;
    const remote = normalizeState(docSnap.data());
    if (JSON.stringify(remote) === JSON.stringify(readLocalState())) return;
    applyingCloud = true;
    try { writeLocalState(mergeStates(readLocalState(), remote)); }
    finally { applyingCloud = false; }
  }, () => setStatus("Sincronizzazione in pausa: controlla la connessione."));
}

function signInGoogle() {
  closeAfterLogin = true;
  setStatus("Apro l'accesso Google…");
  // APK: Google vieta OAuth dentro WebView. Se il bridge nativo esiste lo usiamo;
  // altrimenti in app resta disponibile email/password finché il login nativo non è pronto.
  if (window.GiroventiNative?.signInWithGoogle) {
    window.GiroventiNative.signInWithGoogle();
    setStatus("Scegli l'account Google sul telefono… Se non si apre nulla, tocca di nuovo Continua con Google.");
    clearTimeout(window.__giroventiNativeAuthTimer);
    window.__giroventiNativeAuthTimer = setTimeout(() => {
      setStatus("L'accesso Google non ha risposto. Tocca di nuovo Continua con Google, o usa email e password.");
    }, 45000);
    return Promise.resolve();
  }
  if (window.GiroventiNative) {
    setStatus("Nell'app usa per ora email e password: l'accesso Google nativo è in preparazione.");
    return Promise.resolve();
  }
  // Popup, NON redirect: con authDomain diverso da giroventi.it il redirect
  // perde il risultato su Chrome mobile (storage di terze parti partizionato),
  // quindi l'utente tornava sempre ad "Accedi". Il popup comunica via
  // postMessage e funziona cross-domain. Va aperto in modo SINCRONO dal tocco:
  // l'SDK è precaricato all'avvio pagina, così qui non c'è attesa prima
  // dell'apertura (era l'attesa del download a far bloccare il popup).
  const start = ({ auth, authMod }) => {
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return authMod.signInWithPopup(auth, provider)
      .then(() => { setStatus("Accesso riuscito ✓"); finishLogin(); });
  };
  if (services) return start(services);
  return loadFirebase().then(start);
}

// Bridge APK futuro: Android Credential Manager restituisce qui l'ID token Google.
window.GiroventiNativeAuthResult = async (idToken) => {
  clearTimeout(window.__giroventiNativeAuthTimer);
  setStatus("Accesso Google ricevuto, entro in Giroventi…");
  try {
    const { auth, authMod } = await loadFirebase();
    const credential = authMod.GoogleAuthProvider.credential(idToken);
    if (pendingDeleteAfterReauth && auth.currentUser) {
      pendingDeleteAfterReauth = false;
      await authMod.reauthenticateWithCredential(auth.currentUser, credential);
      await deleteAccount();
      return;
    }
    await authMod.signInWithCredential(auth, credential);
    setStatus("Accesso riuscito ✓");
    finishLogin();
  } catch { closeAfterLogin = false; setStatus("Accesso Google non riuscito. Riprova o usa email e password."); }
};
window.GiroventiNativeAuthError = (message) => {
  clearTimeout(window.__giroventiNativeAuthTimer);
  pendingDeleteAfterReauth = false;
  closeAfterLogin = false;
  setStatus(message || "Accesso Google annullato.");
};

let accountMode = "login";

function setAccountMode(mode) {
  accountMode = mode === "register" ? "register" : "login";
  const loginBtn = document.getElementById("accountModeLogin");
  const registerBtn = document.getElementById("accountModeRegister");
  const confirmWrap = document.getElementById("accountConfirmWrap");
  const submit = document.getElementById("accountEmailBtn");
  const reset = document.getElementById("accountResetBtn");
  const password = document.getElementById("accountPasswordInput");
  if (loginBtn) loginBtn.hidden = accountMode === "login";
  if (registerBtn) registerBtn.hidden = accountMode === "register";
  const title = document.getElementById("accountTitle");
  if (title) title.textContent = accountMode === "register" ? "Crea il tuo account" : "Benvenuto su Giroventi";
  const subtitle = document.getElementById("accountSubtitle");
  if (subtitle) subtitle.textContent = accountMode === "register"
    ? "Registrati per salvare i preferiti e ritrovarli su sito e app."
    : "Accedi per salvare i preferiti e ritrovarli su sito e app.";
  const switchText = document.getElementById("accountSwitchText");
  if (switchText) switchText.textContent = accountMode === "register" ? "Hai già un account?" : "Non hai un account?";
  loginBtn?.setAttribute("aria-pressed", String(accountMode === "login"));
  registerBtn?.setAttribute("aria-pressed", String(accountMode === "register"));
  if (confirmWrap) confirmWrap.hidden = accountMode !== "register";
  if (submit) submit.textContent = accountMode === "register" ? "Crea account" : "Accedi";
  if (reset) reset.hidden = accountMode !== "login";
  if (password) password.autocomplete = accountMode === "register" ? "new-password" : "current-password";
  setStatus("");
}

function readEmailPassword() {
  const emailInput = document.getElementById("accountEmailInput");
  const passwordInput = document.getElementById("accountPasswordInput");
  const email = String(emailInput?.value || "").trim().toLowerCase();
  const password = String(passwordInput?.value || "");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    setStatus("Scrivi un'email valida."); emailInput?.focus(); return null;
  }
  if (!password) {
    setStatus("Scrivi la password."); passwordInput?.focus(); return null;
  }
  return { email, password, emailInput, passwordInput };
}

function clearPasswordFields() {
  for (const id of ["accountPasswordInput", "accountPasswordConfirmInput"]) {
    const el = document.getElementById(id);
    if (el) el.value = "";
  }
}

async function emailPasswordSubmit() {
  const data = readEmailPassword();
  if (!data) return;
  const { email, password } = data;
  if (accountMode === "register") {
    const confirm = String(document.getElementById("accountPasswordConfirmInput")?.value || "");
    if (password.length < 8) {
      setStatus("La password deve avere almeno 8 caratteri.");
      document.getElementById("accountPasswordInput")?.focus(); return;
    }
    if (password !== confirm) {
      setStatus("Le due password non coincidono.");
      document.getElementById("accountPasswordConfirmInput")?.focus(); return;
    }
  }
  setStatus(accountMode === "register" ? "Creo l'account…" : "Accesso in corso…");
  closeAfterLogin = true;
  try {
    const { auth, authMod } = await loadFirebase();
    if (accountMode === "register") {
      const credential = await authMod.createUserWithEmailAndPassword(auth, email, password);
      try {
        await authMod.sendEmailVerification(credential.user, {
          url: GIROVENTI_FIREBASE.accountContinueUrl, handleCodeInApp: false
        });
        setStatus("Account creato ✓ Ti abbiamo inviato un'email di verifica.");
      } catch {
        setStatus("Account creato ✓ Email di verifica non inviata: puoi reinviarla da Account.");
      }
    } else {
      await authMod.signInWithEmailAndPassword(auth, email, password);
      setStatus("Accesso riuscito ✓");
    }
    finishLogin();
  } catch (e) {
    closeAfterLogin = false;
    throw e;
  } finally {
    clearPasswordFields();
  }
}

async function sendPasswordReset() {
  const emailInput = document.getElementById("accountEmailInput");
  const email = String(emailInput?.value || "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    setStatus("Scrivi prima l'email dell'account."); emailInput?.focus(); return;
  }
  try {
    const { auth, authMod } = await loadFirebase();
    await authMod.sendPasswordResetEmail(auth, email, {
      url: GIROVENTI_FIREBASE.accountContinueUrl, handleCodeInApp: false
    });
  } catch (e) {
    // Messaggio identico se l'account non esiste: non riveliamo quali email sono registrate.
    if (!["auth/user-not-found", "auth/invalid-email"].includes(e?.code)) throw e;
  }
  setStatus("Se esiste un account con questa email, riceverai un link per reimpostare la password.");
}

async function resendVerification() {
  if (!currentUser || currentUser.emailVerified) return;
  const { authMod } = await loadFirebase();
  await authMod.sendEmailVerification(currentUser, {
    url: GIROVENTI_FIREBASE.accountContinueUrl, handleCodeInApp: false
  });
  setStatus("Email di verifica inviata. Controlla anche spam.");
}

async function exportData() {
  const { db, fsMod } = await loadFirebase();
  if (!currentUser) return;
  const snap = await fsMod.getDoc(fsMod.doc(db, "users", currentUser.uid));
  const data = {
    exportedAt: new Date().toISOString(),
    account: { uid: currentUser.uid, email: currentUser.email || "",
      providers: currentUser.providerData.map(p => p.providerId) },
    cloud: snap.exists() ? snap.data() : null,
    local: readLocalState()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "giroventi-i-miei-dati.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function deleteAccount() {
  if (!currentUser) return;
  if (!window.confirm("Eliminare definitivamente account, preferiti e storico sincronizzati?"))
    return;
  const { auth, db, fsMod, authMod } = await loadFirebase();
  try {
    // Reautenticazione recente prima della cancellazione.
    const providerId = currentUser.providerData[0]?.providerId;
    if (providerId === "google.com" && window.GiroventiNative?.signInWithGoogle) {
      pendingDeleteAfterReauth = true;
      setStatus("Conferma l'account Google sul telefono per eliminare l'account…");
      window.GiroventiNative.signInWithGoogle();
      return;
    } else if (providerId === "google.com") {
      await authMod.reauthenticateWithPopup(currentUser, new authMod.GoogleAuthProvider());
    } else if (providerId === "password") {
      const password = window.prompt("Per sicurezza scrivi la password attuale") || "";
      if (!password) return;
      const credential = authMod.EmailAuthProvider.credential(currentUser.email, password);
      await authMod.reauthenticateWithCredential(currentUser, credential);
    }
    await fsMod.deleteDoc(fsMod.doc(db, "users", currentUser.uid));
    await authMod.deleteUser(currentUser);
    clearAccountLocalTraces();
    setStatus("Account eliminato. I dati solo su questo dispositivo restano sotto il tuo controllo.");
  } catch (e) {
    if (e?.code === "auth/requires-recent-login")
      setStatus("Per sicurezza accedi di nuovo, poi ripeti Elimina account.");
    else setStatus("Eliminazione non riuscita. Riprova o scrivi a info@giroventi.it.");
  }
}

function bindUi() {
  const overlay = document.getElementById("accountOverlay");
  const open = () => { if (overlay) overlay.hidden = false; };
  const close = () => { if (overlay) overlay.hidden = true; };
  document.getElementById("accountBtn")?.addEventListener("click", open);
  document.getElementById("menuAccountBtn")?.addEventListener("click", open);
  document.getElementById("accountClose")?.addEventListener("click", close);
  overlay?.addEventListener("click", e => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  const guard = fn => async () => {
    try { await fn(); }
    catch (e) {
      closeAfterLogin = false;
      const messages = {
        "auth/popup-closed-by-user": "Accesso annullato.",
        "auth/popup-blocked": "Il browser ha bloccato la finestra Google: tocca di nuovo Continua con Google.",
        "auth/cancelled-popup-request": "Accesso annullato: tocca di nuovo Continua con Google.",
        "auth/operation-not-supported-in-this-environment": "Accesso Google non supportato qui: usa email e password.",
        "auth/invalid-credential": "Email o password non corretti.",
        "auth/wrong-password": "Email o password non corretti.",
        "auth/user-not-found": "Email o password non corretti.",
        "auth/email-already-in-use": "Esiste già un account con questa email: usa Accedi o Password dimenticata.",
        "auth/weak-password": "Password troppo debole: usa almeno 8 caratteri.",
        "auth/too-many-requests": "Troppi tentativi: aspetta qualche minuto e riprova.",
        "auth/network-request-failed": "Connessione non riuscita: controlla la rete e riprova."
      };
      setStatus(messages[e?.code] || "Operazione non riuscita. Controlla la connessione e riprova.");
    }
  };
  document.getElementById("accountGoogleBtn")?.addEventListener("click", guard(signInGoogle));
  document.getElementById("accountModeLogin")?.addEventListener("click", () => setAccountMode("login"));
  document.getElementById("accountModeRegister")?.addEventListener("click", () => setAccountMode("register"));
  document.getElementById("accountEmailBtn")?.addEventListener("click", guard(emailPasswordSubmit));
  document.getElementById("accountResetBtn")?.addEventListener("click", guard(sendPasswordReset));
  document.getElementById("accountVerifyBtn")?.addEventListener("click", guard(resendVerification));
  for (const id of ["accountEmailInput", "accountPasswordInput", "accountPasswordConfirmInput"]) {
    document.getElementById(id)?.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); guard(emailPasswordSubmit)(); }
    });
  }
  setAccountMode("login");
  document.getElementById("accountExportBtn")?.addEventListener("click", guard(exportData));
  document.getElementById("accountDeleteBtn")?.addEventListener("click", guard(deleteAccount));
  const signOut = guard(async () => {
    window.giroventiCloseBurger?.();
    close();
    const { auth, authMod } = await loadFirebase();
    unsubscribeDoc?.(); unsubscribeDoc = null;
    await authMod.signOut(auth);
    clearAccountLocalTraces();
    setStatus("Uscito. I preferiti restano su questo dispositivo.");
  });
  document.getElementById("accountSignOutBtn")?.addEventListener("click", signOut);
  document.getElementById("menuSignOutBtn")?.addEventListener("click", signOut);
  document.getElementById("accountSkipBtn")?.addEventListener("click", () => {
    close(); loginGateReady();
  });
  if (new URLSearchParams(location.search).get("account") === "login") open();
  if (FIRST_SCREEN_LOGIN) {
    const skip = document.getElementById("accountSkipBtn");
    if (skip) skip.hidden = false;
    const closeBtn = document.getElementById("accountClose");
    if (closeBtn) closeBtn.hidden = true;
    const title = document.getElementById("accountTitle");
    if (title) title.textContent = "Benvenuto su Giroventi";
    open();
  }
}

window.GiroventiAccount = {
  queueSave: queueCloudSave, syncAnalyticsConsent,
  isSignedIn: () => !!currentUser,
  authKnown: () => authKnown,
  openLogin: () => { document.getElementById("accountOverlay")?.removeAttribute("hidden"); }
};

bindUi();
syncAnalyticsConsent().catch(() => {});
window.addEventListener("giroventi-consent-changed", () => syncAnalyticsConsent().catch(() => {}));

loadFirebase().then(async ({ auth, authMod }) => {
  try { await authMod.getRedirectResult(auth); }
  catch (e) { setStatus(`Accesso Google non riuscito (${e?.code || "errore"}). Riprova o usa email e password.`);
    document.getElementById("accountOverlay")?.removeAttribute("hidden"); }
  authMod.onAuthStateChanged(auth, async user => {
    authKnown = true;
    window.dispatchEvent(new CustomEvent("giroventi-auth-changed",
      { detail: { signedIn: !!user } }));
    if (!user && localStorage.getItem(KEYS.owner)) {
      // Uscito dall'account: i preferiti di quell'account non restano
      // visibili sul dispositivo; rientrando si ricaricano da Firestore.
      localStorage.removeItem(KEYS.owner);
      clearAccountLocalTraces();
      writeLocalState(normalizeState({}));
    }
    if (FIRST_SCREEN_LOGIN) {
      if (user) finishLogin();
      loginGateReady();
    } else if (user && closeAfterLogin) {
      finishLogin();
    }
    renderAccount(user);
    if (user) {
      try { await startSync(user); }
      catch { setStatus("Accesso riuscito, sincronizzazione non riuscita: riproveremo."); }
    } else { unsubscribeDoc?.(); unsubscribeDoc = null; }
  });
}).catch(() => setStatus("Account momentaneamente non disponibile."));
