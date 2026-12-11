/**
 * Site settings for Rancho Cordova News.
 * Edit this file to change the name, city, emails, canonical origin,
 * mailing address, newsletter endpoint, and sponsor rates.
 * Leave a rate as an empty string to show "Rate on request".
 * Leave newsletter_action_url empty until the list is open.
 */

export const site = {
  name: "Rancho Cordova News",
  city: "Rancho Cordova",
  region: "California",
  dateline: "RANCHO CORDOVA, Calif.",
  email: "news@ranchocordovanews.org",
  founderName: "Jonathan Armstrong",
  founderEmail: "mail@jonathanarm.com",
  origin: "https://ranchocordovanews.org",
  mailingAddress: "[TO FILL: P.O. Box or mailing address]",
  newsletter_action_url: "",
  newsletterCta: "Get the weekly Rancho Cordova public-record briefing when we launch.",
  description:
    "Independent, nonpartisan, document-driven local news for Rancho Cordova, California.",
  locale: "en-US",
  updated: "2026-12-11",
};

export const sponsorTiers = [
  {
    id: "homepage-lead",
    name: "Homepage Lead Sponsor",
    detail: "The labeled sponsor slot on the front page, kept apart from stories.",
    rate: "",
  },
  {
    id: "newsletter",
    name: "Newsletter Sponsor",
    detail: "A labeled placement in the weekly public-record briefing, once that list is open.",
    rate: "",
  },
  {
    id: "desk",
    name: "Desk Sponsor",
    detail: "A labeled placement on one coverage desk. The desk stays a news page.",
    rate: "",
  },
];

export function formatRate(rate) {
  if (rate === "" || rate == null) return "Rate on request";
  return String(rate);
}

export const labels = {
  "original-reporting": { name: "Original reporting", className: "label-original" },
  "press-release": { name: "Press release", className: "label-release" },
  "community-submission": { name: "Community submission", className: "label-community" },
  sponsor: { name: "Sponsor", className: "label-sponsor" },
};

export const neighborhoods = [
  { slug: "anatolia-sunridge", label: "Anatolia / Sunridge" },
  { slug: "villages-zinfandel-stone-creek", label: "Villages of Zinfandel / Stone Creek" },
  { slug: "mather", label: "Mather" },
  { slug: "cordova-meadows-lincoln-village", label: "Cordova Meadows / Lincoln Village" },
  { slug: "folsom-blvd-corridor", label: "Folsom Blvd Corridor" },
  { slug: "gold-river-border", label: "Gold River Border" },
];

export const desks = [
  {
    slug: "city-council",
    label: "City Council",
    section: "city-hall",
    kicker: "City Council",
    summary:
      "This desk follows agendas, votes, budgets, and contracts for the City of Rancho Cordova. Stories start from the public record and link the document when we can.",
  },
  {
    slug: "public-safety",
    label: "Public Safety",
    section: "schools-safety",
    kicker: "Public Safety",
    summary:
      "Police, fire, and emergency services as they appear in city reports, contracts, and other public records. This is not a scanner blotter.",
  },
  {
    slug: "schools",
    label: "Schools",
    section: "schools-safety",
    kicker: "Schools",
    summary:
      "Rancho Cordova families are served by the Folsom Cordova Unified School District. This desk covers board agendas, budgets, and facilities from those public documents.",
  },
  {
    slug: "growth-housing",
    label: "Growth & Housing",
    section: "growth-transit",
    kicker: "Growth & Housing",
    summary:
      "Land use, housing, and the public cost of growth in Rancho Cordova, from zoning records, staff reports, and contracts.",
  },
  {
    slug: "business",
    label: "Business",
    section: "business",
    kicker: "Business",
    summary:
      "Licenses, filings, and openings in Rancho Cordova, covered from public records. No business is named here until a record supports it.",
  },
  {
    slug: "transportation",
    label: "Transportation",
    section: "growth-transit",
    kicker: "Transportation",
    summary:
      "Roads, transit, and other ways of getting around Rancho Cordova, covered from public documents.",
  },
  {
    slug: "records",
    label: "Records",
    section: "city-hall",
    kicker: "Records",
    summary: "Document trackers and the public record this newsroom relies on.",
    href: "/records/",
  },
  {
    slug: "opinion",
    label: "Opinion",
    section: "opinion-community",
    kicker: "Opinion",
    summary:
      "Opinion and letters are labeled as opinion. They are not news. This newsroom does not endorse candidates or parties.",
  },
  {
    slug: "community",
    label: "Community",
    section: "opinion-community",
    kicker: "Community",
    summary:
      "Events, announcements, and letters from residents and local groups. A community submission is not news reporting.",
    href: "/community/",
  },
];

