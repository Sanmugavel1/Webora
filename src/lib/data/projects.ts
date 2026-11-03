export type DomainKey = "hospitality" | "fitness" | "interiors" | "retail" | "healthcare" | "grooming";

export const DOMAINS: { key: DomainKey; label: string; blurb: string; cover: string }[] = [
  { key: "hospitality", label: "Hospitality", blurb: "Resorts, villas and homestays that turn lookers into direct enquiries.", cover: "/portfolio/clients/adithya-top.webp" },
  { key: "fitness", label: "Fitness", blurb: "High-energy gyms and studios built around programmes and memberships.", cover: "/portfolio/concepts/gym-one-top.webp" },
  { key: "interiors", label: "Interiors", blurb: "Portfolio-first studios where the rooms do the selling.", cover: "/portfolio/concepts/interior-studio-top.webp" },
  { key: "retail", label: "Retail & E-commerce", blurb: "Online stores with catalogue, cart, checkout and order tracking.", cover: "/portfolio/clients/msp-top.webp" },
  { key: "healthcare", label: "Healthcare", blurb: "Clear, reassuring clinic websites that make booking easy.", cover: "/portfolio/clients/pattath-top.webp" },
  { key: "grooming", label: "Salon & Grooming", blurb: "Services and transparent price lists, presented with style.", cover: "/portfolio/concepts/salon-top.webp" },
];

/** Finished websites that are live for paying clients, under their own names. */
export interface ClientProject {
  slug: string;
  name: string;
  sector: string;
  domain: DomainKey;
  location: string;
  summary: string;
  scope: string[];
  url: string;
  host: string;
  top: string;
  full: string;
  /** Verbatim line from the client's own review. */
  quote?: string;
  videoReview?: boolean;
  theme: { bg: string; fg: string; muted: string; accent: string; accentFg: string };
}

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    slug: "adithya",
    name: "Adithya Resorts Vagamon",
    sector: "Hospitality",
    domain: "hospitality",
    location: "Vagamon, Kerala",
    summary:
      "A calm, photo-led website for a private four-bedroom villa in Vagamon's tea hills, designed to turn visitors into direct enquiries.",
    scope: ["Villa showcase", "Photo gallery", "Nearby attractions", "Direct booking enquiry"],
    url: "https://adithyaresortsvagamon.online",
    host: "adithyaresortsvagamon.online",
    top: "/portfolio/clients/adithya-top.webp",
    full: "/portfolio/clients/adithya-full.webp",
    quote: "From layout to performance, everything turned out even better than expected.",
    theme: { bg: "#17392A", fg: "#F2F7EF", muted: "#B6CCB9", accent: "#D9EFC0", accentFg: "#17392A" },
  },
  {
    slug: "vr-homestay",
    name: "VR Home Stay",
    sector: "Hospitality",
    domain: "hospitality",
    location: "Guruvayur, Kerala",
    summary:
      "A warm home-stay website with a private owner panel, so rooms, photos and reviews can be updated without calling a developer.",
    scope: ["Rooms and spaces", "Owner admin panel", "Guest reviews", "Availability enquiry"],
    url: "https://vrhomestayguruvayur.online",
    host: "vrhomestayguruvayur.online",
    top: "/portfolio/clients/vr-homestay-top.webp",
    full: "/portfolio/clients/vr-homestay-full.webp",
    quote: "The quality of the website is excellent, and considering the cost, it is definitely value for money.",
    theme: { bg: "#6F2F1B", fg: "#FFF4EC", muted: "#E8C4B0", accent: "#FFD9B8", accentFg: "#5B2312" },
  },
  {
    slug: "pattath",
    name: "Pattath Dental Clinic",
    sector: "Healthcare",
    domain: "healthcare",
    location: "Tattamangalam, Palakkad",
    summary:
      "A clean, reassuring clinic website that helps patients understand treatments, meet the doctors and reach out in a single tap.",
    scope: ["Treatments", "Doctor profiles", "Clinic gallery", "Call and WhatsApp enquiry"],
    url: "https://pattathdentalclinic.com",
    host: "pattathdentalclinic.com",
    top: "/portfolio/clients/pattath-top.webp",
    full: "/portfolio/clients/pattath-full.webp",
    videoReview: true,
    theme: { bg: "#EAF0FB", fg: "#0E1D3F", muted: "#4A5A7E", accent: "#C8102E", accentFg: "#FFFFFF" },
  },
  {
    slug: "msp",
    name: "M.S.P. Agencies",
    sector: "E-commerce",
    domain: "retail",
    location: "Sivakasi, Tamil Nadu",
    summary:
      "A complete online store for a fireworks business: catalogue, customer accounts, UPI checkout, order tracking and an admin panel the owner runs.",
    scope: ["Online store", "UPI checkout", "Order tracking", "Google login", "Owner admin panel"],
    url: "https://mspagency.shop",
    host: "mspagency.shop",
    top: "/portfolio/clients/msp-top.webp",
    full: "/portfolio/clients/msp-full.webp",
    theme: { bg: "#4F0D1A", fg: "#FFF6E8", muted: "#DDB9A4", accent: "#F2C14E", accentFg: "#3A0812" },
  },
];

/**
 * Concept builds. Business names, logos, contacts, locations, reviews and
 * ratings were stripped before these previews were captured. They are shown
 * as images only and must never link to the original demo URLs.
 */
export interface ConceptProject {
  slug: string;
  title: string;
  domain: DomainKey;
  note: string;
  top: string;
  full: string;
}

const concept = (slug: string, title: string, domain: DomainKey, note: string): ConceptProject => ({
  slug,
  title,
  domain,
  note,
  top: `/portfolio/concepts/${slug}-top.webp`,
  full: `/portfolio/concepts/${slug}-full.webp`,
});

export const CONCEPT_PROJECTS: ConceptProject[] = [
  concept("aframe-retreat", "A-Frame Hill Retreat", "hospitality", "Cottages, experiences, dining and a full gallery."),
  concept("backwater-homestay", "Heritage Backwater Stay", "hospitality", "Rooms, slow-travel experiences and home-kitchen storytelling."),
  concept("homestay-collection", "Two-Home Stay Collection", "hospitality", "Two properties, side by side, with amenities and galleries."),
  concept("gym-one", "Strength Gym", "fitness", "High-energy programmes and a bold training-floor gallery."),
  concept("family-fitness", "Family Fitness Centre", "fitness", "A premium, gold-accented site built around personal coaching."),
  concept("gym-two", "Unisex Training Club", "fitness", "Tabbed programmes, membership plans and a training gallery."),
  concept("performance-gym", "Bright Fitness Studio", "fitness", "A light, modern take on the gym website, with a results slider."),
  concept("interior-studio", "Luxury Interior Studio", "interiors", "A dark, editorial portfolio for high-end residential work."),
  concept("interior-walkthrough", "Modern Interior Practice", "interiors", "Project grid, design styles and a before-and-after slider."),
  concept("kids-store", "Baby & Kids Store", "retail", "A full catalogue with categories, offers and cart flow."),
  concept("salon", "Premium Grooming Studio", "grooming", "Signature services with a transparent, full price list."),
];

export function domainCounts(key: DomainKey) {
  return {
    live: CLIENT_PROJECTS.filter((p) => p.domain === key).length,
    concepts: CONCEPT_PROJECTS.filter((p) => p.domain === key).length,
  };
}

/** Light 640px captures for the launch screen and hero wall. */
export const thumb = (slug: string) => `/portfolio/thumbs/${slug}.webp`;
