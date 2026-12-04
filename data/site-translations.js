import { UI_TRANSLATIONS, PRODUCT_TRANSLATIONS } from "./translations.js";

const additions = {
  en: {
    nav: { cadence: "Cadence", resources: "Best Digital Deals", about: "About" },
    hero: { scrollCue: "Scroll to explore the 3D vault" },
    cadence: {
      ribbon: "Founding Member Pre-Order · Limited to 20 Executives (14 left) · 100% refundable before launch",
      kicker: "FOR FRACTIONAL EXECUTIVES & BOUTIQUE CONSULTANTS · COHORT #1",
      title: "Cadence — AI LinkedIn posts that actually sound like you.",
      lead: "Stop spending hours fighting ChatGPT to strip out generic LinkedIn-speak. Our Brand Voice Memory Engine studies your past posts and memos so every draft reads like you wrote it yourself.",
      price: "€24.50",
      priceSub: "Locked for life · 50% off €49/mo",
      cta: "Reserve Founding Spot"
    },
    resources: {
      kicker: "Partner Site & Full Catalog",
      title: "Best Digital Deals & More Books",
      lead: "Looking for verified WordPress hosting deals, SEO articles, or my wider collection of health, self-help, and kids' books? Everything on my companion resource site is linked below.",
      cta: "Open Best Digital Deals"
    },
    about: {
      kicker: "About Me",
      title: "Built by one person who got tired of overcomplicated tools.",
      lead: "Hi—I'm the solo creator behind VibeVault, working out of Bulgaria. Almost everything on this site started the same way: I ran into a repetitive problem, got frustrated with bloated software, and built a cleaner version for myself.",
      body: "That's how tools like AutoSEO, Cadence, and my Make.com automations came to life—and why I also publish straightforward guides covering practical online operations.",
      location: "Location", locationValue: "Bulgaria (EU)", focus: "Focus", focusValue: "AI Tools, SEO & Make.com", support: "Support", supportValue: "Direct human replies by email"
    }
  },
  es: {
    nav: { cadence: "Cadence", resources: "Mejores ofertas digitales", about: "Acerca de" },
    hero: { scrollCue: "Desplázate para explorar la bóveda 3D" },
    cadence: {
      ribbon: "Preventa para miembros fundadores · Solo 20 ejecutivos (quedan 14) · Reembolso del 100 % antes del lanzamiento",
      kicker: "PARA DIRECTIVOS FRACCIONALES Y CONSULTORES BOUTIQUE · GRUPO #1",
      title: "Cadence — publicaciones de LinkedIn con tu voz auténtica.",
      lead: "Deja de perder horas intentando que ChatGPT elimine el tono genérico de LinkedIn. Nuestro motor de memoria de voz de marca estudia tus publicaciones y notas para que cada borrador suene como si lo hubieras escrito tú.",
      price: "€24,50", priceSub: "Precio fijo de por vida · 50 % menos que €49/mes", cta: "Reservar plaza fundadora"
    },
    resources: { kicker: "Sitio asociado y catálogo completo", title: "Mejores ofertas digitales y más libros", lead: "¿Buscas ofertas verificadas de hosting WordPress, artículos SEO o mi colección de libros de salud, desarrollo personal e infantiles? Aquí tienes todo lo que enlazo desde mi sitio de recursos asociado.", cta: "Ver las mejores ofertas digitales" },
    about: { kicker: "Sobre mí", title: "Creado por una persona cansada de las herramientas demasiado complicadas.", lead: "Hola: soy el creador independiente de VibeVault y trabajo desde Bulgaria. Casi todo lo que hay en este sitio nació igual: encontré un problema repetitivo, me cansé del software inflado y creé una alternativa más sencilla para mí.", body: "Así nacieron AutoSEO, Cadence y mis automatizaciones de Make.com; también publico guías claras sobre cómo gestionar proyectos online.", location: "Ubicación", locationValue: "Bulgaria (UE)", focus: "Enfoque", focusValue: "Herramientas de IA, SEO y Make.com", support: "Atención", supportValue: "Respuestas personales por correo" }
  },
  zh: {
    nav: { cadence: "Cadence", resources: "精选数字优惠", about: "关于" },
    hero: { scrollCue: "向下滚动，探索 3D 工具库" },
    cadence: { ribbon: "创始会员预售 · 仅限 20 位高管（剩余 14 位）· 上线前可全额退款", kicker: "面向兼职高管与精品顾问 · 第 1 期", title: "Cadence — 写出真正像你本人的 LinkedIn 内容。", lead: "别再花数小时让 ChatGPT 去掉千篇一律的 LinkedIn 腔。品牌语音记忆引擎会学习你过去的帖子和备忘录，让每份草稿都像出自你手。", price: "€24.50", priceSub: "终身锁定价格 · 比 €49/月优惠 50%", cta: "预留创始名额" },
    resources: { kicker: "合作网站与完整目录", title: "精选数字优惠与更多书籍", lead: "寻找经过验证的 WordPress 主机优惠、SEO 文章，或健康、自我成长和儿童读物？这里汇集了合作资源网站上的全部内容。", cta: "查看精选数字优惠" },
    about: { kicker: "关于我", title: "由一位厌倦复杂工具的独立创作者打造。", lead: "你好，我是 VibeVault 的独立创作者，常驻保加利亚。这个网站上的大多数内容都源于同一个过程：遇到重复问题、受够臃肿软件，然后为自己打造更简洁的工具。", body: "AutoSEO、Cadence 和我的 Make.com 自动化因此诞生；我也分享实用的线上运营指南。", location: "所在地", locationValue: "保加利亚（欧盟）", focus: "专注领域", focusValue: "AI 工具、SEO 与 Make.com", support: "支持", supportValue: "通过邮件由真人直接回复" }
  },
  hi: {
    nav: { cadence: "Cadence", resources: "बेहतरीन डिजिटल डील्स", about: "मेरे बारे में" },
    hero: { scrollCue: "3D वॉल्ट देखने के लिए नीचे स्क्रॉल करें" },
    cadence: { ribbon: "संस्थापक सदस्य प्री-ऑर्डर · केवल 20 अधिकारियों के लिए (14 शेष) · लॉन्च से पहले 100% रिफंड", kicker: "फ्रैक्शनल अधिकारियों और बुटीक सलाहकारों के लिए · समूह #1", title: "Cadence — LinkedIn पोस्ट जो सचमुच आपकी आवाज़ में हों।", lead: "ChatGPT से सामान्य LinkedIn भाषा हटवाने में घंटे बर्बाद न करें। हमारा Brand Voice Memory Engine आपकी पुरानी पोस्ट और नोट्स से सीखता है, ताकि हर ड्राफ्ट ऐसा लगे जैसे आपने खुद लिखा हो।", price: "€24.50", priceSub: "जीवनभर तय कीमत · €49/माह से 50% कम", cta: "संस्थापक स्थान आरक्षित करें" },
    resources: { kicker: "साझेदार साइट और पूरी सूची", title: "बेहतरीन डिजिटल डील्स और और किताबें", lead: "सत्यापित WordPress होस्टिंग ऑफ़र, SEO लेख या स्वास्थ्य, आत्म-विकास और बच्चों की किताबें खोज रहे हैं? साझेदार संसाधन साइट की सभी चीज़ें यहाँ दी गई हैं।", cta: "बेहतरीन डिजिटल डील्स देखें" },
    about: { kicker: "मेरे बारे में", title: "जटिल टूल्स से ऊबे एक व्यक्ति द्वारा बनाया गया।", lead: "नमस्ते—मैं VibeVault का अकेला निर्माता हूँ और बुल्गारिया से काम करता हूँ। इस साइट की लगभग हर चीज़ एक ही तरह शुरू हुई: बार-बार आने वाली समस्या मिली, भारी-भरकम सॉफ़्टवेयर से परेशानी हुई और मैंने अपने लिए सरल विकल्प बनाया।", body: "इसी तरह AutoSEO, Cadence और मेरे Make.com ऑटोमेशन बने; मैं ऑनलाइन कामकाज के लिए सरल गाइड भी प्रकाशित करता हूँ।", location: "स्थान", locationValue: "बुल्गारिया (EU)", focus: "ध्यान", focusValue: "AI टूल्स, SEO और Make.com", support: "सहायता", supportValue: "ईमेल पर सीधे मानवीय जवाब" }
  },
  ar: {
    nav: { cadence: "Cadence", resources: "أفضل العروض الرقمية", about: "من نحن" },
    hero: { scrollCue: "مرّر لاستكشاف الخزنة ثلاثية الأبعاد" },
    cadence: { ribbon: "طلب مسبق للأعضاء المؤسسين · 20 مديراً فقط (14 متاحاً) · استرداد كامل قبل الإطلاق", kicker: "للمديرين الجزئيين والاستشاريين المتخصصين · الدفعة الأولى", title: "Cadence — منشورات LinkedIn بصوتك الحقيقي.", lead: "توقف عن إضاعة الساعات في محاولة إزالة الأسلوب العام من ChatGPT. يتعلم محرك ذاكرة صوت العلامة من منشوراتك ومذكراتك السابقة لتبدو كل مسودة وكأنك كتبتها بنفسك.", price: "€24.50", priceSub: "سعر ثابت مدى الحياة · خصم 50% من €49 شهرياً", cta: "احجز مقعد العضو المؤسس" },
    resources: { kicker: "موقع شريك وفهرس كامل", title: "أفضل العروض الرقمية والمزيد من الكتب", lead: "هل تبحث عن عروض استضافة WordPress موثوقة أو مقالات SEO أو مجموعتي من كتب الصحة وتطوير الذات والأطفال؟ ستجد أدناه كل ما في موقع الموارد الشريك.", cta: "استكشف أفضل العروض الرقمية" },
    about: { kicker: "نبذة عني", title: "أنشأه شخص واحد سئم الأدوات المعقدة.", lead: "مرحباً، أنا المبدع المستقل وراء VibeVault وأعمل من بلغاريا. بدأت معظم محتويات هذا الموقع بالطريقة نفسها: واجهت مشكلة متكررة، سئمت البرامج المتضخمة، وبنيت لنفسي بديلاً أبسط.", body: "هكذا ظهرت AutoSEO وCadence وأتمتة Make.com، ولهذا أنشر أيضاً أدلة واضحة لإدارة الأعمال عبر الإنترنت.", location: "الموقع", locationValue: "بلغاريا (الاتحاد الأوروبي)", focus: "مجالات التركيز", focusValue: "أدوات الذكاء الاصطناعي وSEO وMake.com", support: "الدعم", supportValue: "ردود مباشرة من شخص عبر البريد" }
  },
  fr: {
    nav: { cadence: "Cadence", resources: "Meilleures offres numériques", about: "À propos" },
    hero: { scrollCue: "Faites défiler pour explorer le coffre 3D" },
    cadence: { ribbon: "Précommande membre fondateur · 20 dirigeants maximum (14 places) · Remboursable à 100 % avant le lancement", kicker: "POUR DIRIGEANTS À TEMPS PARTAGÉ ET CONSULTANTS INDÉPENDANTS · GROUPE #1", title: "Cadence — des posts LinkedIn qui vous ressemblent vraiment.", lead: "Ne passez plus des heures à demander à ChatGPT de supprimer le ton LinkedIn générique. Notre moteur de mémoire vocale apprend de vos anciens posts et notes pour que chaque brouillon vous ressemble.", price: "24,50 €", priceSub: "Tarif garanti à vie · 50 % de réduction sur 49 €/mois", cta: "Réserver ma place fondatrice" },
    resources: { kicker: "Site partenaire et catalogue complet", title: "Meilleures offres numériques et autres livres", lead: "Vous cherchez des offres d'hébergement WordPress vérifiées, des articles SEO ou mes livres sur la santé, le développement personnel et les enfants ? Retrouvez ici tout le catalogue de mon site partenaire.", cta: "Voir les meilleures offres numériques" },
    about: { kicker: "À propos de moi", title: "Créé par une personne lassée des outils trop compliqués.", lead: "Bonjour, je suis le créateur indépendant de VibeVault et je travaille depuis la Bulgarie. Presque tout ce site est né de la même façon : un problème répétitif, un logiciel trop lourd, puis une solution plus simple créée pour moi.", body: "C'est ainsi que sont nés AutoSEO, Cadence et mes automatisations Make.com. Je publie aussi des guides pratiques sur les activités en ligne.", location: "Lieu", locationValue: "Bulgarie (UE)", focus: "Domaines", focusValue: "Outils IA, SEO et Make.com", support: "Assistance", supportValue: "Réponses humaines par e-mail" }
  },
  pt: {
    nav: { cadence: "Cadence", resources: "Melhores ofertas digitais", about: "Sobre" },
    hero: { scrollCue: "Role para explorar o cofre 3D" },
    cadence: { ribbon: "Pré-venda para membros fundadores · Apenas 20 executivos (14 vagas) · Reembolso integral antes do lançamento", kicker: "PARA EXECUTIVOS FRACIONAIS E CONSULTORES BOUTIQUE · TURMA #1", title: "Cadence — posts no LinkedIn que realmente soam como você.", lead: "Pare de gastar horas tentando fazer o ChatGPT eliminar o tom genérico do LinkedIn. Nosso mecanismo de memória de voz da marca aprende com seus posts e notas para que cada rascunho pareça escrito por você.", price: "€24,50", priceSub: "Preço fixo para sempre · 50% abaixo de €49/mês", cta: "Reservar vaga de fundador" },
    resources: { kicker: "Site parceiro e catálogo completo", title: "Melhores ofertas digitais e mais livros", lead: "Procura ofertas verificadas de hospedagem WordPress, artigos de SEO ou meus livros de saúde, desenvolvimento pessoal e infantis? Todo o conteúdo do site parceiro está reunido aqui.", cta: "Ver melhores ofertas digitais" },
    about: { kicker: "Sobre mim", title: "Criado por uma pessoa cansada de ferramentas complicadas.", lead: "Olá, sou o criador independente do VibeVault e trabalho na Bulgária. Quase tudo neste site começou da mesma forma: encontrei um problema repetitivo, me cansei de softwares inchados e criei uma alternativa mais simples para mim.", body: "Foi assim que nasceram o AutoSEO, o Cadence e minhas automações do Make.com. Também publico guias diretos sobre operações online.", location: "Localização", locationValue: "Bulgária (UE)", focus: "Foco", focusValue: "Ferramentas de IA, SEO e Make.com", support: "Suporte", supportValue: "Respostas humanas por e-mail" }
  },
  de: {
    nav: { cadence: "Cadence", resources: "Beste digitale Angebote", about: "Über mich" },
    hero: { scrollCue: "Scrollen, um den 3D-Vault zu erkunden" },
    cadence: { ribbon: "Vorbestellung für Gründungsmitglieder · Nur 20 Führungskräfte (14 Plätze frei) · Vor dem Start vollständig erstattbar", kicker: "FÜR FRACTIONAL LEADER & BOUTIQUE-BERATER · KOHORTE #1", title: "Cadence — LinkedIn-Beiträge, die wirklich nach dir klingen.", lead: "Verbringe keine Stunden mehr damit, ChatGPT den generischen LinkedIn-Stil austreiben zu lassen. Unsere Brand-Voice-Memory-Engine lernt aus deinen bisherigen Beiträgen und Notizen, damit jeder Entwurf nach dir klingt.", price: "24,50 €", priceSub: "Dauerhaft festgeschrieben · 50 % Rabatt auf 49 €/Monat", cta: "Gründungsplatz reservieren" },
    resources: { kicker: "Partnerseite & vollständiger Katalog", title: "Beste digitale Angebote und weitere Bücher", lead: "Suchst du geprüfte WordPress-Hosting-Angebote, SEO-Artikel oder meine Bücher zu Gesundheit, persönlicher Entwicklung und für Kinder? Hier findest du den gesamten Katalog der Partnerseite.", cta: "Beste digitale Angebote ansehen" },
    about: { kicker: "Über mich", title: "Von einer Person entwickelt, die genug von überkomplizierten Tools hatte.", lead: "Hallo, ich bin der unabhängige Entwickler hinter VibeVault und arbeite aus Bulgarien. Fast alles auf dieser Website begann gleich: ein wiederkehrendes Problem, Frust über aufgeblähte Software und eine einfachere Lösung für den eigenen Bedarf.", body: "So entstanden AutoSEO, Cadence und meine Make.com-Automationen. Außerdem veröffentliche ich verständliche Guides für praktische Online-Projekte.", location: "Standort", locationValue: "Bulgarien (EU)", focus: "Schwerpunkte", focusValue: "KI-Tools, SEO & Make.com", support: "Support", supportValue: "Persönliche Antworten per E-Mail" }
  },
  ja: {
    nav: { cadence: "Cadence", resources: "おすすめデジタル特典", about: "プロフィール" },
    hero: { scrollCue: "スクロールして3Dツール庫を見る" },
    cadence: { ribbon: "創設メンバー先行予約 · エグゼクティブ20名限定（残り14名）· 公開前は全額返金", kicker: "フラクショナル経営者・ブティックコンサルタント向け · 第1期", title: "Cadence — あなたらしいLinkedIn投稿を。", lead: "ChatGPTのありきたりなLinkedIn調を直すために、何時間も費やす必要はありません。ブランドボイス記憶エンジンが過去の投稿やメモを学習し、あなた自身が書いたような下書きを作ります。", price: "€24.50", priceSub: "生涯固定価格 · €49/月から50%オフ", cta: "創設メンバー枠を予約" },
    resources: { kicker: "提携サイト・全カタログ", title: "おすすめデジタル特典と書籍", lead: "厳選したWordPressホスティング特典やSEO記事、健康・自己成長・子ども向けの書籍をお探しですか？提携リソースサイトの全カタログをご覧いただけます。", cta: "おすすめデジタル特典を見る" },
    about: { kicker: "プロフィール", title: "複雑すぎるツールにうんざりした一人が作りました。", lead: "こんにちは。ブルガリアを拠点に活動するVibeVaultの個人開発者です。このサイトのほとんどは、繰り返し起きる問題と使いづらいソフトに悩み、自分向けにシンプルなものを作ったことから始まりました。", body: "こうしてAutoSEO、Cadence、Make.comの自動化が生まれました。実用的なオンライン運営のガイドも公開しています。", location: "所在地", locationValue: "ブルガリア（EU）", focus: "分野", focusValue: "AIツール、SEO、Make.com", support: "サポート", supportValue: "メールで本人が直接返信" }
  },
  bg: {
    nav: { cadence: "Cadence", resources: "Най-добри дигитални оферти", about: "За мен" },
    hero: { scrollCue: "Превъртете, за да разгледате 3D каталога" },
    cadence: { ribbon: "Предварителна поръчка за основатели · Само 20 ръководители (14 места остават) · Пълно възстановяване преди старта", kicker: "ЗА ФРАКЦИОННИ РЪКОВОДИТЕЛИ И БУТИК КОНСУЛТАНТИ · ГРУПА #1", title: "Cadence — LinkedIn публикации, които звучат като вас.", lead: "Спрете да губите часове, за да карате ChatGPT да премахва общия LinkedIn стил. Нашият механизъм за запаметяване на брандовия глас се учи от старите ви публикации и бележки, така че всяка чернова да звучи като написана от вас.", price: "€24,50", priceSub: "Фиксирана цена завинаги · 50% отстъпка от €49/месец", cta: "Запазете място за основател" },
    resources: { kicker: "Партньорски сайт и пълен каталог", title: "Най-добри дигитални оферти и още книги", lead: "Търсите проверени оферти за WordPress хостинг, SEO статии или книги за здраве, личностно развитие и деца? Тук е целият каталог от партньорския ресурсен сайт.", cta: "Вижте най-добрите дигитални оферти" },
    about: { kicker: "За мен", title: "Създадено от човек, на когото му омръзнаха прекалено сложните инструменти.", lead: "Здравейте, аз съм независимият създател на VibeVault и работя от България. Почти всичко в този сайт започна по един и същи начин: повтарящ се проблем, разочарование от претрупан софтуер и по-опростено решение, създадено за личните ми нужди.", body: "Така се появиха AutoSEO, Cadence и моите Make.com автоматизации. Публикувам и ясни ръководства за практична онлайн работа.", location: "Местоположение", locationValue: "България (ЕС)", focus: "Фокус", focusValue: "AI инструменти, SEO и Make.com", support: "Поддръжка", supportValue: "Лични отговори по имейл" }
  }
};

