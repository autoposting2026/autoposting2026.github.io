/**
 * ============================================================================
 * VIBEVAULT — CENTRALIZED CATALOG CONFIG (data/products.js)
 * ============================================================================
 */

export const TOOLS = [
  {
    id: "cadence",
    type: "tool",
    category: "ai",
    badge: "Flagship · Pre-Order",
    title: "Cadence",
    description:
      "Calm daily operating rhythm for founders and executives—turning scattered priorities into clear focus without dashboard noise.",
    price: "€24.50",
    link: "/cadence/",
    cta: "Explore Cadence"
  },
  {
    id: "ai-hub",
    type: "tool",
    category: "ai",
    badge: "AI Toolkit",
    title: "VibeVault AI Hub",
    description:
      "Curated AI workflows, prompt templates, and practical productivity boosters ready to plug into your daily routine.",
    price: "Check Prices",
    link: "/AI",
    cta: "Open AI Hub"
  },
  {
    id: "seo-checker",
    type: "tool",
    category: "seo",
    badge: "SEO Utility",
    title: "Quick SEO Checker",
    description:
      "Run fast on-page checks for headings, meta tags, structure, and technical SEO signals right in your browser.",
    price: "FREE",
    link: "/seo-checker",
    cta: "Launch Checker"
  },
  {
    id: "autoseo",
    type: "tool",
    category: "automation",
    badge: "SEO Automation",
    title: "AutoSEO Workflow",
    description:
      "Streamlined automated SEO publishing and content workflow designed to save hours of repetitive manual setup.",
    price: "From €1/day",
    link: "/autoseo/",
    cta: "Open AutoSEO"
  },
  {
    id: "make-blueprint",
    type: "tool",
    category: "automation",
    badge: "Make.com Scenario",
    title: "Make.com Automation Blueprints",
    description:
      "Plug-and-play Make.com workflows connecting content creation, alerts, and publishing—request a custom setup anytime.",
    price: "Custom Quote",
    link: "#contact",
    cta: "Request Blueprint"
  }
];

export const BOOKS = [
  {
    id: "book-attraction-market",
    type: "book",
    category: "book",
    badge: "Digital eBook",
    title: "Attraction Market",
    description:
      "Skip cold pitching and build positioning, content, and offers that pull ready-to-buy customers directly to you.",
    price: "$9.99",
    accent: "linear-gradient(145deg, #991B1B, #450A0A)",
    link: "https://buy.stripe.com/8wM3eM8Z5fZPeTCeVs",
    cta: "Buy · $9.99"
  },
  {
    id: "book-side-hustle-stack",
    type: "book",
    category: "book",
    badge: "Digital eBook",
    title: "Side Hustle Success",
    description:
      "A practical playbook for launching and scaling a profitable side project alongside your day job.",
    price: "$7.00",
    accent: "linear-gradient(145deg, #0D9488, #134E4A)",
    link: "https://buy.stripe.com/fZe8z64IP14V6n65kC",
    cta: "Buy · $7.00"
  },
  {
    id: "book-web-domination",
    type: "book",
    category: "book",
    badge: "Digital eBook",
    title: "Web Domination",
    description:
      "Step-by-step blueprint for building a resilient online business, attracting targeted traffic, and turning clicks into sales.",
    price: "See price on Stripe", // <-- Replace with exact Stripe price
    accent: "linear-gradient(145deg, #D97706, #451A03)",
    link: "https://buy.stripe.com/4gwbLi4IPcND3aUaEO",
    cta: "Get eBook"
  },
  {
    id: "book-niche-research",
    type: "book",
    category: "book",
    badge: "Digital eBook",
    title: "Niche Research",
    description:
      "Discover how to quickly find profitable niches, validate real demand, and pick winning markets before you build.",
    price: "$6.99",
    accent: "linear-gradient(145deg, #0284C7, #1E3A8A)",
    link: "https://buy.stripe.com/4gwcPma39cNDfXG7sN",
    cta: "Buy · $6.99"
  }
];

export const PRODUCTS = [...TOOLS, ...BOOKS];

export const RESOURCES = [
  {
    id: "res-hosting-wp",
    tag: "Hosting & WordPress",
    title: "Best Digital Deals — Hosting & Plugins",
    description:
      "Curated hosting deals (GreenGeeks, SiteGround), Systeme.io, Surfer SEO, and 8 favorite WordPress performance & SEO plugins.",
    highlights: ["Verified Hosting Deals", "8 WordPress Plugins", "SEO Tools"],
    link: "/deals/#hosting",
    cta: "Explore Hosting & Plugins"
  },
  {
    id: "res-health",
    tag: "Health & Nutrition",
    title: "Health Guides & Free Meal Plans",
    description:
      "Download free daily meal plans plus practical nutrition, low-carb, detox, and habit guides.",
    highlights: ["FREE Meal Plans", "Lose Your Belly Diet", "$27 3-Book Bundle"],
    link: "/deals/#health",
    cta: "Browse Health Deals"
  },
  {
    id: "res-self-help",
    tag: "Mindset & Growth",
    title: "Self-Help & Personal Growth",
    description:
      "Focused guides on beating procrastination, building momentum, and aligning daily habits with real goals.",
    highlights: ["Make It Happen", "Law of Attraction ($9.99)", "Your True Potential"],
    link: "/deals/#selfhelp",
    cta: "Browse Self-Help"
  },
  {
    id: "res-kids",
    tag: "Kids' Learning Books",
    title: "Learning Made Fun — Kids' Collection",
    description:
      "Playful alphabet, counting, and early-learning digital workbooks crafted for young readers.",
    highlights: ["A-Z Adventure", "Counting with Friends", "Learning Made Fun"],
    link: "/deals/#kids",
    cta: "Browse Kids' Books"
  }
];
