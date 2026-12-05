import type { Locale, SiteContent } from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * EDITABLE SITE CONTENT
 * ---------------------------------------------------------------------------
 * Navigation, page copy, products and section text live here. Contact details,
 * legal identity and indexing rules live in `src/data/siteConfig.ts` so they
 * never drift between the header, footer, contact page and schema.
 * ---------------------------------------------------------------------------
 */

const enProducts: SiteContent["products"] = [
  {
    slug: "saloon-sweden",
    name: "Saloon Sweden",
    tagline:
      "A calm oasis in the heart of the city — Scandinavian precision, care for detail and time for you.",
    status: "live",
    cover: "/products/saloon-sweden.webp",
    coverAlt:
      "Saloon Sweden website design showing a monochrome hair salon interior and the headline “The art of feeling good”",
    tags: ["Website", "Online booking", "Hair salon"],
    url: "https://saloon-sweden.vercel.app/",
  },
  {
    slug: "my-sweet-desserts",
    name: "My Sweet Desserts",
    tagline:
      "Small-batch celebration cakes, baked in Brunswick — order online, then pick up boxed and chilled.",
    status: "live",
    cover: "/products/my-sweet-desserts.webp",
    coverAlt:
      "My Sweet Desserts online cake ordering website with a pink hero card and the headline “A cake worth clearing your calendar for”",
    tags: ["Website", "Online ordering", "Bakery"],
    url: "https://my-sweet-desserts.onrender.com/",
  },
];

const svProducts: SiteContent["products"] = [
  {
    slug: "saloon-sweden",
    name: "Saloon Sweden",
    tagline:
      "En lugn oas i hjärtat av staden — skandinavisk precision, omtanke om detaljer och tid för dig.",
    status: "live",
    cover: "/products/saloon-sweden.webp",
    coverAlt:
      "Saloon Swedens webbplats med en monokrom frisörsalong och rubriken “The art of feeling good”",
    tags: ["Webbplats", "Onlinebokning", "Frisörsalong"],
    url: "https://saloon-sweden.vercel.app/",
  },
  {
    slug: "my-sweet-desserts",
    name: "My Sweet Desserts",
    tagline:
      "Tårtor bakade i små satser i Brunswick — beställ online och hämta, packade och kylda.",
    status: "live",
    cover: "/products/my-sweet-desserts.webp",
    coverAlt:
      "My Sweet Desserts webbplats för tårtbeställning online med ett rosa hero-kort och rubriken “A cake worth clearing your calendar for”",
    tags: ["Webbplats", "Onlinebeställning", "Bageri"],
    url: "https://my-sweet-desserts.onrender.com/",
  },
];

