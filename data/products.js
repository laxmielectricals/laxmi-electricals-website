/**
 * LAXMI ELECTRICALS — PRODUCT CATALOG DATA
 * ----------------------------------------
 * Add, edit, or update product prices, variants, and image paths here.
 */
window.PRODUCTS = [
  {
    id: "bldc-aeropro",
    name: "AeroPro BLDC Smart Fan",
    brand: "Atomberg / Crompton Series",
    category: "Fans",
    badge: "Bestseller",
    tagline: "Whisper-quiet 28W BLDC motor. Up to 65% energy savings.",
    description:
      "Engineered with an aerodynamic matte-finish blade profile and high-torque brushless DC motor. Runs 3x longer on inverter power with zero humming.",
    image: "images/hero-fan.jpg",
    cardTheme: "light",
    variants: [
      { label: "1200mm • Pearl White", price: 3499, mrp: 4590 },
      { label: "1200mm • Matte Titanium", price: 3799, mrp: 4890 },
      { label: "1400mm • Pearl White", price: 4199, mrp: 5290 }
    ],
    specs: [
      "Power Consumption: 28W (5-Star BEE)",
      "Air Delivery: 235 CMM @ 350 RPM",
      "RF Point-Anywhere Remote + Boost Mode",
      "Warranty: 3 + 2 Years On-Site"
    ]
  },
  {
    id: "smart-touch-switch",
    name: "Aura Glass Touch Panel",
    brand: "Legrand / Schneider Series",
    category: "Switches",
    badge: "New",
    tagline: "Tempered crystal glass with capacitive touch & subtle LED halo.",
    description:
      "Flush-mounted modular smart switch plate crafted from scratch-proof toughened glass and anodized metallic trim. Compatible with standard concealed boxes.",
    image: "images/hero-switches.jpg",
    cardTheme: "dark",
    variants: [
      { label: "4-Module • Obsidian Black", price: 2499, mrp: 3200 },
      { label: "6-Module • Obsidian Black", price: 3299, mrp: 4150 },
      { label: "8-Module • Space Titanium", price: 4199, mrp: 5200 }
    ],
    specs: [
      "Rating: 10AX / 16A Heavy Load Ready",
      "Toughened 4mm Crystal Glass Fascia",
      "Fire-Retardant Polycarbonate Chassis",
      "Warranty: 10 Years Replacement"
    ]
  },
  {
    id: "lumina-arch-spotlight",
    name: "Lumina Architectural COB",
    brand: "Philips / Havells Pro",
    category: "Lighting",
    badge: "New",
    tagline: "Glare-free CRI 90+ precision illumination for modern ceilings.",
    description:
      "Die-cast aluminum thermal housing with deep anti-glare reflector optics. Delivers natural true-color light with built-in 4kV surge protection.",
    image: "images/hero-lighting.jpg",
    cardTheme: "dark",
    variants: [
      { label: "12W • 3000K Warm White", price: 649, mrp: 890 },
      { label: "18W • 4000K Neutral White", price: 899, mrp: 1190 },
      { label: "24W • 3-in-1 Tunable", price: 1199, mrp: 1550 }
    ],
    specs: [
      "Luminous Efficacy: 110 lm/W",
      "Color Rendering: CRI > 90",
      "Surge Protection: Built-in 4kV Driver",
      "Warranty: 2 Years"
    ]
  },
  {
    id: "polycab-primma-075",
    name: "POLYCABPRIMMA LF-FR 0.75 Sq. MM",
    brand: "Polycab",
    series: "Polycab Primma",
    category: "Wires & MCB",
    badge: "LF-FR • 90m",
    tagline: "90 Meters • Lead-Free Flame Retardant electrolytic copper house wire.",
    description:
      "Polycab Primma LF-FR 0.75 Sq. MM single-core flexible house wire (90 Meters coil) with 99.97% pure electrolytic copper and lead-free flame-retardant PVC insulation.",
    image: "images/polycab/075-red.webp",
    stageContain: true,
    cardTheme: "light",
    variants: [
      { label: "Copper Yellow", skuName: "POLYCABPRIMMA LF-FR 0.75 Sq. MM 90 Meters, Copper Yellow", price: 3550, image: "images/polycab/075-yellow.webp", colorHex: "#eab308" },
      { label: "Copper Red", skuName: "POLYCABPRIMMA LF-FR 0.75 Sq. MM 90 Meters, Copper Red", price: 3550, image: "images/polycab/075-red.webp", colorHex: "#dc2626" },
      { label: "Copper Blue", skuName: "POLYCABPRIMMA LF-FR 0.75 Sq. MM 90 Meters, Copper Blue", price: 3550, image: "images/polycab/075-blue.webp", colorHex: "#2563eb" },
      { label: "Copper Green", skuName: "POLYCABPRIMMA LF-FR 0.75 Sq. MM 90 Meters, Copper Green", price: 3550, image: "images/polycab/075-green.webp", colorHex: "#16a34a" },
      { label: "Copper Black", skuName: "POLYCABPRIMMA LF-FR 0.75 Sq. MM 90 Meters, Copper Black", price: 3550, image: "images/polycab/075-black.webp", colorHex: "#1d1d1f" }
    ],
    specs: [
      "Conductor Size: 0.75 Sq. MM (99.97% Pure Copper)",
      "Coil Length: 90 Meters",
      "Insulation: Lead-Free Flame Retardant (LF-FR)",
      "Available Colors: Yellow, Red, Blue, Green, Black"
    ]
  },
  {
    id: "polycab-primma-1",
    name: "POLYCABPRIMMA LF-FR 1 Sq. MM",
    brand: "Polycab",
    series: "Polycab Primma",
    category: "Wires & MCB",
    badge: "LF-FR • 90m",
    tagline: "90 Meters • Ideal for lighting & fan circuits with pure copper.",
    description:
      "Polycab Primma LF-FR 1 Sq. MM single-core house wire (90 Meters coil) engineered for residential lighting points, fan circuits, and low-smoke flame retardancy.",
    image: "images/polycab/1-red.webp",
    stageContain: true,
    cardTheme: "light",
    variants: [
      { label: "Copper Yellow", skuName: "POLYCABPRIMMA LF-FR 1 Sq. MM 90 Meters, Copper Yellow", price: 4500, image: "images/polycab/1-yellow.webp", colorHex: "#eab308" },
      { label: "Copper Red", skuName: "POLYCABPRIMMA LF-FR 1 Sq. MM 90 Meters, Copper Red", price: 4500, image: "images/polycab/1-red.webp", colorHex: "#dc2626" },
      { label: "Copper Blue", skuName: "POLYCABPRIMMA LF-FR 1 Sq. MM 90 Meters, Copper Blue", price: 4500, image: "images/polycab/1-blue.webp", colorHex: "#2563eb" },
      { label: "Copper Green", skuName: "POLYCABPRIMMA LF-FR 1 Sq. MM 90 Meters, Copper Green", price: 4500, image: "images/polycab/1-green.webp", colorHex: "#16a34a" },
      { label: "Copper Black", skuName: "POLYCABPRIMMA LF-FR 1 Sq. MM 90 Meters, Copper Black", price: 4500, image: "images/polycab/1-black.webp", colorHex: "#1d1d1f" },
      { label: "Copper White", skuName: "POLYCABPRIMMA LF-FR 1 Sq. MM 90 Meters, Copper White", price: 4500, image: "images/polycab/1-white.webp", colorHex: "#f5f5f7" }
    ],
    specs: [
      "Conductor Size: 1.0 Sq. MM (99.97% Pure Copper)",
      "Coil Length: 90 Meters",
      "Insulation: Lead-Free Flame Retardant (LF-FR)",
      "Available Colors: Yellow, Red, Blue, Green, Black, White"
    ]
  },
  {
    id: "polycab-primma-15",
    name: "POLYCABPRIMMA LF-FR 1.5 Sq. MM",
    brand: "Polycab",
    series: "Polycab Primma",
    category: "Wires & MCB",
    badge: "Bestseller • 90m",
    tagline: "90 Meters • Most popular gauge for 6A sockets & room circuits.",
    description:
      "Polycab Primma LF-FR 1.5 Sq. MM house wire (90 Meters coil) designed for modular socket points, TV/refrigerator lines, and continuous thermal stability.",
    image: "images/polycab/15-red.webp",
    stageContain: true,
    cardTheme: "light",
    variants: [
      { label: "Copper Yellow", skuName: "POLYCABPRIMMA LF-FR 1.5 Sq. MM 90 Meters, Copper Yellow", price: 6600, image: "images/polycab/15-yellow.webp", colorHex: "#eab308" },
      { label: "Copper Red", skuName: "POLYCABPRIMMA LF-FR 1.5 Sq. MM 90 Meters, Copper Red", price: 6600, image: "images/polycab/15-red.webp", colorHex: "#dc2626" },
      { label: "Copper Blue", skuName: "POLYCABPRIMMA LF-FR 1.5 Sq. MM 90 Meters, Copper Blue", price: 6600, image: "images/polycab/15-blue.webp", colorHex: "#2563eb" },
      { label: "Copper Green", skuName: "POLYCABPRIMMA LF-FR 1.5 Sq. MM 90 Meters, Copper Green", price: 6600, image: "images/polycab/15-green.webp", colorHex: "#16a34a" },
      { label: "Copper Black", skuName: "POLYCABPRIMMA LF-FR 1.5 Sq. MM 90 Meters, Copper Black", price: 6600, image: "images/polycab/15-black.webp", colorHex: "#1d1d1f" },
      { label: "Copper White", skuName: "POLYCABPRIMMA LF-FR 1.5 Sq. MM 90 Meters, Copper White", price: 6600, image: "images/polycab/15-white.webp", colorHex: "#f5f5f7" }
    ],
    specs: [
      "Conductor Size: 1.5 Sq. MM (99.97% Pure Copper)",
      "Coil Length: 90 Meters",
      "Insulation: Lead-Free Flame Retardant (LF-FR)",
      "Available Colors: Yellow, Red, Blue, Green, Black, White"
    ]
  },
  {
    id: "polycab-primma-25",
    name: "POLYCABPRIMMA LF-FR 2.5 Sq. MM",
    brand: "Polycab",
    series: "Polycab Primma",
    category: "Wires & MCB",
    badge: "LF-FR • 90m",
    tagline: "90 Meters • Heavy-duty wiring for 16A power points & appliances.",
    description:
      "Polycab Primma LF-FR 2.5 Sq. MM house wire (90 Meters coil) built for 16A power sockets, geysers, microwave ovens, and kitchen power circuits.",
    image: "images/polycab/25-red.webp",
    stageContain: true,
    cardTheme: "light",
    variants: [
      { label: "Copper Yellow", skuName: "POLYCABPRIMMA LF-FR 2.5 Sq. MM 90 Meters, Copper Yellow", price: 10500, image: "images/polycab/25-yellow.webp", colorHex: "#eab308" },
      { label: "Copper Red", skuName: "POLYCABPRIMMA LF-FR 2.5 Sq. MM 90 Meters, Copper Red", price: 10500, image: "images/polycab/25-red.webp", colorHex: "#dc2626" },
      { label: "Copper Blue", skuName: "POLYCABPRIMMA LF-FR 2.5 Sq. MM 90 Meters, Copper Blue", price: 10500, image: "images/polycab/25-blue.webp", colorHex: "#2563eb" },
      { label: "Copper Green", skuName: "POLYCABPRIMMA LF-FR 2.5 Sq. MM 90 Meters, Copper Green", price: 10500, image: "images/polycab/25-green.webp", colorHex: "#16a34a" },
      { label: "Copper Black", skuName: "POLYCABPRIMMA LF-FR 2.5 Sq. MM 90 Meters, Copper Black", price: 10500, image: "images/polycab/25-black.webp", colorHex: "#1d1d1f" }
    ],
    specs: [
      "Conductor Size: 2.5 Sq. MM (99.97% Pure Copper)",
      "Coil Length: 90 Meters",
      "Insulation: Lead-Free Flame Retardant (LF-FR)",
      "Available Colors: Yellow, Red, Blue, Green, Black"
    ]
  },
  {
    id: "polycab-primma-4",
    name: "POLYCABPRIMMA LF-FR 4 Sq. MM",
    brand: "Polycab",
    series: "Polycab Primma",
    category: "Wires & MCB",
    badge: "LF-FR • 90m",
    tagline: "90 Meters • High-load mains, AC lines & inverter sub-mains.",
    description:
      "Polycab Primma LF-FR 4 Sq. MM house wire (90 Meters coil) engineered for air conditioners, sub-main distribution feeds, and high-current residential loads.",
    image: "images/polycab/4-red.webp",
    stageContain: true,
    cardTheme: "light",
    variants: [
      { label: "Copper Yellow", skuName: "POLYCABPRIMMA LF-FR 4 Sq. MM 90 Meters, Copper Yellow", price: 16000, image: "images/polycab/4-yellow.webp", colorHex: "#eab308" },
      { label: "Copper Red", skuName: "POLYCABPRIMMA LF-FR 4 Sq. MM 90 Meters, Copper Red", price: 16000, image: "images/polycab/4-red.webp", colorHex: "#dc2626" },
      { label: "Copper Blue", skuName: "POLYCABPRIMMA LF-FR 4 Sq. MM 90 Meters, Copper Blue", price: 16000, image: "images/polycab/4-blue.webp", colorHex: "#2563eb" },
      { label: "Copper Green", skuName: "POLYCABPRIMMA LF-FR 4 Sq. MM 90 Meters, Copper Green", price: 16000, image: "images/polycab/4-green.webp", colorHex: "#16a34a" },
      { label: "Copper Black", skuName: "POLYCABPRIMMA LF-FR 4 Sq. MM 90 Meters, Copper Black", price: 16000, image: "images/polycab/4-black.webp", colorHex: "#1d1d1f" }
    ],
    specs: [
      "Conductor Size: 4.0 Sq. MM (99.97% Pure Copper)",
      "Coil Length: 90 Meters",
      "Insulation: Lead-Free Flame Retardant (LF-FR)",
      "Available Colors: Yellow, Red, Blue, Green, Black"
    ]
  },
  {
    id: "polycab-primma-6",
    name: "POLYCABPRIMMA LF-FR 6 Sq. MM",
    brand: "Polycab",
    series: "Polycab Primma",
    category: "Wires & MCB",
    badge: "LF-FR • 90m",
    tagline: "90 Meters • Heavy main supply & commercial DB feeder wire.",
    description:
      "Polycab Primma LF-FR 6 Sq. MM house wire (90 Meters coil) built for main meter-to-DB feeders, heavy AC units, and commercial electrical installations.",
    image: "images/polycab/6-red.webp",
    stageContain: true,
    cardTheme: "light",
    variants: [
      { label: "Copper Yellow", skuName: "POLYCABPRIMMA LF-FR 6 Sq. MM 90 Meters, Copper Yellow", price: 24100, image: "images/polycab/6-yellow.webp", colorHex: "#eab308" },
      { label: "Copper Red", skuName: "POLYCABPRIMMA LF-FR 6 Sq. MM 90 Meters, Copper Red", price: 24100, image: "images/polycab/6-red.webp", colorHex: "#dc2626" },
      { label: "Copper Blue", skuName: "POLYCABPRIMMA LF-FR 6 Sq. MM 90 Meters, Copper Blue", price: 24100, image: "images/polycab/6-blue.webp", colorHex: "#2563eb" },
      { label: "Copper Green", skuName: "POLYCABPRIMMA LF-FR 6 Sq. MM 90 Meters, Copper Green", price: 24100, image: "images/polycab/6-green.webp", colorHex: "#16a34a" },
      { label: "Copper Black", skuName: "POLYCABPRIMMA LF-FR 6 Sq. MM 90 Meters, Copper Black", price: 24100, image: "images/polycab/6-black.webp", colorHex: "#1d1d1f" }
    ],
    specs: [
      "Conductor Size: 6.0 Sq. MM (99.97% Pure Copper)",
      "Coil Length: 90 Meters",
      "Insulation: Lead-Free Flame Retardant (LF-FR)",
      "Available Colors: Yellow, Red, Blue, Green, Black"
    ]
  },
  {
    id: "proguard-mcb-rccb",
    name: "ProGuard MCB & RCCB Unit",
    brand: "Schneider / L&T / Havells",
    category: "Wires & MCB",
    badge: "ISI Certified",
    tagline: "Instant trip response against overload, short-circuit & leakage.",
    description:
      "DIN-rail modular circuit protection engineered with arc-chute chambers and dual-terminal clamp jaws for cool, reliable electrical distribution.",
    image: "images/product-mcb.jpg",
    cardTheme: "dark",
    variants: [
      { label: "16A / 20A Single Pole MCB", price: 245, mrp: 320 },
      { label: "32A Double Pole Isolator", price: 540, mrp: 690 },
      { label: "40A 30mA RCCB Safety", price: 2390, mrp: 2950 }
    ],
    specs: [
      "Breaking Capacity: 10kA IEC 60898-1",
      "Trip Curve: C-Curve Residential & Motor",
      "Contact Position: True Red/Green Flag",
      "Warranty: 5 Years"
    ]
  },
  {
    id: "voltcore-pure-inverter",
    name: "VoltCore Pure Sine Inverter",
    brand: "Luminous / Microtek",
    category: "Power Backup",
    badge: "Bestseller",
    tagline: "Silent pure sine-wave backup safe for TVs, Wi-Fi & laptops.",
    description:
      "Microprocessor-controlled DSP pure sine-wave UPS with rapid 12ms switchover, intelligent multi-stage battery charging, and clear digital load readout.",
    image: "images/product-inverter.jpg",
    cardTheme: "light",
    variants: [
      { label: "900VA / 12V Home", price: 5490, mrp: 6990 },
      { label: "1100VA / 12V Smart Pro", price: 6290, mrp: 7890 },
      { label: "1650VA / 24V Heavy Load", price: 8990, mrp: 11200 }
    ],
    specs: [
      "Waveform: 100% Pure Sine Wave",
      "Switchover Time: < 12ms UPS Mode",
      "Battery Support: Tubular / Flat / SMF",
      "Warranty: 24 Months On-Site"
    ]
  },
  {
    id: "powerdock-usbc-strip",
    name: "PowerDock Surge Strip + USB-C",
    brand: "Anchor / Belkin / GM",
    category: "Switches",
    badge: "New",
    tagline: "1500J surge protection with 30W USB-C PD fast charging.",
    description:
      "Clean anodized desk and workstation power hub featuring child-safe shuttered universal sockets, overload reset breaker, and heavy-duty braided cord.",
    image: "images/product-surge.jpg",
    cardTheme: "light",
    variants: [
      { label: "4 Socket + 2 USB-C (2m)", price: 1299, mrp: 1699 },
      { label: "6 Socket + 3 USB-C (3m)", price: 1799, mrp: 2299 }
    ],
    specs: [
      "Max Load: 2500W / 10A Overload Guard",
      "USB Output: 30W PD Fast Charge",
      "Surge Rating: 1500 Joules MOV Guard",
      "Warranty: 2 Years Replacement"
    ]
  },
  {
    id: "halo-slim-led-panel",
    name: "Halo Ultra-Slim LED Panel & Bulb",
    brand: "Philips / Syska / Wipro",
    category: "Lighting",
    badge: "Value Pack",
    tagline: "Edge-lit uniform diffuser with zero flicker & instant start.",
    description:
      "Ultra-thin 12mm ceiling panel and smart tunable LED lamp combo designed for bright, comfortable everyday living rooms, kitchens, and offices.",
    image: "images/product-bulb.jpg",
    cardTheme: "light",
    variants: [
      { label: "15W Slim Panel (Round/Square)", price: 449, mrp: 620 },
      { label: "22W Slim Panel (Cool Day)", price: 649, mrp: 850 },
      { label: "9W Smart Wi-Fi RGB+W Bulb", price: 599, mrp: 899 }
    ],
    specs: [
      "Flicker-Free Constant Current Driver",
      "Surge Protection: Up to 2.5kV",
      "Rated Lifespan: 25,000+ Hours",
      "Warranty: 2 Years"
    ]
  }
];
