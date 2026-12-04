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
    id: "frlsh-copper-wire",
    name: "PureCopper FR-LSH House Wire",
    brand: "Polycab / Finolex",
    category: "Wires & MCB",
    badge: "ISI Certified",
    tagline: "99.97% pure electrolytic copper. Flame retardant, low smoke.",
    description:
      "Precision-drawn multi-strand annealed copper conductor insulated with triple-layer FR-LSH PVC for maximum thermal endurance and residential safety.",
    image: "images/product-wires.jpg",
    cardTheme: "light",
    variants: [
      { label: "1.0 sq.mm • 90m Coil", price: 1180, mrp: 1490 },
      { label: "1.5 sq.mm • 90m Coil", price: 1720, mrp: 2150 },
      { label: "2.5 sq.mm • 90m Coil", price: 2790, mrp: 3450 },
      { label: "4.0 sq.mm • 90m Coil", price: 4290, mrp: 5250 }
    ],
    specs: [
      "Conductor: 99.97% Pure Electrolytic Copper",
      "Standard: IS 694:2010 Certified",
      "Insulation: High Oxygen Index FR-LSH",
      "Coil Length: 90 Meters Sealed Pack"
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
