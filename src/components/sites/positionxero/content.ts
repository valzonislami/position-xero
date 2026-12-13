export const work = [
  {
    name: "Cognexa",
    href: "https://www.cognexa.co.za",
    result: "AI systems",
    category: "AUTOMATION + CUSTOM BUILDS",
    description:
      "Our own AI company: the automation and custom AI builds behind the AI-search work that ships with every engagement here.",
    tags: ["automation", "ai-search", "custom-ai"],
  },
  {
    name: "Tiny Homes SA",
    href: "https://www.positionxero.com/work#tiny-homes-sa",
    result: "Online quotes",
    category: "CONFIGURATOR + PAID SEARCH",
    description:
      "Prefab homes specced, priced and enquired for without a showroom visit.",
    tags: ["lead-gen", "e-commerce", "paid-ads"],
  },
  {
    name: "Otaku Kulture",
    href: "https://www.positionxero.com/work#otaku-kulture",
    result: "Online orders",
    category: "STORE + SOCIAL DEMAND",
    description:
      "Anime and car-culture merch sold to a fandom that scrolls first and checks out fast.",
    tags: ["e-commerce", "paid-ads", "seo"],
  },
  {
    name: "Cajee Botes",
    href: "https://www.positionxero.com/work#cajee-botes",
    result: "WhatsApp bookings",
    category: "LOCAL SEO + BOOKING",
    description:
      "Orthotics, prosthetics and compression care: assessments booked on WhatsApp, found locally.",
    tags: ["healthcare", "local-seo", "booking"],
  },
  {
    name: "Vital Socks",
    href: "https://www.positionxero.com/work#vital-socks",
    result: "Online store",
    category: "CUSTOM SHOPIFY + SEO",
    description:
      "Compression socks for nurses, runners and long office days, with a fit finder that sizes every pair by the ankle.",
    tags: ["e-commerce", "web-design", "seo"],
  },
  {
    name: "Austek Engineering",
    href: "https://www.positionxero.com/work#austek-engineering",
    result: "Quote requests",
    category: "INDUSTRIAL SITE + LOCAL SEO",
    description:
      "Coded welding and stainless steel fabrication for Gauteng’s production plants, with every service set out and a quote request one click away.",
    tags: ["industrial", "web-design", "local-seo"],
  },
  {
    name: "Peak Leads",
    href: "https://www.positionxero.com/work#peak-leads",
    result: "Booked calls",
    category: "3D SITE + SEO",
    description:
      "Lead generation for South African trades: a scroll-driven 3D site, a page for every service and a call booking flow.",
    tags: ["lead-gen", "web-design", "seo"],
  },
];

export const news = [
  {
    date: "2026 12.09",
    href: "https://www.positionxero.com/blog/does-blogging-help-seo",
    title: "Does blogging still help SEO for a small business website?",
  },
  {
    date: "2026 12.08",
    href: "https://www.positionxero.com/blog/pay-monthly-website-south-africa",
    title: "Paying for your website monthly: what to check before you sign",
  },
  {
    date: "2026 12.02",
    href: "https://www.positionxero.com/blog/move-website-domain-email",
    title: "Changing web designers? How to move your website, domain and email",
  },
];

