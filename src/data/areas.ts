/**
 * City landing pages. Copy is unique per city.
 * The only location-specific project claim is the Midlothian travertine pool patio.
 * Do not add street addresses, neighborhoods, licenses, or invented jobs.
 */
export type AreaPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  paragraphs: string[];
  servicesNote: string;
  /** Service slugs listed before the rest of the catalog. */
  lead: string[];
  /** Gallery photo ids. Captions stay the catalog text, except where locationNote is set. */
  photos: string[];
  locationNotes?: Record<string, string>;
  card: string;
};

export const areas: AreaPage[] = [
  {
    slug: "cedar-hill",
    name: "Cedar Hill",
    title: "Painting, Fences & Remodeling in Cedar Hill, TX | Jamestudio Construction",
    description:
      "Jamestudio Construction is based in Cedar Hill, TX, and serves the southern Dallas–Fort Worth area. Painting, fences, and interior remodeling, with free estimates.",
    h1: "Painting, fences, and remodeling in Cedar Hill, TX",
    paragraphs: [
      "Jamestudio Construction is based in Cedar Hill. From here, James and a small crew serve the southern Dallas–Fort Worth area.",
      "In Cedar Hill, people most often ask about painting, wood fences, and interior remodeling. The same people who walk the job do the work. Estimates are free, the company is fully insured, and the work includes a warranty.",
    ],
    servicesNote: "Painting, fences, and remodeling are listed first. Every service Jamestudio Construction offers is on this page.",
    lead: ["painting", "fencing-pergolas", "complete-house-remodels"],
    photos: [
      "garage-door-painting-after",
      "wood-privacy-fence-backyard-after",
      "remodel-arched-doorways-drywall",
    ],
    card: "Home base. Painting, fences, and interior remodeling.",
  },
  {
    slug: "midlothian",
    name: "Midlothian",
    title: "Fence, Deck & Remodeling Contractor in Midlothian, TX | Jamestudio Construction",
    description:
      "Fence installs, fence and deck staining, and wood decks in Midlothian, TX. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
    h1: "Fence, deck, and remodeling contractor in Midlothian, TX",
    paragraphs: [
      "Midlothian homeowners call Jamestudio Construction for fence installs, fence and deck staining, and wood decks. The company is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
      "The travertine pool patio shown here was built in Midlothian, with pavers and turf strips beside the pool. The crew also builds stained privacy fences and wood decks. Estimates are free, the company is fully insured, and there is a warranty on the work.",
    ],
    servicesNote: "Fences, staining, and decks come first. The rest of the service list follows.",
    lead: ["fencing-pergolas", "painting", "wood-decks", "hardscape-stone"],
    photos: [
      "travertine-estate-pool-patio-pavers-after",
      "913214665",
      "485867711",
      "486416866",
    ],
    locationNotes: {
      "travertine-estate-pool-patio-pavers-after": "Travertine pool patio in Midlothian.",
    },
    card: "Fence installs, fence and deck staining, and wood decks. The travertine pool patio was here.",
  },
  {
    slug: "mansfield",
    name: "Mansfield",
    title: "Painting, Fences & Home Remodeling in Mansfield, TX | Jamestudio Construction",
    description:
      "Painting, wood fences, and interior remodeling in Mansfield, TX, from Jamestudio Construction in Cedar Hill. Free estimates for the southern Dallas–Fort Worth area.",
    h1: "Painting, fences, and home remodeling in Mansfield, TX",
    paragraphs: [
      "Mansfield is part of the southern Dallas–Fort Worth area Jamestudio Construction covers from Cedar Hill.",
      "For Mansfield, painting, fence installs, and interior remodeling lead the list. James and his crew take the other trades too, from baths and kitchens to roofs and concrete. Ask for a free estimate. The company is fully insured and gives a warranty on the work.",
    ],
    servicesNote: "Painting, fences, and remodeling are at the top. The full list is under them.",
    lead: ["painting", "fencing-pergolas", "complete-house-remodels"],
    photos: [
      "stucco-exterior-wall-repair-paint",
      "wood-privacy-fence-corner-after",
      "fireplace-surround-in-progress",
    ],
    card: "Painting, fences, and interior remodeling.",
  },
  {
    slug: "desoto",
    name: "DeSoto",
    title: "Painting, Fences & Remodeling Contractor in DeSoto, TX | Jamestudio Construction",
    description:
      "Painting, fences, and remodeling in DeSoto, TX. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area. Free estimates.",
    h1: "Painting, fences, and remodeling in DeSoto, TX",
    paragraphs: [
      "DeSoto is in the southern Dallas–Fort Worth area served by Jamestudio Construction, based in Cedar Hill.",
      "Painting, a new fence, or a remodel of a few rooms is a typical DeSoto call. James follows up himself, and the crew that starts the job is the crew that finishes it. Estimates are free. Fully insured, with a warranty on the work.",
    ],
    servicesNote: "Painting, fences, and remodeling are listed before the other services.",
    lead: ["painting", "fencing-pergolas", "complete-house-remodels"],
    photos: [
      "exterior-painting-crew-window-trim",
      "wood-privacy-fence-side-yard-after",
      "remodel-bedroom-drywall-finished",
    ],
    card: "Painting, fences, and room-by-room remodeling.",
  },
  {
    slug: "duncanville",
    name: "Duncanville",
    title: "Painting, Fences & Remodeling in Duncanville, TX | Jamestudio Construction",
    description:
      "Painting, fences, and general remodeling in Duncanville, TX. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
    h1: "Painting, fences, and remodeling in Duncanville, TX",
    paragraphs: [
      "Duncanville homeowners can reach Jamestudio Construction for painting, fences, and general remodeling. The shop is based in Cedar Hill, and the service area is the southern Dallas–Fort Worth area.",
      "There is not a separate Duncanville crew. The people who look at the house are the people who do the work. The estimate is free, the company is fully insured, and the work has a warranty.",
    ],
    servicesNote: "Painting, fences, and remodeling come first on the Duncanville list.",
    lead: ["painting", "fencing-pergolas", "complete-house-remodels"],
    photos: [
      "exterior-painting-crew-siding-ladder",
      "913214640",
      "interior-gut-living-room-framing-in-progress",
    ],
    card: "Painting, fences, and general remodeling.",
  },
  {
    slug: "lancaster",
    name: "Lancaster",
    title: "Fence Contractor in Lancaster, TX | Jamestudio Construction",
    description:
      "Wood fence installs in Lancaster, TX, plus painting and remodeling. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
    h1: "Fence contractor in Lancaster, TX",
    paragraphs: [
      "Lancaster calls are often about a new wood fence. Jamestudio Construction is based in Cedar Hill and serves Lancaster as part of the southern Dallas–Fort Worth area.",
      "Fence installs are listed first, including stained privacy fences. Painting, decks, and interior remodeling are available on the same job when you want them. Free estimates. Fully insured, with a warranty on the work.",
    ],
    servicesNote: "Fences are first. Every other service is still listed below.",
    lead: ["fencing-pergolas"],
    photos: ["913214665", "wood-privacy-fence-backyard-after", "913432971"],
    card: "Wood fences, including stained privacy fences.",
  },
  {
    slug: "waxahachie",
    name: "Waxahachie",
    title: "Pergola Contractor in Waxahachie, TX | Jamestudio Construction",
    description:
      "Pergolas and covered patios in Waxahachie, TX. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area. Free estimates.",
    h1: "Pergolas in Waxahachie, TX",
    paragraphs: [
      "Waxahachie homeowners looking for a pergola or a covered patio can call Jamestudio Construction. The company is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
      "Pergolas and patio covers are listed first, including stained wood structures and covers with a metal roof. Fences, decks, and interior work are on the list too. The estimate is free. The company is fully insured and gives a warranty on the work.",
    ],
    servicesNote: "Pergolas and covered patios lead the Waxahachie list.",
    lead: ["covered-patios", "fencing-pergolas"],
    photos: ["482226989", "906782984", "480702614"],
    card: "Pergolas and covered patios.",
  },
  {
    slug: "arlington",
    name: "Arlington",
    title: "Kitchen Remodeling & Interior Painting in Arlington, TX | Jamestudio Construction",
    description:
      "Kitchen remodels and interior painting in Arlington, TX. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
    h1: "Kitchen remodeling and interior painting in Arlington, TX",
    paragraphs: [
      "Arlington projects for Jamestudio Construction often start in the kitchen or with interior paint. The company is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
      "Kitchen remodels and painting are listed first. James and a small crew do the work, from the estimate through the last coat or the last cabinet. Estimates are free. Fully insured, with a warranty on the work.",
    ],
    servicesNote: "Kitchens and painting are first. The rest of the services follow.",
    lead: ["kitchen-remodeling", "painting"],
    photos: [
      "kitchen-remodel-marble-backsplash-pro-range",
      "luxury-interior-wet-bar-wine-fridges-after",
      "garage-door-painting-after",
    ],
    card: "Kitchen remodels and interior painting.",
  },
  {
    slug: "grand-prairie",
    name: "Grand Prairie",
    title: "Painting, Fences & Remodeling in Grand Prairie, TX | Jamestudio Construction",
    description:
      "Painting, fences, and interior remodeling in Grand Prairie, TX. Jamestudio Construction is based in Cedar Hill and serves the southern Dallas–Fort Worth area.",
    h1: "Painting, fences, and remodeling in Grand Prairie, TX",
    paragraphs: [
      "Grand Prairie is inside the southern Dallas–Fort Worth area served by Jamestudio Construction. The company is based in Cedar Hill.",
      "Exterior paint, wood fences, and interior remodeling are the usual place to start. The full service list is on this page in that order. Call or text for a free estimate. Fully insured, with a warranty on the work.",
    ],
    servicesNote: "Painting, fences, and remodeling are listed ahead of the other trades.",
    lead: ["painting", "fencing-pergolas", "complete-house-remodels"],
    photos: [
      "garage-door-painting-in-progress",
      "wood-privacy-fence-side-yard-after",
      "interior-wall-removal-ceiling-opened-in-progress",
    ],
    card: "Painting, fences, and interior remodeling.",
  },
  {
    slug: "dallas",
    name: "Dallas",
    title: "Bathroom Remodeling Contractor in Dallas, TX | Jamestudio Construction",
    description:
      "Bathroom remodeling in Dallas, TX, by Jamestudio Construction. Based in Cedar Hill and serving the southern Dallas–Fort Worth area. Free estimates.",
    h1: "Bathroom remodeling in Dallas, TX",
    paragraphs: [
      "Jamestudio Construction remodels bathrooms for people in Dallas. The company is based in Cedar Hill and serves the southern Dallas–Fort Worth area, Dallas included.",
      "Bathroom remodels are listed first: showers, tubs, vanities, and tile. The other services are on this page as well, if the job is bigger than one bath. Estimates are free. The company is fully insured and gives a warranty on the work.",
    ],
    servicesNote: "Bathroom remodeling leads the Dallas list. Every other service is included after it.",
    lead: ["bathroom-remodeling", "tub-shower-tile", "tile-installation"],
    photos: ["482319841", "716950483", "484083838"],
    card: "Bathroom remodels, including showers, tubs, and tile.",
  },
];

export function areaBySlug(slug: string) {
  return areas.find((area) => area.slug === slug);
}
