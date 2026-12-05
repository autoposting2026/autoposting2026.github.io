/**
 * ============================================================================
 * VIBEVAULT — CORE UI RENDERER & SCHEMA ENGINE (assets/js/main.js)
 * ============================================================================
 */

import { PRODUCTS, RESOURCES } from "../data/products.js?v=5";

let activeFilter = "all";
let currentLang = window.__VIBEVAULT_LANG__ || document.documentElement.lang || "en";

function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLocalized(item) {
  const tr = item.translations?.[currentLang] || {};
  return { ...item, ...tr };
}

function isExternalUrl(url = "") {
  return /^https?:\/\//i.test(url);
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
    currentLang = event.detail?.lang || "en";
    renderVaultGrid();
    renderBookshelf();
    renderResources();
  });
}

function bootMain() {
  currentLang = window.__VIBEVAULT_LANG__ || document.documentElement.lang || currentLang;
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  bindUIEvents();
  renderVaultGrid();
  renderBookshelf();
  renderResources();
  injectCatalogSchema();
  initTiltElements(".cadence-card, #contact-pass");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootMain);
} else {
  bootMain();
}
