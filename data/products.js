/**
 * ============================================================================
 * VIBEVAULT PRODUCT & RESOURCE CATALOG (data/products.js)
 * ============================================================================
 * Edit ONLY this file on GitHub to add, update, or remove products, books,
 * and Best SEO & Hosting resource collections.
 * ============================================================================
 */

export const PRODUCTS = [
  // --------------------------------------------------------------------------
  // AI TOOLS (Hosted directly on vibevaultco.com)
  // --------------------------------------------------------------------------
  {
    id: "cadence",
    category: "ai-tool",
    badge: "Cohort #1 Pre-Order",
    image: "",
    price: "€24.50 / mo",
    link: "/cadence/",
    external: false,
    translations: {
      en: {
        title: "Cadence",
        description:
          "AI LinkedIn posts that actually sound like you. Built for fractional executives and boutique consultants using a Brand Voice Memory Engine.",
        cta: "Reserve Spot"
      }
    }
  },
  {
    id: "autoseo",
    category: "ai-tool",
    badge: "AI Autopilot",
    image: "",
    price: "€1 / day",
    link: "/autoseo/",
    external: false,
    translations: {
      en: {
        title: "AutoSEO",
        description:
          "Writes, optimizes, and publishes SEO articles straight to WordPress—built to get your site found on both Google and ChatGPT without agency retainers.",
        cta: "Open AutoSEO"
      }
    }
  },
  {
    id: "seo-checker",
    category: "ai-tool",
    badge: "Free Tool",
    image: "",
    price: "Free",
    link: "/seo-checker",
    external: false,
    translations: {
      en: {
        title: "SEO Checker",
        description:
          "Spot broken tags, thin metadata, and quick on-page wins in seconds before you hit publish.",
        cta: "Run a Check"
      }
    }
  },
  {
    id: "ai-hub",
    category: "ai-tool",
    badge: "AI Suite",
    image: "",
    price: "Check Prices",
    link: "/AI",
    external: false,
    translations: {
      en: {
        title: "VibeVault AI Tools",
        description:
          "A growing collection of focused AI tools built to handle writing, planning, and everyday business workflows.",
        cta: "Check Prices"
      }
    }
  },

  // --------------------------------------------------------------------------
  // MAKE.COM AUTOMATIONS
  // --------------------------------------------------------------------------
  {
    id: "make-blueprint-starter",
    category: "automation",
    badge: "Make.com",
    image: "",
    price: "Coming Soon",
    link: "#contact",
    external: false,
    translations: {
      en: {
        title: "Custom Make.com Blueprints",
        description:
          "Plug-and-play Make.com scenarios for content publishing, lead routing, and daily ops. Replace this entry with your first live Stripe blueprint link anytime.",
        cta: "Request a Workflow"
      }
    }
  },

  // --------------------------------------------------------------------------
  // DIGITAL BOOKS (Books for Online Success — Direct Stripe Checkouts)
  // --------------------------------------------------------------------------
  {
    id: "book-attraction-market",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "indigo",
    image: "",
    price: "Instant Download",
    link: "https://buy.stripe.com/8wM3eM8Z5fZPeTCeVs",
    external: true,
    translations: {
      en: {
        title: "Attraction Market",
        subtitle: "Pull the right buyers in naturally",
        description:
          "Skip cold pitching and spammy DMs. This guide walks through building content, offers, and positioning that bring ready-to-buy customers straight to your site.",
        cta: "Get the Guide"
      }
    }
  },
  {
    id: "book-side-hustle-stack",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "mint",
    image: "",
    price: "Instant Download",
    link: "https://buy.stripe.com/fZe8z64IP14V6n65kC",
    external: true,
    translations: {
      en: {
        title: "Side Hustle Stack",
        subtitle: "Tools & habits that actually ship",
        description:
          "A realistic playbook for launching a lean online project on evenings and weekends—covering the exact software stack, hosting setup, and time-saving routines.",
        cta: "Get the Guide"
      }
    }
  },
  {
    id: "book-niche-research",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "amber",
    image: "",
    price: "Instant Download",
    link: "https://buy.stripe.com/4gwcPma39cNDfXG7sN",
    external: true,
    translations: {
      en: {
        title: "Niche Research",
        subtitle: "Find demand before you build",
        description:
          "Stop guessing what people will pay for. Learn a repeatable, step-by-step way to validate search demand, spot weak competitors, and pick profitable topics.",
        cta: "Get the Guide"
      }
    }
  },
  {
    id: "book-business-startup-kit",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "violet",
    image: "",
    price: "Instant Download",
    link: "https://buy.stripe.com/dR67v24IP00R8veeV7",
    external: true,
    translations: {
      en: {
        title: "Business Startup Kit",
        subtitle: "From rough idea to live storefront",
        description:
          "Everything you need to go from a blank page to a working online business—domains, fast hosting, SEO basics, payment links, and your first launch checklist.",
        cta: "Get the Kit"
      }
    }
  }
];

/**
 * ============================================================================
 * BEST SEO & HOSTING HUB COLLECTIONS (sites.google.com/view/bestseoandhosting/)
 * ============================================================================
 */
export const RESOURCES = [
  {
    id: "res-hosting-wp",
    tag: "Hosting & WordPress",
    title: "Best SEO, WordPress & Hosting Deals",
    description:
      "Curated hosting offers (including GreenGeeks), WordPress setup guides, and blog posts built to help you launch fast without overpaying.",
    highlights: ["Verified Hosting Deals", "WordPress Guides", "SEO Blog"],
    link: "https://sites.google.com/view/bestseoandhosting/",
    cta: "Visit Hub"
  },
  {
    id: "res-health",
    tag: "Books for Health",
    title: "Health & Nutrition Guides",
    description:
      "Practical eating plans and straightforward fitness books—including free meal plans you can start using right away.",
    highlights: ["FREE Meal Plans", "Lose Your Belly Diet", "Diet Plan Secrets"],
    link: "https://sites.google.com/view/bestseoandhosting/",
    cta: "Explore Health Books"
  },
  {
    id: "res-self-help",
    tag: "Books for Self Help",
    title: "Mindset & Personal Growth",
    description:
      "Actionable reads focused on clarity, daily momentum, and following through on the goals you keep putting off.",
    highlights: ["Make It Happen", "Law of Attraction", "Your True Potential"],
    link: "https://sites.google.com/view/bestseoandhosting/",
    cta: "Explore Self Help"
  },
  {
    id: "res-kids",
    tag: "Books for Kids · Amazon KDP",
    title: "Kids' Learning & Activity Books",
    description:
      "Playful early-learning books published for young readers and families looking for screen-free fun.",
    highlights: ["Amazon KDP", "Learning made Fun", "A-Z Adventure"],
    link: "https://sites.google.com/view/bestseoandhosting/",
    cta: "Explore Kids Books"
  }
];
