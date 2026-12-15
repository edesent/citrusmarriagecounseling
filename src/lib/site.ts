/**
 * Everything a person is likely to change lives here: prices, the phone,
 * Pastor Brandon's bio, the church, the navigation. Pages read from this file,
 * so a change here updates every page, the structured data and the sitemap.
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://renewedbiblicalcounseling.com").replace(/\/$/, "");

export const practice = {
  name: "Renewed Biblical Counseling",
  /** Shown under the wordmark and in titles. */
  tagline: "Biblical counseling for couples, individuals, and families",
  county: "Citrus County",
  state: "Florida",
  stateCode: "FL",
};

export const phone = {
  display: "(352) 860-0804",
  tel: "+13528600804",
};

/** Where Pastor Brandon meets people: Bethel Baptist Church. */
export const place = {
  name: "Bethel Baptist Church",
  street: "2289 N McGee Drive",
  city: "Hernando",
  stateCode: "FL",
  zip: "34442",
  lat: 28.896914,
  lng: -82.413731,
  /** Opens directions in Google Maps. */
  directions: "https://www.google.com/maps/dir/?api=1&destination=Bethel+Baptist+Church,+2289+N+McGee+Dr,+Hernando,+FL+34442",
};

export const church = {
  name: "Bethel Baptist Church",
  url: "https://bethelbaptisthernando.org",
  founded: 1984,
};

export const pastor = {
  name: "Brandon Bankert",
  styled: "Pastor Brandon Bankert",
  short: "Pastor Brandon",
  marriedSince: 2011,
  /** From his pastor page at Bethel, in his own words where quoted. */
  college: "International Bible College",
  collegeYear: 2003,
  ordained: "December 2025",
  heartLine: "God has given me a heart for the lost and a love for God’s people.",
  /**
   * Counseling certifications he has completed (Eli, by phone, 2026-11-04: "a lot
   * of certifications for counseling"). Names not yet supplied; add each as
   * { name, by, year? } and the page lists them. Never invent one.
   */
  certifications: [] as { name: string; by?: string; year?: string }[],
};

/**
 * Prices. Premarital counseling is an eight-session package paid at the start;
 * the site shows the per-session price only (Eli, 2026-11-04). Leave
 * marriageSession null until there is a number to publish.
 */
export const pricing = {
  consultation: 0,
  session: 50,
  unlimitedPackage: 750,
  premaritalSession: 50,
  premaritalSessions: 8,
  marriageSession: 50 as number | null,
};

export const money = (n: number) => `$${n % 1 ? n.toFixed(2) : n}`;

/** Places to send people when counseling with a pastor is not the right help. */
export const otherHelp = [
  { name: "Emergency", detail: "Call 911 if anyone is in danger right now." },
  { name: "988 Suicide & Crisis Lifeline", detail: "Call or text 988, any hour." },
  { name: "CASA (Citrus County Abuse Shelter Association)", detail: "24-hour domestic violence hotline, 352-344-8111." },
  { name: "SAMHSA National Helpline", detail: "Free, confidential treatment referral for addiction, any hour: 1-800-662-4357." },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/christian-marriage-counseling", label: "Marriage" },
  { href: "/premarital-counseling", label: "Premarital" },
  { href: "/christian-addiction-counseling", label: "Addiction" },
  { href: "/christian-counseling-for-depression", label: "Depression" },
  { href: "/faith-based-counseling", label: "Faith-based" },
  { href: "/pastor-brandon-bankert", label: "Pastor Brandon" },
  { href: "/areas", label: "Areas" },
];

/**
 * Meta (Facebook) Pixel ID for the ads, from Events Manager. Not a secret.
 * Empty = no pixel loads. See src/components/MetaPixel.tsx.
 */
export const metaPixelId = "2643801916093245";
