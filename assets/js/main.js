/**
 * ============================================================================
 * VIBEVAULT — CORE UI RENDERER, SCHEMA & COMPLETE FALLBACK i18n
 * File: assets/js/main.js
 * ============================================================================
 */

import { PRODUCTS, RESOURCES } from "../../data/products.js?v=6";

/* Fills in every missing UI label across all 10 languages */
const EXTRA_UI = {
  en: {
    "cadence.guarantee": "100% refundable before launch",
    "vault.lead": "Lightweight, zero-bloat tools you can open in seconds—filter by category below.",
    "vault.filterAll": "All",
    "vault.filterAI": "AI Tools",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "Automations",
    "contact.badge": "Verified Direct Contact",
    "resources.visitAll": "Open Best Digital Deals →"
  },
  bg: {
    "cadence.guarantee": "100% възстановяване преди старта",
    "vault.lead": "Леки и бързи инструменти без излишни табла — филтрирайте по категория по-долу.",
    "vault.filterAll": "Всички",
    "vault.filterAI": "AI инструменти",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "Автоматизации",
    "contact.badge": "Потвърден директен контакт",
    "resources.visitAll": "Отвори Best Digital Deals →"
  },
  es: {
    "cadence.guarantee": "100% reembolsable antes del lanzamiento",
    "vault.lead": "Herramientas ligeras que abres en segundos: filtra por categoría abajo.",
    "vault.filterAll": "Todo",
    "vault.filterAI": "Herramientas IA",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "Automatizaciones",
    "contact.badge": "Contacto directo verificado",
    "resources.visitAll": "Abrir Best Digital Deals →"
  },
  de: {
    "cadence.guarantee": "100 % erstattungsfähig vor dem Start",
    "vault.lead": "Schlanke, sofort nutzbare Tools — unten nach Kategorie filtern.",
    "vault.filterAll": "Alle",
    "vault.filterAI": "KI-Tools",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "Automationen",
    "contact.badge": "Verifizierter Direktkontakt",
    "resources.visitAll": "Best Digital Deals öffnen →"
  },
  fr: {
    "cadence.guarantee": "100 % remboursable avant le lancement",
    "vault.lead": "Des outils légers utilisables en quelques secondes — filtrez par catégorie ci-dessous.",
    "vault.filterAll": "Tout",
    "vault.filterAI": "Outils IA",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "Automatisations",
    "contact.badge": "Contact direct vérifié",
    "resources.visitAll": "Ouvrir Best Digital Deals →"
  },
  pt: {
    "cadence.guarantee": "100% reembolsável antes do lançamento",
    "vault.lead": "Ferramentas leves que abrem em segundos — filtre por categoria abaixo.",
    "vault.filterAll": "Tudo",
    "vault.filterAI": "Ferramentas de IA",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "Automações",
    "contact.badge": "Contato direto verificado",
    "resources.visitAll": "Abrir Best Digital Deals →"
  },
  zh: {
    "cadence.guarantee": "上线前支持 100% 全额退款",
    "vault.lead": "轻量、即开即用的实用工具——在下方按分类筛选。",
    "vault.filterAll": "全部",
    "vault.filterAI": "AI 工具",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "自动化",
    "contact.badge": "已验证直接联系",
    "resources.visitAll": "打开 Best Digital Deals →"
  },
  hi: {
    "cadence.guarantee": "लॉन्च से पहले 100% रिफंडेबल",
    "vault.lead": "हल्के और तेज़ टूल्स जिन्हें आप सेकंडों में खोल सकते हैं — नीचे श्रेणी से फ़िल्टर करें।",
    "vault.filterAll": "सभी",
    "vault.filterAI": "AI टूल्स",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "ऑटोमेशन",
    "contact.badge": "सत्यापित सीधा संपर्क",
    "resources.visitAll": "Best Digital Deals खोलें →"
  },
  ar: {
    "cadence.guarantee": "قابل للاسترداد بنسبة 100% قبل الإطلاق",
    "vault.lead": "أدوات خفيفة وسريعة تفتح خلال ثوانٍ — صفِّ حسب الفئة أدناه.",
    "vault.filterAll": "الكل",
    "vault.filterAI": "أدوات الذكاء الاصطناعي",
    "vault.filterSEO": "سيو SEO",
    "vault.filterAutomation": "الأتمتة",
    "contact.badge": "تواصل مباشر موثّق",
    "resources.visitAll": "فتح Best Digital Deals ←"
  },
  ja: {
    "cadence.guarantee": "リリース前は100%返金保証",
    "vault.lead": "数秒で使える軽量ツール集 — 下のカテゴリから絞り込めます。",
    "vault.filterAll": "すべて",
    "vault.filterAI": "AIツール",
    "vault.filterSEO": "SEO",
    "vault.filterAutomation": "自動化",
    "contact.badge": "認証済みダイレクト連絡先",
    "resources.visitAll": "Best Digital Deals を開く →"
  }
};

