import { SampleHome } from "./types";

export const SAMPLE_HOMES: SampleHome[] = [
  {
    id: "h1",
    title: "The Oasis Villa",
    category: "Luxury Villas",
    description: "A breathtaking luxury villa featuring floor-to-ceiling glass paneling, a sweeping cantilevered roof structure, integrated smart pools, and organic wooden louvers for perfect passive cooling.",
    specs: { beds: 4, baths: 5, area: 4200, floors: 2, budget: "₹1.2 Crore+" },
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    features: ["Infinity Pool", "Vastu Compliant North Entry", "Home Theatre", "Double-height living lounge"]
  },
  {
    id: "h2",
    title: "Zen Minimalist Abode",
    category: "Minimalist Homes",
    description: "Embracing micro-luxe proportions with structural raw concrete cladding, natural basalt tiling, and custom hidden cabinets to maximize breathing space and clear sightlines.",
    specs: { beds: 2, baths: 2, area: 1500, floors: 1, budget: "₹35 Lakhs" },
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    features: ["Clutter-free flush doors", "Inner open courtyard", "Solar harvesting roof", "Rainwater filter"]
  },
  {
    id: "h3",
    title: "Contemporary Duplex Linear",
    category: "Duplex Houses",
    description: "Optimized for narrow urban plots, this duplex uses a magnificent open-web iron staircase layout to allow natural ambient light to trickle down from skylights through all levels.",
    specs: { beds: 3, baths: 3.5, area: 2400, floors: 2, budget: "₹48 Lakhs" },
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    features: ["Narrow plot optimization", "Attached car garage", "Dual terrace decks", "Energy-star glass"]
  },
  {
    id: "h4",
    title: "The Heritage Haveli",
    category: "Traditional Homes",
    description: "A stunning revival of classic Indian residential design, styled with ornamental stone archways, handcrafted terracotta ceiling tiles, and a central water feature stabilizing microclimates naturally.",
    specs: { beds: 4, baths: 3, area: 3100, floors: 2, budget: "₹65 Lakhs" },
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
    features: ["Courtyard layout", "Carved teakwood accents", "Passive wind catcher", "East-facing entrance"]
  },
  {
    id: "h5",
    title: "Metropolitan Angular",
    category: "Modern Homes",
    description: "An urban masterpiece using sharp steel angles, composite eco-wood boards, and extensive geometric windows for an ultra-high-end appeal fit for modern metropolitan suburbs.",
    specs: { beds: 3, baths: 3, area: 2100, floors: 2, budget: "₹55 Lakhs" },
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    features: ["Smart automation preset", "Rooftop solar arrays", "Open plan kitchen", "Linear garden deck"]
  },
  {
    id: "h6",
    title: "The Smart Starter",
    category: "Small Budget Homes",
    description: "Remarkable cost-efficiency built on standard slab sizes, featuring a versatile double-purpose study utility room and complete plaster finishes styled with warm perimeter lighting.",
    specs: { beds: 2, baths: 2, area: 1100, floors: 1, budget: "₹18 Lakhs" },
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    features: ["Affordable masonry template", "Highly modular bedrooms", "Zero dead space corridors", "Rain shielding eave"]
  }
];

export const FAQS = [
  {
    question: "How does the Apna Ghar AI generate house designs?",
    answer: "Our artificial intelligence platform analyzes your unique plot dimensions, selected floor level counts, and interior requirements. It correlates this information with Vastu compliance principles and Indian construction material databases to instantly draft customized interior arrangements, exterior styles, structural layouts, and material estimates completely on the fly."
  },
  {
    question: "Is the cost estimation accurate for local Indian rates?",
    answer: "Yes, Apna Ghar utilizes an adaptive cost database categorizing current labor, cement, reinforcement steel, modular plumbing systems, and premium electrical indices across multiple Indian metropolitan zones. Estimates are dynamically generated according to your budget range preference (such as LIG, MIG, and Luxury brackets)."
  },
  {
    question: "Can I use the designs to start construction directly?",
    answer: "While Apna Ghar provides complete high-fidelity mockups, relative floor space coordination, Vastu advice, and detailed cost models, we recommend getting the outputs finalized or stamped by a registered structural engineering contractor to verify localized load distributions before excavation."
  },
  {
    question: "Is the inspiration reference image analysis real?",
    answer: "Absolutely. When you drag-and-drop or select any architectural inspiration photo, the backend Gemini multimodal vision engine scans the dominant design traits—like roof shapes, cladding materials, glass-to-solid ratios, and landscaping—and uses those themes to customize your new blueprint."
  }
];

