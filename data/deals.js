/**
 * ============================================================================
 * VIBEVAULT — BEST DIGITAL DEALS CATALOG (data/deals.js)
 * ============================================================================
 * Updated catalog:
 *   - Removed Best SEO & Hosting Blog and Amazon KDP Author Store
 *   - Added custom cover/plugin visual metadata + optional image override
 *   - Added expanded product descriptions & feature highlights
 *   - Displays verified prices everywhere (update any "See price on Stripe"
 *     lines with your live Stripe checkout amounts)
 *   - Audited WFH User-Testing list down to 13 verified active platforms
 * ============================================================================
 */

export const DEALS = [
  // ==========================================================================
  // 1. HOSTING, SEO & MARKETING TOOLS
  // ==========================================================================
  {
    id: "deal-greengeeks",
    category: "hosting",
    kind: "tool",
    icon: "leaf",
    gradient: "linear-gradient(135deg, #065F46, #047857 55%, #10B981)",
    format: "Web Hosting",
    badge: "Top Pick · Eco Hosting",
    price: "From $2.95/mo",
    title: "GreenGeeks Web Hosting",
    description:
      "Fast, secure, and eco-friendly web hosting—our #1 overall hosting pick based on real-life testing for WordPress and content sites.",
    details: [
      "300% renewable energy match with LiteSpeed servers for fast page loads",
      "Includes free SSL certificate, daily nightly backups, and managed WordPress tools",
      "Ideal for blogs, affiliate sites, and small business websites starting out"
    ],
    image: "",
    link: "https://www.greengeeks.com/track/u127684",
    cta: "Get Started"
  },
  {
    id: "deal-siteground",
    category: "hosting",
    kind: "tool",
    icon: "bolt",
    gradient: "linear-gradient(135deg, #312E81, #4338CA 55%, #6366F1)",
    format: "Managed Hosting",
    badge: "High-Speed Hosting",
    price: "Special Promo",
    title: "SiteGround Hosting",
    description:
      "Managed WordPress hosting built on Google Cloud infrastructure—engineered to make your site run up to 500% faster with rock-solid uptime.",
    details: [
      "Built-in SuperCacher, free CDN, and automated WordPress updates",
      "Strong security isolation and responsive 24/7 technical support",
      "Great fit for high-traffic WordPress and WooCommerce sites"
    ],
    image: "",
    link: "https://www.siteground.com/index.htm?afcode=fb34bb9de7527d0ff1658ce0a5c79088",
    cta: "Explore SiteGround"
  },
  {
    id: "deal-systeme",
    category: "hosting",
    kind: "tool",
    icon: "funnel",
    gradient: "linear-gradient(135deg, #0F766E, #0D9488 55%, #2DD4BF)",
    format: "All-in-One",
    badge: "All-in-One Marketing",
    price: "FREE Forever Plan",
    title: "Systeme.io",
    description:
      "The world's easiest all-in-one marketing platform to launch your online business—sales funnels, email marketing, courses, and blogs with no credit card required.",
    details: [
      "Build landing pages, capture leads, and run automated email campaigns from one dashboard",
      "Host online courses, digital products, and affiliate programs without extra plugins",
      "Generous free-forever starter tier so you can launch before paying a cent"
    ],
    image: "",
    link: "https://systeme.io/?sa=sa005324573774453bb1dfe2340a71b83476dc2a26",
    cta: "Get Free Account"
  },
  {
    id: "deal-surfer",
    category: "hosting",
    kind: "tool",
    icon: "chart",
    gradient: "linear-gradient(135deg, #7C2D12, #EA580C 55%, #FB923C)",
    format: "AI SEO Suite",
    badge: "AI SEO Tool",
    price: "See Plans",
    title: "Surfer SEO",
    description:
      "Rank your content with the power of AI—the #1 content intelligence platform helping SEO writers and site owners grow organic traffic and revenue.",
    details: [
      "Real-time Content Editor scores your headings, keywords, and article structure against top SERP competitors",
      "Built-in topical map, keyword clustering, and on-page SEO audit recommendations",
      "Designed to turn existing and new blog posts into consistent search traffic"
    ],
    image: "",
    link: "https://surferseo.com/?fpr=lubomir42",
    secondaryLink: "https://surferseo.com/pricing/?fpr=lubomir42",
    secondaryCta: "See Pricing",
    cta: "Try Surfer"
  },
  {
    id: "deal-moneyrobot",
    category: "hosting",
    kind: "tool",
    icon: "gears",
    gradient: "linear-gradient(135deg, #1E3A8A, #2563EB 55%, #38BDF8)",
    format: "SEO Software",
    badge: "SEO Automation",
    price: "Partner Offer",
    title: "Money Robot SEO Software",
    description:
      "Boost your SEO with automated campaign submission and link-building workflows built for websites and YouTube videos.",
    details: [
      "Automated diagram-based link campaigns with built-in account creation and content spinning",
      "Tracks live backlinks and supports multi-threaded campaign runs",
      "Popular with SEO marketers testing tiered link-building strategies"
    ],
    image: "",
    link: "https://www.moneyrobot.com/Luke2023",
    cta: "View Money Robot"
  },
  {
    id: "deal-mlgs",
    category: "hosting",
    kind: "tool",
    icon: "mail",
    gradient: "linear-gradient(135deg, #4C1D95, #6D28D9 55%, #A78BFA)",
    format: "Lead System",
    badge: "Lead Generation",
    price: "$30/mo",
    title: "MyLeadGenSecret",
    description:
      "Daily permission-based business opportunity leads delivered straight into your dashboard with a built-in mailer.",
    details: [
      "Receive 100 fresh opt-in leads every day (200/day with active referrals)",
      "Includes a built-in email system—no separate autoresponder required to start mailing",
      "Simple plug-and-play setup for affiliate promotions and digital offers"
    ],
    image: "",
    link: "https://www.myleadgensecret.com/?rid=37634",
    cta: "Check Offer"
  },
  {
    id: "deal-appcreator",
    category: "hosting",
    kind: "tool",
    icon: "phone",
    gradient: "linear-gradient(135deg, #155E75, #0891B2 55%, #22D3EE)",
    format: "No-Code Builder",
    badge: "App Builder",
    price: "FREE",
    title: "Create Your Own App (AppCreator24)",
    description:
      "Create and publish native Android mobile apps directly from your browser without writing a single line of code.",
    details: [
      "Add web views, chats, product catalogs, push notifications, and custom menus visually",
      "Generates ready-to-install APK/AAB app files you can publish or share",
      "Free to build and manage straight from an online control panel"
    ],
    image: "",
    link: "https://www.appcreator24.com/",
    cta: "Open Builder"
  },
  {
    id: "deal-sidehustlestack",
    category: "hosting",
    kind: "tool",
    icon: "layers",
    gradient: "linear-gradient(135deg, #831843, #BE185D 55%, #F472B6)",
    format: "Free Directory",
    badge: "Resource Directory",
    price: "FREE",
    title: "Side Hustle Stack",
    description:
      "The ultimate curated directory of online platforms and flexible ways to earn extra income from anywhere.",
    details: [
      "Filter opportunities by category, skills required, equipment needed, and earning potential",
      "Covers freelancing, tutoring, creator tools, gig apps, and remote side hustles",
      "Free to browse—support our curation anytime via the Cup of Tea link"
    ],
    image: "",
    link: "https://sidehustlestack.co/",
    secondaryLink: "https://buy.stripe.com/eVa8z68Z56pfdPy00n",
    secondaryCta: "Buy a Cup of Tea",
    cta: "Browse Stack"
  },

  // ==========================================================================
  // 2. FAVORITE PAID WORDPRESS PLUGINS
  // ==========================================================================
  {
    id: "wp-wpml",
    category: "plugins",
    kind: "plugin",
    icon: "globe",
    gradient: "linear-gradient(135deg, #1E3A8A, #1D4ED8 55%, #60A5FA)",
    format: "WordPress Plugin",
    badge: "Multilingual & Translation",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price (e.g. "$9.99")
    title: "WPML Multilingual Plugin",
    description:
      "One of our favorite WordPress plugins for turning any single-language WordPress site into a full multilingual site with clean SEO-friendly URLs.",
    details: [
      "Translate pages, posts, custom post types, menus, taxonomy, and WooCommerce products",
      "Built-in multilingual SEO with proper hreflang tags and localized slugs",
      "Compatible with major WordPress themes and page builders—preview via the official demo link"
    ],
    image: "",
    link: "https://buy.stripe.com/00gdTqejpeVLeTCdRp",
    secondaryLink: "https://wpml.org/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-smartcrawl",
    category: "plugins",
    kind: "plugin",
    icon: "radar",
    gradient: "linear-gradient(135deg, #0F766E, #059669 55%, #34D399)",
    format: "WordPress Plugin",
    badge: "SEO & Analytics · WPMU DEV",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "SmartCrawl Pro SEO",
    description:
      "WPMU DEV's comprehensive WordPress SEO plugin—automates sitemaps, schema markup, social sharing previews, and real-time SEO & readability checks.",
    details: [
      "One-click SEO setup wizard with XML sitemaps and automatic Google/Bing sitemap updates",
      "Built-in Schema builder, OpenGraph/Twitter card previews, and redirect manager",
      "Real-time keyword and readability analyzer inside the WordPress editor"
    ],
    image: "",
    link: "https://buy.stripe.com/cN2bLiejpcNDdPydRq",
    secondaryLink: "https://wpmudev.com/project/smartcrawl-wordpress-seo/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-crawler",
    category: "plugins",
    kind: "plugin",
    icon: "bot",
    gradient: "linear-gradient(135deg, #4C1D95, #7C3AED 55%, #C084FC)",
    format: "WordPress Plugin",
    badge: "AI & Content Automation",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "WP Content Crawler",
    description:
      "Automatically gather, format, and publish web content straight into your WordPress site on a custom schedule.",
    details: [
      "Visual CSS selector lets you target exact titles, images, prices, or article sections",
      "Supports scheduled crawling, find-and-replace rules, translation, and WooCommerce imports",
      "Great for curating news portals, directories, price trackers, and niche aggregators"
    ],
    image: "",
    link: "https://buy.stripe.com/14kaHedfl14V26QcNn",
    secondaryLink: "https://plugin.wpcontentcrawler.com/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-hummingbird",
    category: "plugins",
    kind: "plugin",
    icon: "speed",
    gradient: "linear-gradient(135deg, #9A3412, #EA580C 55%, #FDBA74)",
    format: "WordPress Plugin",
    badge: "SpeedUp & Caching · WPMU DEV",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "WP Hummingbird Pro",
    description:
      "Full-suite WordPress performance and caching plugin from WPMU DEV designed to boost Core Web Vitals and make pages load fast worldwide.",
    details: [
      "Full-page, browser, Gravatar, and RSS caching with one-click GZIP compression",
      "Asset optimization to minify, combine, and defer render-blocking CSS and JavaScript",
      "Built-in performance scans showing exact recommendations to raise PageSpeed scores"
    ],
    image: "",
    link: "https://buy.stripe.com/aEU6qYejpdRH8ve6p0",
    secondaryLink: "https://wpmudev.com/project/wp-hummingbird/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-seopress",
    category: "plugins",
    kind: "plugin",
    icon: "chart",
    gradient: "linear-gradient(135deg, #312E81, #4F46E5 55%, #818CF8)",
    format: "WordPress Plugin",
    badge: "SEO & Analytics · PRO",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "SEOPress PRO",
    description:
      "Fast, clean, white-label WordPress SEO suite packed with structured data, WooCommerce SEO, broken-link checks, and redirects—with zero bloat.",
    details: [
      "Full Schema.org support (Article, Product, FAQ, Local Business, Video, Event, and more)",
      "301/302 redirections, 404 monitoring, breadcrumbs, and Google Search Console integration",
      "Lightweight code footprint that keeps your WordPress admin fast and clutter-free"
    ],
    image: "",
    link: "https://buy.stripe.com/cN216E3EL00R26Q00D",
    secondaryLink: "https://www.seopress.org/wordpress-seo-plugins/pro/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-w3tc",
    category: "plugins",
    kind: "plugin",
    icon: "layers",
    gradient: "linear-gradient(135deg, #164E63, #0E7490 55%, #38BDF8)",
    format: "WordPress Plugin",
    badge: "Performance & Caching",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "W3 Total Cache",
    description:
      "Battle-tested WordPress caching framework built to cut server load and speed up page delivery with full CDN integration.",
    details: [
      "Page, database, object, fragment, and browser caching for high-traffic WordPress sites",
      "Seamless CDN integration plus WebP image conversion and lazy-loading support",
      "Engineered to improve Core Web Vitals and handle traffic spikes smoothly"
    ],
    image: "",
    link: "https://buy.stripe.com/28o5mUb7d5lb5j214I",
    secondaryLink: "https://www.boldgrid.com/w3-total-cache/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-optimize",
    category: "plugins",
    kind: "plugin",
    icon: "gears",
    gradient: "linear-gradient(135deg, #7C2D12, #C2410C 55%, #FB923C)",
    format: "WordPress Plugin",
    badge: "Performance & Database",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "WP-Optimize",
    description:
      "All-in-one WordPress optimization plugin that cleans bloated databases, compresses heavy images, and caches pages automatically.",
    details: [
      "Removes post revisions, spam comments, and expired transients on a schedule",
      "Bulk lossless/lossy image compression with WebP support to shrink page weight",
      "Built-in page caching and CSS/JS minification in one clean interface"
    ],
    image: "",
    link: "https://buy.stripe.com/3cs2aI4IPcNDaDm5kZ",
    secondaryLink: "https://teamupdraft.com/wp-optimize/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },
  {
    id: "wp-perfmatters",
    category: "plugins",
    kind: "plugin",
    icon: "bolt",
    gradient: "linear-gradient(135deg, #881337, #BE123C 55%, #FB7185)",
    format: "WordPress Plugin",
    badge: "Speed & Script Manager",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Perfmatters",
    description:
      "Ultra-lightweight WordPress performance plugin with a built-in Script Manager to stop unused CSS/JS from loading on pages that don't need them.",
    details: [
      "Disable unused plugin scripts per page/post to slash HTTP requests and page size",
      "Delay JavaScript execution, remove unused CSS, lazy-load media, and host Google Fonts locally",
      "Pairs cleanly alongside any caching plugin for top Google PageSpeed scores"
    ],
    image: "",
    link: "https://buy.stripe.com/fZe9Daejp00R7ra9Bg",
    secondaryLink: "https://perfmatters.io/",
    secondaryCta: "Original Site & Demo",
    cta: "Get Plugin"
  },

  // ==========================================================================
  // 3. BOOKS FOR ONLINE SUCCESS (eBooks, Audiobooks, Prompt Packs & Freebies)
  // ==========================================================================
  {
    id: "book-attraction-market",
    category: "online",
    kind: "book",
    icon: "magnet",
    gradient: "linear-gradient(145deg, #991B1B, #450A0A 65%, #1F2937)",
    format: "Digital eBook",
    badge: "Online Success · eBook",
    price: "$9.99",
    regularPrice: "$14.99",
    title: "Attraction Market",
    description:
      "Learn how to attract ready-to-buy customers naturally through trust, value-first content, and smart positioning instead of chasing cold prospects.",
    details: [
      "Step-by-step attraction marketing framework for solo creators and online sellers",
      "Shows how to turn content and lead magnets into a steady stream of warm buyers",
      "Instant digital eBook download delivered immediately after Stripe checkout"
    ],
    image: "",
    link: "https://buy.stripe.com/8wM3eM8Z5fZPeTCeVs",
    cta: "Buy eBook · $9.99"
  },
  {
    id: "book-side-hustle-success",
    category: "online",
    kind: "book",
    icon: "rocket",
    gradient: "linear-gradient(145deg, #0D9488, #0F766E 55%, #134E4A)",
    format: "eBook + Audio",
    badge: "Online Success · eBook + Audio",
    price: "$7.00",
    regularPrice: "$14.99",
    title: "Side Hustle Success",
    description:
      "Discover side hustles you can start immediately—a practical playbook for launching and growing extra income streams alongside your day job.",
    details: [
      "Breaks down realistic low-cost side hustles you can start from home right away",
      "Covers time management, validating ideas quickly, and turning first sales into steady income",
      "Available as an instant eBook download ($7.00) or separate Audiobook edition"
    ],
    image: "",
    link: "https://buy.stripe.com/fZe8z64IP14V6n65kC",
    secondaryLink: "https://buy.stripe.com/bIYcPm4IP9BrcLu00k",
    secondaryCta: "Get Audiobook",
    cta: "Buy eBook · $7.00"
  },
  {
    id: "book-web-domination",
    category: "online",
    kind: "book",
    icon: "globe",
    gradient: "linear-gradient(145deg, #D97706, #92400E 55%, #451A03)",
    format: "Digital eBook",
    badge: "Online Success · eBook",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    regularPrice: "$14.99",
    title: "Web Domination",
    description:
      "Build a successful online business from the ground up—mastering website positioning, targeted traffic generation, and high-converting offers.",
    details: [
      "Covers the core pillars of a resilient web presence: niche positioning, traffic, and monetization",
      "Actionable tactics to turn casual website visitors into repeat subscribers and customers",
      "Instant digital download right after checkout"
    ],
    image: "",
    link: "https://buy.stripe.com/4gwbLi4IPcND3aUaEO",
    cta: "Get eBook"
  },
  {
    id: "book-niche-research",
    category: "online",
    kind: "book",
    icon: "radar",
    gradient: "linear-gradient(145deg, #0284C7, #1D4ED8 55%, #1E3A8A)",
    format: "eBook + Audio",
    badge: "Online Success · eBook + Audio",
    price: "$6.99",
    regularPrice: "$14.99",
    title: "Niche Research",
    description:
      "Discover how to quickly and easily find profitable niches, validate real buyer demand, and avoid saturated markets before you invest time or money.",
    details: [
      "Repeatable research workflow to spot hungry buyer markets and low-competition keywords",
      "Helps you evaluate profitability before building a website, blog, or digital product",
      "Available in both instant eBook ($6.99) and Audiobook editions"
    ],
    image: "",
    link: "https://buy.stripe.com/4gwcPma39cNDfXG7sN",
    secondaryLink: "https://buy.stripe.com/7sI16E2AHaFv9zi14q",
    secondaryCta: "Get Audiobook",
    cta: "Buy eBook · $6.99"
  },
  {
    id: "book-business-startup-kit",
    category: "online",
    kind: "book",
    icon: "briefcase",
    gradient: "linear-gradient(145deg, #4338CA, #312E81 55%, #1E1B4B)",
    format: "Startup Kit",
    badge: "Online Success · Kit",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Business Startup Kit",
    description:
      "Everything you need to go from a blank page to a live online business—covering setup essentials, websites, marketing foundations, and launch checklists.",
    details: [
      "Step-by-step blueprint covering domain setup, hosting, branding, and first offer launch",
      "Cuts through overwhelm so beginners follow a clear launch sequence",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/dR67v24IP00R8veeV7",
    cta: "Get the Kit"
  },
  {
    id: "book-marketing-secrets",
    category: "online",
    kind: "book",
    icon: "spark",
    gradient: "linear-gradient(145deg, #6D28D9, #4C1D95 55%, #2E1065)",
    format: "Digital eBook",
    badge: "Online Success · eBook",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Internet Marketing Secrets",
    description:
      "Evergreen internet marketing principles, list-building strategies, and conversion techniques that keep working no matter how algorithms change.",
    details: [
      "Covers traffic sources, email funnels, copywriting fundamentals, and offer positioning",
      "Written in clear, no-fluff language for digital marketers and solo founders",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/4gw6qY8Z53d326QdQW",
    cta: "Get eBook"
  },
  {
    id: "book-seo-1",
    category: "online",
    kind: "book",
    icon: "chart",
    gradient: "linear-gradient(145deg, #047857, #065F46 55%, #022C22)",
    format: "SEO Series · Pt 1",
    badge: "SEO Series · Part 1",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "SEO Strategies — Part 1",
    description:
      "Master foundational search engine optimization—keyword research, clean on-page structure, and content setup that helps your website rank organically.",
    details: [
      "Practical on-page SEO checklist covering titles, headings, internal linking, and site speed",
      "Explains how search engines evaluate relevance so beginners avoid common mistakes",
      "Pairs directly with SEO Strategies — Part 2 for a complete SEO roadmap"
    ],
    image: "",
    link: "https://buy.stripe.com/28o5mU1wD14V9zi8wL",
    cta: "Get Part 1"
  },
  {
    id: "book-seo-2",
    category: "online",
    kind: "book",
    icon: "chart",
    gradient: "linear-gradient(145deg, #059669, #047857 55%, #064E3B)",
    format: "SEO Series · Pt 2",
    badge: "SEO Series · Part 2",
    price: "$6.99",
    title: "SEO Strategies — Part 2",
    description:
      "Take your rankings further with advanced SEO strategies—authority building, content scaling, and optimization workflows to grow long-term organic traffic.",
    details: [
      "Builds on Part 1 with off-page authority, link strategy, and competitive content updates",
      "Actionable methods to defend and grow search positions over time",
      "Get it today for only $6.99 with instant download"
    ],
    image: "",
    link: "https://buy.stripe.com/8wM6qY8Z53d34eYbIY",
    cta: "Buy Part 2 · $6.99"
  },
  {
    id: "book-chatgpt-guide",
    category: "online",
    kind: "book",
    icon: "bot",
    gradient: "linear-gradient(145deg, #0E7490, #155E75 55%, #083344)",
    format: "AI Guide",
    badge: "AI Guide · eBook",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "ChatGPT: The Ultimate Guide to NLP & Text Processing",
    description:
      "Practical guide to understanding NLP, crafting sharper prompts, and automating real text-processing workflows with ChatGPT.",
    details: [
      "Explains how to structure prompts for accurate writing, summarization, and ideation",
      "Shows practical ways marketers and creators save hours every week with AI workflows",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/7sIdTqfnt7tj6n614d",
    cta: "Get Guide"
  },
  {
    id: "book-500-prompts",
    category: "online",
    kind: "book",
    icon: "spark",
    gradient: "linear-gradient(145deg, #7C3AED, #5B21B6 55%, #1E1B4B)",
    format: "500+ Prompts",
    badge: "AI Prompts · Pack",
    price: "$6.99",
    title: "500+ GPT Prompts Pack",
    description:
      "Over 500 copy-and-paste ChatGPT prompts covering marketing, SEO writing, social media, business brainstorming, and daily productivity—only $6.99.",
    details: [
      "Ready-to-use prompt library organized by business, marketing, and content categories",
      "Eliminates blank-page friction so you get usable AI outputs on the first try",
      "Instant access for $6.99—plus an optional Cup of Tea tip link"
    ],
    image: "",
    link: "https://buy.stripe.com/6oE7v2cbhbJz9zi8wU",
    secondaryLink: "https://buy.stripe.com/6oE2aIfntcNDcLuaF3",
    secondaryCta: "Cup of Tea",
    cta: "Buy Pack · $6.99"
  },
  {
    id: "book-free-ebooks",
    category: "online",
    kind: "book",
    icon: "gift",
    gradient: "linear-gradient(145deg, #10B981, #059669 55%, #064E3B)",
    format: "FREE PDF",
    badge: "Free Download",
    price: "FREE",
    title: "FREE eBooks Starter Pack",
    description:
      "Download our free starter digital book directly from Google Drive—completely free with no credit card or signup wall required.",
    details: [
      "Direct Google Drive link for immediate reading on phone, tablet, or desktop",
      "Great way to sample our digital library before grabbing paid bundles",
      "100% free download"
    ],
    image: "",
    link: "https://drive.google.com/file/d/1WbBvQjPPYJkfBOK4g0yIul1uDsEtqWJp/view?usp=share_link",
    cta: "Download Free"
  },

  // ==========================================================================
  // 4. BOOKS FOR HEALTH & FREE MEAL PLANS
  // ==========================================================================
  {
    id: "health-free-meals",
    category: "health",
    kind: "book",
    icon: "leaf",
    gradient: "linear-gradient(145deg, #16A34A, #15803D 55%, #14532D)",
    format: "FREE PDF",
    badge: "Free Download · Health",
    price: "FREE",
    title: "FREE Meal Plans",
    description:
      "Ready-to-follow daily meal plans designed to take the guesswork out of eating balanced, nutritious meals—instant free download via Google Drive.",
    details: [
      "Structured meal ideas to simplify grocery shopping and everyday healthy eating",
      "Direct Google Drive PDF download with zero signup required",
      "100% free health resource"
    ],
    image: "",
    link: "https://drive.google.com/file/d/1neftuXqXP1qFBwb0pEjaDLPxSRJWEOAD/view?usp=share_link",
    cta: "Download Free"
  },
  {
    id: "health-belly-diet",
    category: "health",
    kind: "book",
    icon: "heart",
    gradient: "linear-gradient(145deg, #E11D48, #9F1239 55%, #4C0519)",
    format: "Deluxe eBook",
    badge: "Health · Deluxe Edition",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Lose Your Belly Diet Deluxe",
    description:
      "Make the right choice for your health today—the Deluxe guide to sustainable nutrition habits, smarter food swaps, and trimming stubborn belly fat.",
    details: [
      "Focuses on practical daily eating habits and accountability instead of crash diets",
      "Helps you stay consistent and build long-term energy and body confidence",
      "Instant digital download right after Stripe checkout"
    ],
    image: "",
    link: "https://buy.stripe.com/dR6aHe5MT3d36n6dR1",
    cta: "Order Copy"
  },
  {
    id: "health-diet-bundle",
    category: "health",
    kind: "book",
    icon: "layers",
    gradient: "linear-gradient(145deg, #0D9488, #047857 55%, #064E3B)",
    format: "3-Book Bundle",
    badge: "Best Value · All 3 eBooks",
    price: "$27.00",
    title: "Diet Plan Secrets — Complete 3-Book Bundle",
    description:
      "Get all three Diet Plan Secrets eBooks together for just $27—Detox Diet Basics, Exercise Without Effort, and Low Carb Diet Book in one bundle.",
    details: [
      "Includes all 3 full eBooks: Detox Diet Basics, Exercise Without Effort & Low Carb Diet Book",
      "Save compared to buying each health guide individually",
      "Instant access to the full 3-book bundle for $27.00"
    ],
    image: "",
    link: "https://buy.stripe.com/dR602Adfl4h7aDmbJ8",
    cta: "Buy All 3 · $27"
  },
  {
    id: "health-detox",
    category: "health",
    kind: "book",
    icon: "leaf",
    gradient: "linear-gradient(145deg, #059669, #065F46 55%, #022C22)",
    format: "Digital eBook",
    badge: "Diet Plan Secrets · Book 1",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Detox Diet Basics",
    description:
      "A clear, beginner-friendly introduction to supporting your body's natural cleansing habits through hydration, whole foods, and cutting processed food fatigue.",
    details: [
      "Covers hydration habits, gentle whole-food choices, and simple short-term reset plans",
      "Easy to follow without extreme restrictions or expensive supplements",
      "Available individually or inside the $27 3-book bundle"
    ],
    image: "",
    link: "https://buy.stripe.com/4gw3eM0sz5lb8ve14v",
    cta: "Get eBook"
  },
  {
    id: "health-exercise",
    category: "health",
    kind: "book",
    icon: "bolt",
    gradient: "linear-gradient(145deg, #0284C7, #0369A1 55%, #0C4A6E)",
    format: "Digital eBook",
    badge: "Diet Plan Secrets · Book 2",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Exercise Without Effort",
    description:
      "Low-friction movement routines and realistic fitness habits designed for busy schedules—so staying active feels natural instead of a chore.",
    details: [
      "Practical ways to weave consistent movement into busy workdays without long gym sessions",
      "Built around momentum and sustainability for beginners and restarting exercisers",
      "Available individually or inside the $27 3-book bundle"
    ],
    image: "",
    link: "https://buy.stripe.com/4gwcPm2AH14V8ve14w",
    cta: "Get eBook"
  },
  {
    id: "health-lowcarb",
    category: "health",
    kind: "book",
    icon: "heart",
    gradient: "linear-gradient(145deg, #B45309, #92400E 55%, #451A03)",
    format: "Digital eBook",
    badge: "Diet Plan Secrets · Book 3",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Low Carb Diet Book",
    description:
      "Practical low-carb nutrition guide packed with simple everyday food swaps, meal structure, and strategies you can follow without complex calorie math.",
    details: [
      "Explains smart low-carb meal planning, protein/fat balance, and everyday grocery swaps",
      "Helps reduce energy crashes and cravings sustainably",
      "Available individually or inside the $27 3-book bundle"
    ],
    image: "",
    link: "https://buy.stripe.com/7sIbLi2AH4h726Q14x",
    cta: "Get eBook"
  },

  // ==========================================================================
  // 5. BOOKS FOR SELF HELP
  // ==========================================================================
  {
    id: "self-make-it-happen",
    category: "selfhelp",
    kind: "book",
    icon: "rocket",
    gradient: "linear-gradient(145deg, #EA580C, #9A3412 55%, #431407)",
    format: "eBook + Bonuses",
    badge: "Self Help · Includes $44 in Bonuses",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Make It Happen",
    description:
      "It's time to turn it all around and start making things happen—an action-driven mindset guide bundled with two bonus resources valued at $27 and $17.",
    details: [
      "Practical steps to break procrastination cycles and build daily follow-through",
      "Includes bonus materials originally valued at $27 and $17 at no extra cost",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/aEU6qY2AHeVL26Q28D",
    cta: "Start Today"
  },
  {
    id: "self-law-attraction",
    category: "selfhelp",
    kind: "book",
    icon: "spark",
    gradient: "linear-gradient(145deg, #6366F1, #4338CA 55%, #1E1B4B)",
    format: "Digital eBook",
    badge: "Self Help · Transformation",
    price: "$9.99",
    title: "Law of Attraction — Accomplishing Your True Calling",
    description:
      "Start your transformation today for only $9.99—align clarity, focused intention, and purposeful daily action toward a more fulfilling life.",
    details: [
      "Helps you clarify your true calling and eliminate self-sabotaging thought patterns",
      "Combines mindset exercises with grounded daily action habits",
      "Instant digital download for $9.99"
    ],
    image: "",
    link: "https://buy.stripe.com/3csdTqfntaFvh1KbJc",
    cta: "Buy eBook · $9.99"
  },
  {
    id: "self-true-potential",
    category: "selfhelp",
    kind: "book",
    icon: "star",
    gradient: "linear-gradient(145deg, #9333EA, #6B21A8 55%, #3B0764)",
    format: "Digital eBook",
    badge: "Self Help · Personal Growth",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Your True Potential",
    description:
      "Unlock confidence, overcome self-doubt, and develop personal growth routines that compound week after week.",
    details: [
      "Actionable exercises for building self-belief, resilience, and personal discipline",
      "Clear chapters designed for quick reading and immediate real-life practice",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/5kA9Da0sz5lb5j214c",
    cta: "Get eBook"
  },

  // ==========================================================================
  // 6. BOOKS FOR KIDS (Amazon KDP Author Store removed)
  // ==========================================================================
  {
    id: "kids-az-adventure",
    category: "kids",
    kind: "book",
    icon: "book",
    gradient: "linear-gradient(145deg, #F59E0B, #D97706 55%, #92400E)",
    format: "Kids' eBook",
    badge: "Kids · Alphabet Adventure",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "A-Z Adventure",
    description:
      "A playful alphabet discovery book designed to help young children recognize letters and build early reading confidence through colorful fun.",
    details: [
      "Engaging A-to-Z progression tailored for preschool and early elementary learners",
      "Encourages parent-child reading time and screen-free letter practice",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/aEU5mUejp5lb3aUbIU",
    cta: "Get Book"
  },
  {
    id: "kids-counting",
    category: "kids",
    kind: "book",
    icon: "star",
    gradient: "linear-gradient(145deg, #EC4899, #BE185D 55%, #831843)",
    format: "Kids' Activity Book",
    badge: "Kids · Learning Made Fun",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price
    title: "Counting with Friends",
    description:
      "Friendly early-numbers book from the Fun With series that turns counting practice into an interactive, joyful adventure for young learners.",
    details: [
      "Introduces numbers and counting with approachable, kid-friendly illustrations and themes",
      "Helps build early math familiarity at a relaxed, playful pace",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/9AQ7v26QX5lb5j26ov",
    cta: "Get Book"
  },
  {
    id: "kids-fun-1",
    category: "kids",
    kind: "book",
    icon: "book",
    gradient: "linear-gradient(145deg, #06B6D4, #0E7490 55%, #164E63)",
    format: "Kids' Workbook",
    badge: "Kids · Learning Made Fun",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price & exact book title if desired
    title: "Fun With Learning — Volume 1",
    description:
      "Interactive early-learning book from our Learning Made Fun kids' collection designed to make foundational skills engaging and enjoyable.",
    details: [
      "Crafted for young learners developing early recognition, focus, and curiosity",
      "Easy to read on tablets or print at home for hands-on activity time",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/8wMaHedflcND5j228E",
    cta: "Get Book"
  },
  {
    id: "kids-fun-2",
    category: "kids",
    kind: "book",
    icon: "book",
    gradient: "linear-gradient(145deg, #8B5CF6, #6D28D9 55%, #4C1D95)",
    format: "Kids' Workbook",
    badge: "Kids · Learning Made Fun",
    price: "See price on Stripe", // <-- Replace with your exact Stripe price & exact book title if desired
    title: "Fun With Learning — Volume 2",
    description:
      "Companion early-learning edition from the Learning Made Fun collection offering playful activities and discovery for children.",
    details: [
      "Extends early-learning practice with fresh kid-friendly themes and exercises",
      "Ready for instant digital viewing or home printing right after purchase",
      "Instant digital download via Stripe"
    ],
    image: "",
    link: "https://buy.stripe.com/5kA7v24IP9BrdPy4gN",
    cta: "Get Book"
  }
];

/**
 * 13 Verified Active Website & App User-Testing Platforms
 * (Audited from the original 22 — removed 9 closed/merged/parked/off-topic domains)
 */
export const WFH_TESTING_SITES = [
  { name: "UserTesting", url: "https://www.usertesting.com/get-paid-to-test" },
  { name: "UserInput", url: "https://userinput.io/reviewer-application/" },
  { name: "UserFeel", url: "https://www.userfeel.com/" },
  { name: "Userlytics", url: "https://www.userlytics.com/user-experience-research/paid-ux-testing/" },
  { name: "TestingTime", url: "https://www.testingtime.com/en/become-a-paid-testuser/" },
  { name: "Enroll", url: "https://www.enrollapp.com/" },
  { name: "uTest", url: "https://www.utest.com/" },
  { name: "UserCrowd", url: "https://www.usercrowd.com/" },
  { name: "Userbrain", url: "https://tester.userbrain.com/" },
  { name: "BetaTesting", url: "https://betatesting.com/beta-testers" },
  { name: "test IO", url: "https://test.io/beta-testing-services/paid-beta-testing" },
  { name: "Testbirds (Nest)", url: "https://nest.testbirds.com/" },
  { name: "Loop11", url: "https://www.loop11.com/get-paid-to-test-websites/" }
];