/* Complete Bulgarian + multilingual fallback translations for cards */
const CARD_TR = {
  bg: {
    cadence: {
      badge: "Флагман · Предварителна поръчка",
      title: "Cadence",
      description: "Спокоен дневен ритъм и LinkedIn публикации, които звучат точно като вас — без излишни табла.",
      price: "Ранен достъп",
      cta: "Разгледай Cadence"
    },
    "ai-hub": {
      badge: "AI инструменти",
      title: "VibeVault AI Hub",
      description: "Подбрани AI процеси, шаблони за промптове и практични помощници за ежедневната ви работа.",
      price: "Виж цени",
      cta: "Отвори AI Hub"
    },
    "Deep SEO Analyzer": {
      badge: "SEO инструмент",
      title: "Бърз SEO анализатор",
      description: "Мигновена проверка на заглавия, мета тагове, структура и технически SEO сигнали директно в браузъра.",
      price: "Безплатен инструмент",
      cta: "Стартирай проверката"
    },
    autoseo: {
      badge: "SEO автоматизация",
      title: "AutoSEO Workflow",
      description: "Автоматизиран процес за SEO публикуване и съдържание, който спестява часове ръчна работа.",
      price: "Активен инструмент",
      cta: "Отвори AutoSEO"
    },
    "make-blueprint": {
      badge: "Make.com сценарии",
      title: "Make.com шаблони за автоматизация",
      description: "Готови Make.com сценарии за съдържание, известия и публикуване — заявете индивидуална настройка по всяко време.",
      price: "По заявка / Шаблон",
      cta: "Заяви шаблон"
    },
    "book-attraction-market": {
      badge: "Дигитална книга",
      title: "Attraction Market",
      description: "Спрете студените оферти и изградете позициониране и съдържание, което само привлича клиенти.",
      price: "$9.99",
      cta: "Вземи книгата"
    },
    "book-side-hustle-stack": {
      badge: "Дигитална книга",
      title: "Side Hustle Success",
      description: "Практически наръчник за стартиране и развиване на доходоносен страничен проект успоредно с работата ви.",
      price: "$7.00",
      cta: "Вземи книгата"
    },
    "book-web-domination": {
      badge: "Дигитална книга",
      title: "Web Domination",
      description: "План стъпка по стъпка за устойчив онлайн бизнес, таргетиран трафик и повече продажби.",
      price: "Мигновено изтегляне",
      cta: "Вземи книгата"
    },
    "book-niche-research": {
      badge: "Дигитална книга",
      title: "Niche Research",
      description: "Научете как бързо да намирате печеливши ниши и да валидирате реално търсене преди старта.",
      price: "$6.99",
      cta: "Вземи книгата"
    },
    "res-hosting-wp": {
      tag: "Хостинг и WordPress",
      title: "Best Digital Deals — Хостинг и плъгини",
      description: "Подбрани хостинг оферти (GreenGeeks, SiteGround), Systeme.io, Surfer SEO и любими WordPress плъгини.",
      highlights: ["Проверени хостинг оферти", "8 WordPress плъгина", "SEO инструменти"],
      cta: "Виж хостинг и плъгини"
    },
    "res-health": {
      tag: "Здраве и хранене",
      title: "Книги за здраве и безплатни менюта",
      description: "Изтеглете безплатни дневни хранителни планове и практични ръководства за диети и навици.",
      highlights: ["БЕЗПЛАТНИ менюта", "Lose Your Belly Diet", "Пакет от 3 книги"],
      cta: "Разгледай здраве"
    },
    "res-self-help": {
      tag: "Развитие и мотивация",
      title: "Самопомощ и личностно развитие",
      description: "Фокусирани книги за преодоляване на отлагането и изграждане на ежедневни навици за успех.",
      highlights: ["Make It Happen", "Law of Attraction", "Your True Potential"],
      cta: "Разгледай самопомощ"
    },
    "res-kids": {
      tag: "Amazon KDP и деца",
      title: "Детски книги и Inkwell Press",
      description: "Забавни книжки с букви и числа за деца плюс пълния каталог на Inkwell Press в Amazon KDP.",
      highlights: ["Amazon KDP магазин", "A-Z Adventure", "Counting with Friends"],
      cta: "Разгледай детски и KDP"
    }
  }
};