export const BENEFITS = [
  {
    title: "98% Faster Turnaround",
    description: "Skip multiple weeks of brainstorming and back-and-forth architectural alterations. Get complete modular layouts instantly."
  },
  {
    title: "Empowered Cost Budgeting",
    description: "Never start blind. Get direct breakdowns on materials, foundation slabs, electrical loops, and plumbing systems up front."
  },
  {
    title: "Vastu Harmony Integrated",
    description: "Intelligent cardinal orientation calculations guarantee bedrooms, staircases, and kitchen hearths sit in optimal coordinates."
  },
  {
    title: "Tailor-Made Multimodal Vision",
    description: "Upload any reference render off Pinterest or Instagram, and our AI instantly extracts the style language into your localized plot dimensions."
  }
];

export const SAMPLE_DESIGN_RESULT = {
  exteriorConcept: {
    title: "The Oasis Modern Facade",
    description: "A striking, low-slung modern architectural facade utilizing double-insulated modular glass facades alongside a balanced composite steel framework. Features a signature cantilevered entrance porch, thermal timber louvers, and structural limestone accents.",
    style: "Modern Luxury",
    materials: ["Corten Steel framing", "Modular Double-glazing units", "White Limestone panels", "Composite Eco-wood sliders"],
    facadeFeatures: ["Cantilevered portico", "Thermal timber vertical louvers", "Cascading planter terraces", "Under-soffit LED perimeter beams"]
  },
  interiorConcept: {
    title: "Eco-Luxe Seamless Spaces",
    description: "A continuous flow format eliminating non-structural walls between primary living and dining areas to maximize solar sightlines. Utilizes warm ash timber highlights, polished basalt slab flooring, and concealed ambient flush cabinets for a highly spacious, clutter-free look.",
    colorScheme: "Warm Earthy Minimalist (Cream, Basalt, Teakwood, Brushed Brass accents)",
    materials: ["Polished Basalt tiling", "Engineered White Ash woodwork", "Venetian Plaster walls", "Brushed Brass fittings"],
    features: ["Double-height main living hall", "Concealed floating shelving", "Hidden pocket kitchen slider", "Drop-ceiling warm linear LED cove lighting"]
  },
  floorPlan: {
    title: "The Apna Ghar Premium 30x40 Blueprint",
    totalAreaSqFt: 1200,
    widthFt: 30,
    lengthFt: 40,
    storyCount: 2,
    plotCoverageRatio: 0.75,
    rooms: [
      {
        name: "Main Living Lounge",
        dimensions: "16' x 14'",
        position: "Northeast Corner (Auspicious Portal)",
        description: "An airy double-height gathering lounge configured with expansive northeast glazing panels to receive premium morning solar rays directly. Perfectly positioned for wellness.",
        gridX: 8,
        gridY: 8,
        gridW: 38,
        gridH: 30
      },
      {
        name: "Eco Modular Kitchen",
        dimensions: "12' x 10'",
        position: "Southeast Corner (Agni Sector)",
        description: "Sleek L-shaped high-tech culinary space configured with energy-star hoods and induction surfaces. Corner windows ensure natural cross-ventilation of kitchen steam.",
        gridX: 52,
        gridY: 8,
        gridW: 38,
        gridH: 26
      },
      {
        name: "Master Suite Sanctuary",
        dimensions: "14' x 12'",
        position: "Southwest Corner (Nairutya Zone)",
        description: "A secluded bedroom retreat featuring solid engineered wood flooring and custom built-in closets. Placed in the stable southwest quadrant according to traditional wisdom.",
        gridX: 8,
        gridY: 44,
        gridW: 36,
        gridH: 42
      },
      {
        name: "Guest Suite / Study Space",
        dimensions: "12' x 11'",
        position: "Northwest Corner (Vayavya Quadrant)",
        description: "A highly versatile dual-purpose space configured with hideaway study surfaces and floating shelving units. Ideal for guests or a quiet home office setup.",
        gridX: 48,
        gridY: 44,
        gridW: 24,
        gridH: 42
      },
      {
        name: "Integrated Bath & Spa",
        dimensions: "8' x 6'",
        position: "West Center Alignment",
        description: "Equipped with low-flow high-end chrome faucets, floating grey slate vanities, and a rain-shower corner unit.",
        gridX: 74,
        gridY: 44,
        gridW: 16,
        gridH: 24
      }
    ]
  },
  roomArrangement: [
    {
      name: "Entrance-to-Living Flow",
      flow: "Seamless direct entry",
      orientation: "East Facing Portal",
      description: "Eliminates foyer clutter, immediately introducing visitors to the double-height scale of the central living hall and sweeping views through to the backyard lawn."
    },
    {
      name: "Kitchen-to-Dining Proximity",
      flow: "Adjoining serving island",
      orientation: "South-Southeast Orientation",
      description: "Features a modern retractable dual-track sliding wooden partition, allowing host chefs to seamlessly switch between private preparation and interactive social cooking."
    }
  ],
  vastuReport: {
    score: 94,
    isVastuCompliant: true,
    entrancePosition: "East-Northeast (E2/E3 Gates)",
    entranceVastuDesc: "Highly auspicious entrance placement. Invites massive positive pranic energy currents and abundance into the home naturally.",
    kitchenPlacement: "Southeast (Agneya Sector)",
    kitchenVastuDesc: "Properly aligned with the element of fire (Agni), promoting radiant physiological energy, digestion, and domestic harmony.",
    bedroomPlacement: "Southwest (Nairutya Corner)",
    bedroomVastuDesc: "Assures maximum stability, robust restorative sleep cycles, and deep psychological grounding for the master of the house.",
    suggestions: [
      "Ensure the central core (Brahmasthan) remains completely open, devoid of heavy structural brick pillars or concrete ducts.",
      "Keep clutter out of the Northeast living portals to preserve uninterrupted flow of magnetic fields from the Earth's poles."
    ]
  },
  costEstimation: {
    materialCost: 18.5,
    laborCost: 9.2,
    interiorCost: 6.8,
    electricalCost: 2.5,
    plumbingCost: 2.1,
    totalEstimatedCost: 39.1,
    currency: "₹",
    budgetSuggestions: [
      "Utilize AAC lightweight block masonry instead of red bricks to shave up to 12% off total cement mortar and labor costs.",
      "Install pre-cast RCC double-pane window lintels to accelerate floor framework schedules by 5 working days."
    ]
  },
  layoutSuggestions: [
    {
      title: "Vertical Floor expansion advice",
      description: "Foundation slabs and support columns are heavy-engineered to easily carry a second duplex floor expansion in the future without modifications."
    },
    {
      title: "Passive Solar awning extension",
      description: "Extend concrete sun-shades (chajjas) by an extra 6 inches on the western facade to completely deflect grilling afternoon heat indices."
    }
  ]
};

export const VISUAL_RENDERS: Record<string, {
  exterior: { facade: string; evening: string; garden: string; };
  interior: { living: string; kitchen: string; bedroom: string; };
}> = {
  "modern": {
    exterior: {
      facade: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      evening: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      garden: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
    },
    interior: {
      living: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      kitchen: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
      bedroom: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80"
    }
  },
  "luxury": {
    exterior: {
      facade: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      evening: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      garden: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
    },
    interior: {
      living: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      kitchen: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      bedroom: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
    }
  },
  "traditional": {
    exterior: {
      facade: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      evening: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      garden: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80"
    },
    interior: {
      living: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80",
      kitchen: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80",
      bedroom: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80"
    }
  },
  "minimalist": {
    exterior: {
      facade: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      evening: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      garden: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
    },
    interior: {
      living: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      kitchen: "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1200&q=80",
      bedroom: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    }
  }
};

