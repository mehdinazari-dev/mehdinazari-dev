export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  featured: boolean;
  kicker: string;
  place: string;
  industry: string;
  years: string;
  /* One line for cards and listings. */
  blurb: string;
  /* The problem, in the client's terms. */
  brief: string;
  /* What I actually did, in order. */
  approach: string[];
  built: { lead: string; rest: string }[];
  stack: string[];
  facts: { label: string; value: string }[];
  url: string | null;
  urlLabel: string | null;
  shot: Shot | null;
  mobileShot: Shot | null;
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "shahbaz-realtor",
    name: "Shahbaz Realtor",
    featured: true,
    kicker: "Royal LePage agent",
    place: "Ottawa, ON",
    industry: "Residential real estate",
    years: "2024 – present",
    blurb:
      "A realtor's lead engine: 98 pre-rendered pages on React and Vite, in English and Farsi.",
    brief:
      "A realtor working with newcomers to Canada needed a lead engine rather than a business card — somewhere a first-time buyer could browse homes, understand how buying works here, and book a conversation in a single visit.",
    approach: [
      "I redesigned the site in WordPress in 2024, built around the two things that actually generate enquiries for an agent: property search for buyers, and a free home evaluation for sellers.",
      "In 2026 I rebuilt it on React and Vite with Tailwind. It is not a single-page app: every one of the 98 URLs is pre-rendered and ships finished HTML with its own title and heading, which is why they are all indexed. Pages come back in under two tenths of a second.",
      "I have maintained it continuously since launch — two years of updates, new listings, seasonal changes and the small requests an agent needs that week.",
    ],
    built: [
      { lead: "Property search and listings", rest: "at the centre of the homepage, not buried a level down" },
      { lead: "Free home evaluation form", rest: "— the main lead capture for sellers" },
      { lead: "Appointment booking", rest: "so a visitor can start a conversation in one session" },
      { lead: "A three-step buyer journey", rest: "written for people buying their first home in a country they are new to" },
      { lead: "Neighbourhood pages", rest: "for Kanata, Barrhaven, Orléans and central Ottawa" },
      { lead: "Google reviews", rest: "surfaced as the credibility section rather than invented testimonials" },
      { lead: "A full Farsi site beside the English one", rest: "— 49 pages each, paired with hreflang" },
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Pre-rendered HTML", "Bilingual EN/FA", "hreflang"],
    facts: [
      { label: "Pre-rendered pages", value: "98" },
      { label: "Response time", value: "under 0.2s" },
      { label: "Maintenance", value: "2 years, ongoing" },
    ],
    url: "https://shahbazrealtor.com",
    urlLabel: "shahbazrealtor.com",
    shot: {
      src: "/img/shahbaz.jpg",
      alt: "Homepage of shahbazrealtor.com: a dark interior photograph behind the headline A Smart Buying Experience in the Real Estate Market, with a neighbourhood search field below it.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
  },
  {
    slug: "toutou-village",
    name: "Toutou Village",
    featured: true,
    kicker: "Pet store & grooming salon",
    place: "Montréal, QC",
    industry: "Retail and services",
    years: "2024 – present",
    blurb:
      "A bilingual Québec e-commerce site and booking front end, now running on Next.js.",
    brief:
      "A neighbourhood pet store and grooming salon needed to do two different jobs on one site: sell products online, and keep the grooming calendar full — in French and English, for a Montréal clientele.",
    approach: [
      "I redesigned the site in WordPress in 2024, separating the shop from the salon so neither buried the other. Products are organised by animal, because that is how an owner shops; grooming has its own pages and its own pricing.",
      "In 2026 I rebuilt it on Next.js. Over two hundred pages — products, posts and content pages — now render in under a quarter of a second.",
      "The bilingual structure is mine: Canadian French and English as equal paths through the site, with hreflang set up so each version is indexed on its own terms. The French copy is the client's.",
    ],
    built: [
      { lead: "An online shop organised by animal", rest: "— dogs, cats, birds, fish, reptiles — with cart and customer accounts" },
      { lead: "Grooming and pricing pages", rest: "kept separate from the shop, with online booking" },
      { lead: "A bilingual structure", rest: "in Canadian French and English, with hreflang configured properly" },
      { lead: "Light and dark themes", rest: "across the whole site" },
      { lead: "A blog", rest: "for pet-care content, as the organic search entry point" },
    ],
    stack: ["Next.js (App Router)", "React", "Tailwind CSS", "E-commerce", "Bilingual FR/EN", "Figma"],
    facts: [
      { label: "Pages", value: "200+" },
      { label: "Products", value: "120+" },
      { label: "Response time", value: "under 0.25s" },
    ],
    url: "https://www.toutouvillage.ca",
    urlLabel: "toutouvillage.ca",
    shot: {
      src: "/img/toutou.jpg",
      alt: "Homepage of toutouvillage.ca: a close-up photograph of a shaggy cream-coloured dog behind a French headline.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
  },
  {
    slug: "earthly-herbs",
    name: "Earthly Herbs",
    featured: true,
    kicker: "Organic herbal tea brand",
    place: "Toronto, ON",
    industry: "E-commerce and wellness",
    years: "2026",
    blurb:
      "A Canadian tea brand's Shopify storefront, built start to finish — catalogue, collections, two markets and checkout.",
    brief:
      "An organic tea brand needed a storefront rather than a catalogue page: somewhere a shopper picks a blend by what they want from it — sleep, focus, calm — sees the price in their own currency, and knows what shipping will cost before they reach checkout.",
    approach: [
      "I built the whole store on Shopify and did the work in Liquid rather than stacking paid apps on top of a stock theme. That keeps the page fast and keeps the owner off a monthly bill for every feature on it.",
      "Collections are organised by the moment a tea is for — morning, evening, winter, the desk, a gift — rather than by ingredient. People shop for tea by what they want from it, so the navigation follows that rather than the supplier's list.",
      "The store sells into both Canada and the United States, priced in each market's own currency, with the free-shipping threshold stated in the announcement bar instead of discovered at checkout.",
      "The blog is the organic search route into the catalogue: fifteen articles on herbs and rituals, each linking through to the blends it describes.",
    ],
    built: [
      { lead: "11 products across 9 collections", rest: "grouped by occasion rather than by ingredient" },
      { lead: "Bundles priced against their parts", rest: "so the saving is visible on the card itself" },
      { lead: "Two markets, CAD and USD", rest: "with free-shipping thresholds shown up front" },
      { lead: "A Shopify theme worked in Liquid", rest: "rather than a stack of paid apps" },
      { lead: "A 15-article wellness blog", rest: "linking into the product pages it describes" },
      { lead: "Product pages built around certification", rest: "USDA Organic, Organic Canada, compostable pyramid bags" },
    ],
    stack: ["Shopify", "Liquid", "Shopify Markets", "E-commerce", "SEO"],
    facts: [
      { label: "Products", value: "11" },
      { label: "Collections", value: "9" },
      { label: "Response time", value: "under 0.4s" },
    ],
    url: "https://earthlyherbs.ca",
    urlLabel: "earthlyherbs.ca",
    shot: {
      src: "/img/earthly.jpg",
      alt: "Earthly Herbs home page: a lavender field beside three herbal tea pouches, over the heading “Explore the Earthly Blends”.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
  },
  {
    slug: "skyland-real-estate",
    name: "Skyland Real Estate",
    featured: true,
    kicker: "Property investment advisory",
    place: "Oman",
    industry: "Investment advisory",
    years: "2026",
    blurb:
      "Designed end to end in Figma first, then built to match — no purchased theme deciding the layout.",
    brief:
      "A property investment advisory firm needed a site for an investor audience rather than a homebuying one: projects, market analysis, and a credible reason to hand over contact details.",
    approach: [
      "This is the project I designed completely. It started as wireframes in Figma and went through type, colour and components to a finished UI before a single page was built.",
      "I then developed it in WordPress on Hello Elementor — a deliberately blank starter theme — with Elementor Pro doing the layout, so the design decided the build rather than a purchased theme deciding the design.",
      "It runs in English and Farsi — left-to-right and right-to-left layouts derived from one design system, via WPML. Farsi is the default at the root; English sits under /en/.",
    ],
    built: [
      { lead: "Full interface design in Figma", rest: "— wireframes, type scale, colour, components" },
      { lead: "Project and market-analysis pages", rest: "written for an investor audience" },
      { lead: "A gated investment report", rest: "used as the lead magnet" },
      { lead: "English and Farsi, two reading directions", rest: "— 38 pages and 40 pages, from a single design system" },
    ],
    stack: ["Figma", "WordPress", "Elementor Pro", "WPML", "Bilingual EN/FA (RTL)", "Rank Math Pro"],
    facts: [
      { label: "Pages", value: "78" },
      { label: "Design", value: "Figma, end to end" },
      { label: "Languages", value: "EN + FA (RTL)" },
    ],
    url: "https://skyland.om/en/",
    urlLabel: "skyland.om",
    shot: {
      src: "/img/skyland.jpg",
      alt: "Homepage of skyland.om in English: a modern house at dusk behind the headline Smart Investment in Luxury Real Estate in Oman, with three feature cards below.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
  },
  {
    slug: "ilvine",
    name: "ILVINE",
    featured: false,
    kicker: "Concept project",
    place: "Self-directed",
    industry: "Fashion e-commerce",
    years: "2026",
    blurb:
      "A fashion store built to find out how much of that experience is really JavaScript: eight looks, 30 pieces, no framework.",
    brief:
      "A self-set exercise. Luxury fashion sites feel expensive, and the usual explanation is a heavy stack — a scroll library, an animation library, a framework on top. I wanted to know how much of that feeling actually comes from the code and how much comes from typography, space and restraint, so I built a whole store without any of it and looked at the result.",
    approach: [
      "ILVINE is an invented brand, not a client. That was the point: with no one to please I could hold one rule for the whole build — no framework, no library, nothing from npm. The site is one HTML file, one stylesheet and one script.",
      "The centrepiece is a scroll-driven turn. One progress value, read from a passive scroll listener, drives three overlapping phases: the model rotates through photographed angles, the five garments fly out from her and settle around the frame, then price tags attach themselves one by one to the places they belong on her body. A visitor reads the price of the coat while looking at the coat.",
      "The lookbook is laid out as a runway — eight looks receding into the distance, with depth made from blur, scale and stacking order rather than from any 3D. The bag is real: it adds, removes, totals and survives a reload through localStorage. Checkout is deliberately disabled, and the page says so rather than pretending.",
    ],
    built: [
      { lead: "No framework and no dependencies", rest: "— 12 KB of JavaScript and 8 KB of CSS, written by hand" },
      { lead: "A scroll-driven model turn", rest: "in three phases, from a single progress value" },
      { lead: "Price tags that find the garment", rest: "— positioned against the model, not against the page" },
      { lead: "Eight looks and 30 pieces", rest: "in a runway line-up with depth from blur and scale" },
      { lead: "A working bag", rest: "that totals, persists through a reload, and refuses to check out" },
      { lead: "A digitally generated model", rest: "— disclosed in the site's own footer, not buried" },
    ],
    stack: ["HTML", "CSS", "Vanilla JavaScript", "Zero dependencies", "WebP", "Cloudflare"],
    facts: [
      { label: "Looks and pieces", value: "8 and 30" },
      { label: "JS + CSS", value: "21 KB, no framework" },
      { label: "Response time", value: "about 0.12s" },
    ],
    url: "https://ilvine.com",
    urlLabel: "ilvine.com",
    shot: {
      src: "/img/ilvine.jpg",
      alt: "ILVINE home page: a model in a camel wool coat standing between the two halves of a very large ILVINE wordmark, on a pale stone background.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
    note: "A concept, not client work. ILVINE is an invented brand, the store is a prototype and nothing on it is for sale. The model is digitally generated, which the site discloses on the page.",
  },
  {
    slug: "building-services-platform",
    name: "Building services platform",
    featured: false,
    kicker: "Independent project",
    place: "Canada",
    industry: "Service marketplace",
    years: "2026 – present",
    blurb:
      "A booking platform connecting Canadian homeowners with trades. Sole developer.",
    brief:
      "My own project: a service-booking platform connecting Canadian homeowners with building and trade services. I am the only developer on it — architecture, interface and build.",
    approach: [
      "It is built on the Next.js App Router, using React Server Components for the public pages and Server Actions for anything that writes.",
      "Bilingual English and French routing went in from the first commit rather than being retrofitted, because retrofitting it is the expensive way.",
      "The design system is Tailwind CSS, and it deploys on Vercel.",
    ],
    built: [
      { lead: "Next.js App Router", rest: "with React Server Components and Server Actions" },
      { lead: "An authenticated user area", rest: "with a protected dashboard and API routes" },
      { lead: "Bilingual EN/FR routing", rest: "built in from the start" },
      { lead: "A Tailwind CSS design system", rest: "deployed on Vercel" },
    ],
    stack: ["Next.js", "React Server Components", "Server Actions", "Tailwind CSS", "Vercel"],
    facts: [
      { label: "Status", value: "in development" },
      { label: "Team", value: "sole developer" },
      { label: "Started", value: "Oct 2026" },
    ],
    url: null,
    urlLabel: null,
    shot: null,
    mobileShot: null,
    note: "In development — not publicly deployed yet.",
  },
  {
    slug: "lgp-institute",
    name: "LGP Institute",
    featured: false,
    kicker: "Engineering academy",
    place: "Istanbul, Türkiye",
    industry: "Technical training",
    years: "2024 – present",
    blurb:
      "An online academy for maintenance engineers — courses and certification exams sold and delivered on WordPress.",
    brief:
      "A condition-monitoring and predictive-maintenance specialist wanted to sell its training rather than advertise it: engineers should be able to find a course, pay for it, work through the lessons and sit the certification exam without a single email.",
    approach: [
      "I built the academy on WordPress with WooCommerce, so a course and a certification exam are both products. One cart, one checkout and one account area cover enrolment and payment, priced in US dollars for an international audience.",
      "Lessons use H5P for interactive content rather than flat video pages, and the course and exam templates come from a child theme I wrote on top of Studiare — so the layouts can change without touching the parent theme or losing its updates.",
      "This is the second site for the same client. The first, in 2024, was a 230-page technical catalogue for their equipment business, reorganised so an engineer could find an instrument by what it does rather than by which manufacturer made it.",
    ],
    built: [
      { lead: "16 courses and certification exams", rest: "sold as WooCommerce products, priced in USD" },
      { lead: "Accounts, cart and checkout", rest: "so enrolment and payment happen in one place" },
      { lead: "Interactive lessons with H5P", rest: "rather than pages of embedded video" },
      { lead: "A custom Studiare child theme", rest: "carrying the course and exam templates" },
      { lead: "Four course tracks", rest: "across vibration analysis, thermography, shaft alignment and balancing" },
      { lead: "A 230-page technical catalogue", rest: "built in 2024 for the same client's equipment business" },
    ],
    stack: ["WordPress", "WooCommerce", "Elementor", "Studiare child theme", "H5P"],
    facts: [
      { label: "Courses and exams", value: "16" },
      { label: "Client since", value: "2024" },
      { label: "Sold in", value: "USD, worldwide" },
    ],
    url: "https://lgpinstitute.com",
    urlLabel: "lgpinstitute.com",
    shot: {
      src: "/img/lgp.jpg",
      alt: "LGP Institute home page: a row of course feature icons above the heading “Build Your Technical Skills. Advance Your Career.” beside an institute introduction video.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
  },
  {
    slug: "studio-rabo",
    name: "Studio Rabo",
    featured: false,
    kicker: "Design, print and media studio",
    place: "International",
    industry: "Creative services",
    years: "2025 – present",
    blurb:
      "A bilingual studio site: a full right-to-left layout and an English mirror, from one WordPress install.",
    brief:
      "A graphic design, content and print studio needed one site that read equally well for two audiences whose languages run in opposite directions — and a catalogue a prospective client could page through in the browser instead of downloading a PDF they would never open.",
    approach: [
      "I built it on WordPress with WPML, so every page, menu, post and category exists in both languages with correct hreflang. One install, two language trees — rather than two separate sites to keep in step by hand.",
      "The layout is Gutenberg with Spectra Pro on Astra Pro, not a page builder. That matters here: the right-to-left and left-to-right versions share the same blocks, so a change to a section lands in both directions instead of being rebuilt twice.",
      "The company catalogue is a dFlip flipbook embedded in the page. A visitor reads it where they are standing, which is the difference between a catalogue that gets read and a download that sits in a folder.",
    ],
    built: [
      { lead: "17 pages across two languages", rest: "kept in step with WPML and hreflang" },
      { lead: "A full right-to-left layout", rest: "mirrored to left-to-right for the English side" },
      { lead: "An in-page flipbook catalogue", rest: "instead of a PDF download" },
      { lead: "Four service sections", rest: "for design, media, print and advertising" },
      { lead: "A client logo wall and a blog", rest: "both carried across languages" },
      { lead: "Rank Math SEO", rest: "configured per language rather than once for the site" },
    ],
    stack: ["WordPress", "WPML", "Astra Pro", "Spectra (Gutenberg)", "dFlip", "Rank Math"],
    facts: [
      { label: "Pages", value: "17 in 2 languages" },
      { label: "Indexed posts", value: "19" },
      { label: "Catalogue", value: "in-page flipbook" },
    ],
    url: "https://studiorabo.com/en",
    urlLabel: "studiorabo.com/en",
    shot: {
      src: "/img/rabo.jpg",
      alt: "Studio Rabo English home page: the Rabo wordmark above a navigation bar, with a pale hero panel reading Design, Media, Printing, Advertising.",
      width: 1200,
      height: 583,
    },
    mobileShot: null,
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const OTHER = PROJECTS.filter((p) => !p.featured);

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
