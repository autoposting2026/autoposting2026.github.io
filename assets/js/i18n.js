import {
  SUPPORTED_LANGUAGES,
  UI_TRANSLATIONS,
  PRODUCT_TRANSLATIONS
} from "../../data/translations.js";
import { RESOURCE_TRANSLATIONS } from "../../data/site-translations.js";
import { PRODUCTS, RESOURCES } from "../../data/products.js";

const STORAGE_KEY = "vv_lang";
const DEFAULT_LANG = "en";
const SUPPORTED_CODES = new Set(SUPPORTED_LANGUAGES.map((language) => language.code));
let activeLang = DEFAULT_LANG;

function hydrateTranslations() {
  PRODUCTS.forEach((product) => {
    const extras = PRODUCT_TRANSLATIONS[product.id];
    if (!extras) return;
    product.translations ||= {};
    Object.entries(extras).forEach(([lang, copy]) => {
      if (!product.translations[lang]) product.translations[lang] = copy;
    });
  });

  RESOURCES.forEach((resource) => {
    const extras = RESOURCE_TRANSLATIONS[resource.id];
    if (!extras) return;
    resource.translations ||= {};
    Object.entries(extras).forEach(([lang, copy]) => {
      if (!resource.translations[lang]) resource.translations[lang] = copy;
    });
  });
}

function normalizeLangCode(rawTag = "") {
  const base = String(rawTag).toLowerCase().trim().split("-")[0];
  return SUPPORTED_CODES.has(base) ? base : null;
}

function readSavedLanguage() {
  try {
    return normalizeLangCode(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function saveLanguageChoice(langCode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, langCode);
  } catch {
    // Ignore storage restrictions in strict private browsing modes.
  }
}

function detectInitialLanguage() {
  const urlLang = normalizeLangCode(new URLSearchParams(window.location.search).get("lang"));
  if (urlLang) return urlLang;

  const saved = readSavedLanguage();
  if (saved) return saved;

  const browserLanguages = Array.isArray(navigator.languages)
    ? navigator.languages
    : [];
  const candidates = [...browserLanguages, navigator.language, DEFAULT_LANG].filter(Boolean);
  for (const tag of candidates) {
    const matched = normalizeLangCode(tag);
    if (matched) return matched;
  }
  return DEFAULT_LANG;
}

function lookupKey(dict, path) {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), dict);
}

function t(key, lang = activeLang) {
  const localized = lookupKey(UI_TRANSLATIONS[lang], key);
  if (typeof localized === "string") return localized;
  const fallback = lookupKey(UI_TRANSLATIONS[DEFAULT_LANG], key);
  return typeof fallback === "string" ? fallback : "";
}

function applyLanguage(langCode, { persist = false } = {}) {
  const resolved = normalizeLangCode(langCode) || DEFAULT_LANG;
  const meta = SUPPORTED_LANGUAGES.find((language) => language.code === resolved) || SUPPORTED_LANGUAGES[0];

  activeLang = resolved;
  window.__VIBEVAULT_LANG__ = resolved;
  if (persist) saveLanguageChoice(resolved);

  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;

  const localizedTitle = t("meta.title", resolved);
  if (localizedTitle) document.title = localizedTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  const localizedDesc = t("meta.description", resolved);
  if (metaDesc && localizedDesc) metaDesc.setAttribute("content", localizedDesc);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = t(element.getAttribute("data-i18n"), resolved);
    if (text) element.textContent = text;
  });

  const copyBtn = document.getElementById("contact-copy-btn");
  if (copyBtn) copyBtn.dataset.copiedLabel = t("contact.copiedBtn", resolved) || "Copied ✓";
  const currentCodeEl = document.getElementById("current-lang-code");
  if (currentCodeEl) currentCodeEl.textContent = meta.short;
  document.querySelectorAll(".lang-option").forEach((option) => {
    option.setAttribute("aria-selected", String(option.dataset.lang === resolved));
  });

  window.dispatchEvent(new CustomEvent("vibevault:langchange", {
    detail: { lang: resolved, dir: meta.dir }
  }));
}

function initLanguageSwitcher() {
  const switcher = document.getElementById("lang-switcher");
  const toggleBtn = document.getElementById("lang-toggle");
  const menu = document.getElementById("lang-menu");
  if (!switcher || !toggleBtn || !menu) return;

  menu.innerHTML = SUPPORTED_LANGUAGES.map((lang) => `
    <li role="none">
      <button type="button" class="lang-option" role="option" data-lang="${lang.code}"
        aria-selected="${lang.code === activeLang}">
        <span class="lang-native">${lang.name}</span>
        <span class="lang-tag">${lang.short}</span>
      </button>
    </li>
  `).join("");

  function openMenu() {
    menu.hidden = false;
    toggleBtn.setAttribute("aria-expanded", "true");
    switcher.classList.add("is-open");
  }
  function closeMenu({ focusToggle = false } = {}) {
    menu.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
    switcher.classList.remove("is-open");
    if (focusToggle) toggleBtn.focus();
  }

  toggleBtn.addEventListener("click", () => menu.hidden ? openMenu() : closeMenu());
  menu.addEventListener("click", (event) => {
    const option = event.target.closest(".lang-option");
    if (!option) return;
    applyLanguage(option.dataset.lang, { persist: true });
    closeMenu({ focusToggle: true });
  });
  document.addEventListener("click", (event) => {
    if (!menu.hidden && !switcher.contains(event.target)) closeMenu();
  });
  switcher.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      event.preventDefault();
      closeMenu({ focusToggle: true });
      return;
    }
    if (menu.hidden) return;
    const options = Array.from(menu.querySelectorAll(".lang-option"));
    const currentIdx = options.indexOf(document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      options[(currentIdx + 1) % options.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      options[(currentIdx - 1 + options.length) % options.length]?.focus();
    }
  });
}

function bootI18n() {
  hydrateTranslations();
  activeLang = detectInitialLanguage();
  initLanguageSwitcher();
  applyLanguage(activeLang, { persist: false });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootI18n, { once: true });
} else {
  bootI18n();
}
