import type { Locale } from "@/lib/types";

export interface PageCopy {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
}

export interface AboutPageCopy extends PageCopy {
  factsTitle: string;
  factLabels: {
    legalName: string;
    orgNumber: string;
    founded: string;
    basedIn: string;
    focus: string;
    languages: string;
  };
  factValues: {
    founded: string;
    focus: string;
    languages: string;
  };
  focusTitle: string;
  focus: string[];
  principlesTitle: string;
  principlesIntro: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

export interface ContactPageCopy extends PageCopy {
  directTitle: string;
  directText: string;
  responseTitle: string;
  responseText: string;
  faqTitle: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface ProductsPageCopy extends PageCopy {
  gridTitle: string;
  gridIntro: string;
  approachTitle: string;
  approach: Array<{ title: string; description: string }>;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

export const aboutPage: Record<Locale, AboutPageCopy> = {
  en: {
    metaTitle: "About MYFASSET | Swedish Software Company",
    metaDescription:
      "MYFASSET is the brand of Myfasset AB, a Swedish software company in Halmstad. Since 2021 we have designed, built and shipped SaaS, web and mobile products.",
    kicker: "About MYFASSET",
    title: "A Swedish software company built around the work",
    intro:
      "Myfasset AB is a small, senior software team in Halmstad. We design, build and run digital products for businesses that depend on them every day.",
    factsTitle: "Company facts",
    factLabels: {
      legalName: "Legal name",
      orgNumber: "Organisation number",
      founded: "Founded",
      basedIn: "Based in",
      focus: "Focus",
      languages: "Languages",
    },
    factValues: {
      founded: "2 February 2021",
      focus: "SaaS, web and mobile products",
      languages: "Swedish and English",
    },
    focusTitle: "What we focus on",
    focus: [
      "Products with a clear job to do, not feature lists.",
      "Interfaces that explain themselves and respect the user.",
      "Code that another developer can read, test and extend.",
      "A long-term relationship instead of a one-off handover.",
    ],
    principlesTitle: "How we make decisions",
    principlesIntro:
      "Four commitments shape the work: clarity, reliability, security and momentum. They are the questions we ask before anything ships.",
    ctaTitle: "Want to work with a small, accountable team?",
    ctaText:
      "Tell us what you are building and where the friction is. We will reply with a clear next step, even if the answer is that you do not need us yet.",
    ctaButton: "Talk to MYFASSET",
  },
  sv: {
    metaTitle: "Om MYFASSET | Svenskt mjukvaruföretag",
    metaDescription:
      "MYFASSET är varumärket för Myfasset AB, ett svenskt mjukvaruföretag i Halmstad. Sedan 2021 har vi designat, byggt och levererat SaaS, webb och mobil.",
    kicker: "Om MYFASSET",
    title: "Ett svenskt mjukvaruföretag byggt kring arbetet",
    intro:
      "Myfasset AB är ett litet, seniora mjukvaruteam i Halmstad. Vi designar, bygger och driver digitala produkter för företag som är beroende av dem varje dag.",
    factsTitle: "Företagsfakta",
    factLabels: {
      legalName: "Juridiskt namn",
      orgNumber: "Organisationsnummer",
      founded: "Grundat",
      basedIn: "Bas i",
      focus: "Fokus",
      languages: "Språk",
    },
    factValues: {
      founded: "2 februari 2021",
      focus: "SaaS, webb och mobil",
      languages: "Svenska och engelska",
    },
    focusTitle: "Det här fokuserar vi på",
    focus: [
      "Produkter med en tydlig uppgift, inte långa funktionslistor.",
      "Gränssnitt som förklarar sig själva och respekterar användaren.",
      "Kod som en annan utvecklare kan läsa, testa och bygga vidare på.",
      "En långsiktig relation i stället för en engångsöverlämning.",
    ],
    principlesTitle: "Så fattar vi beslut",
    principlesIntro:
      "Fyra åtaganden formar arbetet: tydlighet, pålitlighet, säkerhet och framfart. Det är frågorna vi ställer innan något levereras.",
    ctaTitle: "Vill du arbeta med ett litet och ansvarigt team?",
    ctaText:
      "Berätta vad du bygger och var friktionen sitter. Vi svarar med ett tydligt nästa steg, även om svaret är att du inte behöver oss ännu.",
    ctaButton: "Prata med MYFASSET",
  },
};

export const contactPage: Record<Locale, ContactPageCopy> = {
  en: {
    metaTitle: "Contact MYFASSET | Software Development",
    metaDescription:
      "Contact MYFASSET directly in Halmstad about a SaaS platform, web application or mobile app. Send a short brief, call us or email info@myfasset.se.",
    kicker: "Contact",
    title: "Tell us what you are building",
    intro:
      "You will speak directly with the people who design and build the product. Send a short brief, ask a question or book a call.",
    directTitle: "Direct contact",
    directText:
      "Email and phone reach the same small team. There is no sales queue and no account manager between you and the work.",
    responseTitle: "What happens next",
    responseText:
      "We read every message and reply with a clear next step: a short call, a workshop or an honest answer that we are not the right fit.",
    faqTitle: "Before you write",
    faqs: [
      {
        question: "What should I include in the first message?",
        answer:
          "A sentence about the business, the problem you want to solve, who will use the product and any deadline or budget range you already know.",
      },
      {
        question: "Do you work with companies outside Halmstad?",
        answer:
          "Yes. We work with businesses across Sweden and deliver remotely, with on-site workshops in Gothenburg, Malmö and Stockholm when useful.",
      },
      {
        question: "Can you sign an NDA before we talk?",
        answer:
          "Yes. Send yours or ask for a simple mutual NDA. We keep early conversations confidential either way.",
      },
      {
        question: "Do you take on small projects?",
        answer:
          "Sometimes. A focused review, prototype or one-release engagement can be the right first step. Tell us the scope and we will be direct about fit.",
      },
    ],
  },
  sv: {
    metaTitle: "Kontakt MYFASSET | Mjukvaruutveckling",
    metaDescription:
      "Kontakta MYFASSET i Halmstad om en SaaS-plattform, webbapplikation eller mobilapp. Skicka en kort beskrivning, ring oss eller mejla info@myfasset.se.",
    kicker: "Kontakt",
    title: "Berätta vad du bygger",
    intro:
      "Du pratar direkt med de som designar och bygger produkten. Skicka en kort beskrivning, ställ en fråga eller boka ett samtal.",
    directTitle: "Direktkontakt",
    directText:
      "E-post och telefon når samma lilla team. Det finns ingen säljkö och ingen account manager mellan dig och arbetet.",
    responseTitle: "Vad händer sedan",
    responseText:
      "Vi läser varje meddelande och svarar med ett tydligt nästa steg: ett kort samtal, en workshop eller ett ärligt svar att vi inte är rätt matchning.",
    faqTitle: "Innan du skriver",
    faqs: [
      {
        question: "Vad bör jag ta med i första meddelandet?",
        answer:
          "En mening om verksamheten, problemet du vill lösa, vilka som ska använda produkten och eventuell deadline eller budgetram du redan känner till.",
      },
      {
        question: "Arbetar ni med företag utanför Halmstad?",
        answer:
          "Ja. Vi arbetar med företag i hela Sverige och levererar på distans, med workshopar på plats i Göteborg, Malmö och Stockholm när det hjälper.",
      },
      {
        question: "Kan ni skriva på ett NDA innan vi pratar?",
        answer:
          "Ja. Skicka ditt eller be om ett enkelt ömsesidigt NDA. Vi håller tidiga samtal konfidentiella oavsett.",
      },
      {
        question: "Tar ni små projekt?",
        answer:
          "Ibland. En fokuserad granskning, prototyp eller en release kan vara rätt första steg. Berätta omfattningen så är vi tydliga med matchningen.",
      },
    ],
  },
};

export const productsPage: Record<Locale, ProductsPageCopy> = {
  en: {
    metaTitle: "Products Built by MYFASSET | Software Studio",
    metaDescription:
      "Explore the products built and run by MYFASSET, including Saloon Sweden and My Sweet Desserts — live websites designed and built for real customers.",
    kicker: "Products",
    title: "Software we build, run and stand behind",
    intro:
      "A small portfolio of live products, designed and built by the same team that works with our clients. Each one solves a specific, real-world job.",
    gridTitle: "Live products",
    gridIntro:
      "These are not concept screens. They are live sites with real customers, built with the same standards we bring to client work.",
    approachTitle: "How we treat product work",
    approach: [
      {
        title: "Designed for the customer",
        description:
          "Every screen starts with the person using it: what they need to decide, book or buy, and what should get out of the way.",
      },
      {
        title: "Built to be maintained",
        description:
          "The same stack, testing and documentation standards apply whether the product is ours or yours.",
      },
      {
        title: "Run after launch",
        description:
          "A launch is a checkpoint, not the finish line. We monitor, fix and improve the products we put our name on.",
      },
    ],
    ctaTitle: "Have a product that needs the same care?",
    ctaText:
      "Tell us what you are building. We will help you scope the smallest useful release and be honest about what it takes to run it well.",
    ctaButton: "Talk to MYFASSET",
  },
  sv: {
    metaTitle: "Produkter byggda av MYFASSET | Programvara",
    metaDescription:
      "Utforska produkterna som byggs och drivs av MYFASSET, bland annat Saloon Sweden och My Sweet Desserts — live-webbplatser som används av riktiga kunder.",
    kicker: "Produkter",
    title: "Mjukvara vi bygger, driver och står för",
    intro:
      "En liten portfölj av liveprodukter, designade och byggda av samma team som arbetar med våra kunder. Varje produkt löser en tydlig uppgift i verkligheten.",
    gridTitle: "Liveprodukter",
    gridIntro:
      "Det här är inte konceptskisser. Det är live-webbplatser med riktiga kunder, byggda med samma standard som vi använder i kundarbete.",
    approachTitle: "Så ser vi på produktarbete",
    approach: [
      {
        title: "Designat för kunden",
        description:
          "Varje skärm börjar med personen som använder den: vad de behöver besluta, boka eller köpa, och vad som ska stå i vägen.",
      },
      {
        title: "Byggt för att underhållas",
        description:
          "Samma teknikstack, tester och dokumentationsstandard gäller oavsett om produkten är vår eller din.",
      },
      {
        title: "Drivs efter lansering",
        description:
          "En lansering är en kontrollpunkt, inte mållinjen. Vi övervakar, fixar och förbättrar produkterna vi sätter vårt namn på.",
      },
    ],
    ctaTitle: "Har du en produkt som behöver samma omsorg?",
    ctaText:
      "Berätta vad du bygger. Vi hjälper dig avgränsa minsta användbara release och är ärliga om vad som krävs för att driva den väl.",
    ctaButton: "Prata med MYFASSET",
  },
};