for (const [lang, copy] of Object.entries(additions)) {
  Object.assign(UI_TRANSLATIONS[lang].nav, copy.nav);
  UI_TRANSLATIONS[lang].hero.scrollCue = copy.hero.scrollCue;
  UI_TRANSLATIONS[lang].cadence = copy.cadence;
  UI_TRANSLATIONS[lang].resources = copy.resources;
  UI_TRANSLATIONS[lang].about = copy.about;
}

const hubCopy = {
  en: { title: "VibeVault AI Tools", description: "A growing collection of focused AI tools built to handle writing, planning, and everyday business workflows.", cta: "Check Prices" },
  es: { title: "Herramientas IA VibeVault", description: "Una colección de herramientas de IA para agilizar la escritura, la planificación y el trabajo diario.", cta: "Consultar precios", price: "Consultar precios" },
  zh: { title: "VibeVault AI 工具", description: "不断扩展的实用 AI 工具，助力写作、规划和日常业务流程。", cta: "查看价格", price: "查看价格" },
  hi: { title: "VibeVault AI टूल्स", description: "लेखन, योजना और रोज़मर्रा के काम को आसान बनाने वाले AI टूल्स का संग्रह।", cta: "कीमतें देखें", price: "कीमतें देखें" },
  ar: { title: "أدوات VibeVault للذكاء الاصطناعي", description: "مجموعة متنامية من الأدوات العملية للكتابة والتخطيط وسير العمل اليومي.", cta: "تحقق من الأسعار", price: "تحقق من الأسعار" },
  fr: { title: "Outils IA VibeVault", description: "Une collection d'outils IA pratiques pour la rédaction, la planification et les tâches quotidiennes.", cta: "Voir les tarifs", price: "Voir les tarifs" },
  pt: { title: "Ferramentas de IA VibeVault", description: "Uma coleção crescente de ferramentas de IA para escrita, planejamento e tarefas diárias.", cta: "Consultar preços", price: "Consultar preços" },
  de: { title: "VibeVault KI-Tools", description: "Eine wachsende Sammlung praktischer KI-Tools für Schreiben, Planung und tägliche Aufgaben.", cta: "Preise ansehen", price: "Preise ansehen" },
  ja: { title: "VibeVault AIツール", description: "執筆、計画、日々の業務を支援する実用的なAIツール集。", cta: "料金を見る", price: "料金を見る" },
  bg: { title: "VibeVault AI инструменти", description: "Растяща колекция от практични AI инструменти за писане, планиране и ежедневни задачи.", cta: "Вижте цените", price: "Вижте цените" }
};

