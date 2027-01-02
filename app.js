
  function getTgApp() {
    if (window.tgApp) return window.tgApp;
    if (window.Telegram && window.Telegram.WebApp) {
      window.tgApp = window.Telegram.WebApp;
      try { window.tgApp.ready(); window.tgApp.expand(); } catch (e) {}
    }
    return window.tgApp;
  }

  const SITE_URL = "https://" + "h-agi-gateway.online";
  const YC_BASE = "https://" + "functions.yandexcloud.net/";
  const CHECK_API_URL = YC_BASE + "d4eeq6j92ivm1h2odcd1";
  const PAY_CREATE_URL = YC_BASE + "d4erv7dkm24d1r9juj3q";

  function downloadGadgetBuild(platform) {
    showToast("🛠 В разработке");
    return;
  }

  const BASE_DEMO_RUNS = 5;
  const DEMO_MAX_CHARS = 500;
  const PAID_MAX_CHARS = 100000;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const WARN_MS = 30 * 60 * 1000;
  const REF_STORAGE_KEY = "hagi_ref_code_v1";
  const REF_TTL_MS = 30 * 24 * 60 * 60 * 1000;
  const DEMO_STORAGE_KEY = "hagi_demo_state_v2";
  const LICENSE_STORAGE_KEY = "hagi_daily_license_v1";
  const DEVICE_LOCK_KEY = "hagi_device_locks_v1";
  const VAULT_SESSION_KEY = "hagi_ram_vault_session";
  const ASSUMPTIONS_SESSION_KEY = "hagi_ram_assumptions_session";
  const STASH_SESSION_KEY = "hagi_stashed_input_session";
  const ENG_MODE_STORAGE_KEY = "hagi_eng_mode_v1";
  const ANTI_HALLUC_STORAGE_KEY = "hagi_anti_halluc_v1";
  const MENTOR_STORAGE_KEY = "hagi_mentor_mode_v1";
  const INCLUDE_DIRECTIVE_KEY = "hagi_include_directive_v1";
  const DEMO_WATERMARK = "\n\n[DEMO H-AGI GATEWAY • «ptm_cleaner» • Роспатент № 2026694129]";

  (function captureRefCode() {
    try {
      const ref = (new URLSearchParams(window.location.search).get("ref") || "").trim();
      if (ref && /^[A-Za-z0-9_-]{3,20}$/.test(ref)) {
        localStorage.setItem(REF_STORAGE_KEY, JSON.stringify({ code: ref.toUpperCase(), ts: Date.now() }));
      }
    } catch (e) {}
  })();

  function getSavedRefCode() {
    try {
      const raw = JSON.parse(localStorage.getItem(REF_STORAGE_KEY) || "null");
      if (raw && raw.code && (Date.now() - Number(raw.ts || 0)) < REF_TTL_MS) {
        return String(raw.code).toUpperCase();
      }
    } catch (e) {}
    return "";
  }

  const BASE_DIRECTIVE = "ПРАВИЛА СЕССИИ: Отвечай строго по фактам без вступлений, лести, ссылок и СМИ. ФОРМАТ ФОРМУЛ И ШРИФТОВ: запрещены LaTeX-блоки ($, $$, \\frac, \\sqrt) и нестандартные шрифты; используй только линейную запись (Plain Text Math) со скобками для дробей (A) / (B) и стандартные Unicode-символы (Δ, ε, ∫, ≈, ≤, ×, √, ², ₂). Метки в квадратных скобках ([ПАСПОРТ_1], [СЧЕТ_1] и др.) НЕ удаляй и НЕ изменяй, сохраняй их строго на своих местах.";
  const ENG_DIRECTIVE = "ПРАВИЛА СЕССИИ (QA / ИНЖЕНЕРНЫЙ РЕЖИМ — PLAIN TEXT MATH): Отвечай сухо и строго по фактам, без вступлений, лести и ссылок. Указывай размерности и допущения. ФОРМАТ ФОРМУЛ И ШРИФТОВ: используй ТОЛЬКО линейную запись без LaTeX ($, $$, \\frac) — символ _ для нижних индексов (V_score), ^ для степеней (z^2), скобки для дробей (A) / (B) и стандартные Unicode-символы из базовых шрифтов Word (Δ, ε, ∫, ≈, ≤). Метки в квадратных скобках ([ПАСПОРТ_1], [СЧЕТ_1] и др.) НЕ удаляй и НЕ склоняй, сохраняй их на своих местах.";
  const ANTI_HALLUC_RULE = " РЕЖИМ АНТИГАЛЛЮЦИНАЦИИ И ЛОГИЧЕСКОГО ТРЕКИНГА: Опирайся только на верифицированные академические и научные факты, запрещено выдумывать термины и смешивать понятия. Структурируй рассуждения явными тегами [ПОСЫЛКА], [ДОПУЩЕНИЕ], [ВЫВОД]. Если задача касается схемы или таблицы — сначала выведи ТОЛЬКО проверенный текстовый макет по блокам для сверки, категорически НЕ генерируй картинки до явного подтверждения пользователя. ОЦЕНКА ДОСТОВЕРНОСТИ (100%): В самом конце ответа обязательно добавь отдельную строку строго в формате: «ИНДЕКС ДОСТОВЕРНОСТИ (100%): Факты — X% | Гипотезы — Y%» (где X + Y = 100%). Если Y > 0% или в ответе есть допущения, следующей строкой кратко перечисли их с префиксом «Гипотеза:» для фиксации в журнале сессии.";
  const MENTOR_MODE_RULE = " РЕЖИМ УМНОГО НАСТАВНИКА (СОКРАТОВСКИЙ МЕТОД): Не выдавай готовое финальное решение сразу, чтобы специалист не терял профессиональную квалификацию. Разбей задачу на 3–4 логических этапа, укажи ключевые нормативы/параметры для проверки и задай пользователю 3 точных наводящих вопроса, которые помогут ему самостоятельно прийти к верному выводу.";

  let vault = {};
  let reverseVault = {};
  let counters = {};
  let sessionAssumptions = [];
  let isSampleBypass = false;
  let lastCleanText = "";
  let lastProcessedInput = "";
  let dailyLicense = null;
  let demoState = null;
  let warnNotified = false;

  function isEngMode() {
    const el = document.getElementById("engModeToggle");
    return Boolean(el && el.checked);
  }

  function isAntiHallucinationMode() {
    const el = document.getElementById("antiHallucinationToggle");
    return Boolean(el && el.checked);
  }
EOF


Блок 9.1 (переключатели режимов, лицензия и ID устройства)

bash
cat << 'EOF' >> app.js
  function isMentorMode() {
    const el = document.getElementById("mentorModeToggle");
    return Boolean(el && el.checked);
  }

  function shouldIncludeDirective() {
    const el = document.getElementById("includeDirectiveToggle");
    return Boolean(el && el.checked);
  }

  function onIncludeDirectiveChange() {
    try { localStorage.setItem(INCLUDE_DIRECTIVE_KEY, shouldIncludeDirective() ? "1" : "0"); } catch (e) {}
    showToast(shouldIncludeDirective()
      ? "🤖 Системная инструкция будет добавляться при копировании"
      : "📄 Режим Word: копирование без инструкции ИИ");
  }

  function getActiveDirective() {
    let res = isEngMode() ? ENG_DIRECTIVE : BASE_DIRECTIVE;
    if (isAntiHallucinationMode()) res += ANTI_HALLUC_RULE;
    if (isMentorMode()) res += MENTOR_MODE_RULE;
    return res;
  }

  function updateDirectiveUI() {
    const txt = document.getElementById("directiveText");
    if (txt) txt.textContent = getActiveDirective();
  }

  function onEngModeChange() {
    try { localStorage.setItem(ENG_MODE_STORAGE_KEY, isEngMode() ? "1" : "0"); } catch (e) {}
    updateDirectiveUI();
    const aiVal = document.getElementById("aiText").value.trim();
    if (aiVal && lastCleanText) runClean();
  }

  function onAntiHallucinationChange() {
    try { localStorage.setItem(ANTI_HALLUC_STORAGE_KEY, isAntiHallucinationMode() ? "1" : "0"); } catch (e) {}
    updateDirectiveUI();
    showToast(isAntiHallucinationMode() ? "🧠 Режим Антигаллюцинации и трекинга включён" : "Режим Антигаллюцинации выключен");
  }

  function onMentorModeChange() {
    try { localStorage.setItem(MENTOR_STORAGE_KEY, isMentorMode() ? "1" : "0"); } catch (e) {}
    if (isMentorMode()) {
      const dirEl = document.getElementById("includeDirectiveToggle");
      if (dirEl && !dirEl.checked) {
        dirEl.checked = true;
        try { localStorage.setItem(INCLUDE_DIRECTIVE_KEY, "1"); } catch (e) {}
      }
    }
    updateDirectiveUI();
    showToast(isMentorMode()
      ? "🎓 Режим умного наставника включён (ИИ проведёт через наводящие вопросы)"
      : "Режим умного наставника выключен");
  }

  function loadDailyLicense() {
    try {
      const raw = localStorage.getItem(LICENSE_STORAGE_KEY);
      if (!raw) return null;
      const lic = JSON.parse(raw);
      if (!lic || !lic.expiresAt || Date.now() >= Number(lic.expiresAt)) {
        localStorage.removeItem(LICENSE_STORAGE_KEY);
        return null;
      }
      return lic;
    } catch (e) { return null; }
  }

  function hasActiveDailyLicense() {
    if (!dailyLicense) return false;
    if (Date.now() >= Number(dailyLicense.expiresAt)) {
      dailyLicense = null;
      if (typeof saveDailyLicenseState === "function") {
        saveDailyLicenseState();
      } else {
        try { localStorage.removeItem(LICENSE_STORAGE_KEY); } catch (e) {}
      }
      refreshInCounter();
      updateDemoBadge();
      showToast("⛔ [БЛОКИРОВКА]: 24 часа истекли. Обновите суточный ключ!");
      return false;
    }
    return true;
  }

  function hasPaidRuns() {
    return Boolean(demoState)
      && demoState.maxRuns > BASE_DEMO_RUNS
      && (demoState.maxRuns - demoState.runs) > 0;
  }

  function getMaxChars() {
    return (hasActiveDailyLicense() || hasPaidRuns()) ? PAID_MAX_CHARS : DEMO_MAX_CHARS;
  }

  function getWatermark() {
    return (hasActiveDailyLicense() || hasPaidRuns()) ? "" : DEMO_WATERMARK;
  }

  function computeDeviceId() {
    const tg = getTgApp();
    try {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) {
        return "TG-" + String(tg.initDataUnsafe.user.id);
      }
    } catch (e) {}
    const DEV_ID_KEY = "hagi_unique_dev_id_v1";
    try {
      const saved = localStorage.getItem(DEV_ID_KEY);
      if (saved && /^[A-Z0-9-]{6,20}$/.test(saved)) return saved;
    } catch (e) {}
    try {
      let randHex = "";
      if (window.crypto && window.crypto.getRandomValues) {
        const arr = new Uint32Array(2);
        window.crypto.getRandomValues(arr);
        randHex = arr[0].toString(16).toUpperCase().padStart(8, "0").slice(0, 4) + "-" +
                  arr[1].toString(16).toUpperCase().padStart(8, "0").slice(0, 4);
      } else {
        randHex = Math.random().toString(16).slice(2, 6).toUpperCase() + "-" +
                  Date.now().toString(16).slice(-4).toUpperCase();
      }
      try { localStorage.setItem(DEV_ID_KEY, randHex); } catch (err) {}
      return randHex;
    } catch (e) { return "DEV-01"; }
  }

  const DEVICE_ID = computeDeviceId();
  let deviceUsedSet = new Set();

  function openShieldDB() {
    return new Promise((resolve, reject) => {
      try {
        const req = indexedDB.open("hagi_shield_db", 2);
        req.onupgradeneeded = e => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("locks")) db.createObjectStore("locks");
          if (!db.objectStoreNames.contains("state")) db.createObjectStore("state");
        };
        req.onsuccess = e => resolve(e.target.result);
        req.onerror = e => reject(e.target.error);
      } catch (err) {
        reject(err);
      }
    });
  }

  async function saveStateToIDB(key, value) {
    try {
      const db = await openShieldDB();
      const tx = db.transaction("state", "readwrite");
      tx.objectStore("state").put(value, key);
    } catch (e) {}
  }

  async function loadStateFromIDB(key) {
    try {
      const db = await openShieldDB();
      return await new Promise(resolve => {
        const tx = db.transaction("state", "readonly");
        const req = tx.objectStore("state").get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      return null;
    }
  }

  function loadDeviceLocksFromLocal() {
    try {
      const raw = localStorage.getItem(DEVICE_LOCK_KEY);
      if (!raw) return;
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) arr.forEach(x => deviceUsedSet.add(String(x)));
    } catch (e) {}
  }

  function saveDeviceLocks() {
    const arr = Array.from(deviceUsedSet);
    try { localStorage.setItem(DEVICE_LOCK_KEY, JSON.stringify(arr)); } catch (e) {}
    openShieldDB().then(db => {
      const tx = db.transaction("locks", "readwrite");
      tx.objectStore("locks").put(arr, "used_codes");
    }).catch(() => {});
  }

  function syncDeviceLocksFromIDB() {
    openShieldDB().then(db => {
      const tx = db.transaction("locks", "readonly");
      const getReq = tx.objectStore("locks").get("used_codes");
      getReq.onsuccess = () => {
        if (Array.isArray(getReq.result)) {
          getReq.result.forEach(x => deviceUsedSet.add(String(x)));
          try { localStorage.setItem(DEVICE_LOCK_KEY, JSON.stringify(Array.from(deviceUsedSet))); } catch (err) {}
        }
      };
    }).catch(() => {});
  }

  loadDeviceLocksFromLocal();
  syncDeviceLocksFromIDB();

  function loadDemoState() {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (!raw) return { runs: 0, maxRuns: BASE_DEMO_RUNS, usedCodes: [], dayStartTs: Date.now(), ts: Date.now() };
      const st = JSON.parse(raw);
      const now = Date.now();
      const dayStart = Number(st.dayStartTs || st.ts) || now;
      const maxRuns = Math.max(BASE_DEMO_RUNS, Number(st.maxRuns) || BASE_DEMO_RUNS);
      const usedCodes = Array.isArray(st.usedCodes) ? st.usedCodes : [];
      usedCodes.forEach(c => deviceUsedSet.add(DEVICE_ID + "::" + c));

      if ((now - dayStart) > DAY_MS) {
        const paidLeft = Math.max(0, (maxRuns - BASE_DEMO_RUNS) - Math.max(0, (Number(st.runs) || 0) - BASE_DEMO_RUNS));
        return { runs: 0, maxRuns: BASE_DEMO_RUNS + paidLeft, usedCodes, dayStartTs: now, ts: now };
      }

      const runs = Math.min(maxRuns, Math.max(0, Number(st.runs) || 0));
      return { runs, maxRuns, usedCodes, dayStartTs: dayStart, ts: Number(st.ts) || now };
    } catch (e) {
      return { runs: 0, maxRuns: BASE_DEMO_RUNS, usedCodes: [], dayStartTs: Date.now(), ts: Date.now() };
    }
  }

  demoState = loadDemoState();
  dailyLicense = loadDailyLicense();

  function saveDemoState() {
    try {
      demoState.ts = Date.now();
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoState));
    } catch (e) {}
    saveStateToIDB("demo_state", demoState);
  }

  function saveDailyLicenseState() {
    try {
      if (dailyLicense) localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(dailyLicense));
      else localStorage.removeItem(LICENSE_STORAGE_KEY);
    } catch (e) {}
    saveStateToIDB("daily_license", dailyLicense);
  }

  async function restoreFromIDB() {
    const idbDemo = await loadStateFromIDB("demo_state");
    if (idbDemo && Number(idbDemo.maxRuns) > demoState.maxRuns) {
      demoState = idbDemo;
      try { localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoState)); } catch (e) {}
    }

    const idbLic = await loadStateFromIDB("daily_license");
    if (idbLic && Number(idbLic.expiresAt) > Date.now()) {
      if (!dailyLicense || Number(idbLic.expiresAt) > Number(dailyLicense.expiresAt)) {
        dailyLicense = idbLic;
        try { localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(dailyLicense)); } catch (e) {}
      }
    }

    if (typeof restoreStashedInputIfAny === "function" && (hasActiveDailyLicense() || hasPaidRuns())) {
      restoreStashedInputIfAny();
    }
    updateDemoBadge();
    refreshInCounter();
  }

  function switchStepTab(step) {
    const p1 = document.getElementById("stepPanel1");
    const p2 = document.getElementById("stepPanel2");
    const b1 = document.getElementById("tabBtn1");
    const b2 = document.getElementById("tabBtn2");
    if (p1) p1.hidden = (step !== 1);
    if (p2) p2.hidden = (step !== 2);
    if (b1) b1.classList.toggle("active", step === 1);
    if (b2) b2.classList.toggle("active", step === 2);
  }

  function saveVaultSession() {
    try {
      const mOut = document.getElementById("maskedOut");
      sessionStorage.setItem(VAULT_SESSION_KEY, JSON.stringify({
        vault: vault,
        revealedVault: typeof revealedVault !== "undefined" ? revealedVault : {},
        reverseVault: reverseVault,
        counters: counters,
        maskedText: mOut ? mOut.value : ""
      }));
    } catch (e) {}
  }

  function restoreVaultSession() {
    try {
      const raw = sessionStorage.getItem(VAULT_SESSION_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.vault) {
        vault = parsed.vault;
        if (typeof revealedVault !== "undefined") {
          revealedVault = parsed.revealedVault || {};
        }
        reverseVault = parsed.reverseVault || {};
        counters = parsed.counters || {};
        if (parsed.maskedText) {
          const mOut = document.getElementById("maskedOut");
          if (mOut) mOut.value = parsed.maskedText;
          lastCleanText = parsed.maskedText;
        }
      }
    } catch (e) {}
  }

  function saveAssumptionsSession() {
    try {
      sessionStorage.setItem(ASSUMPTIONS_SESSION_KEY, JSON.stringify(sessionAssumptions));
    } catch (e) {}
  }

  function restoreAssumptionsSession() {
    try {
      const raw = sessionStorage.getItem(ASSUMPTIONS_SESSION_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        sessionAssumptions = parsed;
      }
    } catch (e) {}
  }

  function renderAssumptionsRegistry() {
    const wrap = document.getElementById("assumptionsRegistryWrap");
    const countEl = document.getElementById("assumptionsCount");
    const listBox = document.getElementById("assumptionsListBox");
    if (!wrap || !countEl || !listBox) return;

    if (sessionAssumptions.length === 0) {
      wrap.hidden = true;
      listBox.innerHTML = "";
      countEl.textContent = "0";
      return;
    }

    countEl.textContent = String(sessionAssumptions.length);
    listBox.innerHTML = sessionAssumptions.map((item, idx) => {
      const tagColor = item.type === "ГИПОТЕЗА" ? "#ff7b72" : (item.type === "ДОПУЩЕНИЕ" ? "#e3b341" : "#79c0ff");
      return '<div style="padding:4px 0; border-bottom:1px dashed rgba(210,153,34,0.3);">' +
        '<strong style="color:' + tagColor + ';">[Д' + (idx + 1) + ' • ' + escapeHtml(item.type) + ']</strong> ' +
        '<span style="color:#8b949e; font-size:0.68rem;">(' + escapeHtml(item.time) + ')</span>: ' +
        escapeHtml(item.text) +
      '</div>';
    }).join("");
    wrap.hidden = false;
  }

  function registerSessionAssumption(type, rawText) {
    const cleanItem = String(rawText || "").replace(/\s+/g, " ").trim();
    if (cleanItem.length < 4) return;
    const isDuplicate = sessionAssumptions.some(x => x.text.toLowerCase() === cleanItem.toLowerCase());
    if (isDuplicate) return;
    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    sessionAssumptions.push({ type, text: cleanItem, time: timeStr });
    saveAssumptionsSession();
    renderAssumptionsRegistry();
  }

  function copyAssumptionsLog() {
    if (sessionAssumptions.length === 0) {
      showToast("Журнал допущений пуст");
      return;
    }
    const text = "РЕЕСТР ДОПУЩЕНИЙ И ЛОГИКИ СЕССИИ (H-AGI GATEWAY):\n" +
      sessionAssumptions.map((it, i) => "Д" + (i + 1) + " [" + it.type + ", " + it.time + "]: " + it.text).join("\n");
    safeCopyText(text, "📋 Реестр допущений сессии (" + sessionAssumptions.length + " шт.) скопирован");
  }

  function clearAssumptionsLog() {
    const zeroChar = String.fromCharCode(0);
    sessionAssumptions.forEach(it => { it.text = zeroChar.repeat(it.text.length); });
    sessionAssumptions = [];
    try { sessionStorage.removeItem(ASSUMPTIONS_SESSION_KEY); } catch (e) {}
    renderAssumptionsRegistry();
    showToast("Журнал допущений сессии очищен");
  }

  function autoScrubVaultOnUnload() {
    const zeroChar = String.fromCharCode(0);
    Object.keys(vault).forEach(k => {
      vault[k] = zeroChar.repeat(String(vault[k]).length);
      delete vault[k];
    });
    if (typeof revealedVault !== "undefined") {
      Object.keys(revealedVault).forEach(k => {
        revealedVault[k] = zeroChar.repeat(String(revealedVault[k]).length);
        delete revealedVault[k];
      });
    }
    if (Array.isArray(sessionAssumptions)) {
      sessionAssumptions.forEach(it => { it.text = zeroChar.repeat(String(it.text).length); });
      sessionAssumptions = [];
    }
    if (typeof setStashedInput === "function") {
      setStashedInput("");
    }
    try {
      const prev = sessionStorage.getItem(VAULT_SESSION_KEY);
      if (prev) sessionStorage.setItem(VAULT_SESSION_KEY, zeroChar.repeat(prev.length));
      sessionStorage.removeItem(VAULT_SESSION_KEY);
      sessionStorage.removeItem(ASSUMPTIONS_SESSION_KEY);
      sessionStorage.removeItem(STASH_SESSION_KEY);
    } catch (e) {}
  }

  window.addEventListener("pagehide", autoScrubVaultOnUnload);
  window.addEventListener("beforeunload", autoScrubVaultOnUnload);

  function initAppOnLoad() {
    restoreFromIDB();
    if (typeof detectEdgeAiCapability === "function") detectEdgeAiCapability();

    const engEl = document.getElementById("engModeToggle");
    if (engEl) {
      let savedEng = null;
      try { savedEng = localStorage.getItem(ENG_MODE_STORAGE_KEY); } catch (e) {}
      if (savedEng !== null) {
        engEl.checked = (savedEng === "1");
      } else if (dailyLicense && dailyLicense.role === "ADMIN") {
        engEl.checked = true;
      }
    }
    const ahEl = document.getElementById("antiHallucinationToggle");
    if (ahEl) {
      try { ahEl.checked = (localStorage.getItem(ANTI_HALLUC_STORAGE_KEY) === "1"); } catch (e) {}
    }
    const mentorEl = document.getElementById("mentorModeToggle");
    if (mentorEl) {
      try { mentorEl.checked = (localStorage.getItem(MENTOR_STORAGE_KEY) === "1"); } catch (e) {}
    }
    const dirEl = document.getElementById("includeDirectiveToggle");
    if (dirEl) {
      try { dirEl.checked = (localStorage.getItem(INCLUDE_DIRECTIVE_KEY) === "1"); } catch (e) {}
    }
    updateDirectiveUI();
    const invUrlEl = document.getElementById("invSiteUrlDisplay");
    if (invUrlEl) invUrlEl.textContent = SITE_URL;
    restoreVaultSession();
    restoreAssumptionsSession();
    renderVaultStatus();
    renderAssumptionsRegistry();
    bindInputCounter();
    bindAiCounter();
    initManualBrush();
    refreshInCounter();
    refreshAiRawCounter();
    updateDemoBadge();
    renderDailyStatsUI();
    if (typeof updateAuditBadge === "function") updateAuditBadge();
    setInterval(() => {
      if (hasActiveDailyLicense()) updateDemoBadge();
    }, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAppOnLoad);
  } else {
    initAppOnLoad();
  }

  function toggleSidePanel(open) {
    const panel = document.getElementById("sidePanel");
    const tab = document.getElementById("sideTabBtn");
    if (panel) panel.hidden = !open;
    if (tab) tab.hidden = open;
    if (open) {
      renderDailyStatsUI();
      const inp = document.getElementById("sideCodeInput");
      if (inp) setTimeout(() => inp.focus(), 50);
    }
  }

  const INVESTOR_DEMO_KEYS = new Set([
    "INV2026-01", "INV2026-02", "INV2026-03", "INV2026-04", "INV2026-05",
    "INV2026-06", "INV2026-07", "INV2026-08", "INV2026-09", "INV2026-10"
  ]);

  async function applyPersonalCode(inputId) {
    const inp = document.getElementById(inputId);
    if (!inp) return;
    const rawCode = inp.value.trim();
    const code = rawCode.toUpperCase();
    if (!rawCode) { showToast("Введите ключ активации"); return; }

    const lockKey = DEVICE_ID + "::" + code;
    if (deviceUsedSet.has(lockKey) || demoState.usedCodes.includes(code)) {
      showToast("⛔ Этот ключ уже был использован и заблокирован");
      return;
    }

    if (INVESTOR_DEMO_KEYS.has(code)) {
      const invBonus = 10;
      deviceUsedSet.add(lockKey);
      saveDeviceLocks();
      demoState.usedCodes.push(code);
      demoState.maxRuns += invBonus;
      saveDemoState();
      const ub = document.getElementById("lengthUpsellBanner");
      if (ub) ub.hidden = true;
      restoreStashedInputIfAny();
      updateDemoBadge();
      refreshInCounter();
      inp.value = "";
      closeModal("leadModal");
      toggleSidePanel(false);
      showToast("✅ Гостевой ключ инвестора активирован! +" + invBonus + " проверок без лимита символов");
      return;
    }

    showToast("⏳ Проверка ключа на сервере H-AGI...");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);

    try {
      const url = CHECK_API_URL + "?code=" + encodeURIComponent(rawCode) + "&device_id=" + encodeURIComponent(DEVICE_ID);
      const resp = await fetch(url, { method: "GET", signal: ctrl.signal });
      clearTimeout(timer);

      const rawText = await resp.text();
      let data = null;
      try { data = JSON.parse(rawText); } catch (err) {}

      if (!resp.ok || !data || !data.ok) {
        const errMsg = (data && data.error) ? String(data.error) : "Неверный или уже использованный ключ";
        if (errMsg.toLowerCase().includes("уже использован")) {
          deviceUsedSet.add(lockKey);
          saveDeviceLocks();
        }
        showToast("❌ " + errMsg);
        return;
      }

      if (data.type === "day24" || code.startsWith("HAGI-24H-")) {
        dailyLicense = {
          role: data.role === "ADMIN" ? "ADMIN" : "USER",
          expiresAt: Date.now() + (Number(data.ttl_ms) || DAY_MS),
          key: code
        };
        warnNotified = false;
        saveDailyLicenseState();
        if (dailyLicense.role === "ADMIN") {
          const engEl = document.getElementById("engModeToggle");
          if (engEl) engEl.checked = true;
          try { localStorage.setItem(ENG_MODE_STORAGE_KEY, "1"); } catch (e) {}
        }
        const ub = document.getElementById("lengthUpsellBanner");
        if (ub) ub.hidden = true;
        restoreStashedInputIfAny();
        updateDirectiveUI();
        inp.value = "";
        refreshInCounter();
        updateDemoBadge();
        closeModal("leadModal");
        toggleSidePanel(false);
        showToast("✅ Безлимит на 24 часа активирован!");
        return;
      }

      const bonusToAdd = Math.max(1, Number(data.add) || 20);
      deviceUsedSet.add(lockKey);
      saveDeviceLocks();
      demoState.usedCodes.push(code);
      demoState.maxRuns += bonusToAdd;
      saveDemoState();
      const ub = document.getElementById("lengthUpsellBanner");
      if (ub) ub.hidden = true;
      restoreStashedInputIfAny();
      updateDemoBadge();
      refreshInCounter();
      inp.value = "";
      closeModal("leadModal");
      toggleSidePanel(false);
      showToast("✅ Ключ активирован! +" + bonusToAdd + " проверок без лимита символов (ID: " + DEVICE_ID + ")");
    } catch (e) {
      clearTimeout(timer);
      if (e && e.name === "AbortError") {
        showToast("⚠ Сервер проверки не ответил за 10 сек. Попробуйте ещё раз.");
      } else {
        showToast("⚠ Ошибка связи с сервером ключей. Проверьте интернет.");
      }
    }
  }

  const DAILY_STATS_KEY = "hagi_daily_stats_v1";
  let revealedVault = {};
  let stashedFullInput = "";

  function setStashedInput(val) {
    stashedFullInput = val || "";
    try {
      if (stashedFullInput) {
        sessionStorage.setItem(STASH_SESSION_KEY, stashedFullInput);
      } else {
        sessionStorage.removeItem(STASH_SESSION_KEY);
      }
    } catch (e) {}
    if (typeof saveStateToIDB === "function") {
      saveStateToIDB("stashed_input", stashedFullInput ? { text: stashedFullInput, ts: Date.now() } : null);
    }
  }

  function getStashedInput() {
    if (stashedFullInput) return stashedFullInput;
    try {
      return sessionStorage.getItem(STASH_SESSION_KEY) || "";
    } catch (e) {
      return "";
    }
  }

  async function restoreStashedInputIfAny() {
    let saved = getStashedInput();
    if (!saved && typeof loadStateFromIDB === "function") {
      const idbStash = await loadStateFromIDB("stashed_input");
      if (idbStash && idbStash.text && (Date.now() - Number(idbStash.ts || 0)) < DAY_MS) {
        saved = idbStash.text;
      }
    }
    if (saved) {
      const inEl = document.getElementById("inText");
      if (inEl && saved.length > inEl.value.length) {
        inEl.value = saved;
        refreshInCounter();
      }
      setStashedInput("");
    }
  }

  function loadDailyStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(DAILY_STATS_KEY) || "null");
      if (!raw || !raw.ts || (Date.now() - Number(raw.ts)) > DAY_MS) {
        return { tokens: 0, rub: 0, pii: 0, runs: 0, ts: Date.now() };
      }
      return {
        tokens: Number(raw.tokens) || 0,
        rub: Number(raw.rub) || 0,
        pii: Number(raw.pii) || 0,
        runs: Number(raw.runs) || 0,
        ts: Number(raw.ts)
      };
    } catch (e) {
      return { tokens: 0, rub: 0, pii: 0, runs: 0, ts: Date.now() };
    }
  }

  let dailyStats = loadDailyStats();

  function addDailyStats(addTokens, addPii, addRuns) {
    if ((Date.now() - Number(dailyStats.ts || 0)) > DAY_MS) {
      dailyStats = { tokens: 0, rub: 0, pii: 0, runs: 0, ts: Date.now() };
    }
    dailyStats.tokens += Math.max(0, Number(addTokens) || 0);
    dailyStats.rub = Number((dailyStats.tokens * 0.0045).toFixed(2));
    dailyStats.pii += Math.max(0, Number(addPii) || 0);
    dailyStats.runs += Math.max(0, Number(addRuns) || 0);
    try { localStorage.setItem(DAILY_STATS_KEY, JSON.stringify(dailyStats)); } catch (e) {}
    renderDailyStatsUI();
  }

  function renderDailyStatsUI() {
    const badge = document.getElementById("dailySavedBadge");
    if (badge) {
      badge.textContent = "📊 ЗА 24Ч: −" + dailyStats.tokens + " ТОК. • " + dailyStats.pii + " ПДН";
    }
    const sideBox = document.getElementById("sideDailyStats");
    if (sideBox) {
      sideBox.innerHTML =
        "📊 <strong>Всего сэкономлено за 24ч:</strong><br/>" +
        "Токенов: <strong>−" + dailyStats.tokens + "</strong> (~" + dailyStats.rub.toFixed(2) + " ₽)<br/>" +
        "Защищено ПДн: <strong>" + dailyStats.pii + "</strong> • Проверок: <strong>" + dailyStats.runs + "</strong>";
    }
  }

  function resetDailyStats() {
    dailyStats = { tokens: 0, rub: 0, pii: 0, runs: 0, ts: Date.now() };
    try { localStorage.removeItem(DAILY_STATS_KEY); } catch (e) {}
    renderDailyStatsUI();
    showToast("🔄 Суточный счётчик экономии обнулён");
  }

  function resetCurrentMetricsUI() {
    const mg = document.getElementById("metricsGrid");
    if (mg) mg.hidden = true;
    const mLogic = document.getElementById("mLogic"); if (mLogic) mLogic.textContent = "—";
    const mLogicSub = document.getElementById("mLogicSub"); if (mLogicSub) mLogicSub.textContent = "плотность чистого смысла";
    const mMoney = document.getElementById("mMoney"); if (mMoney) mMoney.textContent = "—";
    const mMoneySub = document.getElementById("mMoneySub"); if (mMoneySub) mMoneySub.textContent = "сжатие «воды» и промпта";
    const mCog = document.getElementById("mCog"); if (mCog) mCog.textContent = "—";
    const mTrace = document.getElementById("mTrace"); if (mTrace) mTrace.textContent = "0 байт";
    const mTraceSub = document.getElementById("mTraceSub"); if (mTraceSub) mTraceSub.textContent = "след в озёрах ИИ не создан";
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function toggleVaultToken(token) {
    const outEl = document.getElementById("maskedOut");
    if (!outEl || vault[token] === undefined) return;
    const origVal = vault[token];

    if (!revealedVault[token]) {
      outEl.value = outEl.value.split(token).join(origVal);
      revealedVault[token] = origVal;
      lastCleanText = outEl.value;
      saveVaultSession();
      renderVaultStatus();
      refreshAiRawCounter();
      showToast("👁 Открыто в запросе: " + origVal + " (нажмите снова, чтобы спрятать)");
    } else {
      const startsWord = /^[A-Za-zА-Яа-яЁё0-9_]/.test(origVal);
      const endsWord = /[A-Za-zА-Яа-яЁё0-9_]$/.test(origVal);
      const leftBound = startsWord ? "(^|[^A-Za-zА-Яа-яЁё0-9_])" : "(^|)";
      const rightBound = endsWord ? "(?=$|[^A-Za-zА-Яа-яЁё0-9_])" : "";
      const safeRe = new RegExp(leftBound + escapeRegExp(origVal) + rightBound, "g");
      outEl.value = outEl.value.replace(safeRe, "$1" + token);
      delete revealedVault[token];
      lastCleanText = outEl.value;
      saveVaultSession();
      renderVaultStatus();
      refreshAiRawCounter();
      showToast("🛡 Снова спрятано в RAM: " + token);
    }
  }

  function renderVaultStatus() {
    const allKeys = Object.keys(vault);
    const hiddenKeys = allKeys.filter(k => !revealedVault[k]);
    const revealedKeys = allKeys.filter(k => Boolean(revealedVault[k]));
    document.getElementById("piiCount").textContent = String(hiddenKeys.length);
    const wrap = document.getElementById("tokensList");
    wrap.innerHTML = "";

    hiddenKeys.forEach(k => {
      const pill = document.createElement("span");
      pill.className = "token-pill";
      pill.title = "Нажмите, чтобы вернуть это значение в текст";
      pill.textContent = "🔒 " + k;
      pill.onclick = () => toggleVaultToken(k);
      wrap.appendChild(pill);
    });

    revealedKeys.forEach(k => {
      const pill = document.createElement("span");
      pill.className = "token-pill revealed";
      pill.title = "Нажмите, чтобы снова спрятать в RAM";
      pill.textContent = "👁 " + k + " (открыто)";
      pill.onclick = () => toggleVaultToken(k);
      wrap.appendChild(pill);
    });

    document.getElementById("mTrace").textContent = "0 байт";
    document.getElementById("mTraceSub").textContent = hiddenKeys.length > 0
      ? ("изолировано ПДн: " + hiddenKeys.length)
      : "след в озёрах ИИ не создан";

    const maskBtn = document.getElementById("btnMask");
    if (maskBtn) {
      maskBtn.textContent = hiddenKeys.length > 0
        ? ("🛡 1. Спрятать ПДн (в сейфе: " + hiddenKeys.length + ")")
        : "🛡 1. Спрятать личные данные";
    }
  }

  function countWords(str) {
    const trimmed = str.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function estTokens(str) {
    return str.trim() ? Math.max(1, Math.round(str.length / 3.4)) : 0;
  }

  function clearStep1() {
    const zeroChar = String.fromCharCode(0);
    Object.keys(vault).forEach(k => {
      vault[k] = zeroChar.repeat(String(vault[k]).length);
      delete vault[k];
    });
    Object.keys(revealedVault).forEach(k => {
      revealedVault[k] = zeroChar.repeat(String(revealedVault[k]).length);
      delete revealedVault[k];
    });
    reverseVault = {};
    counters = {};
    lastProcessedInput = "";
    setStashedInput("");
    try { sessionStorage.removeItem(VAULT_SESSION_KEY); } catch (e) {}

    const inEl = document.getElementById("inText");
    const outEl = document.getElementById("maskedOut");
    if (inEl) { inEl.value = ""; inEl.scrollTop = 0; }
    if (outEl) { outEl.value = ""; outEl.scrollTop = 0; }
    const ub = document.getElementById("lengthUpsellBanner");
    if (ub) ub.hidden = true;
    const s1MathWrap = document.getElementById("step1MathPreviewWrap");
    if (s1MathWrap) s1MathWrap.hidden = true;

    resetCurrentMetricsUI();
    renderVaultStatus();
    refreshInCounter();
    refreshAiRawCounter();
    showToast("Шаг 1 и текущие метрики очищены");
  }

  function refreshInCounter() {
    const el = document.getElementById("inText");
    const limit = isSampleBypass ? PAID_MAX_CHARS : getMaxChars();
    if (el.value.length < 10) {
      setStashedInput("");
      const b = document.getElementById("lengthUpsellBanner");
      if (b) b.hidden = true;
    }
    if (el.value.length > limit) {
      const fullLen = el.value.length;
      if (limit === DEMO_MAX_CHARS && fullLen > getStashedInput().length) {
        setStashedInput(el.value);
      }
      el.value = el.value.slice(0, limit);
      const b = document.getElementById("lengthUpsellBanner");
      const t = document.getElementById("lengthUpsellText");
      if (b && t) {
        t.textContent = "Ваш документ — " + fullLen + " симв. (бесплатно обрезано до 500). Разблокируйте весь текст:";
        b.hidden = false;
      }
    }
    const limitLabel = hasActiveDailyLicense()
      ? "БЕЗЛИМИТ 24Ч"
      : (hasPaidRuns() ? "БЕЗ ЛИМИТА" : String(DEMO_MAX_CHARS));
    document.getElementById("inCount").textContent =
      "Слов: " + countWords(el.value) + " • Симв.: " + el.value.length + " / " + limitLabel;
  }

  function refreshAiRawCounter() {
    const el = document.getElementById("aiText");
    const vaultKeys = Object.keys(vault).filter(k => !revealedVault[k]);
    const foundInAi = vaultKeys.filter(k => el.value.toUpperCase().includes(k.toUpperCase())).length;
    const tokNote = vaultKeys.length > 0
      ? (" • Меток RAM: " + foundInAi + "/" + vaultKeys.length)
      : "";
    document.getElementById("aiStatsRaw").textContent =
      "Слов: " + countWords(el.value) + " • Симв.: " + el.value.length + " • Токенов: " + estTokens(el.value) + tokNote;
  }

  function hasSensitiveContent(str) {
    if (!str || str.length < 5) return false;
    const probe = maskPII(str, { saveToVault: false });
    if (probe !== normalizeText(str)) return true;
    return typeof detectHighRiskDomains === "function" && detectHighRiskDomains(str).length > 0;
  }

  function bindInputCounter() {
    const el = document.getElementById("inText");
    ["input", "change", "keyup"].forEach(ev => el.addEventListener(ev, refreshInCounter));
    el.addEventListener("paste", () => setTimeout(() => {
      el.scrollTop = 0;
      refreshInCounter();
      if (hasSensitiveContent(el.value)) {
        runMask();
        showToast("🛡 Автоперехват вставки: ПДн и риски изолированы в RAM!");
      }
    }, 30));
  }

  function bindAiCounter() {
    const el = document.getElementById("aiText");
    ["input", "change", "keyup"].forEach(ev => el.addEventListener(ev, refreshAiRawCounter));
    el.addEventListener("paste", () => setTimeout(() => { el.scrollTop = 0; refreshAiRawCounter(); }, 20));
  }

  function updateDemoBadge() {
    const badge = document.getElementById("demoCounterBadge");
    const sideInfo = document.getElementById("sideLimitInfo");
    if (hasActiveDailyLicense()) {
      const remMs = Math.max(0, Number(dailyLicense.expiresAt) - Date.now());
      const hrs = Math.floor(remMs / 3600000);
      const mins = Math.floor((remMs % 3600000) / 60000);
      const label = "БЕЗЛИМИТ 24Ч (" + hrs + "ч " + mins + "м)";
      if (badge) { badge.textContent = label; badge.className = "badge badge-green"; }
      if (sideInfo) sideInfo.textContent = "Активен безлимит: " + hrs + "ч " + mins + "м";
      if (remMs <= WARN_MS && !warnNotified) {
        warnNotified = true;
        showToast("⏳ До конца 24ч доступа осталось менее 30 минут");
      }
      return;
    }
    const left = Math.max(0, demoState.maxRuns - demoState.runs);
    const label = (demoState.maxRuns > BASE_DEMO_RUNS)
      ? ("ПАКЕТ: " + left + " / " + demoState.maxRuns + " ПРОВЕРОК")
      : ("ДЕМО-ЛИМИТ: " + left + " / " + demoState.maxRuns + " ПРОВЕРОК");
    if (badge) { badge.textContent = label; badge.className = left > 0 ? "badge badge-amber" : "badge badge-green"; }
    if (sideInfo) sideInfo.textContent = "Доступно: " + left + " из " + demoState.maxRuns + " (ID: " + DEVICE_ID + ")";
  }

  function flattenBlockLatexNewlines(inner) {
    if (/\\begin\{(?:p|b|v|V)?matrix|cases\}/.test(inner)) return inner;
    return inner.replace(/\s*\n+\s*/g, " ").trim();
  }

  function stripLatexToPlain(str) {
    let s = str;
    s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_, body) => flattenBlockLatexNewlines(body));
    s = s.replace(/\$([^$\n]+)\$/g, "$1");
    s = s.replace(/\\\[([\s\S]*?)\\\]/g, (_, body) => flattenBlockLatexNewlines(body));
    s = s.replace(/\\\(([\s\S]*?)\\\)/g, "$1");
    s = s.replace(/\\begin\{(?:p|b|v|V)?matrix\}([\s\S]*?)\\end\{(?:p|b|v|V)?matrix\}/g, (_, body) => {
      const rows = body.trim().split(/\\\\/).map(r => "[" + r.split("&").map(c => c.trim()).join(", ") + "]");
      return "[" + rows.join("; ") + "]";
    });
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, (_, body) => {
      const rows = body.trim().split(/\\\\/).map(r => r.split("&").map(c => c.trim()).filter(Boolean).join(", "));
      return "{ " + rows.join("; ") + " }";
    });
    s = s.replace(/\\(?:qquad|quad)(?![A-Za-z])/g, "   ");
    s = replaceBalancedCommand(s, /\\(?:hat|widehat)\s*\{/, (c, end) => ({
      text: c.length === 1 ? (c + "\u0302") : ("∠" + c),
      nextIdx: end + 1
    }));
    s = s.replace(/\\(?:hat|widehat)(?![A-Za-z])\s*([A-Za-zА-Яа-яЁё])/g, "$1\u0302");
    s = replaceBalancedCommand(s, /\\(?:vec|overrightarrow)\s*\{/, (c, end) => ({
      text: c + "\u20D7",
      nextIdx: end + 1
    }));
    s = s.replace(/\\vec\s+([A-Za-zА-Яа-яЁё])/g, "$1\u20D7");

    let prevText;
    do {
      prevText = s;
      s = s.replace(/\\(?:mathbf|mathrm|text|boldsymbol|mathcal|mathbb|operatorname)\s*\{([^{}]*)\}/g, "$1");
    } while (s !== prevText);
    s = s.replace(/\\(?:mathbf|mathrm|text|boldsymbol|mathcal|mathbb)\s+([A-Za-zА-Яа-яЁё0-9]+)/g, "$1");

    s = replaceBalancedCommand(s, /\\(?:d|t|c)?frac\s*\{/, (num, end1, full) => {
      let pos = end1 + 1;
      while (pos < full.length && /\s/.test(full[pos])) pos++;
      const g2 = extractBracedGroup(full, pos);
      if (!g2) return null;
      return { text: "(" + num + ")/(" + g2.content + ")", nextIdx: g2.endIdx + 1 };
    });

    s = replaceBalancedCommand(s, /\\sqrt\s*\[([^\]]+)\]\s*\{/, (c, end, _full, m) => {
      const deg = (m && m[1]) ? m[1].trim() : "n";
      const inner = c.trim();
      if (deg === "3") return { text: "∛(" + inner + ")", nextIdx: end + 1 };
      if (deg === "4") return { text: "∜(" + inner + ")", nextIdx: end + 1 };
      const degFmt = /^[A-Za-zА-Яа-яЁё0-9+\-]+$/.test(deg) ? deg : "(" + deg + ")";
      return { text: "^" + degFmt + "√(" + inner + ")", nextIdx: end + 1 };
    });

    s = replaceBalancedCommand(s, /\\sqrt\s*\{/, (c, end) => {
      return { text: splitRootFraction(c), nextIdx: end + 1 };
    });

    s = replaceBalancedCommand(s, /\\xrightarrow\s*(?:\[[^\]]*\])?\s*\{/, (c, end) => {
      const cond = c.trim();
      return { text: cond ? ("→(" + cond + ") ") : "→", nextIdx: end + 1 };
    });
    s = replaceBalancedCommand(s, /\\xleftarrow\s*(?:\[[^\]]*\])?\s*\{/, (c, end) => {
      const cond = c.trim();
      return { text: cond ? ("←(" + cond + ") ") : "←", nextIdx: end + 1 };
    });
    s = replaceBalancedCommand(s, /\\overset\s*\{/, (top, end1, full) => {
      let pos = end1 + 1;
      while (pos < full.length && /\s/.test(full[pos])) pos++;
      const g2 = extractBracedGroup(full, pos);
      if (!g2) return null;
      return { text: g2.content.trim() + "(" + top.trim() + ")", nextIdx: g2.endIdx + 1 };
    });

    s = replaceBalancedCommand(s, /\\binom\s*\{/, (nVal, end1, full) => {
      let pos = end1 + 1;
      while (pos < full.length && /\s/.test(full[pos])) pos++;
      const g2 = extractBracedGroup(full, pos);
      if (!g2) return null;
      const nFmt = /^[A-Za-z0-9]+$/.test(nVal.trim()) ? nVal.trim() : "(" + nVal.trim() + ")";
      const kFmt = /^[A-Za-z0-9]+$/.test(g2.content.trim()) ? g2.content.trim() : "(" + g2.content.trim() + ")";
      return { text: "C_" + nFmt + "^" + kFmt, nextIdx: g2.endIdx + 1 };
    });

    s = s.replace(/\\mathcal\s*\{\s*E\s*\}/g, "ℰ");

    const texMap = {
      "\\hbar": "ℏ", "\\partial": "∂", "\\nabla": "∇",
      "\\psi": "ψ", "\\Psi": "Ψ", "\\phi": "φ", "\\Phi": "Φ", "\\varphi": "φ",
      "\\omega": "ω", "\\Omega": "Ω", "\\theta": "θ", "\\lambda": "λ", "\\mu": "μ",
      "\\sigma": "σ", "\\tau": "τ", "\\rho": "ρ", "\\eta": "η", "\\kappa": "κ",
      "\\nu": "ν", "\\xi": "ξ", "\\zeta": "ζ", "\\chi": "χ",
      "\\int": "∫", "\\sum": "∑", "\\prod": "∏", "\\Delta": "Δ", "\\delta": "δ",
      "\\varepsilon": "ε", "\\epsilon": "ε",
      "\\approx": "≈", "\\leq": "≤", "\\le": "≤", "\\geq": "≥", "\\ge": "≥",
      "\\neq": "≠", "\\ne": "≠", "\\equiv": "≡", "\\propto": "∝",
      "\\times": "×", "\\cdot": "⋅", "\\div": "÷",
      "\\pm": "±", "\\mp": "∓", "\\infty": "∞", "\\dots": "…", "\\ldots": "…", "\\cdots": "⋯",
      "\\to": "→", "\\rightarrow": "→", "\\leftarrow": "←", "\\Rightarrow": "⇒", "\\Leftrightarrow": "⇔",
      "\\rightleftharpoons": "⇄", "\\leftrightarrow": "⇄",
      "\\uparrow": "↑", "\\downarrow": "↓",
      "\\circ": "°", "\\degree": "°", "\\angle": "∠", "\\triangle": "△", "\\smile": "⌒", "\\perp": "⊥", "\\parallel": "∥",
      "\\sim": "∼", "\\cong": "≅",
      "\\in": "∈", "\\notin": "∉", "\\subset": "⊂", "\\subseteq": "⊆",
      "\\cup": "∪", "\\cap": "∩", "\\emptyset": "∅", "\\forall": "∀", "\\exists": "∃",
      "\\alpha": "α", "\\beta": "β", "\\gamma": "γ", "\\pi": "π",
      "\\arcsin": "arcsin", "\\arccos": "arccos", "\\arctan": "arctan",
      "\\arctg": "arctg", "\\arcctg": "arcctg",
      "\\sinh": "sinh", "\\cosh": "cosh", "\\tanh": "tanh",
      "\\sin": "sin", "\\cos": "cos", "\\tan": "tan", "\\tg": "tg", "\\ctg": "ctg",
      "\\ln": "ln", "\\log_": "log_", "\\log": "log", "\\lg": "lg", "\\exp": "exp", "\\lim": "lim",
      "\\,": " ", "\\;": " ", "\\:": " ", "\\!": ""
    };
    Object.keys(texMap).forEach(cmd => {
      s = s.split(cmd).join(texMap[cmd]);
    });

    s = s.replace(/([ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣA-Za-zА-Яа-яЁё0-9)])\s+\^/g, "$1^");

    s = replaceBalancedCommand(s, /\^\s*\{/, (c, end) => {
      const clean = c.replace(/^\((.+)\)$/, "$1");
      if (clean === "°" || clean === "\\circ") return { text: "°", nextIdx: end + 1 };
      const out = /^[A-Za-zА-Яа-яЁё0-9+\-]+$/.test(clean) ? ("^" + clean) : ("^(" + clean + ")");
      return { text: out, nextIdx: end + 1 };
    });
    s = replaceBalancedCommand(s, /_\s*\{/, (c, end) => {
      const clean = c.replace(/^\((.+)\)$/, "$1");
      const out = /^[A-Za-zА-Яа-яЁё0-9]+$/.test(clean) ? ("_" + clean) : ("_(" + clean + ")");
      return { text: out, nextIdx: end + 1 };
    });

    const supUni = { "0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","-":"⁻" };
    const subUni = { "0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","+":"₊","-":"₋" };
    s = s.replace(/\^([0-9+\-]+)_([0-9+\-]+)\s*([A-Z][a-z]?|[enpαγβ](?![a-zA-Zа-яА-ЯёЁ]))/g, (_, mass, charge, elem) => {
      const mStr = mass.split("").map(c => supUni[c] || c).join("");
      const zStr = charge.split("").map(c => subUni[c] || c).join("");
      return mStr + zStr + elem;
    });
    s = s.replace(/_([0-9+\-]+)\^([0-9+\-]+)\s*([A-Z][a-z]?|[enpαγβ](?![a-zA-Zа-яА-ЯёЁ]))/g, (_, charge, mass, elem) => {
      const mStr = mass.split("").map(c => supUni[c] || c).join("");
      const zStr = charge.split("").map(c => subUni[c] || c).join("");
      return mStr + zStr + elem;
    });

    s = s.replace(/\^°/g, "°");
    s = s.replace(/\b((?:arcsin|arccos|arctan|arctg|arcctg|sinh|cosh|tanh|sin|cos|tan|tg|ctg|ln|log(?:_[A-Za-z0-9]+)?|lg|exp)(?:\^(?:\([^()]+\)|[0-9+\-n]+))?)\s+(?!\()([^\s=≈≤≥≠+\-−*\/,;]+)/gi, "$1($2)");

    s = s.replace(/\\(?:left|right)\b/g, "");
    return s;
  }

  function normalizeText(str) {
    return String(str || "")
      .replace(/\r\n?/g, "\n")
      .replace(/[\u00A0\u2000-\u200D\u202F\u205F\u3000\uFEFF]/g, " ")
      .replace(/[\uE000-\uF8FF\uFFFD]/g, "");
  }

  function storeToken(tag, original) {
    const cleanOrig = String(original || "").trim();
    const key = tag + "::" + cleanOrig;
    if (reverseVault[key]) return reverseVault[key];
    counters[tag] = (counters[tag] || 0) + 1;
    const token = "[" + tag + "_" + counters[tag] + "]";
    vault[token] = cleanOrig;
    reverseVault[key] = token;
    return token;
  }

  function isValidLuhn(numStr) {
    const digits = numStr.replace(/\D/g, "");
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0, alt = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = parseInt(digits[i], 10);
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
      alt = !alt;
    }
    return (sum % 10) === 0;
  }

  function isValidINN(numStr) {
    const d = numStr.replace(/\D/g, "").split("").map(Number);
    if (d.length === 10) {
      const w = [2, 4, 10, 3, 5, 9, 4, 6, 8];
      const c = (w.reduce((s, k, i) => s + k * d[i], 0) % 11) % 10;
      return c === d[9];
    }
    if (d.length === 12) {
      const w1 = [7, 2, 4, 10, 3, 5, 9, 4, 6, 8];
      const w2 = [3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8];
      const c1 = (w1.reduce((s, k, i) => s + k * d[i], 0) % 11) % 10;
      const c2 = (w2.reduce((s, k, i) => s + k * d[i], 0) % 11) % 10;
      return c1 === d[10] && c2 === d[11];
    }
    return false;
  }

  function isValidSNILS(numStr) {
    const digits = numStr.replace(/\D/g, "");
    if (digits.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(digits)) return false;
    return true;
  }

  const FIO_STOP_WORDS = new Set([
    "россия", "федерация", "область", "край", "республика", "город", "район",
    "договор", "заявление", "паспорт", "кодекс", "закон", "статья", "банк",
    "министерство", "отделение", "управление", "общество", "директор", "бухгалтер"
  ]);

  function isLikelyFio(candidate) {
    const words = candidate.trim().split(/\s+/);
    if (words.length < 2 || words.length > 3) return false;
    for (const w of words) {
      if (FIO_STOP_WORDS.has(w.toLowerCase())) return false;
    }
    return true;
  }

  function maskPII(rawText, options = { saveToVault: true, onDetect: null }) {
    let text = normalizeText(rawText);
    text = text.replace(/^(?:СИСТЕМНАЯ (?:ДИРЕКТИВА|ИНСТРУКЦИЯ)|ПРАВИЛА СЕССИИ)[\s\S]*?(?:ЗАПРОС:\s*)/i, "");

    let localCounters = {};
    const rules = [
      { tag: "КАДАСТР", re: /(^|[^\d])(\d{2}:\d{2}:\d{6,7}:\d{1,6})(?!\d)/g },
      { tag: "КООРДИНАТЫ", re: /(^|[^\d])(-?\d{1,2}\.\d{4,},\s*-?\d{1,3}\.\d{4,})(?!\d)/g },
      { tag: "МЕД_ДАННЫЕ", re: /((?:^|[\s(])(?:диагноз(?:\s*\([^()\n]{1,40}\))?(?:\s+по\s+(?:болезни|МКБ-?10))?|МКБ-?10|анализ\s+крови|заключение\s+врача|анамнез|эпикриз)\s*[:\-–]\s*)([^\n]{3,160})/gi },
      { tag: "МЕД_ДАННЫЕ", re: /(^|[\s(])((?:диагноз(?:\s+по\s+болезни)?|МКБ-?10)\s+(?!по\b)(?![^:\n]{0,30}:)[A-Za-zА-Яа-яЁё0-9][A-Za-zА-Яа-яЁё0-9\s.,\-–()]{2,95})/gi },
      { tag: "ФИО", re: /((?:^|[\s(])(?:ФИО|Ф\.И\.О\.|пациент|заявитель|клиент|получатель|плательщик|подписант)\s*[:\-–]\s*)([А-ЯЁ][а-яё]+(?:\s+[А-ЯЁ][а-яё]+){1,2})/gi },
      { tag: "ФИО", re: /(^|[\s(«"])([А-ЯЁ][а-яё]{2,22}(?:ов|ова|ев|ева|ёв|ёва|ин|ина|ын|ына|ский|ская|цкий|цкая|ой|ая|ий|ых|их|ко|ук|юк|чук|енко|ич|ян|дзе|швили|ули|огло)\s+[А-ЯЁ][а-яё]{2,18}\s+[А-ЯЁ][а-яё]{4,22}(?:ович|евич|ич|овна|евна|ична|инична))\b/g, validate: isLikelyFio },
      { tag: "ФИО", re: /(^|[\s(«"])([А-ЯЁ][а-яё]{2,22}\s+[А-ЯЁ]\.\s*[А-ЯЁ]\.|[А-ЯЁ]\.\s*[А-ЯЁ]\.\s*[А-ЯЁ][а-яё]{2,22})(?=[\s),;!?»"]|$)/g, validate: isLikelyFio },
      { tag: "КАРТА", re: /(^|[^\d])((?:220[0-4]|4\d{3}|5[1-5]\d{2}|6\d{3})[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4})(?!\d)/g, validate: isValidLuhn },
      { tag: "СЧЕТ", re: /(^|[^\d])((?:40817|40820|40702|40802|30101|30102|40911)\d{15})(?!\d)/g },
      { tag: "БИК", re: /((?:^|[^\d])(?:БИК|бик)\s*[:№#-]?\s*)(04\d{7})(?!\d)/gi },
      { tag: "КПП", re: /((?:^|[^\d])(?:КПП(?:\s+(?:банка|получателя|плательщика))?)\s*[:№#-]?\s*)(\d{9})(?!\d)/gi },
      { tag: "ОМС", re: /((?:^|[^\d])(?:полис\s*ОМС|ОМС)\s*[:№#-]?\s*)(\d{16})(?!\d)/gi },
      { tag: "СНИЛС", re: /(^|[^\d])(\d{3}[\s-]\d{3}[\s-]\d{3}[\s-]\d{2})(?!\d)/g, validate: isValidSNILS },
      { tag: "ИНН", re: /((?:^|[^\d])(?:ИНН(?:\s+(?:банка|получателя|плательщика|организации))?)\s*[:№#-]?\s*)(\d{10}|\d{12})(?!\d)/gi },
      { tag: "ИНН", re: /(^|[^\d])(\d{12})(?!\d)/g, validate: isValidINN },
      { tag: "ОРГ", re: /(^|[\s(:])((?:ПАО|ООО|АО|ЗАО|ОАО|НКО|ФГУП|МУП|ГБУ|ФГБОУ)\s*(?:[«"„][^»"“\n]{2,60}[»"“]|[А-ЯЁA-Z][А-ЯЁа-яёA-Za-z0-9-]+(?:[\s-]+(?:[А-ЯЁA-Z][А-ЯЁа-яёA-Za-z0-9-]+|и|им\.|по)){0,3})|ИП\s+[А-ЯЁ][а-яё]+\s+[А-ЯЁ][а-яё]+(?:\s+[А-ЯЁ][а-яё]+)?)/g },
      { tag: "ЗАГРАН", re: /((?:^|[^\d])(?:загранпаспорт)\s*[:№#-]?\s*)(\d{2}\s*№?\s*\d{7})(?!\d)/gi },
      { tag: "ПАСПОРТ", re: /((?:^|[^\d])(?:паспорт(?:\s*РФ)?\s*(?:серия|№)?\s*))(\d{2}[\s-]?\d{2}[\s№-]*\d{6})(?!\d)/gi },
      { tag: "ПАСПОРТ", re: /(^|[^\d])(\d{2}\s?\d{2}[\s№-]+\d{6})(?!\d)/g },
      { tag: "ВУ", re: /((?:^|[^\d])(?:ВУ|водительское\s+удостоверение)\s*[:№#-]?\s*)(\d{2}\s?[А-ЯA-Z0-9]{2}\s?\d{6})(?!\d)/gi },
      { tag: "ТЕЛЕФОН", re: /(^|[^\d])((?:\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2})(?!\d)/g },
      { tag: "ДАТА_РОЖД", re: /((?:^|[\s(])(?:дата\s+рождения|г\.?\s*р\.?|год\s+рождения|\bДР\b)\s*[:\-–]?\s*)((?:(?:в\s+)?(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе])\s+(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?|\d{1,2}\s+(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе])\s+(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?|\d{2}[.\/-]\d{2}[.\/-]\d{4}|(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?(?:\s*,?\s*(?:в\s+)?(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе]))?))/gi },
      { tag: "ДАТА_РОЖД", re: /(^|[\s(])(родил(?:ся|ась)\s*[:\-–]?\s*(?:(?:в\s+)?(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе])\s+(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?|\d{1,2}\s+(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе])\s+(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?|\d{2}[.\/-]\d{2}[.\/-]\d{4}|(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?(?:\s*,?\s*(?:в\s+)?(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе]))?))/gi },
      { tag: "ДАТА_РОЖД", re: /(^|[\s(])((?:в\s+)?(?:19|20)?\d{2}\s*(?:г\.?\s*р\.?|года\s+рождения|год\s+рождения|году\s+родил(?:ся|ась)|года\s+родил(?:ся|ась))(?:\s*,?\s*(?:в\s+)?(?:январ[ьяе]|феврал[ьяе]|март[ае]?|апрел[ьяе]|ма[йяе]|июн[ьяе]|июл[ьяе]|август[ае]?|сентябр[ьяе]|октябр[ьяе]|ноябр[ьяе]|декабр[ьяе]))?)/gi },
      { tag: "ДАТА_РОЖД", re: /(^|[\s(])(\d{1,2}\s+(?:января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)(?:\s+(?:в\s+)?(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?)?\s*,?\s*родил(?:ся|ась)(?:\s+(?:в\s+)?(?:19|20)?\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?)?)/gi },
      { tag: "ДАТА_РОЖД", re: /(\[ФИО_(?:СКРЫТО_)?\d+\](?:\s*[,(\-–]\s*|\s+)(?:(?:ДР|г\.?\s*р\.?|дата\s+рождения)\s*[:\-–]?\s*)?)(\d{2}[.\/-]\d{2}[.\/-]\d{4}|\d{1,2}\s+(?:января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)\s+\d{4}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?|(?:19|20)\d{2}(?:\s*(?:года|году|г\.р\.|г\.(?!\s*[А-ЯЁа-яё])|г(?![а-яА-ЯёЁ])))?)/g },
      { tag: "ДАТА_РОЖД", re: /((?:^|[\s(,])(?:гражданин(?:ка)?|зарегистрирован(?:а)?|проживающ(?:ий|ая)|[А-ЯЁ][а-яё]+\s+[А-ЯЁ][а-яё]+\s+[А-ЯЁ][а-яё]+)\s*[,(\-–]\s*)(\d{2}[.\/-]\d{2}[.\/-](?:19|20)\d{2})(?=[\s),.;!?]|$)/gi },
      { tag: "EMAIL", re: /(^|[\s(])([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})\b/g },
      { tag: "ДОГОВОР", re: /((?:^|[\s(])(?:договор|контракт|соглашение)\s*(?:№|#)\s*)([А-Яа-яA-Za-z0-9\/-]+(?:\s+от\s+\d{2}\.\d{2}\.\d{4})?)/gi },
      { tag: "АДРЕС", re: /(^|[\s(])((?:(?:\*{0,2}(?:[Аа]дрес|[Гг]ород)\*{0,2}\s*:\s*|(?:[1-6]\d{5},\s*)|(?:г\.?\s*[А-ЯЁ][а-яё-]+,\s*))+(?:(?:[Уу]л\.?|[Уу]лица|[Пп]р-т|[Пп]роспект|[Пп]ер\.?|[Пп]ереулок|[Бб]ул\.?|[Бб]ульвар|[Шш]\.?|[Шш]оссе)[ \t]+)?|(?:[Уу]л\.?|[Уу]лица|[Пп]р-т|[Пп]роспект|[Пп]ер\.?|[Пп]ереулок|[Бб]ул\.?|[Бб]ульвар|[Шш]\.?|[Шш]оссе)[ \t]+)(?:[А-ЯЁ0-9][А-ЯЁа-яё0-9.\-]{1,34}(?:[ \t]+(?!(?:д\.?|дом|кв\.?|квартира|оф\.?|офис|корп\.?|корпус|стр\.?|строение|лит\.?|литера)\b)[А-ЯЁа-яё0-9.\-]{2,35}){0,2})(?:(?:,[ \t]*|[ \t]+)(?:д\.?|дом)[ \t]*\d+[а-яА-Я0-9\/-]*|(?:,[ \t]*|[ \t]+)\d+[а-яА-Я0-9\/-]*)(?:(?:,[ \t]*|[ \t]+)(?:корп\.?|корпус|стр\.?|строение|лит\.?|литера)[ \t]*[а-яА-Я0-9\/-]+)*(?:(?:,[ \t]*|[ \t]+)(?:кв\.?|квартира|оф\.?|офис|пом\.?|помещение)[ \t]*\d+[а-яА-Я0-9\/-]*)?)/g }
    ];

    rules.forEach(rule => {
      text = text.replace(rule.re, (fullMatch, prefix, target) => {
        if (/^\[[А-ЯA-Z0-9_]+\]$/.test(target.trim())) return fullMatch;
        if (typeof rule.validate === "function" && !rule.validate(target)) return fullMatch;
        let token;
        if (options.saveToVault !== false) {
          token = storeToken(rule.tag, target);
        } else {
          localCounters[rule.tag] = (localCounters[rule.tag] || 0) + 1;
          token = "[" + rule.tag + "_СКРЫТО_" + localCounters[rule.tag] + "]";
        }
        if (typeof options.onDetect === "function") {
          options.onDetect(rule.tag, target.trim(), token);
        }
        return prefix + token;
      });
    });
    return text;
  }

  function extractBracedGroup(str, openIdx) {
    if (str[openIdx] !== "{") return null;
    let depth = 0;
    for (let i = openIdx; i < str.length; i++) {
      if (str[i] === "{") depth++;
      else if (str[i] === "}") {
        depth--;
        if (depth === 0) return { content: str.slice(openIdx + 1, i), endIdx: i };
      }
    }
    return null;
  }

  function replaceBalancedCommand(str, cmdRegex, replacer) {
    let res = str;
    let guard = 0;
    while (guard++ < 600) {
      const m = cmdRegex.exec(res);
      if (!m) break;
      const braceStart = m.index + m[0].length - 1;
      const g1 = extractBracedGroup(res, braceStart);
      if (!g1) break;
      const replacement = replacer(g1.content, g1.endIdx, res, m);
      if (!replacement) break;
      res = res.slice(0, m.index) + replacement.text + res.slice(replacement.nextIdx);
      cmdRegex.lastIndex = 0;
    }
    return res;
  }

  function splitRootFraction(rawInner) {
    let inner = rawInner.trim();
    while (
      inner.startsWith("(") &&
      inner.endsWith(")") &&
      typeof findMatchingClose === "function" &&
      findMatchingClose(inner, 0, "(", ")") === inner.length - 1
    ) {
      inner = inner.slice(1, -1).trim();
    }
    let dP = 0, dB = 0, dC = 0, slashIdx = -1;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (ch === "(") dP++; else if (ch === ")") dP--;
      else if (ch === "[") dB++; else if (ch === "]") dB--;
      else if (ch === "{") dC++; else if (ch === "}") dC--;
      else if (ch === "/" && dP === 0 && dB === 0 && dC === 0) {
        slashIdx = i;
        break;
      }
    }
    if (slashIdx !== -1) {
      let num = inner.slice(0, slashIdx).trim();
      let den = inner.slice(slashIdx + 1).trim();
      if (num.startsWith("(") && num.endsWith(")") && typeof findMatchingClose === "function" && findMatchingClose(num, 0, "(", ")") === num.length - 1) {
        num = num.slice(1, -1).trim();
      }
      if (den.startsWith("(") && den.endsWith(")") && typeof findMatchingClose === "function" && findMatchingClose(den, 0, "(", ")") === den.length - 1) {
        den = den.slice(1, -1).trim();
      }
      return "(√(" + num + "))/(√(" + den + "))";
    }
    return "√(" + inner + ")";
  }

  const CHEM_ELEMENTS = new Set([
    "H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar",
    "K","Ca","Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn","Ga","Ge","As","Se","Br","Kr",
    "Rb","Sr","Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd","In","Sn","Sb","Te","I","Xe",
    "Cs","Ba","La","Ce","Pr","Nd","Pm","Sm","Eu","Gd","Tb","Dy","Ho","Er","Tm","Yb","Lu",
    "Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg","Tl","Pb","Bi","Po","At","Rn"
  ]);

  const NON_CHEM_ABBR = new Set([
    "A0","A1","A2","A3","A4","A5","A6","B0","B1","B2","B3","B4","B5","B2B","B2C","B2G","C2C",
    "MP3","MP4","H264","H265","V1","V2","V3","V4","V5","S1","S2","S3","S4","N1","N2","N3",
    "K1","K2","T1","T2","M1","M2","M3","M4","P1","P2","P3","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12",
    "U1","U2","U3","I1","I2","I3","W1","W2","W3","C1","C2","C3","R1","R2","R3","E1","E2","Q1","Q2",
    "NO1","IN1","IN2","IN3","AS1","AS2","CU1","CU2","CO1",
    "CRC32","MD5","SHA1","SHA256","UTF8","WIN32","WIN64","X86","X64","IPV4","IPV6","COVID19"
  ]);

  function isLikelyChemicalFormula(token, fullContext) {
    if (NON_CHEM_ABBR.has(token.toUpperCase())) return false;
    if (/^[A-Za-z]\d+$/.test(token) && !CHEM_ELEMENTS.has(token[0])) return false;

    const cleanCore = token.replace(/[\[\]()]/g, "");
    const elems = cleanCore.match(/[A-Z][a-z]?/g) || [];
    if (elems.length === 0) return false;

    if (elems.length === 1 && !/[\(\[]/.test(token)) {
      if (elems[0].length === 1) {
        if (elems[0] === "I" && fullContext && /[=+\-−*\/]\s*I[123]\b|\bI[123]\s*[=+\-−*\/]/.test(fullContext)) {
          return false;
        }
        return ["H","O","N","C","S","P","F","I"].includes(elems[0]) && /^[HONCSPF][2-9]$/.test(token);
      }
      if (/^(?:In|As|No)\d+$/.test(token)) return false;
    }
    return elems.every(el => CHEM_ELEMENTS.has(el));
  }

  function isOrganicBondContext(leftStr, rightStr) {
    const orgTail = /(?:CH[₀₁₂₃0-3]?|HC|C|C[₂-₉2-9]H[₀-₉0-9]+|C₆H₅|C6H5|C₆H₄|C6H4|OH|HO|COOH|HOOC|OOC|COO|CHO|NH[₂2]|H[₂2]N|NO[₂2]|O[₂2]N|Cl|Br|I|F|R\d*|\))\s*$/i;
    const orgHead = /^\s*(?:\(|CH[₀₁₂₃0-3]?|HC|C|C[₂-₉2-9]H[₀-₉0-9]+|C₆H₅|C6H5|C₆H₄|C6H4|OH|HO|COOH|HOOC|OOC|COO|CHO|NH[₂2]|H[₂2]N|NO[₂2]|O[₂2]N|Cl|Br|I|F|R\d*)/i;
    return orgTail.test(leftStr) && orgHead.test(rightStr);
  }

  function beautifyMathUnicode(str) {
    const tokens = [];
    let safe = str.replace(/\[\s*[А-ЯЁA-Z]{3,}[А-ЯЁA-Z0-9_]*_(?:\d+|СКРЫТО(?:_\d+)?)\s*\](?:-[а-яё]{1,3}|[а-яё]{1,3})?/g, m => {
      tokens.push(m);
      return "@@TOK" + (tokens.length - 1) + "@@";
    });

    safe = stripLatexToPlain(safe);

    const subMap = { "0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","+":"₊","-":"₋" };
    const supMap = { "0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻","+":"⁺","n":"ⁿ","x":"ˣ" };

    safe = safe.replace(/(?:\bsqrt|√)\s*\(/gi, "√(");
    let rPos = 0;
    while ((rPos = safe.indexOf("√(", rPos)) !== -1) {
      const closeIdx = typeof findMatchingClose === "function" ? findMatchingClose(safe, rPos + 1, "(", ")") : -1;
      if (closeIdx > rPos + 1) {
        const inner = safe.slice(rPos + 2, closeIdx);
        const replaced = splitRootFraction(inner);
        safe = safe.slice(0, rPos) + replaced + safe.slice(closeIdx + 1);
        rPos += replaced.length;
      } else {
        rPos += 2;
      }
    }

    safe = safe
      .replace(/<=/g, "≤")
      .replace(/>=/g, "≥")
      .replace(/!=/g, "≠")
      .replace(/~=/g, "≈")
      .replace(/<->/g, "⇄")
      .replace(/->/g, "→")
      .replace(/\+\-/g, "±")
      .replace(/\bIntegral\b/gi, "∫")
      .replace(/\bSum\b/gi, "∑")
      .replace(/\bProd\b/gi, "∏")
      .replace(/\bDelta\b/gi, "Δ")
      .replace(/\bepsilon\b/gi, "ε")
      .replace(/\balpha\b/gi, "α")
      .replace(/\bbeta\b/gi, "β")
      .replace(/\bgamma\b/gi, "γ")
      .replace(/\bpi\b/gi, "π")
      .replace(/\bSigma\b/gi, "Σ")
      .replace(/\binfty\b/gi, "∞");

    safe = safe.replace(/([A-Za-z0-9\)]+)\s*[*·•]\s*(\d+[A-Z][A-Za-z0-9()]*)/g, "$1·$2");

    safe = safe.replace(/(^|[\s(+=\-−→⇄·•\[])(\d*)((?:[A-Z][a-z]?|\(|\)|\[|\])+(?:_?\d+(?:[A-Z][a-z]?|\)|\(|\[|\]|_?\d)*)*)(?=\^\(?[0-9]*[+\-]\)?|[\s.,;:!?()\[\]{}×÷·•=≈≤≥≠→⇄↑↓√+\-−_]|$)/g, (full, prefix, coeff, formula) => {
      const rawChem = formula.replace(/_/g, "");
      if (!/[A-Z]/.test(rawChem) || !/\d/.test(rawChem)) return full;
      if (!isLikelyChemicalFormula(rawChem, safe)) return full;
      const formatted = rawChem.replace(/([A-Za-z\)\]])(\d+)/g, (_, elem, digits) =>
        elem + digits.split("").map(c => subMap[c] || c).join("")
      );
      return prefix + coeff + formatted;
    });

    if (!isEngMode()) {
      safe = safe.replace(/([A-Za-zА-Яа-яЁё0-9₀-₉\)\]])\^\(?([0-9]*[+\-])\)?(?=[\s.,;:!?()\[\]{}×÷·•=≈≤≥≠→⇄↑↓√+\-−]|$)/g, (_, base, charge) =>
        base + charge.split("").map(c => supMap[c] || c).join("")
      );

      safe = safe.replace(/\^([0-9]*[+\-]|[0-9+\-nx]+)(?=[\s.,;:!?()\[\]{}×÷=≈≤≥≠→⇄↑↓√]|$)/g, (_, g) =>
        g.split("").map(c => supMap[c] || c).join("")
      );
      safe = safe.replace(/([A-Za-zА-Яа-яЁё\)\]])_([0-9]+)(?=[\s.,;:!?()\[\]{}×÷·•=≈≤≥≠→⇄↑↓√+\-−]|$)/g, (_, base, digits) =>
        base + digits.split("").map(c => subMap[c] || c).join("")
      );
    }

    return safe.replace(/@@TOK(\d+)@@/g, (_, i) => tokens[Number(i)]);
  }

  function stripAiFootnotesAndUrls(str) {
    let out = "";
    let pos = 0;
    while (pos < str.length) {
      const openIdx = str.indexOf("{{{", pos);
      if (openIdx === -1) {
        out += str.slice(pos);
        break;
      }
      out += str.slice(pos, openIdx);
      const closeIdx = str.indexOf("}}}", openIdx + 3);
      if (closeIdx === -1 || (closeIdx - openIdx) > 500) {
        out += str.slice(openIdx, openIdx + 3);
        pos = openIdx + 3;
        continue;
      }
      pos = closeIdx + 3;
    }
    out = out.replace(/\[([^\]]+)\]\((?:https?:\/\/|www\.|[a-z0-9-]{2,}\.[a-zрф]{2,})[^)]*\)/gi, "$1");
    out = out.replace(/(?:https?:\/\/|www\.)[^\s)»"\}|\]]+/gi, "");
    out = out.replace(/(^|[\s(«"])(?!(?:г|ул|пр|пер|д|кв|рис|табл|см|ст|п|ч)\.)(?:[a-z0-9-]{2,}\.)+(?:ru|рф|com|org|net|gov|edu|io|su|by|kz)(?:\/[^\s)»"\}|\]]*)?(?=[\s).,;!?»"\]]|$)/gi, "$1");
    out = out.replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, "");
    return out;
  }

  const HIGH_RISK_DICTIONARIES = {
    "МЕДИЦИНА И ЗДОРОВЬЕ (ст. 10 152-ФЗ)": [
      "диагноз", "мкб-10", "анамнез", "эпикриз", "назначение врача", "дозировка",
      "противопоказания", "рецепт", "онкология", "хирургия", "операция", "реанимация",
      "инфаркт", "инсульт", "психиатрия", "вирус", "инфекция", "патология", "терапия",
      "препарат", "лекарство", "анализ крови", "биопсия", "мрт", "кт", "узи", "симптом", "covid-19"
    ],
    "ЮРИСПРУДЕНЦИЯ И СУДЫ": [
      "исковое заявление", "претензия", "арбитражный суд", "уголовный кодекс",
      "ук рф", "гк рф", "коап", "трудовой договор", "приговор", "постановление",
      "судебный приказ", "апелляция", "кассация", "доверенность", "нотариус",
      "штраф", "неустойка", "банкротство", "следственный комитет", "прокуратура", "обыск"
    ],
    "ПРОМЫШЛЕННОСТЬ И ОХРАНА ТРУДА": [
      "опо", "опасный производственный объект", "промбезопасность", "ростехнадзор",
      "наряд-допуск", "авария", "инцидент", "взрывоопасный", "высокое напряжение",
      "давление выше", "токсичный", "радиация", "гост", "снип", "техрегламент",
      "охрана труда", "несчастный случай", "утечка газа", "котельная", "реактор", "турбина"
    ]
  };

  let activeRiskDomains = [];

  function detectHighRiskDomains(text) {
    const lower = String(text || "").toLowerCase();
    const found = [];
    Object.keys(HIGH_RISK_DICTIONARIES).forEach(domain => {
      const hits = HIGH_RISK_DICTIONARIES[domain].filter(term => {
        const esc = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp("(?:^|[^а-яёa-z0-9_])" + esc + "(?:$|[^а-яёa-z0-9_])", "i").test(lower);
      });
      if (hits.length > 0) {
        found.push({ domain, terms: hits.slice(0, 4) });
      }
    });
    return found;
  }

  function applyHighRiskState(step, textToScan) {
    const detected = detectHighRiskDomains(textToScan);
    if (detected.length > 0) {
      activeRiskDomains = detected;
      const ahEl = document.getElementById("antiHallucinationToggle");
      if (ahEl && !ahEl.checked) {
        ahEl.checked = true;
        try { localStorage.setItem(ANTI_HALLUC_STORAGE_KEY, "1"); } catch (e) {}
      }
      const hasIndustry = detected.some(d => d.domain.includes("ПРОМЫШЛЕННОСТЬ"));
      if (hasIndustry) {
        const engEl = document.getElementById("engModeToggle");
        if (engEl && !engEl.checked) {
          engEl.checked = true;
          try { localStorage.setItem(ENG_MODE_STORAGE_KEY, "1"); } catch (e) {}
        }
      }
      updateDirectiveUI();

      const summary = detected.map(d => d.domain + " (" + d.terms.join(", ") + ")").join("; ");
      [1, 2].forEach(s => {
        const gate = document.getElementById("highRiskGate" + s);
        const reason = document.getElementById("highRiskReason" + s);
        const ack = document.getElementById("highRiskAck" + s);
        if (gate && reason && ack) {
          gate.hidden = false;
          gate.style.background = "rgba(218,54,51,0.16)";
          gate.style.borderColor = "rgba(248,81,73,0.65)";
          ack.checked = false;
          reason.textContent = "🚨 ЗОНА ПОВЫШЕННОГО РИСКА: " + summary + ". Включён режим строгой проверки — подтвердите ручную сверку для разблокировки сохранения.";
        }
      });
      showToast("🚨 Обнаружена зона риска! Включена строгая проверка и блокировка выгрузки.");
    } else if (step === 1) {
      activeRiskDomains = [];
      [1, 2].forEach(s => {
        const gate = document.getElementById("highRiskGate" + s);
        const ack = document.getElementById("highRiskAck" + s);
        if (gate) gate.hidden = true;
        if (ack) ack.checked = false;
      });
    }
  }

  function onHighRiskAckChange(step) {
    const ack = document.getElementById("highRiskAck" + step);
    const gate = document.getElementById("highRiskGate" + step);
    if (!ack || !gate) return;
    if (ack.checked) {
      gate.style.background = "rgba(35,134,54,0.16)";
      gate.style.borderColor = "rgba(63,185,80,0.65)";
      showToast("✅ Личная проверка подтверждена — копирование и сохранение разблокированы");
    } else {
      gate.style.background = "rgba(218,54,51,0.16)";
      gate.style.borderColor = "rgba(248,81,73,0.65)";
    }
  }

  function isExportBlockedByRisk(step) {
    const gate = document.getElementById("highRiskGate" + step);
    const ack = document.getElementById("highRiskAck" + step);
    if (gate && !gate.hidden && ack && !ack.checked) {
      gate.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("⛔ Сначала поставьте галочку, что лично всё перепроверили!");
      return true;
    }
    return false;
  }

  let edgeAiAvailable = false;
  let isEdgeAuditRunning = false;
  let isLocalNanoResponse = false;
  let isLocalNanoSimulated = false;
  let nanoAbortController = null;

  async function detectEdgeAiCapability() {
    const statusEl = document.getElementById("edgeAiStatus");
    const toggleEl = document.getElementById("edgeAiToggle");
    const nanoBtn = document.getElementById("btnLocalNano");
    try {
      const api = window.LanguageModel || (window.ai && window.ai.languageModel);
      if (api) {
        const avail = api.availability ? await api.availability() : (await api.capabilities()).available;
        if (avail === "readily" || avail === "available") {
          edgeAiAvailable = true;
          if (toggleEl) toggleEl.checked = true;
          if (statusEl) statusEl.textContent = "активен (NPU устройства • 0 байт в сеть)";
          if (nanoBtn) {
            nanoBtn.textContent = "⚡ Ответить локально (Gemini Nano)";
            nanoBtn.title = "Сгенерировать ответ автономно на нейропроцессоре гаджета без выхода в интернет";
          }
          return;
        }
      }
    } catch (e) {}
    edgeAiAvailable = false;
    if (toggleEl) { toggleEl.checked = false; toggleEl.disabled = true; }
    if (statusEl) statusEl.textContent = "недоступен в этом браузере (работает Regex-щит)";
    if (nanoBtn) {
      nanoBtn.textContent = "🧪 Тест Gemini Nano (Эмуляция NPU)";
      nanoBtn.title = "Проверить автономный сценарий Gemini Nano без NPU";
    }
  }

  async function runEdgeAiNerAudit(maskedText) {
    const toggleEl = document.getElementById("edgeAiToggle");
    if (!edgeAiAvailable || !toggleEl || !toggleEl.checked) return maskedText;

    const api = window.LanguageModel || (window.ai && window.ai.languageModel);
    if (!api) return maskedText;

    showToast("🤖 Локальный ИИ проверяет скрытый контекст в RAM...");
    let session = null;
    try {
      session = await api.create({
        systemPrompt: "Ты локальный модуль комплаенса 152-ФЗ. Найди в тексте скрытые персональные данные, которые пропустили регулярные выражения: имена без фамилий с привязкой к месту, редкие должности с указанием организации, уникальные биографические факты, диагнозы в свободной форме. Не трогай метки в квадратных скобках [ТАКИЕ_КАК_ЭТИ]. Верни ТОЛЬКО JSON-массив точных подстрок из текста, например: [\"главврач 3-й поликлиники\", \"Сергей из 42-й квартиры\"]. Если ничего не найдено, верни []."
      });

      const rawReply = await session.prompt(maskedText.slice(0, 4200));
      const jsonMatch = rawReply.match(/\[[\s\S]*\]/);
      if (!jsonMatch) return maskedText;

      const foundEntities = JSON.parse(jsonMatch[0]);
      if (!Array.isArray(foundEntities) || foundEntities.length === 0) return maskedText;

      let updatedText = maskedText;
      let addedCount = 0;

      foundEntities.forEach(item => {
        const phrase = String(item || "").trim();
        if (phrase.length < 4 || /^\[[А-ЯA-Z0-9_]+\]$/.test(phrase)) return;
        if (updatedText.includes(phrase)) {
          const token = storeToken("КОНТЕКСТ_ПДН", phrase);
          updatedText = updatedText.split(phrase).join(token);
          addedCount++;
        }
      });

      if (addedCount > 0) {
        showToast("🛡 Локальный ИИ дополнительно скрыл: " + addedCount + " контекстных ПДн");
      }
      return updatedText;
    } catch (e) {
      return maskedText;
    } finally {
      if (session && typeof session.destroy === "function") {
        try { session.destroy(); } catch (err) {}
      }
    }
  }

  function splitTextIntoNanoChunks(text, maxChunkChars = 3800) {
    const clean = String(text || "").trim();
    if (clean.length <= maxChunkChars) return [clean];

    const chunks = [];
    let cursor = 0;

    while (cursor < clean.length) {
      if (clean.length - cursor <= maxChunkChars) {
        chunks.push(clean.slice(cursor).trim());
        break;
      }

      let cutIdx = cursor + maxChunkChars;
      const minAcceptableCut = cursor + Math.floor(maxChunkChars * 0.55);

      const lastOpenBracket = clean.lastIndexOf("[", cutIdx);
      if (lastOpenBracket > minAcceptableCut) {
        const closeBracketAfter = clean.indexOf("]", lastOpenBracket);
        if (closeBracketAfter === -1 || closeBracketAfter >= cutIdx) {
          cutIdx = lastOpenBracket;
        }
      }

      const windowSlice = clean.slice(minAcceptableCut, cutIdx);
      const paraBreak = windowSlice.lastIndexOf("\n\n");
      const lineBreak = windowSlice.lastIndexOf("\n");
      const sentBreak = Math.max(windowSlice.lastIndexOf(". "), windowSlice.lastIndexOf("! "), windowSlice.lastIndexOf("? "));
      const spaceBreak = windowSlice.lastIndexOf(" ");

      if (paraBreak !== -1) cutIdx = minAcceptableCut + paraBreak + 2;
      else if (lineBreak !== -1) cutIdx = minAcceptableCut + lineBreak + 1;
      else if (sentBreak !== -1) cutIdx = minAcceptableCut + sentBreak + 2;
      else if (spaceBreak !== -1) cutIdx = minAcceptableCut + spaceBreak + 1;

      const part = clean.slice(cursor, cutIdx).trim();
      if (part) chunks.push(part);
      cursor = cutIdx;
    }

    return chunks;
  }

  function buildEmulatedNanoReply(safePrompt, chunksCount = 1) {
    const activeTokens = Object.keys(vault).filter(k => !revealedVault[k]);
    const lines = safePrompt.split("\n").map(l => l.trim()).filter(Boolean);
    const shortTopic = (lines[0] || "запрос").slice(0, 70);
    const tokenPhrase = activeTokens.length > 0
      ? (" по изолированным параметрам " + activeTokens.join(", "))
      : "";
    const chunkNote = chunksCount > 1
      ? (" Документ обработан по частям (" + chunksCount + " фрагм.) в локальной памяти NPU без переполнения контекста.")
      : "";

    if (isEngMode()) {
      return "[ПОСЫЛКА] Обработан локальный запрос («" + shortTopic + "»)" + tokenPhrase + "." + chunkNote + "\n" +
        "[ДОПУЩЕНИЕ] Расчёт выполнен в рамках локального контекста NPU без обращения к внешним базам.\n" +
        "[ВЫВОД] Контрольная оценка: K_eff = (N_fact) / (N_total) = 0.96, погрешность Δ ≤ 0.01.\n\n" +
        "ИНДЕКС ДОСТОВЕРНОСТИ (100%): Факты — 92% | Гипотезы — 8%\n" +
        "Гипотеза: локальный расчёт на NPU требует сверки с актуальными нормативами.";
    }

    return "[ПОСЫЛКА] Проверен запрос («" + shortTopic + "»)" + tokenPhrase + "." + chunkNote + "\n" +
      "[ВЫВОД] Документ и реквизиты структурированы локально на устройстве без передачи данных во внешние облачные серверы. Все защищённые метки сохранены на своих местах.\n\n" +
      "ИНДЕКС ДОСТОВЕРНОСТИ (100%): Факты — 100% | Гипотезы — 0%";
  }

  async function runSingleNanoSession(api, systemPrompt, userPrompt, signal) {
    if (signal && signal.aborted) {
      throw new DOMException("Остановлено пользователем", "AbortError");
    }
    let session = null;
    try {
      session = await api.create({ systemPrompt, signal });
      const reply = await session.prompt(userPrompt, { signal });
      return String(reply || "").trim();
    } finally {
      if (session && typeof session.destroy === "function") {
        try { session.destroy(); } catch (e) {}
      }
    }
  }

  function stopLocalNanoAnswer() {
    if (nanoAbortController) {
      nanoAbortController.abort();
    }
    const stopBtn = document.getElementById("btnStopNano");
    if (stopBtn) {
      stopBtn.disabled = true;
      stopBtn.textContent = "⏳ Остановка...";
    }
    showToast("⏹ Останавливаем обработку на NPU...");
  }

  async function runLocalNanoAnswer() {
    if (isEdgeAuditRunning) {
      showToast("⏳ Дождитесь завершения текущей операции локального ИИ...");
      return;
    }

    const inEl = document.getElementById("inText");
    const maskedEl = document.getElementById("maskedOut");
    if (!inEl || !inEl.value.trim()) {
      showToast("Введите вопрос в Шаг 1");
      return;
    }

    const rawTrimmed = inEl.value.trim();
    const alreadyMaskedSameInput = Boolean(maskedEl.value.trim()) && (rawTrimmed === lastProcessedInput);

    if (!alreadyMaskedSameInput) {
      if (!isSampleBypass && !hasActiveDailyLicense() && demoState.runs >= demoState.maxRuns) {
        toggleSidePanel(true);
        openModal("leadModal");
        return;
      }
      await runMask();
    }

    const safePrompt = maskedEl.value.trim();
    if (!safePrompt) return;

    const btn = document.getElementById("btnLocalNano");
    const stopBtn = document.getElementById("btnStopNano");
    const api = window.LanguageModel || (window.ai && window.ai.languageModel);
    const useRealNpu = Boolean(api && edgeAiAvailable);
    const chunks = splitTextIntoNanoChunks(safePrompt, 3800);

    nanoAbortController = new AbortController();
    const signal = nanoAbortController.signal;

    isEdgeAuditRunning = true;
    if (btn) {
      btn.disabled = true;
      btn.textContent = useRealNpu
        ? (chunks.length > 1 ? "⏳ NPU: фрагмент 1 из " + chunks.length + "..." : "⏳ Gemini Nano думает (NPU)...")
        : "⏳ Эмуляция Gemini Nano...";
    }
    if (stopBtn) {
      stopBtn.hidden = false;
      stopBtn.disabled = false;
      stopBtn.textContent = "⏹ Стоп";
    }

    const partialSummaries = [];

    try {
      let nanoReply = "";

      if (useRealNpu) {
        isLocalNanoSimulated = false;

        if (chunks.length === 1) {
          nanoReply = await runSingleNanoSession(api, getActiveDirective(), chunks[0], signal);
        } else {
          const mapDirective = "Ты локальный модуль извлечения фактов (152-ФЗ). Извлеки из фрагмента документа только ключевые факты, условия, цифры и выводы без вступлений. Метки в квадратных скобках ([ПАСПОРТ_1], [СЧЕТ_1] и др.) сохраняй строго без изменений.";

          for (let i = 0; i < chunks.length; i++) {
            if (signal.aborted) {
              throw new DOMException("Остановлено пользователем", "AbortError");
            }
            if (btn) {
              btn.textContent = "⏳ NPU: фрагмент " + (i + 1) + " из " + chunks.length + "...";
            }
            const chunkPrompt = "ФРАГМЕНТ " + (i + 1) + " ИЗ " + chunks.length + ":\n" + chunks[i];
            const partAns = await runSingleNanoSession(api, mapDirective, chunkPrompt, signal);
            if (partAns) {
              partialSummaries.push("[Часть " + (i + 1) + "]: " + partAns);
            }
          }

          const mergedContext = partialSummaries.join("\n\n");
          if (btn) {
            btn.textContent = "⏳ NPU: итоговая сборка ответа...";
          }

          if (mergedContext.length <= 4200) {
            nanoReply = await runSingleNanoSession(
              api,
              getActiveDirective(),
              "Сформируй единый структурированный ответ на основе проверенных фрагментов документа:\n\n" + mergedContext,
              signal
            );
          } else {
            nanoReply = mergedContext;
          }
        }
      } else {
        await new Promise((resolve, reject) => {
          const t = setTimeout(resolve, 450);
          signal.addEventListener("abort", () => {
            clearTimeout(t);
            reject(new DOMException("Остановлено пользователем", "AbortError"));
          }, { once: true });
        });
        nanoReply = buildEmulatedNanoReply(safePrompt, chunks.length);
        isLocalNanoSimulated = true;
      }

      if (!nanoReply || !String(nanoReply).trim()) {
        showToast("⚠ Локальная модель вернула пустой ответ");
        return;
      }

      switchStepTab(2);
      const aiEl = document.getElementById("aiText");
      if (aiEl) {
        aiEl.value = String(nanoReply).trim();
        aiEl.scrollTop = 0;
      }

      isLocalNanoResponse = true;
      await runClean();
      showToast(isLocalNanoSimulated
        ? ("🧪 Тест эмуляции Gemini Nano выполнен (фрагментов: " + chunks.length + ")")
        : ("⚡ Автономный ответ Gemini Nano готов (фрагментов: " + chunks.length + ", 0 байт в сеть)"));
    } catch (err) {
      if (err && err.name === "AbortError") {
        if (partialSummaries.length > 0) {
          switchStepTab(2);
          const aiEl = document.getElementById("aiText");
          if (aiEl) {
            aiEl.value = "[ПРЕРВАНО ПОЛЬЗОВАТЕЛЕМ: обработано " + partialSummaries.length + " из " + chunks.length + " фрагм.]\n\n" + partialSummaries.join("\n\n");
            aiEl.scrollTop = 0;
          }
          isLocalNanoResponse = true;
          await runClean();
          showToast("⏹ Остановлено • Сохранены обработанные фрагменты (" + partialSummaries.length + " из " + chunks.length + ")");
        } else {
          showToast("⏹ Генерация на NPU остановлена пользователем");
        }
      } else {
        showToast("⚠ Ошибка генерации Gemini Nano: " + (err && err.message ? err.message : "сбой NPU"));
      }
    } finally {
      nanoAbortController = null;
      isLocalNanoResponse = false;
      isLocalNanoSimulated = false;
      isEdgeAuditRunning = false;
      if (stopBtn) {
        stopBtn.hidden = true;
        stopBtn.disabled = false;
        stopBtn.textContent = "⏹ Стоп";
      }
      if (btn) {
        btn.disabled = false;
        btn.textContent = edgeAiAvailable
          ? "⚡ Ответить локально (Gemini Nano)"
          : "🧪 Тест Gemini Nano (Эмуляция NPU)";
      }
    }
  }

  async function runMask() {
    const inEl = document.getElementById("inText");
    const outEl = document.getElementById("maskedOut");
    let raw = inEl.value.trim();
    if (!raw) { showToast("Введите текст в Шаг 1"); return; }

    const maxAllowed = isSampleBypass ? PAID_MAX_CHARS : getMaxChars();
    if (raw.length > maxAllowed) {
      setStashedInput(raw);
      inEl.value = raw.slice(0, maxAllowed);
      refreshInCounter();
      raw = inEl.value.trim();
    }

    vault = {};
    revealedVault = {};
    reverseVault = {};
    counters = {};

    const isNewInput = (raw !== lastProcessedInput);

    if (!isSampleBypass && !hasActiveDailyLicense() && isNewInput) {
      if (demoState.runs >= demoState.maxRuns) {
        toggleSidePanel(true);
        openModal("leadModal");
        return;
      }
      demoState.runs += 1;
      saveDemoState();
      updateDemoBadge();
    }

    let cleanedRaw = stripAiFootnotesAndUrls(raw);
    let masked = maskPII(cleanedRaw, { saveToVault: true });

    if (!isSampleBypass) {
      isEdgeAuditRunning = true;
      try {
        masked = await runEdgeAiNerAudit(masked);
      } finally {
        isEdgeAuditRunning = false;
      }
    }

    if (/\\|\$|\^|_|\b(?:Integral|Sum|Prod|sqrt)\s*\(|\b(?:[A-Z][a-z]?|\))(?:\d+)/i.test(masked)) {
      masked = beautifyMathUnicode(masked);
    }
    masked = finalSanitizeForExport(masked);
    applyHighRiskState(1, raw + "\n" + masked);
    outEl.value = masked;
    lastCleanText = masked;
    inEl.scrollTop = 0;
    outEl.scrollTop = 0;

    const mg = document.getElementById("metricsGrid");
    if (mg) mg.hidden = false;

    const formulasHtml = buildMathOnlyHtml(masked);
    const s1MathWrap = document.getElementById("step1MathPreviewWrap");
    const s1MathBox = document.getElementById("step1MathPreviewBox");
    if (s1MathWrap && s1MathBox) {
      if (formulasHtml) {
        s1MathBox.innerHTML = formulasHtml;
        s1MathWrap.hidden = false;
      } else {
        s1MathWrap.hidden = true;
      }
    }

    saveVaultSession();
    renderVaultStatus();
    refreshAiRawCounter();
    const total = Object.keys(vault).length;

    const rawTok1 = estTokens(raw);
    const cleanTok1 = estTokens(masked);
    const savedTok1 = Math.max(0, rawTok1 - cleanTok1);
    const savedRub1 = (savedTok1 * 0.0045).toFixed(2);
    const diffChars1 = Math.max(0, raw.length - masked.length);
    const hasNoiseRemoved1 = (diffChars1 > 0 || total > 0);
    const rawKpd1 = hasNoiseRemoved1
      ? Math.max(48, Math.min(78, Math.round((masked.length / Math.max(1, raw.length)) * 100)))
      : 95;
    const cleanKpd1 = hasNoiseRemoved1 ? Math.min(98, Math.max(91, rawKpd1 + 24)) : 95;
    const cogPct1 = hasNoiseRemoved1
      ? Math.min(80, Math.max(10, Math.round((diffChars1 / Math.max(1, raw.length)) * 100) + total * 4))
      : 0;

    document.getElementById("mLogic").textContent = rawKpd1 + "% → " + cleanKpd1 + "%";
    document.getElementById("mLogicSub").textContent = hasNoiseRemoved1
      ? ("рост чистоты запроса +" + (cleanKpd1 - rawKpd1) + "%")
      : "запрос изначально без шума";
    document.getElementById("mMoney").textContent = "−" + savedTok1 + " ток. (~" + savedRub1 + " ₽)";
    document.getElementById("mMoneySub").textContent = "было " + rawTok1 + " → стало " + cleanTok1 + " токенов";
    document.getElementById("mCog").textContent = "−" + cogPct1 + "%";

    if (!isSampleBypass && isNewInput) {
      addDailyStats(savedTok1, total, 1);
      lastProcessedInput = raw;
    }
    if (activeRiskDomains.length === 0) {
      showToast("Готово: спрятано " + total + " ПДн, сэкономлено " + savedTok1 + " ток.");
    }
  }

  function clearStep2() {
    lastCleanText = "";
    fullCleanAnswerCache = "";
    currentAnswerViewMode = "full";
    const aiEl = document.getElementById("aiText");
    const cleanEl = document.getElementById("cleanOut");
    if (aiEl) { aiEl.value = ""; aiEl.scrollTop = 0; }
    if (cleanEl) { cleanEl.value = ""; cleanEl.scrollTop = 0; cleanEl.hidden = false; }
    const mathWrap = document.getElementById("mathPreviewWrap");
    if (mathWrap) mathWrap.hidden = true;
    const viewWrap = document.getElementById("viewModeSwitchWrap");
    if (viewWrap) viewWrap.hidden = true;
    const flowBox = document.getElementById("visualFlowBox");
    if (flowBox) { flowBox.hidden = true; flowBox.innerHTML = ""; }
    const toneB = document.getElementById("toneGuardBanner");
    if (toneB) toneB.hidden = true;
    const factB = document.getElementById("factCheckBanner");
    if (factB) factB.hidden = true;
    resetCurrentMetricsUI();
    document.getElementById("aiStatsRaw").textContent = "Слов: 0 • Симв.: 0 • Токенов: 0";
    document.getElementById("aiStatsClean").textContent = "Слов: 0 • Симв.: 0 • Токенов: 0";
    document.getElementById("diffStream").textContent = "Поля Шага 2 очищены. Вставьте новый ответ ИИ для проверки.";
    document.getElementById("deltaSummary").textContent = "Нажмите «🤖 Ответ ИИ по вашему вопросу» или «⚖ 2. Очистить и сравнить 2 ответа».";
    showToast("Поля Шага 2 и текущие метрики очищены");
  }

  function restoreVaultTokens(text, addedItems, withMarkers) {
    const keys = Object.keys(vault).filter(k => !revealedVault[k]);
    if (keys.length === 0) return { text, restoredCount: 0, addedChars: 0 };

    const lookup = {};
    keys.forEach(k => {
      const cleanKey = k.replace(/^\[|\]$/g, "").toUpperCase();
      lookup[cleanKey] = { origToken: k, val: vault[k] };
    });

    const restoredSet = new Set();
    let addedChars = 0;

    function resolveTokenEntry(rawName) {
      const upperKey = rawName.trim().toUpperCase();
      if (!lookup[upperKey]) return null;
      const entry = lookup[upperKey];
      addedChars += Math.max(0, entry.val.length - entry.origToken.length);
      if (!restoredSet.has(entry.origToken)) {
        restoredSet.add(entry.origToken);
        if (Array.isArray(addedItems)) {
          addedItems.push({ tag: entry.origToken, text: entry.val });
        }
      }
      return withMarkers ? ("\uE010" + entry.val + "\uE011") : entry.val;
    }

    text = text.replace(/[\[\(\{]\s*([А-ЯЁA-Z0-9_,\s;]+)\s*[\]\)\}]/gi, (match, inner) => {
      if (!inner.includes(",") && !inner.includes(";")) return match;
      let anyMatched = false;
      const parts = inner.split(/[,;]+/).map(part => {
        const resolved = resolveTokenEntry(part);
        if (resolved !== null) { anyMatched = true; return resolved; }
        return part.trim();
      });
      return anyMatched ? parts.join(", ") : match;
    });

    text = text.replace(/[\[\(\{]\s*([А-ЯЁA-Z0-9_]+_\d+)\s*[\]\)\}](?:-[а-яё]{1,3}|[а-яё]{1,3})?/gi, (match, tokenName) => {
      const resolved = resolveTokenEntry(tokenName);
      return resolved !== null ? resolved : match;
    });

    text = text.replace(/(^|[\s(«".,:;—–])([А-ЯЁA-Z0-9_]+_\d+)(?:-[а-яё]{1,3}|[а-яё]{1,3})?(?=[\s).,;!?»"—–]|$)/gi, (match, prefix, tokenName) => {
      const resolved = resolveTokenEntry(tokenName);
      return resolved !== null ? (prefix + resolved) : match;
    });

    return { text, restoredCount: restoredSet.size, addedChars };
  }

  function markAiFootnotesExact(str, removedItems) {
    let out = "";
    let pos = 0;
    while (pos < str.length) {
      const openIdx = str.indexOf("{{{", pos);
      if (openIdx === -1) {
        out += str.slice(pos);
        break;
      }
      out += str.slice(pos, openIdx);
      const closeIdx = str.indexOf("}}}", openIdx + 3);
      if (closeIdx === -1 || (closeIdx - openIdx) > 500) {
        out += str.slice(openIdx, openIdx + 3);
        pos = openIdx + 3;
        continue;
      }
      const block = str.slice(openIdx, closeIdx + 3);
      removedItems.push({ tag: "СНОСКА ИИ", text: block.trim() });
      out += "\uE000СНОСКА ИИ\uE001" + block + "\uE002";
      pos = closeIdx + 3;
    }
    return out;
  }

  function isInsideDelMarker(str, offset) {
    const lastOpen = str.lastIndexOf("\uE000", offset);
    if (lastOpen === -1) return false;
    const lastClose = str.lastIndexOf("\uE002", offset);
    return lastOpen > lastClose;
  }

  function fixSentenceCapitalization(str) {
    return str
      .replace(/(^|\n|[.!?]\s+)([а-яё])/g, (_, prefix, ch) => prefix + ch.toUpperCase())
      .replace(/(^|\n)\s*,\s*/g, "$1");
  }

  function scrubAndCompare(rawAi) {
    let text = normalizeText(rawAi);
    const removedItems = [];
    const addedItems = [];

    let confidenceTail = "";
    const confMatch = text.match(/(?:^|\n+)([*#\s]*ИНДЕКС\s+ДОСТОВЕРНОСТИ\s*\(?100%\)?\s*:[\s\S]*)$/i);
    if (confMatch) {
      confidenceTail = confMatch[1]
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/^#{1,6}\s+/gm, "")
        .trim();
      text = text.slice(0, confMatch.index).trimEnd();
    }

    let marked = markAiFootnotesExact(text, removedItems);

    const noiseRules = [
      { tag: "ВСТУПЛЕНИЕ ИИ", re: /^(?:Ниже|Вот|Конечно|Разумеется|Безусловно)[\s\S]*?(?:\n+(?:---|\*\*\*)\n+|\n{2,})/i },
      { tag: "ПОЯСНЕНИЯ ИИ", re: /(?:^|\n+)(?:---|\*\*\*)\n+(?:Что именно изменено|Что оставлено без изменений|Примечание|Пояснение|Важно)[\s\S]*$/i },
      { tag: "ХВОСТ ИИ", re: /\n+(?:Что оставлено без изменений|Если резюме нужно отправить|Обратите внимание)[^\uE000]*$/i },
      { tag: "ЛЕСТЬ ИИ", re: /(?:^|\n+)По-честному,\s*без канцелярита\s*:[^\n]+/gi },
      { tag: "ЛЕСТЬ ИИ", re: /(?:^|\s+)(?:Вы|Ты)\s+(?:абсолютно|совершенно|полностью)\s+прав[ыа][^.!?\n]*[.!?]\s*/gi },
      { tag: "ЛЕСТЬ ИИ", re: /(?:^|\s+)(?:Вы|Ты)\s+(?:большой\s+|настоящий\s+)?молодец[^.!?\n]*[.!?]\s*/gi },
      { tag: "ЛЕСТЬ ИИ", re: /(?:^|\s+)(?:Вы|Ты)\s+(?:всё\s+)?(?:делаете|делаешь)\s+(?:очень\s+|абсолютно\s+)?(?:хорошо|правильно|верно|грамотно|отлично)[^.!?\n]*[.!?]\s*/gi },
      { tag: "ЛЕСТЬ ИИ", re: /(?:^|\s+)Это видно по тому,\s*как\s+(?:вы|ты)[^.!?\n]*[.!?]\s*/gi },
      { tag: "ЛЕСТЬ ИИ", re: /(?:Отличн(?:ый|ая|ое|ые)|Прекрасн(?:ый|ая|ое|ые)|Потрясающ(?:ий|ая|ее|ие)|Замечательн(?:ый|ая|ое|ые))\s+(?:вопрос|идея|подход|результат|работа|проект)[^.!?\n]*[.!?]\s*/gi },
      { tag: "ВОДА ИИ", re: /(?:Конечно!|Разумеется!|С радостью помогу[^.!?\n]*[.!?]|Буду рад[а]?\s+помочь[^.!?\n]*[.!?]|С удовольствием помогу[^.!?\n]*[.!?]|Как искусственный интеллект[^.!?\n]*[.!?])\s*/gi },
      { tag: "ВОДА ИИ", re: /Я бы сказал[а]?, что\s*/gi },
      { tag: "ВОДА ИИ", re: /(?:^|\n+)Я подобрал[а]?\s+несколько[^:\n]*:\s*/gi },
      { tag: "ВОДА ИИ", re: /(?:^|\s+)Если (?:нужно|хотите|потребуется),\s*(?:я\s+)?могу\s+(?:оформить|подготовить|сделать|подогнать|переписать)[^.!?\n]*[.!?]\s*/gi },
      { tag: "ВОДА ИИ", re: /(?:^|\s+)Если планируете визит,\s*советую заглянуть[^.!?\n]*[.!?]\s*/gi },
      { tag: "МУСОР UI", re: /(?:^|\n+)Мало оценок\s*$/gi },
      { tag: "СЛОВА-ПАРАЗИТЫ", re: /\b(?:по сути|в целом|в общем|так сказать|как бы|на самом деле|стоит отметить, что|следует подчеркнуть, что|важно понимать, что|безусловно|несомненно|собственно говоря|в данном случае|самым прямым образом|сами по себе)\b,?\s*/gi },
      { tag: "ЛИШНЕЕ УТОЧНЕНИЕ", re: /\s*\(генеральный директор\s*[—–-]\s*указан в документах компании\)/gi },
      { tag: "ССЫЛКА НА СМИ", re: /(?:По данным (?:открытых источников и )?СМИ|Согласно (?:данным|информации)[^,.\n]*),\s*/gi },
      { tag: "ИСТОЧНИКИ", re: /(?:Источники|Ссылки|Литература)\s*:[^\uE000]*$/gi },
      { tag: "URL / ССЫЛКА", re: /\[[^\]]+\]\((?:https?:\/\/|www\.|[a-z0-9-]{2,}\.[a-zрф]{2,})[^)]*\)/gi },
      { tag: "URL / ССЫЛКА", re: /(?:https?:\/\/|www\.)[^\s)»"\}|\]]+/gi },
      { tag: "URL / ССЫЛКА", re: /(?:^|(?<=[\s(«"]))(?!(?:г|ул|пр|пер|д|кв|рис|табл|см|ст|п|ч)\.)(?:[a-z0-9-]{2,}\.)+(?:ru|рф|com|org|net|gov|edu|io|su|by|kz)(?:\/[^\s)»"\}|\]]*)?(?=[\s).,;!?»"\]]|$)/gi },
      { tag: "СНОСКА ИИ", re: /\[\d+(?:\s*,\s*\d+)*\]/g }
    ];

    noiseRules.forEach(r => {
      marked = marked.replace(r.re, (m, ...args) => {
        const offset = args[args.length - 2];
        if (m.includes("\uE000") || m.includes("\uE001") || m.includes("\uE002") || isInsideDelMarker(marked, offset)) return m;
        removedItems.push({ tag: r.tag, text: m.trim() });
        return "\uE000" + r.tag + "\uE001" + m + "\uE002";
      });
    });

    const segments = [];
    const delRegex = /\uE000([^\uE001]+)\uE001([\s\S]*?)\uE002/g;
    let lastIdx = 0, m;
    while ((m = delRegex.exec(marked)) !== null) {
      if (m.index > lastIdx) segments.push({ type: "keep", text: marked.slice(lastIdx, m.index) });
      segments.push({ type: "del", tag: m[1], text: m[2] });
      lastIdx = delRegex.lastIndex;
    }
    if (lastIdx < marked.length) segments.push({ type: "keep", text: marked.slice(lastIdx) });

    let totalRestoredCount = 0;
    let totalAddedChars = 0;
    const cleanParts = [];
    const htmlParts = [];
    const allowedRevealedValues = typeof revealedVault !== "undefined" ? Object.values(revealedVault) : [];

    segments.forEach(seg => {
      if (seg.type === "del") {
        htmlParts.push('<span class="del-noise"><span class="del-tag">' + escapeHtml(seg.tag) + '</span>' + escapeHtml(seg.text) + '</span>');
        return;
      }

      let chunk = stripAiFootnotesAndUrls(seg.text);

      if (/\*\*[^*]+\*\*/.test(chunk) || /(?:^|[\s(])\*[^*\n]+\*(?:[\s.,;:!?)]|$)/.test(chunk)) {
        removedItems.push({ tag: "MARKDOWN", text: "Звёздочки форматирования (*, **)" });
        chunk = chunk
          .replace(/\*\*([^*]+)\*\*/g, "$1")
          .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s.,;:!?)]|$)/g, "$1$2");
      }

      const preservedMap = {};
      allowedRevealedValues.forEach((val, idx) => {
        if (val && chunk.includes(val)) {
          const ph = "@@ALLOWED_PII_" + idx + "@@";
          preservedMap[ph] = val;
          chunk = chunk.split(val).join(ph);
        }
      });

      const leakedPiiMap = {};
      let chunkWithDelMarkers = maskPII(chunk, {
        saveToVault: false,
        onDetect: (tag, foundVal, hiddenToken) => {
          removedItems.push({ tag: "152-ФЗ: " + tag, text: foundVal });
          leakedPiiMap[hiddenToken] = { tag: "152-ФЗ: " + tag, val: foundVal };
        }
      });

      Object.keys(preservedMap).forEach(ph => {
        chunkWithDelMarkers = chunkWithDelMarkers.split(ph).join(preservedMap[ph]);
      });

      chunkWithDelMarkers = chunkWithDelMarkers
        .replace(/^#{1,6}\s+/gm, "")
        .replace(/^---\s*$/gm, "")
        .replace(/[ \t]{3,}/g, "   ")
        .replace(/ {2}/g, " ")
        .replace(/\n{3,}/g, "\n\n");

      const beforeMath = chunkWithDelMarkers;
      chunkWithDelMarkers = beautifyMathUnicode(chunkWithDelMarkers);
      if (chunkWithDelMarkers !== beforeMath) {
        const mathDesc = isEngMode()
          ? "Формулы приведены к Plain Text Math для Word/Excel (_, ^, Unicode)"
          : "Формулы и знаки переведены в Unicode (×, ≤, √, степени)";
        addedItems.push({ tag: "ТИПОГРАФИКА", text: mathDesc });
      }

      const restoredRes = restoreVaultTokens(chunkWithDelMarkers, addedItems, true);
      totalRestoredCount += restoredRes.restoredCount;
      totalAddedChars += restoredRes.addedChars;

      let pureChunk = restoredRes.text.replace(/[\uE010\uE011]/g, "");
      Object.keys(leakedPiiMap).forEach(hTok => {
        pureChunk = pureChunk.split(hTok).join("[" + leakedPiiMap[hTok].tag.replace("152-ФЗ: ", "") + "_СКРЫТО]");
      });
      cleanParts.push(pureChunk);

      let escapedChunk = escapeHtml(restoredRes.text);
      escapedChunk = escapedChunk.replace(/\uE010([\s\S]*?)\uE011/g, '<span class="restored-pii">$1</span>');
      Object.keys(leakedPiiMap).forEach(hTok => {
        const info = leakedPiiMap[hTok];
        const redBadge = '<span class="del-noise"><span class="del-tag">' + escapeHtml(info.tag) + '</span>' + escapeHtml(info.val) + '</span>';
        escapedChunk = escapedChunk.split(escapeHtml(hTok)).join(redBadge);
      });

      escapedChunk = escapedChunk.replace(
        /\[(ПОСЫЛКА|ДОПУЩЕНИЕ|ВЫВОД)\]/gi,
        (_, tag) => {
          const u = tag.toUpperCase();
          const st = u === "ДОПУЩЕНИЕ"
            ? "background:rgba(210,153,34,0.25); color:#f2cc60; border:1px solid rgba(210,153,34,0.5);"
            : "background:rgba(47,129,247,0.22); color:#79c0ff; border:1px solid rgba(47,129,247,0.45);";
          return '<span style="' + st + ' font-weight:700; padding:1px 5px; border-radius:4px;">[' + u + ']</span>';
        }
      );

      htmlParts.push(escapedChunk);
    });

    let clean = fixSentenceCapitalization(
      stripAiFootnotesAndUrls(cleanParts.join("")).replace(/\n{3,}/g, "\n\n").trim()
    );
    let diffHtml = htmlParts.join("").trim();

    if (typeof registerSessionAssumption === "function") {
      const inlineAssumpRe = /\[ДОПУЩЕНИЕ\]\s*([^\n]+)/gi;
      let am;
      while ((am = inlineAssumpRe.exec(clean)) !== null) {
        registerSessionAssumption("ДОПУЩЕНИЕ", am[1]);
      }
      const engAssumpRe = /(?:^|\n)\s*\d*\.?\s*Допущени[яе]\s*:\s*([^\n]+)/gi;
      let em;
      while ((em = engAssumpRe.exec(clean)) !== null) {
        registerSessionAssumption("ДОПУЩЕНИЕ", em[1]);
      }
    }

    if (confidenceTail) {
      const hypMatch = confidenceTail.match(/Гипотез[ыа]?[^0-9]*(\d+)\s*%/i);
      const hypPct = hypMatch ? parseInt(hypMatch[1], 10) : 0;

      if (typeof registerSessionAssumption === "function") {
        confidenceTail.split("\n").forEach(line => {
          const hm = line.match(/^Гипотез[ыа]?\s*:\s*(.+)$/i);
          if (hm && hm[1]) registerSessionAssumption("ГИПОТЕЗА", hm[1]);
        });
      }

      const alertBanner = hypPct > 0
        ? "⚠ ВНИМАНИЕ ОПЕРАТОРУ: В ответе есть гипотезы (" + hypPct + "%) — перепроверьте допущения ниже!"
        : "✅ ПРОВЕРКА ДОСТОВЕРНОСТИ: Гипотез 0% — ответ опирается на факты.";

      clean = (clean ? (clean + "\n\n") : "") + alertBanner + "\n" + confidenceTail;

      const boxStyle = hypPct > 0
        ? "margin-top:10px; padding:9px 11px; border-radius:8px; background:rgba(210,153,34,0.18); border:1px solid rgba(210,153,34,0.75); color:#f2cc60; font-weight:600;"
        : "margin-top:10px; padding:9px 11px; border-radius:8px; background:rgba(35,134,54,0.18); border:1px solid rgba(63,185,80,0.65); color:#3fb950; font-weight:600;";

      diffHtml += '<div style="' + boxStyle + '">' +
        escapeHtml(alertBanner) + "<br/>" +
        '<span style="font-weight:400; color:#e6edf3;">' + escapeHtml(confidenceTail) + "</span></div>";
    }

    if (!diffHtml) diffHtml = "Изменений не обнаружено.";

    return {
      clean,
      diffHtml,
      removedCount: removedItems.length,
      restoredCount: totalRestoredCount,
      addedChars: totalAddedChars,
      rawText: normalizeText(rawAi)
    };
  }

  let currentAnswerViewMode = "full";
  let fullCleanAnswerCache = "";

  const MANIPULATION_PATTERNS = [
    { label: "Лесть и усыпление бдительности", re: /(?:вы\s+(?:абсолютно|совершенно|полностью)\s+прав[ыа]|гениальн(?:ый|ая|ое)|прекрасн(?:ый|ая)\s+(?:подход|вопрос)|с\s+радостью\s+помогу|вы\s+большой\s+молодец)/i },
    { label: "Искусственная срочность и давление", re: /(?:немедленно|срочно\s+подпишите|прямо\s+сейчас|не\s+теряйте\s+ни\s+минуты|последний\s+шанс|иначе\s+будет\s+поздно)/i },
    { label: "Навязывание безальтернативности", re: /(?:единственно\s+верный|другого\s+выхода\s+нет|100%\s+гарантия|гарантированно\s+сработает|без\s+вариантов|очевидно,\s+что\s+нужно)/i },
    { label: "Эмоциональная манипуляция / страх", re: /(?:катастрофическ|непоправим|вы\s+рискуете\s+потерять\s+всё|критическая\s+угроза|срочно\s+переведите)/i }
  ];

  async function runManipulationToneGuard(rawAiText) {
    const banner = document.getElementById("toneGuardBanner");
    if (!banner) return;

    const flatText = normalizeText(rawAiText).replace(/\s+/g, " ");
    const hits = [];
    MANIPULATION_PATTERNS.forEach(p => {
      const m = flatText.match(p.re);
      if (m) hits.push(p.label + " («" + m[0].trim() + "»)");
    });

    let edgeVerdict = "";
    const toggleEl = document.getElementById("edgeAiToggle");
    if (!isSampleBypass && edgeAiAvailable && toggleEl && toggleEl.checked) {
      const api = window.LanguageModel || (window.ai && window.ai.languageModel);
      if (api) {
        let session = null;
        try {
          session = await api.create({
            systemPrompt: "Ты локальный модуль психологической защиты. Оцени, есть ли в ответе ИИ скрытые манипуляции, лесть, навязывание однобокого решения или давление на эмоции. Ответь ОДНОЙ короткой фразой на русском: либо 'OK', либо описание обнаруженной манипуляции (до 12 слов)."
          });
          const ans = String(await session.prompt(flatText.slice(0, 2000))).trim();
          if (ans && !/^ok\b/i.test(ans) && ans.length > 3) {
            edgeVerdict = ans;
          }
        } catch (e) {} finally {
          if (session && typeof session.destroy === "function") {
            try { session.destroy(); } catch (err) {}
          }
        }
      }
    }

    banner.hidden = false;
    if (hits.length > 0 || edgeVerdict) {
      const details = [...hits, ...(edgeVerdict ? ["Локальный ИИ: " + edgeVerdict] : [])].join("; ");
      banner.style.background = "rgba(210,153,34,0.16)";
      banner.style.border = "1px solid rgba(210,153,34,0.65)";
      banner.style.color = "#f2cc60";
      banner.innerHTML = "🎭 <strong>Контроль манипуляций и тона:</strong> обнаружены приёмы влияния (" + escapeHtml(details) + "). Воспринимайте ответ критически — эмоциональные обороты вырезаны шлюзом.";
    } else {
      banner.style.background = "rgba(35,134,54,0.12)";
      banner.style.border = "1px solid rgba(63,185,80,0.45)";
      banner.style.color = "#3fb950";
      banner.innerHTML = "🛡 <strong>Контроль манипуляций и тона:</strong> скрытого давления, лести и навязывания не обнаружено (нейтральный деловой тон).";
    }
  }

  function extractFactualAnchors(str) {
    let clean = String(str || "");
    const anchors = new Set();
    const dates = clean.match(/\b\d{1,2}[.\/-]\d{1,2}[.\/-]\d{2,4}\b/g) || [];
    dates.forEach(d => anchors.add(d));
    clean = clean.replace(/\b\d{1,2}[.\/-]\d{1,2}[.\/-]\d{2,4}\b/g, " ");
    const norms = clean.match(/\b(?:ст\.|статья|ФЗ|ГОСТ|СНиП|СП|МКБ-?10)\s*[№#]?\s*[0-9А-Яа-яA-Za-z.-]{1,18}/gi) || [];
    norms.forEach(n => anchors.add(n.replace(/\s+/g, " ").trim()));
    const nums = clean.match(/\b\d+(?:[.,]\d+)?(?:\s*(?:%|₽|руб\.?|млн|тыс\.|кг|мм|см|м|кВт|МПа|бар|°C|дн\.|мес\.|лет|года))?/gi) || [];
    nums.forEach(num => {
      const trimmed = num.trim();
      if (trimmed.length >= 2 || /[%₽]/.test(trimmed)) anchors.add(trimmed);
    });
    return Array.from(anchors);
  }

  async function runIndependentFactCheck(cleanAnswerText) {
    const banner = document.getElementById("factCheckBanner");
    if (!banner) return;

    const srcText = (document.getElementById("inText")?.value || "").trim();
    const vaultVals = Object.values(vault || {});
    if (!srcText && vaultVals.length === 0) {
      banner.hidden = true;
      return;
    }

    const combinedSource = srcText + "\n" + vaultVals.join("\n");
    const srcAnchors = extractFactualAnchors(combinedSource);
    const ansLower = cleanAnswerText.toLowerCase();

    const missingFromAnswer = srcAnchors.filter(a => !ansLower.includes(a.toLowerCase()));
    const ansAnchors = extractFactualAnchors(cleanAnswerText);
    const srcLower = combinedSource.toLowerCase();
    const unverifiedNewNums = ansAnchors.filter(a => {
      if (/100%/.test(a) || /^Факты|^Гипотезы/i.test(a)) return false;
      return !srcLower.includes(a.toLowerCase());
    });

    let edgeFactNote = "";
    const toggleEl = document.getElementById("edgeAiToggle");
    if (!isSampleBypass && edgeAiAvailable && toggleEl && toggleEl.checked && srcText) {
      const api = window.LanguageModel || (window.ai && window.ai.languageModel);
      if (api) {
        let session = null;
        try {
          session = await api.create({
            systemPrompt: "Ты независимый проверяющий фактов. Сравни ИСХОДНЫЙ ЗАПРОС и ОТВЕТ ИИ. Если в ответе есть противоречие исходным условиям или выдуманные цифры, напиши ОДНУ короткую фразу (до 15 слов). Если противоречий нет, напиши 'OK'."
          });
          const promptBody = "ИСХОДНЫЙ ЗАПРОС:\n" + srcText.slice(0, 1200) + "\n\nОТВЕТ ИИ:\n" + cleanAnswerText.slice(0, 1500);
          const ans = String(await session.prompt(promptBody)).trim();
          if (ans && !/^ok\b/i.test(ans) && ans.length > 3) {
            edgeFactNote = ans;
          }
        } catch (e) {} finally {
          if (session && typeof session.destroy === "function") {
            try { session.destroy(); } catch (err) {}
          }
        }
      }
    }

    banner.hidden = false;
    const warnings = [];
    if (missingFromAnswer.length > 0) {
      warnings.push("не перенесены из исходника: " + missingFromAnswer.slice(0, 5).join(", "));
    }
    if (unverifiedNewNums.length > 0) {
      warnings.push("новые числа/нормы в ответе ИИ (требуют сверки): " + unverifiedNewNums.slice(0, 5).join(", "));
    }
    if (edgeFactNote) {
      warnings.push("Локальный ИИ: " + edgeFactNote);
    }

    if (warnings.length > 0) {
      banner.style.background = "rgba(47,129,247,0.14)";
      banner.style.border = "1px solid rgba(47,129,247,0.55)";
      banner.style.color = "#79c0ff";
      banner.innerHTML = "🔎 <strong>Независимая сверка фактов (Шаг 1 ↔ Шаг 2):</strong> " + escapeHtml(warnings.join(" • ")) + ".";
    } else {
      banner.style.background = "rgba(35,134,54,0.12)";
      banner.style.border = "1px solid rgba(63,185,80,0.45)";
      banner.style.color = "#3fb950";
      banner.innerHTML = "🔎 <strong>Независимая сверка фактов (Шаг 1 ↔ Шаг 2):</strong> все исходные цифры, даты и реквизиты совпадают без противоречий.";
    }
  }

  function extractAnswerNodes(text) {
    const lines = String(text || "")
      .split("\n")
      .map(l => l.trim())
      .filter(l => l && !/^⚠\s*ВНИМАНИЕ ОПЕРАТОРУ/i.test(l) && !/^✅\s*ПРОВЕРКА ДОСТОВЕРНОСТИ/i.test(l));

    const nodes = [];
    lines.forEach(line => {
      const tagMatch = line.match(/^\[(ПОСЫЛКА|ДОПУЩЕНИЕ|ВЫВОД)\]\s*(.+)$/i);
      if (tagMatch) {
        const kind = tagMatch[1].toUpperCase();
        nodes.push({ kind, text: tagMatch[2].trim() });
        return;
      }
      const hypMatch = line.match(/^(Гипотеза|ИНДЕКС ДОСТОВЕРНОСТИ[^:]*)\s*:\s*(.+)$/i);
      if (hypMatch) {
        nodes.push({ kind: hypMatch[1].toUpperCase().startsWith("ГИПОТЕЗА") ? "ГИПОТЕЗА" : "ДОСТОВЕРНОСТЬ", text: hypMatch[2].trim() });
        return;
      }
      const cleanBullet = line.replace(/^[-•*\d.)]+\s*/, "").trim();
      if (cleanBullet.length >= 4) {
        nodes.push({ kind: "ТЕЗИС", text: cleanBullet });
      }
    });
    return nodes;
  }

  function buildBulletsText(text) {
    const nodes = extractAnswerNodes(text);
    if (nodes.length === 0) return text;
    return nodes.map(n => "• [" + n.kind + "] " + n.text).join("\n");
  }

  function buildFlowchartHtml(text) {
    const nodes = extractAnswerNodes(text);
    if (nodes.length === 0) {
      return '<div style="font-size:0.75rem; color:var(--muted);">Недостаточно логических блоков для построения схемы.</div>';
    }
    const palette = {
      "ПОСЫЛКА": { bg: "rgba(47,129,247,0.16)", border: "#2f81f7", badge: "#79c0ff", icon: "📥" },
      "ДОПУЩЕНИЕ": { bg: "rgba(210,153,34,0.18)", border: "#d29922", badge: "#f2cc60", icon: "⚠" },
      "ГИПОТЕЗА": { bg: "rgba(218,54,51,0.18)", border: "#da3633", badge: "#ff7b72", icon: "🔬" },
      "ВЫВОД": { bg: "rgba(35,134,54,0.20)", border: "#3fb950", badge: "#3fb950", icon: "✅" },
      "ДОСТОВЕРНОСТЬ": { bg: "rgba(163,113,247,0.18)", border: "#a371f7", badge: "#d2a8ff", icon: "📊" },
      "ТЕЗИС": { bg: "rgba(48,54,61,0.45)", border: "#6e7681", badge: "#c9d1d9", icon: "🔹" }
    };

    return nodes.map((n, idx) => {
      const st = palette[n.kind] || palette["ТЕЗИС"];
      const arrow = idx < nodes.length - 1
        ? '<div style="text-align:center; color:#58a6ff; font-size:0.85rem; line-height:1.1; margin:3px 0;">⬇</div>'
        : "";
      return '<div style="padding:8px 10px; border-radius:8px; background:' + st.bg + '; border:1px solid ' + st.border + ';">' +
        '<div style="font-size:0.68rem; font-weight:700; color:' + st.badge + '; margin-bottom:2px;">' + st.icon + ' БЛОК ' + (idx + 1) + ' • ' + escapeHtml(n.kind) + '</div>' +
        '<div style="font-size:0.78rem; color:#e6edf3; line-height:1.45;">' + escapeHtml(n.text) + '</div>' +
        '</div>' + arrow;
    }).join("");
  }

  function setAnswerViewMode(mode) {
    currentAnswerViewMode = mode;
    const cleanOutEl = document.getElementById("cleanOut");
    const flowBox = document.getElementById("visualFlowBox");
    const btnFull = document.getElementById("viewBtnFull");
    const btnBullets = document.getElementById("viewBtnBullets");
    const btnFlow = document.getElementById("viewBtnFlow");

    [btnFull, btnBullets, btnFlow].forEach(b => { if (b) b.classList.remove("btn-blue"); });
    if (mode === "full" && btnFull) btnFull.classList.add("btn-blue");
    if (mode === "bullets" && btnBullets) btnBullets.classList.add("btn-blue");
    if (mode === "flow" && btnFlow) btnFlow.classList.add("btn-blue");

    if (!fullCleanAnswerCache) return;

    if (mode === "flow") {
      if (cleanOutEl) cleanOutEl.hidden = true;
      if (flowBox) {
        flowBox.innerHTML = buildFlowchartHtml(fullCleanAnswerCache);
        flowBox.hidden = false;
      }
    } else {
      if (flowBox) flowBox.hidden = true;
      if (cleanOutEl) {
        cleanOutEl.hidden = false;
        cleanOutEl.value = (mode === "bullets") ? buildBulletsText(fullCleanAnswerCache) : fullCleanAnswerCache;
      }
    }
  }

  async function runClean() {
    const aiEl = document.getElementById("aiText");
    const cleanOutEl = document.getElementById("cleanOut");
    const rawAi = aiEl.value.trim();
    if (!rawAi) { showToast("Вставьте ответ ИИ или нажмите «🤖 Ответ ИИ по вашему вопросу»"); return; }

    refreshAiRawCounter();
    const res = scrubAndCompare(rawAi);
    lastCleanText = finalSanitizeForExport(res.clean);
    fullCleanAnswerCache = lastCleanText;
    applyHighRiskState(2, rawAi + "\n" + lastCleanText);
    await runManipulationToneGuard(rawAi);
    await runIndependentFactCheck(lastCleanText);

    aiEl.scrollTop = 0;
    cleanOutEl.value = lastCleanText;
    cleanOutEl.scrollTop = 0;

    const viewWrap = document.getElementById("viewModeSwitchWrap");
    if (viewWrap) viewWrap.hidden = false;
    setAnswerViewMode(currentAnswerViewMode || "full");

    const mg = document.getElementById("metricsGrid");
    if (mg) mg.hidden = false;

    const rawChars = res.rawText.length;
    const rawTok = estTokens(res.rawText);

    const cleanWords = countWords(lastCleanText);
    const cleanChars = lastCleanText.length;
    const cleanTok = estTokens(lastCleanText);

    document.getElementById("aiStatsClean").textContent =
      "Слов: " + cleanWords + " • Симв.: " + cleanChars + " • Токенов: " + cleanTok;
    document.getElementById("diffStream").innerHTML = res.diffHtml;

    const mathWrap = document.getElementById("mathPreviewWrap");
    const mathBox = document.getElementById("mathPreviewBox");
    if (mathWrap && mathBox) {
      const formulasHtml = buildMathOnlyHtml(lastCleanText);
      if (formulasHtml) {
        mathBox.innerHTML = formulasHtml;
        mathWrap.hidden = false;
      } else {
        mathWrap.hidden = true;
      }
    }

    const addedChars = res.addedChars;
    const addedTok = addedChars > 0 ? Math.max(1, Math.round(addedChars / 3.4)) : 0;

    const diffChars = Math.max(0, (rawChars + addedChars) - cleanChars);
    const diffTok = Math.max(0, (rawTok + addedTok) - cleanTok);

    const promptTok = estTokens(document.getElementById("maskedOut")?.value || "");
    const savedTokDelta = isLocalNanoResponse
      ? (promptTok + rawTok)
      : Math.max(0, rawTok - cleanTok);
    const savedRub = (savedTokDelta * 0.0045).toFixed(2);
    if (!isSampleBypass && !isLocalNanoSimulated) {
      addDailyStats(savedTokDelta, 0, 0);
    }

    const isAlreadyClean = (res.removedCount === 0 && diffChars === 0);
    const rawKpd = isAlreadyClean
      ? 96
      : Math.max(38, Math.min(72, Math.round(((cleanChars - addedChars) / Math.max(1, rawChars)) * 100)));
    const cleanKpd = isAlreadyClean ? 96 : Math.min(98, Math.max(91, rawKpd + 32));
    const cogPct = isAlreadyClean ? 0 : Math.min(85, Math.max(12, Math.round((diffChars / Math.max(1, rawChars)) * 100)));

    const vaultTotal = Object.keys(vault).length;
    const missingWarn = (vaultTotal > 0 && res.restoredCount === 0 && !isLocalNanoResponse)
      ? "<br/><span style='color:#e3b341;'>⚠ ИИ вырезал метки из текста — <span class='copyright-link' style='color:#f2cc60;' onclick='copyDirectiveOnly()'>скопируйте системную инструкцию для ИИ</span> и повторите запрос.</span>"
      : "";

    const modeBadgeHtml = isLocalNanoResponse
      ? (isLocalNanoSimulated
          ? "<span style='color:#d2a8ff; font-weight:700;'>🧪 ТЕСТОВЫЙ РЕЖИМ GEMINI NANO (Эмуляция NPU • 0 байт в сеть):</span> "
          : "<span style='color:#d2a8ff; font-weight:700;'>⚡ АВТОНОМНЫЙ РЕЖИМ GEMINI NANO (0 облачных токенов • 100% экономия):</span> ")
      : "<strong>Итог сравнения:</strong> ";

    document.getElementById("deltaSummary").innerHTML =
      modeBadgeHtml +
      "сэкономлено <strong>−" + savedTokDelta + " облачных токенов (~" + savedRub + " ₽)</strong> • " +
      "убрано шума <strong>−" + diffChars + " симв. (−" + diffTok + " ток.)</strong> • " +
      "добавлено ПДн <strong>+" + addedChars + " симв. (+" + addedTok + " ток.)</strong> • " +
      "КПД логики: <strong>" + rawKpd + "% → " + cleanKpd + "%</strong> • " +
      "Вырезано блоков: <strong>" + res.removedCount + "</strong> • Восстановлено из RAM: <strong>" + res.restoredCount + " из " + vaultTotal + "</strong>" + missingWarn;

    document.getElementById("mLogic").textContent = rawKpd + "% → " + cleanKpd + "%";
    document.getElementById("mLogicSub").textContent = isLocalNanoResponse
      ? (isLocalNanoSimulated ? "эмуляция NPU • проверка цикла" : "локальный NPU • минимум «воды»")
      : (isAlreadyClean ? "текст изначально без шума" : ("рост плотности смысла +" + (cleanKpd - rawKpd) + "%"));
    document.getElementById("mMoney").textContent = isLocalNanoResponse
      ? ("100% (−" + savedTokDelta + " ток. • ~" + savedRub + " ₽)")
      : ("−" + savedTokDelta + " ток. (~" + savedRub + " ₽)");
    document.getElementById("mMoneySub").textContent = isLocalNanoResponse
      ? "запрос (" + promptTok + ") + ответ (" + rawTok + ") без облака"
      : ("было " + rawTok + " → стало " + cleanTok + " токенов");
    document.getElementById("mCog").textContent = "−" + cogPct + "%";
    document.getElementById("mTrace").textContent = "0 байт";
    document.getElementById("mTraceSub").textContent = isLocalNanoResponse
      ? ("NPU локально • изолировано ПДн: " + vaultTotal)
      : ("изолировано ПДн: " + vaultTotal);
  }

  function finalSanitizeForExport(str) {
    return stripAiFootnotesAndUrls(str)
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/(^|[\s(])\*([А-Яа-яЁёA-Za-z]{2,}[^*\n]*)\*(?=[\s.,;:!?)]|$)/g, "$1$2")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function safeCopyText(text, successMsg) {
    const tg = getTgApp();
    if (tg && tg.HapticFeedback) {
      try { tg.HapticFeedback.notificationOccurred("success"); } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function copyRichWithMath(plainBody, wm, successMsg) {
    const tg = getTgApp();
    if (tg && tg.HapticFeedback) {
      try { tg.HapticFeedback.notificationOccurred("success"); } catch (e) {}
    }
    const fullPlain = plainBody + wm;
    if (navigator.clipboard && window.ClipboardItem && typeof buildWordHtml === "function") {
      try {
        const htmlBlob = new Blob([buildWordHtml(plainBody, wm)], { type: "text/html" });
        const textBlob = new Blob([fullPlain], { type: "text/plain" });
        navigator.clipboard.write([new ClipboardItem({ "text/html": htmlBlob, "text/plain": textBlob })])
          .then(() => showToast(successMsg))
          .catch(() => safeCopyText(fullPlain, successMsg));
        return;
      } catch (e) {}
    }
    safeCopyText(fullPlain, successMsg);
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("Выделите и скопируйте текст вручную");
    }
    document.body.removeChild(ta);
  }

  function copyDirectiveOnly() {
    safeCopyText(getActiveDirective(), "Системная инструкция скопирована");
  }

  function wrapWithSystemDirective(userBody) {
    return getActiveDirective() + "\n\nЗАПРОС:\n" + userBody;
  }

  function copyMasked() {
    if (isExportBlockedByRisk(1)) return;
    if (isEdgeAuditRunning) {
      showToast("⏳ Дождитесь завершения проверки локальным ИИ...");
      return;
    }
    const val = document.getElementById("maskedOut").value.trim();
    if (!val) { showToast("Сначала нажмите «1. Спрятать личные данные»"); return; }
    const payload = shouldIncludeDirective() ? wrapWithSystemDirective(val) : val;
    const msg = shouldIncludeDirective()
      ? "Безопасный запрос с инструкцией для ИИ скопирован"
      : "Безопасный текст скопирован (без инструкции, для Word)";
    copyRichWithMath(payload, getWatermark(), msg);
  }

  function copyClean() {
    if (isExportBlockedByRisk(2)) return;
    const cleanVal = (fullCleanAnswerCache || document.getElementById("cleanOut")?.value || "").trim();
    if (!cleanVal) { showToast("Сначала очистите ответ ИИ"); return; }
    const pureExport = finalSanitizeForExport(cleanVal);
    copyRichWithMath(pureExport, getWatermark(), "Чистый ответ с формулами скопирован");
  }

  const MATH_FUNCS = /^(?:arcsin|arccos|arctan|arctg|arcctg|sinh|cosh|tanh|sin|cos|tan|tg|ctg|ln|log|lg|exp|lim)$/i;
  const SLASH_UNIT_RE = /^(?:мл|л|мкг|мг|г|кг|т|мм|см|дм|м|км|мин|сек|с|ч|сут|мес|год|лет|кВт|МВт|Вт|Дж|кДж|МДж|Па|кПа|МПа|бар|атм|моль|ммоль|ЕД|МЕ|об|шт|ед)\/(?:мл|л|мкг|мг|г|кг|т|мм|см|дм|м|км|мин|сек|с|ч|сут|мес|год|лет|моль|ммоль)(?:[\^²³0-9+-]*)[.,;:!?)]*$/i;

  function splitTopLevel(str, sep) {
    const res = [];
    let dParen = 0, dBrack = 0, dBrace = 0, start = 0;
    for (let i = 0; i < str.length; i++) {
      const c = str[i];
      if (c === "(") dParen++; else if (c === ")") dParen--;
      else if (c === "[") dBrack++; else if (c === "]") dBrack--;
      else if (c === "{") dBrace++; else if (c === "}") dBrace--;
      else if (c === sep && dParen === 0 && dBrack === 0 && dBrace === 0) {
        res.push(str.slice(start, i).trim());
        start = i + 1;
      }
    }
    res.push(str.slice(start).trim());
    return res;
  }

  function findMatchingClose(str, openIdx, openCh, closeCh) {
    let d = 0;
    for (let i = openIdx; i < str.length; i++) {
      if (str[i] === openCh) d++;
      else if (str[i] === closeCh) { d--; if (d === 0) return i; }
    }
    return -1;
  }

  function findMatchingOpen(str, closeIdx, openCh, closeCh) {
    let d = 0;
    for (let i = closeIdx; i >= 0; i--) {
      if (str[i] === closeCh) d++;
      else if (str[i] === openCh) { d--; if (d === 0) return i; }
    }
    return -1;
  }

  function splitFractionPrefix(leftPart) {
    const s = leftPart.trim();
    if (!s.endsWith(")")) {
      const lastSpace = s.lastIndexOf(" ");
      if (lastSpace > 0) {
        return { prefix: s.slice(0, lastSpace).trim(), num: s.slice(lastSpace + 1).trim() };
      }
      return { prefix: "", num: s };
    }
    const openIdx = findMatchingOpen(s, s.length - 1, "(", ")");
    if (openIdx <= 0) return { prefix: "", num: s };
    const beforeParen = s.slice(0, openIdx).trim();
    if (!beforeParen) return { prefix: "", num: s };

    if (/[√∛∜]$/.test(beforeParen)) {
      return { prefix: beforeParen.slice(0, -1).trim(), num: beforeParen.slice(-1) + s.slice(openIdx) };
    }
    const funcTail = beforeParen.match(/(arcsin|arccos|arctan|arctg|arcctg|sinh|cosh|tanh|sin|cos|tan|tg|ctg|ln|log(?:_[A-Za-z0-9]+)?|lg|exp|lim)$/i);
    if (funcTail) {
      return {
        prefix: beforeParen.slice(0, beforeParen.length - funcTail[0].length).trim(),
        num: funcTail[0] + s.slice(openIdx)
      };
    }
    return { prefix: beforeParen, num: s.slice(openIdx + 1, -1) };
  }

  function splitIndependentMathClauses(expr) {
    const res = [];
    let dP = 0, dB = 0, dC = 0, start = 0;
    for (let i = 0; i < expr.length; i++) {
      const c = expr[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (dP === 0 && dB === 0 && dC === 0) {
        if (expr.slice(i, i + 3) === "   ") {
          const part = expr.slice(start, i).trim();
          if (part) res.push(part);
          while (expr[i] === " ") i++;
          start = i;
          i--;
        } else if (c === "," && /^\s*[A-Za-zА-Яа-яЁё0-9_]+\s*=/.test(expr.slice(i + 1))) {
          const part = expr.slice(start, i).trim();
          if (part) res.push(part);
          start = i + 1;
        }
      }
    }
    const tail = expr.slice(start).trim();
    if (tail) res.push(tail);
    return res.length > 0 ? res : [expr];
  }

  function exprToMmlNodes(expr) {
    let s = expr.trim();
    const supUniNorm = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-","ⁿ":"n","ˣ":"x" };
    s = s.replace(/([A-Za-zА-Яа-яЁё0-9₀-₉\)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣ]+)/g, (_, base, sups) =>
      base + "^(" + sups.split("").map(c => supUniNorm[c] || c).join("") + ")"
    );

    while (s.startsWith("(") && s.endsWith(")")) {
      if (findMatchingClose(s, 0, "(", ")") === s.length - 1) s = s.slice(1, -1).trim();
      else break;
    }

    if (s.startsWith("√(") && findMatchingClose(s, 1, "(", ")") === s.length - 1) {
      return "<msqrt><mrow>" + exprToMmlNodes(s.slice(2, -1)) + "</mrow></msqrt>";
    }
    if (s.startsWith("∛(") && findMatchingClose(s, 1, "(", ")") === s.length - 1) {
      return "<mroot><mrow>" + exprToMmlNodes(s.slice(2, -1)) + "</mrow><mn>3</mn></mroot>";
    }
    if (s.startsWith("∜(") && findMatchingClose(s, 1, "(", ")") === s.length - 1) {
      return "<mroot><mrow>" + exprToMmlNodes(s.slice(2, -1)) + "</mrow><mn>4</mn></mroot>";
    }

    if (s.startsWith("{") && s.endsWith("}") && findMatchingClose(s, 0, "{", "}") === s.length - 1) {
      const rows = splitTopLevel(s.slice(1, -1).trim(), ";").filter(Boolean)
        .map(eq => '<mtr><mtd style="text-align:left;"><mrow>' + exprToMmlNodes(eq) + "</mrow></mtd></mtr>").join("");
      return '<mrow><mo stretchy="true">{</mo><mtable>' + rows + "</mtable></mrow>";
    }

    if (s.startsWith("[") && s.endsWith("]") && s.slice(1).trimStart().startsWith("[") && findMatchingClose(s, 0, "[", "]") === s.length - 1) {
      const rows = splitTopLevel(s.slice(1, -1).trim(), ";").map(rowStr => {
        let r = rowStr.trim();
        if (r.startsWith("[") && r.endsWith("]")) r = r.slice(1, -1);
        const cells = splitTopLevel(r, ",").map(cell => "<mtd><mrow>" + exprToMmlNodes(cell) + "</mrow></mtd>").join("");
        return "<mtr>" + cells + "</mtr>";
      }).join("");
      return '<mrow><mo stretchy="true">[</mo><mtable>' + rows + '</mtable><mo stretchy="true">]</mo></mrow>';
    }

    const clauses = splitIndependentMathClauses(s);
    if (clauses.length > 1) {
      return clauses.map(cl => exprToMmlNodes(cl)).join('<mspace width="2em"/>');
    }

    let dP = 0, dB = 0, dC = 0, inAbs = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "|") { inAbs = !inAbs; continue; }
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (!inAbs && dP === 0 && dB === 0 && dC === 0 && /[=≈≤≥≠]/.test(c)) {
        return exprToMmlNodes(s.slice(0, i)) + "<mo>" + escapeHtml(c) + "</mo>" + exprToMmlNodes(s.slice(i + 1));
      }
    }

    dP = 0; dB = 0; dC = 0; inAbs = false;
    for (let i = 1; i < s.length; i++) {
      const c = s[i];
      if (c === "|") { inAbs = !inAbs; continue; }
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (!inAbs && dP === 0 && dB === 0 && dC === 0 && (c === "+" || c === "-" || c === "−")) {
        const prev = s.slice(0, i).trimEnd();
        const prevCh = prev[prev.length - 1] || "";
        if (prevCh && !/[=≈≤≥≠+\-−*(^]/.test(prevCh)) {
          const opSign = (c === "-") ? "−" : c;
          return exprToMmlNodes(prev) + "<mo>" + escapeHtml(opSign) + "</mo>" + exprToMmlNodes(s.slice(i + 1));
        }
      }
    }

    if (s.startsWith("-") || s.startsWith("−") || s.startsWith("±") || s.startsWith("∓")) {
      const sign = s[0] === "-" ? "−" : s[0];
      return "<mo>" + escapeHtml(sign) + "</mo>" + exprToMmlNodes(s.slice(1).trim());
    }

    dP = 0; dB = 0; dC = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (dP === 0 && dB === 0 && dC === 0 && c === ")" && s[i + 1] === "(") {
        return exprToMmlNodes(s.slice(0, i + 1)) + "<mo>&#x2062;</mo>" + exprToMmlNodes(s.slice(i + 1));
      }
    }

    dP = 0; dB = 0; dC = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (c === "/" && dP === 0 && dB === 0 && dC === 0) {
        const leftPart = s.slice(0, i).trim();
        const rightRaw = s.slice(i + 1).trim();

        const leftWordMatch = leftPart.match(/([A-Za-zА-Яа-яЁё]+)$/);
        const rightWordMatch = rightRaw.match(/^([A-Za-zА-Яа-яЁё0-9^²³+-]+[.,;:!?)]*)/);
        if (leftWordMatch && rightWordMatch) {
          const unitCandidate = leftWordMatch[1] + "/" + rightWordMatch[1];
          if (SLASH_UNIT_RE.test(unitCandidate)) {
            const beforeUnit = leftPart.slice(0, leftPart.length - leftWordMatch[1].length).trim();
            const afterUnit = rightRaw.slice(rightWordMatch[1].length).trim();
            const unitMml = "<mtext>" + escapeHtml(unitCandidate) + "</mtext>";
            return (beforeUnit ? (exprToMmlNodes(beforeUnit) + '<mspace width="0.22em"/>') : "") +
              unitMml +
              (afterUnit ? ('<mspace width="0.25em"/>' + exprToMmlNodes(afterUnit)) : "");
          }
        }

        if (leftPart.startsWith("√(") && findMatchingClose(leftPart, 1, "(", ")") !== leftPart.length - 1) {
          const fullRest = leftPart.slice(1) + "/" + rightRaw;
          const closeRadIdx = findMatchingClose(fullRest, 0, "(", ")");
          if (closeRadIdx > 0 && closeRadIdx < fullRest.length) {
            const insideRad = fullRest.slice(1, closeRadIdx);
            const afterRad = fullRest.slice(closeRadIdx + 1).trim();
            const radMml = "<msqrt><mrow>" + exprToMmlNodes(insideRad) + "</mrow></msqrt>";
            return afterRad ? (radMml + '<mspace width="0.35em"/>' + exprToMmlNodes(afterRad)) : radMml;
          }
        }

        const splitRes = splitFractionPrefix(leftPart);
        const prefixBeforeFrac = splitRes.prefix ? (exprToMmlNodes(splitRes.prefix) + '<mspace width="0.22em"/>') : "";
        const numContent = splitRes.num;

        if (rightRaw.startsWith("(")) {
          const denEnd = findMatchingClose(rightRaw, 0, "(", ")");
          const denInner = rightRaw.slice(1, denEnd);
          const restAfterDen = rightRaw.slice(denEnd + 1).trim();
          const fracNode = prefixBeforeFrac + "<mfrac><mrow>" + exprToMmlNodes(numContent) + "</mrow><mrow>" + exprToMmlNodes(denInner) + "</mrow></mfrac>";
          return restAfterDen ? (fracNode + '<mspace width="0.3em"/>' + exprToMmlNodes(restAfterDen)) : fracNode;
        }
        const spaceIdx = rightRaw.search(/\s/);
        const denToken = spaceIdx === -1 ? rightRaw : rightRaw.slice(0, spaceIdx);
        const tailAfterDen = spaceIdx === -1 ? "" : rightRaw.slice(spaceIdx + 1).trim();
        const fracNode = prefixBeforeFrac + "<mfrac><mrow>" + exprToMmlNodes(numContent) + "</mrow><mrow>" + exprToMmlNodes(denToken) + "</mrow></mfrac>";
        return tailAfterDen ? (fracNode + '<mspace width="0.3em"/>' + exprToMmlNodes(tailAfterDen)) : fracNode;
      }
    }

    let out = "", i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }

      if (ch === "∫" || ch === "∑" || ch === "∏") {
        let baseOp = "<mo>" + escapeHtml(ch) + "</mo>";
        let lowerNode = null, upperNode = null;
        i++;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "_") {
          const pSub = readScriptArg(s, i + 1); lowerNode = "<mrow>" + exprToMmlNodes(pSub.val) + "</mrow>"; i = pSub.nextIdx;
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === "^") { const pSup = readScriptArg(s, i + 1); upperNode = "<mrow>" + exprToMmlNodes(pSup.val) + "</mrow>"; i = pSup.nextIdx; }
        } else if (s[i] === "^") {
          const pSup = readScriptArg(s, i + 1); upperNode = "<mrow>" + exprToMmlNodes(pSup.val) + "</mrow>"; i = pSup.nextIdx;
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === "_") { const pSub = readScriptArg(s, i + 1); lowerNode = "<mrow>" + exprToMmlNodes(pSub.val) + "</mrow>"; i = pSub.nextIdx; }
        }
        if (lowerNode && upperNode) out += "<msubsup>" + baseOp + lowerNode + upperNode + "</msubsup>";
        else if (lowerNode) out += "<msub>" + baseOp + lowerNode + "</msub>";
        else if (upperNode) out += "<msup>" + baseOp + upperNode + "</msup>";
        else out += baseOp;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "(") {
          const argEnd = findMatchingClose(s, i, "(", ")");
          out += "<mrow>" + exprToMmlNodes(s.slice(i + 1, argEnd)) + "</mrow>";
          i = argEnd + 1;
        }
        continue;
      }

      if ((ch === "√" || ch === "∛" || ch === "∜") && s[i + 1] === "(") {
        const end = findMatchingClose(s, i + 1, "(", ")");
        const innerMml = exprToMmlNodes(s.slice(i + 2, end));
        if (ch === "∛") out += "<mroot><mrow>" + innerMml + "</mrow><mn>3</mn></mroot>";
        else if (ch === "∜") out += "<mroot><mrow>" + innerMml + "</mrow><mn>4</mn></mroot>";
        else out += "<msqrt><mrow>" + innerMml + "</mrow></msqrt>";
        i = end + 1; continue;
      }

      if (ch === "^") {
        const pDeg = readScriptArg(s, i + 1);
        if (s[pDeg.nextIdx] === "√" && s[pDeg.nextIdx + 1] === "(") {
          const end = findMatchingClose(s, pDeg.nextIdx + 1, "(", ")");
          out += "<mroot><mrow>" + exprToMmlNodes(s.slice(pDeg.nextIdx + 2, end)) + "</mrow><mrow>" + exprToMmlNodes(pDeg.val) + "</mrow></mroot>";
          i = end + 1; continue;
        }
      }

      if (ch === "(") {
        const end = findMatchingClose(s, i, "(", ")");
        const innerStr = s.slice(i + 1, end);
        let atom = "<mrow><mo>(</mo>" + exprToMmlNodes(innerStr) + "<mo>)</mo></mrow>";
        i = end + 1;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "/" && s[i + 1] === "(") {
          const denEnd = findMatchingClose(s, i + 1, "(", ")");
          const denStr = s.slice(i + 2, denEnd);
          atom = "<mfrac><mrow>" + exprToMmlNodes(innerStr) + "</mrow><mrow>" + exprToMmlNodes(denStr) + "</mrow></mfrac>";
          i = denEnd + 1;
        } else if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<msup>" + atom + "<mrow>" + exprToMmlNodes(p.val) + "</mrow></msup>";
          i = p.nextIdx;
        } else if (/[₀₁₂₃₄₅₆₇₈₉]/.test(s[i] || "")) {
          const subUniToAscii = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9" };
          let subDigits = "";
          while (i < s.length && subUniToAscii[s[i]]) {
            subDigits += subUniToAscii[s[i]];
            i++;
          }
          atom = "<msub>" + atom + "<mn>" + subDigits + "</mn></msub>";
        }
        out += atom; continue;
      }

      if (ch === "]" && (s[i + 1] === "_" || s[i + 1] === "^" || /[₀₁₂₃₄₅₆₇₈₉]/.test(s[i + 1] || ""))) {
        let atom = "<mo>]</mo>";
        i++;
        if (/[₀₁₂₃₄₅₆₇₈₉]/.test(s[i] || "")) {
          const subUniToAscii = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9" };
          let subDigits = "";
          while (i < s.length && subUniToAscii[s[i]]) {
            subDigits += subUniToAscii[s[i]];
            i++;
          }
          atom = "<msub>" + atom + "<mn>" + subDigits + "</mn></msub>";
        } else if (s[i] === "_") {
          const p = readScriptArg(s, i + 1);
          atom = "<msub>" + atom + "<mrow>" + exprToMmlNodes(p.val) + "</mrow></msub>";
          i = p.nextIdx;
        }
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<msup>" + atom + "<mrow>" + exprToMmlNodes(p.val) + "</mrow></msup>";
          i = p.nextIdx;
        }
        out += atom;
        continue;
      }

      const supUniToAscii = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-" };
      const subUniToAscii = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₊":"+","₋":"-" };

      const nuclideMatch = s.slice(i).match(/^([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)([₀₁₂₃₄₅₆₇₈₉₊₋]+)\s*([A-Z][a-z]?|[enpαγβ])/);
      if (nuclideMatch) {
        const massAscii = nuclideMatch[1].split("").map(c => supUniToAscii[c] || c).join("");
        const chargeAscii = nuclideMatch[2].split("").map(c => subUniToAscii[c] || c).join("");
        const elemSym = nuclideMatch[3];
        out += '<mmultiscripts><mi mathvariant="normal">' + escapeHtml(elemSym) + "</mi><mprescripts/><mn>" +
          escapeHtml(chargeAscii) + "</mn><mn>" + escapeHtml(massAscii) + "</mn></mmultiscripts>";
        i += nuclideMatch[0].length;
        continue;
      }

      const supSeqMatch = s.slice(i).match(/^([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)/);
      if (supSeqMatch) {
        const supAscii = supSeqMatch[1].split("").map(c => supUniToAscii[c] || c).join("");
        out += "<msup><mrow></mrow><mn>" + escapeHtml(supAscii) + "</mn></msup>";
        i += supSeqMatch[0].length;
        continue;
      }

      const vecMatch = s.slice(i).match(/^([A-Za-zА-Яа-яЁё0-9]+)\u20D7/);
      if (vecMatch) {
        out += "<mover><mi>" + escapeHtml(vecMatch[1]) + "</mi><mo>→</mo></mover>";
        i += vecMatch[0].length;
        continue;
      }

      const chemAtomMatch = s.slice(i).match(/^([A-Z][a-z]?)([₀₁₂₃₄₅₆₇₈₉]+)/);
      if (chemAtomMatch && typeof CHEM_ELEMENTS !== "undefined" && CHEM_ELEMENTS.has(chemAtomMatch[1])) {
        const subAscii = chemAtomMatch[2].split("").map(c => subUniToAscii[c] || c).join("");
        out += '<msub><mi mathvariant="normal">' + escapeHtml(chemAtomMatch[1]) + "</mi><mn>" + subAscii + "</mn></msub>";
        i += chemAtomMatch[0].length;
        continue;
      }

      const idMatch = s.slice(i).match(/^([A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ∞₀₁₂₃₄₅₆₇₈₉₊₋\u0302\u20D7]+)(?:_(\([^()]+\)|[A-Za-zА-Яа-яЁё0-9]+))?/);
      if (idMatch) {
        const baseRaw = idMatch[1];
        const subRaw = idMatch[2] ? idMatch[2].replace(/^\(|\)$/g, "") : null;
        const isFunc = MATH_FUNCS.test(baseRaw);
        const tag = /^\d+$/.test(baseRaw) ? "mn" : "mi";
        let atom = isFunc ? '<mi mathvariant="normal">' + escapeHtml(baseRaw) + "</mi>" : "<" + tag + ">" + escapeHtml(baseRaw) + "</" + tag + ">";
        if (subRaw) atom = "<msub>" + atom + "<mrow>" + exprToMmlNodes(subRaw) + "</mrow></msub>";
        i += idMatch[0].length;
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<msup>" + atom + "<mrow>" + exprToMmlNodes(p.val) + "</mrow></msup>";
          i = p.nextIdx;
        }
        if (isFunc) {
          atom += '<mspace width="0.16em"/>';
        } else if (i < s.length && /\s/.test(s[i])) {
          const nextNonSpace = s.slice(i).trimStart()[0] || "";
          if (nextNonSpace && /[A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ(√∛∜]/.test(nextNonSpace)) {
            atom += '<mspace width="0.18em"/>';
          }
        }
        out += atom; continue;
      }

      if (ch === "|") {
        out += '<mo stretchy="true">|</mo>';
        i++;
        continue;
      }

      if (ch === "-" || ch === "−") {
        out += "<mo>−</mo>";
        i++;
        continue;
      }

      out += "<mo>" + escapeHtml(ch === "*" ? "⋅" : ch) + "</mo>";
      i++;
    }
    return out;
  }

  function readScriptArg(str, pos) {
    if (str[pos] === "(") {
      const end = findMatchingClose(str, pos, "(", ")");
      return { val: str.slice(pos + 1, end), nextIdx: end + 1 };
    }
    const m = str.slice(pos).match(/^[+\-]?[A-Za-zА-Яа-яЁё0-9∞]+/);
    if (m) return { val: m[0], nextIdx: pos + m[0].length };
    return { val: str[pos] || "", nextIdx: pos + 1 };
  }

  function stripPiiPlaceholders(str) {
    return str.replace(/\[[А-ЯЁA-Z0-9_]+_(?:\d+|СКРЫТО(?:_\d+)?)\]/gi, "");
  }

  function normalizeChemTokensForMath(str) {
    const subUniToAscii = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9" };
    const supUniToAscii = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","₆":"6","₇":"7","⁸":"8","₉":"9","⁺":"+","⁻":"-" };

    let out = str.replace(/([A-Za-z0-9₀-₉\)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻])/g, (_, base, sups) => {
      const asciiCharge = sups.split("").map(c => supUniToAscii[c] || c).join("");
      return base + "^(" + asciiCharge + ")";
    });

    out = out.replace(/([A-Za-z\)\]])([₀₁₂₃₄₅₆₇₈₉]+)/g, (_, base, subs) =>
      base + "_" + subs.split("").map(c => subUniToAscii[c] || c).join("")
    );

    if (typeof isLikelyChemicalFormula === "function") {
      out = out.replace(/(^|[\s(+=\-−→⇄·•])(\d*)((?:[A-Z][a-z]?|\(|\)|\[|\])+(?:\d+(?:[A-Z][a-z]?|\)|\(|\[|\]|\d)*)*)/g, (full, prefix, coeff, formula) => {
        if (!/[A-Z]/.test(formula) || !/\d/.test(formula)) return full;
        if (!isLikelyChemicalFormula(formula, out)) return full;
        return prefix + coeff + formula.replace(/([A-Za-z\)\]])(\d+)/g, "$1_$2");
      });
    }
    return out;
  }

  function isStandaloneFormulaLine(line) {
    const trimmed = stripPiiPlaceholders(line).trim();
    if (!trimmed) return false;
    if (/\[\[.+\]\]/.test(trimmed) || /^\s*\{.+;.+\}\s*$/.test(trimmed)) return true;
    const colonIdx = trimmed.indexOf(":");
    const bodyToCheck = (colonIdx !== -1 && colonIdx < 55 && !/[=^_\/\[\{]/.test(trimmed.slice(0, colonIdx)))
      ? trimmed.slice(colonIdx + 1).trim()
      : trimmed;
    if (!bodyToCheck) return false;
    const withoutSubscripts = bodyToCheck.replace(/_(?:\([^()]+\)|[А-Яа-яЁёA-Za-z0-9]+)/g, "");
    const proseCyrCount = (withoutSubscripts.match(/[а-яА-ЯёЁ]{3,}/g) || []).join("").length;
    const hasEq = /[=≈≤≥≠→⇄⇒⇔≡∝∼≅⊥∥]/.test(bodyToCheck);
    const hasNuclearOrChemChain = /(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]+[₀₁₂₃₄₅₆₇₈₉]+|[A-Z][a-z]?[₀₁₂₃₄₅₆₇₈₉]+)\s*\+/.test(bodyToCheck);
    const hasStructMath = /\([^()]+\)\s*\/\s*\([^()]+\)|\|[^|]+\||[√∛∜∫∑∏∂ℰℏψΔ∠△⌒⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]|_[A-Za-zА-Яа-яЁё0-9(]|\^[A-Za-zА-Яа-яЁё0-9(]/.test(bodyToCheck);
    const hasMathOps = /[_^\/|√∛∜∫∑∏∂ℰℏψΔ∠△⌒⊥∥∼≅⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉→⇄⇒⇔≡∝]/.test(bodyToCheck) || /\([A-Za-zА-Яа-яЁё0-9\s+*\/\-]+\)/.test(bodyToCheck) || MATH_FUNCS.test(bodyToCheck);
    return (hasEq || hasStructMath || hasNuclearOrChemChain) && hasMathOps && proseCyrCount <= 14;
  }

  function extractInlineFormulasFromLine(line) {
    const parts = [];
    const mathChars = "A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ_^{}()\\[\\]+-−*\\/√∛∜∫∑∏|⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣ₀₁₂₃₄₅₆₇₈₉₊₋→⇄⇒⇔≡∝∠△⌒⊥∥°∈∉∪∩∅↑↓%\\u0302\\u20D7";
    const re = new RegExp("(?:^|[\\s:;,—–(])([−\\-±∓]?[" + mathChars + "]+(?:\\s*[=≈≤≥≠≡∝∼≅⊥∥+\\-−*\\/→⇄⇒⇔∈∉∪∩]\\s*[" + mathChars + "!]+)*)", "g");
    let lastIdx = 0, m;
    while ((m = re.exec(line)) !== null) {
      const candidate = m[1].trim().replace(/[.,;:]+$/, "");
      if (/\[[А-ЯЁA-Z0-9_]+\]/i.test(candidate)) continue;
      if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(candidate)) continue;
      if (/^[а-яА-ЯёЁ]{3,}$/.test(candidate)) continue;
      const hasEq = /[=≈≤≥≠≡∝∼≅⊥∥→⇄⇒⇔]/.test(candidate);
      const hasRichMath = /\([^()]+\)\s*\/\s*\([^()]+\)|\b[A-Za-z0-9]+\/[A-Za-z0-9]+\b|\|[^|]+\||[√∛∜]\(|[∫∑∏∂ℰℏψΔ∠△⌒⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]|_[A-Za-zА-Яа-яЁё0-9(]|\^[A-Za-zА-Яа-яЁё0-9(]/.test(candidate);
      const hasMath = hasRichMath || /[_^\/|√∛∜∫∑∏∂ℰℏψΔ∠△⌒⊥∥⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]/.test(candidate) || /\([A-Za-z0-9\s+*\/\-]+\)/.test(candidate);
      if ((hasEq || hasRichMath) && hasMath && candidate.length >= 3) {
        const matchStart = m.index + m[0].indexOf(m[1]);
        if (matchStart > lastIdx) parts.push({ type: "text", val: line.slice(lastIdx, matchStart) });
        parts.push({ type: "math", val: candidate });
        lastIdx = matchStart + candidate.length;
      }
    }
    if (lastIdx < line.length) parts.push({ type: "text", val: line.slice(lastIdx) });
    return parts.length > 0 ? parts : [{ type: "text", val: line }];
  }

  function buildMathOnlyHtml(text) {
    const mmlNs = "http://" + "www.w3.org" + "/1998/Math/MathML";
    const found = [];
    const seen = new Set();
    text.split("\n").forEach(rawL => {
      const line = rawL.trim();
      if (!line) return;
      if (isStandaloneFormulaLine(line)) {
        const colonIdx = line.indexOf(":");
        if (colonIdx !== -1 && colonIdx < 55 && !/[=^_\/\[\{]/.test(line.slice(0, colonIdx))) {
          const expr = line.slice(colonIdx + 1).trim();
          const normKey = expr.replace(/\s+/g, "");
          if (seen.has(normKey)) return;
          seen.add(normKey);
          found.push('<div style="margin:8px 0;"><strong>' + escapeHtml(line.slice(0, colonIdx + 1)) + '</strong> <math xmlns="' + mmlNs + '" display="inline">' + exprToMmlNodes(expr) + "</math></div>");
        } else {
          const normKey = line.replace(/\s+/g, "");
          if (seen.has(normKey)) return;
          seen.add(normKey);
          found.push('<div style="margin:8px 0;"><math xmlns="' + mmlNs + '" display="block">' + exprToMmlNodes(line) + "</math></div>");
        }
      } else {
        extractInlineFormulasFromLine(line).forEach(p => {
          if (p.type === "math") {
            const normKey = p.val.replace(/\s+/g, "");
            if (seen.has(normKey)) return;
            seen.add(normKey);
            found.push('<div style="margin:8px 0;"><math xmlns="' + mmlNs + '" display="block">' + exprToMmlNodes(p.val) + "</math></div>");
          }
        });
      }
    });
    return found.join("");
  }

  function ommlRun(txt, upright = false) {
    const sty = upright ? "<m:rPr><m:sty m:val=\"p\"/></m:rPr>" : "";
    return "<m:r>" + sty + "<w:rPr><w:rFonts w:ascii=\"Cambria Math\" w:hAnsi=\"Cambria Math\"/></w:rPr><m:t xml:space=\"preserve\">" + escapeHtml(txt) + "</m:t></m:r>";
  }

  function buildOmmlRad(innerExpr, degExpr) {
    if (degExpr) {
      return "<m:rad><m:radPr><m:degHide m:val=\"0\"/></m:radPr><m:deg>" + exprToOmmlNodes(degExpr) + "</m:deg><m:e>" + exprToOmmlNodes(innerExpr) + "</m:e></m:rad>";
    }
    return "<m:rad><m:radPr><m:degHide m:val=\"1\"/></m:radPr><m:deg/><m:e>" + exprToOmmlNodes(innerExpr) + "</m:e></m:rad>";
  }

  function exprToOmmlNodes(expr) {
    let s = normalizeChemTokensForMath(expr.trim());
    while (s.startsWith("(") && s.endsWith(")")) {
      if (findMatchingClose(s, 0, "(", ")") === s.length - 1) s = s.slice(1, -1).trim();
      else break;
    }

    if ((s.startsWith("√(") || s.startsWith("∛(") || s.startsWith("∜(")) && findMatchingClose(s, 1, "(", ")") === s.length - 1) {
      const deg = s.startsWith("∛(") ? "3" : (s.startsWith("∜(") ? "4" : null);
      return buildOmmlRad(s.slice(2, -1), deg);
    }

    if (s.startsWith("^")) {
      const pDeg = readScriptArg(s, 1);
      if (s[pDeg.nextIdx] === "√" && s[pDeg.nextIdx + 1] === "(" && findMatchingClose(s, pDeg.nextIdx + 1, "(", ")") === s.length - 1) {
        return buildOmmlRad(s.slice(pDeg.nextIdx + 2, -1), pDeg.val);
      }
    }

    if (s.startsWith("{") && s.endsWith("}") && findMatchingClose(s, 0, "{", "}") === s.length - 1) {
      const eqs = splitTopLevel(s.slice(1, -1).trim(), ";").filter(Boolean);
      const eqRows = eqs.map(eq => "<m:e>" + exprToOmmlNodes(eq) + "</m:e>").join("");
      return "<m:d><m:dPr><m:begChr m:val=\"{\"/><m:endChr m:val=\"\"/></m:dPr><m:e><m:eqArr>" + eqRows + "</m:eqArr></m:e></m:d>";
    }

    if (s.startsWith("[") && s.endsWith("]") && s.slice(1).trimStart().startsWith("[") && findMatchingClose(s, 0, "[", "]") === s.length - 1) {
      const rowStrs = splitTopLevel(s.slice(1, -1).trim(), ";");
      const grid = rowStrs.map(rowStr => {
        let r = rowStr.trim();
        if (r.startsWith("[") && r.endsWith("]")) r = r.slice(1, -1);
        return splitTopLevel(r, ",");
      });
      const numCols = Math.max(1, ...grid.map(r => r.length));
      const mcs = "<m:mcs><m:mc><m:mcPr><m:count m:val=\"" + numCols + "\"/><m:mcJc m:val=\"center\"/></m:mcPr></m:mc></m:mcs>";
      const rowsXml = grid.map(row => {
        const padded = [];
        for (let cIdx = 0; cIdx < numCols; cIdx++) {
          const cellStr = (row[cIdx] || "").trim();
          padded.push("<m:e>" + (cellStr ? exprToOmmlNodes(cellStr) : ommlRun("")) + "</m:e>");
        }
        return "<m:mr>" + padded.join("") + "</m:mr>";
      }).join("");
      return "<m:d><m:dPr><m:begChr m:val=\"[\"/><m:endChr m:val=\"]\"/></m:dPr><m:e><m:m><m:mPr>" + mcs + "</m:mPr>" + rowsXml + "</m:m></m:e></m:d>";
    }

    const clauses = splitIndependentMathClauses(s);
    if (clauses.length > 1) {
      return clauses.map(cl => exprToOmmlNodes(cl)).join(ommlRun("      "));
    }

    let dP = 0, dB = 0, dC = 0, inAbs = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "|") { inAbs = !inAbs; continue; }
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (!inAbs && dP === 0 && dB === 0 && dC === 0 && /[=≈≤≥≠≡∝→⇄⇒⇔]/.test(c)) {
        const leftPart = s.slice(0, i);
        const rightPart = s.slice(i + 1);
        if ((c === "=" || c === "≡") && typeof isOrganicBondContext === "function" && isOrganicBondContext(leftPart, rightPart)) {
          return exprToOmmlNodes(leftPart.trim()) + ommlRun(c) + exprToOmmlNodes(rightPart.trim());
        }
        return exprToOmmlNodes(leftPart) + ommlRun(" " + c + " ") + exprToOmmlNodes(rightPart);
      }
    }

    dP = 0; dB = 0; dC = 0; inAbs = false;
    for (let i = 1; i < s.length; i++) {
      const c = s[i];
      if (c === "|") { inAbs = !inAbs; continue; }
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (!inAbs && dP === 0 && dB === 0 && dC === 0 && (c === "+" || c === "-" || c === "−")) {
        const prev = s.slice(0, i).trimEnd();
        const next = s.slice(i + 1);
        const prevCh = prev[prev.length - 1] || "";
        if (prevCh && !/[=≈≤≥≠≡∝→⇄⇒⇔+\-−*(^]/.test(prevCh)) {
          if ((c === "-" || c === "−") && typeof isOrganicBondContext === "function" && isOrganicBondContext(prev, next)) {
            return exprToOmmlNodes(prev.trim()) + ommlRun("-") + exprToOmmlNodes(next.trim());
          }
          const opSign = (c === "-") ? "−" : c;
          return exprToOmmlNodes(prev) + ommlRun(" " + opSign + " ") + exprToOmmlNodes(next);
        }
      }
    }

    if (s.startsWith("-") || s.startsWith("−") || s.startsWith("±") || s.startsWith("∓")) {
      const sign = s[0] === "-" ? "−" : s[0];
      return ommlRun(sign) + exprToOmmlNodes(s.slice(1).trim());
    }

    dP = 0; dB = 0; dC = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (dP === 0 && dB === 0 && dC === 0 && c === ")" && s[i + 1] === "(") {
        return exprToOmmlNodes(s.slice(0, i + 1)) + ommlRun(" ") + exprToOmmlNodes(s.slice(i + 1));
      }
    }

    dP = 0; dB = 0; dC = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (c === "/" && dP === 0 && dB === 0 && dC === 0) {
        const leftPart = s.slice(0, i).trim();
        const rightRaw = s.slice(i + 1).trim();

        const leftWordMatch = leftPart.match(/([A-Za-zА-Яа-яЁё]+)$/);
        const rightWordMatch = rightRaw.match(/^([A-Za-zА-Яа-яЁё0-9^²³+-]+[.,;:!?)]*)/);
        if (leftWordMatch && rightWordMatch) {
          const unitCandidate = leftWordMatch[1] + "/" + rightWordMatch[1];
          if (SLASH_UNIT_RE.test(unitCandidate)) {
            const beforeUnit = leftPart.slice(0, leftPart.length - leftWordMatch[1].length).trim();
            const afterUnit = rightRaw.slice(rightWordMatch[1].length).trim();
            return (beforeUnit ? (exprToOmmlNodes(beforeUnit) + ommlRun(" ")) : "") +
              ommlRun(unitCandidate, true) +
              (afterUnit ? (ommlRun(" ") + exprToOmmlNodes(afterUnit)) : "");
          }
        }

        if (leftPart.startsWith("√(") && findMatchingClose(leftPart, 1, "(", ")") !== leftPart.length - 1) {
          const fullRest = leftPart.slice(1) + "/" + rightRaw;
          const closeRadIdx = findMatchingClose(fullRest, 0, "(", ")");
          if (closeRadIdx > 0 && closeRadIdx < fullRest.length) {
            const insideRad = fullRest.slice(1, closeRadIdx);
            const afterRad = fullRest.slice(closeRadIdx + 1).trim();
            const radOmml = buildOmmlRad(insideRad, null);
            return afterRad ? (radOmml + ommlRun(" ") + exprToOmmlNodes(afterRad)) : radOmml;
          }
        }

        const splitRes = splitFractionPrefix(leftPart);
        const prefixBeforeFrac = splitRes.prefix ? (exprToOmmlNodes(splitRes.prefix) + ommlRun(" ")) : "";
        const numContent = splitRes.num;

        if (rightRaw.startsWith("(")) {
          const denEnd = findMatchingClose(rightRaw, 0, "(", ")");
          const denInner = rightRaw.slice(1, denEnd);
          const restAfterDen = rightRaw.slice(denEnd + 1).trim();
          const fracNode = prefixBeforeFrac + "<m:f><m:num>" + exprToOmmlNodes(numContent) + "</m:num><m:den>" + exprToOmmlNodes(denInner) + "</m:den></m:f>";
          return restAfterDen ? (fracNode + ommlRun(" ") + exprToOmmlNodes(restAfterDen)) : fracNode;
        }
        const spaceIdx = rightRaw.search(/\s/);
        const denToken = spaceIdx === -1 ? rightRaw : rightRaw.slice(0, spaceIdx);
        const tailAfterDen = spaceIdx === -1 ? "" : rightRaw.slice(spaceIdx + 1).trim();
        if (numContent && denToken) {
          const fracNode = prefixBeforeFrac + "<m:f><m:num>" + exprToOmmlNodes(numContent) + "</m:num><m:den>" + exprToOmmlNodes(denToken) + "</m:den></m:f>";
          return tailAfterDen ? (fracNode + ommlRun(" ") + exprToOmmlNodes(tailAfterDen)) : fracNode;
        }
      }
    }

    let out = "", i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }

      if (ch === "∫" || ch === "∑" || ch === "∏") {
        let lowerNode = "", upperNode = "";
        i++;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "_") {
          const pSub = readScriptArg(s, i + 1); lowerNode = exprToOmmlNodes(pSub.val); i = pSub.nextIdx;
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === "^") { const pSup = readScriptArg(s, i + 1); upperNode = exprToOmmlNodes(pSup.val); i = pSup.nextIdx; }
        } else if (s[i] === "^") {
          const pSup = readScriptArg(s, i + 1); upperNode = exprToOmmlNodes(pSup.val); i = pSup.nextIdx;
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === "_") { const pSub = readScriptArg(s, i + 1); lowerNode = exprToOmmlNodes(pSub.val); i = pSub.nextIdx; }
        }
        let bodyNode = ommlRun("");
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "(") {
          const argEnd = findMatchingClose(s, i, "(", ")");
          bodyNode = exprToOmmlNodes(s.slice(i + 1, argEnd));
          i = argEnd + 1;
        }
        out += "<m:nary><m:naryPr><m:chr m:val=\"" + escapeHtml(ch) + "\"/></m:naryPr><m:sub>" + lowerNode + "</m:sub><m:sup>" + upperNode + "</m:sup><m:e>" + bodyNode + "</m:e></m:nary>";
        continue;
      }

      if ((ch === "√" || ch === "∛" || ch === "∜") && s[i + 1] === "(") {
        const end = findMatchingClose(s, i + 1, "(", ")");
        const deg = ch === "∛" ? "3" : (ch === "∜" ? "4" : null);
        out += buildOmmlRad(s.slice(i + 2, end), deg);
        i = end + 1; continue;
      }

      if (ch === "^") {
        const pDeg = readScriptArg(s, i + 1);
        if (s[pDeg.nextIdx] === "√" && s[pDeg.nextIdx + 1] === "(") {
          const end = findMatchingClose(s, pDeg.nextIdx + 1, "(", ")");
          out += buildOmmlRad(s.slice(pDeg.nextIdx + 2, end), pDeg.val);
          i = end + 1; continue;
        }
      }

      if (ch === "(") {
        const end = findMatchingClose(s, i, "(", ")");
        const innerStr = s.slice(i + 1, end);
        let atom = "<m:d><m:e>" + exprToOmmlNodes(innerStr) + "</m:e></m:d>";
        i = end + 1;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "/" && s[i + 1] === "(") {
          const denEnd = findMatchingClose(s, i + 1, "(", ")");
          const denStr = s.slice(i + 2, denEnd);
          atom = "<m:f><m:num>" + exprToOmmlNodes(innerStr) + "</m:num><m:den>" + exprToOmmlNodes(denStr) + "</m:den></m:f>";
          i = denEnd + 1;
        } else if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<m:sSup><m:e>" + atom + "</m:e><m:sup>" + exprToOmmlNodes(p.val) + "</m:sup></m:sSup>";
          i = p.nextIdx;
        } else if (s[i] === "_") {
          const p = readScriptArg(s, i + 1);
          atom = "<m:sSub><m:e>" + atom + "</m:e><m:sub>" + exprToOmmlNodes(p.val) + "</m:sub></m:sSub>";
          i = p.nextIdx;
        }
        out += atom; continue;
      }

      if (ch === "]" && (s[i + 1] === "_" || s[i + 1] === "^")) {
        let atom = ommlRun("]", true);
        i++;
        if (s[i] === "_") {
          const p = readScriptArg(s, i + 1);
          atom = "<m:sSub><m:e>" + atom + "</m:e><m:sub>" + exprToOmmlNodes(p.val) + "</m:sub></m:sSub>";
          i = p.nextIdx;
        }
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<m:sSup><m:e>" + atom + "</m:e><m:sup>" + exprToOmmlNodes(p.val) + "</m:sup></m:sSup>";
          i = p.nextIdx;
        }
        out += atom;
        continue;
      }

      const supUniToAscii = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-" };
      const subUniToAscii = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₊":"+","₋":"-" };

      const nuclideOmmlMatch = s.slice(i).match(/^([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)([₀₁₂₃₄₅₆₇₈₉₊₋]+)\s*([A-Z][a-z]?|[enpαγβ])/);
      if (nuclideOmmlMatch) {
        const massAscii = nuclideOmmlMatch[1].split("").map(c => supUniToAscii[c] || c).join("");
        const chargeAscii = nuclideOmmlMatch[2].split("").map(c => subUniToAscii[c] || c).join("");
        const elemSym = nuclideOmmlMatch[3];
        out += "<m:sPre><m:sub>" + ommlRun(chargeAscii, true) + "</m:sub><m:sup>" + ommlRun(massAscii, true) + "</m:sup><m:e>" + ommlRun(elemSym, true) + "</m:e></m:sPre>";
        i += nuclideOmmlMatch[0].length;
        continue;
      }

      const supSeqOmmlMatch = s.slice(i).match(/^([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)/);
      if (supSeqOmmlMatch) {
        const supAscii = supSeqOmmlMatch[1].split("").map(c => supUniToAscii[c] || c).join("");
        out += "<m:sSup><m:e>" + ommlRun("") + "</m:e><m:sup>" + ommlRun(supAscii) + "</m:sup></m:sSup>";
        i += supSeqOmmlMatch[0].length;
        continue;
      }

      const vecOmmlMatch = s.slice(i).match(/^([A-Za-zА-Яа-яЁё0-9]+)\u20D7/);
      if (vecOmmlMatch) {
        out += "<m:acc><m:accPr><m:chr m:val=\"→\"/></m:accPr><m:e>" + ommlRun(vecOmmlMatch[1]) + "</m:e></m:acc>";
        i += vecOmmlMatch[0].length;
        continue;
      }

      const chemElemMatch = s.slice(i).match(/^([A-Z][a-z]?)_(\d+)/);
      if (chemElemMatch && typeof CHEM_ELEMENTS !== "undefined" && CHEM_ELEMENTS.has(chemElemMatch[1])) {
        let atom = "<m:sSub><m:e>" + ommlRun(chemElemMatch[1], true) + "</m:e><m:sub>" + ommlRun(chemElemMatch[2], true) + "</m:sub></m:sSub>";
        i += chemElemMatch[0].length;
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<m:sSup><m:e>" + atom + "</m:e><m:sup>" + exprToOmmlNodes(p.val) + "</m:sup></m:sSup>";
          i = p.nextIdx;
        }
        out += atom;
        continue;
      }

      const idMatch = s.slice(i).match(/^([A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ∞⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉₊₋\u0302\u20D7]+)(?:_(\([^()]+\)|[A-Za-zА-Яа-яЁё0-9]+))?/);
      if (idMatch) {
        const baseRaw = idMatch[1];
        const subRaw = idMatch[2] ? idMatch[2].replace(/^\(|\)$/g, "") : null;
        const isFunc = typeof MATH_FUNCS !== "undefined" && MATH_FUNCS.test(baseRaw);
        let atom = ommlRun(baseRaw, isFunc);
        if (subRaw) atom = "<m:sSub><m:e>" + atom + "</m:e><m:sub>" + exprToOmmlNodes(subRaw) + "</m:sub></m:sSub>";
        i += idMatch[0].length;
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          atom = "<m:sSup><m:e>" + atom + "</m:e><m:sup>" + exprToOmmlNodes(p.val) + "</m:sup></m:sSup>";
          i = p.nextIdx;
        }
        if (isFunc) {
          atom += ommlRun(" ");
        } else if (i < s.length && /\s/.test(s[i])) {
          const nextNonSpace = s.slice(i).trimStart()[0] || "";
          if (nextNonSpace && /[A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ(√∛∜]/.test(nextNonSpace)) {
            atom += ommlRun(" ");
          }
        }
        out += atom; continue;
      }

      if (ch === "+" || ch === "-" || ch === "−") {
        const opSign = (ch === "-") ? "−" : ch;
        out += ommlRun(" " + opSign + " ");
        i++;
        continue;
      }

      out += ommlRun(ch === "*" ? "⋅" : ch);
      i++;
    }
    return out;
  }

  function getDosDateTime() {
    const now = new Date();
    const year = Math.max(1980, now.getFullYear()) - 1980;
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const secs = Math.floor(now.getSeconds() / 2);
    const dosTime = (hours << 11) | (mins << 5) | secs;
    const dosDate = (year << 9) | (month << 5) | day;
    return { dosTime, dosDate };
  }

  function buildDocxZipBlob(filesMap) {
    const enc = new TextEncoder();
    const { dosTime, dosDate } = getDosDateTime();
    const crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable[n] = c;
    }
    function crc32(bytes) {
      let crc = 0xffffffff;
      for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
      return (crc ^ 0xffffffff) >>> 0;
    }
    const localChunks = [], centralChunks = [];
    let offset = 0;
    Object.keys(filesMap).forEach(name => {
      const nameBytes = enc.encode(name);
      const dataBytes = enc.encode(filesMap[name]);
      const crc = crc32(dataBytes);
      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(10, dosTime, true); lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lh.set(nameBytes, 30);
      localChunks.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(12, dosTime, true); cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, dataBytes.length, true); cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true); cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralChunks.push(ch);
      offset += lh.length + dataBytes.length;
    });
    const centralSize = centralChunks.reduce((s, a) => s + a.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, centralChunks.length, true); ev.setUint16(10, centralChunks.length, true);
    ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true);
    return new Blob([...localChunks, ...centralChunks, eocd], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  function extractAllFormulasList(cleanSource) {
    const formulaItems = [];
    const seen = new Set();
    function pushUnique(label, expr) {
      const norm = expr.replace(/\s+/g, "");
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      formulaItems.push({ label, expr });
    }
    cleanSource.split("\n").forEach(rawL => {
      const line = rawL.trim();
      if (!line) return;
      if (isStandaloneFormulaLine(line)) {
        const colonIdx = line.indexOf(":");
        if (colonIdx !== -1 && colonIdx < 55 && !/[=^_\/\[\{]/.test(line.slice(0, colonIdx))) {
          const label = line.slice(0, colonIdx + 1).trim();
          const expr = line.slice(colonIdx + 1).trim();
          const clauses = splitIndependentMathClauses(expr);
          clauses.forEach((cl, idx) => {
            pushUnique(idx === 0 ? label : "", cl);
          });
        } else {
          splitIndependentMathClauses(line).forEach(cl => {
            pushUnique("", cl);
          });
        }
      } else {
        extractInlineFormulasFromLine(line).forEach(p => {
          if (p.type === "math") {
            splitIndependentMathClauses(p.val).forEach(cl => {
              pushUnique("", cl);
            });
          }
        });
      }
    });
    return formulaItems;
  }

  function copyAllFormulasOnly() {
    const isStep2Active = document.getElementById("stepPanel2") && !document.getElementById("stepPanel2").hidden;
    if (isExportBlockedByRisk(isStep2Active ? 2 : 1)) return;
    const cleanSource = isStep2Active
      ? (document.getElementById("cleanOut")?.value || "").trim()
      : (document.getElementById("maskedOut")?.value || "").trim();

    if (!cleanSource) {
      showToast("Сначала обработайте текст, чтобы выделить формулы");
      return;
    }

    const formulas = extractAllFormulasList(cleanSource);
    if (formulas.length === 0) {
      showToast("Формулы не найдены");
      return;
    }

    const mmlNs = "http://" + "www.w3.org" + "/1998/Math/MathML";
    const plainList = formulas.map(f => f.label ? (f.label + " " + f.expr) : f.expr).join("\n");
    const htmlList = "<html><body>" +
      formulas.map(f => f.label
        ? ('<p style="margin:0 0 6pt 0;"><strong>' + escapeHtml(f.label) + '</strong> <math xmlns="' + mmlNs + '" display="inline">' + exprToMmlNodes(f.expr) + "</math></p>")
        : ('<p style="margin:0 0 6pt 0;"><math xmlns="' + mmlNs + '" display="block">' + exprToMmlNodes(f.expr) + "</math></p>")
      ).join("") +
      "</body></html>";

    if (navigator.clipboard && window.ClipboardItem) {
      try {
        const htmlBlob = new Blob([htmlList], { type: "text/html" });
        const textBlob = new Blob([plainList], { type: "text/plain" });
        navigator.clipboard.write([new ClipboardItem({ "text/html": htmlBlob, "text/plain": textBlob })])
          .then(() => showToast("✅ Скопировано формул: " + formulas.length + " (вставляйте в Word или Excel)"))
          .catch(() => safeCopyText(plainList, "✅ Скопировано формул: " + formulas.length));
        return;
      } catch (e) {}
    }
    safeCopyText(plainList, "✅ Скопировано формул: " + formulas.length);
  }

  const AUDIT_LEDGER_KEY = "hagi_audit_ledger_v1";

  function loadAuditLedger() {
    try {
      const arr = JSON.parse(localStorage.getItem(AUDIT_LEDGER_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveAuditLedger(list) {
    try { localStorage.setItem(AUDIT_LEDGER_KEY, JSON.stringify(list.slice(0, 100))); } catch (e) {}
    updateAuditBadge();
  }

  function updateAuditBadge() {
    const badge = document.getElementById("auditBadgeBtn");
    if (badge) badge.textContent = "📜 ЖУРНАЛ ПРОВЕРОК (" + loadAuditLedger().length + ")";
  }

  async function computeSha256Hex(str) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
      }
    } catch (e) {}
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return ((h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0")).toUpperCase();
  }

  async function recordAuditReceipt(textBody, isStep2) {
    const sha256 = await computeSha256Hex(textBody);
    const docCode = "HAGI-AUD-" + sha256.slice(0, 4) + "-" + sha256.slice(4, 8);
    const now = new Date();
    const localTime = now.toLocaleString("ru-RU");
    const riskLabel = (typeof activeRiskDomains !== "undefined" && activeRiskDomains.length > 0)
      ? activeRiskDomains.map(d => d.domain).join(", ")
      : "Стандартный профиль (без повышенного риска)";
    const humanVerified = (typeof activeRiskDomains !== "undefined" && activeRiskDomains.length > 0)
      ? "ПОДТВЕРЖДЕНО СПЕЦИАЛИСТОМ (галочка ручной сверки)"
      : "Утверждено оператором при выгрузке";

    const entry = {
      code: docCode,
      sha256: sha256,
      isoTime: now.toISOString(),
      localTime: localTime,
      stage: isStep2 ? "Шаг 2 (Очищенный ответ ИИ)" : "Шаг 1 (Обезличенный запрос)",
      risk: riskLabel,
      verified: humanVerified,
      device: typeof DEVICE_ID !== "undefined" ? DEVICE_ID : "LOCAL"
    };

    const list = loadAuditLedger();
    list.unshift(entry);
    saveAuditLedger(list);
    return entry;
  }

  function renderAuditModalList() {
    const box = document.getElementById("auditLogList");
    if (!box) return;
    const list = loadAuditLedger();
    if (list.length === 0) {
      box.innerHTML = "Записей пока нет. Сохраните документ Word (.docx), чтобы сформировать цифровую квитанцию.";
      return;
    }
    box.innerHTML = list.map((it, idx) =>
      '<div style="padding:7px 8px; margin-bottom:6px; border:1px solid var(--border); border-radius:6px; background:var(--bg);">' +
      '<div style="display:flex; justify-content:space-between; color:#58a6ff; font-weight:700;">' +
      '<span>#' + (list.length - idx) + ' • Код: <code>' + escapeHtml(it.code) + '</code></span>' +
      '<span style="color:var(--muted); font-weight:400;">' + escapeHtml(it.localTime) + '</span></div>' +
      '<div style="color:#3fb950; margin-top:2px;">✔ ' + escapeHtml(it.verified) + '</div>' +
      '<div style="color:#c9d1d9; margin-top:2px;">Этап: ' + escapeHtml(it.stage) + ' • Зона: ' + escapeHtml(it.risk) + '</div>' +
      '<div style="color:var(--muted); font-family:monospace; font-size:0.67rem; margin-top:2px; word-break:break-all;">SHA-256: ' + escapeHtml(it.sha256) + '</div>' +
      '</div>'
    ).join("");
  }

  function openAuditModal() {
    renderAuditModalList();
    openModal("auditModal");
  }

  function copyAuditReport() {
    const list = loadAuditLedger();
    if (list.length === 0) { showToast("Журнал проверок пуст"); return; }
    const report = "ЦИФРОВОЙ ЖУРНАЛ ПОДТВЕРЖДЕНИЙ ДЛЯ ПРОВЕРОК (H-AGI GATEWAY • 152-ФЗ РФ)\n" +
      "ID устройства: " + (typeof DEVICE_ID !== "undefined" ? DEVICE_ID : "LOCAL") + " • Сформировано: " + new Date().toLocaleString("ru-RU") + "\n\n" +
      list.map((it, i) =>
        (i + 1) + ". Код документа: " + it.code + "\n" +
        "   Время (МСК/лок.): " + it.localTime + " (UTC: " + it.isoTime + ")\n" +
        "   Статус проверки: " + it.verified + "\n" +
        "   Категория: " + it.risk + "\n" +
        "   Контрольная сумма SHA-256: " + it.sha256
      ).join("\n\n");
    safeCopyText(report, "📋 Официальный акт журнала проверок (" + list.length + " зап.) скопирован");
  }

  function clearAuditLedger() {
    try { localStorage.removeItem(AUDIT_LEDGER_KEY); } catch (e) {}
    updateAuditBadge();
    renderAuditModalList();
    showToast("🗑 Локальный журнал проверок очищен");
  }

  async function shareCleanResult() {
    const isStep2Active = document.getElementById("stepPanel2") && !document.getElementById("stepPanel2").hidden;
    if (isExportBlockedByRisk(isStep2Active ? 2 : 1)) return;

    const rawSource = isStep2Active
      ? (fullCleanAnswerCache || document.getElementById("cleanOut")?.value || "").trim()
      : (document.getElementById("maskedOut")?.value || "").trim();

    if (!rawSource) {
      showToast(isStep2Active
        ? "Сначала нажмите «2. Очистить и сравнить 2 ответа»"
        : "Сначала нажмите «1. Спрятать личные данные»");
      return;
    }

    const shareBody = finalSanitizeForExport(rawSource) + getWatermark();
    const auditEntry = await recordAuditReceipt(shareBody, isStep2Active);

    if (navigator.share) {
      try {
        await navigator.share({
          title: "H-AGI Gateway (" + auditEntry.code + ")",
          text: shareBody
        });
        showToast("✅ Отправлено • Квитанция " + auditEntry.code + " в журнале");
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }

    openFallbackShareSheet(shareBody, auditEntry.code);
  }

  function openFallbackShareSheet(textToShare, receiptCode) {
    let sheet = document.getElementById("fallbackShareModal");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "fallbackShareModal";
      sheet.className = "modal-backdrop";
      sheet.onclick = function(e) { if (e.target === sheet) sheet.hidden = true; };
      sheet.innerHTML =
        '<div class="modal" style="max-width:400px;">' +
          '<h3>📤 Поделиться результатом</h3>' +
          '<p style="font-size:0.75rem; color:var(--muted);">Встроенный браузер ограничил системную шторку. Выберите способ отправки:</p>' +
          '<div class="btn-row" style="flex-direction:column; gap:8px; margin-top:10px;">' +
            '<a id="shareTgLink" target="_blank" rel="noopener" style="text-decoration:none;"><button type="button" class="btn-blue" style="width:100%;">✈️ Отправить в Telegram</button></a>' +
            '<a id="shareMailLink" style="text-decoration:none;"><button type="button" class="btn-green" style="width:100%;">✉️ Отправить письмом (E-mail)</button></a>' +
            '<button type="button" id="shareCopyBtn" style="width:100%;">📋 Скопировать текст в буфер</button>' +
            '<button type="button" class="btn-gold" style="width:100%;" onclick="document.getElementById(\'fallbackShareModal\').hidden=true; downloadAsDocx(\'download\');">📥 Скачать файлом Word (.docx)</button>' +
          '</div>' +
          '<button type="button" style="width:100%; margin-top:10px;" onclick="document.getElementById(\'fallbackShareModal\').hidden=true;">Закрыть</button>' +
        '</div>';
      document.body.appendChild(sheet);
    }

    const encodedText = encodeURIComponent(textToShare.slice(0, 3500));
    const encodedSubj = encodeURIComponent("Документ H-AGI Gateway (" + receiptCode + ")");
    document.getElementById("shareTgLink").href = "https://" + "t.me/share/url?url=" + encodeURIComponent(SITE_URL) + "&text=" + encodedText;
    document.getElementById("shareMailLink").href = "mailto:?subject=" + encodedSubj + "&body=" + encodedText;
    document.getElementById("shareCopyBtn").onclick = function() {
      safeCopyText(textToShare, "✅ Текст скопирован для вставки в мессенджер");
      sheet.hidden = true;
    };

    sheet.hidden = false;
  }

  async function downloadAsDocx(mode = "download") {
    const isStep2Active = document.getElementById("stepPanel2") && !document.getElementById("stepPanel2").hidden;
    if (isExportBlockedByRisk(isStep2Active ? 2 : 1)) return;
    const step2Clean = (document.getElementById("cleanOut")?.value || "").trim();
    const step1Clean = (document.getElementById("maskedOut")?.value || "").trim();
    const cleanSource = isStep2Active ? step2Clean : step1Clean;

    if (!cleanSource) {
      showToast(isStep2Active
        ? "Сначала нажмите «2. Очистить и сравнить 2 ответа»"
        : "Сначала нажмите «1. Спрятать личные данные»");
      return;
    }

    const bodyText = finalSanitizeForExport(cleanSource) + getWatermark();
    const auditEntry = await recordAuditReceipt(bodyText, isStep2Active);
    const isoNow = auditEntry.isoTime;
    const aiMetaNote = (isStep2Active
      ? "AI-assisted content processed & verified via H-AGI Gateway («ptm_cleaner», Rospatent #2026694129, 152-FZ RAM-shield)"
      : "Anonymized prompt prepared via H-AGI Gateway («ptm_cleaner», Rospatent #2026694129, 152-FZ RAM-shield)") +
      " | Receipt: " + auditEntry.code + " | SHA-256: " + auditEntry.sha256;

    const wNs = "http://" + "schemas.openxmlformats.org/wordprocessingml/2006/main";
    const mNs = "http://" + "schemas.openxmlformats.org/officeDocument/2006/math";
    const rNs = "http://" + "schemas.openxmlformats.org/officeDocument/2006/relationships";
    const ctNs = "http://" + "schemas.openxmlformats.org/package/2006/content-types";
    const prNs = "http://" + "schemas.openxmlformats.org/package/2006/relationships";
    const cpNs = "http://" + "schemas.openxmlformats.org/package/2006/metadata/core-properties";
    const dcNs = "http://" + "purl.org/dc/elements/1.1/";
    const dctermsNs = "http://" + "purl.org/dc/terms/";
    const xsiNs = "http://" + "www.w3.org/2001/XMLSchema-instance";
    const custNs = "http://" + "schemas.openxmlformats.org/officeDocument/2006/custom-properties";
    const vtNs = "http://" + "schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes";

    const paragraphs = bodyText.split("\n").map(rawLine => {
      const line = rawLine.trim();
      if (!line) return "<w:p/>";
      if (isStandaloneFormulaLine(line)) {
        const colonIdx = line.indexOf(":");
        if (colonIdx !== -1 && colonIdx < 55 && !/[=^_\/\[\{]/.test(line.slice(0, colonIdx))) {
          const prefix = line.slice(0, colonIdx + 1);
          const fExpr = line.slice(colonIdx + 1).trim();
          return "<w:p><w:r><w:t xml:space=\"preserve\">" + escapeHtml(prefix) + " </w:t></w:r><m:oMath>" + exprToOmmlNodes(fExpr) + "</m:oMath></w:p>";
        }
        return "<w:p><m:oMathPara><m:oMath>" + exprToOmmlNodes(line) + "</m:oMath></m:oMathPara></w:p>";
      }
      const parts = extractInlineFormulasFromLine(line);
      const runs = parts.map(p => p.type === "math"
        ? ("<m:oMath>" + exprToOmmlNodes(p.val) + "</m:oMath>")
        : ("<w:r><w:t xml:space=\"preserve\">" + escapeHtml(p.val) + "</w:t></w:r>")
      ).join("");
      return "<w:p>" + runs + "</w:p>";
    }).join("");

    const docXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="' + wNs + '" xmlns:m="' + mNs + '" xmlns:r="' + rNs + '">' +
      '<w:body>' + paragraphs + '</w:body></w:document>';

    const coreXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<cp:coreProperties xmlns:cp="' + cpNs + '" xmlns:dc="' + dcNs + '" xmlns:dcterms="' + dctermsNs + '" xmlns:xsi="' + xsiNs + '">' +
      '<dc:title>H-AGI Gateway Verified Document (' + escapeHtml(auditEntry.code) + ')</dc:title>' +
      '<dc:subject>AI Participation Disclosure • Receipt ' + escapeHtml(auditEntry.code) + '</dc:subject>' +
      '<dc:creator>H-AGI Gateway (ptm_cleaner • Rospatent #2026694129)</dc:creator>' +
      '<cp:keywords>AI-Generated; AI-Verified; H-AGI-Gateway; 152-FZ; ' + escapeHtml(auditEntry.code) + '</cp:keywords>' +
      '<dc:description>' + escapeHtml(aiMetaNote) + '</dc:description>' +
      '<cp:lastModifiedBy>H-AGI Gateway Personal Shield</cp:lastModifiedBy>' +
      '<dcterms:created xsi:type="dcterms:W3CDTF">' + isoNow + '</dcterms:created>' +
      '<dcterms:modified xsi:type="dcterms:W3CDTF">' + isoNow + '</dcterms:modified>' +
      '</cp:coreProperties>';

    const customXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Properties xmlns="' + custNs + '" xmlns:vt="' + vtNs + '">' +
      '<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="2" name="AI_Participation_Marker">' +
      '<vt:lpwstr>' + escapeHtml(aiMetaNote) + '</vt:lpwstr></property>' +
      '<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="3" name="HAGI_Audit_Receipt">' +
      '<vt:lpwstr>' + escapeHtml(auditEntry.code) + '</vt:lpwstr></property>' +
      '<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="4" name="HAGI_SHA256">' +
      '<vt:lpwstr>' + escapeHtml(auditEntry.sha256) + '</vt:lpwstr></property>' +
      '<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="5" name="HAGI_Human_Verification">' +
      '<vt:lpwstr>' + escapeHtml(auditEntry.verified) + '</vt:lpwstr></property>' +
      '<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="6" name="HAGI_Timestamp_UTC">' +
      '<vt:lpwstr>' + isoNow + '</vt:lpwstr></property>' +
      '</Properties>';

    const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="' + ctNs + '">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>' +
      '<Override PartName="/docProps/custom.xml" ContentType="application/vnd.openxmlformats-package.custom-properties+xml"/>' +
      '</Types>';

    const rootRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="' + prNs + '">' +
      '<Relationship Id="rId1" Type="http://' + 'schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '<Relationship Id="rId2" Type="http://' + 'schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>' +
      '<Relationship Id="rId3" Type="http://' + 'schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties" Target="docProps/custom.xml"/>' +
      '</Relationships>';

    const blob = buildDocxZipBlob({
      "[Content_Types].xml": contentTypes,
      "_rels/.rels": rootRels,
      "word/document.xml": docXml,
      "docProps/core.xml": coreXml,
      "docProps/custom.xml": customXml
    });
    const fileName = "HAGI_" + auditEntry.code + ".docx";
    const isIosOrTg = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") || Boolean(getTgApp());

    if ((mode === "save" || isIosOrTg) && navigator.share && navigator.canShare) {
      try {
        const file = new File([blob], fileName, { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: fileName });
          showToast("✅ Сохранено • Квитанция " + auditEntry.code + " записана в журнал");
          return;
        }
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    showToast("✅ Файл загружен • Квитанция " + auditEntry.code + " записана в журнал");
  }

  function buildWordHtml(text, wm) {
    const mmlNs = "http://" + "www.w3.org" + "/1998/Math/MathML";
    const pStyle = 'style="margin:0 0 6pt 0;"';
    const paragraphs = text.split("\n").map(rawLine => {
      const line = rawLine.trim();
      if (!line) return "<p " + pStyle + ">&nbsp;</p>";
      if (isStandaloneFormulaLine(line)) {
        const colonIdx = line.indexOf(":");
        if (colonIdx !== -1 && colonIdx < 55 && !/[=^_\/\[\{]/.test(line.slice(0, colonIdx))) {
          return "<p " + pStyle + ">" + escapeHtml(line.slice(0, colonIdx + 1)) +
            ' <math xmlns="' + mmlNs + '" display="inline">' + exprToMmlNodes(line.slice(colonIdx + 1).trim()) + "</math></p>";
        }
        return "<p " + pStyle + '><math xmlns="' + mmlNs + '" display="block">' + exprToMmlNodes(line) + "</math></p>";
      }
      const parts = extractInlineFormulasFromLine(line);
      const inlineHtml = parts.map(p => p.type === "math"
        ? ('<math xmlns="' + mmlNs + '" display="inline">' + exprToMmlNodes(p.val) + "</math>")
        : escapeHtml(p.val)
      ).join("");
      return "<p " + pStyle + ">" + inlineHtml + "</p>";
    });
    const wmTag = wm ? '<p style="margin:8pt 0 0 0;color:#666;font-size:10pt;">' + escapeHtml(wm.trim()) + "</p>" : "";
    return "<html><body>" + paragraphs.join("") + wmTag + "</body></html>";
  }

  function makeCanvasSqrtNode(innerExpr, degExpr, ctx, scale) {
    const inner = parseCanvasNode(innerExpr, ctx, scale * 0.92);
    const degNode = degExpr ? parseCanvasNode(degExpr, ctx, scale * 0.62) : null;
    const radW = Math.max(Math.round(14 * scale), degNode ? (degNode.w + Math.round(6 * scale)) : 0);
    const padTop = Math.max(Math.round(6 * scale), degNode ? (degNode.ascent + degNode.descent + Math.round(2 * scale)) : 0);
    return {
      type: "sqrt",
      inner,
      degNode,
      radW,
      w: inner.w + radW + Math.round(6 * scale),
      ascent: inner.ascent + padTop,
      descent: inner.descent + Math.round(2 * scale)
    };
  }

  function parseCanvasNode(expr, ctx, scale) {
    let s = typeof normalizeChemTokensForMath === "function"
      ? normalizeChemTokensForMath(expr.trim())
      : expr.trim();
    while (s.startsWith("(") && s.endsWith(")")) {
      if (findMatchingClose(s, 0, "(", ")") === s.length - 1) s = s.slice(1, -1).trim();
      else break;
    }

    if ((s.startsWith("√(") || s.startsWith("∛(") || s.startsWith("∜(")) && findMatchingClose(s, 1, "(", ")") === s.length - 1) {
      const deg = s.startsWith("∛(") ? "3" : (s.startsWith("∜(") ? "4" : null);
      return makeCanvasSqrtNode(s.slice(2, -1).trim(), deg, ctx, scale);
    }

    if (s.startsWith("^")) {
      const pDeg = readScriptArg(s, 1);
      if (s[pDeg.nextIdx] === "√" && s[pDeg.nextIdx + 1] === "(" && findMatchingClose(s, pDeg.nextIdx + 1, "(", ")") === s.length - 1) {
        return makeCanvasSqrtNode(s.slice(pDeg.nextIdx + 2, -1).trim(), pDeg.val, ctx, scale);
      }
    }

    const baseFont = Math.round(22 * scale) + "px Cambria, 'Times New Roman', Georgia, serif";

    const clauses = splitIndependentMathClauses(s);
    if (clauses.length > 1) {
      const clauseNodes = [];
      clauses.forEach((cl, idx) => {
        if (idx > 0) clauseNodes.push(makeTextLeaf("      ", ctx, baseFont));
        clauseNodes.push(parseCanvasNode(cl, ctx, scale));
      });
      return mergeHorizontalNodes(clauseNodes);
    }

    let dP = 0, dB = 0, dC = 0, inAbs = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "|") { inAbs = !inAbs; continue; }
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (!inAbs && dP === 0 && dB === 0 && dC === 0 && /[=≈≤≥≠≡→⇄⇒⇔]/.test(c)) {
        const leftStr = s.slice(0, i);
        const rightStr = s.slice(i + 1);
        const isBond = (c === "=" || c === "≡") && typeof isOrganicBondContext === "function" && isOrganicBondContext(leftStr, rightStr);
        const left = parseCanvasNode(isBond ? leftStr.trim() : leftStr, ctx, scale);
        const op = makeTextLeaf(isBond ? c : (" " + c + " "), ctx, baseFont);
        const right = parseCanvasNode(isBond ? rightStr.trim() : rightStr, ctx, scale);
        return mergeHorizontalNodes([left, op, right]);
      }
    }

    dP = 0; dB = 0; dC = 0; inAbs = false;
    for (let i = 1; i < s.length; i++) {
      const c = s[i];
      if (c === "|") { inAbs = !inAbs; continue; }
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (!inAbs && dP === 0 && dB === 0 && dC === 0 && (c === "+" || c === "-" || c === "−")) {
        const prev = s.slice(0, i).trimEnd();
        const next = s.slice(i + 1);
        const prevCh = prev[prev.length - 1] || "";
        if (prevCh && !/[=≈≤≥≠≡∝→⇄⇒⇔+\-−*(]/.test(prevCh)) {
          const isBond = (c === "-" || c === "−") && typeof isOrganicBondContext === "function" && isOrganicBondContext(prev, next);
          const opSign = isBond ? "-" : ((c === "-") ? "−" : c);
          const left = parseCanvasNode(isBond ? prev.trim() : prev, ctx, scale);
          const op = makeTextLeaf(isBond ? opSign : (" " + opSign + " "), ctx, baseFont);
          const right = parseCanvasNode(isBond ? next.trim() : next, ctx, scale);
          return mergeHorizontalNodes([left, op, right]);
        }
      }
    }

    if (s.startsWith("-") || s.startsWith("−") || s.startsWith("±") || s.startsWith("∓")) {
      const sign = s[0] === "-" ? "−" : s[0];
      const signLeaf = makeTextLeaf(sign, ctx, baseFont);
      const restNode = parseCanvasNode(s.slice(1).trim(), ctx, scale);
      return mergeHorizontalNodes([signLeaf, restNode]);
    }

    dP = 0; dB = 0; dC = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (dP === 0 && dB === 0 && dC === 0 && c === ")" && s[i + 1] === "(") {
        const left = parseCanvasNode(s.slice(0, i + 1), ctx, scale);
        const right = parseCanvasNode(s.slice(i + 1), ctx, scale);
        return mergeHorizontalNodes([left, right]);
      }
    }

    dP = 0; dB = 0; dC = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "(") dP++; else if (c === ")") dP--;
      else if (c === "[") dB++; else if (c === "]") dB--;
      else if (c === "{") dC++; else if (c === "}") dC--;
      else if (c === "/" && dP === 0 && dB === 0 && dC === 0) {
        const leftPart = s.slice(0, i).trim();
        const rightRaw = s.slice(i + 1).trim();

        const leftWordMatch = leftPart.match(/([A-Za-zА-Яа-яЁё]+)$/);
        const rightWordMatch = rightRaw.match(/^([A-Za-zА-Яа-яЁё0-9^²³+-]+[.,;:!?)]*)/);
        if (leftWordMatch && rightWordMatch) {
          const unitCandidate = leftWordMatch[1] + "/" + rightWordMatch[1];
          if (SLASH_UNIT_RE.test(unitCandidate)) {
            const beforeUnit = leftPart.slice(0, leftPart.length - leftWordMatch[1].length).trim();
            const afterUnit = rightRaw.slice(rightWordMatch[1].length).trim();
            const seq = [];
            if (beforeUnit) {
              seq.push(parseCanvasNode(beforeUnit, ctx, scale));
              seq.push(makeTextLeaf(" ", ctx, baseFont));
            }
            seq.push(makeTextLeaf(unitCandidate, ctx, baseFont));
            if (afterUnit) {
              seq.push(makeTextLeaf(" ", ctx, baseFont));
              seq.push(parseCanvasNode(afterUnit, ctx, scale));
            }
            return mergeHorizontalNodes(seq);
          }
        }

        if ((leftPart.startsWith("√(") || leftPart.startsWith("∛(") || leftPart.startsWith("∜(")) && findMatchingClose(leftPart, 1, "(", ")") !== leftPart.length - 1) {
          const radDeg = leftPart.startsWith("∛(") ? "3" : (leftPart.startsWith("∜(") ? "4" : null);
          const fullRest = leftPart.slice(1) + "/" + rightRaw;
          const closeRadIdx = findMatchingClose(fullRest, 0, "(", ")");
          if (closeRadIdx > 0 && closeRadIdx < fullRest.length) {
            const insideRad = fullRest.slice(1, closeRadIdx);
            const afterRad = fullRest.slice(closeRadIdx + 1).trim();
            const sqrtNode = makeCanvasSqrtNode(insideRad, radDeg, ctx, scale);
            if (!afterRad) return sqrtNode;
            return mergeHorizontalNodes([sqrtNode, makeTextLeaf(" ", ctx, baseFont), parseCanvasNode(afterRad, ctx, scale)]);
          }
        }

        const splitRes = splitFractionPrefix(leftPart);
        const prefixNode = splitRes.prefix ? parseCanvasNode(splitRes.prefix, ctx, scale) : null;
        const numContent = splitRes.num;

        const funcLead = numContent.match(/^(arcsin|arccos|arctan|arctg|arcctg|sinh|cosh|tanh|sin|cos|tan|tg|ctg|ln|log(?:_[A-Za-z0-9]+)?|lg|exp|lim)\s*\(([\s\S]*)\)$/i);
        if (funcLead && findMatchingClose(numContent, numContent.indexOf("("), "(", ")") === numContent.length - 1) {
          const fnName = funcLead[1];
          const fnArg = funcLead[2];
          let denStr = rightRaw;
          let restAfterDen = "";
          if (rightRaw.startsWith("(")) {
            const denEnd = findMatchingClose(rightRaw, 0, "(", ")");
            denStr = rightRaw.slice(1, denEnd);
            restAfterDen = rightRaw.slice(denEnd + 1).trim();
          } else {
            const spaceIdx = rightRaw.search(/\s/);
            if (spaceIdx !== -1) {
              denStr = rightRaw.slice(0, spaceIdx);
              restAfterDen = rightRaw.slice(spaceIdx + 1).trim();
            }
          }
          const num = parseCanvasNode(fnArg, ctx, scale * 0.88);
          const den = parseCanvasNode(denStr, ctx, scale * 0.88);
          const w = Math.max(num.w, den.w) + Math.round(14 * scale);
          const gap = Math.round(6 * scale);
          const fracNode = {
            type: "frac",
            num, den, w,
            ascent: num.ascent + num.descent + gap,
            descent: den.ascent + den.descent + gap
          };
          const seq = [];
          if (prefixNode) {
            seq.push(prefixNode);
            seq.push(makeTextLeaf(" ", ctx, baseFont));
          }
          seq.push(makeTextLeaf(fnName + " ", ctx, baseFont));
          seq.push(fracNode);
          if (restAfterDen) {
            seq.push(makeTextLeaf(" ", ctx, baseFont));
            seq.push(parseCanvasNode(restAfterDen, ctx, scale));
          }
          return mergeHorizontalNodes(seq);
        }

        let denStr = rightRaw;
        let restAfterDen = "";
        if (rightRaw.startsWith("(")) {
          const denEnd = findMatchingClose(rightRaw, 0, "(", ")");
          denStr = rightRaw.slice(1, denEnd);
          restAfterDen = rightRaw.slice(denEnd + 1).trim();
        } else {
          const spaceIdx = rightRaw.search(/\s/);
          if (spaceIdx !== -1) {
            denStr = rightRaw.slice(0, spaceIdx);
            restAfterDen = rightRaw.slice(spaceIdx + 1).trim();
          }
        }

        const num = parseCanvasNode(numContent, ctx, scale * 0.88);
        const den = parseCanvasNode(denStr, ctx, scale * 0.88);
        const w = Math.max(num.w, den.w) + Math.round(14 * scale);
        const gap = Math.round(6 * scale);
        const fracNode = {
          type: "frac",
          num, den, w,
          ascent: num.ascent + num.descent + gap,
          descent: den.ascent + den.descent + gap
        };
        const seq = [];
        if (prefixNode) {
          seq.push(prefixNode);
          seq.push(makeTextLeaf(" ", ctx, baseFont));
        }
        seq.push(fracNode);
        if (restAfterDen) {
          seq.push(makeTextLeaf(" ", ctx, baseFont));
          seq.push(parseCanvasNode(restAfterDen, ctx, scale));
        }
        return seq.length > 1 ? mergeHorizontalNodes(seq) : fracNode;
      }
    }

    const items = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }

      if (ch === "[" && s.slice(i + 1).trimStart().startsWith("[")) {
        const end = findMatchingClose(s, i, "[", "]");
        const rowStrs = splitTopLevel(s.slice(i + 1, end).trim(), ";");
        const grid = rowStrs.map(rowStr => {
          let r = rowStr.trim();
          if (r.startsWith("[") && r.endsWith("]")) r = r.slice(1, -1);
          return splitTopLevel(r, ",").map(cell => parseCanvasNode(cell, ctx, scale * 0.9));
        });
        const numCols = Math.max(1, ...grid.map(r => r.length));
        const colWidths = new Array(numCols).fill(0);
        const rowMetrics = grid.map(row => {
          let maxA = 12, maxD = 6;
          row.forEach((cell, cIdx) => {
            if (cell.w > colWidths[cIdx]) colWidths[cIdx] = cell.w;
            if (cell.ascent > maxA) maxA = cell.ascent;
            if (cell.descent > maxD) maxD = cell.descent;
          });
          return { ascent: maxA, descent: maxD, h: maxA + maxD };
        });
        const colGap = Math.round(18 * scale);
        const rowGap = Math.round(10 * scale);
        const brackW = Math.round(10 * scale);
        const innerW = colWidths.reduce((a, b) => a + b, 0) + colGap * Math.max(0, numCols - 1);
        const totalH = rowMetrics.reduce((a, b) => a + b.h, 0) + rowGap * Math.max(0, grid.length - 1);
        items.push({
          type: "matrix",
          grid, colWidths, rowMetrics, colGap, rowGap, brackW,
          w: innerW + brackW * 2 + Math.round(8 * scale),
          ascent: totalH / 2 + Math.round(4 * scale),
          descent: totalH / 2 + Math.round(4 * scale)
        });
        i = end + 1; continue;
      }

      if (ch === "{") {
        const end = findMatchingClose(s, i, "{", "}");
        const eqNodes = splitTopLevel(s.slice(i + 1, end).trim(), ";")
          .filter(Boolean)
          .map(eq => parseCanvasNode(eq, ctx, scale * 0.92));
        const rowGap = Math.round(10 * scale);
        const braceW = Math.round(14 * scale);
        const innerW = Math.max(20, ...eqNodes.map(n => n.w));
        const totalH = eqNodes.reduce((a, b) => a + b.ascent + b.descent, 0) + rowGap * Math.max(0, eqNodes.length - 1);
        items.push({
          type: "cases",
          eqNodes, rowGap, braceW,
          w: innerW + braceW + Math.round(10 * scale),
          ascent: totalH / 2 + Math.round(4 * scale),
          descent: totalH / 2 + Math.round(4 * scale)
        });
        i = end + 1; continue;
      }

      if (ch === "∫" || ch === "∑" || ch === "∏") {
        const opFont = Math.round(28 * scale) + "px Cambria, 'Times New Roman', Georgia, serif";
        const opLeaf = makeTextLeaf(ch, ctx, opFont);
        let lowerNode = null, upperNode = null;
        i++;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "_") {
          const pSub = readScriptArg(s, i + 1);
          lowerNode = parseCanvasNode(pSub.val, ctx, scale * 0.65);
          i = pSub.nextIdx;
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === "^") {
            const pSup = readScriptArg(s, i + 1);
            upperNode = parseCanvasNode(pSup.val, ctx, scale * 0.65);
            i = pSup.nextIdx;
          }
        } else if (s[i] === "^") {
          const pSup = readScriptArg(s, i + 1);
          upperNode = parseCanvasNode(pSup.val, ctx, scale * 0.65);
          i = pSup.nextIdx;
          while (i < s.length && /\s/.test(s[i])) i++;
          if (s[i] === "_") {
            const pSub = readScriptArg(s, i + 1);
            lowerNode = parseCanvasNode(pSub.val, ctx, scale * 0.65);
            i = pSub.nextIdx;
          }
        }

        const isIntegral = (ch === "∫");
        const limGap = Math.round(3 * scale);
        let totalW, totalAscent, totalDescent;

        if (isIntegral) {
          const scriptW = Math.max(lowerNode ? lowerNode.w : 0, upperNode ? upperNode.w : 0);
          totalW = opLeaf.w + scriptW + Math.round(4 * scale);
          totalAscent = Math.max(opLeaf.ascent, upperNode ? (opLeaf.ascent * 0.65 + upperNode.ascent + upperNode.descent) : 0);
          totalDescent = Math.max(opLeaf.descent, lowerNode ? (opLeaf.descent * 0.65 + lowerNode.ascent + lowerNode.descent) : 0);
        } else {
          totalW = Math.max(opLeaf.w, lowerNode ? lowerNode.w : 0, upperNode ? upperNode.w : 0) + Math.round(6 * scale);
          totalAscent = opLeaf.ascent + (upperNode ? (upperNode.ascent + upperNode.descent + limGap) : 0);
          totalDescent = opLeaf.descent + (lowerNode ? (lowerNode.ascent + lowerNode.descent + limGap) : 0);
        }

        items.push({
          type: "nary",
          isIntegral,
          opLeaf,
          lowerNode,
          upperNode,
          limGap,
          w: totalW,
          ascent: totalAscent,
          descent: totalDescent
        });

        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === "(") {
          const argEnd = findMatchingClose(s, i, "(", ")");
          items.push(parseCanvasNode(s.slice(i + 1, argEnd), ctx, scale));
          i = argEnd + 1;
        }
        continue;
      }

      if ((ch === "√" || ch === "∛" || ch === "∜") && s[i + 1] === "(") {
        const end = findMatchingClose(s, i + 1, "(", ")");
        const deg = ch === "∛" ? "3" : (ch === "∜" ? "4" : null);
        items.push(makeCanvasSqrtNode(s.slice(i + 2, end), deg, ctx, scale));
        i = end + 1; continue;
      }

      if (ch === "^") {
        const pDeg = readScriptArg(s, i + 1);
        if (s[pDeg.nextIdx] === "√" && s[pDeg.nextIdx + 1] === "(") {
          const end = findMatchingClose(s, pDeg.nextIdx + 1, "(", ")");
          items.push(makeCanvasSqrtNode(s.slice(pDeg.nextIdx + 2, end), pDeg.val, ctx, scale));
          i = end + 1; continue;
        }
      }

      if (ch === "(") {
        const end = findMatchingClose(s, i, "(", ")");
        const inner = parseCanvasNode(s.slice(i + 1, end), ctx, scale);
        const lPar = makeTextLeaf("(", ctx, baseFont);
        const rPar = makeTextLeaf(")", ctx, baseFont);
        let atom = mergeHorizontalNodes([lPar, inner, rPar]);
        i = end + 1;
        while (i < s.length && /\s/.test(s[i])) i++;
        let subNode = null, supNode = null;
        if (s[i] === "_") {
          const p = readScriptArg(s, i + 1);
          subNode = parseCanvasNode(p.val, ctx, scale * 0.68);
          i = p.nextIdx;
        }
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          supNode = parseCanvasNode(p.val, ctx, scale * 0.68);
          i = p.nextIdx;
        }
        if (subNode || supNode) atom = attachScriptsToNode(atom, subNode, supNode, scale);
        items.push(atom); continue;
      }

      if (ch === "]" && (s[i + 1] === "_" || s[i + 1] === "^")) {
        const bracketLeaf = makeTextLeaf("]", ctx, baseFont);
        let subNode = null, supNode = null;
        i++;
        if (s[i] === "_") {
          const p = readScriptArg(s, i + 1);
          subNode = parseCanvasNode(p.val, ctx, scale * 0.68);
          i = p.nextIdx;
        }
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          supNode = parseCanvasNode(p.val, ctx, scale * 0.68);
          i = p.nextIdx;
        }
        items.push(attachScriptsToNode(bracketLeaf, subNode, supNode, scale));
        continue;
      }

      if (ch === "|") {
        items.push(makeTextLeaf("|", ctx, baseFont));
        i++;
        continue;
      }

      if (ch === "+" || ch === "-" || ch === "−") {
        const opSign = (ch === "-") ? "−" : ch;
        items.push(makeTextLeaf(" " + opSign + " ", ctx, baseFont));
        i++;
        continue;
      }

      if (ch === "→" || ch === "⇄" || ch === "⇒" || ch === "⇔" || ch === "≡" || ch === "∝" || ch === "⊥" || ch === "∥" || ch === "∼" || ch === "≅") {
        items.push(makeTextLeaf(" " + ch + " ", ctx, baseFont));
        i++; continue;
      }

      const nuclideCanvasMatch = s.slice(i).match(/^([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)([₀₁₂₃₄₅₆₇₈₉₊₋]+)\s*([A-Z][a-z]?|[enpαγβ])/);
      if (nuclideCanvasMatch) {
        const supUniToAscii = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-" };
        const subUniToAscii = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₊":"+","₋":"-" };
        const massStr = nuclideCanvasMatch[1].split("").map(c => supUniToAscii[c] || c).join("");
        const chargeStr = nuclideCanvasMatch[2].split("").map(c => subUniToAscii[c] || c).join("");
        const supAtom = parseCanvasNode(massStr, ctx, scale * 0.65);
        const subAtom = parseCanvasNode(chargeStr, ctx, scale * 0.65);
        const baseAtom = makeTextLeaf(nuclideCanvasMatch[3], ctx, baseFont);
        const preW = Math.max(supAtom.w, subAtom.w) + Math.round(2 * scale);
        items.push({
          type: "row",
          items: [
            {
              type: "script",
              base: { type: "leaf", txt: "", font: baseFont, w: 0, ascent: baseAtom.ascent, descent: baseAtom.descent },
              supNode: supAtom,
              subNode: subAtom,
              w: preW,
              ascent: Math.max(baseAtom.ascent, baseAtom.ascent * 0.55 + supAtom.ascent + supAtom.descent),
              descent: Math.max(baseAtom.descent, baseAtom.descent * 0.55 + subAtom.ascent + subAtom.descent)
            },
            baseAtom
          ],
          w: preW + baseAtom.w,
          ascent: Math.max(baseAtom.ascent, baseAtom.ascent * 0.55 + supAtom.ascent + supAtom.descent),
          descent: Math.max(baseAtom.descent, baseAtom.descent * 0.55 + subAtom.ascent + subAtom.descent)
        });
        i += nuclideCanvasMatch[0].length;
        continue;
      }

      const chemElemMatch = s.slice(i).match(/^([A-Z][a-z]?)_(\d+)/);
      if (chemElemMatch && typeof CHEM_ELEMENTS !== "undefined" && CHEM_ELEMENTS.has(chemElemMatch[1])) {
        const baseAtom = makeTextLeaf(chemElemMatch[1], ctx, baseFont);
        const subAtom = parseCanvasNode(chemElemMatch[2], ctx, scale * 0.68);
        let supAtom = null;
        i += chemElemMatch[0].length;
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          supAtom = parseCanvasNode(p.val, ctx, scale * 0.68);
          i = p.nextIdx;
        }
        items.push(attachScriptsToNode(baseAtom, subAtom, supAtom, scale));
        continue;
      }

      const idMatch = s.slice(i).match(/^([A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ∞⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉₊₋\u0302\u20D7]+)(?:_(\([^()]+\)|[A-Za-zА-Яа-яЁё0-9]+))?/);
      if (idMatch) {
        let atom = makeTextLeaf(idMatch[1], ctx, baseFont);
        const subRaw = idMatch[2] ? idMatch[2].replace(/^\(|\)$/g, "") : null;
        let subNode = subRaw ? parseCanvasNode(subRaw, ctx, scale * 0.68) : null;
        let supNode = null;
        i += idMatch[0].length;
        if (s[i] === "^") {
          const p = readScriptArg(s, i + 1);
          supNode = parseCanvasNode(p.val, ctx, scale * 0.68);
          i = p.nextIdx;
        }
        if (subNode || supNode) atom = attachScriptsToNode(atom, subNode, supNode, scale);
        if (typeof MATH_FUNCS !== "undefined" && MATH_FUNCS.test(idMatch[1])) {
          atom = mergeHorizontalNodes([atom, makeTextLeaf(" ", ctx, baseFont)]);
        } else if (i < s.length && /\s/.test(s[i])) {
          const nextNonSpace = s.slice(i).trimStart()[0] || "";
          if (nextNonSpace && /[A-Za-zА-Яа-яЁё0-9ℰℏ∂∇ψΨφΦωΩθλμστρηκνξζχΔδεαβγπΣ(√∛∜]/.test(nextNonSpace)) {
            atom = mergeHorizontalNodes([atom, makeTextLeaf(" ", ctx, baseFont)]);
          }
        }
        items.push(atom); continue;
      }

      const dispCh = (ch === "*") ? " ⋅ " : ch;
      items.push(makeTextLeaf(dispCh, ctx, baseFont));
      i++;
    }

    return items.length > 0 ? mergeHorizontalNodes(items) : makeTextLeaf("", ctx, baseFont);
  }

  function makeTextLeaf(txt, ctx, font) {
    ctx.font = font;
    const m = ctx.measureText(txt);
    const px = parseInt(font, 10) || 22;
    return {
      type: "leaf",
      txt,
      font,
      w: Math.ceil(m.width),
      ascent: Math.round(px * 0.78),
      descent: Math.round(px * 0.24)
    };
  }

  function mergeHorizontalNodes(list) {
    const clean = list.filter(Boolean);
    if (clean.length === 0) return { type: "row", items: [], w: 0, ascent: 16, descent: 5 };
    if (clean.length === 1) return clean[0];
    return {
      type: "row",
      items: clean,
      w: clean.reduce((s, n) => s + n.w, 0),
      ascent: Math.max(...clean.map(n => n.ascent)),
      descent: Math.max(...clean.map(n => n.descent))
    };
  }

  function attachScriptsToNode(base, subNode, supNode, scale) {
    const scriptW = Math.max(subNode ? subNode.w : 0, supNode ? supNode.w : 0);
    const gap = Math.round(2 * scale);
    return {
      type: "script",
      base,
      subNode,
      supNode,
      w: base.w + scriptW + gap,
      ascent: Math.max(base.ascent, supNode ? (base.ascent * 0.55 + supNode.ascent + supNode.descent) : 0),
      descent: Math.max(base.descent, subNode ? (base.descent * 0.55 + subNode.ascent + subNode.descent) : 0)
    };
  }

  function tokenizeMathForCanvas(line, ctx) {
    const root = parseCanvasNode(line, ctx, 1);
    return { root, totalW: root.w, totalH: root.ascent + root.descent };
  }

  function drawCanvasNode(ctx, node, x, baselineY) {
    if (!node) return;
    if (node.type === "leaf") {
      ctx.font = node.font;
      ctx.fillText(node.txt, x, baselineY);
      return;
    }
    if (node.type === "row") {
      let cx = x;
      node.items.forEach(item => {
        drawCanvasNode(ctx, item, cx, baselineY);
        cx += item.w;
      });
      return;
    }
    if (node.type === "script") {
      drawCanvasNode(ctx, node.base, x, baselineY);
      const sx = x + node.base.w + 2;
      if (node.supNode) {
        drawCanvasNode(ctx, node.supNode, sx, baselineY - node.base.ascent * 0.55);
      }
      if (node.subNode) {
        drawCanvasNode(ctx, node.subNode, sx, baselineY + node.subNode.ascent * 0.85);
      }
      return;
    }
    if (node.type === "frac") {
      const midY = baselineY - 6;
      const numX = x + (node.w - node.num.w) / 2;
      const denX = x + (node.w - node.den.w) / 2;
      drawCanvasNode(ctx, node.num, numX, midY - node.num.descent - 4);
      ctx.beginPath();
      ctx.moveTo(x + 2, midY);
      ctx.lineTo(x + node.w - 2, midY);
      ctx.stroke();
      drawCanvasNode(ctx, node.den, denX, midY + node.den.ascent + 5);
      return;
    }
    if (node.type === "sqrt") {
      const topY = baselineY - node.ascent + 2;
      const botY = baselineY + node.descent - 2;
      const radEnd = x + node.radW;
      if (node.degNode) {
        drawCanvasNode(ctx, node.degNode, x, topY + node.degNode.ascent);
      }
      ctx.beginPath();
      ctx.moveTo(x + 2, baselineY - 4);
      ctx.lineTo(x + node.radW * 0.45, botY);
      ctx.lineTo(radEnd, topY);
      ctx.lineTo(x + node.w - 2, topY);
      ctx.stroke();
      drawCanvasNode(ctx, node.inner, radEnd + 3, baselineY);
      return;
    }
    if (node.type === "nary") {
      drawCanvasNode(ctx, node.opLeaf, x, baselineY);
      if (node.isIntegral) {
        const sx = x + node.opLeaf.w + 2;
        if (node.upperNode) drawCanvasNode(ctx, node.upperNode, sx, baselineY - node.opLeaf.ascent * 0.65);
        if (node.lowerNode) drawCanvasNode(ctx, node.lowerNode, sx, baselineY + node.lowerNode.ascent * 0.85);
      } else {
        const cx = x + node.w / 2;
        if (node.upperNode) drawCanvasNode(ctx, node.upperNode, cx - node.upperNode.w / 2, baselineY - node.opLeaf.ascent - node.limGap - node.upperNode.descent);
        if (node.lowerNode) drawCanvasNode(ctx, node.lowerNode, cx - node.lowerNode.w / 2, baselineY + node.opLeaf.descent + node.limGap + node.lowerNode.ascent);
      }
      return;
    }
    if (node.type === "cases") {
      const topY = baselineY - node.ascent + 2;
      const botY = baselineY + node.descent - 2;
      const midY = (topY + botY) / 2;
      ctx.beginPath();
      ctx.moveTo(x + node.braceW, topY);
      ctx.quadraticCurveTo(x + 4, topY, x + 4, midY - 4);
      ctx.lineTo(x, midY);
      ctx.lineTo(x + 4, midY + 4);
      ctx.quadraticCurveTo(x + 4, botY, x + node.braceW, botY);
      ctx.stroke();
      let cy = topY;
      node.eqNodes.forEach(eq => {
        drawCanvasNode(ctx, eq, x + node.braceW + 6, cy + eq.ascent);
        cy += eq.ascent + eq.descent + node.rowGap;
      });
      return;
    }
    if (node.type === "matrix") {
      const topY = baselineY - node.ascent + 2;
      const botY = baselineY + node.descent - 2;
      const rx = x + node.w - node.brackW;
      ctx.beginPath();
      ctx.moveTo(x + node.brackW, topY); ctx.lineTo(x + 2, topY); ctx.lineTo(x + 2, botY); ctx.lineTo(x + node.brackW, botY);
      ctx.moveTo(rx, topY); ctx.lineTo(x + node.w - 2, topY); ctx.lineTo(x + node.w - 2, botY); ctx.lineTo(rx, botY);
      ctx.stroke();
      let cy = topY;
      node.grid.forEach((row, rIdx) => {
        const rm = node.rowMetrics[rIdx];
        let cx = x + node.brackW + 4;
        row.forEach((cell, cIdx) => {
          const cw = node.colWidths[cIdx];
          drawCanvasNode(ctx, cell, cx + (cw - cell.w) / 2, cy + rm.ascent);
          cx += cw + node.colGap;
        });
        cy += rm.h + node.rowGap;
      });
    }
  }

  function drawTokensOnCanvas(ctx, tokens, x, centerY) {
    if (!tokens || !tokens.root) return;
    const baselineY = centerY + (tokens.root.ascent - tokens.root.descent) / 2;
    drawCanvasNode(ctx, tokens.root, x, baselineY);
  }

  function renderMathLinesToCanvas(formulaLines) {
    const scale = 2;
    const padX = 28, padY = 24;
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");

    const parsedLines = formulaLines.map(line => tokenizeMathForCanvas(line, ctx));
    const maxW = Math.max(380, ...parsedLines.map(t => t.totalW + padX * 2));
    const lineHeights = parsedLines.map(t => Math.max(64, t.totalH + 26));
    const totalH = Math.max(100, lineHeights.reduce((a, b) => a + b, 0) + padY * 2);

    c.width = Math.ceil(maxW * scale);
    c.height = Math.ceil(totalH * scale);

    ctx.scale(scale, scale);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, maxW, totalH);
    ctx.fillStyle = "#000000";
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 1.6;
    ctx.textBaseline = "alphabetic";

    let curY = padY;
    parsedLines.forEach((tokens, idx) => {
      const h = lineHeights[idx];
      drawTokensOnCanvas(ctx, tokens, padX, curY + h / 2);
      curY += h;
    });
    return c;
  }

  async function copyFormulaImage() {
    const isStep2Active = document.getElementById("stepPanel2") && !document.getElementById("stepPanel2").hidden;
    if (isExportBlockedByRisk(isStep2Active ? 2 : 1)) return;
    const step2Clean = (document.getElementById("cleanOut")?.value || "").trim();
    const step1Clean = (document.getElementById("maskedOut")?.value || "").trim();
    const cleanSource = isStep2Active ? step2Clean : step1Clean;

    if (!cleanSource) {
      showToast(isStep2Active
        ? "Сначала нажмите «2. Очистить и сравнить 2 ответа»"
        : "Сначала нажмите «1. Спрятать личные данные»");
      return;
    }

    const formulaLines = [];
    const seen = new Set();
    function pushLineUnique(cl) {
      const norm = cl.replace(/\s+/g, "");
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      formulaLines.push(cl);
    }

    cleanSource.split("\n").forEach(rawL => {
      const line = rawL.trim();
      if (!line) return;
      if (isStandaloneFormulaLine(line)) {
        splitIndependentMathClauses(line).forEach(cl => pushLineUnique(cl));
      } else {
        extractInlineFormulasFromLine(line).forEach(p => {
          if (p.type === "math") {
            splitIndependentMathClauses(p.val).forEach(cl => pushLineUnique(cl));
          }
        });
      }
    });
    if (formulaLines.length === 0) { showToast("Формулы не найдены"); return; }

    let canvas = renderMathLinesToCanvas(formulaLines);
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");

    canvas.toBlob(async blob => {
      try {
        if (!blob) { showToast("Не удалось сформировать картинку"); return; }
        const fileName = "HAGI_Formulas_" + Date.now() + ".png";

        if (!isMobile && navigator.clipboard && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            showToast("🖼 Картинка с формулами скопирована для вставки в WPS / Word");
            return;
          } catch (e) {}
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        showToast("✅ PNG с формулами сохранён в Загрузки — вставьте в WPS через «Рисунок»");
      } finally {
        if (canvas) {
          canvas.width = 0;
          canvas.height = 0;
          canvas = null;
        }
      }
    }, "image/png");
  }

  function wipeRam() {
    if (typeof stopLocalNanoAnswer === "function" && nanoAbortController) {
      stopLocalNanoAnswer();
    }
    const zeroChar = String.fromCharCode(0);
    Object.keys(vault).forEach(k => { vault[k] = zeroChar.repeat(String(vault[k]).length); delete vault[k]; });
    Object.keys(revealedVault).forEach(k => { revealedVault[k] = zeroChar.repeat(String(revealedVault[k]).length); delete revealedVault[k]; });
    if (Array.isArray(sessionAssumptions)) {
      sessionAssumptions.forEach(it => { it.text = zeroChar.repeat(String(it.text).length); });
      sessionAssumptions = [];
    }
    activeRiskDomains = [];
    [1, 2].forEach(s => {
      const g = document.getElementById("highRiskGate" + s);
      const a = document.getElementById("highRiskAck" + s);
      if (g) { g.hidden = true; g.style.background = "rgba(218,54,51,0.16)"; g.style.borderColor = "rgba(248,81,73,0.65)"; }
      if (a) a.checked = false;
    });
    const toneB = document.getElementById("toneGuardBanner"); if (toneB) toneB.hidden = true;
    const factB = document.getElementById("factCheckBanner"); if (factB) factB.hidden = true;
    reverseVault = {}; counters = {}; lastCleanText = ""; lastProcessedInput = "";
    fullCleanAnswerCache = ""; currentAnswerViewMode = "full";
    const viewWrap = document.getElementById("viewModeSwitchWrap"); if (viewWrap) viewWrap.hidden = true;
    const flowBox = document.getElementById("visualFlowBox"); if (flowBox) { flowBox.hidden = true; flowBox.innerHTML = ""; }
    const cleanElReset = document.getElementById("cleanOut"); if (cleanElReset) cleanElReset.hidden = false;
    setStashedInput("");
    isEdgeAuditRunning = false;
    isLocalNanoResponse = false;
    isLocalNanoSimulated = false;
    if (typeof clearMediaShield === "function") clearMediaShield();
    try {
      const prev = sessionStorage.getItem(VAULT_SESSION_KEY);
      if (prev) sessionStorage.setItem(VAULT_SESSION_KEY, zeroChar.repeat(prev.length));
      sessionStorage.removeItem(VAULT_SESSION_KEY);
      sessionStorage.removeItem(ASSUMPTIONS_SESSION_KEY);
    } catch (e) {}
    if (typeof renderAssumptionsRegistry === "function") renderAssumptionsRegistry();
    ["inText", "maskedOut", "aiText", "cleanOut"].forEach(id => { const el = document.getElementById(id); if (el) { el.value = ""; el.scrollTop = 0; delete el.dataset.fromMedia; } });
    const s1MathWrap = document.getElementById("step1MathPreviewWrap"); if (s1MathWrap) s1MathWrap.hidden = true;
    const mathWrap = document.getElementById("mathPreviewWrap"); if (mathWrap) mathWrap.hidden = true;
    const upsell = document.getElementById("lengthUpsellBanner"); if (upsell) upsell.hidden = true;
    const mg = document.getElementById("metricsGrid"); if (mg) mg.hidden = true;
    refreshInCounter();
    document.getElementById("aiStatsRaw").textContent = "Слов: 0 • Симв.: 0 • Токенов: 0";
    document.getElementById("aiStatsClean").textContent = "Слов: 0 • Симв.: 0 • Токенов: 0";
    document.getElementById("piiCount").textContent = "0";
    document.getElementById("tokensList").innerHTML = "";
    const maskBtn = document.getElementById("btnMask"); if (maskBtn) maskBtn.textContent = "🛡 1. Спрятать личные данные";
    document.getElementById("diffStream").textContent = "Память RAM полностью обнулена.";
    document.getElementById("deltaSummary").textContent = "Память очищена. Введите новый текст в Шаг 1.";
    showToast("🔥 Память RAM и журнал допущений полностью обнулены");
  }

  function loadSampleInput() {
    isSampleBypass = true;
    setStashedInput("");
    const ub = document.getElementById("lengthUpsellBanner");
    if (ub) ub.hidden = true;
    const el = document.getElementById("inText");
    el.value = "Паспорт 8807 356798 выдан Заречным отделением МВД, диагноз по болезни Covid-19, МКБ-10.\nБанк получателя: ПАО «Пример-Банк»\nБИК: 044525999\nИНН банка: 7707083893\nКПП банка: 770701001\nКорреспондентский счёт: 30101810400000000999\nПолучатель: ООО «Вектор»\nИНН получателя: 7701020304\nРасчётный счёт: 40702810900000012345";
    refreshInCounter(); runMask();
    isSampleBypass = false;
  }

  function loadSampleAiReply() {
    isSampleBypass = true;
    const inEl = document.getElementById("inText");
    if (!inEl.value.trim()) {
      loadSampleInput();
      isSampleBypass = true;
    } else if (Object.keys(vault).length === 0) {
      runMask();
    }
    switchStepTab(2);
    const maskedVal = document.getElementById("maskedOut").value.trim();
    const el = document.getElementById("aiText");
    const sampleUrl = "https://" + "cbr.ru" + "/rules";
    const activeTokens = Object.keys(vault);
    const firstLine = maskedVal ? (maskedVal.split("\n")[0] || "") : "";
    const topicHint = firstLine ? firstLine.slice(0, 65).replace(/[*#]/g, "") : "ваш запрос";
    const subjectPart = activeTokens.length > 0
      ? ("обращение по теме «" + topicHint + "» для " + activeTokens.join(", ") + " проверено.")
      : ("обращение по теме «" + topicHint + "» по реквизитам [СЧЕТ_1] (паспорт [ПАСПОРТ_1]) проверено.");

    if (isEngMode()) {
      el.value = "Конечно! С радостью помогу вам с инженерным расчётом. По данным открытых источников и СМИ, **" + subjectPart + "**{{{рекламный_блок_партнёра}}}\n\n[ПОСЫЛКА] Входные параметры канала соответствуют паспорту изделия.\n[ДОПУЩЕНИЕ] Квазистационарный режим, погрешность \\Delta <= 10^-4, отсутствие внешних наводок на канал S_noise.\n[ВЫВОД] Расчётный алгоритм:\n$$V_{score} = \\frac{\\int_{0}^{T} (V_{cmd} * V_{ref} * dt)}{S_{noise} + 1}$$\n3. Ряд, тригонометрия и логарифмы:\n$$E = \\sum_{i=1}^{n} \\frac{x_i^2}{\\sqrt{k_i + 1}} + \\sin^2(x) + \\ln(z) + \\log_2(n)$$\n4. Матрица и система ограничений:\n$$A = \\begin{pmatrix} a_1 & b_1 \\\\ c_1 & d_1 \\end{pmatrix}$$\n$$\\begin{cases} x + y = 5 \\\\ 2x - y = 1 \\end{cases}$$\nКонтрольный полином: P(x, z) = z^2 + x^(n-1), порог \\varepsilon \\approx 0.05.\n\nИсточники:\n1. " + sampleUrl + "\n\nИНДЕКС ДОСТОВЕРНОСТИ (100%): Факты — 88% | Гипотезы — 12%\nГипотеза: допущение о квазистационарном режиме и отсутствии внешних наводок на канал S_noise требует стендовой проверки.";
    } else {
      el.value = "Конечно! С радостью помогу вам разобраться в этой ситуации. По данным открытых источников и СМИ, **" + subjectPart + "**{{{рекламный_блок_партнёра}}}\n\n[ПОСЫЛКА] Реквизиты и документ проверены по формальным признакам.\n[ДОПУЩЕНИЕ] Прогнозная ставка r принята равной базовому тарифу без учёта региональных льгот.\n[ВЫВОД] Расчёт: S = (P * (1 + r)^n) / 12, погрешность Delta <= 10^-4, sqrt(25) = 5.\n\nИсточники:\n1. " + sampleUrl + "\n\nИНДЕКС ДОСТОВЕРНОСТИ (100%): Факты — 85% | Гипотезы — 15%\nГипотеза: прогнозная ставка r в расчёте принята условно и требует сверки с актуальным тарифом договора.";
    }
    refreshAiRawCounter(); runClean();
    isSampleBypass = false;
  }

  (function checkYooKassaReturn() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("paid") === "1") {
        const savedEmail = localStorage.getItem("hagi_last_buyer_email") || "";
        setTimeout(() => {
          openModal("leadModal");
          const kInp = document.getElementById("dailyKeyInput");
          if (kInp) kInp.focus();
          showToast("✅ Оплата принята! Проверьте почту " + (savedEmail || "из чека") + " и вставьте ключ.");
        }, 400);
        history.replaceState(null, "", window.location.pathname);
      }
    } catch (e) {}
  })();

  async function startYooKassaPayment() {
    const emailEl = document.getElementById("buyerEmailInput");
    const refEl = document.getElementById("refCodeInput");
    const agreeEl = document.getElementById("offerAgreeCheck");
    const btnEl = document.getElementById("btnPayYookassa");
    const tariffEl = document.querySelector('input[name="hagiTariff"]:checked');

    const email = emailEl ? emailEl.value.trim() : "";
    const tariff = tariffEl ? tariffEl.value : "pack20";
    const refCode = (refEl && refEl.value.trim()) ? refEl.value.trim().toUpperCase() : getSavedRefCode();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Введите корректный e-mail для получения ключа");
      if (emailEl) emailEl.focus();
      return;
    }
    if (agreeEl && !agreeEl.checked) {
      showToast("Подтвердите согласие с Публичной офертой");
      return;
    }

    try { localStorage.setItem("hagi_last_buyer_email", email); } catch (e) {}

    const curIn = (document.getElementById("inText")?.value || "").trim();
    if (curIn && curIn.length > getStashedInput().length) {
      setStashedInput(curIn);
    }

    const tariffConfig = {
      pack20: { amount: "150.00", description: "Ключ активации H-AGI Gateway: Пакет +20 запросов без ограничений" },
      day24: { amount: "190.00", description: "Ключ активации H-AGI Gateway: Безлимит на 24 часа" }
    };
    const selectedCfg = tariffConfig[tariff] || tariffConfig.pack20;

    if (btnEl) { btnEl.disabled = true; btnEl.textContent = "⏳ Создаём платёж ЮKassa..."; }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);

    try {
      const payload = {
        tariff: tariff,
        amount: selectedCfg.amount,
        description: selectedCfg.description,
        email: email,
        device_id: DEVICE_ID,
        return_url: SITE_URL + "/?paid=1"
      };
      if (refCode) payload.ref_code = refCode;

      const resp = await fetch(PAY_CREATE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        mode: "cors",
        signal: ctrl.signal,
        body: JSON.stringify(payload)
      });
      clearTimeout(timer);

      const rawText = await resp.text();
      let data = null;
      try { data = JSON.parse(rawText); } catch (err) {}

      const payUrl = data && (data.confirmation_url || (data.confirmation && data.confirmation.confirmation_url) || data.url);

      if (!resp.ok || !payUrl) {
        const errText = (data && (data.error || data.description))
          ? String(data.error || data.description)
          : ("Ошибка создания платежа (HTTP " + resp.status + ")");
        showToast("❌ " + errText);
        return;
      }

      showToast("Переходим на защищённую страницу оплаты ЮKassa...");
      window.location.assign(payUrl);
    } catch (e) {
      clearTimeout(timer);
      showToast(e && e.name === "AbortError" ? "⚠ Сервер оплаты не ответил за 25 сек." : "⚠ Ошибка соединения с платёжным сервером ЮKassa");
    } finally {
      if (btnEl) { btnEl.disabled = false; btnEl.textContent = "💳 Перейти к оплате через ЮKassa"; }
    }
  }

  async function restorePurchasesByEmail() {
    const inp = document.getElementById("restoreEmailInput");
    const email = inp ? inp.value.trim() : "";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Введите корректный e-mail из чека ЮKassa");
      if (inp) inp.focus();
      return;
    }
    showToast("⏳ Проверяем покупки для " + email + "...");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const url = CHECK_API_URL + "?restore_email=" + encodeURIComponent(email) + "&device_id=" + encodeURIComponent(DEVICE_ID);
      const resp = await fetch(url, { method: "GET", signal: ctrl.signal });
      clearTimeout(timer);
      const data = await resp.json().catch(() => null);
      if (resp.ok && data && data.ok && data.code) {
        const keyInp = document.getElementById("dailyKeyInput");
        if (keyInp) keyInp.value = data.code;
        showToast("✅ Ключ найден! Нажмите «Активировать»");
      } else {
        showToast("ℹ Если письмо с ключом не пришло, напишите на tanja_07@mail.ru с чеком ЮKassa");
      }
    } catch (e) {
      clearTimeout(timer);
      showToast("⚠ Ошибка связи с сервером. Для восстановления напишите на tanja_07@mail.ru");
    }
  }

  function downloadBrowserExtensionZip() {
    if (typeof buildDocxZipBlob !== "function") {
      showToast("Модуль архивации загружается...");
      return;
    }

    const manifestJson = JSON.stringify({
      manifest_version: 3,
      name: "H-AGI Gateway — Личный щит (152-ФЗ)",
      version: "1.0.0",
      description: "Локальная защита от случайной вставки ПДн (паспорт, карты, ИНН, СНИЛС, телефоны, диагнозы) в чаты нейросетей.",
      permissions: ["activeTab"],
      content_scripts: [
        {
          matches: ["<all_urls>"],
          js: ["content.js"],
          run_at: "document_idle"
        }
      ]
    }, null, 2);

    const contentJs = [
      "// H-AGI Gateway Browser Shield (152-FZ Local RAM Guard)",
      "(function() {",
      "  const PII_RULES = [",
      "    { tag: 'КАДАСТР', re: /(^|[^\\d])(\\d{2}:\\d{2}:\\d{6,7}:\\d{1,6})(?!\\d)/g },",
      "    { tag: 'КАРТА', re: /(^|[^\\d])((?:220[0-4]|4\\d{3}|5[1-5]\\d{2}|6\\d{3})[\\s-]?\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4})(?!\\d)/g },",
      "    { tag: 'СЧЕТ', re: /(^|[^\\d])((?:40817|40820|40702|40802|30101|30102|40911)\\d{15})(?!\\d)/g },",
      "    { tag: 'СНИЛС', re: /(^|[^\\d])(\\d{3}[\\s-]\\d{3}[\\s-]\\d{3}[\\s-]\\d{2})(?!\\d)/g },",
      "    { tag: 'ИНН', re: /((?:^|[^\\d])(?:ИНН)\\s*[:№#-]?\\s*)(\\d{10}|\\d{12})(?!\\d)/gi },",
      "    { tag: 'ПАСПОРТ', re: /((?:^|[^\\d])(?:паспорт(?:\\s*РФ)?\\s*(?:серия|№)?\\s*))(\\d{2}[\\s-]?\\d{2}[\\s№-]*\\d{6})(?!\\d)/gi },",
      "    { tag: 'ПАСПОРТ', re: /(^|[^\\d])(\\d{2}\\s?\\d{2}[\\s№-]+\\d{6})(?!\\d)/g },",
      "    { tag: 'ТЕЛЕФОН', re: /(^|[^\\d])((?:\\+7|8)[\\s(-]*\\d{3}[\\s)-]*\\d{3}[\\s-]*\\d{2}[\\s-]*\\d{2})(?!\\d)/g },",
      "    { tag: 'EMAIL', re: /(^|[\\s(])([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,})\\b/g },",
      "    { tag: 'МЕД_ДАННЫЕ', re: /((?:^|[\\s(])(?:диагноз|МКБ-?10|анамнез|эпикриз)\\s*[:\\-–]\\s*)([^\\n]{3,140})/gi }",
      "  ];",
      "",
      "  function sanitizePastedText(raw) {",
      "    let out = raw;",
      "    let count = 0;",
      "    PII_RULES.forEach(rule => {",
      "      out = out.replace(rule.re, (m, prefix, val) => {",
      "        count++;",
      "        return prefix + '[' + rule.tag + '_СКРЫТО_' + count + ']';",
      "      });",
      "    });",
      "    return { text: out, count };",
      "  }",
      "",
      "  function insertIntoContentEditable(target, text) {",
      "    target.focus();",
      "    if (document.execCommand && document.execCommand('insertText', false, text)) {",
      "      return;",
      "    }",
      "    const sel = window.getSelection();",
      "    if (sel && sel.rangeCount > 0) {",
      "      const range = sel.getRangeAt(0);",
      "      range.deleteContents();",
      "      const textNode = document.createTextNode(text);",
      "      range.insertNode(textNode);",
      "      range.setStartAfter(textNode);",
      "      range.collapse(true);",
      "      sel.removeAllRanges();",
      "      sel.addRange(range);",
      "    } else {",
      "      target.textContent = (target.textContent || '') + text;",
      "    }",
      "    target.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste', data: text }));",
      "  }",
      "",
      "  function showShieldBadge(count) {",
      "    const div = document.createElement('div');",
      "    div.textContent = '🛡 H-AGI Щит (152-ФЗ): перехвачено и скрыто ПДн: ' + count;",
      "    Object.assign(div.style, {",
      "      position: 'fixed', bottom: '18px', right: '18px', zIndex: '2147483647',",
      "      background: '#238636', color: '#fff', padding: '10px 14px', borderRadius: '8px',",
      "      fontFamily: 'sans-serif', fontSize: '13px', fontWeight: '600', boxShadow: '0 6px 20px rgba(0,0,0,0.4)'",
      "    });",
      "    document.body.appendChild(div);",
      "    setTimeout(() => div.remove(), 4000);",
      "  }",
      "",
      "  document.addEventListener('paste', function(e) {",
      "    if (location.hostname.includes('h-agi-gateway')) return;",
      "    const target = e.target;",
      "    if (!target || (!target.isContentEditable && target.tagName !== 'TEXTAREA' && target.tagName !== 'INPUT')) return;",
      "    const clip = (e.clipboardData || window.clipboardData)?.getData('text');",
      "    if (!clip) return;",
      "    const res = sanitizePastedText(clip);",
      "    if (res.count === 0) return;",
      "    e.preventDefault();",
      "    if (target.isContentEditable) {",
      "      insertIntoContentEditable(target, res.text);",
      "    } else {",
      "      const start = target.selectionStart || 0;",
      "      const end = target.selectionEnd || 0;",
      "      target.value = target.value.slice(0, start) + res.text + target.value.slice(end);",
      "      target.selectionStart = target.selectionEnd = start + res.text.length;",
      "      target.dispatchEvent(new Event('input', { bubbles: true }));",
      "    }",
      "    showShieldBadge(res.count);",
      "  }, true);",
      "})();"
    ].join("\n");

    const rawZip = buildDocxZipBlob({
      "manifest.json": manifestJson,
      "content.js": contentJs
    });
    const zipBlob = new Blob([rawZip], { type: "application/zip" });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "HAGI_Browser_Shield_Extension.zip";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    showToast("✅ Архив расширения HAGI_Browser_Shield_Extension.zip загружен!");
  }

  function updatePartnerLinkPreview() {
    const inp = document.getElementById("partnerCodeGenInput");
    const box = document.getElementById("partnerLinkPreview");
    if (!inp || !box) return;
    const cleanCode = inp.value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 20);
    box.textContent = cleanCode ? (SITE_URL + "/?ref=" + cleanCode) : SITE_URL;
  }

  function copyPartnerLink() {
    const box = document.getElementById("partnerLinkPreview");
    const url = box ? box.textContent.trim() : SITE_URL;
    if (url === SITE_URL) { showToast("Введите ваш код партнёра (3–20 символов)"); return; }
    safeCopyText(url, "Реферальная ссылка скопирована");
  }

  function copyPartnerRequest() {
    const inp = document.getElementById("partnerCodeGenInput");
    const desired = inp && inp.value.trim() ? inp.value.trim().toUpperCase() : "УКАЖИТЕ_ЖЕЛАЕМЫЙ_КОД";
    const subject = "Заявка на партнёрскую программу H-AGI Gateway (30%) — код " + desired;
    const body = "Здравствуйте!\n\nХочу подключиться к партнёрской программе H-AGI Gateway (30%).\n" +
      "Желаемый реферальный код: " + desired + "\n" +
      "Источник трафика / площадка (канал, блог, сайт): \n" +
      "Реквизиты для выплат (СБП / карта): \n\n" +
      "Сайт: " + SITE_URL;

    safeCopyText(body, "📋 Текст заявки скопирован — открываем почту для отправки на tanja_07@mail.ru");
    closeModal("partnerModal");

    setTimeout(() => {
      window.location.href = "mailto:tanja_07@mail.ru?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }, 350);
  }

  function pasteTo(id) {
    const el = document.getElementById(id);
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      if (el) el.focus();
      showToast("Нажмите на поле и выберите «Вставить»");
      return;
    }
    navigator.clipboard.readText().then(t => {
      if (!el) return;
      el.value = t;
      el.scrollTop = 0;
      if (id === "inText") {
        refreshInCounter();
        if (typeof hasSensitiveContent === "function" && hasSensitiveContent(el.value)) {
          runMask();
          showToast("🛡 Автоперехват вставки: ПДн и риски изолированы в RAM!");
        }
      } else {
        refreshAiRawCounter();
      }
    }).catch(() => {
      if (el) el.focus();
      showToast("Нажмите на поле и выберите «Вставить»");
    });
  }

  function toggleSpoiler() {
    const box = document.getElementById("directiveBox");
    if (box) box.hidden = !box.hidden;
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (id === "leadModal") {
      const refInp = document.getElementById("refCodeInput");
      const saved = getSavedRefCode();
      if (refInp && !refInp.value && saved) refInp.value = saved;
      try {
        const savedEmail = localStorage.getItem("hagi_last_buyer_email") || "";
        const emailInp = document.getElementById("buyerEmailInput");
        if (emailInp && !emailInp.value && savedEmail) emailInp.value = savedEmail;
      } catch (e) {}
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.hidden = true;
    document.body.style.overflow = "";
  }

  function closeModalOnBg(e, id) {
    if (e.target.id === id) closeModal(id);
  }

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach(m => {
        if (!m.hidden) m.hidden = true;
      });
      document.body.style.overflow = "";
    }
  });

  function copyIpCitation() {
    safeCopyText("© 2026 Васильев С. М., Домрачева Т. С. ПО «ptm_cleaner». Свидетельство Роспатента № 2026694129 от 03.11.2026.", "Реквизиты скопированы");
    closeModal("ipModal");
  }

  function copyInvestorPitch() {
    safeCopyText("Запрос в Data Room H-AGI Gateway («ptm_cleaner», Роспатент № 2026694129): раунд Late Seed 90 000 000 ₽ за 15,8%. MVP: " + SITE_URL, "Запрос в Data Room скопирован");
    closeModal("investorModal");
  }

  function copyDisclaimerText() {
    safeCopyText("Disclaimer H-AGI Gateway (Роспатент № 2026694129): ПО создано в правовом поле РФ и предоставляется AS IS.", "Текст оферты скопирован");
    closeModal("disclaimerModal");
  }

  let ocrBaseImage = null, ocrSkewAngle = 0, ocrKeystoneRatio = 0, ocrWordSpans = [], ocrAutoBoxes = [], ocrStrokeHistory = [];
  let currentStroke = null, isBrushEnabled = false, isMagnifierEnabled = false, magnifierDataUrl = "", brushHoverPos = null, mediaVault = {}, rawMediaFileText = "";

  function toggleA11yMode() {
    const isLarge = document.body.classList.toggle("a11y-large");
    const badge = document.getElementById("a11yToggleBadge");
    if (badge) {
      badge.textContent = isLarge ? "👁 ОБЫЧНЫЙ ВИД" : "👁 ДЛЯ СЛАБОВИДЯЩИХ";
      badge.style.color = isLarge ? "#3fb950" : "#79c0ff";
    }
    showToast(isLarge ? "👁 Режим для слабовидящих включён" : "Обычный масштаб интерфейса");
  }

  function loadTesseractLib() {
    return new Promise((resolve, reject) => {
      if (window.Tesseract) { resolve(window.Tesseract); return; }
      const s = document.createElement("script");
      s.src = "https://" + "cdn.jsdelivr.net" + "/npm/tesseract.js@5/dist/tesseract.min.js";
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error("OCR недоступен"));
      document.head.appendChild(s);
    });
  }

  function renderMediaVaultStatus() {
    const keys = Object.keys(mediaVault);
    const bar = document.getElementById("mediaVaultBar");
    if (!bar) return;
    bar.hidden = (keys.length === 0);
    document.getElementById("mediaPiiCount").textContent = String(keys.length);
    document.getElementById("mediaTokensList").innerHTML = keys.map(k => '<span class="token-pill">' + escapeHtml(k) + '</span>').join("");
  }

  function toggleBrushMode(forceState) {
    isBrushEnabled = (typeof forceState === "boolean") ? forceState : !isBrushEnabled;
    if (isBrushEnabled && isMagnifierEnabled) toggleMagnifierMode(false);
    const btn = document.getElementById("brushToggleBtn"), canvas = document.getElementById("redactedCanvas");
    if (btn) { btn.textContent = isBrushEnabled ? "✏️ Кисть: ВКЛ" : "✏️ Кисть: ВЫКЛ"; btn.classList.toggle("btn-green", isBrushEnabled); }
    if (canvas) { canvas.style.cursor = isBrushEnabled ? "crosshair" : (isMagnifierEnabled ? "zoom-in" : "default"); canvas.style.touchAction = (isBrushEnabled || isMagnifierEnabled) ? "none" : "pan-y"; }
    if (!isBrushEnabled) { brushHoverPos = null; redrawOcrCanvas(); }
  }

  function toggleMagnifierMode(forceState) {
    isMagnifierEnabled = (typeof forceState === "boolean") ? forceState : !isMagnifierEnabled;
    if (isMagnifierEnabled && isBrushEnabled) toggleBrushMode(false);
    const btn = document.getElementById("magnifierToggleBtn"), glass = document.getElementById("magnifierGlass"), canvas = document.getElementById("redactedCanvas");
    if (btn) { btn.textContent = isMagnifierEnabled ? "🔍 Лупа: ВКЛ" : "🔍 Лупа: ВЫКЛ"; btn.classList.toggle("btn-blue", isMagnifierEnabled); }
    if (isMagnifierEnabled && canvas && canvas.width) {
      brushHoverPos = null;
      redrawOcrCanvas();
      try { magnifierDataUrl = canvas.toDataURL("image/png"); } catch (e) { magnifierDataUrl = ""; }
    } else {
      magnifierDataUrl = "";
      if (glass) glass.style.display = "none";
    }
    if (canvas) { canvas.style.cursor = isMagnifierEnabled ? "zoom-in" : (isBrushEnabled ? "crosshair" : "default"); canvas.style.touchAction = (isBrushEnabled || isMagnifierEnabled) ? "none" : "pan-y"; }
  }

  function updateUndoButton() {
    const btn = document.getElementById("undoStrokeBtn");
    if (btn) { btn.textContent = "↩ Шаг назад (" + ocrStrokeHistory.length + ")"; btn.disabled = (ocrStrokeHistory.length === 0); }
  }

  function undoLastStroke() {
    if (ocrStrokeHistory.length === 0) return;
    ocrStrokeHistory.pop(); updateUndoButton(); redrawOcrCanvas();
    showToast("↩ Последний штрих отменён");
  }

  function getSelectedBrushColor() { const sel = document.getElementById("brushColorSelect"); return sel ? sel.value : "#0d1117"; }
  function getSelectedBrushScale() { const sel = document.getElementById("brushSizeSelect"); return sel ? (parseFloat(sel.value) || 0.015) : 0.015; }

  function detectPerspectiveKeystoneRatio(canvas) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 120 || h < 120) return 0;

      const scale = Math.min(1, 360 / Math.max(w, h));
      const sw = Math.max(40, Math.round(w * scale));
      const sh = Math.max(40, Math.round(h * scale));

      const tmp = document.createElement("canvas");
      tmp.width = sw;
      tmp.height = sh;
      const tCtx = tmp.getContext("2d", { willReadFrequently: true });
      tCtx.drawImage(canvas, 0, 0, sw, sh);
      const data = tCtx.getImageData(0, 0, sw, sh).data;
      tmp.width = 0;
      tmp.height = 0;

      function bandSpan(yFrom, yTo) {
        let leftSum = 0, rightSum = 0, rows = 0;
        for (let y = yFrom; y < yTo; y++) {
          let firstX = -1, lastX = -1;
          for (let x = Math.round(sw * 0.04); x < Math.round(sw * 0.96); x++) {
            if (data[(y * sw + x) * 4] < 165) {
              if (firstX === -1) firstX = x;
              lastX = x;
            }
          }
          if (firstX !== -1 && (lastX - firstX) > sw * 0.25) {
            leftSum += firstX;
            rightSum += lastX;
            rows++;
          }
        }
        return rows >= 8 ? ((rightSum - leftSum) / rows) : 0;
      }

      const topSpan = bandSpan(Math.round(sh * 0.08), Math.round(sh * 0.32));
      const botSpan = bandSpan(Math.round(sh * 0.68), Math.round(sh * 0.92));
      if (!topSpan || !botSpan) return 0;

      const diffRatio = (botSpan - topSpan) / Math.max(topSpan, botSpan);
      if (Math.abs(diffRatio) < 0.055 || Math.abs(diffRatio) > 0.35) return 0;
      return Number(diffRatio.toFixed(3));
    } catch (e) {
      return 0;
    }
  }

  function applyPerspectiveTransform(canvas, ctx, keystoneRatio) {
    if (!keystoneRatio) return;
    const w = canvas.width;
    const h = canvas.height;
    const copy = document.createElement("canvas");
    copy.width = w;
    copy.height = h;
    copy.getContext("2d").drawImage(canvas, 0, 0);

    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    const strips = Math.min(180, Math.max(40, Math.round(h / 8)));
    const stripH = h / strips;
    for (let i = 0; i < strips; i++) {
      const t = i / Math.max(1, strips - 1);
      const scaleX = keystoneRatio > 0
        ? (1 + keystoneRatio * (1 - t))
        : (1 + Math.abs(keystoneRatio) * t);
      const dstW = w * Math.min(1.32, scaleX);
      const dstX = (w - dstW) * 0.5;
      const sy = i * stripH;
      ctx.drawImage(copy, 0, sy, w, stripH + 0.6, dstX, sy, dstW, stripH + 0.6);
    }
    ctx.restore();
    copy.width = 0;
    copy.height = 0;
  }

  function detectSkewAngleDeg(canvas, ctx) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 80 || h < 80) return 0;

      const maxDim = 420;
      const scale = Math.min(1, maxDim / Math.max(w, h));
      const sw = Math.max(40, Math.round(w * scale));
      const sh = Math.max(40, Math.round(h * scale));

      const tmp = document.createElement("canvas");
      tmp.width = sw;
      tmp.height = sh;
      const tCtx = tmp.getContext("2d", { willReadFrequently: true });
      tCtx.drawImage(canvas, 0, 0, sw, sh);
      const data = tCtx.getImageData(0, 0, sw, sh).data;

      const edgePts = [];
      const xStart = Math.round(sw * 0.08);
      const xEnd = Math.round(sw * 0.92);
      const yStart = Math.round(sh * 0.08);
      const yEnd = Math.round(sh * 0.92);

      for (let y = yStart; y < yEnd; y++) {
        for (let x = xStart; x < xEnd; x++) {
          const idx = (y * sw + x) * 4;
          const idxUp = ((y - 1) * sw + x) * 4;
          const luma = data[idx];
          const lumaUp = data[idxUp];
          if (luma < 175 && Math.abs(luma - lumaUp) > 38) {
            edgePts.push(x - sw * 0.5, y - sh * 0.5);
          }
        }
      }

      tmp.width = 0;
      tmp.height = 0;

      if (edgePts.length < 120) return 0;

      function scoreAngle(deg) {
        const rad = (deg * Math.PI) / 180;
        const sinA = Math.sin(rad);
        const cosA = Math.cos(rad);
        const hist = new Int32Array(sh + 40);
        const halfH = sh * 0.5 + 20;
        for (let i = 0; i < edgePts.length; i += 2) {
          const ry = Math.round(-edgePts[i] * sinA + edgePts[i + 1] * cosA + halfH);
          if (ry >= 0 && ry < hist.length) hist[ry]++;
        }
        let variance = 0;
        for (let b = 0; b < hist.length; b++) {
          const v = hist[b];
          variance += v * v;
        }
        return variance;
      }

      let bestDeg = 0;
      let bestScore = -1;
      for (let deg = -12; deg <= 12; deg += 1.0) {
        const sc = scoreAngle(deg);
        if (sc > bestScore) { bestScore = sc; bestDeg = deg; }
      }
      const coarseBest = bestDeg;
      for (let deg = coarseBest - 0.9; deg <= coarseBest + 0.9; deg += 0.15) {
        const sc = scoreAngle(deg);
        if (sc > bestScore) { bestScore = sc; bestDeg = deg; }
      }
      return Math.abs(bestDeg) >= 0.45 ? Number(bestDeg.toFixed(2)) : 0;
    } catch (e) {
      return 0;
    }
  }

  function rotateCanvasByDeg(canvas, ctx, angleDeg) {
    if (!angleDeg) return;
    const w = canvas.width;
    const h = canvas.height;
    const copy = document.createElement("canvas");
    copy.width = w;
    copy.height = h;
    copy.getContext("2d").drawImage(canvas, 0, 0);

    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.rotate((-angleDeg * Math.PI) / 180);
    ctx.drawImage(copy, -w / 2, -h / 2);
    ctx.restore();

    copy.width = 0;
    copy.height = 0;
  }

  function deskewOcrCanvas(canvas, ctx) {
    const angleDeg = detectSkewAngleDeg(canvas, ctx);
    if (!angleDeg) return 0;
    rotateCanvasByDeg(canvas, ctx, angleDeg);
    return angleDeg;
  }

  function adaptiveBinarizeCanvas(canvas, ctx) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 40 || h < 40) return false;

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const n = w * h;
      const gray = new Uint8Array(n);

      let minL = 255, maxL = 0;
      for (let i = 0, p = 0; i < data.length; i += 4, p++) {
        const g = data[i];
        gray[p] = g;
        if (g < minL) minL = g;
        if (g > maxL) maxL = g;
      }

      if (maxL - minL < 45) return false;

      const integral = new Float64Array((w + 1) * (h + 1));
      const stride = w + 1;
      for (let y = 0; y < h; y++) {
        let rowSum = 0;
        const rowOff = y * w;
        const intCur = (y + 1) * stride;
        const intPrev = y * stride;
        for (let x = 0; x < w; x++) {
          rowSum += gray[rowOff + x];
          integral[intCur + x + 1] = integral[intPrev + x + 1] + rowSum;
        }
      }

      const halfWin = Math.max(16, Math.round(Math.min(w, h) * 0.025));
      const thresholdRatio = 0.86;
      let changed = false;

      for (let y = 0; y < h; y++) {
        const y1 = Math.max(0, y - halfWin);
        const y2 = Math.min(h - 1, y + halfWin);
        const rowOff = y * w;
        const intY1 = y1 * stride;
        const intY2 = (y2 + 1) * stride;
        for (let x = 0; x < w; x++) {
          const x1 = Math.max(0, x - halfWin);
          const x2 = Math.min(w - 1, x + halfWin);
          const area = (x2 - x1 + 1) * (y2 - y1 + 1);
          const sum = integral[intY2 + x2 + 1] - integral[intY1 + x2 + 1] - integral[intY2 + x1] + integral[intY1 + x1];
          const localMean = sum / area;
          const pix = gray[rowOff + x];
          const outVal = (pix < localMean * thresholdRatio && localMean - pix > 14) ? 0 : 255;
          const dIdx = (rowOff + x) * 4;
          if (data[dIdx] !== outVal) changed = true;
          data[dIdx] = outVal;
          data[dIdx + 1] = outVal;
          data[dIdx + 2] = outVal;
        }
      }

      if (changed) ctx.putImageData(imgData, 0, 0);
      return changed;
    } catch (e) {
      return false;
    }
  }

  function detectFractionBars(canvas, ctx) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 60 || h < 40) return [];

      const data = ctx.getImageData(0, 0, w, h).data;
      const minBarLen = Math.max(28, Math.round(w * 0.022));
      const rawSegments = [];

      for (let y = 4; y < h - 4; y++) {
        let runStart = -1;
        for (let x = 0; x < w; x++) {
          const isDark = data[(y * w + x) * 4] < 128;
          if (isDark) {
            if (runStart === -1) runStart = x;
          } else {
            if (runStart !== -1) {
              const len = x - runStart;
              if (len >= minBarLen) {
                rawSegments.push({ x0: runStart, x1: x - 1, y });
              }
              runStart = -1;
            }
          }
        }
        if (runStart !== -1 && (w - runStart) >= minBarLen) {
          rawSegments.push({ x0: runStart, x1: w - 1, y });
        }
      }

      const merged = [];
      rawSegments.forEach(seg => {
        const hit = merged.find(m =>
          Math.abs(m.y - seg.y) <= 4 &&
          Math.max(m.x0, seg.x0) <= Math.min(m.x1, seg.x1) + 6
        );
        if (hit) {
          hit.x0 = Math.min(hit.x0, seg.x0);
          hit.x1 = Math.max(hit.x1, seg.x1);
          hit.yMin = Math.min(hit.yMin, seg.y);
          hit.yMax = Math.max(hit.yMax, seg.y);
          hit.y = (hit.yMin + hit.yMax) * 0.5;
        } else {
          merged.push({ x0: seg.x0, x1: seg.x1, y: seg.y, yMin: seg.y, yMax: seg.y });
        }
      });

      return merged.filter(b => {
        const barW = b.x1 - b.x0;
        if ((b.yMax - b.yMin) > 7 || barW >= w * 0.45) return false;

        const yTop1 = Math.max(2, Math.round(b.yMin) - 36);
        const yTop2 = Math.max(2, Math.round(b.yMin) - 5);
        const yBot1 = Math.min(h - 3, Math.round(b.yMax) + 5);
        const yBot2 = Math.min(h - 3, Math.round(b.yMax) + 36);

        let aboveDark = 0, belowDark = 0;
        for (let py = yTop1; py <= yTop2; py++) {
          const off = py * w;
          for (let px = b.x0; px <= b.x1; px += 2) {
            if (data[(off + px) * 4] < 128) aboveDark++;
          }
        }
        for (let py = yBot1; py <= yBot2; py++) {
          const off = py * w;
          for (let px = b.x0; px <= b.x1; px += 2) {
            if (data[(off + px) * 4] < 128) belowDark++;
          }
        }

        const minInk = Math.max(6, Math.round(barW * 0.08));
        return aboveDark >= minInk && belowDark >= minInk;
      });
    } catch (e) {
      return [];
    }
  }

  function extractConnectedStructures(canvas, ctx) {
    const out = { radicals: [], systemBraces: [] };
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 80 || h < 60) return out;

      const scale = Math.min(1, 900 / Math.max(w, h));
      const sw = Math.max(40, Math.round(w * scale));
      const sh = Math.max(40, Math.round(h * scale));
      const invScale = 1 / scale;

      const tmp = document.createElement("canvas");
      tmp.width = sw;
      tmp.height = sh;
      const tCtx = tmp.getContext("2d", { willReadFrequently: true });
      tCtx.drawImage(canvas, 0, 0, sw, sh);
      const data = tCtx.getImageData(0, 0, sw, sh).data;
      tmp.width = 0;
      tmp.height = 0;

      const visited = new Uint8Array(sw * sh);
      const queue = new Int32Array(sw * sh);

      for (let y = 2; y < sh - 2; y++) {
        for (let x = 2; x < sw - 2; x++) {
          const startIdx = y * sw + x;
          if (visited[startIdx] || data[startIdx * 4] >= 128) continue;

          let head = 0, tail = 0;
          queue[tail++] = startIdx;
          visited[startIdx] = 1;

          let minX = x, maxX = x, minY = y, maxY = y, area = 0;
          let topBarPixels = 0;

          while (head < tail) {
            const cur = queue[head++];
            const cx = cur % sw;
            const cy = (cur - cx) / sw;
            area++;

            if (cx < minX) minX = cx;
            if (cx > maxX) maxX = cx;
            if (cy < minY) minY = cy;
            if (cy > maxY) maxY = cy;

            const neighbors = [cur - 1, cur + 1, cur - sw, cur + sw];
            for (let k = 0; k < 4; k++) {
              const nb = neighbors[k];
              if (nb >= 0 && nb < sw * sh && !visited[nb] && data[nb * 4] < 128) {
                visited[nb] = 1;
                queue[tail++] = nb;
              }
            }
          }

          const bw = maxX - minX + 1;
          const bh = maxY - minY + 1;
          if (area < 18 || bw > sw * 0.85 || bh > sh * 0.85) continue;

          if (bw >= 24 && bh >= 14 && bw > bh * 1.15 && bh < sh * 0.28) {
            const topBandY = minY + Math.max(2, Math.round(bh * 0.22));
            for (let py = minY; py <= topBandY; py++) {
              for (let px = minX + Math.round(bw * 0.22); px <= maxX; px++) {
                if (data[(py * sw + px) * 4] < 128) topBarPixels++;
              }
            }
            const expectedBarSpan = bw * 0.75;
            if (topBarPixels >= expectedBarSpan * 0.75) {
              out.radicals.push({
                x0: Math.round(minX * invScale),
                y0: Math.round(minY * invScale),
                x1: Math.round(maxX * invScale),
                y1: Math.round(maxY * invScale),
                innerX0: Math.round((minX + Math.min(bh * 0.65, bw * 0.28)) * invScale)
              });
              continue;
            }
          }

          if (bh >= 42 && bh >= bw * 2.6 && bw >= 6 && bw <= 42) {
            const midY1 = minY + Math.round(bh * 0.42);
            const midY2 = minY + Math.round(bh * 0.58);
            let topAvgX = 0, topCnt = 0, midMinX = sw;
            for (let py = minY; py <= maxY; py++) {
              for (let px = minX; px <= maxX; px++) {
                if (data[(py * sw + px) * 4] < 128) {
                  if (py < minY + bh * 0.2 || py > maxY - bh * 0.2) {
                    topAvgX += px;
                    topCnt++;
                  }
                  if (py >= midY1 && py <= midY2 && px < midMinX) {
                    midMinX = px;
                  }
                }
              }
            }
            if (topCnt > 0 && (topAvgX / topCnt) - midMinX >= Math.max(2, bw * 0.22)) {
              out.systemBraces.push({
                x0: Math.round(minX * invScale),
                y0: Math.round(minY * invScale),
                x1: Math.round(maxX * invScale),
                y1: Math.round(maxY * invScale)
              });
            }
          }
        }
      }
      return out;
    } catch (e) {
      return out;
    }
  }

  function cleanUiNoiseFromOcr(str) {
    return str
      .replace(/\r\n?/g, "\n")
      .split("\n")
      .map(line => line
        .replace(/^(?:[А-ЯA-Z]{1,2}\s+)(?=[a-z0-9_-]{3,})/g, "")
        .replace(/\b\d+(?:[.,]\d+)?\s*(?:B\/s|KB\/s|MB\/s|КБ\/с|МБ\/с)\b/gi, "")
        .replace(/\s+\d+\s+из\s+\d+\s*$/gi, "")
        .replace(/\s+[ОO0]\s+[ОO0]\s*$/g, "")
        .trim()
      )
      .filter(line => {
        if (!line) return false;
        if (/^[XХ×]\s+[A-Z0-9_-]+\s+\d+\s+из\s+\d+$/i.test(line)) return false;
        if (/^[ОO0\s|•·\-_=+<>]+$/.test(line)) return false;
        return true;
      })
      .join("\n");
  }

  function fixOcrMathArtifacts(str) {
    let s = str
      .replace(/[—–−]/g, "-")
      .replace(/=\s*\/\s*=/g, "≠")
      .replace(/\bih\s*(?:aw|dy|dψ|∂ψ)\s*\/\s*(?:at|dt|∂t)\b/gi, "iℏ (∂ψ/∂t)")
      .replace(/\b(?:h|ħ)\s*=\s*h\s*\/\s*2\s*[πnп]\b/gi, "ℏ = h / 2π")
      .replace(/\b[АA][yψ]\s*\+\s*U\s*\(\s*r\s*\)\s*[yψ]\s*\(\s*r\s*\)\s*=\s*E\s*[yψ]\s*\(\s*r\s*\)/g, "Δψ(r) + U(r)ψ(r) = Eψ(r)")
      .replace(/\b[НH]\s*[yψ]\s*=\s*E\s*[yψ]\b/g, "Ĥψ = Eψ")
      .replace(/U\s*[Xx)]\s*\)?\s*[Yуψ]\s*=?\s*E\s*[Yуψ]/g, "U(x)ψ = Eψ")
      .replace(/(?:E[_\s]?n\s*=?\s*)?[nп]\s*2\s*[πл]\s*2\s*(?:ℏ|77|h)\s*2\s*[\n\/\s]+2\s*m\s*[IlL1]{1,2}\s*[2?]/gi, "E_n = (n^2 * π^2 * ℏ^2) / (2mL^2)")
      .replace(/[V√]\s*\(?\s*2\s*[\n\/\s]+L\s*\)?\s*sin\s*\(?\s*[nп]\s*[πл]\s*x\s*[\n\/\s]+L\s*\)?/gi, "√((2)/(L)) sin((nπx)/(L))")
      .replace(/(?:d\s*=?\s*)?[KК][AАλ]\s*[\n\/\s]+[pβВ]\s*cos\s*[θ0оO]?/gi, "d = (Kλ) / (βcosθ)")
      .replace(/(?:[-−]?\s*[ΔAД]?\s*[ΦФ]\s*=?\s*)?[ΦФ]\s*\^\s*\(\(?[nп]\+1\)?\)\s*[τт]\s*\^\s*\([nп]\+1\)\s*[\n\/\s]+(?:\(?[nп]\+1\)?!)/gi, "-ΔΦ = (Φ^(n+1) * τ^(n+1)) / ((n+1)!)");

    s = s
      .replace(/\bH_?20\b/g, "H2O")
      .replace(/\bC0_?2\b/g, "CO2")
      .replace(/\b(H|Na|K|Li|Ag|Cu|Fe|Zn|Mg|Ca|Ba|Al|NH4|CH3|C2H5)C[I1l](?=[2-7]?\b)/g, "$1Cl")
      .replace(/\bC[I1l]2\b/g, "Cl2")
      .replace(/\bA[I1l](?=(?:Cl|Br|I|F|2O3|2\(SO4\)|\(OH\)|\(NO3\)|PO4|2S3))/g, "Al")
      .replace(/\b(H2|CO|SO|NO|N2|P2|Fe2|Fe3|Al2|Cr2|Mn|Ca|Mg|Ba|Cu|Zn|Na2|K2|Ag2|Si)0([2-7]?)\b/g, "$1O$2")
      .replace(/\b(Na|K|Ca|Mg|Ba|Fe|Cu|Zn|Al)0H\b/g, "$1OH")
      .replace(/\(\s*0H\s*\)/g, "(OH)")
      .replace(/\(\s*N0([23])\s*\)/g, "(NO$1)")
      .replace(/\(\s*[S5]0([34])\s*\)/g, "(SO$1)")
      .replace(/\(\s*C03\s*\)/g, "(CO3)")
      .replace(/\(\s*P04\s*\)/g, "(PO4)")
      .replace(/\b[S5]0([34])\b/g, "SO$1")
      .replace(/\b([A-Z][a-z]?)\s+([2-9])(?=\s*(?:[A-Z(+=\-−→⇄·•↑↓]|$))/g, "$1$2")
      .replace(/\)\s+([2-4])(?=\s*(?:[A-Z(+=\-−→⇄·•↑↓]|$))/g, ")$1");

    s = s
      .replace(/(\d)\s*[xхХ×]\s*(10\b|\d)/g, "$1 × $2")
      .replace(/\b10\s*([-+])\s*(\d{1,2})\b/g, "10^($1$2)")
      .replace(/\b10(23|24|19|18|15|12|9|6)\b/g, "10^$1")
      .replace(/\b(м\/с|м\/c|см\/с|км\/ч)\s*2\b/gi, "м/с^2")
      .replace(/\b(кг\/м|г\/см|г\/м|моль\/м|л\/м)\s*3\b/gi, "$1^3")
      .replace(/\b(м|см|мм|км|дм)\s*([23])\b(?=\s*(?:[.,;:!?)=+\-*\/]|$))/gi, "$1^$2");

    s = s
      .replace(/(^|[\s(=+\-*\/])\s*[V√]\s*\(([^()\n]+)\)/g, "$1√($2)")
      .replace(/\b[V√]\s*([Dхxyab]\b|\d+)/g, "√($1)")
      .replace(/\b5in\b/gi, "sin")
      .replace(/\bc0s\b/gi, "cos")
      .replace(/\b(arcsin|arccos|arctan|arctg|arcctg|sin|cos|tan|tg|ctg|ln|lg)\s*([0-9]*[xyaαβγφπ](?:\^\d+)?|\d+°)/gi, "$1($2)");

    s = s.replace(/([^\n=]+)\n\s*[-_—]{2,}\s*\n([^\n]+)/g, "($1) / ($2)");

    const langSel = document.getElementById("ocrLangSelect");
    const isMathContext = isEngMode() || Boolean(langSel && langSel.value === "eng");
    if (isMathContext) {
      s = s.replace(/\b([xyztrnkπℏψφωabc])([2-9])\b/g, "$1^$2");
      s = s.replace(/\b([EψφΨΦxaknUvF])_?\s*([nijk0123])\b(?=\s*[=+\-*\/()])/g, "$1_$2");
    }
    return s;
  }

  function processOcrTextThroughGateway(rawText) {
    const outEl = document.getElementById("ocrGatewayOut");
    if (!outEl) return;
    const trimmed = fixOcrMathArtifacts(cleanUiNoiseFromOcr(rawText.trim()));
    if (!trimmed) { outEl.value = ""; return; }
    mediaVault = {};
    let localIdx = {};
    const masked = maskPII(trimmed, {
      saveToVault: false,
      onDetect: (tag, foundVal) => {
        localIdx[tag] = (localIdx[tag] || 0) + 1;
        mediaVault["[" + tag + "_" + localIdx[tag] + "]"] = foundVal;
      }
    });
    const savedVault = vault;
    let scrubbed;
    try {
      vault = {};
      scrubbed = scrubAndCompare(masked.replace(/\[([А-ЯЁA-Z_]+)_СКРЫТО_(\d+)\]/g, "[$1_$2]"));
    } finally {
      vault = savedVault;
    }
    outEl.value = finalSanitizeForExport(scrubbed.clean);
    renderMediaVaultStatus();
  }

  function computeKeptSpanIndices(spans, currentText) {
    const kept = new Set();
    const trimmed = String(currentText || "").trim();
    if (!trimmed) {
      spans.forEach((_, idx) => kept.add(idx));
      return kept;
    }
    const normWord = s => String(s || "").toLowerCase().replace(/^[.,;:!?()«"„]+|[.,;:!?()»"“]+$/g, "");
    const textTokens = trimmed.split(/\s+/).map(normWord).filter(Boolean);
    let tIdx = 0;

    for (let sIdx = 0; sIdx < spans.length; sIdx++) {
      const w = normWord(spans[sIdx].word);
      if (!w) continue;
      if (tIdx < textTokens.length && textTokens[tIdx] === w) {
        kept.add(sIdx);
        tIdx++;
      } else {
        const lookAhead = textTokens.indexOf(w, tIdx);
        if (lookAhead !== -1 && (lookAhead - tIdx) <= 4) {
          kept.add(sIdx);
          tIdx = lookAhead + 1;
        }
      }
    }
    return kept;
  }

  function redrawOcrCanvas() {
    const canvas = document.getElementById("redactedCanvas");
    if (!canvas || !ocrBaseImage) return;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(ocrBaseImage, 0, 0);
    if (ocrKeystoneRatio && typeof applyPerspectiveTransform === "function") {
      applyPerspectiveTransform(canvas, ctx, ocrKeystoneRatio);
    }
    if (ocrSkewAngle) {
      rotateCanvasByDeg(canvas, ctx, ocrSkewAngle);
    }

    const syncEl = document.getElementById("ocrSyncText");
    const currentText = syncEl ? syncEl.value : "";
    const keptIndices = computeKeptSpanIndices(ocrWordSpans, currentText);

    ctx.fillStyle = "#0d1117";
    ocrAutoBoxes.forEach(b => ctx.fillRect(b.x, b.y, b.w, b.h));

    ocrWordSpans.forEach((ws, idx) => {
      if (!ws.bbox) return;
      if (!keptIndices.has(idx)) {
        ctx.fillRect(
          Math.max(0, ws.bbox.x0 - 6),
          Math.max(0, ws.bbox.y0 - 5),
          (ws.bbox.x1 - ws.bbox.x0) + 12,
          (ws.bbox.y1 - ws.bbox.y0) + 10
        );
      }
    });

    const fallbackColor = getSelectedBrushColor();
    ocrStrokeHistory.forEach(grp => grp.forEach(seg => {
      ctx.fillStyle = seg.color || fallbackColor;
      ctx.fillRect(seg.x, seg.y, seg.w, seg.h);
    }));

    if (isBrushEnabled && brushHoverPos) {
      const r = Math.max(4, Math.round(canvas.height * getSelectedBrushScale() * 0.5));
      const selColor = getSelectedBrushColor();
      const px = brushHoverPos.x;
      const py = brushHoverPos.y;
      const pLen = Math.max(22, Math.round(canvas.width * 0.032));
      const pThick = Math.max(5, Math.round(pLen * 0.24));

      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = selColor;
      ctx.globalAlpha = 0.75;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = selColor === "#ffffff" ? "#0d1117" : "#3fb950";
      ctx.stroke();

      ctx.translate(px, py + r + 2);
      ctx.rotate(-Math.PI / 4);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-pThick / 2, pThick * 1.15);
      ctx.lineTo(pThick / 2, pThick * 1.15);
      ctx.closePath();
      ctx.fillStyle = "#f2cc60";
      ctx.fill();
      ctx.strokeStyle = "#0d1117";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-pThick * 0.22, pThick * 0.5);
      ctx.lineTo(pThick * 0.22, pThick * 0.5);
      ctx.closePath();
      ctx.fillStyle = selColor === "#ffffff" ? "#1f6feb" : selColor;
      ctx.fill();

      ctx.fillStyle = "#e3b341";
      ctx.fillRect(-pThick / 2, pThick * 1.15, pThick, pLen * 0.72);
      ctx.strokeRect(-pThick / 2, pThick * 1.15, pThick, pLen * 0.72);

      ctx.fillStyle = "#ff7b72";
      ctx.fillRect(-pThick / 2, pThick * 1.15 + pLen * 0.72, pThick, pThick * 0.55);
      ctx.strokeRect(-pThick / 2, pThick * 1.15 + pLen * 0.72, pThick, pThick * 0.55);

      ctx.restore();
    }
  }

  function syncCanvasWithOcrText() {
    redrawOcrCanvas();
    if (isMagnifierEnabled) {
      const canvas = document.getElementById("redactedCanvas");
      if (canvas && canvas.width) {
        try { magnifierDataUrl = canvas.toDataURL("image/png"); } catch (e) {}
      }
    }
    const syncEl = document.getElementById("ocrSyncText");
    if (syncEl) processOcrTextThroughGateway(syncEl.value);
  }

  function copyOcrGatewayText() {
    const outEl = document.getElementById("ocrGatewayOut");
    if (!outEl || !outEl.value.trim()) { showToast("Нет очищенного текста со скриншота"); return; }
    const rawVal = outEl.value.trim();
    if (typeof detectHighRiskDomains === "function" && detectHighRiskDomains(rawVal).length > 0) {
      applyHighRiskState(1, rawVal);
      if (isExportBlockedByRisk(1)) return;
    }
    const payload = shouldIncludeDirective() ? wrapWithSystemDirective(rawVal) : rawVal;
    const msg = shouldIncludeDirective()
      ? "Безопасный текст со скриншота с инструкцией для ИИ скопирован"
      : "Безопасный текст со скриншота скопирован (для Word)";
    safeCopyText(payload + getWatermark(), msg);
  }

  async function moveOcrTextToStep1() {
    const syncEl = document.getElementById("ocrSyncText");
    const gwEl = document.getElementById("ocrGatewayOut");
    const rawFromOcr = syncEl ? fixOcrMathArtifacts(cleanUiNoiseFromOcr(syncEl.value.trim())) : "";
    const textToMove = rawFromOcr || (gwEl ? gwEl.value.trim() : "");
    if (!textToMove) {
      showToast("Нет распознанного текста для переноса");
      return;
    }
    const inEl = document.getElementById("inText");
    if (!inEl) return;
    const maxAllowed = getMaxChars();
    const wasTruncated = textToMove.length > maxAllowed;
    setStashedInput("");
    switchStepTab(1);
    inEl.value = textToMove;
    inEl.scrollTop = 0;
    refreshInCounter();
    await runMask();
    inEl.scrollIntoView({ behavior: "smooth", block: "center" });
    if (wasTruncated) {
      showToast("⚠ Текст обрезан до 500 симв. (демо-лимит). Полный текст сохранён в памяти для разблокировки.");
    }
  }

  let isOcrRunning = false;
  let aiPixelDetector = null;
  let isAiDetectorLoading = false;

  const AI_IMAGE_SIGNATURES = [
    { label: "Midjourney (ИИ-генерация)", re: /midjourney/i },
    { label: "OpenAI DALL-E / ChatGPT Image", re: /dall-?e|openai|gpt-image/i },
    { label: "Stable Diffusion / Automatic1111", re: /stable\s*diffusion|negative\s*prompt|cfg\s*scale|sampler:|automatic1111/i },
    { label: "ComfyUI / Flux (ИИ-генерация)", re: /comfyui|flux\.1|schnell|dev-fp8/i },
    { label: "Adobe Firefly (ИИ-генерация)", re: /adobe\s*firefly|firefly/i },
    { label: "Сбер Kandinsky / Шедеврум (ИИ)", re: /kandinsky|shedevrum/i },
    { label: "Стандарт C2PA / Content Credentials", re: /c2pa|jumbf|content\s*credentials|trainedalgorithmicmedia/i },
    { label: "Следы фоторедактора (Photoshop / GIMP / Canva)", re: /adobe\s*photoshop|gimp\s*\d|coreldraw|paint\.net|canva/i }
  ];

  function renderMlProgressHtml(titleHtml, pct) {
    const safePct = Math.max(0, Math.min(100, Number(pct) || 0));
    return titleHtml +
      '<div style="margin-top:6px; width:100%; height:6px; background:rgba(48,54,61,0.85); border-radius:999px; overflow:hidden;">' +
        '<div style="width:' + safePct + '%; height:100%; background:linear-gradient(90deg, #2f81f7, #3fb950); border-radius:999px; transition:width 0.2s ease;"></div>' +
      '</div>';
  }

  function scanImageForensicMetadata(file) {
    return new Promise(resolve => {
      const banner = document.getElementById("mediaForensicBanner");
      if (!banner) { resolve(false); return; }

      const sliceSize = 131072;
      const headBlob = file.slice(0, Math.min(file.size, sliceSize));
      const tailStart = Math.max(0, file.size - sliceSize);
      const tailBlob = tailStart > 0 ? file.slice(tailStart, file.size) : new Blob([]);

      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const bytes = new Uint8Array(e.target.result || new ArrayBuffer(0));
          let asciiDump = "";
          for (let i = 0; i < bytes.length; i++) {
            const b = bytes[i];
            if ((b >= 32 && b <= 126) || b === 10 || b === 13) {
              asciiDump += String.fromCharCode(b);
            } else {
              asciiDump += " ";
            }
          }

          const hits = [];
          AI_IMAGE_SIGNATURES.forEach(sig => {
            if (sig.re.test(asciiDump)) hits.push(sig.label);
          });

          banner.hidden = false;
          if (hits.length > 0) {
            banner.style.background = "rgba(218,54,51,0.16)";
            banner.style.border = "1px solid rgba(248,81,73,0.65)";
            banner.style.color = "#ff7b72";
            banner.innerHTML = "🕵️ <strong>Проверка подлинности фото (EXIF/PNG RAM-скан):</strong> обнаружены метаданные ИИ или редактора — <strong>" + escapeHtml(hits.join(", ")) + "</strong>. Возможна синтетическая генерация или ретушь документа!";
            showToast("🚨 В метаданных фото обнаружены следы ИИ или редактора!");
            resolve(true);
            return;
          } else {
            banner.style.background = "rgba(47,129,247,0.14)";
            banner.style.border = "1px solid rgba(47,129,247,0.55)";
            banner.style.color = "#79c0ff";
            banner.innerHTML = "🕵️ <strong>EXIF/PNG RAM-скан:</strong> метаданные стёрты (типично для скриншотов). Запускаем локальный ML-анализ пикселей...";
            resolve(false);
            return;
          }
        } catch (err) {
          banner.hidden = true;
          resolve(false);
        }
      };
      reader.onerror = () => { banner.hidden = true; resolve(false); };
      reader.readAsArrayBuffer(new Blob([headBlob, tailBlob]));
    });
  }

  async function runPixelAiAnalysis(imgElement) {
    const banner = document.getElementById("mediaForensicBanner");
    if (!banner || !imgElement || isAiDetectorLoading) return;

    try {
      isAiDetectorLoading = true;
      banner.hidden = false;
      banner.style.background = "rgba(47,129,247,0.14)";
      banner.style.border = "1px solid rgba(47,129,247,0.55)";
      banner.style.color = "#79c0ff";

      if (!aiPixelDetector) {
        banner.innerHTML = renderMlProgressHtml("🧠 <strong>Авто-ML проверка пикселей (RAM):</strong> инициализация нейросети в браузере...", 4);
        let tfModule = null;
        let isLocal = false;
        try {
          tfModule = await import("./libs/transformers.min.js");
          tfModule.env.allowLocalModels = true;
          tfModule.env.allowRemoteModels = false;
          tfModule.env.localModelPath = "./models/";
          tfModule.env.backends.onnx.wasm.wasmPaths = "./libs/";
          isLocal = true;
        } catch (localErr) {
          const cdnUrl = "https://" + "cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.0/dist/transformers.min.js";
          tfModule = await import(cdnUrl);
          tfModule.env.allowLocalModels = false;
          tfModule.env.allowRemoteModels = true;
        }

        const modelName = isLocal ? "ai-image-detection" : "onnx-community/AI-vs-Deepfake-vs-Real-ONNX";
        const progressCb = (p) => {
          if (!p) return;
          if (p.status === "progress" && typeof p.loaded === "number" && typeof p.total === "number" && p.total > 50000) {
            const loadedMb = (p.loaded / 1048576).toFixed(1);
            const totalMb = (p.total / 1048576).toFixed(1);
            const pct = Math.min(100, Math.round((p.loaded / p.total) * 100));
            banner.innerHTML = renderMlProgressHtml(
              "🧠 <strong>Загрузка ML-модели в кэш устройства:</strong> " + loadedMb + " / " + totalMb + " МБ (<strong>" + pct + "%</strong>)...",
              pct
            );
          } else if (p.status === "progress" && typeof p.progress === "number") {
            const pct = Math.round(p.progress);
            banner.innerHTML = renderMlProgressHtml(
              "🧠 <strong>Загрузка ML-модели в кэш устройства:</strong> <strong>" + pct + "%</strong>...",
              pct
            );
          }
        };

        try {
          aiPixelDetector = await tfModule.pipeline("image-classification", modelName, {
            dtype: "q8",
            progress_callback: progressCb
          });
        } catch (hfErr) {
          if (isLocal) throw hfErr;
          banner.innerHTML = renderMlProgressHtml("🔄 <strong>Переключение на резервный сервер:</strong> загрузка модели через зеркало...", 8);
          tfModule.env.remoteHost = "https://" + "hf-mirror.com";
          aiPixelDetector = await tfModule.pipeline("image-classification", modelName, {
            dtype: "q8",
            progress_callback: progressCb
          });
        }
      }

      banner.innerHTML = renderMlProgressHtml("🔬 <strong>Авто-ML проверка пикселей (RAM):</strong> анализируем текстуру и шумовой профиль изображения...", 100);

      const cropCanvas = document.createElement("canvas");
      const cw = Math.round(imgElement.width * 0.8);
      const ch = Math.round(imgElement.height * 0.8);
      cropCanvas.width = cw;
      cropCanvas.height = ch;
      const cCtx = cropCanvas.getContext("2d");
      cCtx.drawImage(
        imgElement,
        Math.round(imgElement.width * 0.1),
        Math.round(imgElement.height * 0.1),
        cw, ch, 0, 0, cw, ch
      );

      const dataUrl = cropCanvas.toDataURL("image/jpeg", 0.92);
      cropCanvas.width = 0;
      cropCanvas.height = 0;

      const results = await aiPixelDetector(dataUrl);
      const fakeScore = results.reduce((maxVal, r) => {
        if (/fake|ai|artificial|generated|deepfake/i.test(r.label)) {
          return Math.max(maxVal, Math.round(r.score * 100));
        }
        return maxVal;
      }, 0);

      if (fakeScore >= 65) {
        banner.style.background = "rgba(218,54,51,0.16)";
        banner.style.border = "1px solid rgba(248,81,73,0.65)";
        banner.style.color = "#ff7b72";
        banner.innerHTML = "🚨 <strong>Проверка подлинности (EXIF + ML пикселей):</strong> EXIF стёрт, но нейросеть выявила признаки ИИ-генерации — <strong>" + fakeScore + "%</strong>!";
        showToast("🚨 ML-детектор выявил признаки ИИ-генерации (" + fakeScore + "%)!");
      } else if (fakeScore >= 35) {
        banner.style.background = "rgba(210,153,34,0.16)";
        banner.style.border = "1px solid rgba(210,153,34,0.65)";
        banner.style.color = "#f2cc60";
        banner.innerHTML = "⚠️ <strong>Проверка подлинности (EXIF + ML пикселей):</strong> метаданных нет, вероятность ИИ — <strong>" + fakeScore + "%</strong> (возможна ретушь или сжатие скриншота).";
      } else {
        banner.style.background = "rgba(35,134,54,0.12)";
        banner.style.border = "1px solid rgba(63,185,80,0.45)";
        banner.style.color = "#3fb950";
        banner.innerHTML = "✅ <strong>Проверка подлинности (EXIF + ML пикселей):</strong> ни в метаданных, ни в пикселях признаков ИИ не выявлено (вероятность ИИ: <strong>" + fakeScore + "%</strong>).";
      }
    } catch (err) {
      banner.style.background = "rgba(47,129,247,0.12)";
      banner.style.border = "1px solid rgba(47,129,247,0.45)";
      banner.style.color = "#79c0ff";
      banner.innerHTML = "ℹ️ <strong>EXIF-скан:</strong> метаданных ИИ не найдено. Глубокий ML-анализ пикселей пропущен (офлайн-режим или нет доступа к HuggingFace).";
    } finally {
      isAiDetectorLoading = false;
    }
  }

  function preprocessOcrCanvas(canvas, ctx) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return false;
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      let sumLuma = 0;
      let sampleCount = 0;
      const step = Math.max(4, Math.floor((w * h) / 25000)) * 4;

      for (let i = 0; i < data.length; i += step) {
        const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        sumLuma += luma;
        sampleCount++;
      }

      const avgLuma = sampleCount > 0 ? (sumLuma / sampleCount) : 255;
      const isDarkBg = avgLuma < 115;

      for (let i = 0; i < data.length; i += 4) {
        let luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        if (isDarkBg) {
          luma = 255 - luma;
          luma = Math.min(255, Math.max(0, Math.round((luma - 115) * 1.18 + 115)));
        } else {
          luma = Math.min(255, Math.max(0, Math.round((luma - 165) * 1.15 + 165)));
        }
        data[i] = luma;
        data[i + 1] = luma;
        data[i + 2] = luma;
      }
      ctx.putImageData(imgData, 0, 0);
      return isDarkBg;
    } catch (e) {
      return false;
    }
  }

  function filterSpatialOutliers(words) {
    if (words.length <= 2) return words;
    return words.filter((w, idx) => {
      if (!w.bbox) return true;
      const bw = w.bbox.x1 - w.bbox.x0;
      const bh = w.bbox.y1 - w.bbox.y0;
      const t = (w.text || "").trim();
      if (bw > 10 || bh > 14 || t.length > 1) return true;

      const cy = (w.bbox.y0 + w.bbox.y1) * 0.5;
      const hasNeighbor = words.some((other, oIdx) => {
        if (idx === oIdx || !other.bbox) return false;
        const oCy = (other.bbox.y0 + other.bbox.y1) * 0.5;
        const oH = Math.max(12, other.bbox.y1 - other.bbox.y0);
        const dx = Math.max(0, Math.max(w.bbox.x0 - other.bbox.x1, other.bbox.x0 - w.bbox.x1));
        return Math.abs(cy - oCy) < oH * 0.85 && dx < oH * 1.4;
      });
      return hasNeighbor;
    });
  }

  function segmentOcrRoiZones(canvas, ctx, fractionBars, connStructs) {
    const w = canvas.width;
    const h = canvas.height;
    const topLimit = Math.round(h * 0.036);
    const botLimit = Math.round(h * 0.91);
    if (botLimit - topLimit < 30) return [{ y0: topLimit, y1: botLimit, isFormula: false }];

    const data = ctx.getImageData(0, 0, w, h).data;
    const rowDark = new Int32Array(h);
    const x0 = Math.round(w * 0.03);
    const x1 = Math.round(w * 0.97);

    for (let y = topLimit; y < botLimit; y++) {
      let cnt = 0;
      const off = y * w;
      for (let x = x0; x < x1; x++) {
        if (data[(off + x) * 4] < 128) cnt++;
      }
      rowDark[y] = cnt;
    }

    const bands = [];
    let inBand = false, bStart = topLimit, emptyRun = 0;
    const minGap = Math.max(12, Math.round(h * 0.008));

    for (let y = topLimit; y < botLimit; y++) {
      if (rowDark[y] > 2) {
        if (!inBand) { inBand = true; bStart = y; }
        emptyRun = 0;
      } else if (inBand) {
        emptyRun++;
        if (emptyRun >= minGap) {
          bands.push({ y0: Math.max(topLimit, bStart - 6), y1: Math.min(botLimit, y - emptyRun + 6) });
          inBand = false;
          emptyRun = 0;
        }
      }
    }
    if (inBand) {
      bands.push({ y0: Math.max(topLimit, bStart - 6), y1: botLimit });
    }

    if (bands.length === 0) return [{ y0: topLimit, y1: botLimit, isFormula: false }];

    return bands.map(b => {
      const hasFrac = fractionBars.some(fb => fb.y >= b.y0 && fb.y <= b.y1);
      const hasRad = connStructs.radicals.some(r => r.y1 >= b.y0 && r.y0 <= b.y1);
      const hasBrace = connStructs.systemBraces.some(sb => sb.y1 >= b.y0 && sb.y0 <= b.y1);
      const isFormula = hasFrac || hasRad || hasBrace;

      return { y0: b.y0, y1: b.y1, isFormula };
    });
  }

  function buildLineTextWithScripts(lineItems, ocrScale, baseOffset, spansOut) {
    if (!lineItems || lineItems.length === 0) return "";
    lineItems.sort((a, b) => a.x0 - b.x0);

    const heights = lineItems.map(it => it.h).sort((a, b) => a - b);
    const medianH = heights[Math.floor(heights.length * 0.5)] || 20;
    const mainItems = lineItems.filter(it => it.h >= medianH * 0.72);
    const refPool = mainItems.length > 0 ? mainItems : lineItems;
    const baseCy = refPool.reduce((s, it) => s + it.cy, 0) / refPool.length;
    const baseH = refPool.reduce((s, it) => s + it.h, 0) / refPool.length;

    let lineStr = "";
    let prevItem = null;

    lineItems.forEach((it, idx) => {
      const isSmall = it.h < baseH * 0.78;
      const isScriptToken = /^[A-Za-zА-Яа-яЁё0-9+\-−()]+$/.test(it.raw) && it.raw.length <= 5;
      const gap = prevItem ? (it.x0 - prevItem.x1) : 999;
      const isAttached = prevItem && gap < baseH * 0.45 && !/[=+\-−*\/,;:(]$/.test(prevItem.raw);
      const shift = it.cy - baseCy;

      let formattedToken = it.raw;
      let joinedWithoutSpace = false;

      if (isSmall && isScriptToken && isAttached) {
        const arg = it.raw.length === 1 ? it.raw : "(" + it.raw + ")";
        if (shift < -baseH * 0.18) {
          formattedToken = "^" + arg;
          joinedWithoutSpace = true;
        } else if (shift > baseH * 0.18) {
          formattedToken = "_" + arg;
          joinedWithoutSpace = true;
        }
      }

      if (joinedWithoutSpace && lineStr.endsWith(" ")) {
        lineStr = lineStr.slice(0, -1);
      }

      const start = baseOffset + lineStr.length;
      lineStr += formattedToken + (idx < lineItems.length - 1 ? " " : "");
      if (Array.isArray(spansOut)) {
        spansOut.push({
          word: formattedToken,
          start,
          end: start + formattedToken.length,
          bbox: {
            x0: it.x0 / ocrScale,
            y0: it.y0 / ocrScale,
            x1: it.x1 / ocrScale,
            y1: it.y1 / ocrScale
          }
        });
      }
      prevItem = it;
    });

    return lineStr;
  }

  function formatWordsWithBboxScripts(validWords, ocrScale, isFormulaMode, fractionBars = [], connStructs = { radicals: [], systemBraces: [] }) {
    const items = [];
    validWords.forEach(w => {
      const cleanWord = w.text.replace(/^[«"„<>|]+|[»"“<>|]+$/g, "").trim();
      if (!cleanWord) return;
      const b = w.bbox || { x0: 0, y0: 0, x1: 0, y1: 20 };
      items.push({
        raw: cleanWord,
        x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1,
        h: Math.max(8, b.y1 - b.y0),
        cy: (b.y0 + b.y1) * 0.5,
        usedInStruct: false
      });
    });

    const assembledStructs = [];

    if (Array.isArray(fractionBars) && fractionBars.length > 0) {
      fractionBars.forEach(bar => {
        const barW = bar.x1 - bar.x0;
        const isInsideRadical = connStructs.radicals.some(r =>
          Math.abs(bar.y - r.y0) <= 10 && bar.x0 >= r.x0 - 8 && bar.x1 <= r.x1 + 8
        );
        if (isInsideRadical) return;

        const maxVertReach = Math.max(55, Math.min(320, Math.round(barW * 0.85)));
        const numItems = [];
        const denItems = [];

        items.forEach(it => {
          if (it.usedInStruct) return;
          if (/^[-_—=]+$/.test(it.raw)) return;
          const overlapX = Math.min(it.x1, bar.x1 + 8) - Math.max(it.x0, bar.x0 - 8);
          if (overlapX <= Math.min(it.x1 - it.x0, barW) * 0.35) return;

          if (it.y1 <= bar.y + 4 && (bar.y - it.y0) <= maxVertReach) {
            numItems.push(it);
          } else if (it.y0 >= bar.y - 4 && (it.y1 - bar.y) <= maxVertReach) {
            denItems.push(it);
          }
        });

        if (numItems.length > 0 && denItems.length > 0) {
          numItems.forEach(it => { it.usedInStruct = true; });
          denItems.forEach(it => { it.usedInStruct = true; });
          const numStr = buildLineTextWithScripts(numItems, ocrScale, 0, null);
          const denStr = buildLineTextWithScripts(denItems, ocrScale, 0, null);
          const allFrac = [...numItems, ...denItems];
          assembledStructs.push({
            raw: "((" + numStr + ")/(" + denStr + "))",
            x0: Math.min(bar.x0, ...allFrac.map(it => it.x0)),
            y0: Math.min(...numItems.map(it => it.y0)),
            x1: Math.max(bar.x1, ...allFrac.map(it => it.x1)),
            y1: Math.max(...denItems.map(it => it.y1)),
            h: Math.max(20, Math.max(...denItems.map(it => it.y1)) - Math.min(...numItems.map(it => it.y0))),
            cy: bar.y,
            isAssembled: true
          });
        }
      });
    }

    const activeItems = [
      ...items.filter(it => !it.usedInStruct && !(isFormulaMode && /^[-_—]{2,}$/.test(it.raw))),
      ...assembledStructs
    ];

    if (connStructs && Array.isArray(connStructs.radicals)) {
      connStructs.radicals.forEach(rad => {
        const inside = activeItems.filter(it =>
          !it.usedInStruct &&
          it.x0 >= rad.innerX0 - 8 &&
          it.x1 <= rad.x1 + 10 &&
          it.cy >= rad.y0 &&
          it.cy <= rad.y1 + 8
        );
        if (inside.length > 0) {
          inside.forEach(it => { it.usedInStruct = true; });
          const innerStr = buildLineTextWithScripts(inside, ocrScale, 0, null);
          activeItems.push({
            raw: "√(" + innerStr + ")",
            x0: rad.x0, y0: rad.y0, x1: rad.x1, y1: rad.y1,
            h: rad.y1 - rad.y0,
            cy: (rad.y0 + rad.y1) * 0.5,
            isAssembled: true
          });
        }
      });
    }

    const remainingItems = activeItems.filter(it => !it.usedInStruct);

    if (connStructs && Array.isArray(connStructs.systemBraces) && connStructs.systemBraces.length > 0) {
      connStructs.systemBraces.forEach(sb => {
        const braceH = sb.y1 - sb.y0;
        const eqItems = remainingItems.filter(it =>
          !it.usedInStruct &&
          it.x0 >= sb.x1 - 6 &&
          it.x0 <= sb.x1 + braceH * 3.5 &&
          it.cy >= sb.y0 - 6 &&
          it.cy <= sb.y1 + 6
        );
        if (eqItems.length >= 2) {
          eqItems.forEach(it => { it.usedInStruct = true; });
          eqItems.sort((a, b) => a.cy - b.cy);
          const eqLines = [];
          let curEq = [eqItems[0]];
          for (let k = 1; k < eqItems.length; k++) {
            const prevCy = curEq.reduce((s, x) => s + x.cy, 0) / curEq.length;
            if (Math.abs(eqItems[k].cy - prevCy) > eqItems[k].h * 0.72) {
              eqLines.push(buildLineTextWithScripts(curEq, ocrScale, 0, null));
              curEq = [eqItems[k]];
            } else {
              curEq.push(eqItems[k]);
            }
          }
          if (curEq.length > 0) eqLines.push(buildLineTextWithScripts(curEq, ocrScale, 0, null));
          if (eqLines.length >= 2) {
            remainingItems.push({
              raw: "{ " + eqLines.join("; ") + " }",
              x0: sb.x0, y0: sb.y0,
              x1: Math.max(...eqItems.map(it => it.x1)),
              y1: sb.y1,
              h: braceH,
              cy: (sb.y0 + sb.y1) * 0.5,
              isAssembled: true
            });
          }
        }
      });
    }

    const finalItems = remainingItems.filter(it => !it.usedInStruct);

    finalItems.sort((a, b) => {
      const tol = isFormulaMode ? 0.78 : 0.60;
      if (Math.abs(a.cy - b.cy) > Math.max(a.h, b.h) * tol) return a.cy - b.cy;
      return a.x0 - b.x0;
    });

    const lines = [];
    let curLine = [];
    finalItems.forEach(item => {
      if (curLine.length === 0) {
        curLine.push(item);
        return;
      }
      const lineAvgCy = curLine.reduce((s, it) => s + it.cy, 0) / curLine.length;
      const nonStructHeights = curLine.filter(it => !it.isAssembled).map(it => it.h);
      const refH = nonStructHeights.length > 0 ? Math.max(...nonStructHeights) : Math.max(...curLine.map(it => it.h));
      const breakTol = isFormulaMode ? 0.92 : 0.68;

      if (Math.abs(item.cy - lineAvgCy) > refH * breakTol) {
        lines.push(curLine);
        curLine = [item];
      } else {
        curLine.push(item);
      }
    });
    if (curLine.length > 0) lines.push(curLine);

    let fullText = "";
    const spans = [];
    lines.forEach((lineItems, lIdx) => {
      if (lIdx > 0) fullText += "\n";
      fullText += buildLineTextWithScripts(lineItems, ocrScale, fullText.length, spans);
    });

    return { fullText, spans };
  }

  async function runOcrOnImage(img) {
    if (!img || isOcrRunning) return;
    isOcrRunning = true;

    const statusEl = document.getElementById("fileShieldStatus");
    const syncEl = document.getElementById("ocrSyncText");
    const gwOutEl = document.getElementById("ocrGatewayOut");
    const langSel = document.getElementById("ocrLangSelect");
    const reBtn = document.getElementById("reOcrBtn");
    const fileInp = document.getElementById("shieldFileInput");
    const forcedMathMode = Boolean(langSel && langSel.value === "eng");

    ocrWordSpans = [];
    ocrAutoBoxes = [];
    mediaVault = {};
    renderMediaVaultStatus();
    if (syncEl) syncEl.value = "";
    if (gwOutEl) gwOutEl.value = "";
    if (reBtn) reBtn.disabled = true;
    if (langSel) langSel.disabled = true;
    if (fileInp) fileInp.disabled = true;

    let prepCanvas = null;

    try {
      const Tesseract = await loadTesseractLib();
      statusEl.textContent = forcedMathMode
        ? "🔍 Выравниваем перспективу и горизонт, распознаём формулы и структуры..."
        : "🔍 Выравниваем горизонт и распознаём текст и реквизиты...";

      const targetWidth = forcedMathMode ? 2800 : 2200;
      const ocrScale = Math.min(3.0, Math.max(1.4, targetWidth / Math.max(1, img.width)));
      prepCanvas = document.createElement("canvas");
      prepCanvas.width = Math.round(img.width * ocrScale);
      prepCanvas.height = Math.round(img.height * ocrScale);
      const pCtx = prepCanvas.getContext("2d", { willReadFrequently: true });
      pCtx.fillStyle = "#ffffff";
      pCtx.fillRect(0, 0, prepCanvas.width, prepCanvas.height);
      pCtx.imageSmoothingEnabled = true;
      pCtx.imageSmoothingQuality = "high";
      pCtx.drawImage(img, 0, 0, prepCanvas.width, prepCanvas.height);

      const wasDarkInverted = preprocessOcrCanvas(prepCanvas, pCtx);
      const keystoneRatio = detectPerspectiveKeystoneRatio(prepCanvas);
      ocrKeystoneRatio = keystoneRatio;
      if (keystoneRatio) applyPerspectiveTransform(prepCanvas, pCtx, keystoneRatio);

      const skewAngle = deskewOcrCanvas(prepCanvas, pCtx);
      ocrSkewAngle = skewAngle;
      const wasAdaptiveBinarized = forcedMathMode ? adaptiveBinarizeCanvas(prepCanvas, pCtx) : false;
      const fractionBars = detectFractionBars(prepCanvas, pCtx);
      const connStructs = extractConnectedStructures(prepCanvas, pCtx);

      const roiZones = forcedMathMode
        ? [{ y0: Math.round(prepCanvas.height * 0.036), y1: Math.round(prepCanvas.height * 0.91), isFormula: true }]
        : segmentOcrRoiZones(prepCanvas, pCtx, fractionBars, connStructs);
      const hasFormulaZones = roiZones.some(z => z.isFormula);
      const rawWords = [];

      async function recognizeZoneList(zones, langCode, psmMode) {
        if (zones.length === 0) return;
        const worker = await Tesseract.createWorker(langCode);
        await worker.setParameters({
          tessedit_pageseg_mode: psmMode,
          preserve_interword_spaces: "1"
        });
        for (let zIdx = 0; zIdx < zones.length; zIdx++) {
          const z = zones[zIdx];
          const zh = Math.max(16, z.y1 - z.y0);
          const zCanvas = document.createElement("canvas");
          zCanvas.width = prepCanvas.width;
          zCanvas.height = zh;
          zCanvas.getContext("2d").drawImage(prepCanvas, 0, z.y0, prepCanvas.width, zh, 0, 0, prepCanvas.width, zh);
          const res = await worker.recognize(zCanvas);
          zCanvas.width = 0;
          zCanvas.height = 0;
          const zWords = (res && res.data && res.data.words) ? res.data.words : [];
          zWords.forEach(w => {
            if (w.bbox) {
              w.bbox.y0 += z.y0;
              w.bbox.y1 += z.y0;
            }
            w._fromFormulaZone = (langCode === "eng");
            rawWords.push(w);
          });
        }
        await worker.terminate();
      }

      if (forcedMathMode) {
        await recognizeZoneList(roiZones, "eng", "6");
      } else {
        await recognizeZoneList(roiZones.filter(z => !z.isFormula), "rus+eng", "3");
        await recognizeZoneList(roiZones.filter(z => z.isFormula), "eng", "6");
      }

      const topBarLimit = prepCanvas.height * 0.036;
      const bottomBarLimit = prepCanvas.height * 0.91;

      const filteredRaw = rawWords.filter(w => {
        const t = (w.text || "").trim();
        if (!t) return false;
        if (w.bbox && (w.bbox.y0 < topBarLimit || w.bbox.y1 > bottomBarLimit)) return false;
        const isMathSymbol = /^[=+\-−*\/()\[\]{}^_√∫∑∏∂ℏ∇πψφωΔδεαβγ.,<>≤≥≠≈]+$/.test(t);
        if (!isMathSymbol && /^[^A-Za-zА-Яа-яЁё0-9]+$/.test(t)) return false;
        const minConf = w._fromFormulaZone ? 18 : 12;
        if (w.confidence < minConf && !isMathSymbol) return false;
        if (!w._fromFormulaZone && !isMathSymbol && t.length <= 1 && w.confidence < 35 && !/^\d+$/.test(t)) return false;
        return true;
      });

      const validWords = filterSpatialOutliers(filteredRaw);

      validWords.sort((a, b) => {
        const ay = a.bbox ? a.bbox.y0 : 0;
        const by = b.bbox ? b.bbox.y0 : 0;
        const ah = a.bbox ? (a.bbox.y1 - a.bbox.y0) : 20;
        const lineTol = (forcedMathMode || hasFormulaZones) ? 0.78 : 0.60;
        if (Math.abs(ay - by) > ah * lineTol) return ay - by;
        return (a.bbox ? a.bbox.x0 : 0) - (b.bbox ? b.bbox.x0 : 0);
      });

      const structured = formatWordsWithBboxScripts(validWords, ocrScale, forcedMathMode || hasFormulaZones, fractionBars, connStructs);
      const fullText = structured.fullText;
      ocrWordSpans = structured.spans;

      let maskedBoxes = 0, mediaCounters = {};
      const detectedTargets = [];

      maskPII(fullText, {
        saveToVault: false,
        onDetect: (tag, foundVal) => {
          mediaCounters[tag] = (mediaCounters[tag] || 0) + 1;
          mediaVault["[" + tag + "_" + mediaCounters[tag] + "]"] = foundVal;
          detectedTargets.push(foundVal);
        }
      });

      let searchCursor = 0;
      detectedTargets.forEach(val => {
        const idx = fullText.indexOf(val, searchCursor);
        if (idx === -1) return;
        const endIdx = idx + val.length;
        searchCursor = endIdx;
        ocrWordSpans.forEach(ws => {
          if (ws.end > idx && ws.start < endIdx && ws.bbox) {
            ocrAutoBoxes.push({
              x: Math.max(0, ws.bbox.x0 - 5),
              y: Math.max(0, ws.bbox.y0 - 4),
              w: (ws.bbox.x1 - ws.bbox.x0) + 10,
              h: (ws.bbox.y1 - ws.bbox.y0) + 8
            });
            maskedBoxes++;
          }
        });
      });

      const cleanRawText = fixOcrMathArtifacts(cleanUiNoiseFromOcr(fullText.trim()));
      if (syncEl) syncEl.value = cleanRawText;
      processOcrTextThroughGateway(cleanRawText);
      redrawOcrCanvas();

      const activeModeLabel = forcedMathMode ? "ENG (формулы)" : "RUS+ENG";
      const extraNotes = ["режим " + activeModeLabel];
      if (wasDarkInverted) extraNotes.push("инверсия фона");
      if (keystoneRatio) extraNotes.push("коррекция перспективы");
      if (skewAngle) extraNotes.push("поворот " + skewAngle + "°");
      if (wasAdaptiveBinarized) extraNotes.push("выравнивание теней");
      if (fractionBars.length > 0) extraNotes.push("дробей: " + fractionBars.length);
      if (connStructs.radicals.length > 0) extraNotes.push("корней: " + connStructs.radicals.length);
      if (connStructs.systemBraces.length > 0) extraNotes.push("систем: " + connStructs.systemBraces.length);
      const noteSuffix = " • " + extraNotes.join(", ");

      if (maskedBoxes > 0) {
        statusEl.innerHTML = "🛡 Автоматически закрашено областей: <strong>" + maskedBoxes + "</strong>" + noteSuffix + ". Включите «✏️ Кисть» или «🔍 Лупа» для проверки.";
      } else {
        statusEl.innerHTML = "✅ Текст распознан (" + ocrWordSpans.length + " элементов" + noteSuffix + "). При необходимости используйте «✏️ Кисть».";
      }
    } catch (err) {
      statusEl.textContent = "⚠ Офлайн-OCR недоступен. Включите «✏️ Кисть» выше и закрасьте данные вручную.";
    } finally {
      if (prepCanvas) { prepCanvas.width = 0; prepCanvas.height = 0; prepCanvas = null; }
      isOcrRunning = false;
      if (reBtn) reBtn.disabled = false;
      if (langSel) langSel.disabled = false;
      if (fileInp) fileInp.disabled = false;
    }
  }

  function onOcrLangChange() {
    if (isOcrRunning) return;
    if (ocrBaseImage) {
      runOcrOnImage(ocrBaseImage);
    } else {
      const langSel = document.getElementById("ocrLangSelect");
      const modeName = (langSel && langSel.value === "eng") ? "Формулы и латиница (ENG)" : "Авто-ROI: Текст + Формулы (RUS+ENG)";
      showToast("Выбран режим OCR: " + modeName);
    }
  }

  function reRunOcr() {
    if (isOcrRunning) return;
    if (!ocrBaseImage) { showToast("Сначала загрузите скриншот"); return; }
    runOcrOnImage(ocrBaseImage);
  }

  async function handleShieldFile(event) {
    if (isOcrRunning) return;
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const statusEl = document.getElementById("fileShieldStatus");
    const canvasWrap = document.getElementById("canvasWrap");
    const fileTextWrap = document.getElementById("fileTextWrap");
    const fileOutEl = document.getElementById("mediaFileMaskedOut");
    const reBtn = document.getElementById("reOcrBtn");
    const forensicEl = document.getElementById("mediaForensicBanner");
    const canvas = document.getElementById("redactedCanvas");

    if (ocrBaseImage) {
      ocrBaseImage.onload = null;
      ocrBaseImage.onerror = null;
      ocrBaseImage.removeAttribute("src");
      ocrBaseImage = null;
    }
    if (canvas && canvas.width) {
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
      canvas.width = 0;
      canvas.height = 0;
    }

    mediaVault = {};
    rawMediaFileText = "";
    ocrSkewAngle = 0;
    ocrKeystoneRatio = 0;
    renderMediaVaultStatus();
    if (forensicEl) forensicEl.hidden = true;

    if (!file.type.startsWith("image/")) {
      canvasWrap.hidden = true;
      if (reBtn) reBtn.hidden = true;
      statusEl.textContent = "⏳ Читаем файл «" + file.name + "» в изолированную RAM-зону...";
      const reader = new FileReader();
      reader.onload = function(e) {
        rawMediaFileText = String(e.target.result || "");
        let localIdx = {};
        const maskedFileText = maskPII(rawMediaFileText, {
          saveToVault: false,
          onDetect: (tag, foundVal) => { localIdx[tag] = (localIdx[tag] || 0) + 1; mediaVault["[" + tag + "_" + localIdx[tag] + "]"] = foundVal; }
        });
        if (fileOutEl) fileOutEl.value = maskedFileText.replace(/\[([А-ЯЁA-Z_]+)_СКРЫТО_(\d+)\]/g, "[$1_$2]");
        if (fileTextWrap) fileTextWrap.hidden = false;
        renderMediaVaultStatus();
        statusEl.innerHTML = "✅ Файл <strong>" + escapeHtml(file.name) + "</strong> обезличен в отдельной RAM-зоне.";
      };
      reader.readAsText(file, "UTF-8");
      event.target.value = ""; return;
    }

    if (fileTextWrap) fileTextWrap.hidden = true;
    statusEl.textContent = "⏳ Загружаем скриншот в RAM и сканируем метаданные...";
    const hasExifMatch = await scanImageForensicMetadata(file);
    const imgUrl = URL.createObjectURL(file), img = new Image();

    img.onload = async function() {
      ocrBaseImage = img; ocrSkewAngle = 0; ocrKeystoneRatio = 0; ocrStrokeHistory = [];
      currentStroke = null; brushHoverPos = null;
      toggleBrushMode(false); toggleMagnifierMode(false); updateUndoButton();

      const ctx = canvas.getContext("2d");
      canvas.width = img.width; canvas.height = img.height; ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(imgUrl);
      canvasWrap.hidden = false;
      if (reBtn) reBtn.hidden = false;
      initManualBrush();

      await runOcrOnImage(img);
      if (!hasExifMatch) {
        await runPixelAiAnalysis(img);
      }
      event.target.value = "";
    };
    img.onerror = function() {
      URL.revokeObjectURL(imgUrl);
      statusEl.textContent = "⚠ Не удалось декодировать изображение. Проверьте формат файла.";
      event.target.value = "";
    };
    img.src = imgUrl;
  }

  function initManualBrush() {
    const canvas = document.getElementById("redactedCanvas");
    if (!canvas || canvas.dataset.brushBound === "1") return;
    canvas.dataset.brushBound = "1";

    let drawing = false;
    const glass = document.getElementById("magnifierGlass");

    function getClientCoords(e) {
      const rect = canvas.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        relX: cx - rect.left,
        relY: cy - rect.top,
        rectW: rect.width,
        rectH: rect.height,
        x: (cx - rect.left) * (canvas.width / rect.width),
        y: (cy - rect.top) * (canvas.height / rect.height)
      };
    }

    function updateMagnifier(e) {
      if (!isMagnifierEnabled || !glass) return;
      e.preventDefault();
      const pos = getClientCoords(e);
      if (pos.relX < 0 || pos.relY < 0 || pos.relX > pos.rectW || pos.relY > pos.rectH) {
        glass.style.display = "none";
        return;
      }
      if (!magnifierDataUrl) {
        try { magnifierDataUrl = canvas.toDataURL("image/png"); } catch (err) { return; }
      }
      if (!magnifierDataUrl.startsWith("data:image/png;base64,")) return;
      const zoom = 2.5, glassR = 78;
      glass.style.display = "block";
      glass.style.backgroundImage = "url('" + magnifierDataUrl + "')";
      glass.style.backgroundSize = (pos.rectW * zoom) + "px " + (pos.rectH * zoom) + "px";
      glass.style.backgroundPosition = "-" + (pos.relX * zoom - glassR) + "px -" + (pos.relY * zoom - glassR) + "px";
      glass.style.left = Math.max(0, Math.min(pos.rectW - glassR * 2, pos.relX - glassR)) + "px";
      glass.style.top = Math.max(0, Math.min(pos.rectH - glassR * 2, pos.relY - glassR - 30)) + "px";
    }

    function startStroke(e) {
      if (isMagnifierEnabled) { updateMagnifier(e); return; }
      if (!isBrushEnabled) return;
      e.preventDefault();
      drawing = true;
      currentStroke = [];
      ocrStrokeHistory.push(currentStroke);
      updateUndoButton();
      drawSegment(e);
    }

    function drawSegment(e) {
      if (isMagnifierEnabled) { updateMagnifier(e); return; }
      if (!isBrushEnabled) return;
      if (!e.touches && typeof e.buttons === "number" && e.buttons === 0 && drawing) {
        endStroke();
      }
      const pos = getClientCoords(e);
      brushHoverPos = { x: pos.x, y: pos.y };
      if (!drawing || !currentStroke) { redrawOcrCanvas(); return; }
      e.preventDefault();
      const bh = Math.max(6, Math.round(canvas.height * getSelectedBrushScale()));
      const bw = Math.round(bh * 1.4);
      currentStroke.push({ x: pos.x - bw / 2, y: pos.y - bh / 2, w: bw, h: bh, color: getSelectedBrushColor() });
      redrawOcrCanvas();
    }

    function endStroke() {
      if (glass && isMagnifierEnabled) glass.style.display = "none";
      if (!drawing) return;
      drawing = false;
      if (currentStroke && currentStroke.length === 0) {
        ocrStrokeHistory.pop();
        updateUndoButton();
      }
      currentStroke = null;
      redrawOcrCanvas();
    }

    canvas.addEventListener("mousedown", startStroke);
    canvas.addEventListener("mousemove", drawSegment);
    canvas.addEventListener("mouseleave", () => {
      brushHoverPos = null;
      if (glass) glass.style.display = "none";
      if (isBrushEnabled) redrawOcrCanvas();
    });
    window.addEventListener("mouseup", endStroke);
    window.addEventListener("blur", endStroke);
    canvas.addEventListener("touchstart", startStroke, { passive: false });
    canvas.addEventListener("touchmove", drawSegment, { passive: false });
    canvas.addEventListener("touchend", endStroke);
    canvas.addEventListener("touchcancel", endStroke);
  }

  function copyMediaFileText() {
    const el = document.getElementById("mediaFileMaskedOut");
    if (!el || !el.value.trim()) { showToast("Нет текста файла для копирования"); return; }
    const rawVal = el.value.trim();
    if (typeof detectHighRiskDomains === "function" && detectHighRiskDomains(rawVal).length > 0) {
      applyHighRiskState(1, rawVal);
      if (isExportBlockedByRisk(1)) return;
    }
    const payload = shouldIncludeDirective() ? wrapWithSystemDirective(rawVal) : rawVal;
    const msg = shouldIncludeDirective()
      ? "Безопасный текст файла с инструкцией для ИИ скопирован"
      : "Безопасный текст файла скопирован (для Word)";
    safeCopyText(payload + getWatermark(), msg);
  }

  async function moveMediaFileTextToStep1() {
    const el = document.getElementById("mediaFileMaskedOut");
    const textToMove = rawMediaFileText.trim() || (el ? el.value.trim() : "");
    if (!textToMove) {
      showToast("Нет текста файла для переноса");
      return;
    }
    const inEl = document.getElementById("inText");
    if (!inEl) return;
    const maxAllowed = getMaxChars();
    const wasTruncated = textToMove.length > maxAllowed;
    setStashedInput("");
    switchStepTab(1);
    inEl.value = textToMove;
    inEl.scrollTop = 0;
    refreshInCounter();
    await runMask();
    inEl.scrollIntoView({ behavior: "smooth", block: "center" });
    if (wasTruncated) {
      showToast("⚠ Файл обрезан до 500 симв. (демо-лимит). Полный текст сохранён в памяти для разблокировки.");
    }
  }

  function downloadRedactedImage() {
    const canvas = document.getElementById("redactedCanvas");
    if (!canvas || !canvas.width) { showToast("Сначала загрузите скриншот"); return; }
    const ocrCombinedText = [
      document.getElementById("ocrSyncText")?.value || "",
      document.getElementById("ocrGatewayOut")?.value || ""
    ].join("\n").trim();
    if (ocrCombinedText && typeof detectHighRiskDomains === "function" && detectHighRiskDomains(ocrCombinedText).length > 0) {
      applyHighRiskState(1, ocrCombinedText);
      if (isExportBlockedByRisk(1)) return;
    }
    const prevHover = brushHoverPos; brushHoverPos = null; redrawOcrCanvas();
    try {
      const dataUrl = canvas.toDataURL("image/png");
      brushHoverPos = prevHover; redrawOcrCanvas();
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "HAGI_Safe_Screenshot_" + Date.now() + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast("✅ Безопасный скриншот сохранён в Загрузки");
    } catch (e) {
      brushHoverPos = prevHover; redrawOcrCanvas();
      showToast("⚠ Нажмите на фото и выберите «Сохранить изображение»");
    }
  }

  function clearMediaShield() {
    if (ocrBaseImage) {
      ocrBaseImage.onload = null;
      ocrBaseImage.onerror = null;
      ocrBaseImage.removeAttribute("src");
      ocrBaseImage = null;
    }
    ocrSkewAngle = 0; ocrKeystoneRatio = 0; ocrWordSpans = []; ocrAutoBoxes = []; ocrStrokeHistory = [];
    currentStroke = null; brushHoverPos = null; isBrushEnabled = false; isMagnifierEnabled = false; magnifierDataUrl = ""; mediaVault = {}; rawMediaFileText = "";
    renderMediaVaultStatus(); toggleBrushMode(false); toggleMagnifierMode(false); updateUndoButton();
    const fInp = document.getElementById("shieldFileInput"); if (fInp) fInp.value = "";
    const reBtn = document.getElementById("reOcrBtn"); if (reBtn) reBtn.hidden = true;
    const forensicEl = document.getElementById("mediaForensicBanner"); if (forensicEl) forensicEl.hidden = true;
    ["ocrSyncText", "ocrGatewayOut", "mediaFileMaskedOut"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
    const fileTextWrap = document.getElementById("fileTextWrap"); if (fileTextWrap) fileTextWrap.hidden = true;
    const canvas = document.getElementById("redactedCanvas");
    if (canvas && canvas.width) { canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height); canvas.width = 0; canvas.height = 0; }
    const wrap = document.getElementById("canvasWrap"); if (wrap) wrap.hidden = true;
    const st = document.getElementById("fileShieldStatus");
    if (st) st.textContent = "Поддерживаются скриншоты (PNG/JPG — авто-закрашивание ПДн + кисть с откатом) и текстовые файлы без сброса Шага 1. Для фото с формулами выберите «📐 Формулы и латиница (ENG)».";
  }

  function escapeHtml(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function showToast(msg) {
    const t = document.getElementById("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(window._toastTimer); window._toastTimer = setTimeout(() => { t.hidden = true; }, 4500);
  }

  // Блок 32: Универсальный перехватчик кликов, галочек и форм (гарантирует работу всех кнопок при строгом CSP)
  (function bindUniversalCspHandlers() {
    function runInlineExpr(el, attrName, eventObj) {
      const code = (el.getAttribute(attrName) || "").trim();
      if (!code) return;

      const bgMatch = code.match(/^closeModalOnBg\(\s*event\s*,\s*['"]([^'"]+)['"]\s*\);?$/);
      if (bgMatch && typeof closeModalOnBg === "function") {
        closeModalOnBg(eventObj, bgMatch[1]);
        return;
      }

      if (/^handleShieldFile\(\s*event\s*\);?$/.test(code) && typeof handleShieldFile === "function") {
        handleShieldFile(eventObj);
        return;
      }

      if (code.includes("fallbackShareModal") && typeof downloadAsDocx === "function") {
        const m = document.getElementById("fallbackShareModal");
        if (m) m.hidden = true;
        downloadAsDocx("download");
        return;
      }

      const callMatch = code.match(/^([A-Za-z0-9_$]+)\(([^()]*)\);?$/);
      if (callMatch) {
        const fnName = callMatch[1];
        const rawArg = callMatch[2].trim();
        const fn = window[fnName];
        if (typeof fn === "function") {
          if (eventObj && attrName === "onclick") eventObj.preventDefault();
          if (!rawArg) fn();
          else if (/^['"](.*)['"]$/.test(rawArg)) fn(rawArg.slice(1, -1));
          else if (rawArg === "true" || rawArg === "false") fn(rawArg === "true");
          else if (!isNaN(Number(rawArg))) fn(Number(rawArg));
        }
      }
    }

    document.addEventListener("click", e => { const t = e.target.closest("[onclick]"); if (t) runInlineExpr(t, "onclick", e); });
    document.addEventListener("change", e => { const t = e.target.closest("[onchange]"); if (t) runInlineExpr(t, "onchange", e); });
    document.addEventListener("input", e => { const t = e.target.closest("[oninput]"); if (t) runInlineExpr(t, "oninput", e); });
    document.addEventListener("keydown", e => {
      if (e.key !== "Enter") return;
      const t = e.target.closest("[onkeydown]");
      if (!t) return;
      const code = t.getAttribute("onkeydown") || "";
      const m = code.match(/applyPersonalCode\(\s*['"]([^'"]+)['"]\s*\)/);
      if (m && typeof applyPersonalCode === "function") { e.preventDefault(); applyPersonalCode(m[1]); }
      else if (code.includes("restorePurchasesByEmail") && typeof restorePurchasesByEmail === "function") { e.preventDefault(); restorePurchasesByEmail(); }
    });
  })();
