import { areas } from "../data/areas";
import reviewsData from "../data/reviews.json";

/**
 * Jamestudio Construction — business configuration.
 *
 * Edit this file to change contact info, the service list, the cities shown
 * for the service area, the quote-form backend, and analytics. Page copy
 * reads from here. Job photos are listed separately in src/data/gallery.ts.
 *
 * Hours and license numbers are unknown. Leave those fields null.
 * Do not invent them.
 */

export const serviceGroups = ["Remodels", "Outdoor", "Exterior", "Site Work", "Repairs"] as const;

export type ServiceGroup = (typeof serviceGroups)[number];

export type Service = {
  slug: string;
  /** Short name used on cards and in the menu. */
  name: string;
  /** Phrase used in the H1, e.g. "Bathroom Remodeling". */
  seoName: string;
  group: ServiceGroup;
  summary: string;
  meta: string;
  paragraphs: string[];
  /** Only include scope items James has actually stated. */
  includes?: string[];
};

export type City = {
  name: string;
  /** past = a city where he has done work. Omit for service-area cities. */
  role?: "home" | "past";
};

export const site = {
  name: "JAMESTUDIO CONSTRUCTION",
  legalName: "Jamestudio Construction",
  owner: "James Koban",
  tagline: "We take care of your home needs!",
  taglines: [
    "We take care of your home needs!",
    "Quality of work and friendly atmosphere are our priorities!",
    "We are fully insured and give warranty!",
  ],
  description:
    "Jamestudio Construction is a small, hands-on crew for home remodeling and renovation in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",

  phoneDisplay: "(254) 833-7392",
  phoneTel: "+12548337392",
  /** Prefilled text for the Text / Text us links. */
  smsBody: "Hi James, I'd like a free estimate for ",

  /**
   * Public email. This is the only address the site prints, the only address
   * used in mailto links, and the address in structured data. Change it here
   * if the public inbox changes, then point the form provider at that same
   * inbox (see the README).
   */
  email: "contact@jamestudioconstruction.com",

  address: {
    region: "TX",
    country: "US",
  },

  /** Shown in place of a street address. No street is published. */
  displayArea: "Cedar Hill, Midlothian, Mansfield, DeSoto, and the Dallas–Fort Worth area, TX",
  /** Used in page titles and H1s. */
  titlePlace: "Cedar Hill, Midlothian, Mansfield & DeSoto, TX",
  /** Used in structured data for the wider service area. */
  schemaArea: "Dallas–Fort Worth",
  serviceAreaLabel: "Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth",

  /**
   * Cities shown in the service-area section.
   * role "past" is a city with stated past work.
   * Cities without a role are part of the service area,
   * not a claim that a job was finished there. Add or remove freely.
   */
  cities: [
    { name: "Cedar Hill" },
    { name: "Midlothian" },
    { name: "Mansfield" },
    { name: "DeSoto" },
    { name: "Dallas" },
    { name: "Duncanville" },
    { name: "Grand Prairie" },
    { name: "Arlington" },
    { name: "Fort Worth" },
    { name: "Irving" },
    { name: "Mesquite" },
    { name: "Richardson" },
    { name: "Plano" },
    { name: "Carrollton" },
    { name: "McKinney", role: "past" },
    { name: "Garland", role: "past" },
  ] as City[],

  yelp: {
    url: "https://www.yelp.com/biz/jamestudio-construction-desoto",
    rating: "5.0",
    reviewCount: 8,
    label: "5.0 stars on Yelp, 8 reviews",
  },

  facebook: {
    url: "https://www.facebook.com/jamestudioconstruction/",
    recommendPercent: 98,
    reviewCount: 13,
    label: "98% recommend on Facebook (13 reviews)",
  },

  /**
   * TODO: Business hours are not on file. Leave null until James confirms them.
   * Example once known: "Monday–Saturday, 8:00 a.m.–6:00 p.m."
   */
  hours: null as string | null,

  /**
   * TODO: License number is not on file. Leave null until James confirms it.
   * Example once known: "Texas contractor license #000000"
   */
  license: null as string | null,

  /**
   * Canonical site URL, no trailing slash.
   * Override at build time with the SITE_URL environment variable.
   * Update this before launch if the live domain is different.
   */
  siteUrl: "https://jamestudioconstruction.com",

  /**
   * Google Analytics 4 measurement ID. Leave "" to keep the tag off the site.
   * Example: "G-XXXXXXXXXX"
   */
  gaMeasurementId: "G-ZBMDM66HXN",

  form: {
    /**
     * Which service receives quote requests.
     * "" shows a call / email fallback and does not post anywhere.
     * "formspree" | "web3forms" | "netlify"
     */
    provider: "formsubmit" as "" | "formspree" | "web3forms" | "netlify" | "formsubmit",
    /**
     * Activated FormSubmit alias for contact@jamestudioconstruction.com.
     * Submissions go to that inbox without putting the address in the form action.
     */
    formsubmitId: "bbcaa55d9d6baefbe05c2a237c1ade4e",
    /** The id in https://formspree.io/f/YOUR_ID */
    formspreeId: "",
    /** Web3Forms access key. The key is tied to the inbox that should get leads. */
    web3formsAccessKey: "",
    netlifyFormName: "free-estimate",
  },

  /**
   * Large estimate files upload straight to Drive. Leave scriptUrl empty until
   * the Apps Script web app is deployed; the upload control stays hidden.
   * Paste the /exec URL here when it is ready.
   */
  uploads: {
    scriptUrl: "https://script.google.com/macros/s/AKfycbwoph4F7uC3Z55u2impPegx-Lz8eXP91d17Cm2rNUoO_n0YDePAHrKsNcNoOmWCsQx5aw/exec",
    maxBytes: 2 * 1024 * 1024 * 1024,
  },

  brand: {
    navy: "#1F1E3D",
    orange: "#F27E17",
  },
};

