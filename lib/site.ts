export const SITE = {
  name: "Mehdi Nazari",
  role: "Web Designer & Developer",
  url: "https://mehdinazari.dev",
  city: "Ottawa",
  region: "ON",
  regionName: "Ontario",
  country: "CA",
  linkedin: "https://www.linkedin.com/in/mnazari195",
  linkedinLabel: "linkedin.com/in/mnazari195",
  /* Assembled in the browser so address harvesters find nothing in the HTML. */
  mailUser: "hi",
  mailDomain: "mehdinazari.dev",
  tagline:
    "I design and build sites for owner-operated businesses, then stay on to maintain them.",
  description:
    "Web designer and developer in Ottawa, Ontario. WordPress, Shopify, React and Next.js sites for small businesses in real estate, retail and B2B.",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