let activeFilter = "all";
let currentLang = "en";

function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resolveLang() {
  const fromDoc = (document.documentElement.lang || "").toLowerCase().split("-")[0];
  if (fromDoc && fromDoc !== "en") return fromDoc;
  if (window.__VIBEVAULT_LANG__) return window.__VIBEVAULT_LANG__;
  try {
    const saved = localStorage.getItem("vv_lang");
    if (saved) return saved;
  } catch {}
  return fromDoc || "en";
}

function getLocalized(item) {
  const fromI18n = item.translations?.[currentLang] || {};
  const fromPatch = CARD_TR?.[currentLang]?.[item.id] || {};
  return { ...item, ...fromPatch, ...fromI18n };
}

function isExternalUrl(url = "") {
  return /^https?:\/\//i.test(url);
}

function applyExtraUI() {
  const dict = EXTRA_UI[currentLang] || EXTRA_UI.en;
  Object.entries(dict).forEach(([key, text]) => {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => {
      el.textContent = text;
    });
  });
}

function initTiltElements(selector) {
  if (typeof window.VanillaTilt === "undefined") return;
  if (!window.matchMedia("(hover: hover)").matches) return;
  const nodes = document.querySelectorAll(selector);
  if (nodes.length > 0) {
    window.VanillaTilt.init(nodes, {
      max: 6,
      speed: 400,
      glare: true,
      "max-glare": 0.12
    });
  }
}