PRODUCT_TRANSLATIONS.cadence = {
  en: { title: "Cadence", description: "AI LinkedIn posts that sound like you, powered by a Brand Voice Memory Engine.", cta: "Reserve Spot" },
  es: { title: "Cadence", description: "Publicaciones de LinkedIn con IA que suenan como tú gracias a un motor de memoria de voz de marca.", cta: "Reservar plaza" },
  zh: { title: "Cadence", description: "借助品牌语音记忆引擎，创作真正像你本人的 AI LinkedIn 帖子。", cta: "预留名额" },
  hi: { title: "Cadence", description: "Brand Voice Memory Engine की मदद से आपकी आवाज़ में AI LinkedIn पोस्ट।", cta: "स्थान आरक्षित करें" },
  ar: { title: "Cadence", description: "منشورات LinkedIn بالذكاء الاصطناعي بصوتك، مدعومة بمحرك ذاكرة العلامة التجارية.", cta: "احجز مكانك" },
  fr: { title: "Cadence", description: "Des posts LinkedIn générés par l'IA qui vous ressemblent grâce à une mémoire vocale de marque.", cta: "Réserver" },
  pt: { title: "Cadence", description: "Posts de LinkedIn com IA que soam como você, com memória de voz da marca.", cta: "Reservar vaga" },
  de: { title: "Cadence", description: "KI-LinkedIn-Beiträge in deiner Stimme – mit einem Brand-Voice-Memory-Engine.", cta: "Platz reservieren" },
  ja: { title: "Cadence", description: "ブランドボイス記憶エンジンで、あなたらしいLinkedIn投稿をAIが作成。", cta: "予約する" },
  bg: { title: "Cadence", description: "AI LinkedIn публикации във вашия стил с механизъм за запаметяване на брандовия глас.", cta: "Запазете място" }
};
PRODUCT_TRANSLATIONS["ai-hub"] = hubCopy;