type Card = {
  title: string;
  body?: string;
  href?: string;
  tag?: string;
  number?: string;
  more?: string;
  photo?: { src: string; alt: string };
};
type Section = {
  id?: string;
  label: string;
  title: string;
  intro?: string;
  ordered: boolean;
  cards: Card[];
  cta: { href: string; label: string }[];
};
export const sections: Section[] = [
  {
    label: "The Problem",
    title: "Where the leads go missing",
    ordered: false,
    cards: [
      {
        number: "01",
        title: '"Website looks great but doesn’t convert"',
        body: "A site can look beautiful, cost a lot and still bring in no leads. We build pages engineered to turn visitors into booked calls.",
      },
      {
        number: "02",
        title: '"Invisible on Google and AI search"',
        body: "If you’re not on page 1, or in ChatGPT and Perplexity answers, your competitors are. We change that with SEO built for how people search in 2026 and beyond, on Google and in AI tools.",
      },
      {
        number: "03",
        title: '"Running ads but not getting leads"',
        body: "Clicks without conversions mean bad targeting, bad copy or a broken funnel. We fix each one, from the ad to the landing page to the follow-up.",
      },
    ],
    cta: [],
  },
  {
    label: "What We Do",
    title: "The website and the search come first",
    intro:
      "Your leads land on your website and find it through search, so that’s where we start. Lead generation runs on both, and Google and Meta Ads add speed when you want leads sooner.",
    ordered: false,
    cards: [
      {
        href: "https://www.positionxero.com/web-design-south-africa",
        title: "Web development & landing pages",
        body: "Websites built in code and landing pages that load fast, say what you do in the first screen, and turn visitors into calls and form fills.",
        more: "Explore Web Development →",
      },
      {
        href: "https://www.positionxero.com/seo",
        title: "AI & traditional SEO",
        body: "Search work for Google results and the answers ChatGPT, Perplexity and Gemini give, so the people searching for what you do can find you.",
        more: "Explore SEO →",
      },
      {
        href: "https://www.positionxero.com/seo",
        title: "LLM SEO",
        body: "Optimise your brand to appear in AI-generated answers, so it’s the one the assistant recommends.",
        more: "Explore LLM SEO →",
      },
      {
        href: "https://www.positionxero.com/packages#more",
        title: "Something bigger",
        body: "Online stores, bigger or multi-location websites and immersive builds, priced on your brief.",
        more: "Tell us what you need →",
      },
      {
        href: "https://www.positionxero.com/packages#more",
        title: "Google Ads",
        body: "Search, Display, Shopping and YouTube for when you need leads sooner than SEO can bring them, sent to a page built to convert.",
        more: "Priced on your brief →",
      },
      {
        href: "https://www.positionxero.com/packages#more",
        title: "Meta Ads",
        body: "Facebook & Instagram campaigns that target your exact buyer persona and turn scrollers into qualified leads.",
        more: "Priced on your brief →",
      },
    ],
    cta: [
      {
        label: "See the packages →",
        href: "https://www.positionxero.com/packages",
      },
      {
        label: "WhatsApp us →",
        href: "https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27d%20like%20a%20website%20for%20my%20business.",
      },
    ],
  },
  {
    label: "Why Position Xero",
    title: "Why businesses work with us",
    ordered: false,
    cards: [
      {
        title: "Measured in leads and revenue",
        tag: "No vanity metrics",
        body: "We measure cost per lead, return on ad spend and revenue rather than impressions and reach, so every conversation starts with the numbers that affect your bottom line.",
      },
      {
        title: "No lock-in contracts",
        tag: "No lock-in",
        body: "Month-to-month agreements only. We earn your business every single month with results, and we never trap you in a 12-month retainer.",
      },
      {
        title: "Full transparency",
        tag: "Open-book reporting",
        body: "You see every rand spent and every decision we make, in plain-English reports.",
      },
    ],
    cta: [],
  },
  {
    label: "Our Process",
    title: "Up and running in 3 steps",
    intro:
      "There’s no long onboarding. This is what happens between your first message and your site going live.",
    ordered: true,
    cards: [
      {
        number: "01",
        title: "Say hello on WhatsApp",
        tag: "No forms or calls needed. We reply within 24 hours.",
        body: "Tell us about your business and what you need. We point you to the package that fits, or price your brief if it’s bigger.",
      },
      {
        number: "02",
        title: "Your plan, in writing",
        tag: "Nothing starts until you’ve said yes.",
        body: "Pick a package, or for bigger work we write down what we’ll build, the price and the timeline before you sign.",
      },
      {
        number: "03",
        title: "Live, then looked after",
        tag: "Package sites go live within 7 days of getting your details.",
        body: "We build it, put it live and keep looking after it, with the changes, posts and reports your package includes.",
      },
    ],
    cta: [],
  },
  {
    label: "Industries",
    title: "Industries we serve",
    intro:
      "The kinds of businesses we already build for, from the sites on our work page.",
    ordered: false,
    cards: [
      {
        title: "Service businesses & trades",
      },
      {
        title: "Healthcare practices",
      },
      {
        title: "Online stores",
      },
      {
        title: "Industrial & engineering",
      },
    ],
    cta: [],
  },
  {
    label: "Markets",
    title: "Where we work",
    intro:
      "We work with businesses across South Africa, and we’re based in Centurion. Everything happens online, over WhatsApp and video, so where you are in the country makes no difference. The pages below cover each area and service.",
    ordered: false,
    cards: [
      {
        href: "https://www.positionxero.com/seo-south-africa",
        title: "SEO, South Africa",
        body: "Local SEO for South African service businesses, how to read an SEO quote, and how AI answers pick which businesses to name.",
        more: "See SA SEO →",
      },
      {
        href: "https://www.positionxero.com/web-design-south-africa",
        title: "Web developers, South Africa",
        body: "Every package site coded by hand from our own designs, built free, then from R499 a month, live in 7 days.",
        more: "See the South Africa page →",
      },
      {
        href: "https://www.positionxero.com/packages#more",
        title: "Click-to-WhatsApp ads",
        body: "WhatsApp is how South Africa does business. Meta campaigns that open a chat instead of asking for a form fill.",
        more: "Priced on your brief →",
      },
      {
        href: "https://www.positionxero.com/web-design-pretoria",
        title: "Pretoria & Centurion",
        body: "Websites built in code for Pretoria and Centurion businesses, built free, then from R499 a month.",
        more: "See the Pretoria page →",
      },
      {
        href: "https://www.positionxero.com/web-design-johannesburg",
        title: "Johannesburg & East Rand",
        body: "Websites for Johannesburg, Sandton and East Rand businesses, built free, then from R499 a month.",
        more: "See the Johannesburg page →",
      },
      {
        href: "https://www.positionxero.com/ai-seo-south-africa",
        title: "AI SEO, South Africa",
        body: "Getting your facts into ChatGPT, Google AI Overviews and Perplexity answers, in the packages from R999 a month.",
        more: "See AI SEO →",
      },
    ],
    cta: [],
  },
  {
    id: "latest-insights",
    label: "From the Blog",
    title: "Latest posts",
    intro:
      "Plain answers to the questions businesses ask before they spend on a website or SEO.",
    ordered: false,
    cards: [
      {
        href: "https://www.positionxero.com/blog/website-visitors-no-enquiries",
        title: "Visitors but No Enquiries? Where to Look",
        tag: "Web Design",
        body: "Your site gets visits and the phone stays quiet. How to check who is arriving, whether they can reach you on a phone, and whether enquiries are counted.",
        more: "Read the guide →",
        photo: {
          src: "/sites/positionxero/images/two-people-in-business-shirts-shaking-hands-in-an-office.jpg",
          alt: "Two people in business shirts shaking hands in an office",
        },
      },
      {
        href: "https://www.positionxero.com/web-design-prices-south-africa",
        title: "What a Website Costs in South Africa",
        tag: "Guide",
        body: "Once-off quotes and monthly packages side by side, with sourced rand prices and the three-year totals.",
        more: "Read the breakdown →",
        photo: {
          src: "/sites/positionxero/images/a-calculator-euro-banknotes-and-printed-bar-charts-on-a-desk.jpg",
          alt: "A calculator, euro banknotes and printed bar charts on a desk",
        },
      },
      {
        href: "https://www.positionxero.com/blog/what-is-ai-seo",
        title: "What Is AI SEO? A Plain Guide",
        tag: "AI SEO",
        body: "What Google, OpenAI and Perplexity say they need, how to measure it, and what a South African business can do now.",
        more: "Read the analysis →",
        photo: {
          src: "/sites/positionxero/images/a-laptop-on-a-glass-desk-showing-an-analytics-dashboard-with.jpg",
          alt: "A laptop on a glass desk showing an analytics dashboard with charts",
        },
      },
    ],
    cta: [
      {
        label: "Read the blog →",
        href: "https://www.positionxero.com/blog/",
      },
    ],
  },
];