function renderVaultGrid() {
  const grid = document.getElementById("vault-grid");
  if (!grid) return;

  const tools = PRODUCTS.filter((item) => item.type !== "book");
  const visible =
    activeFilter === "all"
      ? tools
      : tools.filter((item) => item.category === activeFilter);

  grid.innerHTML = visible
    .map((item) => {
      const copy = getLocalized(item);
      const badgeClass =
        item.category === "automation"
          ? "badge-automation"
          : item.category === "seo"
          ? "badge-emerald"
          : "badge-ai";
      const externalAttrs = isExternalUrl(item.link)
        ? 'target="_blank" rel="noopener noreferrer"'
        : "";
      const arrow = isExternalUrl(item.link) ? "↗" : "→";

      return `
        <article class="vault-card">
          <div>
            <span class="card-badge ${badgeClass}">${escapeHTML(copy.badge || item.category)}</span>
            <h3 class="card-title">${escapeHTML(copy.title)}</h3>
            <p class="card-desc">${escapeHTML(copy.description)}</p>
          </div>
          <div class="card-footer">
            <span class="card-price">${escapeHTML(copy.price || "")}</span>
            <a href="${escapeHTML(item.link)}" ${externalAttrs} class="btn btn-primary btn-sm">
              ${escapeHTML(copy.cta || "Open")} <span aria-hidden="true">${arrow}</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  initTiltElements(".vault-card");
}

function renderBookshelf() {
  const grid = document.getElementById("books-grid");
  if (!grid) return;

  const books = PRODUCTS.filter((item) => item.type === "book");

  grid.innerHTML = books
    .map((item) => {
      const copy = getLocalized(item);
      const bg = item.accent || "linear-gradient(145deg, #4338CA, #1E1B4B)";

      return `
        <article class="book-item">
          <div class="book-stage">
            <div class="book-3d">
              <div class="book-spine" style="background: ${escapeHTML(bg)};"></div>
              <div class="book-pages"></div>
              <div class="book-cover" style="background: ${escapeHTML(bg)};">
                <span class="book-cover-badge">${escapeHTML(copy.badge || "eBook")}</span>
                <h3 class="book-cover-title">${escapeHTML(copy.title)}</h3>
                <span class="book-cover-brand">VibeVault</span>
              </div>
            </div>
          </div>
          <div class="book-meta">
            <h3 class="card-title">${escapeHTML(copy.title)}</h3>
            <p class="card-desc">${escapeHTML(copy.description)}</p>
            <div class="card-footer">
              <span class="card-price">${escapeHTML(copy.price || "Instant Download")}</span>
              <a href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                ${escapeHTML(copy.cta || "Get eBook")} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderResources() {
  const grid = document.getElementById("resources-grid");
  if (!grid) return;

  grid.innerHTML = RESOURCES.map((item) => {
    const copy = getLocalized(item);
    const highlights = Array.isArray(copy.highlights)
      ? copy.highlights
      : item.highlights || [];
    const externalAttrs = isExternalUrl(item.link)
      ? 'target="_blank" rel="noopener noreferrer"'
      : "";
    const arrow = isExternalUrl(item.link) ? "↗" : "→";

    return `
      <article class="resource-card">
        <div>
          <span class="card-badge badge-emerald">${escapeHTML(copy.tag || "")}</span>
          <h3 class="card-title">${escapeHTML(copy.title)}</h3>
          <p class="card-desc">${escapeHTML(copy.description)}</p>
          <ul class="resource-tags">
            ${highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
          </ul>
        </div>
        <div class="card-footer">
          <a href="${escapeHTML(item.link)}" ${externalAttrs} class="btn btn-primary btn-sm">
            ${escapeHTML(copy.cta || "Explore")} <span aria-hidden="true">${arrow}</span>
          </a>
        </div>
      </article>
    `;
  }).join("");

  initTiltElements(".resource-card");
}

function renderAll() {
  applyExtraUI();
  renderVaultGrid();
  renderBookshelf();
  renderResources();
}

function injectCatalogSchema() {
  if (document.getElementById("vv-catalog-schema")) return;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "VibeVault",
        url: "https://vibevaultco.com/",
        areaServed: "Worldwide",
        location: { "@type": "Country", name: "Bulgaria" }
      },
      ...PRODUCTS.map((item) => ({
        "@type": item.type === "book" ? "Book" : "SoftwareApplication",
        name: item.title,
        description: item.description,
        url: item.link.startsWith("/")
          ? `https://vibevaultco.com${item.link}`
          : item.link
      }))
    ]
  };
  const script = document.createElement("script");
  script.id = "vv-catalog-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

function bindUIEvents() {
  document.querySelectorAll("#vault .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      document.querySelectorAll("#vault .filter-pill").forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      renderVaultGrid();
    });
  });

  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const opening = mobileNav.hidden;
      mobileNav.hidden = !opening;
      navToggle.setAttribute("aria-expanded", String(opening));
    });
    mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        mobileNav.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  window.addEventListener("vibevault:langchange", (event) => {
    currentLang = event.detail?.lang || resolveLang();
    renderAll();
  });

  /* Backup observer so main.js never misses i18n.js updates regardless of load order */
  new MutationObserver(() => {
    const nextLang = resolveLang();
    if (nextLang !== currentLang) {
      currentLang = nextLang;
      renderAll();
    } else {
      applyExtraUI();
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
}

function bootMain() {
  currentLang = resolveLang();
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  bindUIEvents();
  renderAll();
  injectCatalogSchema();
  initTiltElements(".cadence-card, #contact-pass");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootMain);
} else {
  bootMain();
}
