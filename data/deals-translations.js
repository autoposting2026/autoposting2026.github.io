/**
 * ============================================================================
 * VIBEVAULT — BEST DIGITAL DEALS TRANSLATIONS (data/deals-translations.js)
 * ============================================================================
 * Complete Bulgarian (bg) translations for all 42 deals + automatic 9-language
 * translation for badges, prices, and buttons across es, de, fr, pt, zh, hi, ar, ja.
 * ============================================================================
 */

import { DEALS } from "./deals.js";

const BG_DEALS = {
  "deal-greengeeks": {
    badge: "Топ избор · Еко хостинг",
    price: "Специална оферта",
    title: "GreenGeeks Web Hosting",
    description: "Бърз, сигурен и екологичен уеб хостинг — нашият №1 избор след реални тестове за WordPress и контентни сайтове.",
    cta: "Започни сега"
  },
  "deal-siteground": {
    badge: "Високоскоростен хостинг",
    price: "До 500% по-бърз",
    title: "SiteGround Hosting",
    description: "Управляван WordPress хостинг, създаден за висока скорост, стабилен ъптайм и лесно разрастване.",
    cta: "Виж SiteGround"
  },
  "deal-systeme": {
    badge: "Всичко в едно маркетинг",
    price: "Безплатен завинаги",
    title: "Systeme.io",
    description: "Фунии, имейл маркетинг, курсове и сайт на едно място — започнете безплатно без кредитна карта.",
    cta: "Вземи безплатен акаунт"
  },
  "deal-surfer": {
    badge: "AI SEO инструмент",
    price: "Виж плановете",
    title: "Surfer SEO",
    description: "AI платформа за SEO оптимизация на съдържание, която помага на статиите ви да се класират по-високо в Google.",
    cta: "Изпробвай Surfer",
    secondaryCta: "Виж цени"
  },
  "deal-moneyrobot": {
    badge: "SEO автоматизация",
    price: "Партньорска оферта",
    title: "Money Robot SEO Software",
    description: "Софтуер за автоматизирани SEO кампании и изграждане на линкове за по-добра онлайн видимост.",
    cta: "Виж Money Robot"
  },
  "deal-mlgs": {
    badge: "Генериране на лийдове",
    price: "Дневни лийдове",
    title: "MyLeadGenSecret",
    description: "Система за ежедневни opt-in лийдове с вграден инструмент за имейл кампании за афилиейт маркетинг.",
    cta: "Виж офертата"
  },
  "deal-appcreator": {
    badge: "Създаване на приложения",
    price: "Безплатен инструмент",
    title: "Създай свое приложение (AppCreator24)",
    description: "Създавайте и публикувайте мобилни приложения без да пишете код от нулата.",
    cta: "Отвори инструмента"
  },
  "deal-sidehustlestack": {
    badge: "Каталог с ресурси",
    price: "Безплатен каталог",
    title: "Side Hustle Stack",
    description: "Подбран каталог от платформи и гъвкави начини за допълнителен онлайн доход.",
    cta: "Разгледай каталога",
    secondaryCta: "Почерпи чаша чай"
  },
  "deal-blog": {
    badge: "SEO и хостинг блог",
    price: "Безплатни статии",
    title: "Best SEO & Hosting Blog",
    description: "Практически статии, съвети за хостинг и SEO ръководства в нашия блог.",
    cta: "Чети блога"
  },
  "wp-wpml": {
    badge: "Многоезичност · WP плъгин",
    price: "Мигновен достъп",
    title: "WPML Multilingual Plugin",
    description: "Превърнете всеки WordPress сайт в многоезичен с управление на преводи и SEO-приятелски URL адреси.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-smartcrawl": {
    badge: "SEO и анализи · WP плъгин",
    price: "Мигновен достъп",
    title: "SmartCrawl Pro SEO",
    description: "Автоматизиран WordPress SEO пакет от WPMU DEV с карти на сайта, schema и проверки за четимост.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-crawler": {
    badge: "AI и автоматизация · WP плъгин",
    price: "Мигновен достъп",
    title: "WP Content Crawler",
    description: "Автоматично събиране и организиране на уеб съдържание директно във вашия WordPress сайт по график.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-hummingbird": {
    badge: "Скорост и кеширане · WP плъгин",
    price: "Мигновен достъп",
    title: "WP Hummingbird Pro",
    description: "Пълно кеширане на страници, оптимизация на ресурси и Core Web Vitals за по-бърз WordPress.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-seopress": {
    badge: "SEO пакет · WP плъгин",
    price: "Мигновен достъп",
    title: "SEOPress PRO",
    description: "Бърз и лек WordPress SEO плъгин със структурирани данни, WooCommerce SEO и пренасочвания.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-w3tc": {
    badge: "Кеширане · WP плъгин",
    price: "Мигновен достъп",
    title: "W3 Total Cache",
    description: "Професионално кеширане на страници, обекти и бази данни с CDN интеграция за натоварени сайтове.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-optimize": {
    badge: "Оптимизация · WP плъгин",
    price: "Мигновен достъп",
    title: "WP-Optimize",
    description: "Всичко в едно инструмент за компресия на изображения, почистване на база данни и кеширане.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "wp-perfmatters": {
    badge: "Управление на скриптове · WP плъгин",
    price: "Мигновен достъп",
    title: "Perfmatters",
    description: "Изключете ненужните WordPress скриптове по страници и намалете заявките за максимален PageSpeed резултат.",
    cta: "Вземи плъгина",
    secondaryCta: "Официално демо"
  },
  "book-attraction-market": {
    badge: "Онлайн успех · Е-книга",
    price: "Мигновено изтегляне",
    title: "Attraction Market",
    description: "Спрете студените продажби и изградете позициониране и съдържание, което само привлича клиенти.",
    cta: "Вземи е-книгата"
  },
  "book-side-hustle-success": {
    badge: "Онлайн успех · Е-книга + Аудио",
    price: "Мигновено изтегляне",
    title: "Side Hustle Success",
    description: "Практическо ръководство за печеливш страничен проект успоредно с основната ви работа — налично и като аудиокнига.",
    cta: "Вземи е-книгата",
    secondaryCta: "Вземи аудиокнига"
  },
  "book-web-domination": {
    badge: "Онлайн успех · Е-книга",
    price: "Мигновено изтегляне",
    title: "Web Domination",
    description: "План стъпка по стъпка за изграждане на устойчив онлайн бизнес, таргетиран трафик и продажби.",
    cta: "Вземи е-книгата"
  },
  "book-niche-research": {
    badge: "Онлайн успех · Е-книга + Аудио",
    price: "Мигновено изтегляне",
    title: "Niche Research",
    description: "Открийте как бързо да намирате печеливши ниши и да проверявате реалното търсене преди старта.",
    cta: "Вземи е-книгата",
    secondaryCta: "Вземи аудиокнига"
  },
  "book-business-startup-kit": {
    badge: "Онлайн успех · Комплект",
    price: "Мигновено изтегляне",
    title: "Business Startup Kit",
    description: "От празна страница до работещ онлайн магазин — домейни, хостинг, SEO основи и списъци за старт.",
    cta: "Вземи комплекта"
  },
  "book-marketing-secrets": {
    badge: "Онлайн успех · Е-книга",
    price: "Мигновено изтегляне",
    title: "Internet Marketing Secrets",
    description: "Ключови принципи на дигиталния маркетинг, фунии и конверсии, които работят независимо от алгоритмите.",
    cta: "Вземи е-книгата"
  },
  "book-seo-1": {
    badge: "SEO поредица · Част 1",
    price: "Мигновено изтегляне",
    title: "SEO Strategies — Част 1",
    description: "Основни on-page SEO техники, ключови думи и структура на сайта за по-добро класиране.",
    cta: "Вземи Част 1"
  },
  "book-seo-2": {
    badge: "SEO поредица · Част 2",
    price: "$6.99",
    title: "SEO Strategies — Част 2",
    description: "Напреднали тактики за класиране, авторитет и оптимизация за дългосрочен органичен трафик.",
    cta: "Вземи Част 2"
  },
  "book-chatgpt-guide": {
    badge: "AI наръчник · Е-книга",
    price: "Мигновено изтегляне",
    title: "ChatGPT: Пълно ръководство за NLP и текст",
    description: "Практическо обяснение как да пишете промптове, автоматизирате текстове и получавате по-точни резултати.",
    cta: "Вземи наръчника"
  },
  "book-500-prompts": {
    badge: "AI промптове · Пакет",
    price: "$6.99",
    title: "Пакет с 500+ GPT промпта",
    description: "Над 500 готови ChatGPT промпта за маркетинг, създаване на съдържание, продуктивност и онлайн бизнес.",
    cta: "Вземи 500+ промпта",
    secondaryCta: "Почерпи чаша чай"
  },
  "book-free-ebooks": {
    badge: "Безплатно изтегляне",
    price: "БЕЗПЛАТНО",
    title: "Стартов пакет безплатни е-книги",
    description: "Изтеглете безплатната ни стартова дигитална книга директно от Google Drive — без регистрация.",
    cta: "Изтегли безплатно"
  },
  "health-free-meals": {
    badge: "Безплатно · Здраве",
    price: "БЕЗПЛАТНО",
    title: "БЕЗПЛАТНИ хранителни планове",
    description: "Готови дневни хранителни планове за балансирано хранене без колебания — мигновено безплатно PDF изтегляне.",
    cta: "Изтегли безплатно"
  },
  "health-belly-diet": {
    badge: "Здраве · Deluxe е-книга",
    price: "Мигновено изтегляне",
    title: "Lose Your Belly Diet Deluxe",
    description: "Ясно ръководство за хранене и устойчиви навици за намаляване на коремните мазнини.",
    cta: "Поръчай копие"
  },
  "health-diet-bundle": {
    badge: "Най-добра стойност · 3 книги",
    price: "$27 (Всички 3 книги)",
    title: "Diet Plan Secrets — Пълен пакет от 3 книги",
    description: "Вземете Detox Diet Basics, Exercise Without Effort и Low Carb Diet Book заедно с отстъпка.",
    cta: "Вземи 3-те ($27)"
  },
  "health-detox": {
    badge: "Diet Plan Secrets · Е-книга",
    price: "Мигновено изтегляне",
    title: "Detox Diet Basics",
    description: "Лек и ясен план за рестарт на хранителните навици и премахване на умората от преработени храни.",
    cta: "Вземи е-книгата"
  },
  "health-exercise": {
    badge: "Diet Plan Secrets · Е-книга",
    price: "Мигновено изтегляне",
    title: "Exercise Without Effort",
    description: "Лесни за следване двигателни рутини, които се вписват дори в най-натоварените работни дни.",
    cta: "Вземи е-книгата"
  },
  "health-lowcarb": {
    badge: "Diet Plan Secrets · Е-книга",
    price: "Мигновено изтегляне",
    title: "Low Carb Diet Book",
    description: "Практични нисковъглехидратни заместители и структура на храненията без сложно броене.",
    cta: "Вземи е-книгата"
  },
  "self-make-it-happen": {
    badge: "Самопомощ · Бонус пакет",
    price: "Специална оферта",
    title: "Make It Happen",
    description: "Превърнете отлагането в действие с практическо ръководство за нагласа и включени бонус ресурси.",
    cta: "Започни днес"
  },
  "self-law-attraction": {
    badge: "Самопомощ · Е-книга",
    price: "$9.99",
    title: "Law of Attraction — Вашето истинско призвание",
    description: "Съчетайте фокус, ежедневни навици и ясни цели, за да постигате значими лични и професионални резултати.",
    cta: "Вземи е-книгата ($9.99)"
  },
  "self-true-potential": {
    badge: "Самопомощ · Е-книга",
    price: "Мигновено изтегляне",
    title: "Your True Potential",
    description: "Преодолейте съмненията и изградете практична увереност, която расте всяка седмица.",
    cta: "Вземи е-книгата"
  },
  "kids-kdp-store": {
    badge: "Amazon KDP · Авторски магазин",
    price: "Хартиени и Kindle",
    title: "Inkwell Press в Amazon KDP",
    description: "Разгледайте пълния каталог от печатни и Kindle книги на Inkwell Press директно в Amazon.",
    cta: "Посети Amazon магазина"
  },
  "kids-az-adventure": {
    badge: "Деца · Дигитална книжка",
    price: "Мигновено изтегляне",
    title: "A-Z Adventure",
    description: "Забавна приключенска книжка с азбуката, създадена да помогне на малките читатели да учат буквите с усмивка.",
    cta: "Вземи книжката"
  },
  "kids-counting": {
    badge: "Деца · Учене чрез игра",
    price: "Мигновено изтегляне",
    title: "Counting with Friends",
    description: "Приятелска книжка със задачи за броене, която превръща ученето на числата в игра без екрани.",
    cta: "Вземи книжката"
  },
  "kids-fun-1": {
    badge: "Деца · Учене чрез игра",
    price: "Мигновено изтегляне",
    title: "Learning Made Fun — Издание 1",
    description: "Занимателна образователна книжка от поредицата Fun With за най-малките.",
    cta: "Вземи книжката"
  },
  "kids-fun-2": {
    badge: "Деца · Учене чрез игра",
    price: "Мигновено изтегляне",
    title: "Learning Made Fun — Издание 2",
    description: "Допълнително заглавие от колекцията Fun With за ранно обучение чрез игра.",
    cta: "Вземи книжката"
  }
};

/* Common prices & CTAs translated across all other 8 languages */
const PHRASES = {
  es: {
    "Special Deal": "Oferta especial", "Free Forever Plan": "Gratis para siempre", "Instant Access": "Acceso inmediato",
    "Instant Download": "Descarga inmediata", "FREE": "GRATIS", "Get Started": "Empezar", "Get Plugin": "Obtener plugin",
    "Official Demo": "Demo oficial", "Get eBook": "Obtener eBook", "Get Audiobook": "Audiolibro", "Download Free": "Descargar gratis",
    "Get Book": "Obtener libro", "Visit Amazon Store": "Ver en Amazon"
  },
  de: {
    "Special Deal": "Sonderangebot", "Free Forever Plan": "Dauerhaft kostenlos", "Instant Access": "Sofortzugriff",
    "Instant Download": "Sofort-Download", "FREE": "GRATIS", "Get Started": "Jetzt starten", "Get Plugin": "Plugin holen",
    "Official Demo": "Offizielle Demo", "Get eBook": "E-Book holen", "Get Audiobook": "Hörbuch", "Download Free": "Gratis herunterladen",
    "Get Book": "Buch holen", "Visit Amazon Store": "Amazon-Shop öffnen"
  },
  fr: {
    "Special Deal": "Offre spéciale", "Free Forever Plan": "Gratuit à vie", "Instant Access": "Accès immédiat",
    "Instant Download": "Téléchargement immédiat", "FREE": "GRATUIT", "Get Started": "Commencer", "Get Plugin": "Obtenir le plugin",
    "Official Demo": "Démo officielle", "Get eBook": "Obtenir l'eBook", "Get Audiobook": "Livre audio", "Download Free": "Télécharger gratuitement",
    "Get Book": "Obtenir le livre", "Visit Amazon Store": "Voir sur Amazon"
  },
  pt: {
    "Special Deal": "Oferta especial", "Free Forever Plan": "Grátis para sempre", "Instant Access": "Acesso imediato",
    "Instant Download": "Download imediato", "FREE": "GRÁTIS", "Get Started": "Começar", "Get Plugin": "Obter plugin",
    "Official Demo": "Demo oficial", "Get eBook": "Obter eBook", "Get Audiobook": "Audiolivro", "Download Free": "Baixar grátis",
    "Get Book": "Obter livro", "Visit Amazon Store": "Visitar loja Amazon"
  },
  zh: {
    "Special Deal": "特惠方案", "Free Forever Plan": "永久免费版", "Instant Access": "即时获取",
    "Instant Download": "立即下载", "FREE": "免费", "Get Started": "立即开始", "Get Plugin": "获取插件",
    "Official Demo": "官方演示", "Get eBook": "获取电子书", "Get Audiobook": "获取有声书", "Download Free": "免费下载",
    "Get Book": "获取图书", "Visit Amazon Store": "访问 Amazon 商店"
  },
  hi: {
    "Special Deal": "विशेष ऑफर", "Free Forever Plan": "हमेशा के लिए मुफ्त", "Instant Access": "तुरंत एक्सेस",
    "Instant Download": "तुरंत डाउनलोड", "FREE": "मुफ्त", "Get Started": "शुरू करें", "Get Plugin": "प्लगइन लें",
    "Official Demo": "आधिकारिक डेमो", "Get eBook": "ई-बुक लें", "Get Audiobook": "ऑडियोबुक", "Download Free": "मुफ्त डाउनलोड",
    "Get Book": "किताब लें", "Visit Amazon Store": "Amazon स्टोर देखें"
  },
  ar: {
    "Special Deal": "عرض خاص", "Free Forever Plan": "مجاني للأبد", "Instant Access": "وصول فوري",
    "Instant Download": "تحميل فوري", "FREE": "مجاني", "Get Started": "ابدأ الآن", "Get Plugin": "احصل على الإضافة",
    "Official Demo": "العرض الرسمي", "Get eBook": "احصل على الكتاب", "Get Audiobook": "الكتاب الصوتي", "Download Free": "تحميل مجاني",
    "Get Book": "احصل على الكتاب", "Visit Amazon Store": "زيارة متجر أمازون"
  },
  ja: {
    "Special Deal": "特別オファー", "Free Forever Plan": "ずっと無料", "Instant Access": "即時アクセス",
    "Instant Download": "即時ダウンロード", "FREE": "無料", "Get Started": "今すぐ始める", "Get Plugin": "プラグインを入手",
    "Official Demo": "公式デモ", "Get eBook": "電子書籍を入手", "Get Audiobook": "オーディオブック", "Download Free": "無料ダウンロード",
    "Get Book": "本を入手", "Visit Amazon Store": "Amazonストアを見る"
  }
};

export const DEALS_TRANSLATIONS = {};

DEALS.forEach((item) => {
  const entry = {};
  if (BG_DEALS[item.id]) entry.bg = BG_DEALS[item.id];

  Object.entries(PHRASES).forEach(([lang, map]) => {
    const loc = {};
    if (map[item.price]) loc.price = map[item.price];
    if (map[item.cta]) loc.cta = map[item.cta];
    if (item.secondaryCta && map[item.secondaryCta]) {
      loc.secondaryCta = map[item.secondaryCta];
    }
    if (Object.keys(loc).length > 0) entry[lang] = loc;
  });

  DEALS_TRANSLATIONS[item.id] = entry;
});
