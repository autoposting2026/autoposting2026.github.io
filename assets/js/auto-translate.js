/**
 * ============================================================================
 * VIBEVAULT — SMART AUTO-TRANSLATE (Browser Language + IP Location + GTranslate)
 * File: assets/js/auto-translate.js
 * ============================================================================
 */
(function () {
  const DEFAULT_LANG = "en";
  const SUPPORTED = ["en", "bg", "es", "de", "fr", "pt", "zh-CN", "hi", "ar", "ja"];

  const COUNTRY_TO_LANG = {
    BG: "bg",
    ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es", VE: "es",
    EC: "es", UY: "es", PY: "es", BO: "es", CR: "es", PA: "es", DO: "es",
    GT: "es", HN: "es", SV: "es", NI: "es", PR: "es",
    DE: "de", AT: "de", LI: "de",
    FR: "fr", MC: "fr",
    PT: "pt", BR: "pt", AO: "pt", MZ: "pt",
    CN: "zh-CN", TW: "zh-CN", HK: "zh-CN", MO: "zh-CN",
    IN: "hi",
    AE: "ar", SA: "ar", EG: "ar", QA: "ar", KW: "ar", BH: "ar",
    OM: "ar", JO: "ar", LB: "ar", MA: "ar", DZ: "ar", TN: "ar", IQ: "ar",
    JP: "ja"
  };

  const MANUAL_KEY = "vv_gt_manual_choice";
  const GEO_CACHE_KEY = "vv_gt_geo_lang";

  function normalizeLang(raw) {
    if (!raw) return null;
    const lower = String(raw).trim().toLowerCase();
    if (lower.startsWith("zh")) return "zh-CN";
    const base = lower.split("-")[0];
    return SUPPORTED.includes(base) ? base : null;
  }

  function getCookie(name) {
    const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return match ? decodeURIComponent(match[1]) : "";
  }

  function setGoogTransCookie(lang) {
    const value = lang && lang !== DEFAULT_LANG ? `/${DEFAULT_LANG}/${lang}` : "";
    const host = window.location.hostname;
    const baseDomain = host.replace(/^www\./i, "");

    if (!value) {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      if (baseDomain && baseDomain.includes(".")) {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${baseDomain}`;
      }
      return;
    }

    document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
    if (baseDomain && baseDomain.includes(".")) {
      document.cookie = `googtrans=${value}; path=/; domain=.${baseDomain}; SameSite=Lax`;
    }
  }

  function getBrowserNonEnglishLang(primaryOnly) {
    const list =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];

    if (primaryOnly) {
      const first = normalizeLang(list[0]);
      return first && first !== DEFAULT_LANG ? first : null;
    }

    for (const tag of list) {
      const match = normalizeLang(tag);
      if (match && match !== DEFAULT_LANG) return match;
    }
    return null;
  }

  async function fetchWithTimeout(url, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      return res;
    } finally {
      clearTimeout(timer);
    }
  }

  async function detectCountryCode() {
    // 1. Try Cloudflare's built-in trace endpoint first (same-origin, fastest)
    try {
      const res = await fetchWithTimeout("/cdn-cgi/trace", 1200);
      if (res.ok) {
        const text = await res.text();
        const match = text.match(/^loc=([A-Z]{2})$/m);
        if (match && match[1]) return match[1];
      }
    } catch {}

    // 2. Fallback to free no-key IP-to-country API (country.is)
    try {
      const res = await fetchWithTimeout("https://api.country.is/", 1800);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.country === "string") {
          return data.country.toUpperCase();
        }
      }
    } catch {}

    return null;
  }

  async function resolveTargetLanguage() {
    // Allow direct testing via ?lang=bg (or ?lang=de, ?lang=es, etc.)
    const urlLang = normalizeLang(new URLSearchParams(window.location.search).get("lang"));
    if (urlLang) {
      setGoogTransCookie(urlLang);
      return urlLang;
    }

    // Respect the visitor's manual selection if they already changed the dropdown
    try {
      if (localStorage.getItem(MANUAL_KEY) === "1") return null;
    } catch {}

    // If a non-English googtrans cookie is already active, let GTranslate use it
    const existing = getCookie("googtrans");
    if (existing && !existing.endsWith("/" + DEFAULT_LANG)) {
      return null;
    }

    // 1. Primary browser language (if non-English)
    const primaryBrowser = getBrowserNonEnglishLang(true);
    if (primaryBrowser) return primaryBrowser;

    // 2. Cached location language from this session
    try {
      const cached = sessionStorage.getItem(GEO_CACHE_KEY);
      if (cached) return cached === DEFAULT_LANG ? null : cached;
    } catch {}

    // 3. IP country lookup (handles English browsers in non-English countries)
    const country = await detectCountryCode();
    if (country && COUNTRY_TO_LANG[country]) {
      const geoLang = COUNTRY_TO_LANG[country];
      try { sessionStorage.setItem(GEO_CACHE_KEY, geoLang); } catch {}
      return geoLang;
    }

    // 4. Secondary browser language fallback (e.g. ["en-US", "bg"])
    const secondaryBrowser = getBrowserNonEnglishLang(false);
    if (secondaryBrowser) {
      try { sessionStorage.setItem(GEO_CACHE_KEY, secondaryBrowser); } catch {}
      return secondaryBrowser;
    }

    try { sessionStorage.setItem(GEO_CACHE_KEY, DEFAULT_LANG); } catch {}
    return null;
  }

  function loadGTranslateWidget() {
    window.gtranslateSettings = {
      default_language: DEFAULT_LANG,
      native_language_names: true,
      detect_browser_language: false,
      languages: SUPPORTED,
      wrapper_selector: ".gtranslate_wrapper"
    };

    const script = document.createElement("script");
    script.src = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";
    script.defer = true;
    document.body.appendChild(script);
  }

  // Remember whenever a human manually chooses a language from the dropdown
  document.addEventListener("change", function (event) {
    const sel = event.target;
    if (sel && sel.matches("select.gt_selector") && event.isTrusted) {
      try { localStorage.setItem(MANUAL_KEY, "1"); } catch {}
      if (sel.value === `${DEFAULT_LANG}|${DEFAULT_LANG}` || sel.value === "") {
        setGoogTransCookie(DEFAULT_LANG);
      }
    }
  });

  async function init() {
    const targetLang = await resolveTargetLanguage();
    if (targetLang && targetLang !== DEFAULT_LANG) {
      setGoogTransCookie(targetLang);
    }
    loadGTranslateWidget();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