export const reviews = reviewsData;

export const faqs = [
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. The consultation and estimate are free. Call (254) 833-7392 or send the form with your name, city, and what you want done. James follows up.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth. Past jobs also include work in McKinney and Garland.",
  },
  {
    question: "Are you insured?",
    answer: "Yes. Jamestudio Construction is fully insured.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on the scope. Bathrooms can take about a week, kitchens several weeks, and fences typically take 1 to 5 days depending on the scope. The exact timeline is in your written estimate.",
  },
  {
    question: "Do you handle permits?",
    answer: "We help with permits required by your city as part of the job when needed.",
  },
  {
    question: "Who does the work?",
    answer:
      "James and his own small crew. The same people who walk the job are the people doing the work.",
  },
  {
    question: "How do payments work?",
    answer:
      "A typical job starts with a deposit to schedule the work and buy materials. Larger jobs use progress payments, and the final payment is due when the work is complete. The exact schedule is in your contract.",
  },
  {
    question: "Do you offer a warranty?",
    answer:
      "Yes. Jamestudio Construction gives a warranty on the work. What it covers is in your written contract.",
  },
  {
    question: "Can I stay home during the remodel?",
    answer: "Usually, yes. The crew keeps the work area clean and contained.",
  },
  {
    question: "What should I do before the estimate?",
    answer: "Photos of the space, a few ideas of what you want, and a budget range help James prepare.",
  },
  {
    question: "What kind of projects do you take?",
    answer:
      "Kitchen and bath remodels, whole-home remodels, drywall, tile installation, micro cement, interior and exterior paint, flooring, siding, fencing, pergolas and decks, metal R-panel roofs, covers, and carports, windows and doors, framing, concrete, demolition, and skid steer services. On a remodel, the crew can also help with cabinetry, plumbing, electrical, and HVAC.",
  },
] as const;

