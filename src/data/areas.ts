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
  planningTitle: string;
  planning: string[];
  servicesNote: string;
  /** Service slugs listed before the rest of the catalog. */
  lead: string[];
  /** Gallery photo ids. Captions stay the catalog text, except where locationNote is set. */
  photos: string[];
  locationNotes?: Record<string, string>;
  card: string;
  faqs: { question: string; answer: string }[];
  neighbors: string[];
};

export const areas: AreaPage[] = [
  {
    "slug": "cedar-hill",
    "name": "Cedar Hill",
    "title": "Painting, Fences & Remodeling in Cedar Hill, TX | Jamestudio Construction",
    "description": "Jamestudio Construction is based in Cedar Hill, TX. Repainting, wood fences, and interior remodeling from a small, fully insured crew. Free consultations.",
    "h1": "Painting, fences, and remodeling in Cedar Hill, TX",
    "paragraphs": [
      "Cedar Hill is where Jamestudio Construction is based. From here, James and his small crew take on painting, wood fences, and interior remodeling, and they do the work themselves.",
      "If your Cedar Hill to-do list mixes indoor and outdoor jobs, such as repainting the living areas and replacing part of the backyard fence, you can include both in one free consultation instead of splitting the list between contractors."
    ],
    "planningTitle": "Putting together a Cedar Hill project list",
    "planning": [
      "Start by separating cosmetic updates from repairs. Fresh paint can cover a lot, but patches in drywall, damaged trim, or worn exterior surfaces should be dealt with before the first coat. Point those areas out when you describe the job.",
      "For a fence, walk the property line and note where gates should go and how wide they need to be. A gate for a lawn mower and a gate for people don't always need the same opening. Jamestudio Construction builds wood fences, including stained privacy fences, and can combine the fence with interior or exterior painting."
    ],
    "servicesNote": "Painting, fences, and interior remodeling lead the Cedar Hill list.",
    "lead": [
      "painting",
      "fencing-pergolas",
      "complete-house-remodels",
      "drywall",
      "house-repairs",
      "siding"
    ],
    "photos": [
      "garage-door-painting-after",
      "wood-privacy-fence-backyard-after",
      "remodel-arched-doorways-drywall",
      "483598728"
    ],
    "card": "Home base. Painting, fences, and interior remodeling.",
    "faqs": [
      {
        "question": "Can one Cedar Hill estimate cover both painting and a fence?",
        "answer": "Yes. List every job in the same estimate request, and James can go over the combined scope with you during a free consultation."
      },
      {
        "question": "Do I need to fix walls before getting rooms painted in Cedar Hill?",
        "answer": "Tell us about any cracks, holes, or damaged sections when you ask for the estimate. Jamestudio Construction handles house repairs and drywall as well as interior and exterior painting, so those repairs can be included in the plan."
      },
      {
        "question": "When can I reach Jamestudio Construction in Cedar Hill?",
        "answer": "The crew works Monday through Saturday, 8 a.m. to 6 p.m. Call or text (254) 833-7392."
      }
    ],
    "neighbors": [
      "desoto",
      "duncanville",
      "midlothian",
      "mansfield"
    ]
  },
  {
    "slug": "midlothian",
    "name": "Midlothian",
    "title": "Fence, Deck & Remodeling Contractor in Midlothian, TX | Jamestudio Construction",
    "description": "Wood fences, fence and deck staining, and custom decks in Midlothian, TX. See the travertine pool patio Jamestudio Construction built in Midlothian.",
    "h1": "Fence, deck, and remodeling contractor in Midlothian, TX",
    "paragraphs": [
      "Midlothian homeowners call Jamestudio Construction for fence installs, fence and deck staining, and wood decks. One example of our work in the city is the travertine pool patio pictured here, which has pavers and turf strips beside the pool.",
      "If you're planning more than one outdoor change, consider how a deck, its steps, the surrounding fence, and any patio will fit together. Laying out those connections before construction makes the yard easier to use."
    ],
    "planningTitle": "Planning a Midlothian deck or fence",
    "planning": [
      "Think about how the deck will be used before settling on its shape. A place for a hot tub, an outdoor kitchen, or a deck that has to curve around a tree each changes the layout. Jamestudio Construction builds straight and curved wood decks with railings and steps.",
      "If the existing wood is still sound and only the finish has faded, staining may be enough. If boards or posts are damaged, mention that so the estimate can compare repair or replacement with a new stain. Fences typically take 1 to 5 days depending on the scope; the exact timeline is in your written estimate."
    ],
    "servicesNote": "Fences, decks, staining, and outdoor stonework for Midlothian.",
    "lead": [
      "fencing-pergolas",
      "wood-decks",
      "painting",
      "hardscape-stone",
      "concrete-work",
      "covered-patios"
    ],
    "photos": [
      "travertine-estate-pool-patio-pavers-after",
      "485867711",
      "486416866",
      "486118953"
    ],
    "locationNotes": {
      "travertine-estate-pool-patio-pavers-after": "Travertine pool patio in Midlothian."
    },
    "card": "Fences, staining, and wood decks, including a Midlothian pool patio.",
    "faqs": [
      {
        "question": "Have you completed outdoor work in Midlothian?",
        "answer": "Yes. The travertine pool patio at the top of this page was built in Midlothian, with pavers and turf strips beside the pool."
      },
      {
        "question": "Can a Midlothian deck be built around an existing tree?",
        "answer": "Yes. Jamestudio Construction builds custom decks around existing trees, as well as decks for hot tubs and outdoor kitchens. Show us where the tree or equipment sits when you request an estimate."
      },
      {
        "question": "Should I stain or replace my Midlothian fence?",
        "answer": "That depends on the condition of the boards and posts. We stain fences and decks and also install new wood fences. During a free consultation, James can look at the fence and discuss which option fits."
      }
    ],
    "neighbors": [
      "cedar-hill",
      "waxahachie",
      "mansfield",
      "desoto"
    ]
  },
  {
    "slug": "mansfield",
    "name": "Mansfield",
    "title": "Painting, Fences & Home Remodeling in Mansfield, TX | Jamestudio Construction",
    "description": "Interior and exterior painting, fencing, and home remodeling in Mansfield, TX. Jamestudio Construction offers free consultations and is fully insured.",
    "h1": "Painting, fences, and home remodeling in Mansfield, TX",
    "paragraphs": [
      "Jamestudio Construction travels from Cedar Hill to Mansfield, just to the west, for painting, fence installs, and interior remodeling. Whether the job is a single room or the outside of the house, the same small crew handles the estimate conversation and the work.",
      "We handle other trades in Mansfield as well, from baths and kitchens to roofs and concrete, so a painting project can be planned alongside larger changes to the house."
    ],
    "planningTitle": "Choosing between a fresh coat and a bigger Mansfield remodel",
    "planning": [
      "A repaint is a practical way to update a room when the layout already works. Interior painting covers walls and rooms; exterior painting covers siding, trim, and surfaces such as garage doors. Send photos of the surfaces you want painted and mention any peeling or patching.",
      "If the rooms themselves aren't working for you, a remodel can go further. Jamestudio Construction can remove interior walls, add framing, build arched openings, and finish new drywall before painting. If you live in a neighborhood with a homeowners association, check whether it has rules for exterior colors or fence materials before the work is scheduled."
    ],
    "servicesNote": "A selection of painting, remodeling, and outdoor services for Mansfield homes.",
    "lead": [
      "painting",
      "complete-house-remodels",
      "fencing-pergolas",
      "framing",
      "drywall",
      "kitchen-remodeling"
    ],
    "photos": [
      "stucco-exterior-wall-repair-paint",
      "wood-privacy-fence-corner-after",
      "exterior-painting-crew-window-trim",
      "remodel-new-wall-framing-doorway"
    ],
    "card": "Interior and exterior paint, plus layout changes and fences.",
    "faqs": [
      {
        "question": "Do you paint both the inside and outside of Mansfield homes?",
        "answer": "Yes. Jamestudio Construction paints interior rooms and home exteriors, including siding and window trim. Send photos of the walls or siding with your request for a free estimate."
      },
      {
        "question": "Can you open up rooms in my Mansfield house instead of just repainting?",
        "answer": "Yes. The crew does interior demolition, framing, and drywall for layout changes and open-concept spaces. James will need to look at the existing walls to determine what the change involves."
      },
      {
        "question": "Who takes care of permits for a Mansfield remodel?",
        "answer": "Jamestudio Construction helps with permits required by your city when a job needs them. If your Mansfield project involves walls, roofing, or structural changes, describe those parts of the work when requesting your estimate."
      }
    ],
    "neighbors": [
      "cedar-hill",
      "arlington",
      "midlothian",
      "grand-prairie"
    ]
  },
  {
    "slug": "desoto",
    "name": "DeSoto",
    "title": "Siding, Windows & Room Remodeling in DeSoto, TX | Jamestudio Construction",
    "description": "Room-by-room remodeling, painting, siding, and window and door installation in DeSoto, TX, from Jamestudio Construction. Request a free consultation.",
    "h1": "Remodeling, painting, and exterior work in DeSoto, TX",
    "paragraphs": [
      "DeSoto sits just east of Cedar Hill, and it is part of the area Jamestudio Construction serves. DeSoto homeowners can bring us a remodel of a few rooms, a painting job, or an exterior update such as siding, windows, or doors.",
      "Not every home needs a whole-house renovation. Updating one bedroom, the entry, or the windows on one side of the house can be scoped as its own project, with the rest left for later."
    ],
    "planningTitle": "Coordinating DeSoto windows, doors, and exterior finishes",
    "planning": [
      "If you plan to replace windows or an exterior door and also want new siding or exterior paint, it's worth discussing all of them together. The order matters because the siding and trim have to finish around each opening. Jamestudio Construction installs new windows and doors, along with siding in Hardie board, LP SmartSide, cedar, and stucco.",
      "For interior rooms, tell us which spaces need to stay usable while the crew is there. Include the rooms involved, whether you want to change the layout, and which finishes you prefer. Those details help James prepare a written estimate with the price, materials, and timeline."
    ],
    "servicesNote": "Exterior and room remodeling services available in DeSoto.",
    "lead": [
      "siding",
      "windows-and-doors",
      "painting",
      "complete-house-remodels",
      "fencing-pergolas",
      "flooring"
    ],
    "photos": [
      "tan-house-siding-backyard-wide-after",
      "exterior-siding-gable-new-window",
      "exterior-door-replacement-outside-after",
      "remodel-bedroom-drywall-finished"
    ],
    "card": "Room-by-room remodels, siding, windows, doors, and paint.",
    "faqs": [
      {
        "question": "What siding materials can you install on a DeSoto home?",
        "answer": "Jamestudio Construction installs Hardie board, LP SmartSide, cedar siding, and stucco. Your written estimate names the materials for your job."
      },
      {
        "question": "Can you remodel just a few rooms in a DeSoto house?",
        "answer": "Yes. A project can cover selected rooms rather than the whole house. Tell James which rooms are involved and whether the work includes walls, flooring, paint, or several of these."
      },
      {
        "question": "Should new windows go in before new siding in DeSoto?",
        "answer": "If you want both, mention them in the same request. Planning the windows, doors, and siding together lets the crew arrange the sequence and finish the trim around each opening."
      }
    ],
    "neighbors": [
      "cedar-hill",
      "duncanville",
      "lancaster",
      "midlothian"
    ]
  },
  {
    "slug": "duncanville",
    "name": "Duncanville",
    "title": "Home Repairs, Roofing & Remodeling in Duncanville, TX | Jamestudio Construction",
    "description": "House repairs, metal and shingle roofing, painting, and general remodeling in Duncanville, TX. Fully insured crew with free consultations.",
    "h1": "Home repairs, roofing, and remodeling in Duncanville, TX",
    "paragraphs": [
      "Jamestudio Construction serves Duncanville, north of Cedar Hill and DeSoto, with general remodeling, painting, fences, and repairs that don't require a full renovation. The people who look at the house are the people who do the work.",
      "You might need asphalt shingles or metal roofing on the house or a shed, or help with several smaller repairs inside. Describe each item separately so the estimate can cover the full list."
    ],
    "planningTitle": "Roofing and repair options for Duncanville homes",
    "planning": [
      "For roofing, the crew installs asphalt shingles and metal R-panel roofs. Metal roofing also goes on patio covers, carports, and sheds. When you ask about a roof, say whether it is the house itself or a separate structure, and whether there are signs of leaking inside.",
      "For repairs, a short description of what broke and a few photos usually give James a good starting point. If water has already come inside, say so right away. Water damage work includes extraction, demo, drying, and moisture monitoring, and an active leak is best handled by calling."
    ],
    "servicesNote": "Roofing, repairs, and remodeling for Duncanville properties.",
    "lead": [
      "house-repairs",
      "metal-roofing",
      "shingle-roofing",
      "painting",
      "water-damage",
      "fencing-pergolas"
    ],
    "photos": [
      "shed-metal-roof-wide-after",
      "480868413",
      "shed-metal-roof-front-after",
      "exterior-painting-crew-siding-ladder"
    ],
    "card": "House repairs, roofing, painting, and general remodeling.",
    "faqs": [
      {
        "question": "What kinds of roofing do you offer in Duncanville?",
        "answer": "We install asphalt shingle roofs and metal R-panel roofs. We also install metal roofing on patio covers, carports, and sheds."
      },
      {
        "question": "Is a small Duncanville repair something I can ask about?",
        "answer": "Yes. Jamestudio Construction handles house repairs for problems that do not need a full remodel. Describe what needs fixing and attach photos to the estimate form if you have them."
      },
      {
        "question": "What should I do if a leak damaged my Duncanville home?",
        "answer": "If there is an active leak, call (254) 833-7392. Our water damage services include extraction, demolition, drying, and moisture monitoring."
      }
    ],
    "neighbors": [
      "desoto",
      "cedar-hill",
      "dallas",
      "lancaster"
    ]
  },
  {
    "slug": "lancaster",
    "name": "Lancaster",
    "title": "Fence Contractor in Lancaster, TX | Jamestudio Construction",
    "description": "Wood privacy fences, fence repairs, decks, and yard work in Lancaster, TX. Jamestudio Construction offers free estimates and is fully insured.",
    "h1": "Fence contractor in Lancaster, TX",
    "paragraphs": [
      "Lancaster calls are often about a new wood fence. Jamestudio Construction serves Lancaster, east of DeSoto and Cedar Hill, and builds privacy fences, including stained wood fences and fences supported by steel posts.",
      "Before building, decide how much privacy you want, whether the wood should be stained, and where people and lawn equipment will enter. Those choices determine the fence design and the placement of the gates."
    ],
    "planningTitle": "What to decide before a Lancaster fence install",
    "planning": [
      "Look over the line where the fence will run. Slopes, trees, existing slabs, and old fence sections can affect the layout. Let James know if an old fence needs to come out, and share anything you know about the property boundaries so the new fence goes where you intend.",
      "If the yard is uneven or an old structure occupies part of the fence line, include that groundwork in the same plan. The crew offers skid steer services for grading, cleanup, and moving material, as well as concrete patios, sidewalks, and retaining walls. If you want both the fence and other yard work, describe the whole yard in your request."
    ],
    "servicesNote": "Fencing and related outdoor work for Lancaster yards.",
    "lead": [
      "fencing-pergolas",
      "wood-decks",
      "skid-steer",
      "concrete-work",
      "hardscape-stone",
      "demolition"
    ],
    "photos": [
      "913214665",
      "913214640",
      "wood-privacy-fence-side-yard-after",
      "913432971"
    ],
    "card": "Wood privacy fences, staining, and yard work.",
    "faqs": [
      {
        "question": "How long does a Lancaster fence installation take?",
        "answer": "Fences typically take 1 to 5 days depending on the scope. Your written estimate gives the exact timeline for your fence."
      },
      {
        "question": "What fence styles does Jamestudio Construction build in Lancaster?",
        "answer": "We build wood fences, including stained privacy fences. The photos on this page show stained privacy fencing, a fence on steel posts, and finished corners."
      },
      {
        "question": "Can you clear or grade my Lancaster yard as well as build the fence?",
        "answer": "Yes. Jamestudio Construction offers skid steer services for grading, cleanup, and moving material. Mention any old structures or uneven areas when you request your estimate."
      }
    ],
    "neighbors": [
      "desoto",
      "duncanville",
      "dallas",
      "cedar-hill"
    ]
  },
  {
    "slug": "waxahachie",
    "name": "Waxahachie",
    "title": "Pergola & Covered Patio Contractor in Waxahachie, TX | Jamestudio Construction",
    "description": "Wood pergolas and covered patios with metal roofs in Waxahachie, TX. Free consultations from Jamestudio Construction, a fully insured small crew.",
    "h1": "Pergolas and covered patios in Waxahachie, TX",
    "paragraphs": [
      "Jamestudio Construction builds pergolas and covered patios for homeowners in Waxahachie, the Ellis County seat south of Cedar Hill. Options include stained wood pergolas and wood-framed patio covers with metal roofs.",
      "A covered patio can sit directly outside a back door or extend farther into the yard. We’ll look at the existing wall, roofline, and patio surface to work out a design that fits your Waxahachie home."
    ],
    "planningTitle": "Pergola or solid cover for a Waxahachie backyard",
    "planning": [
      "An open pergola gives filtered shade and keeps the sky partly visible. A solid patio cover, such as a wood frame with a metal roof, gives more protection from direct sun and rain. Decide which of those matters more before comparing designs.",
      "The ground underneath matters too. If you already have a slab, tell us about its size and condition. If you don't, the crew can pour a concrete patio before the cover goes up. Share any homeowners association requirements for the structure during the free consultation."
    ],
    "servicesNote": "Shade structures and the surfaces beneath them for Waxahachie.",
    "lead": [
      "covered-patios",
      "fencing-pergolas",
      "concrete-work",
      "metal-roofing",
      "wood-decks",
      "framing"
    ],
    "photos": [
      "482226989",
      "906782984",
      "484344220",
      "912661641"
    ],
    "card": "Wood pergolas, metal-roof patio covers, and patio slabs.",
    "faqs": [
      {
        "question": "What's the difference between a pergola and a covered patio in Waxahachie?",
        "answer": "A pergola usually has an open top that creates partial shade. A covered patio has a solid roof, such as the metal roofs we install on wood frames. Jamestudio Construction builds both."
      },
      {
        "question": "Do I need an existing slab for a Waxahachie patio cover?",
        "answer": "No. We pour concrete patios and can include a new slab in the same project as the cover. If you already have a patio, send a photo so James can see its condition."
      },
      {
        "question": "Is there a Waxahachie approval I should check before building?",
        "answer": "Check with your homeowners association, if you have one, about its rules for outdoor structures. Jamestudio Construction helps with permits required by your city when the job needs them."
      }
    ],
    "neighbors": [
      "midlothian",
      "cedar-hill",
      "lancaster",
      "desoto"
    ]
  },
  {
    "slug": "arlington",
    "name": "Arlington",
    "title": "Kitchen Remodeling & Interior Painting in Arlington, TX | Jamestudio Construction",
    "description": "Kitchen remodeling, backsplashes, flooring, and interior painting in Arlington, TX. Jamestudio Construction provides free consultations and written estimates.",
    "h1": "Kitchen remodeling and interior painting in Arlington, TX",
    "paragraphs": [
      "Arlington projects for Jamestudio Construction often start in the kitchen or with interior paint. From Cedar Hill, the crew travels to Arlington, between Dallas and Fort Worth, for work ranging from a refreshed room to a changed kitchen layout.",
      "A kitchen touches several trades at once: cabinets, backsplash tile, flooring, paint, and sometimes plumbing or electrical work. Jamestudio Construction brings those parts under one small crew, from the first discussion through the finishing details."
    ],
    "planningTitle": "Deciding how far to take an Arlington kitchen remodel",
    "planning": [
      "Decide first whether you want to keep the current layout. If it works, new flooring, a backsplash, paint, and finish carpentry can change the look without moving much. If you're planning to open the kitchen to an adjoining room, framing and demolition become part of the project.",
      "Kitchen remodels can take several weeks, depending on the scope. Think about where you'll prepare food during that time, and collect photos of finishes you like. Jamestudio Construction installs LVP, laminate, hardwood, and tile, as well as wall and backsplash tile."
    ],
    "servicesNote": "Kitchen, flooring, and finishing services for Arlington homes.",
    "lead": [
      "kitchen-remodeling",
      "painting",
      "tile-installation",
      "flooring",
      "built-in-shelving",
      "framing"
    ],
    "photos": [
      "kitchen-remodel-marble-backsplash-pro-range",
      "luxury-interior-wet-bar-wine-fridges-after",
      "luxury-interior-porcelain-waterfall-console",
      "remodel-porcelain-tile-floor-room"
    ],
    "card": "Kitchen layouts, backsplashes, flooring, and interior paint.",
    "faqs": [
      {
        "question": "How long does an Arlington kitchen remodel take?",
        "answer": "Kitchens can take several weeks, depending on the scope. The price, materials, and exact timeline are listed in your written estimate."
      },
      {
        "question": "Can you update my Arlington kitchen without changing its layout?",
        "answer": "Yes. You can keep the existing layout and update finishes such as the backsplash, flooring, and paint. Tell James which parts you want to keep and which you want to replace."
      },
      {
        "question": "Can the kitchen and nearby living areas be done together in Arlington?",
        "answer": "Yes. Jamestudio Construction handles complete house remodels, including flooring, paint, cabinetry help, and layout changes. Include all connected rooms in your estimate request."
      }
    ],
    "neighbors": [
      "mansfield",
      "grand-prairie",
      "fort-worth",
      "cedar-hill"
    ]
  },
  {
    "slug": "grand-prairie",
    "name": "Grand Prairie",
    "title": "Concrete, Hardscape & Home Remodeling in Grand Prairie, TX | Jamestudio Construction",
    "description": "Concrete patios, sidewalks, stone planters, drainage, painting, and remodeling in Grand Prairie, TX. Free consultations from Jamestudio Construction.",
    "h1": "Concrete, hardscape, and remodeling in Grand Prairie, TX",
    "paragraphs": [
      "Grand Prairie stretches north from the Joe Pool Lake area toward Arlington and Irving, and Jamestudio Construction includes it in the area served from Cedar Hill. Here we take on exterior paint, wood fences, interior remodeling, and the concrete and stonework around a house.",
      "The outdoor space right next to the house often needs more than one kind of work. A cracked walkway, a bare slope, or water collecting near the walls can be looked at as a single project."
    ],
    "planningTitle": "Looking at drainage, walkways, and concrete in Grand Prairie",
    "planning": [
      "After a heavy rain, notice where water runs and where it stays. Photos of those spots help explain the problem. Jamestudio Construction builds concrete patios, driveways, sidewalks, and retaining walls, and does hardscape work such as stone planters, walkways, wall cladding, and trench drains.",
      "For the entry to the house, consider how the driveway, front walk, and planters meet. In the backyard, the same discussion might cover a retaining wall or the edge of a concrete patio. Labeling photos of each area helps keep the estimate organized."
    ],
    "servicesNote": "Outdoor construction and remodeling services for Grand Prairie.",
    "lead": [
      "concrete-work",
      "hardscape-stone",
      "painting",
      "fencing-pergolas",
      "skid-steer",
      "complete-house-remodels"
    ],
    "photos": [
      "travertine-estate-walkway-yucca-planter-after",
      "concrete-sidewalk-repair-fresh-pour",
      "travertine-estate-stone-wall-cladding",
      "travertine-estate-trench-drain-installed"
    ],
    "card": "Concrete, stone planters, drainage, paint, and remodeling.",
    "faqs": [
      {
        "question": "What concrete work do you do in Grand Prairie?",
        "answer": "Jamestudio Construction does concrete patios, driveways, sidewalks, and retaining walls. Send photos of the area and describe whether you need something new or a replacement."
      },
      {
        "question": "Can you help with water collecting around my Grand Prairie house?",
        "answer": "We install drainage around houses, including trench drains, along with planters and walkways. Photos taken during or just after rain can help James understand where the water goes."
      },
      {
        "question": "Do you combine outdoor work and indoor remodeling in Grand Prairie?",
        "answer": "Yes. The crew handles both exterior projects and interior remodeling. List everything you want done, and the written estimate will set out the scope."
      }
    ],
    "neighbors": [
      "arlington",
      "irving",
      "cedar-hill",
      "dallas"
    ]
  },
  {
    "slug": "dallas",
    "name": "Dallas",
    "title": "Bathroom Remodeling Contractor in Dallas, TX | Jamestudio Construction",
    "description": "Bathroom remodels in Dallas, TX, including tiled showers, tub replacements, vanities, and tile. Free consultations from Jamestudio Construction.",
    "h1": "Bathroom remodeling in Dallas, TX",
    "paragraphs": [
      "Jamestudio Construction remodels bathrooms for people in Dallas, north of our Cedar Hill base. A Dallas bathroom project can be a new tiled shower, a tub replacement, a different vanity, or a full update that starts with removing the old finishes.",
      "Some bathroom updates keep the existing fixtures in place and replace only the tile and vanity. Others remove the tub and change the shower layout. Tell us which approach you have in mind when you request a free consultation."
    ],
    "planningTitle": "Shower, tub, and tile choices for a Dallas bathroom",
    "planning": [
      "One of the first decisions is whether to keep a bathtub or replace it with a shower. The project photos on this page include a subway tile shower with hexagon tile, a stone-look tile shower, and a freestanding tub. They can help you describe the style you want.",
      "During demolition, the crew removes old finishes before installing the new tub or shower and tile. Bathrooms can take about a week depending on the scope, and your written estimate gives the exact timeline. If it's the only full bathroom in use, mention that when planning the schedule."
    ],
    "servicesNote": "Bathroom remodeling and related interior services for Dallas.",
    "lead": [
      "bathroom-remodeling",
      "tub-shower-tile",
      "tile-installation",
      "flooring",
      "demolition",
      "water-damage"
    ],
    "photos": [
      "482319841",
      "716950483",
      "484083838",
      "125217072-vanity"
    ],
    "card": "Tiled showers, tub replacements, vanities, and full bath remodels.",
    "faqs": [
      {
        "question": "Can you replace a bathtub with a shower in my Dallas home?",
        "answer": "Yes. Jamestudio Construction replaces tubs and builds tiled showers, with tile on walls and floors. We also install new tubs if you prefer to keep one."
      },
      {
        "question": "How long will my Dallas bathroom be out of use?",
        "answer": "Bathrooms can take about a week depending on the scope. The exact timeline is in your written estimate, so let James know if the bathroom needs to be available by a certain date."
      },
      {
        "question": "What should a Dallas condo or townhome owner check before a bathroom remodel?",
        "answer": "If your property is managed by an association, ask it about rules for contractor access, work hours, and renovation approval. Share those requirements during your free consultation."
      }
    ],
    "neighbors": [
      "duncanville",
      "desoto",
      "garland",
      "irving"
    ]
  },
  {
    "slug": "fort-worth",
    "name": "Fort Worth",
    "title": "Home Remodeling & Siding Contractor in Fort Worth, TX | Jamestudio Construction",
    "description": "Complete home remodels, open-concept framing, siding, and drywall in Fort Worth, TX, by Jamestudio Construction. Fully insured, with free consultations.",
    "h1": "Home remodeling, framing, and siding in Fort Worth, TX",
    "paragraphs": [
      "Jamestudio Construction's service area extends west to Fort Worth. Fort Worth homeowners can request a free consultation for a whole-home remodel, a change to the floor plan, or new siding on the outside of the house.",
      "If your Fort Worth home has a closed kitchen or living room, or you're considering an addition, bring a description of the current layout and the result you want. For exterior work, photos of each side of the house help show the condition of the existing siding."
    ],
    "planningTitle": "From demolition to finished walls in a Fort Worth remodel",
    "planning": [
      "Changing a layout usually follows a sequence: interior demolition, framing for new walls or openings, drywall, and then flooring and paint. Jamestudio Construction does wood framing for additions, structural beams, open-concept spaces, and other layout changes, and helps with plumbing, electrical, and HVAC work as part of complete remodels.",
      "For the exterior, siding choices include Hardie board, LP SmartSide, cedar, and stucco. Before requesting an estimate, separate your ideas into things that must change and things that would be nice to change. That makes it easier to compare options if the scope needs to be adjusted."
    ],
    "servicesNote": "Whole-home remodeling and exterior services for Fort Worth.",
    "lead": [
      "complete-house-remodels",
      "framing",
      "demolition",
      "drywall",
      "siding",
      "flooring"
    ],
    "photos": [
      "interior-gut-open-concept-demo-in-progress",
      "interior-gut-living-room-framing-in-progress",
      "482962072",
      "tan-house-siding-side-elevation-after"
    ],
    "card": "Whole-home remodels, open-concept framing, and new siding.",
    "faqs": [
      {
        "question": "Does Jamestudio Construction travel to Fort Worth?",
        "answer": "Yes. Fort Worth is part of our Dallas–Fort Worth service area. Enter Fort Worth as your city on the estimate form and describe the project."
      },
      {
        "question": "Can you turn separate rooms into an open space in a Fort Worth home?",
        "answer": "Yes. The crew does interior demolition and wood framing, including structural beams and layout changes. James needs to assess the existing walls before the scope is finalized."
      },
      {
        "question": "Can you remodel the whole Fort Worth house as one project?",
        "answer": "Yes. Complete house remodels can include kitchens and baths, flooring and paint, cabinetry help, and plumbing, electrical, and HVAC help. All final details are subject to a written contract."
      }
    ],
    "neighbors": [
      "arlington",
      "mansfield",
      "grand-prairie",
      "cedar-hill"
    ]
  },
  {
    "slug": "garland",
    "name": "Garland",
    "title": "Flooring, Tile & Interior Remodeling in Garland, TX | Jamestudio Construction",
    "description": "LVP, laminate, hardwood, carpet, porcelain tile, and micro cement flooring in Garland, TX. Jamestudio Construction has done past work in Garland.",
    "h1": "Flooring and interior remodeling in Garland, TX",
    "paragraphs": [
      "Jamestudio Construction has completed work in Garland before, and Garland remains part of our service area. For homeowners northeast of Dallas, we install new flooring and tile and handle the remodeling that often goes with it.",
      "Replacing floors is a chance to connect rooms that currently feel separate. It's also a job where the material choice affects daily cleaning, comfort, and how the transitions between rooms look."
    ],
    "planningTitle": "Comparing flooring materials for a Garland home",
    "planning": [
      "Jamestudio Construction installs LVP, laminate, hardwood, carpet, epoxy, and large-format porcelain tile. The crew also applies micro cement, a thin cement finish for floors and walls. Tell us which rooms are involved and what flooring is there now, since the existing floor affects the preparation.",
      "If you plan to repaint or move walls, discuss the order of work before installation starts. Removing furniture and deciding whether different rooms will get different materials are other useful things to settle early. Your written estimate names the materials selected for the job."
    ],
    "servicesNote": "Flooring, tile, and interior finishing for Garland homes.",
    "lead": [
      "flooring",
      "tile-installation",
      "micro-cement",
      "drywall",
      "painting",
      "complete-house-remodels"
    ],
    "photos": [
      "remodel-porcelain-tile-floor-window-after",
      "482253333",
      "125819266",
      "remodel-bedroom-drywall-finished"
    ],
    "card": "Flooring, porcelain tile, and micro cement. Past work in Garland.",
    "faqs": [
      {
        "question": "Has Jamestudio Construction worked in Garland before?",
        "answer": "Yes. Garland is one of the cities where Jamestudio Construction has done past work, along with McKinney."
      },
      {
        "question": "Which flooring options are available for Garland homes?",
        "answer": "We install LVP, laminate, hardwood, carpet, epoxy, and large-format porcelain tile. Micro cement is another option for floors and walls."
      },
      {
        "question": "Can I install different flooring in different Garland rooms?",
        "answer": "Yes. Include each room and your preferred material in the estimate request. James can include the different materials and the transitions between them in the project plan."
      }
    ],
    "neighbors": [
      "dallas",
      "mckinney",
      "irving",
      "cedar-hill"
    ]
  },
  {
    "slug": "mckinney",
    "name": "McKinney",
    "title": "Outdoor Living & Home Remodeling in McKinney, TX | Jamestudio Construction",
    "description": "Decks, patio covers, stonework, and home remodeling in McKinney, TX. Jamestudio Construction has done past work in McKinney and offers free consultations.",
    "h1": "Outdoor living and home remodeling in McKinney, TX",
    "paragraphs": [
      "Jamestudio Construction serves McKinney in Collin County and has done past work in the city. You can contact us about a McKinney backyard project, an interior remodel, or a combination of the two.",
      "For a McKinney backyard, the crew can build a deck, add a pergola or covered patio, or finish the area with stone cladding and planters. Inside, the same crew takes on kitchens, bathrooms, and other remodeling."
    ],
    "planningTitle": "Bringing a McKinney outdoor living space together",
    "planning": [
      "Sketch the parts of the backyard you want to use: a dining area, a lounge area, a place for cooking, or a path between them. Mark fixed features such as doors, trees, and existing concrete. Even a rough sketch helps turn an idea into a useful conversation.",
      "Consider whether the new space will attach to the house or stand on its own, and what it will sit on. A wood deck can be built for a hot tub or an outdoor kitchen, while a concrete slab can support a patio cover. If your neighborhood has an association, ask about its approval process before confirming the design."
    ],
    "servicesNote": "Outdoor living and remodeling services for McKinney.",
    "lead": [
      "wood-decks",
      "covered-patios",
      "hardscape-stone",
      "fencing-pergolas",
      "kitchen-remodeling",
      "bathroom-remodeling"
    ],
    "photos": [
      "486095857",
      "913214464",
      "480702614",
      "travertine-estate-stone-cladding-porch-corner"
    ],
    "card": "Decks, patio covers, stonework, and remodels. Past work in McKinney.",
    "faqs": [
      {
        "question": "Is McKinney within your service area?",
        "answer": "Yes. Jamestudio Construction serves McKinney and has completed past work there."
      },
      {
        "question": "Can you build a McKinney deck for a hot tub or outdoor kitchen?",
        "answer": "Yes. We build custom wood decks to fit the backyard, including decks for hot tubs, outdoor kitchens, and areas around existing trees."
      },
      {
        "question": "Can indoor and outdoor McKinney projects be requested at once?",
        "answer": "Yes. Describe both in your estimate request. James will go over the scope with you, and the written estimate will list the price, materials, and timeline."
      }
    ],
    "neighbors": [
      "garland",
      "dallas",
      "irving",
      "cedar-hill"
    ]
  },
  {
    "slug": "irving",
    "name": "Irving/Las Colinas",
    "title": "Interior Remodeling & Carpentry in Irving & Las Colinas, TX | Jamestudio Construction",
    "description": "Built-in shelving, interior remodeling, painting, and repairs in Irving, including Las Colinas, TX. Free consultations from Jamestudio Construction.",
    "h1": "Interior remodeling and carpentry in Irving and Las Colinas, TX",
    "paragraphs": [
      "Jamestudio Construction serves Irving, including the Las Colinas area. For Irving homeowners, we offer built-in shelving and finish carpentry, interior painting, house repairs, and larger remodeling projects.",
      "Irving has single-family homes as well as townhomes and condominiums. The amount of work can vary just as much, from adding storage to a wall to renovating several rooms, so each estimate starts with the specific space."
    ],
    "planningTitle": "Adding storage and updating Irving interiors",
    "planning": [
      "Built-in shelves can use the full height of a wall and give a room storage without adding freestanding furniture. Jamestudio Construction builds shelving from raw boxes through paint. One finished project in our gallery is a floor-to-ceiling shelving wall with doors on the lower cabinets.",
      "Measure the wall and think about what the shelves will hold, such as books, a television, or household items behind closed doors. If you live in a condominium or townhome community, check whether management needs advance notice before contractors arrive and include any access details in your request."
    ],
    "servicesNote": "Carpentry, repairs, and interior remodeling for Irving and Las Colinas.",
    "lead": [
      "built-in-shelving",
      "complete-house-remodels",
      "painting",
      "house-repairs",
      "drywall",
      "windows-and-doors"
    ],
    "photos": [
      "483493419",
      "483598728",
      "remodel-arched-doorways-drywall",
      "exterior-door-replacement-inside-after"
    ],
    "card": "Built-in shelving, carpentry, interior updates, and repairs.",
    "faqs": [
      {
        "question": "Do you serve Las Colinas as well as the rest of Irving?",
        "answer": "Yes. Las Colinas is part of Irving, and Jamestudio Construction serves both. You can enter Irving or Las Colinas on the estimate form."
      },
      {
        "question": "Do you paint the built-in shelves you make in Irving?",
        "answer": "Yes. We build shelving and other finish carpentry from raw boxes to paint. The photos here show shelving before and after painting."
      },
      {
        "question": "What if my Irving townhome or condo has rules for contractors?",
        "answer": "Check with your association or property manager about access and approval requirements, and share them with James during the free consultation so they can be considered when planning the work."
      }
    ],
    "neighbors": [
      "grand-prairie",
      "dallas",
      "arlington",
      "fort-worth"
    ]
  }
];

export function areaBySlug(slug: string) {
  return areas.find((area) => area.slug === slug);
}
