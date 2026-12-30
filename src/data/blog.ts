/**
 * Blog posts for Jamestudio Construction.
 *
 * Posts are plain data, like src/data/areas.ts and src/config/site.ts, so no
 * extra packages (content collections, markdown integrations) are needed.
 *
 * Inline links inside any text use Markdown-style syntax: [label](/services/x/).
 * Only internal paths that exist in the repo are used.
 * Images are photo ids from src/data/gallery.ts (which includes newWork.ts).
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** Short highlighted note, e.g. the contract disclaimer. */
  | { type: "note"; text: string };

export type BlogPost = {
  slug: string;
  /** H1 on the post page. */
  title: string;
  /** <title> tag. Keep under about 60 characters. */
  seoTitle: string;
  /** Meta description. Keep under about 160 characters. */
  description: string;
  /** Short summary for the blog index card. */
  excerpt: string;
  /** ISO date, YYYY-MM-DD. */
  datePublished: string;
  dateModified: string;
  /** Local keywords the post is written for. */
  keywords: string[];
  /** Hero / card image: a photo id from the gallery catalog. */
  photoId: string;
  /** Extra project photos shown at the end of the post. */
  galleryIds?: string[];
  /** Internal links shown under "Related pages". */
  related: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  // ---------------------------------------------------------------- 1
  {
    slug: "bathroom-remodeling-cedar-hill-southern-dfw-timeline-prep",
    title: "Bathroom Remodeling in Cedar Hill & Southern DFW: Timeline, Prep & What to Expect",
    seoTitle: "Bathroom Remodeling in Cedar Hill & Southern DFW: Timeline & Prep",
    description:
      "Planning a bathroom remodel in Cedar Hill or southern DFW? See a realistic timeline, how to prepare your home, and what happens from demo to final walkthrough.",
    excerpt:
      "What a bathroom remodel actually involves, how long it usually takes, how to get your home ready, and the questions worth asking before work starts.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    keywords: [
      "bathroom remodeling Cedar Hill TX",
      "bathroom remodel southern Dallas",
      "bathroom remodel timeline",
      "bathroom renovation DeSoto TX",
      "bathroom remodel Midlothian TX",
    ],
    photoId: "482319841",
    galleryIds: ["875946269", "876440748", "bathroom-remodel-cement-board-shower", "716950483"],
    related: [
      { label: "Bathroom Remodeling", href: "/services/bathroom-remodeling/" },
      { label: "Tub, Shower & Tile Installation", href: "/services/tub-shower-tile/" },
      { label: "Tile Installation", href: "/services/tile-installation/" },
      { label: "Water Damage Mitigation", href: "/services/water-damage/" },
      { label: "Cedar Hill service area", href: "/areas/cedar-hill/" },
      { label: "DeSoto service area", href: "/areas/desoto/" },
      { label: "Project gallery", href: "/gallery/" },
      { label: "Get a free estimate", href: "/contact/" },
    ],
    faqs: [
      {
        question: "How long does a bathroom remodel take?",
        answer:
          "It depends on the scope. At Jamestudio Construction, bathrooms can take about a week. Moving plumbing, changing the layout, or fixing hidden damage can add time. The exact timeline is in your written estimate.",
      },
      {
        question: "Can I stay home during the remodel?",
        answer:
          "Usually, yes. The crew keeps the work area clean and contained. If the bathroom being remodeled is your only one, plan ahead for using another bathroom in the house or next door during the days the plumbing is disconnected.",
      },
      {
        question: "Do you handle permits?",
        answer: "We help with permits required by your city as part of the job when needed.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A bathroom remodel is one of the most useful projects a homeowner can take on, and one of the easiest to underestimate. It pulls together demolition, plumbing, electrical, waterproofing, tile, drywall, paint, and fixtures in a small room where water is everywhere. This guide walks through what to expect when you remodel a bathroom in Cedar Hill and the surrounding southern Dallas–Fort Worth cities, from the first conversation to the final walkthrough.",
      },
      {
        type: "p",
        text: "Jamestudio Construction is a small, hands-on crew based in Cedar Hill, serving homeowners in Cedar Hill, Midlothian, Mansfield, DeSoto, Duncanville, Lancaster, Waxahachie, Arlington, Grand Prairie, and the rest of Dallas–Fort Worth. You can see examples of our work on the [bathroom remodeling](/services/bathroom-remodeling/) page and in the [project gallery](/gallery/).",
      },
      { type: "h2", text: "Start with the scope, not the finishes" },
      {
        type: "p",
        text: "Tile colors and vanity styles are the fun part, but the scope decides the timeline, the budget, and how much of the room gets opened up. Before choosing finishes, it helps to answer a few questions:",
      },
      {
        type: "ul",
        items: [
          "**Refresh or full remodel?** A refresh might replace the vanity, toilet, lighting, and paint. A full remodel takes the room down to the studs.",
          "**Tub, shower, or both?** Swapping a tub for a walk-in shower, or turning a tub-shower combo into a freestanding tub, changes the plumbing and the waterproofing.",
          "**Same layout or new layout?** Keeping the toilet, tub, and vanity where they are is simpler. Moving them means moving supply and drain lines.",
          "**Any signs of water damage?** Soft flooring, stained drywall, a musty smell, or loose tile can point to a leak behind the wall or under the floor.",
        ],
      },
      {
        type: "p",
        text: "Photos of the current bathroom and a few ideas of what you want help James prepare for the free consultation. If you have noticed moisture problems, our [water damage mitigation](/services/water-damage/) page explains more about that kind of work.",
      },
      { type: "h2", text: "A realistic bathroom remodel timeline" },
      {
        type: "p",
        text: "At Jamestudio Construction, bathrooms can take about a week. The exact timeline depends on the scope and is written into your estimate. Here is the usual order of work:",
      },
      {
        type: "ol",
        items: [
          "**Consultation and estimate.** James looks at the space, talks through what you want, and follows up with a written estimate.",
          "**Selections and materials.** Tile, fixtures, vanity, and other materials are chosen and ordered so they are on hand when needed.",
          "**Demolition.** Old fixtures, tile, and damaged drywall come out. This is also when hidden problems like rot or leaks show up.",
          "**Rough-in.** Plumbing and electrical are adjusted or moved, and framing is repaired or changed if needed.",
          "**Walls and waterproofing.** Cement board or another backer goes up in the shower, and the wet areas are waterproofed before any tile is set.",
          "**Tile and finishes.** Shower and floor tile, grout, drywall repair, and paint.",
          "**Fixtures and trim.** Vanity, toilet, faucets, shower glass or curtain hardware, lighting, and accessories.",
          "**Final walkthrough.** You and James go through the finished bathroom together and note anything left to adjust.",
        ],
      },
      {
        type: "p",
        text: "Some steps depend on drying and curing time, such as thinset, grout, and paint. Rushing those steps is one of the most common reasons finishes fail early, so a good crew builds that time into the schedule.",
      },
      { type: "h2", text: "How to prepare your home" },
      {
        type: "p",
        text: "A little preparation makes the week smoother for everyone in the house:",
      },
      {
        type: "ul",
        items: [
          "Clear the bathroom completely, including toiletries, towels, rugs, and anything stored in the vanity.",
          "Plan where you will shower and use the toilet while plumbing is disconnected, especially if it is the only bathroom.",
          "Clear a path from the door to the bathroom so materials and debris can move in and out easily.",
          "Protect nearby rooms from dust. Closing doors and covering furniture helps.",
          "Tell the crew about pets, alarm systems, parking, and HOA rules for deliveries or work hours.",
          "Keep your material choices final before demolition starts, so nothing holds up the schedule.",
        ],
      },
      { type: "h2", text: "What can change the timeline" },
      {
        type: "p",
        text: "Even a well-planned remodel can run into surprises once the walls are open. Common ones include:",
      },
      {
        type: "ul",
        items: [
          "**Hidden water damage.** Older showers and tub surrounds can leak behind the tile for a long time before it shows.",
          "**Old or undersized plumbing.** Galvanized or corroded lines may need to be replaced while they are accessible.",
          "**Subfloor problems.** A soft or damaged subfloor needs repair before new tile goes down.",
          "**Layout changes.** Moving drains and supply lines adds steps.",
          "**Special-order materials.** Backordered tile or fixtures can pause finish work.",
        ],
      },
      {
        type: "p",
        text: "If something unexpected turns up, a good contractor shows you what was found and explains the options before doing extra work. How changes are handled should be clear in your written contract.",
      },
      { type: "h2", text: "Waterproofing and tile: where quality shows" },
      {
        type: "p",
        text: "Much of what makes a bathroom last is hidden once the tile is on. Proper waterproofing behind the shower walls and floor, a correctly sloped shower floor, and careful grout and caulk lines keep water where it belongs. Our [tub, shower and tile](/services/tub-shower-tile/) work includes tiled showers, tub replacements, and tile on walls and floors. You can read more about tile options on the [tile installation](/services/tile-installation/) page.",
      },
      { type: "h2", text: "Questions to ask before you hire" },
      {
        type: "ul",
        items: [
          "Who will actually be doing the work on site?",
          "Is the company insured?",
          "What is included in the written estimate, and what is not?",
          "How are surprises or changes handled?",
          "What does the warranty cover?",
          "What is the expected timeline?",
        ],
      },
      {
        type: "p",
        text: "Jamestudio Construction is fully insured and gives a warranty on the work. What the warranty covers is in your written contract. James and his own small crew do the work, so the people who walk the job are the people doing it. More answers are on our [FAQ](/faq/) page.",
      },
      { type: "h2", text: "Bathroom remodeling near you" },
      {
        type: "p",
        text: "We remodel bathrooms for homeowners in [Cedar Hill](/areas/cedar-hill/), [DeSoto](/areas/desoto/), [Midlothian](/areas/midlothian/), [Mansfield](/areas/mansfield/), [Duncanville](/areas/duncanville/), [Lancaster](/areas/lancaster/), [Waxahachie](/areas/waxahachie/), [Arlington](/areas/arlington/), and [Grand Prairie](/areas/grand-prairie/). See all the cities we serve on the [service area](/areas/) page.",
      },
      {
        type: "note",
        text: "All final details subject to a written contract.",
      },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    slug: "wood-privacy-fences-backyard-decks-north-texas-heat-clay-soil",
    title: "Wood Privacy Fences & Backyard Decks in North Texas: Planning for Texas Heat & Clay Soil",
    seoTitle: "Wood Privacy Fences & Backyard Decks in North Texas",
    description:
      "Planning a wood privacy fence or backyard deck in Cedar Hill or southern DFW? Learn how Texas heat, sun, and expansive clay soil affect posts, boards, and footings.",
    excerpt:
      "How North Texas sun, heat, and clay soil affect wood fences and decks, what to plan for before you build, and how to keep outdoor wood in good shape.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    keywords: [
      "wood privacy fence Cedar Hill TX",
      "fence installation southern Dallas",
      "backyard deck builder DFW",
      "fence posts clay soil Texas",
      "wood deck Midlothian TX",
    ],
    photoId: "wood-privacy-fence-backyard-after",
    galleryIds: ["913214665", "wood-privacy-fence-corner-after", "486416866", "486095857"],
    related: [
      { label: "Fencing & Pergolas", href: "/services/fencing-pergolas/" },
      { label: "Wood Deck Construction", href: "/services/wood-decks/" },
      { label: "Covered Patios & Patio Covers", href: "/services/covered-patios/" },
      { label: "Midlothian service area", href: "/areas/midlothian/" },
      { label: "Mansfield service area", href: "/areas/mansfield/" },
      { label: "Project gallery", href: "/gallery/" },
      { label: "Get a free estimate", href: "/contact/" },
    ],
    faqs: [
      {
        question: "How long does a fence take to build?",
        answer:
          "Fences typically take 1 to 5 days depending on the scope. The exact timeline is in your written estimate.",
      },
      {
        question: "Do you handle permits and HOA approvals?",
        answer:
          "We help with permits required by your city as part of the job when needed. If your neighborhood has an HOA, check its fence and deck rules before work starts.",
      },
      {
        question: "Can you build a deck around a tree or for a hot tub?",
        answer:
          "Yes. Jamestudio Construction builds custom wood decks to fit your backyard, including decks for a hot tub, an outdoor kitchen, or built around existing trees.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A wood privacy fence or a backyard deck can turn an unused yard into a place you actually spend time. In North Texas, though, outdoor wood has to deal with conditions that are harder on it than in many other parts of the country: long, hot summers, strong sun, heavy storms, and expansive clay soil that swells when wet and shrinks when dry. Planning for those conditions up front helps a fence or deck stay straight, solid, and good-looking for years.",
      },
      {
        type: "p",
        text: "Jamestudio Construction builds stained wood privacy fences, pergolas, and custom wood decks for homeowners in Cedar Hill and across southern Dallas–Fort Worth. Recent projects include stained wood privacy fences, fences on galvanized steel posts, and decks built around mature trees. See examples on our [fencing and pergolas](/services/fencing-pergolas/) and [wood deck construction](/services/wood-decks/) pages.",
      },
      { type: "h2", text: "Why North Texas clay soil matters" },
      {
        type: "p",
        text: "Much of the Dallas–Fort Worth area sits on clay soil that expands when it absorbs water and contracts as it dries out. Over a year, that movement can push and pull on anything set in the ground, including fence posts and deck footings. Common results of posts that were not set well include:",
      },
      {
        type: "ul",
        items: [
          "Fence posts that lean or heave after wet and dry seasons",
          "Gates that stop latching or drag on the ground",
          "Gaps opening between fence sections",
          "Deck boards or framing that shift out of level",
        ],
      },
      {
        type: "p",
        text: "That is why post depth, concrete around the posts, and good drainage away from the posts matter so much here. A fence is only as solid as what holds it up.",
      },
      { type: "h2", text: "Planning a wood privacy fence" },
      { type: "h3", text: "Know your property lines and rules" },
      {
        type: "p",
        text: "Before building, confirm where your property lines are. A survey helps if you are not sure. Check your city's rules and, if you have one, your HOA's guidelines for fence height, materials, and which side of the fence faces out. Talking to neighbors who share a fence line early also avoids surprises.",
      },
      { type: "h3", text: "Choose posts and boards with the weather in mind" },
      {
        type: "p",
        text: "Wood posts can rot where they meet soil and moisture over time. Some homeowners choose galvanized steel posts for that reason; one of our recent projects used stained wood fence panels on galvanized steel posts. For the boards themselves, picket style, board thickness, and how the boards overlap all affect privacy and how the fence handles wind.",
      },
      { type: "h3", text: "Stain and seal" },
      {
        type: "p",
        text: "Texas sun and heat dry out and fade bare wood quickly. A good stain or sealer helps protect the wood from UV and moisture and gives the fence a finished look. Plan on reapplying on a regular schedule, following the product maker's directions.",
      },
      { type: "h3", text: "Drainage at the fence line" },
      {
        type: "p",
        text: "Water that sits against the bottom of a fence speeds up rot. Keep soil, mulch, and landscaping from piling up against the boards, and think about where rainwater runs along the fence line.",
      },
      { type: "h2", text: "Planning a backyard deck" },
      {
        type: "p",
        text: "A deck should be designed around how you will use it. Jamestudio Construction builds custom wood decks to fit your backyard and make the most of usable space, whether that is for a hot tub, an outdoor kitchen, or around existing trees.",
      },
      {
        type: "ul",
        items: [
          "**Footings.** Deck footings need to be sized and set for the soil and the load. Hot tubs add a lot of weight, so tell your contractor if one is planned.",
          "**Framing and fasteners.** Outdoor-rated lumber and corrosion-resistant fasteners hold up better in wet and humid conditions.",
          "**Shade.** Afternoon sun on a south- or west-facing deck can make boards very hot. A pergola or [covered patio](/services/covered-patios/) can make the space usable through the summer.",
          "**Trees.** Decks built around trees need room for the trunk to grow and should avoid damaging major roots.",
          "**Railings and steps.** Safe railings and comfortable steps are part of the design, not an afterthought.",
        ],
      },
      { type: "h2", text: "Before the crew arrives" },
      {
        type: "ul",
        items: [
          "Clear the fence line or deck area of furniture, planters, toys, and stored items.",
          "Mark sprinkler heads and note any underground lines you know about.",
          "Plan where pets will stay while gates and fence sections are open.",
          "Confirm gate locations and widths, especially if you need room for a mower, trailer, or equipment.",
          "Check HOA guidelines and share any approval letters with your contractor.",
        ],
      },
      { type: "h2", text: "How long does it take?" },
      {
        type: "p",
        text: "Fences typically take 1 to 5 days depending on the scope, such as the length of the fence line, the terrain, gates, and removing an old fence. Deck timelines depend on the size and design. The exact timeline is in your written estimate.",
      },
      { type: "h2", text: "Keeping outdoor wood in good shape" },
      {
        type: "ul",
        items: [
          "Check posts, rails, and gates once or twice a year for looseness, leaning, or soft spots.",
          "Rinse off dirt and mildew, and keep sprinklers from spraying the fence or deck constantly.",
          "Trim plants and vines away from the wood so it can dry after rain.",
          "Re-stain or reseal when the finish starts to fade or water stops beading on the surface.",
          "Replace damaged boards early so the problem does not spread.",
        ],
      },
      { type: "h2", text: "Fences and decks across southern DFW" },
      {
        type: "p",
        text: "We build fences, pergolas, and decks for homeowners in [Cedar Hill](/areas/cedar-hill/), [Midlothian](/areas/midlothian/), [Mansfield](/areas/mansfield/), [DeSoto](/areas/desoto/), [Duncanville](/areas/duncanville/), [Lancaster](/areas/lancaster/), [Waxahachie](/areas/waxahachie/), [Arlington](/areas/arlington/), and [Grand Prairie](/areas/grand-prairie/). Browse more outdoor projects in the [gallery](/gallery/).",
      },
      { type: "note", text: "All final details subject to a written contract." },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    slug: "cabinet-painting-vs-refacing-prep-enamel-finishes-kitchens",
    title: "Cabinet Painting vs. Refacing: How Proper Prep & Enamel Finishes Hold Up in Busy Kitchens",
    seoTitle: "Cabinet Painting vs. Refacing: Prep & Enamel Finishes",
    description:
      "Cabinet painting or refacing? Learn the difference, why prep decides how long a painted finish lasts, and how enamel paints hold up in busy DFW kitchens.",
    excerpt:
      "The difference between painting and refacing cabinets, the prep steps that make painted cabinets last, and what to know about enamel finishes in a busy kitchen.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    keywords: [
      "cabinet painting Cedar Hill TX",
      "kitchen cabinet painting DFW",
      "cabinet refacing vs painting",
      "painted kitchen cabinets enamel",
      "kitchen cabinet refinishing DeSoto TX",
    ],
    photoId: "luxury-interior-wet-bar-wine-fridges-after",
    galleryIds: ["483493419", "483598728"],
    related: [
      { label: "Kitchen Remodeling", href: "/services/kitchen-remodeling/" },
      { label: "Interior & Exterior Painting", href: "/services/painting/" },
      { label: "Built-in Shelving & Carpentry", href: "/services/built-in-shelving/" },
      { label: "Water Damage Mitigation", href: "/services/water-damage/" },
      { label: "Cedar Hill service area", href: "/areas/cedar-hill/" },
      { label: "Project gallery", href: "/gallery/" },
      { label: "Get a free estimate", href: "/contact/" },
    ],
    faqs: [
      {
        question: "Should I paint or reface my cabinets?",
        answer:
          "Painting keeps your existing cabinet boxes and doors and changes the color and finish. Refacing usually replaces the doors and drawer fronts and covers the visible parts of the boxes with veneer. If the boxes and doors are solid and you like the layout, painting is often the simpler route. If doors are damaged or you want a different door style, refacing or replacement may make more sense.",
      },
      {
        question: "Can cabinets be painted after water damage?",
        answer:
          "Only after the cabinets are dry and any swollen or damaged panels are dealt with. Painting over damp or swollen material will not hold up. We check for moisture and confirm the surface is dry before painting.",
      },
      {
        question: "Do you offer free estimates?",
        answer:
          "Yes. The consultation and estimate are free. Call (254) 833-7392 or send the form with your name, city, and what you want done.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Kitchen cabinets take more abuse than almost any other surface in the house. They get opened dozens of times a day, wiped down with cleaners, splashed with water near the sink, and bumped by pots and pans. When cabinets look dated, many homeowners in Cedar Hill and southern Dallas–Fort Worth look at painting or refacing instead of a full replacement. Both can change the look of a kitchen, but they are different jobs, and with painted cabinets, the prep work decides how the finish holds up.",
      },
      { type: "h2", text: "Cabinet painting vs. cabinet refacing" },
      {
        type: "p",
        text: "**Cabinet painting** keeps your existing cabinet boxes, doors, and drawer fronts. The surfaces are cleaned, sanded, primed, and coated with a durable finish in a new color. It is a good fit when the cabinets are structurally sound and you like the current door style and layout.",
      },
      {
        type: "p",
        text: "**Cabinet refacing** usually means replacing the doors and drawer fronts with new ones and covering the exposed faces of the cabinet boxes with a matching veneer. The boxes stay in place. Refacing can change the door style, but it is a bigger project than painting.",
      },
      {
        type: "p",
        text: "A full **cabinet replacement** removes the boxes and doors entirely and is usually part of a larger [kitchen remodel](/services/kitchen-remodeling/) that may also change the layout, countertops, or appliances.",
      },
      { type: "h2", text: "Why prep matters more than the paint" },
      {
        type: "p",
        text: "Most early failures on painted cabinets, such as peeling, chipping, or a finish that scratches off easily, trace back to prep. Kitchen cabinets collect grease, cooking oils, and residue from hands and cleaners, especially around handles and near the stove. Paint does not stick well to grease or to glossy factory finishes. Good prep usually includes:",
      },
      {
        type: "ol",
        items: [
          "**Removing doors, drawers, and hardware.** Taking doors off lets the crew prep and coat edges and backs evenly, and keeps paint off hinges and pulls.",
          "**Labeling and organizing.** Doors and hardware are labeled so everything goes back in the right place.",
          "**Deep cleaning and degreasing.** Every surface is cleaned to remove grease and residue.",
          "**Sanding.** Sanding dulls glossy finishes and gives the primer something to grip.",
          "**Repairs.** Dings, chips, and holes are filled and sanded smooth.",
          "**Primer.** A bonding primer helps the topcoat adhere to slick or previously finished surfaces.",
          "**Finish coats.** Thin, even coats of a durable enamel, with proper drying time between coats.",
          "**Cure time.** Paint can feel dry before it has fully hardened. Gentle use during the cure period helps prevent marks and sticking doors.",
        ],
      },
      { type: "h2", text: "Enamel finishes in busy kitchens" },
      {
        type: "p",
        text: "Cabinet paints are often enamel or enamel-type coatings because they dry to a harder, smoother surface that is easier to wipe clean than standard wall paint. Sheen matters too. Glossier finishes tend to be easier to clean but show surface flaws more, which is another reason careful sanding and filling matter. Whatever product is used, following the maker's instructions for recoat times and cure times is part of getting a lasting result.",
      },
      { type: "h2", text: "Moisture and water damage" },
      {
        type: "p",
        text: "Cabinets near sinks, dishwashers, and refrigerators with water lines can suffer water damage. Swollen particleboard or MDF, soft bottoms under the sink, or peeling edges are warning signs. Painting over moisture or swollen material does not fix it. The right approach is to find the source, let the material dry, confirm it is dry, and repair or replace damaged panels before priming and painting. Learn more on our [water damage mitigation](/services/water-damage/) page.",
      },
      { type: "h2", text: "Caring for painted cabinets" },
      {
        type: "ul",
        items: [
          "Wipe spills and grease soon after they happen.",
          "Use mild soap and water or a gentle cleaner, and avoid abrasive pads.",
          "Dry the area under the sink and around the dishwasher if you notice moisture.",
          "Add felt bumpers to doors if they slam.",
          "Touch up small chips early so moisture does not get under the finish.",
        ],
      },
      { type: "h2", text: "Getting ready for cabinet painting" },
      {
        type: "p",
        text: "Cabinet painting happens in the kitchen, so a little planning keeps the rest of the house comfortable while the work is underway:",
      },
      {
        type: "ul",
        items: [
          "Empty the cabinets and drawers, and find a temporary spot for dishes, food, and cookware.",
          "Plan simple meals for the days the kitchen is partly out of use.",
          "Clear countertops and nearby floors so doors and drawers can be laid out or moved safely.",
          "Decide on the color and sheen before work starts, and look at samples in your kitchen's lighting.",
          "Tell the crew about pets, ventilation concerns, and any areas that should stay off limits.",
        ],
      },
      { type: "h2", text: "Questions to ask a cabinet painter" },
      {
        type: "ul",
        items: [
          "Will the doors and drawers be removed for prep and coating?",
          "How will the surfaces be cleaned, sanded, and primed?",
          "What primer and finish will be used?",
          "How will damaged or water-swollen panels be handled?",
          "How long before the cabinets can be used normally?",
          "What does the written estimate include?",
        ],
      },
      {
        type: "p",
        text: "The answers tell you a lot about how the finish is likely to hold up. Jamestudio Construction is fully insured and gives a warranty on the work; what the warranty covers is in your written contract.",
      },
      { type: "h2", text: "Is painting right for your kitchen?" },
      {
        type: "p",
        text: "If your cabinet boxes and doors are solid, the layout works for you, and you mainly want a new color or a fresh look, painting can be a practical option. If doors are warped, swollen, or damaged, or you want a different door style, refacing or replacement may be better. James can look at your cabinets during a free consultation and talk through the options. You can also see our [interior and exterior painting](/services/painting/) and [built-in shelving and carpentry](/services/built-in-shelving/) work.",
      },
      {
        type: "p",
        text: "We work with homeowners in [Cedar Hill](/areas/cedar-hill/), [DeSoto](/areas/desoto/), [Midlothian](/areas/midlothian/), [Mansfield](/areas/mansfield/), [Duncanville](/areas/duncanville/), [Lancaster](/areas/lancaster/), [Waxahachie](/areas/waxahachie/), [Arlington](/areas/arlington/), and [Grand Prairie](/areas/grand-prairie/).",
      },
      { type: "note", text: "All final details subject to a written contract." },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    slug: "exterior-siding-painting-trim-maintenance-dfw-homes",
    title: "Exterior Siding, Painting & Trim Maintenance for DFW Homes",
    seoTitle: "Exterior Siding, Painting & Trim Maintenance for DFW Homes",
    description:
      "How to care for exterior siding, paint, and trim on Dallas–Fort Worth homes through heat, sun, hail, and storms. Signs of damage and when to repair or replace.",
    excerpt:
      "What Texas weather does to siding, exterior paint, and trim, the warning signs to look for, and how to plan repairs before small problems grow.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    keywords: [
      "exterior painting Cedar Hill TX",
      "siding repair DFW",
      "Hardie board siding Dallas",
      "exterior trim repair southern Dallas",
      "house painting Mansfield TX",
    ],
    photoId: "tan-house-siding-backyard-wide-after",
    galleryIds: [
      "tan-house-siding-house-wrap-in-progress",
      "tan-house-back-porch-siding-after",
      "exterior-painting-crew-window-trim",
      "garage-door-painting-after",
    ],
    related: [
      { label: "Siding", href: "/services/siding/" },
      { label: "Interior & Exterior Painting", href: "/services/painting/" },
      { label: "New Window and Door Installation", href: "/services/windows-and-doors/" },
      { label: "House Repairs", href: "/services/house-repairs/" },
      { label: "Grand Prairie service area", href: "/areas/grand-prairie/" },
      { label: "Arlington service area", href: "/areas/arlington/" },
      { label: "Project gallery", href: "/gallery/" },
      { label: "Get a free estimate", href: "/contact/" },
    ],
    faqs: [
      {
        question: "What types of siding do you work with?",
        answer:
          "Jamestudio Construction works with siding including Hardie board, LP SmartSide, cedar siding, and stucco.",
      },
      {
        question: "Do you handle permits?",
        answer: "We help with permits required by your city as part of the job when needed.",
      },
      {
        question: "Do you offer free estimates?",
        answer:
          "Yes. The consultation and estimate are free. Call (254) 833-7392 or send the form with your name, city, and what you want done. Photos of the siding or walls help James prepare.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Your home's exterior is its first defense against heat, sun, rain, hail, and wind. In Dallas–Fort Worth, those elements work on siding, paint, and trim all year: intense summer sun fades and dries finishes, spring storms bring hail and heavy rain, and sudden temperature swings make materials expand and contract. Regular maintenance keeps the outside of the house looking good and helps stop small problems from turning into water damage.",
      },
      {
        type: "p",
        text: "Jamestudio Construction handles siding, exterior painting, and exterior repairs for homeowners in Cedar Hill and across southern DFW. Our siding work includes Hardie board, LP SmartSide, cedar siding, and stucco, to make your home look fresh and protect it from harsh Texas weather. See our [siding](/services/siding/) and [interior and exterior painting](/services/painting/) pages for more.",
      },
      { type: "h2", text: "Walk around your house once or twice a year" },
      {
        type: "p",
        text: "A simple inspection in spring and fall can catch most exterior problems early. Look for:",
      },
      {
        type: "ul",
        items: [
          "**Peeling, cracking, or chalking paint.** These are signs the finish is breaking down and the surface underneath may be exposed.",
          "**Cracked, warped, loose, or missing siding.** Gaps let water behind the siding.",
          "**Soft or rotten trim.** Check window and door trim, fascia, soffits, and corners, especially where water collects.",
          "**Failed caulk.** Cracked or missing caulk around windows, doors, and trim joints is a common entry point for water.",
          "**Hail or impact damage.** Dents, cracks, or holes after a storm.",
          "**Stains or mildew.** Dark streaks or green growth can point to trapped moisture or sprinklers hitting the wall.",
          "**Gaps at the bottom of walls.** Check where siding meets foundations, porches, and decks.",
        ],
      },
      { type: "h2", text: "Siding materials and how they age" },
      { type: "h3", text: "Fiber cement (Hardie board)" },
      {
        type: "p",
        text: "Fiber cement is popular in Texas because it resists rot and insects. It still depends on paint, caulk, and proper installation to keep water out, so watch seams, edges, and joints.",
      },
      { type: "h3", text: "Engineered wood (LP SmartSide)" },
      {
        type: "p",
        text: "Engineered wood siding needs its edges and cut ends sealed and its finish maintained. Damage to the finish or edges can let moisture in.",
      },
      { type: "h3", text: "Cedar" },
      {
        type: "p",
        text: "Cedar looks beautiful but needs regular staining or painting to handle sun and moisture. Watch for splitting, cupping, and soft spots.",
      },
      { type: "h3", text: "Stucco" },
      {
        type: "p",
        text: "Stucco can crack as the house and soil move. Small cracks may be patched, but wider cracks or staining can point to moisture problems that should be checked. One of our recent projects was an exterior stucco wall repair and paint.",
      },
      { type: "h2", text: "Exterior painting: prep is most of the job" },
      {
        type: "p",
        text: "A good exterior paint job starts well before the paint goes on. Surfaces need to be cleaned, loose or peeling paint removed, damaged wood or siding repaired, bare areas primed, and gaps caulked. Painting over dirt, chalk, or failing paint leads to early peeling. Weather matters too: paint needs suitable temperatures and dry surfaces to cure properly, so scheduling around North Texas heat, cold fronts, and rain is part of planning the job.",
      },
      { type: "h2", text: "Trim, windows, and doors" },
      {
        type: "p",
        text: "Trim around windows and doors takes a lot of sun and water. If trim is soft or windows and doors are drafty or leaking, it may be time to look at repair or replacement. When siding is being replaced, it is often a convenient time to address windows too, because the wall is already open. See our [window and door installation](/services/windows-and-doors/) and [house repairs](/services/house-repairs/) pages.",
      },
      { type: "h2", text: "Simple seasonal maintenance" },
      {
        type: "ul",
        items: [
          "Rinse dirt and pollen off siding, and clean mildew with a gentle method that will not damage the finish.",
          "Keep sprinklers from spraying the walls.",
          "Trim shrubs and tree branches away from siding so air can circulate and surfaces can dry.",
          "Clean gutters and downspouts so water drains away from walls and foundations.",
          "Check caulk and touch up paint on small damaged spots before they spread.",
          "After hail or high winds, look over the exterior and take photos of any damage.",
        ],
      },
      { type: "h2", text: "After a hail or wind storm" },
      {
        type: "p",
        text: "North Texas storms can damage siding, trim, and paint even when the damage is not obvious from the ground. After a storm, walk the property when it is safe and look at each side of the house, the gables, and the trim around windows and doors. Take dated photos of anything that looks cracked, dented, loose, or missing. If you plan to file an insurance claim, those photos and notes help document what you saw. Repairs are easier when damage is found early, before rain gets behind the siding.",
      },
      { type: "h2", text: "Planning an exterior project" },
      {
        type: "ul",
        items: [
          "**List what you see.** Note peeling paint, damaged boards, soft trim, and cracks, and take photos.",
          "**Decide on repair or replacement.** Small areas may be repaired; widespread damage may call for new siding.",
          "**Think about color.** Exterior colors should work with the roof, brick or stone, and trim.",
          "**Check HOA rules.** Some neighborhoods have rules for exterior colors and materials.",
          "**Ask about timing.** Exterior paint and siding work depend on dry weather and suitable temperatures.",
        ],
      },
      {
        type: "p",
        text: "Photos of the walls or siding help James prepare for the free consultation. Jamestudio Construction is fully insured and gives a warranty on the work.",
      },
      { type: "h2", text: "Repair or replace?" },
      {
        type: "p",
        text: "Isolated damage can often be repaired. Widespread rot, repeated problems, or siding that is failing across large areas may call for replacement. During a free consultation, James can look at the condition of your siding, paint, and trim and talk through the options.",
      },
      {
        type: "p",
        text: "We serve homeowners in [Cedar Hill](/areas/cedar-hill/), [Midlothian](/areas/midlothian/), [Mansfield](/areas/mansfield/), [DeSoto](/areas/desoto/), [Duncanville](/areas/duncanville/), [Lancaster](/areas/lancaster/), [Waxahachie](/areas/waxahachie/), [Arlington](/areas/arlington/), and [Grand Prairie](/areas/grand-prairie/). Browse recent exterior projects in the [gallery](/gallery/).",
      },
      { type: "note", text: "All final details subject to a written contract." },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    slug: "hardscape-travertine-patios-stone-planters-dfw-curb-appeal",
    title: "Hardscape, Travertine Patios & Stone Planters: Upgrading Curb Appeal & Outdoor Living in DFW",
    seoTitle: "Hardscape, Travertine Patios & Stone Planters in DFW",
    description:
      "Ideas for hardscape, travertine patios, walkways, and stone planters in Cedar Hill and southern DFW, plus drainage and base prep tips for North Texas clay soil.",
    excerpt:
      "How travertine patios, stone walkways, planters, and drainage can upgrade curb appeal and outdoor living, and why base prep and drainage matter on clay soil.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    keywords: [
      "hardscape Cedar Hill TX",
      "travertine patio DFW",
      "stone planters Dallas",
      "paver walkway southern Dallas",
      "outdoor living Midlothian TX",
    ],
    photoId: "travertine-estate-pool-patio-pavers-after",
    galleryIds: [
      "travertine-estate-front-landscape-planters-after",
      "travertine-estate-walkway-yucca-planter-after",
      "travertine-estate-planter-trench-before",
      "travertine-estate-trench-drain-installed",
    ],
    related: [
      { label: "Hardscape and Stone", href: "/services/hardscape-stone/" },
      { label: "Concrete Work", href: "/services/concrete-work/" },
      { label: "Covered Patios & Patio Covers", href: "/services/covered-patios/" },
      { label: "Wood Deck Construction", href: "/services/wood-decks/" },
      { label: "Cedar Hill service area", href: "/areas/cedar-hill/" },
      { label: "Project gallery", href: "/gallery/" },
      { label: "Get a free estimate", href: "/contact/" },
    ],
    faqs: [
      {
        question: "What hardscape and stone work do you do?",
        answer:
          "Jamestudio Construction builds hardscape and stonework including stone planters, walkways, wall cladding, and drainage around the house.",
      },
      {
        question: "Do you offer free estimates?",
        answer:
          "Yes. The consultation and estimate are free. Call (254) 833-7392 or send the form with your name, city, and what you want done.",
      },
      {
        question: "Are you insured?",
        answer: "Yes. Jamestudio Construction is fully insured.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Hardscape is the stone, paver, and concrete work that shapes the outdoor spaces around a home: patios, walkways, planters, retaining walls, and drainage. Done well, it improves curb appeal from the street and creates comfortable places to spend time outside. In North Texas, where summers are long and hot and much of the ground is expansive clay, good hardscape also depends on what you cannot see: the base, the slope, and the drainage.",
      },
      {
        type: "p",
        text: "Jamestudio Construction builds hardscape and stonework for homeowners in Cedar Hill, Midlothian, Mansfield, DeSoto, and the rest of Dallas–Fort Worth. Recent work includes travertine walkways, stone planters, wall cladding, and trench drains. See more on our [hardscape and stone](/services/hardscape-stone/) page.",
      },
      { type: "h2", text: "Travertine patios and pool decks" },
      {
        type: "p",
        text: "Travertine is a natural stone often used for patios and pool decks in warm climates. Many homeowners like it because lighter colors tend to stay cooler underfoot in the sun than darker surfaces, and its natural texture gives grip when wet. Like any natural stone, it has variation in color and pattern, and it benefits from sealing and regular cleaning. When planning a travertine patio, think about:",
      },
      {
        type: "ul",
        items: [
          "How the space will be used: dining, lounging, grilling, or pool access",
          "Sun and shade through the day, and whether a [patio cover or pergola](/services/covered-patios/) makes sense",
          "Slope and drainage, so water moves away from the house and pool",
          "Transitions to walkways, lawn, and doors",
        ],
      },
      { type: "h2", text: "Stone walkways and entries" },
      {
        type: "p",
        text: "A well-built walkway guides guests to the front door and ties the landscaping together. Walkways should be wide enough to walk side by side comfortably, level enough to be safe, and sloped to shed water. Matching the walkway material to the patio, planters, or house stone creates a finished, cohesive look.",
      },
      { type: "h2", text: "Stone planters for curb appeal" },
      {
        type: "p",
        text: "Stone planters add structure and height to front yards and entries, and they frame the house from the street. They can hold trees, palms, yuccas, shrubs, or seasonal plants. Because planters hold soil and water, the inside needs to be lined or waterproofed and drained so water does not sit against the stone or nearby walls. Our recent planter work included lining and waterproofing the inside of stone planters before filling them with soil.",
      },
      { type: "h2", text: "Drainage: the part you should not skip" },
      {
        type: "p",
        text: "Water is the biggest threat to hardscape and to the home beside it. If patios or walkways slope toward the house, or if water collects along walls, it can lead to staining, shifting, and moisture problems. Drainage solutions can include:",
      },
      {
        type: "ul",
        items: [
          "Grading and sloping surfaces away from the foundation",
          "Trench or channel drains where water collects, such as along patios, walkways, or driveways",
          "Drain lines that carry water to a safe discharge point",
          "Planter drainage so soil does not stay waterlogged",
        ],
      },
      {
        type: "p",
        text: "Planning drainage before installation is far easier than fixing it afterward. On one recent project, trench drains were installed along the stonework as part of new travertine walkways and planters.",
      },
      { type: "h2", text: "Why base prep matters on clay soil" },
      {
        type: "p",
        text: "Expansive clay soil swells when wet and shrinks when dry. Over time, that movement can cause pavers and stone to settle, shift, or crack if the base underneath is not prepared well. A solid, compacted base, the right bedding material, and edge restraint help keep surfaces flat and stable. This is why the quality of hardscape depends so much on the steps hidden under the finished surface.",
      },
      { type: "h2", text: "Hardscape or a wood deck?" },
      {
        type: "p",
        text: "Some backyards suit stone patios, others suit [wood decks](/services/wood-decks/), and many use both. Stone and pavers sit on the ground and work well for flat yards and pool areas. Decks can be raised and built around slopes, trees, or existing features. During a free consultation, James can talk through what fits your yard and how you want to use it. For [concrete work](/services/concrete-work/) such as slabs and sidewalks, see that service page.",
      },
      { type: "h2", text: "Caring for travertine and stone" },
      {
        type: "ul",
        items: [
          "Sweep or rinse off dirt and leaves so grit does not scratch the surface.",
          "Clean spills soon, especially leaves, soil, and fertilizer that can stain.",
          "Use cleaners made for natural stone, and avoid harsh acids that can etch travertine.",
          "Reseal when water stops beading on the surface, following the sealer maker's directions.",
          "Check joints, edges, and drains after heavy rain and clear debris from drains.",
        ],
      },
      { type: "h2", text: "Planning your hardscape project" },
      {
        type: "p",
        text: "Before the free consultation, it helps to think about how you want to use the space, which areas get the most sun, where water tends to collect after rain, and whether you want planters, walkways, a patio, or a combination. Photos of the yard and any inspiration pictures give James a clear starting point. If the project needs permits from your city, we help with permits required by your city as part of the job when needed.",
      },
      { type: "h2", text: "Hardscape across southern DFW" },
      {
        type: "p",
        text: "We build hardscape and stone features for homeowners in [Cedar Hill](/areas/cedar-hill/), [Midlothian](/areas/midlothian/), [Mansfield](/areas/mansfield/), [DeSoto](/areas/desoto/), [Duncanville](/areas/duncanville/), [Lancaster](/areas/lancaster/), [Waxahachie](/areas/waxahachie/), [Arlington](/areas/arlington/), and [Grand Prairie](/areas/grand-prairie/). Browse more projects in the [gallery](/gallery/).",
      },
      { type: "note", text: "All final details subject to a written contract." },
    ],
  },
];

export function blogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

/** Posts newest first. */
export function sortedBlogPosts() {
  return [...blogPosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function formatBlogDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Turns the small inline syntax used in post text into safe HTML:
 * [label](/path/) becomes a link and **text** becomes <strong>.
 * Everything else is HTML-escaped.
 */
export function renderInline(text: string) {
  return escapeHtml(text)
    .replace(/\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/** Plain text of a post, used for word counts. */
export function blogPlainText(post: BlogPost) {
  const parts: string[] = [];
  for (const block of post.body) {
    if (block.type === "ul" || block.type === "ol") parts.push(...block.items);
    else parts.push(block.text);
  }
  for (const faq of post.faqs) parts.push(faq.question, faq.answer);
  return parts.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}