export const content: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: "Software Development in Halmstad | MYFASSET",
      ogTitle: "MYFASSET | Software Development in Halmstad, Sweden",
      description:
        "MYFASSET is a Swedish software company in Halmstad building SaaS platforms, web applications and mobile apps for growing businesses across Sweden.",
      ogAlt: "MYFASSET — Swedish software development company in Halmstad",
      ogImage: "/og-en.png",
      keywords: [
        "MYFASSET",
        "Myfasset AB",
        "software development Halmstad",
        "SaaS development Sweden",
        "web application development",
        "mobile app development",
        "custom software Sweden",
      ],
    },
    common: {
      skipToContent: "Skip to content",
      home: "MYFASSET — home",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      toggleTheme: "Toggle colour theme",
      language: "Language",
      primaryNav: "Primary navigation",
      logoAlt: "MYFASSET — Myfasset AB logo",
      newTab: "(opens in a new tab)",
    },
    languageSwitch: {
      label: "Language",
      en: "English",
      sv: "Svenska",
      toEn: "Switch to English",
      toSv: "Switch to Swedish",
    },
    nav: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Locations", href: "/locations" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    header: {
      cta: "Book a consultation",
      phoneLabel: "Call us",
    },
    hero: {
      kicker: "Software development company · Halmstad, Sweden",
      titleTop: "MYFASSET builds",
      titleBottom: "software that ships.",
      subheading:
        "SaaS platforms, web applications and mobile apps for Swedish businesses — designed, built and run by one senior team in Halmstad.",
      primaryCta: "Explore our services",
      secondaryCta: "Book a consultation",
      meta: "Myfasset AB · Founded 2021 · Halmstad, Sweden",
    },
    about: {
      kicker: "About MYFASSET",
      title: "A Swedish software company built around the work",
      body: [
        "MYFASSET is the brand of Myfasset AB, a software company registered in Halmstad, Sweden. Since 2021 we have designed, built and shipped SaaS products, web applications and mobile apps for businesses that depend on them every day.",
        "We are deliberately small. The people who scope your project are the people who design, build and support it — so decisions are fast, communication is direct and nothing gets lost between sales and delivery.",
        "Our work follows a Scandinavian approach to product design: clear interfaces, honest copy and no unnecessary complexity. We would rather ship a focused product that works than a long list of features that does not.",
      ],
      missionLabel: "Our mission",
      mission:
        "To turn a clear business problem into reliable software that people are glad to use — and that keeps working after launch.",
      stats: [
        { value: "2021", label: "Founded in Halmstad" },
        { value: "AB", label: "Registered in Sweden" },
        { value: "2", label: "Live products" },
      ],
    },
    servicesSection: {
      kicker: "What we do",
      title: "Software development services",
      intro:
        "Four focused services, one senior team. Choose the engagement that matches where you are now — or talk to us and we will recommend the smallest useful next step.",
      cta: "See all services",
      allServices: "All services",
    },
    strengths: {
      kicker: "How we work",
      title: "Build. Ship. Run.",
      intro: "One team from the first sketch to the product in production.",
      items: [
        {
          number: "01",
          title: "Build",
          description:
            "We turn a clear problem into a working product: product scope, interface design and engineering in one continuous loop.",
        },
        {
          number: "02",
          title: "Ship",
          description:
            "Small, frequent releases put real value in front of users sooner. Automated tests and delivery make shipping routine, not an event.",
        },
        {
          number: "03",
          title: "Run",
          description:
            "We stay responsible after launch: monitoring, updates, security patches and support, so the product keeps earning its place.",
        },
      ],
    },
    principles: {
      kicker: "Our principles",
      title: "Four commitments that shape every decision",
      intro:
        "These are not values on a wall. They are the questions we ask before we ship.",
      items: [
        {
          title: "Clarity",
          description:
            "Plain language, obvious interfaces and no hidden behaviour. If a screen needs a manual, we keep refining it.",
          icon: "clarity",
        },
        {
          title: "Reliability",
          description:
            "The product should work on a normal Tuesday, not only in a demo. We test the boring paths as carefully as the happy ones.",
          icon: "reliability",
        },
        {
          title: "Security",
          description:
            "Privacy, access control and data handling are designed in from the start — not bolted on before launch.",
          icon: "security",
        },
        {
          title: "Momentum",
          description:
            "Small steps, frequent releases and a short feedback loop. Progress should be visible, not promised.",
          icon: "momentum",
        },
      ],
    },
    productsSection: {
      kicker: "Our products",
      title: "Built in-house. Made to be used.",
      intro:
        "A focused portfolio of digital products, built and run by the same team. Visit each live site to see it in action.",
      visitSite: "Visit website",
      allProducts: "View all products",
      statusLabels: {
        live: "Live",
        beta: "Beta",
        "coming-soon": "Coming soon",
      },
    },
    products: enProducts,
    process: {
      kicker: "Our approach",
      title: "From first conversation to live product",
      intro:
        "A steady path with clear checkpoints, so you always know what is happening and what comes next.",
      steps: [
        {
          title: "Discover",
          description:
            "We agree on the problem, the users, the constraints and what success looks like.",
        },
        {
          title: "Design",
          description:
            "We shape the core flow with simple prototypes before writing production code.",
        },
        {
          title: "Build",
          description:
            "We engineer in short cycles with automated tests, reviews and a working demo at every checkpoint.",
        },
        {
          title: "Launch",
          description:
            "We release carefully, monitor the result and fix what real usage reveals.",
        },
        {
          title: "Improve",
          description:
            "We keep iterating on the parts that matter, with a backlog you can see and prioritise.",
        },
      ],
    },
    why: {
      kicker: "Why MYFASSET",
      title: "What working with us actually looks like",
      intro:
        "No account managers, no hand-offs and no surprises buried in a statement of work.",
      items: [
        {
          title: "Direct access to the people doing the work",
          description:
            "You speak with the designers and developers building your product, not a layer of sales people.",
        },
        {
          title: "A scope you can hold us to",
          description:
            "We agree on the smallest useful release, the milestones and the acceptance criteria before work starts.",
        },
        {
          title: "You own what we build",
          description:
            "The repository, infrastructure and documentation are yours. We do not lock you into our tools or our team.",
        },
        {
          title: "Support after launch",
          description:
            "We can stay on for monitoring, fixes and improvements — or hand over cleanly with everything documented.",
        },
      ],
    },
    tech: {
      kicker: "Technology",
      title: "A pragmatic stack",
      description:
        "Tools chosen for reliability, speed and long-term maintainability. Every product gets the stack it actually needs — not the one that is fashionable this quarter.",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "Docker",
        "GitHub Actions",
        "Terraform",
        "Vercel",
      ],
    },
    locationsSection: {
      kicker: "Where we work",
      title: "Software development across Sweden",
      intro:
        "We are based in Halmstad and work with businesses across Sweden. Most delivery happens remotely; workshops and meetings can happen on site when they add value.",
      cta: "See all locations",
      allLocations: "All locations",
    },
    contact: {
      kicker: "Contact",
      title: "Tell us what you are building",
      intro:
        "You will speak directly with the people who will design and build it. Send a short brief, ask a question or book a call — we will reply with clear next steps.",
      companyLabel: "Company",
      companyMeta: "Software development · Founded 2021",
      addressLabel: "Address",
      addressCountry: "Sweden",
      emailLabel: "Email",
      phoneLabel: "Phone",
      mapLabel: "Open in Google Maps",
      formNote:
        "This form is ready to connect to your email or form service before launch.",
      form: {
        formTitle: "Send a message",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@company.com",
        messageLabel: "Message",
        messagePlaceholder:
          "Tell us what you are building, what is not working today and what a good outcome looks like.",
        submit: "Send message",
        sending: "Sending…",
        successTitle: "Thanks for reaching out.",
        successText:
          "Your message has been received. We will reply with next steps as soon as we can.",
        sendAnother: "Send another message",
        requiredHint: "All fields are required.",
        errors: {
          name: "Please enter your name (at least 2 characters).",
          email: "Please enter a valid email address.",
          message: "Please tell us a little more (at least 10 characters).",
        },
      },
    },
    footer: {
      tagline: "Software that ships. Products that last.",
      exploreLabel: "Explore",
      servicesLabel: "Services",
      contactLabel: "Contact",
      addressLabel: "Address",
      copyright: "© 2026 Myfasset AB",
      location: "Halmstad, Sweden",
      legalLine: "Registered in Sweden · Org. 559314-7407",
    },
  },

  sv: {
    meta: {
      title: "Mjukvaruutveckling i Halmstad | MYFASSET",
      ogTitle: "MYFASSET | Mjukvaruutveckling i Halmstad, Sverige",
      description:
        "MYFASSET är ett svenskt mjukvaruföretag i Halmstad som bygger SaaS-plattformar, webbapplikationer och mobilappar för växande företag i hela Sverige.",
      ogAlt: "MYFASSET — svenskt mjukvaruföretag i Halmstad",
      ogImage: "/og-sv.png",
      keywords: [
        "MYFASSET",
        "Myfasset AB",
        "mjukvaruutveckling Halmstad",
        "SaaS-utveckling Sverige",
        "webbapplikationer",
        "mobilappar",
        "skräddarsydd mjukvara",
      ],
    },
    common: {
      skipToContent: "Hoppa till innehållet",
      home: "MYFASSET — startsida",
      openMenu: "Öppna meny",
      closeMenu: "Stäng meny",
      toggleTheme: "Byt färgtema",
      language: "Språk",
      primaryNav: "Huvudmeny",
      logoAlt: "MYFASSET — Myfasset AB logotyp",
      newTab: "(öppnas i en ny flik)",
    },
    languageSwitch: {
      label: "Språk",
      en: "Engelska",
      sv: "Svenska",
      toEn: "Byt till engelska",
      toSv: "Byt till svenska",
    },
    nav: [
      { label: "Tjänster", href: "/services" },
      { label: "Produkter", href: "/products" },
      { label: "Platser", href: "/locations" },
      { label: "Om oss", href: "/about" },
      { label: "Kontakt", href: "/contact" },
    ],
    header: {
      cta: "Boka ett samtal",
      phoneLabel: "Ring oss",
    },
    hero: {
      kicker: "Mjukvaruutvecklingsföretag · Halmstad, Sverige",
      titleTop: "MYFASSET bygger",
      titleBottom: "mjukvara som levererar.",
      subheading:
        "SaaS-plattformar, webbapplikationer och mobilappar för svenska företag — designade, byggda och drivna av ett senior team i Halmstad.",
      primaryCta: "Utforska våra tjänster",
      secondaryCta: "Boka ett samtal",
      meta: "Myfasset AB · Grundat 2021 · Halmstad, Sverige",
    },
    about: {
      kicker: "Om MYFASSET",
      title: "Ett svenskt mjukvaruföretag byggt kring arbetet",
      body: [
        "MYFASSET är varumärket för Myfasset AB, ett mjukvaruföretag registrerat i Halmstad. Sedan 2021 har vi designat, byggt och levererat SaaS-produkter, webbapplikationer och mobilappar för företag som är beroende av dem varje dag.",
        "Vi är medvetet små. De som planerar ditt projekt är också de som designar, bygger och supportar det — så beslut går snabbt, kommunikationen är direkt och inget tappas bort mellan sälj och leverans.",
        "Vårt arbete följer en skandinavisk syn på produktdesign: tydliga gränssnitt, ärlig text och ingen onödig komplexitet. Vi levererar hellre en fokuserad produkt som fungerar än en lång lista med funktioner som inte gör det.",
      ],
      missionLabel: "Vårt uppdrag",
      mission:
        "Att förvandla ett tydligt affärsproblem till pålitlig mjukvara som människor gärna använder — och som fortsätter att fungera efter lansering.",
      stats: [
        { value: "2021", label: "Grundat i Halmstad" },
        { value: "AB", label: "Registrerat i Sverige" },
        { value: "2", label: "Liveprodukter" },
      ],
    },
    servicesSection: {
      kicker: "Det här gör vi",
      title: "Tjänster inom mjukvaruutveckling",
      intro:
        "Fyra fokuserade tjänster, ett senior team. Välj det upplägg som passar var du är nu — eller prata med oss så föreslår vi minsta användbara nästa steg.",
      cta: "Se alla tjänster",
      allServices: "Alla tjänster",
    },
    strengths: {
      kicker: "Så arbetar vi",
      title: "Bygga. Leverera. Driva.",
      intro: "Ett team från första skiss till produkt i drift.",
      items: [
        {
          number: "01",
          title: "Bygga",
          description:
            "Vi förvandlar ett tydligt problem till en fungerande produkt: produktomfattning, gränssnittsdesign och utveckling i en sammanhängande loop.",
        },
        {
          number: "02",
          title: "Leverera",
          description:
            "Små, täta releaser ger användarna verkligt värde snabbare. Automatiserade tester och leverans gör releasing till rutin, inte en händelse.",
        },
        {
          number: "03",
          title: "Driva",
          description:
            "Vi tar ansvar även efter lansering: övervakning, uppdateringar, säkerhetsfixar och support, så att produkten fortsätter att förtjäna sin plats.",
        },
      ],
    },
    principles: {
      kicker: "Våra principer",
      title: "Fyra åtaganden som formar varje beslut",
      intro:
        "Det är inte värderingar på en vägg. Det är frågorna vi ställer innan vi levererar.",
      items: [
        {
          title: "Tydlighet",
          description:
            "Klart språk, självklara gränssnitt och inget dolt beteende. Om en skärm behöver en manual fortsätter vi att förfina den.",
          icon: "clarity",
        },
        {
          title: "Pålitlighet",
          description:
            "Produkten ska fungera en vanlig tisdag, inte bara i en demo. Vi testar de tråkiga vägarna lika noggrant som de lyckliga.",
          icon: "reliability",
        },
        {
          title: "Säkerhet",
          description:
            "Integritet, åtkomstkontroll och datahantering byggs in från start — inte skruvas på före lansering.",
          icon: "security",
        },
        {
          title: "Framfart",
          description:
            "Små steg, täta releaser och en kort återkopplingsloop. Framsteg ska synas, inte lovas.",
          icon: "momentum",
        },
      ],
    },
    productsSection: {
      kicker: "Våra produkter",
      title: "Byggda in-house. Skapade att användas.",
      intro:
        "En fokuserad portfölj av digitala produkter, byggda och drivna av samma team. Besök varje live-sajt för att se den i praktiken.",
      visitSite: "Besök webbplatsen",
      allProducts: "Se alla produkter",
      statusLabels: {
        live: "Live",
        beta: "Beta",
        "coming-soon": "Kommande",
      },
    },
    products: svProducts,
    process: {
      kicker: "Vårt arbetssätt",
      title: "Från första samtal till lanserad produkt",
      intro:
        "En stadig väg med tydliga kontrollpunkter, så att du alltid vet vad som händer och vad som kommer härnäst.",
      steps: [
        {
          title: "Upptäcka",
          description:
            "Vi enas om problemet, användarna, ramarna och vad ett lyckat resultat betyder.",
        },
        {
          title: "Designa",
          description:
            "Vi formar kärnflödet med enkla prototyper innan vi skriver produktionskod.",
        },
        {
          title: "Bygga",
          description:
            "Vi utvecklar i korta cykler med automatiserade tester, granskning och en fungerande demo vid varje kontrollpunkt.",
        },
        {
          title: "Lansera",
          description:
            "Vi lanserar försiktigt, mäter resultatet och åtgärdar det som verklig användning avslöjar.",
        },
        {
          title: "Förbättra",
          description:
            "Vi fortsätter iterera på det som spelar roll, med en backlog som du kan se och prioritera.",
        },
      ],
    },
    why: {
      kicker: "Varför MYFASSET",
      title: "Så ser ett samarbete med oss ut",
      intro:
        "Inga account managers, inga överlämningar och inga överraskningar gömda i ett avtal.",
      items: [
        {
          title: "Direktkontakt med de som gör arbetet",
          description:
            "Du pratar med designerna och utvecklarna som bygger din produkt, inte med ett lager säljare.",
        },
        {
          title: "En omfattning du kan hålla oss till",
          description:
            "Vi enas om minsta användbara release, milstolpar och acceptanskriterier innan arbetet börjar.",
        },
        {
          title: "Du äger det vi bygger",
          description:
            "Repository, infrastruktur och dokumentation är dina. Vi låser dig inte till våra verktyg eller vårt team.",
        },
        {
          title: "Support efter lansering",
          description:
            "Vi kan stanna för övervakning, fixar och förbättringar — eller lämna över rent med allt dokumenterat.",
        },
      ],
    },
    tech: {
      kicker: "Teknik",
      title: "En pragmatisk teknikstack",
      description:
        "Verktyg valda för pålitlighet, fart och långsiktigt underhåll. Varje produkt får den stack den faktiskt behöver — inte den som är trendig just nu.",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "Docker",
        "GitHub Actions",
        "Terraform",
        "Vercel",
      ],
    },
    locationsSection: {
      kicker: "Var vi arbetar",
      title: "Mjukvaruutveckling i hela Sverige",
      intro:
        "Vi utgår från Halmstad och arbetar med företag i hela Sverige. Det mesta sker på distans; workshopar och möten kan ske på plats när det tillför värde.",
      cta: "Se alla platser",
      allLocations: "Alla platser",
    },
    contact: {
      kicker: "Kontakt",
      title: "Berätta vad du bygger",
      intro:
        "Du pratar direkt med de som ska designa och bygga det. Skicka en kort beskrivning, ställ en fråga eller boka ett samtal — vi svarar med tydliga nästa steg.",
      companyLabel: "Företag",
      companyMeta: "Mjukvaruutveckling · Grundat 2021",
      addressLabel: "Adress",
      addressCountry: "Sverige",
      emailLabel: "E-post",
      phoneLabel: "Telefon",
      mapLabel: "Öppna i Google Maps",
      formNote:
        "Formuläret är redo att kopplas till din e-post- eller formulärtjänst före lansering.",
      form: {
        formTitle: "Skicka ett meddelande",
        nameLabel: "Namn",
        namePlaceholder: "Ditt namn",
        emailLabel: "E-post",
        emailPlaceholder: "du@foretag.se",
        messageLabel: "Meddelande",
        messagePlaceholder:
          "Berätta vad du bygger, vad som inte fungerar i dag och hur ett bra resultat ser ut.",
        submit: "Skicka meddelande",
        sending: "Skickar…",
        successTitle: "Tack för ditt meddelande.",
        successText:
          "Vi har tagit emot ditt meddelande och återkommer med nästa steg så snart vi kan.",
        sendAnother: "Skicka ett till meddelande",
        requiredHint: "Alla fält är obligatoriska.",
        errors: {
          name: "Ange ditt namn (minst 2 tecken).",
          email: "Ange en giltig e-postadress.",
          message: "Berätta lite mer (minst 10 tecken).",
        },
      },
    },
    footer: {
      tagline: "Mjukvara som levererar. Produkter som håller.",
      exploreLabel: "Utforska",
      servicesLabel: "Tjänster",
      contactLabel: "Kontakt",
      addressLabel: "Adress",
      copyright: "© 2026 Myfasset AB",
      location: "Halmstad, Sverige",
      legalLine: "Registrerat i Sverige · Org.nr 559314-7407",
    },
  },
};

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}
