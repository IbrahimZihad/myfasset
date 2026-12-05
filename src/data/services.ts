import type { Locale } from "@/lib/types";

export interface ServiceContent {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  overview: string[];
  deliverables: string[];
  outcomes: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  related: string[];
}

export interface ServiceIndexContent {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  cardCta: string;
}

export interface ServicePageCopy {
  breadcrumbHome: string;
  breadcrumbServices: string;
  overviewTitle: string;
  deliverablesTitle: string;
  outcomesTitle: string;
  faqTitle: string;
  relatedTitle: string;
  relatedCta: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  backToServices: string;
  serviceLabel: string;
}

const enServices: ServiceContent[] = [
  {
    slug: "saas-development",
    name: "SaaS development",
    metaTitle: "SaaS Development in Sweden | MYFASSET",
    metaDescription:
      "MYFASSET designs, builds and operates SaaS platforms for Swedish businesses — from product strategy and UX to launch and long-term, reliable support.",
    kicker: "Service · SaaS development",
    title: "SaaS products built to run your business",
    intro:
      "From first concept to a live, maintainable platform — we design, build and operate SaaS products that teams rely on every day.",
    overview: [
      "MYFASSET helps Swedish businesses turn a recurring problem into a focused SaaS product. We start with the commercial goal, the people who will use it and the workflow it has to improve, then design the smallest useful version that can go live.",
      "The same team stays with the product after launch. That means fewer handovers, faster decisions and a codebase that is documented, tested and ready to grow when demand does.",
    ],
    deliverables: [
      "Product discovery and scope definition",
      "UX and interface design for the core workflow",
      "Multi-tenant architecture and role-based access",
      "Subscription billing and customer onboarding",
      "Automated tests, CI/CD and monitoring",
      "Launch support and ongoing maintenance",
    ],
    outcomes: [
      {
        title: "A product, not a prototype",
        description:
          "The first release is production-ready: authentication, billing, admin tools and the core workflow your customers pay for.",
      },
      {
        title: "Room to grow",
        description:
          "The architecture is designed for additional customers, roles and integrations without a rewrite.",
      },
      {
        title: "One accountable team",
        description:
          "The people who plan the work also build and support it, so decisions do not disappear into a hand-off.",
      },
    ],
    faqs: [
      {
        question: "How long does a SaaS build take?",
        answer:
          "The first release is scoped around one core workflow. The timeline depends on integrations, data migration and approval requirements; we agree on milestones before work starts.",
      },
      {
        question: "Can you work with an existing codebase?",
        answer:
          "Yes. We can audit an existing product, stabilise the critical paths and extend it without forcing a rewrite.",
      },
      {
        question: "Who owns the code and infrastructure?",
        answer:
          "You do. We hand over the repository, infrastructure access and documentation, and we can stay on for support if you want us to.",
      },
      {
        question: "Do you offer ongoing support?",
        answer:
          "Yes. Monitoring, security updates, bug fixes and small improvements can be part of a monthly agreement.",
      },
    ],
    related: ["web-application-development", "custom-software-development"],
  },
  {
    slug: "web-application-development",
    name: "Web application development",
    metaTitle: "Web Application Development | MYFASSET",
    metaDescription:
      "MYFASSET builds secure, modern web applications for Swedish businesses — custom portals, dashboards and internal tools that simplify everyday work.",
    kicker: "Service · Web applications",
    title: "Web applications that simplify daily work",
    intro:
      "Customer portals, dashboards and internal tools that replace spreadsheets, manual steps and disconnected systems.",
    overview: [
      "A good web application removes work rather than adding another place to check. We map the current process, identify the steps that can disappear and design an interface that makes the remaining work obvious.",
      "We build with maintainable, well-known technology and connect cleanly to the systems you already use. The result works on desktop and mobile, loads quickly and can be extended without starting over.",
    ],
    deliverables: [
      "Process mapping and requirements workshops",
      "Responsive interface design and design system",
      "Authentication, roles and permissions",
      "API and third-party integrations",
      "Reporting, exports and audit trails",
      "Deployment, monitoring and handover",
    ],
    outcomes: [
      {
        title: "Less manual work",
        description:
          "Repetitive steps, duplicate entry and spreadsheet hand-offs are replaced by one clear workflow.",
      },
      {
        title: "A system people use",
        description:
          "The interface is designed around the actual job, so adoption does not depend on a long training programme.",
      },
      {
        title: "Safe to change",
        description:
          "Tests, documentation and a clean architecture make the next feature easier than the last.",
      },
    ],
    faqs: [
      {
        question: "Can you replace a spreadsheet-based process?",
        answer:
          "Yes. We map the spreadsheet, agree which rules are essential and build a controlled application around the same workflow.",
      },
      {
        question: "Will it work on mobile?",
        answer:
          "The interface is responsive by default. For field work we can design a mobile-first flow or a companion app.",
      },
      {
        question: "Can it connect to our existing systems?",
        answer:
          "Yes, where an API or secure data export exists. We confirm the integration options during discovery.",
      },
      {
        question: "How do you handle sensitive data?",
        answer:
          "Access control, audit trails and data minimisation are part of the design. We follow your legal and security requirements.",
      },
    ],
    related: ["saas-development", "custom-software-development"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    metaTitle: "Mobile App Development in Sweden | MYFASSET",
    metaDescription:
      "MYFASSET designs and builds modern, reliable mobile apps for iOS and Android — from customer-facing products to field tools that keep teams moving.",
    kicker: "Service · Mobile apps",
    title: "Mobile apps your customers will actually use",
    intro:
      "iOS and Android apps that solve one job well, fit the way people already work and stay maintainable after launch.",
    overview: [
      "Mobile products live or die on the first few minutes. We focus the experience on the one task the app exists to do, remove unnecessary steps and design for unreliable networks and real-world conditions.",
      "We choose native or cross-platform technology based on the product, not on fashion. Either way, you get a tested app, a release process and a codebase your team can own.",
    ],
    deliverables: [
      "Mobile product discovery and user flows",
      "iOS and Android interface design",
      "Native or cross-platform development",
      "Push notifications, offline support and secure sign-in",
      "App Store and Google Play release support",
      "Analytics, crash reporting and post-launch updates",
    ],
    outcomes: [
      {
        title: "A focused first release",
        description:
          "The app ships with the core job solved, rather than a long menu of half-finished features.",
      },
      {
        title: "Built for real use",
        description:
          "Offline states, slow connections and small screens are treated as normal conditions, not edge cases.",
      },
      {
        title: "A clean release path",
        description:
          "Store listings, versioning and update procedures are documented so releases are repeatable.",
      },
    ],
    faqs: [
      {
        question: "Should we build native or cross-platform?",
        answer:
          "It depends on the interaction, performance and hardware requirements. We recommend one during discovery and explain the trade-offs.",
      },
      {
        question: "Do you handle App Store and Google Play submissions?",
        answer:
          "Yes. We prepare the listings, handle the technical submission and document the release process for your team.",
      },
      {
        question: "Can the app work offline?",
        answer:
          "Yes, where the workflow allows it. We design sync, conflict handling and clear offline states.",
      },
      {
        question: "Can you update an existing app?",
        answer:
          "Yes. We can audit the current codebase, fix critical issues and plan a safe path forward.",
      },
    ],
    related: ["web-application-development", "saas-development"],
  },
  {
    slug: "custom-software-development",
    name: "Custom software development",
    metaTitle: "Custom Software Development | MYFASSET",
    metaDescription:
      "MYFASSET builds custom software around the way your business actually works — internal tools, integrations and platforms that remove manual steps.",
    kicker: "Service · Custom software",
    title: "Custom software shaped around your workflow",
    intro:
      "Internal tools, integrations and automation for the processes that no off-the-shelf product quite fits.",
    overview: [
      "Some processes are too specific for a standard product and too important for a spreadsheet. We build focused software around the way your team already works, then remove the manual steps that slow it down.",
      "Custom does not have to mean fragile. We keep the scope narrow, use proven technology and document the result so your team can operate and extend it.",
    ],
    deliverables: [
      "Workflow and integration discovery",
      "Data model and system architecture",
      "Internal tools and admin interfaces",
      "API integrations and automated imports",
      "Role-based access and audit logging",
      "Documentation, training and handover",
    ],
    outcomes: [
      {
        title: "One source of truth",
        description:
          "Data stops living in inboxes, spreadsheets and separate tools that disagree with each other.",
      },
      {
        title: "Automation where it pays",
        description:
          "We remove the repetitive steps that create errors, not the judgement that needs a human.",
      },
      {
        title: "Software you can own",
        description:
          "The code, infrastructure and documentation are handed over cleanly, with no hidden dependency on us.",
      },
    ],
    faqs: [
      {
        question: "When is custom software the right choice?",
        answer:
          "When the process is core to your business, a standard product forces costly workarounds, or the integration work is becoming the product.",
      },
      {
        question: "Can you integrate with our current tools?",
        answer:
          "Yes, where the tools expose an API or a secure export. We confirm the options before committing to a scope.",
      },
      {
        question: "Will our team be able to maintain it?",
        answer:
          "We document the architecture, write tests and can train your developers. You are not dependent on us to keep it running.",
      },
      {
        question: "How do you avoid scope creep?",
        answer:
          "We agree on the smallest useful release and a visible backlog. New ideas are prioritised against the original goal, not added silently.",
      },
    ],
    related: ["web-application-development", "saas-development"],
  },
];

const svServices: ServiceContent[] = [
  {
    slug: "saas-development",
    name: "SaaS-utveckling",
    metaTitle: "SaaS-utveckling i Sverige | MYFASSET",
    metaDescription:
      "MYFASSET designar, bygger och driftar SaaS-plattformar för svenska företag — från produktstrategi och UX till lansering och långsiktig och trygg support.",
    kicker: "Tjänst · SaaS-utveckling",
    title: "SaaS-produkter byggda för att driva din verksamhet",
    intro:
      "Från första koncept till en live, underhållbar plattform — vi designar, bygger och driftar SaaS-produkter som team litar på varje dag.",
    overview: [
      "MYFASSET hjälper svenska företag att förvandla ett återkommande problem till en fokuserad SaaS-produkt. Vi börjar med affärsmålet, användarna och arbetsflödet som ska förbättras, och designar sedan den minsta användbara versionen som kan lanseras.",
      "Samma team stannar kvar efter lansering. Det ger färre överlämningar, snabbare beslut och en kodbas som är dokumenterad, testad och redo att växa när efterfrågan gör det.",
    ],
    deliverables: [
      "Produktupptäckt och omfattningsdefinition",
      "UX- och gränssnittsdesign för kärnflödet",
      "Multi-tenant-arkitektur och rollbaserad åtkomst",
      "Prenumerationsbetalning och kundonboarding",
      "Automatiserade tester, CI/CD och övervakning",
      "Lanseringsstöd och löpande underhåll",
    ],
    outcomes: [
      {
        title: "En produkt, inte en prototyp",
        description:
          "Första releasen är produktionsklar: autentisering, betalning, adminverktyg och kärnflödet som kunderna betalar för.",
      },
      {
        title: "Utrymme att växa",
        description:
          "Arkitekturen är byggd för fler kunder, roller och integrationer utan att behöva skrivas om.",
      },
      {
        title: "Ett ansvarigt team",
        description:
          "De som planerar arbetet bygger och supportar det också, så beslut försvinner inte i en överlämning.",
      },
    ],
    faqs: [
      {
        question: "Hur lång tid tar en SaaS-utveckling?",
        answer:
          "Första releasen avgränsas kring ett kärnflöde. Tidsplanen beror på integrationer, datamigrering och godkännandekrav; vi enas om milstolpar innan arbetet börjar.",
      },
      {
        question: "Kan ni arbeta med en befintlig kodbas?",
        answer:
          "Ja. Vi kan granska en befintlig produkt, stabilisera de kritiska flödena och bygga vidare utan att tvinga fram en omskrivning.",
      },
      {
        question: "Vem äger koden och infrastrukturen?",
        answer:
          "Du gör det. Vi lämnar över repository, infrastrukturaccess och dokumentation, och kan stanna för support om du vill.",
      },
      {
        question: "Erbjuder ni löpande support?",
        answer:
          "Ja. Övervakning, säkerhetsuppdateringar, buggfixar och mindre förbättringar kan ingå i ett månadsavtal.",
      },
    ],
    related: ["web-application-development", "custom-software-development"],
  },
  {
    slug: "web-application-development",
    name: "Webbapplikationer",
    metaTitle: "Webbapplikationer | MYFASSET",
    metaDescription:
      "MYFASSET bygger säkra och snabba webbapplikationer för svenska företag — digitala kundportaler, dashboards och interna verktyg som förenklar vardagen.",
    kicker: "Tjänst · Webbapplikationer",
    title: "Webbapplikationer som förenklar det dagliga arbetet",
    intro:
      "Kundportaler, dashboards och interna verktyg som ersätter kalkylark, manuella steg och system som inte pratar med varandra.",
    overview: [
      "En bra webbapplikation tar bort arbete i stället för att lägga till ännu en plats att hålla koll på. Vi kartlägger nuvarande process, identifierar stegen som kan försvinna och designar ett gränssnitt som gör det som återstår självklart.",
      "Vi bygger med underhållbar, beprövad teknik och kopplar rent till systemen du redan använder. Resultatet fungerar på desktop och mobil, laddar snabbt och kan byggas vidare utan att börja om.",
    ],
    deliverables: [
      "Processkartläggning och kravworkshopar",
      "Responsiv gränssnittsdesign och designsystem",
      "Autentisering, roller och behörigheter",
      "API- och tredjepartsintegrationer",
      "Rapporter, exporter och revisionsloggar",
      "Driftsättning, övervakning och överlämning",
    ],
    outcomes: [
      {
        title: "Mindre manuellt arbete",
        description:
          "Repetitiva steg, dubbelregistrering och kalkylarksöverlämningar ersätts av ett tydligt arbetsflöde.",
      },
      {
        title: "Ett system folk använder",
        description:
          "Gränssnittet är designat kring det faktiska arbetet, så införandet inte kräver en lång utbildning.",
      },
      {
        title: "Tryggt att förändra",
        description:
          "Tester, dokumentation och en ren arkitektur gör nästa funktion enklare än den förra.",
      },
    ],
    faqs: [
      {
        question: "Kan ni ersätta en kalkylarksbaserad process?",
        answer:
          "Ja. Vi kartlägger kalkylarket, enas om vilka regler som är viktiga och bygger en kontrollerad applikation kring samma arbetsflöde.",
      },
      {
        question: "Fungerar det på mobilen?",
        answer:
          "Gränssnittet är responsivt från start. För fältarbete kan vi designa ett mobilförst-flöde eller en kompletterande app.",
      },
      {
        question: "Kan det kopplas till våra befintliga system?",
        answer:
          "Ja, där det finns ett API eller en säker dataexport. Vi bekräftar integrationsmöjligheterna under upptäckten.",
      },
      {
        question: "Hur hanterar ni känsliga data?",
        answer:
          "Åtkomstkontroll, revisionsloggar och dataminimering är en del av designen. Vi följer era juridiska och säkerhetsmässiga krav.",
      },
    ],
    related: ["saas-development", "custom-software-development"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobilappar",
    metaTitle: "Mobilappar i Sverige | MYFASSET",
    metaDescription:
      "MYFASSET designar och bygger moderna, pålitliga mobilappar för iOS och Android — från kundnära produkter till fältverktyg som håller hela team igång.",
    kicker: "Tjänst · Mobilappar",
    title: "Mobilappar som kunderna faktiskt använder",
    intro:
      "iOS- och Android-appar som löser en uppgift bra, passar hur människor redan arbetar och går att underhålla efter lansering.",
    overview: [
      "Mobila produkter avgörs under de första minuterna. Vi fokuserar upplevelsen på uppgiften appen finns för, tar bort onödiga steg och designar för ostabila nätverk och verkliga förhållanden.",
      "Vi väljer native eller cross-platform-teknik utifrån produkten, inte utifrån mode. Oavsett val får du en testad app, en releaseprocess och en kodbas som ditt team kan äga.",
    ],
    deliverables: [
      "Mobil produktupptäckt och användarflöden",
      "Gränssnittsdesign för iOS och Android",
      "Native eller cross-platform-utveckling",
      "Pushnotiser, offlinestöd och säker inloggning",
      "Stöd för App Store och Google Play",
      "Analys, kraschrapportering och uppdateringar",
    ],
    outcomes: [
      {
        title: "En fokuserad första release",
        description:
          "Appen lanseras med kärnuppgiften löst, i stället för en lång meny av halvfärdiga funktioner.",
      },
      {
        title: "Byggd för verklig användning",
        description:
          "Offlinelägen, långsamma anslutningar och små skärmar behandlas som normala förhållanden, inte undantag.",
      },
      {
        title: "En tydlig releaseväg",
        description:
          "Butikslistningar, versionshantering och uppdateringsrutiner dokumenteras så att releaser blir repeterbara.",
      },
    ],
    faqs: [
      {
        question: "Ska vi bygga native eller cross-platform?",
        answer:
          "Det beror på interaktion, prestanda och hårdvarukrav. Vi rekommenderar ett alternativ under upptäckten och förklarar avvägningarna.",
      },
      {
        question: "Hanterar ni publicering i App Store och Google Play?",
        answer:
          "Ja. Vi förbereder listningarna, hanterar den tekniska publiceringen och dokumenterar releaseprocessen för ditt team.",
      },
      {
        question: "Kan appen fungera offline?",
        answer:
          "Ja, där arbetsflödet tillåter det. Vi designar synkronisering, konflikthantering och tydliga offlinelägen.",
      },
      {
        question: "Kan ni uppdatera en befintlig app?",
        answer:
          "Ja. Vi kan granska den befintliga kodbasen, åtgärda kritiska problem och planera en säker väg framåt.",
      },
    ],
    related: ["web-application-development", "saas-development"],
  },
  {
    slug: "custom-software-development",
    name: "Skräddarsydd mjukvara",
    metaTitle: "Skräddarsydd mjukvara | MYFASSET",
    metaDescription:
      "MYFASSET bygger skräddarsydd mjukvara kring hur din verksamhet fungerar — interna verktyg, integrationer och plattformar som tar bort manuella steg.",
    kicker: "Tjänst · Skräddarsydd mjukvara",
    title: "Skräddarsydd mjukvara formad efter ditt arbetsflöde",
    intro:
      "Interna verktyg, integrationer och automatisering för processer som ingen standardprodukt riktigt passar.",
    overview: [
      "Vissa processer är för specifika för en standardprodukt och för viktiga för ett kalkylark. Vi bygger fokuserad mjukvara kring hur ditt team redan arbetar och tar sedan bort de manuella stegen som saktar ner det.",
      "Skräddarsytt behöver inte betyda ömtåligt. Vi håller omfattningen snäv, använder beprövad teknik och dokumenterar resultatet så att ditt team kan driva och vidareutveckla det.",
    ],
    deliverables: [
      "Kartläggning av arbetsflöden och integrationer",
      "Datamodell och systemarkitektur",
      "Interna verktyg och admingränssnitt",
      "API-integrationer och automatiska importer",
      "Rollbaserad åtkomst och revisionsloggning",
      "Dokumentation, utbildning och överlämning",
    ],
    outcomes: [
      {
        title: "En källa till sanning",
        description:
          "Data slutar leva i inkorgar, kalkylark och separata verktyg som säger emot varandra.",
      },
      {
        title: "Automatisering där den lönar sig",
        description:
          "Vi tar bort repetitiva steg som skapar fel, inte det omdöme som behöver en människa.",
      },
      {
        title: "Mjukvara du kan äga",
        description:
          "Kod, infrastruktur och dokumentation lämnas över rent, utan dold beroende av oss.",
      },
    ],
    faqs: [
      {
        question: "När är skräddarsydd mjukvara rätt val?",
        answer:
          "När processen är central för verksamheten, en standardprodukt tvingar fram dyra workarounds eller integrationsarbetet håller på att bli produkten.",
      },
      {
        question: "Kan ni integrera med våra nuvarande verktyg?",
        answer:
          "Ja, där verktygen har ett API eller en säker export. Vi bekräftar möjligheterna innan vi låser en omfattning.",
      },
      {
        question: "Kan vårt team underhålla det?",
        answer:
          "Vi dokumenterar arkitekturen, skriver tester och kan utbilda dina utvecklare. Du är inte beroende av oss för att det ska fungera.",
      },
      {
        question: "Hur undviker ni scope creep?",
        answer:
          "Vi enas om minsta användbara release och en synlig backlog. Nya idéer prioriteras mot det ursprungliga målet, inte läggs till i tysthet.",
      },
    ],
    related: ["web-application-development", "saas-development"],
  },
];

export const services: Record<Locale, ServiceContent[]> = {
  en: enServices,
  sv: svServices,
};

export const serviceIndex: Record<Locale, ServiceIndexContent> = {
  en: {
    metaTitle: "Software Development Services | MYFASSET",
    metaDescription:
      "Explore MYFASSET's modern software development services: SaaS platforms, web applications, mobile apps and custom software for Swedish businesses.",
    kicker: "Services",
    title: "Software development, scoped around the problem",
    intro:
      "Four services, one senior team. We can take a product from first idea to live operation, or step in where an existing system needs to move forward.",
    cardCta: "Explore service",
  },
  sv: {
    metaTitle: "Tjänster inom mjukvaruutveckling | MYFASSET",
    metaDescription:
      "Utforska MYFASSETs tjänster inom mjukvaruutveckling: SaaS-plattformar, webbapplikationer, mobilappar och skräddarsydd mjukvara för växande svenska företag.",
    kicker: "Tjänster",
    title: "Mjukvaruutveckling, avgränsad kring problemet",
    intro:
      "Fyra tjänster, ett senior team. Vi kan ta en produkt från första idé till drift, eller kliva in där ett befintligt system behöver komma vidare.",
    cardCta: "Utforska tjänsten",
  },
};

export const servicePageCopy: Record<Locale, ServicePageCopy> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    overviewTitle: "What the service includes",
    deliverablesTitle: "Typical deliverables",
    outcomesTitle: "What you get",
    faqTitle: "Common questions",
    relatedTitle: "Related services",
    relatedCta: "View service",
    ctaTitle: "Not sure which service fits?",
    ctaText:
      "Tell us what you are trying to solve. We will recommend the smallest useful next step — even if that is not a full build.",
    ctaButton: "Talk to MYFASSET",
    backToServices: "Back to all services",
    serviceLabel: "Service",
  },
  sv: {
    breadcrumbHome: "Hem",
    breadcrumbServices: "Tjänster",
    overviewTitle: "Det här ingår",
    deliverablesTitle: "Typiska leverabler",
    outcomesTitle: "Det här får du",
    faqTitle: "Vanliga frågor",
    relatedTitle: "Relaterade tjänster",
    relatedCta: "Visa tjänst",
    ctaTitle: "Osäker på vilken tjänst som passar?",
    ctaText:
      "Berätta vad du försöker lösa. Vi föreslår minsta användbara nästa steg — även om det inte är en full utveckling.",
    ctaButton: "Prata med MYFASSET",
    backToServices: "Tillbaka till alla tjänster",
    serviceLabel: "Tjänst",
  },
};

export function getServices(locale: Locale): ServiceContent[] {
  return services[locale];
}

export function getService(
  locale: Locale,
  slug: string,
): ServiceContent | undefined {
  return services[locale].find((service) => service.slug === slug);
}