export const services: Service[] = [
  {
    slug: "complete-house-remodels",
    name: "Complete House Remodels",
    seoName: "Complete House Remodeling",
    group: "Remodels",
    summary: "Whole-home remodeling for homeowners who want one contractor on the job.",
    meta: "Complete house remodeling in Dallas & Fort Worth, TX by Jamestudio Construction. Fully Insured, with a warranty. Call for a free estimate.",
    paragraphs: [
      "A whole-home remodel is easier with one small crew on it from demo to the last detail. Jamestudio Construction takes that on for homeowners in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "James and the crew handle the building work, and they can help with cabinetry, plumbing, electrical, and HVAC as part of the job. The company is fully insured and gives a warranty. Call or send the rooms you want redone.",
    ],
    includes: ["Kitchens and baths", "Flooring and paint", "Cabinetry help", "Plumbing, electrical, and HVAC help"],
  },
  {
    slug: "bathroom-remodeling",
    name: "Bathroom Remodeling",
    seoName: "Bathroom Remodeling",
    group: "Remodels",
    summary: "Bathroom remodels, including showers, tubs, vanities, and tile.",
    meta: "Bathroom remodeling in Dallas & Fort Worth, TX. Showers, tubs, vanities, and tile by Jamestudio Construction. Free estimates for the Dallas and Fort Worth area.",
    paragraphs: [
      "Bathroom remodeling in the Dallas and Fort Worth area. Jamestudio Construction remodels bathrooms for local homeowners.",
      "Recent projects include tiled showers, tub replacements, vanities, and floor tile. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "kitchen-remodeling",
    name: "Kitchen Remodeling",
    seoName: "Kitchen Remodeling",
    group: "Remodels",
    summary: "Kitchen remodels, from the layout you have to the kitchen you want.",
    meta: "Kitchen remodeling in Dallas & Fort Worth, TX. Request a free estimate from Jamestudio Construction.",
    paragraphs: [
      "Kitchen remodeling is one of the services Jamestudio Construction offers homeowners in the Dallas and Fort Worth area.",
      "Tell James what you want changed and he will follow up with a free estimate. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "tub-shower-tile",
    name: "Tub, Shower & Tile",
    seoName: "Tub, Shower & Tile Installation",
    group: "Remodels",
    summary: "Tub replacements, shower builds, and tile on walls and floors.",
    meta: "Tub, shower, and tile installation in Dallas & Fort Worth, TX. Jamestudio Construction replaces tubs and builds tiled showers across the Dallas and Fort Worth area.",
    paragraphs: [
      "Jamestudio Construction installs tubs, showers, and tile for homeowners in the Dallas and Fort Worth area.",
      "Recent work includes a tub replacement, subway-tile and hexagon showers, a stone-look shower, and a gray tile shower with a niche. Fully Insured, with a warranty.",
    ],
  },
  {
    slug: "fencing-pergolas",
    name: "Fencing & Pergolas",
    seoName: "Fencing & Pergolas",
    group: "Outdoor",
    summary: "Wood fences and pergolas, including stained privacy fences and shade structures.",
    meta: "Fencing and pergolas in Dallas & Fort Worth, TX. Stained wood fences and pergolas by Jamestudio Construction across the Dallas and Fort Worth area.",
    paragraphs: [
      "Fencing and pergolas are part of the outdoor work Jamestudio Construction does in the Dallas and Fort Worth area.",
      "Recent projects include stained wood privacy fences and stained wood pergolas on brick homes. Quality of work and a friendly atmosphere are the priorities.",
    ],
  },
  {
    slug: "covered-patios",
    name: "Covered Patios",
    seoName: "Covered Patios & Patio Covers",
    group: "Outdoor",
    summary: "Wood patio covers and pergolas, including covers with metal roofs.",
    meta: "Covered patios and patio covers in Dallas & Fort Worth, TX. Wood frames and metal roofs by Jamestudio Construction in the Dallas and Fort Worth area.",
    paragraphs: [
      "Jamestudio Construction builds covered patios and patio covers for homeowners in the Dallas and Fort Worth area.",
      "Recent projects include cedar pergolas, stained pergolas, and wood patio covers with metal roofs, from the slab and posts through the finished cover.",
    ],
  },
  {
    slug: "wood-decks",
    name: "Wood Decks",
    seoName: "Wood Deck Construction",
    group: "Outdoor",
    summary:
      "Custom wood decks built to fit your backyard and maximize usable space, for a hot tub, an outdoor kitchen, or around existing trees.",
    meta: "Custom wood decks in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Jamestudio Construction builds decks for a hot tub, an outdoor kitchen, or around existing trees.",
    paragraphs: [
      "Custom decks built to fit your backyard and make the most of usable space, whether it's for a hot tub or an outdoor kitchen, we can do them all.",
      "Recent decks include straight and curved layouts, railings, steps, and a deck built around a mature tree. Fully Insured, with a warranty.",
    ],
  },
  {
    slug: "concrete-work",
    name: "Concrete Work",
    seoName: "Concrete Work",
    group: "Outdoor",
    summary: "Concrete patios, driveways, sidewalks, and retaining walls.",
    meta: "Concrete work in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Patios, driveways, sidewalks, and retaining walls by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction does concrete patios, driveways, sidewalks, and retaining walls in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent work includes patio slabs poured before a cover went up, and a sidewalk pour. The company is fully insured and gives a warranty.",
    ],
    includes: ["Patios", "Driveways", "Sidewalks", "Retaining walls"],
  },
  {
    slug: "built-in-shelving",
    name: "Built-in Shelving",
    seoName: "Built-in Shelving & Carpentry",
    group: "Remodels",
    summary: "Built-in shelves and finish carpentry, from raw boxes to paint.",
    meta: "Built-in shelving and carpentry in Dallas & Fort Worth, TX. Floor-to-ceiling shelves by Jamestudio Construction in the Dallas and Fort Worth area.",
    paragraphs: [
      "Jamestudio Construction builds built-in shelving and other carpentry for homeowners in the Dallas and Fort Worth area.",
      "A recent project is a floor-to-ceiling shelving wall, photographed raw and again after it was painted, with doors on the lower cabinets.",
    ],
  },
  {
    slug: "painting",
    name: "Interior & Exterior Painting",
    seoName: "Interior & Exterior Painting",
    group: "Exterior",
    summary: "Interior and exterior paint for the rooms and the outside of the house.",
    meta: "Interior and exterior painting in Dallas & Fort Worth, TX. Jamestudio Construction paints for homeowners across the Dallas and Fort Worth area.",
    paragraphs: [
      "Interior and exterior painting is one of the services Jamestudio Construction offers in the Dallas and Fort Worth area.",
      "Quality of work and a friendly atmosphere are the priorities. Call or send a few photos of the walls or siding and James will follow up with a free estimate.",
    ],
  },
  {
    slug: "siding",
    name: "Siding",
    seoName: "Siding",
    group: "Exterior",
    summary:
      "Siding including Hardie board, LP SmartSide, cedar siding, or stucco, to make your home look fresh and protect it from harsh Texas weather.",
    meta: "Siding in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Hardie board, LP SmartSide, cedar, and stucco by Jamestudio Construction.",
    paragraphs: [
      "Siding including Hardie board, LP SmartSide, cedar siding, or stucco, to make your home look fresh and protect it from harsh Texas weather.",
      "Recent exterior work includes cedar siding and a stucco repair. The company is fully insured and gives a warranty.",
    ],
    includes: ["Hardie board", "LP SmartSide", "Cedar siding", "Stucco"],
  },
  {
    slug: "framing",
    name: "Wood Framing",
    seoName: "Wood Framing",
    group: "Exterior",
    summary:
      "Wood framing for additions, remodels, structural beams, open-concept spaces, and layout changes.",
    meta: "Wood framing in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Additions, remodels, beams, and layout changes by Jamestudio Construction.",
    paragraphs: [
      "Wood framing for additions, remodels, structural beams, open-concept spaces, and layout changes.",
      "Recent framing includes the posts and rafters under a patio cover, and walls opened up during a remodel. The company is fully insured and gives a warranty.",
    ],
    includes: ["Additions", "Remodels", "Structural beams", "Open-concept spaces", "Layout changes"],
  },
  {
    slug: "metal-roofing",
    name: "Metal Roofing",
    seoName: "Metal Roofing",
    group: "Exterior",
    summary: "Metal R-panel roofs, patio covers, and carports.",
    meta: "Metal roofing in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. R-panel roofs, patio covers, and carports by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction installs metal roofing in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth, including R-panel roofs, patio covers, and carports.",
      "Recent work includes a red R-panel shed roof, plus metal roofs on wood patio covers and on the houses those covers attach to. Shingle roofing is available too.",
    ],
    includes: ["R-panel roofs", "Patio covers", "Carports"],
  },
  {
    slug: "shingle-roofing",
    name: "Shingle Roofing",
    seoName: "Shingle Roofing",
    group: "Exterior",
    summary: "Asphalt shingle roofs.",
    meta: "Shingle roofing in Cedar Hill, Midlothian, Mansfield & DeSoto, TX by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction installs asphalt shingle roofs in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent work includes architectural shingles on a dormer and shingles meeting a new metal patio roof. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "house-repairs",
    name: "House Repairs",
    seoName: "House Repairs",
    group: "Repairs",
    summary: "House repairs for the problems that do not need a full remodel.",
    meta: "House repairs in Dallas & Fort Worth, TX. Jamestudio Construction handles home repairs across the Dallas and Fort Worth area. Free estimates.",
    paragraphs: [
      "Jamestudio Construction handles house repairs for homeowners in the Dallas and Fort Worth area.",
      "Describe what broke or what you want fixed. Quality of work and a friendly atmosphere are the priorities, and the company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "demolition",
    name: "Demolition",
    seoName: "Demolition",
    group: "Repairs",
    summary: "Interior demolition before a remodel, or complete structure removal.",
    meta: "Demolition in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Interior demo and complete structure removal by Jamestudio Construction.",
    paragraphs: [
      "Interior demolition before a remodel, or complete structure removal.",
      "On a recent bathroom, the old finishes came out before the new tub and tile. Jamestudio Construction also tears down houses and outbuildings and hauls off the debris. The company is fully insured and gives a warranty.",
    ],
    includes: ["Interior demolition", "Complete structure removal"],
  },
  {
    slug: "water-damage",
    name: "Water Damage",
    seoName: "Water Damage Mitigation",
    group: "Repairs",
    summary: "Extraction, demo, drying, and moisture monitoring after a leak or flood.",
    meta: "Water damage mitigation in Dallas & Fort Worth, TX. Extraction, demo, drying, and moisture monitoring by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction does water damage mitigation for homeowners in the Dallas and Fort Worth area.",
      "The work covers extraction, demo, drying, and moisture monitoring. The company is fully insured and gives a warranty. Call if you have an active leak.",
    ],
    includes: ["Extraction", "Demo", "Drying", "Moisture monitoring"],
  },
  {
    slug: "flooring",
    name: "Flooring & Tile",
    seoName: "Flooring and Tile",
    group: "Remodels",
    summary:
      "Flooring and tile, including LVP, laminate, hardwood, carpet, epoxy, and large-format porcelain.",
    meta: "Flooring and tile in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. LVP, laminate, hardwood, carpet, epoxy, and porcelain tile by Jamestudio Construction.",
    paragraphs: [
      "Flooring and tile are part of the remodel work Jamestudio Construction does for homeowners in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent work includes large-format porcelain tile. The crew also installs LVP, laminate, hardwood, carpet, and epoxy. The company is fully insured and gives a warranty.",
    ],
    includes: ["LVP", "Laminate", "Hardwood", "Carpet", "Epoxy", "Large-format porcelain tile"],
  },
  {
    slug: "windows-and-doors",
    name: "Windows & Doors",
    seoName: "New Window and Door Installation",
    group: "Exterior",
    summary: "New window and door installation.",
    meta: "New window and door installation in Cedar Hill, Midlothian, Mansfield & DeSoto, TX by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction installs new windows and doors in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent work includes a new exterior door and new windows. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "hardscape-stone",
    name: "Hardscape & Stone",
    seoName: "Hardscape and Stone",
    group: "Outdoor",
    summary: "Stone cladding, planters, walkways, and drainage around the house.",
    meta: "Hardscape and stone work in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Planters, walkways, and drainage by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction builds hardscape and stonework for homeowners in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent work includes travertine walkways, stone planters, wall cladding, and trench drains. The company is fully insured and gives a warranty.",
    ],
    includes: ["Stone planters", "Walkways", "Wall cladding", "Drainage"],
  },
  {
    slug: "drywall",
    name: "Drywall",
    seoName: "Drywall",
    group: "Remodels",
    summary: "Hanging and finishing drywall on remodels.",
    meta: "Drywall in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Jamestudio Construction hangs and finishes drywall on remodels.",
    paragraphs: [
      "Jamestudio Construction hangs and finishes drywall on remodels in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent whole-home work includes new drywall on bedrooms and arched openings. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "tile-installation",
    name: "Tile Installation",
    seoName: "Tile Installation",
    group: "Remodels",
    summary: "Tile on floors, walls, showers, and backsplashes.",
    meta: "Tile installation in Cedar Hill, Midlothian, Mansfield & DeSoto, TX by Jamestudio Construction. Floors, walls, showers, and backsplashes.",
    paragraphs: [
      "Jamestudio Construction installs tile on floors, walls, showers, and backsplashes in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Recent work includes shower tile, large-format floor tile, and a marble-look kitchen backsplash. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "micro-cement",
    name: "Micro Cement",
    seoName: "Micro Cement",
    group: "Remodels",
    summary: "Thin cement finishes for floors and walls.",
    meta: "Micro cement in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Thin cement finishes for floors and walls by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction applies micro cement, a thin cement finish, on floors and walls in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Tell James which rooms you want done. The company is fully insured and gives a warranty.",
    ],
  },
  {
    slug: "skid-steer",
    name: "Skid Steer Services",
    seoName: "Skid Steer Services",
    group: "Site Work",
    summary: "Skid steer work for grading, cleanup, and moving material.",
    meta: "Skid steer services in Cedar Hill, Midlothian, Mansfield & DeSoto, TX. Grading, cleanup, and material moving by Jamestudio Construction.",
    paragraphs: [
      "Jamestudio Construction uses a skid steer for grading, cleanup, and moving material on job sites in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth.",
      "Tell James what the site needs. The company is fully insured and gives a warranty.",
    ],
  },
];