export const sections = [
  {
    slug: "city-hall",
    label: "City Hall & Budgets",
    href: "/city-hall/",
    desks: ["city-council", "records"],
    summary:
      "City council agendas, votes, budgets, and the public records those decisions sit in.",
  },
  {
    slug: "growth-transit",
    label: "Growth & Transit",
    href: "/growth-transit/",
    desks: ["growth-housing", "transportation"],
    summary: "Development, housing, roads, and transit, from the planning record and the contracts.",
  },
  {
    slug: "schools-safety",
    label: "Schools & Safety",
    href: "/schools-safety/",
    desks: ["schools", "public-safety"],
    summary:
      "Folsom Cordova Unified board records, and police, fire, and emergency services as they appear in public documents.",
  },
  {
    slug: "business",
    label: "Business",
    href: "/business/",
    desks: ["business"],
    summary: desks.find((desk) => desk.slug === "business").summary,
  },
  {
    slug: "neighborhoods",
    label: "Neighborhoods",
    href: "/neighborhoods/",
    desks: [],
    summary: "Coverage sorted by place inside Rancho Cordova.",
  },
  {
    slug: "opinion-community",
    label: "Opinion & Community",
    href: "/opinion-community/",
    desks: ["opinion", "community"],
    summary:
      "Labeled opinion, letters, and the community board. None of this is reported news.",
  },
];

export const nav = [
  {
    label: "City Hall & Budgets",
    href: "/city-hall/",
    match: ["/city-hall/", "/city-council/", "/records/"],
  },
  {
    label: "Growth & Transit",
    href: "/growth-transit/",
    match: ["/growth-transit/", "/growth-housing/", "/transportation/"],
  },
  {
    label: "Schools & Safety",
    href: "/schools-safety/",
    match: ["/schools-safety/", "/schools/", "/public-safety/"],
  },
  { label: "Business", href: "/business/", match: ["/business/"] },
  { label: "Neighborhoods", href: "/neighborhoods/", match: ["/neighborhoods/"] },
  {
    label: "Opinion & Community",
    href: "/opinion-community/",
    match: ["/opinion-community/", "/opinion/", "/community/"],
  },
  { label: "Send a Tip", href: "/tips/", match: ["/tips/"], cta: true },
];

export const explainers = [
  {
    title: "City budget",
    dek: "Where Rancho Cordova’s General Fund goes.",
  },
  {
    title: "Development pipeline",
    dek: "What is proposed, from the planning record.",
  },
  {
    title: "Local governance guide",
    dek: "City vs Sacramento County vs FCUSD vs CRPD.",
  },
  {
    title: "Recent council recap",
    dek: "What the council took up, from the agenda and the minutes.",
  },
];

export function deskBySlug(slug) {
  return desks.find((desk) => desk.slug === slug);
}

export function neighborhoodBySlug(slug) {
  return neighborhoods.find((place) => place.slug === slug);
}

export function deskHref(desk) {
  if (!desk) return "/";
  if (desk.href) return desk.href;
  return `/${desk.slug}/`;
}

export function authorId(value) {
  if (!value) return "";
  return String(value).split("/").pop().replace(/\.md$/, "");
}
