// ============================================================================
// SITE CONFIG — edit this file to customize the site for each client.
// Same schema across all three templates so content is portable.
// ============================================================================

export interface SiteConfig {
  business: {
    name: string;
    shortName?: string;
    tagline: string;
    established: string;
    phone: string;
    phoneRaw: string;
    email: string;
    address: {
      street: string;
      city: string;
      state: string;
      zip: string;
    };
    hours: Array<{ day: string; hours: string }>;
    license?: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  services: Array<{
    title: string;
    description: string;
    details?: string[];
  }>;
  about: {
    eyebrow: string;
    headline: string;
    body: string[];
    stats: Array<{ value: string; label: string }>;
  };
  reviews: Array<{
    name: string;
    location?: string;
    rating: number;
    text: string;
    source: string;
  }>;
  seo: {
    title: string;
    description: string;
  };
}

export const siteConfig: SiteConfig = {
  business: {
    name: "Summit Roofing Co.",
    shortName: "Summit",
    tagline: "Roofs built for weather. Backed by the longest warranty in the Front Range.",
    established: "1986",
    phone: "(303) 555-0192",
    phoneRaw: "+13035550192",
    email: "shop@summitroofing.co",
    address: {
      street: "2141 Pearl St, Unit B",
      city: "Boulder",
      state: "CO",
      zip: "80302",
    },
    hours: [
      { day: "Mon — Fri", hours: "7:00 — 17:00" },
      { day: "Saturday", hours: "8:00 — 12:00" },
      { day: "Sunday", hours: "Closed (emergencies only)" },
    ],
    license: "CO Lic. #RC-14298",
  },

  hero: {
    eyebrow: "Boulder · Denver · Fort Collins",
    headline: "The roof is the building.",
    subheadline:
      "We've been putting roofs on Front Range homes and buildings for nearly forty years. Impact-rated shingles, standing-seam metal, flat-roof retrofits. No salespeople. No subcontractors. Owner on every job.",
    primaryCta: "Request an estimate",
    secondaryCta: "See recent work",
  },

  services: [
    {
      title: "Residential re-roofs",
      description:
        "Full tear-off and replacement with manufacturer-backed warranties up to 50 years.",
      details: [
        "GAF Master Elite & Owens Corning Platinum certified",
        "Impact-resistant Class 4 shingles (insurance discounts)",
        "Full underlayment & ice-dam protection",
      ],
    },
    {
      title: "Metal & standing seam",
      description:
        "Architectural standing-seam panels in 24ga steel and aluminum. Spec homes, custom builds, agricultural.",
      details: [
        "Kynar 500 finish, 40-yr paint warranty",
        "Concealed clip system for weather sealing",
        "Snow guards and valley details engineered per site",
      ],
    },
    {
      title: "Flat & low-slope",
      description:
        "TPO, EPDM, and modified bitumen for commercial roofs, flat sections, and mountain moderns.",
    },
    {
      title: "Storm response",
      description:
        "24/7 emergency tarping and hail damage documentation. We handle insurance claims directly so you don't have to.",
    },
    {
      title: "Repairs & maintenance",
      description:
        "Leaks, flashing, chimney boots, skylights, gutter tie-ins. Fixed right or we come back.",
    },
    {
      title: "Gutters & downspouts",
      description:
        "Seamless aluminum and copper gutters. Leaf protection, heat-cable integration.",
    },
  ],

  about: {
    eyebrow: "About the shop",
    headline: "Four decades. One family. Zero subcontractors.",
    body: [
      "Summit was started in 1986 by Jim Keller after he came home from the Navy and couldn't find a roofer willing to stand behind the work. Today his son Brian runs the shop, and his grandson Tyler is the foreman on the mountain crew.",
      "Every roof we install is done by our crew — no subs, no day labor. Every estimate is written by the person who'll be on your roof. And every job is backed in writing by the longest warranty in the Front Range: a full 25 years on workmanship.",
      "We're not the cheapest. We are the last roof you'll buy for this house.",
    ],
    stats: [
      { value: "1986", label: "Family-run since" },
      { value: "2,410", label: "Roofs installed" },
      { value: "25 yr", label: "Workmanship warranty" },
      { value: "4.9", label: "Rating · 380+ Google reviews" },
    ],
  },

  reviews: [
    {
      name: "Meredith H.",
      location: "Boulder",
      rating: 5,
      text: "Got hit by the July hailstorm. Summit had the tarp up the next morning, handled the insurance claim start to finish, and the new roof was on in three days. Brian showed up every day. No surprises.",
      source: "Google",
    },
    {
      name: "Andrew P.",
      location: "Louisville",
      rating: 5,
      text: "I got four bids. Summit wasn't the cheapest but the quote was the most detailed by a mile — every layer of the system spec'd out. Two years in, zero issues. Worth every dollar.",
      source: "Google",
    },
    {
      name: "The Ngyuen family",
      location: "Longmont",
      rating: 5,
      text: "Tyler and his crew re-roofed our place over Memorial Day weekend. Showed up at 6:30 AM, cleaned up every scrap of debris by sundown Monday. Genuine craftsmen.",
      source: "Google",
    },
  ],

  seo: {
    title: "Summit Roofing Co. — Front Range roofing since 1986",
    description:
      "Family-run roofing company serving Boulder, Denver, and Fort Collins. 25-year workmanship warranty, no subcontractors.",
  },
};