export function serviceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function relatedServices(slug: string, count = 3) {
  const current = serviceBySlug(slug);
  if (!current) return [];
  const same = services.filter((service) => service.group === current.group && service.slug !== slug);
  const rest = services.filter((service) => service.group !== current.group);
  return [...same, ...rest].slice(0, count);
}

export function formState() {
  const { provider, formspreeId, web3formsAccessKey, netlifyFormName } = site.form;
  if (provider === "formspree" && formspreeId.trim()) {
    return {
      ready: true as const,
      provider,
      action: `https://formspree.io/f/${formspreeId.trim()}`,
      name: "free-estimate",
      accessKey: "",
    };
  }
  if (provider === "web3forms" && web3formsAccessKey.trim()) {
    return {
      ready: true as const,
      provider,
      action: "https://api.web3forms.com/submit",
      name: "free-estimate",
      accessKey: web3formsAccessKey.trim(),
    };
  }
  if (provider === "formsubmit" && site.form.formsubmitId.trim()) {
    const id = site.form.formsubmitId.trim();
    return {
      ready: true as const,
      provider,
      action: `https://formsubmit.co/ajax/${id}`,
      name: "free-estimate",
      accessKey: "",
    };
  }
  if (provider === "netlify" && netlifyFormName.trim()) {
    return {
      ready: true as const,
      provider,
      action: "/thank-you/",
      name: netlifyFormName.trim(),
      accessKey: "",
    };
  }
  return {
    ready: false as const,
    provider: "unconfigured" as const,
    action: "",
    name: "free-estimate",
    accessKey: "",
  };
}

