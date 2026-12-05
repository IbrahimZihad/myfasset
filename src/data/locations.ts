import type { Locale } from "@/lib/types";

export interface LocationContent {
  slug: string;
  city: string;
  region: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  overview: string[];
  highlights: Array<{ title: string; description: string }>;
  services: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export interface LocationIndexContent {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  cardCta: string;
}

export interface LocationPageCopy {
  breadcrumbHome: string;
  breadcrumbLocations: string;
  overviewTitle: string;
  servicesTitle: string;
  highlightsTitle: string;
  faqTitle: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  backToLocations: string;
  locationLabel: string;
}

const allServiceSlugs = [
  "saas-development",
  "web-application-development",
  "mobile-app-development",
  "custom-software-development",
];

const enLocations: LocationContent[] = [
  {
    slug: "halmstad",
    city: "Halmstad",
    region: "Halland",
    metaTitle: "Software Development in Halmstad | MYFASSET",
    metaDescription:
      "Work with a Halmstad software team on SaaS platforms, web applications and mobile apps. Local meetings, senior developers and direct long-term support.",
    kicker: "Location · Halmstad",
    title: "Software development in Halmstad",
    intro:
      "Based in Halmstad, we build SaaS platforms, web applications and mobile apps for local businesses — with the option to meet in person.",
    overview: [
      "Halmstad is our home. Myfasset AB is registered here, and it is where we do our focused work: designing, building and running software products for businesses that need more than a template.",
      "Being local means we can meet at your office, walk through a workflow on a whiteboard and stay close to the people who will actually use the product. It also means decisions do not have to travel through a remote agency layer.",
    ],
    highlights: [
      {
        title: "Meet in person",
        description:
          "Workshops, reviews and kick-offs can happen at your office or ours in Halmstad.",
      },
      {
        title: "Local accountability",
        description:
          "You know the company and the people responsible for the work, and you can reach them directly.",
      },
      {
        title: "Built for Swedish business",
        description:
          "We understand Swedish working culture, data expectations and the pace small teams operate at.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Do you only work with Halmstad companies?",
        answer:
          "No. Halmstad is our base, but we work with businesses across Sweden. Local meetings are simply easier when you are nearby.",
      },
      {
        question: "Can we meet before starting a project?",
        answer:
          "Yes. We can meet in Halmstad or online to understand the problem before either side commits to a scope.",
      },
      {
        question: "Do you support products after launch?",
        answer:
          "Yes. Monitoring, updates, fixes and improvements can continue as a monthly agreement.",
      },
    ],
  },
  {
    slug: "gothenburg",
    city: "Gothenburg",
    region: "Västra Götaland",
    metaTitle: "Software Development in Gothenburg | MYFASSET",
    metaDescription:
      "MYFASSET partners with Gothenburg businesses on SaaS, web and mobile products — remote-first delivery with practical on-site workshops when they help.",
    kicker: "Location · Gothenburg",
    title: "Software development for Gothenburg businesses",
    intro:
      "A Halmstad-based team working with Gothenburg companies on SaaS, web and mobile products, with remote-first delivery and on-site workshops.",
    overview: [
      "Gothenburg teams often need a senior partner who can move quickly without adding a large agency layer. We work remotely for most of the week, then come to Gothenburg for the moments that benefit from a room: discovery, design reviews and launch planning.",
      "The distance is short enough for regular in-person checkpoints and long enough that we do not waste your time in unnecessary meetings. You get direct access to the people building the product, with a clear scope and a visible backlog.",
    ],
    highlights: [
      {
        title: "Remote-first, not remote-only",
        description:
          "Day-to-day work happens online; key workshops and reviews can happen at your Gothenburg office.",
      },
      {
        title: "Senior involvement",
        description:
          "The people in the first workshop are the people writing the code, not a separate delivery team.",
      },
      {
        title: "A clear travel rhythm",
        description:
          "We agree upfront which moments need a physical meeting and which are better handled online.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "How often would you visit Gothenburg?",
        answer:
          "We agree a rhythm based on the project. A typical pattern is a kick-off, a mid-project review and a launch review, with remote check-ins in between.",
      },
      {
        question: "Can you work with our in-house developers?",
        answer:
          "Yes. We can lead a workstream, pair with your team or review architecture and delivery practices.",
      },
      {
        question: "Do you have an office in Gothenburg?",
        answer:
          "No. We are based in Halmstad and travel to Gothenburg for agreed workshops and reviews.",
      },
    ],
  },
  {
    slug: "malmo",
    city: "Malmö",
    region: "Skåne",
    metaTitle: "Software Development in Malmö | MYFASSET",
    metaDescription:
      "Remote-first software development for Malmö and Öresund businesses: SaaS platforms, web applications, mobile apps and secure custom internal tools.",
    kicker: "Location · Malmö",
    title: "Software development in Malmö",
    intro:
      "Remote-first software development for Malmö and Öresund businesses — SaaS platforms, web applications, mobile apps and custom internal tools.",
    overview: [
      "Malmö businesses often work across borders, languages and systems. We build software that fits that reality: clear interfaces, reliable integrations and documentation that makes sense to a team spread across locations.",
      "We work remotely by default and travel to Malmö for workshops, design reviews and launch support when a room full of people is more useful than another video call. The model keeps overhead low and keeps the people doing the work close to the decisions.",
    ],
    highlights: [
      {
        title: "Cross-border context",
        description:
          "We design for teams and customers who may work in Swedish, English or both.",
      },
      {
        title: "Integration-heavy products",
        description:
          "We are comfortable with APIs, data flows and systems that need to talk to each other.",
      },
      {
        title: "Remote-first delivery",
        description:
          "A low-overhead model with agreed on-site moments for the work that benefits from them.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Do you work with Danish or international clients?",
        answer:
          "Yes. We work in English and Swedish and can support teams operating across the Öresund region.",
      },
      {
        question: "Can you join an existing product team?",
        answer:
          "Yes. We can take a workstream, review the architecture or support your team through a specific release.",
      },
      {
        question: "How do you handle travel to Malmö?",
        answer:
          "We plan on-site workshops and reviews around the project. Most day-to-day collaboration happens remotely.",
      },
    ],
  },
  {
    slug: "stockholm",
    city: "Stockholm",
    region: "Stockholm",
    metaTitle: "Software Development in Stockholm | MYFASSET",
    metaDescription:
      "Stockholm teams use MYFASSET for senior SaaS, web and mobile development — clear scope, practical direct communication and no large-agency overhead.",
    kicker: "Location · Stockholm",
    title: "Software development for Stockholm teams",
    intro:
      "Stockholm teams work with MYFASSET for senior SaaS, web and mobile development without the overhead of a large agency.",
    overview: [
      "Stockholm moves quickly, and hiring a full in-house team is not always the right first step. We plug in as a focused product team: senior enough to make decisions, small enough to stay close to the work and accountable for the result.",
      "Most collaboration happens remotely, with travel to Stockholm for discovery, design reviews and launch planning when it helps. You get a clear scope, a visible backlog and direct access to the people building the product.",
    ],
    highlights: [
      {
        title: "Senior, not scaled",
        description:
          "A small team with the experience to challenge a brief and the focus to ship it.",
      },
      {
        title: "Low overhead",
        description:
          "No large account layer, no unnecessary meetings and no hand-off between sales and delivery.",
      },
      {
        title: "Works with your team",
        description:
          "We can lead, embed with your developers or review an existing product and delivery process.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Can you work with a Stockholm-based product team?",
        answer:
          "Yes. We can embed with your team, take a workstream or provide senior review and delivery support.",
      },
      {
        question: "Do you travel to Stockholm?",
        answer:
          "Yes, for agreed workshops and reviews. Most day-to-day work happens remotely.",
      },
      {
        question: "How do you keep a remote project accountable?",
        answer:
          "We agree milestones, a visible backlog and a working demo at every checkpoint. Progress is something you can inspect, not just a status report.",
      },
    ],
  },
];

const svLocations: LocationContent[] = [
  {
    slug: "halmstad",
    city: "Halmstad",
    region: "Halland",
    metaTitle: "Mjukvaruutveckling i Halmstad | MYFASSET",
    metaDescription:
      "Arbeta med ett mjukvaruteam i Halmstad inom SaaS-plattformar, webbapplikationer och mobilappar. Lokala möten, seniora utvecklare och långsiktig support.",
    kicker: "Plats · Halmstad",
    title: "Mjukvaruutveckling i Halmstad",
    intro:
      "Med bas i Halmstad bygger vi SaaS-plattformar, webbapplikationer och mobilappar för lokala företag — med möjlighet att träffas på plats.",
    overview: [
      "Halmstad är vårt hem. Myfasset AB är registrerat här, och det är här vi gör vårt fokuserade arbete: designar, bygger och driver mjukvaruprodukter för företag som behöver mer än en mall.",
      "Att vara lokal betyder att vi kan träffas på ditt kontor, gå igenom ett arbetsflöde på en whiteboard och vara nära dem som faktiskt ska använda produkten. Det betyder också att beslut inte behöver passera ett avlägset byrålager.",
    ],
    highlights: [
      {
        title: "Träffas på plats",
        description:
          "Workshopar, genomgångar och kickoffer kan ske på ditt kontor eller hos oss i Halmstad.",
      },
      {
        title: "Lokalt ansvar",
        description:
          "Du vet vilka som ansvarar för arbetet och kan nå dem direkt.",
      },
      {
        title: "Byggt för svensk verksamhet",
        description:
          "Vi förstår svensk arbetskultur, dataförväntningar och tempot i små team.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Arbetar ni bara med företag i Halmstad?",
        answer:
          "Nej. Halmstad är vår bas, men vi arbetar med företag i hela Sverige. Lokala möten är helt enkelt enklare när du är nära.",
      },
      {
        question: "Kan vi träffas innan ett projekt startar?",
        answer:
          "Ja. Vi kan träffas i Halmstad eller online för att förstå problemet innan någon av oss binder sig till en omfattning.",
      },
      {
        question: "Supportar ni produkten efter lansering?",
        answer:
          "Ja. Övervakning, uppdateringar, fixar och förbättringar kan fortsätta som ett månadsavtal.",
      },
    ],
  },
  {
    slug: "gothenburg",
    city: "Göteborg",
    region: "Västra Götaland",
    metaTitle: "Mjukvaruutveckling i Göteborg | MYFASSET",
    metaDescription:
      "MYFASSET samarbetar med företag i Göteborg inom SaaS, webb och mobil — distansförst leverans med praktiska workshopar gärna på plats när det hjälper.",
    kicker: "Plats · Göteborg",
    title: "Mjukvaruutveckling för företag i Göteborg",
    intro:
      "Ett team med bas i Halmstad som arbetar med Göteborgsföretag inom SaaS, webb och mobil — distansförst med workshopar på plats.",
    overview: [
      "Göteborgsteam behöver ofta en senior partner som kan röra sig snabbt utan att lägga till ett stort byrålager. Vi arbetar på distans större delen av veckan och kommer till Göteborg för de tillfällen som vinner på att vara i samma rum: upptäckt, designgenomgångar och lanseringsplanering.",
      "Avståndet är kort nog för regelbundna fysiska avstämningar och långt nog att vi inte slösar din tid på onödiga möten. Du får direktkontakt med dem som bygger produkten, med tydlig omfattning och en synlig backlog.",
    ],
    highlights: [
      {
        title: "Distansförst, inte bara distans",
        description:
          "Det dagliga arbetet sker online; viktiga workshopar och genomgångar kan ske på ditt kontor i Göteborg.",
      },
      {
        title: "Senior närvaro",
        description:
          "De som är med i första workshopen är de som skriver koden, inte ett separat leveransteam.",
      },
      {
        title: "En tydlig reseplan",
        description:
          "Vi enas i förväg om vilka tillfällen som behöver ett fysiskt möte och vilka som fungerar bättre online.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Hur ofta besöker ni Göteborg?",
        answer:
          "Vi enas om en rytm utifrån projektet. Ett vanligt mönster är kickoff, en mittprojektsgenomgång och en lanseringsgenomgång, med digitala avstämningar däremellan.",
      },
      {
        question: "Kan ni arbeta med våra interna utvecklare?",
        answer:
          "Ja. Vi kan leda ett arbetsflöde, arbeta i par med ditt team eller granska arkitektur och leveranspraxis.",
      },
      {
        question: "Har ni kontor i Göteborg?",
        answer:
          "Nej. Vi har bas i Halmstad och reser till Göteborg för överenskomna workshopar och genomgångar.",
      },
    ],
  },
  {
    slug: "malmo",
    city: "Malmö",
    region: "Skåne",
    metaTitle: "Mjukvaruutveckling i Malmö | MYFASSET",
    metaDescription:
      "Distansförst mjukvaruutveckling för företag i Malmö och Öresund: SaaS-plattformar, webbapplikationer, mobilappar och skräddarsydda säkra interna verktyg.",
    kicker: "Plats · Malmö",
    title: "Mjukvaruutveckling i Malmö",
    intro:
      "Distansförst mjukvaruutveckling för företag i Malmö och Öresund — SaaS-plattformar, webbapplikationer, mobilappar och skräddarsydda interna verktyg.",
    overview: [
      "Företag i Malmö arbetar ofta över gränser, språk och system. Vi bygger mjukvara som passar den verkligheten: tydliga gränssnitt, pålitliga integrationer och dokumentation som fungerar för ett team utspritt på flera platser.",
      "Vi arbetar på distans som standard och reser till Malmö för workshopar, designgenomgångar och lanseringsstöd när ett rum fullt av människor är mer användbart än ännu ett videosamtal. Modellen håller overhead låg och de som gör arbetet nära besluten.",
    ],
    highlights: [
      {
        title: "Kontext över gränser",
        description:
          "Vi designar för team och kunder som kan arbeta på svenska, engelska eller båda.",
      },
      {
        title: "Integrationsunga produkter",
        description:
          "Vi är vana vid API:er, dataflöden och system som behöver prata med varandra.",
      },
      {
        title: "Distansförst leverans",
        description:
          "En låg overhead-modell med överenskomna tillfällen på plats för arbetet som vinner på det.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Arbetar ni med danska eller internationella kunder?",
        answer:
          "Ja. Vi arbetar på engelska och svenska och kan stötta team som verkar i Öresundsregionen.",
      },
      {
        question: "Kan ni ansluta till ett befintligt produktteam?",
        answer:
          "Ja. Vi kan ta ett arbetsflöde, granska arkitekturen eller stötta ditt team genom en specifik release.",
      },
      {
        question: "Hur hanterar ni resor till Malmö?",
        answer:
          "Vi planerar workshopar och genomgångar på plats utifrån projektet. Det mesta av det dagliga samarbetet sker på distans.",
      },
    ],
  },
  {
    slug: "stockholm",
    city: "Stockholm",
    region: "Stockholm",
    metaTitle: "Mjukvaruutveckling i Stockholm | MYFASSET",
    metaDescription:
      "Företag i Stockholm anlitar MYFASSET för senior SaaS-, webb- och mobilutveckling — tydlig omfattning, direkt kommunikation och inga stora byråkostnader.",
    kicker: "Plats · Stockholm",
    title: "Mjukvaruutveckling för team i Stockholm",
    intro:
      "Team i Stockholm anlitar MYFASSET för senior SaaS-, webb- och mobilutveckling utan overheaden från en stor byrå.",
    overview: [
      "Stockholm rör sig snabbt, och att anställa ett helt internt team är inte alltid rätt första steg. Vi kopplar in som ett fokuserat produktteam: tillräckligt seniora för att fatta beslut, tillräckligt små för att vara nära arbetet och ansvariga för resultatet.",
      "Det mesta av samarbetet sker på distans, med resor till Stockholm för upptäckt, designgenomgångar och lanseringsplanering när det hjälper. Du får tydlig omfattning, en synlig backlog och direktkontakt med dem som bygger produkten.",
    ],
    highlights: [
      {
        title: "Senior, inte uppskalad",
        description:
          "Ett litet team med erfarenhet att utmana en brief och fokus att leverera den.",
      },
      {
        title: "Låg overhead",
        description:
          "Inget stort accountlager, inga onödiga möten och ingen överlämning mellan sälj och leverans.",
      },
      {
        title: "Arbetar med ditt team",
        description:
          "Vi kan leda, arbeta inbäddat med dina utvecklare eller granska en befintlig produkt och leveransprocess.",
      },
    ],
    services: allServiceSlugs,
    faqs: [
      {
        question: "Kan ni arbeta med ett produktteam i Stockholm?",
        answer:
          "Ja. Vi kan arbeta inbäddat med ditt team, ta ett arbetsflöde eller ge senior granskning och leveransstöd.",
      },
      {
        question: "Reser ni till Stockholm?",
        answer:
          "Ja, för överenskomna workshopar och genomgångar. Det mesta av det dagliga arbetet sker på distans.",
      },
      {
        question: "Hur håller ni ett distansprojekt ansvarigt?",
        answer:
          "Vi enas om milstolpar, en synlig backlog och en fungerande demo vid varje kontrollpunkt. Framsteg är något du kan granska, inte bara en statusrapport.",
      },
    ],
  },
];

export const locations: Record<Locale, LocationContent[]> = {
  en: enLocations,
  sv: svLocations,
};

export const locationIndex: Record<Locale, LocationIndexContent> = {
  en: {
    metaTitle: "Software Development Across Sweden | MYFASSET",
    metaDescription:
      "MYFASSET works with businesses in Halmstad, Gothenburg, Malmö and Stockholm — delivering software remotely across Sweden and on site when needed.",
    kicker: "Locations",
    title: "Software development across Sweden",
    intro:
      "Based in Halmstad, working with teams across Sweden. Most delivery happens remotely; on-site workshops and reviews happen when they add value.",
    cardCta: "Explore location",
  },
  sv: {
    metaTitle: "Mjukvaruutveckling i hela Sverige | MYFASSET",
    metaDescription:
      "MYFASSET arbetar med företag i Halmstad, Göteborg, Malmö och Stockholm — vi levererar mjukvara på distans i hela Sverige och på plats när det behövs.",
    kicker: "Platser",
    title: "Mjukvaruutveckling i hela Sverige",
    intro:
      "Med bas i Halmstad arbetar vi med team i hela Sverige. Det mesta sker på distans; workshopar och genomgångar på plats när det tillför värde.",
    cardCta: "Utforska platsen",
  },
};

export const locationPageCopy: Record<Locale, LocationPageCopy> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbLocations: "Locations",
    overviewTitle: "Software development in {city}",
    servicesTitle: "Services available in {city}",
    highlightsTitle: "How we work with {city} teams",
    faqTitle: "Common questions",
    ctaTitle: "Working with a team in {city}?",
    ctaText:
      "Tell us what you are building and where the friction is. We will reply with a clear next step, whether that is a workshop, a review or a full build.",
    ctaButton: "Talk to MYFASSET",
    backToLocations: "Back to all locations",
    locationLabel: "Location",
  },
  sv: {
    breadcrumbHome: "Hem",
    breadcrumbLocations: "Platser",
    overviewTitle: "Mjukvaruutveckling i {city}",
    servicesTitle: "Tjänster tillgängliga i {city}",
    highlightsTitle: "Så arbetar vi med team i {city}",
    faqTitle: "Vanliga frågor",
    ctaTitle: "Arbetar du med ett team i {city}?",
    ctaText:
      "Berätta vad du bygger och var friktionen sitter. Vi svarar med ett tydligt nästa steg, oavsett om det är en workshop, en granskning eller en full utveckling.",
    ctaButton: "Prata med MYFASSET",
    backToLocations: "Tillbaka till alla platser",
    locationLabel: "Plats",
  },
};

export function getLocations(locale: Locale): LocationContent[] {
  return locations[locale];
}

export function getLocation(
  locale: Locale,
  slug: string,
): LocationContent | undefined {
  return locations[locale].find((location) => location.slug === slug);
}