export const RESOURCE_TRANSLATIONS = {
  "res-hosting-wp": {
    en: { tag: "Hosting & WordPress", title: "Best SEO, WordPress & Hosting Deals", description: "Curated hosting offers, WordPress setup guides, and articles to help you launch without overpaying.", highlights: ["Verified Hosting Deals", "WordPress Guides", "SEO Blog"], cta: "Visit Hub" },
    es: { tag: "Hosting y WordPress", title: "Ofertas de SEO, WordPress y hosting", description: "Ofertas de hosting seleccionadas, guías de WordPress y artículos para lanzar sin pagar de más.", highlights: ["Ofertas verificadas", "Guías de WordPress", "Blog SEO"], cta: "Visitar sitio" },
    zh: { tag: "主机与 WordPress", title: "SEO、WordPress 与主机优惠", description: "精选主机优惠、WordPress 设置指南和文章，助你省钱快速上线。", highlights: ["已验证主机优惠", "WordPress 指南", "SEO 博客"], cta: "访问资源站" },
    hi: { tag: "होस्टिंग और WordPress", title: "SEO, WordPress और होस्टिंग डील्स", description: "चुनिंदा होस्टिंग ऑफ़र, WordPress सेटअप गाइड और कम खर्च में शुरुआत करने के लेख।", highlights: ["सत्यापित होस्टिंग डील्स", "WordPress गाइड", "SEO ब्लॉग"], cta: "हब देखें" },
    ar: { tag: "الاستضافة وWordPress", title: "عروض SEO وWordPress والاستضافة", description: "عروض استضافة مختارة وأدلة إعداد WordPress ومقالات تساعدك على الانطلاق دون إنفاق زائد.", highlights: ["عروض استضافة موثوقة", "أدلة WordPress", "مدونة SEO"], cta: "زيارة الموقع" },
    fr: { tag: "Hébergement & WordPress", title: "Offres SEO, WordPress et hébergement", description: "Offres d'hébergement sélectionnées, guides WordPress et articles pour vous lancer sans trop dépenser.", highlights: ["Offres vérifiées", "Guides WordPress", "Blog SEO"], cta: "Visiter le site" },
    pt: { tag: "Hospedagem e WordPress", title: "Ofertas de SEO, WordPress e hospedagem", description: "Ofertas selecionadas, guias de WordPress e artigos para começar sem pagar demais.", highlights: ["Ofertas verificadas", "Guias WordPress", "Blog de SEO"], cta: "Visitar site" },
    de: { tag: "Hosting & WordPress", title: "SEO-, WordPress- und Hosting-Angebote", description: "Ausgewählte Hosting-Angebote, WordPress-Anleitungen und Artikel für einen günstigen Start.", highlights: ["Geprüfte Hosting-Angebote", "WordPress-Guides", "SEO-Blog"], cta: "Hub besuchen" },
    ja: { tag: "ホスティング・WordPress", title: "SEO・WordPress・ホスティング特典", description: "厳選したホスティング特典、WordPress設定ガイド、費用を抑えて始めるための記事。", highlights: ["確認済み特典", "WordPressガイド", "SEOブログ"], cta: "サイトを見る" },
    bg: { tag: "Хостинг и WordPress", title: "SEO, WordPress и хостинг оферти", description: "Подбрани оферти за хостинг, ръководства за WordPress и статии за достъпен старт.", highlights: ["Проверени оферти", "WordPress ръководства", "SEO блог"], cta: "Посетете сайта" }
  },
  "res-health": {
    en: { tag: "Books for Health", title: "Health & Nutrition Guides", description: "Practical meal plans and straightforward fitness books, including free plans you can use right away.", highlights: ["FREE Meal Plans", "Lose Your Belly Diet", "Diet Plan Secrets"], cta: "Explore Health Books" },
    es: { tag: "Libros de salud", title: "Guías de salud y nutrición", description: "Planes de comidas prácticos y libros de fitness claros, con planes gratuitos listos para usar.", highlights: ["Planes de comida GRATIS", "Dieta para perder barriga", "Secretos de dieta"], cta: "Ver libros de salud" },
    zh: { tag: "健康书籍", title: "健康与营养指南", description: "实用饮食计划和简明健身书籍，包含可立即使用的免费计划。", highlights: ["免费饮食计划", "腹部减脂饮食", "饮食计划秘诀"], cta: "浏览健康书籍" },
    hi: { tag: "स्वास्थ्य की किताबें", title: "स्वास्थ्य और पोषण गाइड", description: "व्यावहारिक भोजन योजनाएँ और आसान फिटनेस किताबें—साथ में तुरंत उपयोग योग्य मुफ़्त योजनाएँ।", highlights: ["मुफ़्त भोजन योजनाएँ", "पेट की चर्बी घटाने का आहार", "डाइट प्लान के रहस्य"], cta: "स्वास्थ्य पुस्तकें देखें" },
    ar: { tag: "كتب الصحة", title: "أدلة الصحة والتغذية", description: "خطط وجبات عملية وكتب لياقة واضحة، مع خطط مجانية يمكنك استخدامها فوراً.", highlights: ["خطط وجبات مجانية", "حمية للتخلص من دهون البطن", "أسرار الحمية"], cta: "استكشف كتب الصحة" },
    fr: { tag: "Livres sur la santé", title: "Guides santé et nutrition", description: "Des plans alimentaires pratiques et des livres de fitness clairs, avec des plans gratuits à utiliser dès maintenant.", highlights: ["Plans de repas gratuits", "Régime ventre plat", "Secrets des régimes"], cta: "Voir les livres santé" },
    pt: { tag: "Livros de saúde", title: "Guias de saúde e nutrição", description: "Planos alimentares práticos e livros de fitness simples, incluindo opções grátis para começar já.", highlights: ["Planos grátis", "Dieta para perder barriga", "Segredos dos planos alimentares"], cta: "Explorar livros de saúde" },
    de: { tag: "Gesundheitsbücher", title: "Gesundheits- und Ernährungsratgeber", description: "Praktische Ernährungspläne und verständliche Fitnessbücher, inklusive kostenloser Pläne zum direkten Start.", highlights: ["Kostenlose Essenspläne", "Bauchfett-Diät", "Diätplan-Geheimnisse"], cta: "Gesundheitsbücher ansehen" },
    ja: { tag: "健康に関する書籍", title: "健康・栄養ガイド", description: "すぐに使える無料プランを含む、実用的な食事計画とわかりやすいフィットネス書。", highlights: ["無料の食事プラン", "お腹まわりの食事法", "食事計画の秘訣"], cta: "健康書籍を見る" },
    bg: { tag: "Книги за здраве", title: "Ръководства за здраве и хранене", description: "Практични хранителни планове и ясни фитнес книги, включително безплатни планове за незабавен старт.", highlights: ["Безплатни менюта", "Диета за коремни мазнини", "Тайни на хранителния план"], cta: "Разгледайте книгите" }
  },
  "res-self-help": {
    en: { tag: "Books for Self Help", title: "Mindset & Personal Growth", description: "Actionable reads for clarity, daily momentum, and following through on the goals you keep putting off.", highlights: ["Make It Happen", "Law of Attraction", "Your True Potential"], cta: "Explore Self Help" },
    es: { tag: "Desarrollo personal", title: "Mentalidad y crecimiento personal", description: "Lecturas prácticas para ganar claridad, avanzar cada día y cumplir tus objetivos.", highlights: ["Haz que ocurra", "Ley de la atracción", "Tu verdadero potencial"], cta: "Ver libros de desarrollo personal" },
    zh: { tag: "自我成长书籍", title: "思维与个人成长", description: "助你理清思路、保持日常动力并实现目标的实用读物。", highlights: ["付诸行动", "吸引力法则", "真正的潜能"], cta: "浏览自我成长书籍" },
    hi: { tag: "आत्म-विकास की किताबें", title: "सोच और व्यक्तिगत विकास", description: "स्पष्टता, रोज़ाना प्रगति और अपने लक्ष्यों को पूरा करने के लिए उपयोगी किताबें।", highlights: ["कर दिखाएँ", "आकर्षण का सिद्धांत", "आपकी असली क्षमता"], cta: "आत्म-विकास पुस्तकें देखें" },
    ar: { tag: "كتب تطوير الذات", title: "العقلية والنمو الشخصي", description: "قراءات عملية للوضوح والتقدم اليومي وتحقيق الأهداف التي تؤجلها.", highlights: ["حقق ذلك", "قانون الجذب", "إمكاناتك الحقيقية"], cta: "استكشف كتب تطوير الذات" },
    fr: { tag: "Livres de développement personnel", title: "État d'esprit et épanouissement", description: "Des lectures concrètes pour gagner en clarté, avancer chaque jour et atteindre vos objectifs.", highlights: ["Passez à l'action", "Loi de l'attraction", "Votre véritable potentiel"], cta: "Voir les livres" },
    pt: { tag: "Livros de desenvolvimento pessoal", title: "Mentalidade e crescimento pessoal", description: "Leituras práticas para ter clareza, avançar diariamente e alcançar seus objetivos.", highlights: ["Faça acontecer", "Lei da atração", "Seu verdadeiro potencial"], cta: "Explorar livros" },
    de: { tag: "Bücher zur Selbsthilfe", title: "Mindset & persönliche Entwicklung", description: "Praktische Lektüre für Klarheit, täglichen Fortschritt und konsequente Zielverfolgung.", highlights: ["Mach es möglich", "Gesetz der Anziehung", "Dein wahres Potenzial"], cta: "Bücher entdecken" },
    ja: { tag: "自己啓発書", title: "マインドセットと自己成長", description: "考えを整理し、日々前進し、先延ばしにしていた目標を達成するための実践的な本。", highlights: ["実現させよう", "引き寄せの法則", "本当の可能性"], cta: "自己啓発書を見る" },
    bg: { tag: "Книги за самоусъвършенстване", title: "Нагласа и личностно развитие", description: "Практични четива за яснота, ежедневен напредък и постигане на отлаганите цели.", highlights: ["Направи го", "Законът на привличането", "Истинският ти потенциал"], cta: "Разгледайте книгите" }
  },
  "res-kids": {
    en: { tag: "Books for Kids · Amazon KDP", title: "Kids' Learning & Activity Books", description: "Playful early-learning books for young readers and families looking for screen-free fun.", highlights: ["Amazon KDP", "Learning made Fun", "A-Z Adventure"], cta: "Explore Kids Books" },
    es: { tag: "Libros infantiles · Amazon KDP", title: "Libros infantiles de aprendizaje y actividades", description: "Libros divertidos de aprendizaje temprano para pequeños lectores y familias que buscan entretenimiento sin pantallas.", highlights: ["Amazon KDP", "Aprender jugando", "Aventura de la A a la Z"], cta: "Ver libros infantiles" },
    zh: { tag: "儿童书籍 · Amazon KDP", title: "儿童学习与活动书", description: "适合低龄读者的趣味启蒙书，为寻求无屏幕乐趣的家庭带来欢乐。", highlights: ["Amazon KDP", "趣味学习", "A-Z 冒险"], cta: "浏览儿童书籍" },
    hi: { tag: "बच्चों की किताबें · Amazon KDP", title: "बच्चों की सीखने और गतिविधि वाली किताबें", description: "छोटे पाठकों और बिना स्क्रीन के मज़े की तलाश करने वाले परिवारों के लिए शुरुआती सीख की मज़ेदार किताबें।", highlights: ["Amazon KDP", "मज़ेदार सीख", "A-Z रोमांच"], cta: "बच्चों की किताबें देखें" },
    ar: { tag: "كتب الأطفال · Amazon KDP", title: "كتب التعلم والأنشطة للأطفال", description: "كتب تعليم مبكر ممتعة للصغار والعائلات التي تبحث عن أنشطة بعيداً عن الشاشات.", highlights: ["Amazon KDP", "التعلم بمرح", "مغامرة من الألف إلى الياء"], cta: "استكشف كتب الأطفال" },
    fr: { tag: "Livres jeunesse · Amazon KDP", title: "Livres d'activités et d'apprentissage", description: "Des livres ludiques pour les jeunes lecteurs et les familles en quête d'activités sans écran.", highlights: ["Amazon KDP", "Apprendre en s'amusant", "Aventure de A à Z"], cta: "Voir les livres jeunesse" },
    pt: { tag: "Livros infantis · Amazon KDP", title: "Livros infantis de aprendizagem e atividades", description: "Livros divertidos para os pequenos e famílias que procuram diversão sem telas.", highlights: ["Amazon KDP", "Aprender brincando", "Aventura de A a Z"], cta: "Explorar livros infantis" },
    de: { tag: "Kinderbücher · Amazon KDP", title: "Lern- und Beschäftigungsbücher für Kinder", description: "Spielerische Bücher für junge Leser und Familien, die Spaß ohne Bildschirm suchen.", highlights: ["Amazon KDP", "Lernen mit Spaß", "A-Z-Abenteuer"], cta: "Kinderbücher entdecken" },
    ja: { tag: "子どもの本 · Amazon KDP", title: "子どもの学習・アクティビティブック", description: "小さな読者や、画面を使わない遊びを探す家族向けの楽しい学習本。", highlights: ["Amazon KDP", "楽しく学ぶ", "A-Zアドベンチャー"], cta: "子どもの本を見る" },
    bg: { tag: "Детски книги · Amazon KDP", title: "Книги за учене и занимания за деца", description: "Забавни книги за ранно обучение за малки читатели и семейства, които търсят занимания без екран.", highlights: ["Amazon KDP", "Учене с игри", "Приключение от A до Я"], cta: "Разгледайте детските книги" }
  }
};