export function businessJsonLd(origin: string) {
  const url = origin.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${url}/#business`,
    name: site.legalName,
    alternateName: site.name,
    slogan: site.tagline,
    description: site.description,
    url,
    image: `${url}/brand/logo-drive.jpg`,
    logo: `${url}/brand/logo-drive.jpg`,
    telephone: "+1-254-833-7392",
    email: site.email,
    founder: {
      "@type": "Person",
      name: site.owner,
      jobTitle: "Owner",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cedar Hill",
      addressRegion: "TX",
    },
    areaServed: areas.map((area) => ({
      "@type": "City",
      name: area.name,
      addressRegion: "TX",
    })),
    serviceType: services.map((service) => service.name),
    sameAs: [site.yelp.url, site.facebook.url],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.yelp.rating,
      reviewCount: String(site.yelp.reviewCount),
      bestRating: "5",
      worstRating: "1",
    },
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.name,
      },
      datePublished: review.datePublished,
      reviewBody: review.quote,
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(review.stars),
        bestRating: "5",
        worstRating: "1",
      },
      publisher: {
        "@type": "Organization",
        name: "Yelp",
        url: site.yelp.url,
      },
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home improvement services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.seoName,
          description: service.summary,
          url: `${url}/services/${service.slug}/`,
          areaServed: site.schemaArea,
          provider: { "@id": `${url}/#business` },
        },
      })),
    },
  };
}

export function gaId() {
  return /^G-[A-Z0-9]+$/.test(site.gaMeasurementId) ? site.gaMeasurementId : "";
}

export function smsHref() {
  return `sms:${site.phoneTel}?body=${encodeURIComponent(site.smsBody)}`;
}

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