export const menus = [
  [
    ["Packages", "https://www.positionxero.com/packages"],
    ["Blog", "https://www.positionxero.com/blog/"],
    ["Work", "https://www.positionxero.com/work"],
    ["About", "https://www.positionxero.com/about"],
    ["Cognexa", "https://www.positionxero.com/cognexa"],
  ],
  [
    ["Home", "https://www.positionxero.com/"],
    ["Packages", "https://www.positionxero.com/packages"],
    ["How we work", "https://www.positionxero.com/how-we-work"],
    ["Web Development", "https://www.positionxero.com/web-design-south-africa"],
    ["SEO", "https://www.positionxero.com/seo-south-africa"],
    ["Something more?", "https://www.positionxero.com/packages#more"],
    ["Ads", "https://www.positionxero.com/packages#more"],
    ["Blog", "https://www.positionxero.com/blog/"],
    ["Work", "https://www.positionxero.com/work"],
    ["About", "https://www.positionxero.com/about"],
    ["Cognexa", "https://www.positionxero.com/cognexa"],
    [
      "WhatsApp us",
      "https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27d%20like%20a%20website%20for%20my%20business.",
    ],
  ],
  [
    ["Blog", "https://www.positionxero.com/blog/"],
    ["Instagram", "https://www.instagram.com/positionxero"],
    ["Facebook", "https://www.facebook.com/profile.php?id=61596318826336"],
    ["TikTok", "https://www.tiktok.com/@positionxero"],
    ["LinkedIn", "https://www.linkedin.com/company/position-xero/"],
  ],
];

export const services = [
  {
    name: "Websites built for leads",
    label: "01 / WEB DEVELOPMENT",
    copy: "Websites and landing pages we design and build in code: quick to load, clear in the first screen, and set up so every call and form fill is tracked. No WordPress, and no plugin stack to keep patched.",
    note: "The page every lead lands on, and you own it.",
  },
  {
    name: "Search & AI visibility",
    label: "02 / AI + TRADITIONAL SEO",
    copy: "Search work for Google results, AI Overviews and the answers ChatGPT and Perplexity give, so the people already searching for what you do can find your site. Technical, on-page and content SEO plus AI-answer optimisation, because a growing share of your buyers ask a model before they ever open a search box.",
    note: "Position zero on Google. Named source in AI answers.",
  },
];
