/* AeroForge - Application Logic */

// --- Component Database ---
const COMPONENTS = {
  case: [
    {
      id: "case-nzxt-h9",
      name: "NZXT H9 Flow Dual-Chamber Mid-Tower",
      price: 159.99,
      rating: 4.8,
      specs: {
        color: "Stealth Black",
        formFactor: "ATX, Micro-ATX, Mini-ITX",
        maxGpuLength: 435, // mm
        fansIncluded: "4x 120mm"
      },
      perfGaming: 0, perfEditing: 0, perfOffice: 0
    },
    {
      id: "case-lianli-o11",
      name: "Lian Li O11 Dynamic EVO XL",
      price: 234.99,
      rating: 4.9,
      specs: {
        color: "RGB Tempered Glass",
        formFactor: "E-ATX, ATX, Micro-ATX, ITX",
        maxGpuLength: 460, // mm
        fansIncluded: "None (Showcase)"
      },
      perfGaming: 0, perfEditing: 0, perfOffice: 0
    },
    {
      id: "case-fractal-terra",
      name: "Fractal Design Terra ITX",
      price: 179.99,
      rating: 4.7,
      specs: {
        color: "Jade Green & Walnut Wood",
        formFactor: "Mini-ITX only",
        maxGpuLength: 322, // mm
        fansIncluded: "None (Compact SFF)"
      },
      perfGaming: 0, perfEditing: 0, perfOffice: 0
    }
  ],
  motherboard: [
    {
      id: "mobo-asus-z790",
      name: "ASUS ROG Maximus Z790 Hero (Intel)",
      price: 499.99,
      rating: 4.8,
      specs: {
        socket: "LGA1700",
        formFactor: "ATX",
        memorySupport: "DDR5 (Up to 7800MHz)",
        pcieVersion: "PCIe 5.0"
      },
      perfGaming: 3, perfEditing: 5, perfOffice: 2
    },
    {
      id: "mobo-msi-b760",
      name: "MSI MAG B760 Tomahawk WiFi (Intel)",
      price: 189.99,
      rating: 4.6,
      specs: {
        socket: "LGA1700",
        formFactor: "ATX",
        memorySupport: "DDR5 (Up to 7000MHz)",
        pcieVersion: "PCIe 4.0"
      },
      perfGaming: 2, perfEditing: 2, perfOffice: 2
    },
    {
      id: "mobo-asus-x670e",
      name: "ASUS ROG Strix X670E-E Gaming WiFi (AMD)",
      price: 439.99,
      rating: 4.7,
      specs: {
        socket: "AM5",
        formFactor: "ATX",
        memorySupport: "DDR5 (Up to 6400MHz)",
        pcieVersion: "PCIe 5.0"
      },
      perfGaming: 3, perfEditing: 5, perfOffice: 2
    },
    {
      id: "mobo-gigabyte-b650i",
      name: "Gigabyte B650I AORUS Ultra (AMD ITX)",
      price: 259.99,
      rating: 4.5,
      specs: {
        socket: "AM5",
        formFactor: "Mini-ITX",
        memorySupport: "DDR5 (Up to 6400MHz)",
        pcieVersion: "PCIe 4.0"
      },
      perfGaming: 2, perfEditing: 2, perfOffice: 1
    }
  ],
  cpu: [
    {
      id: "cpu-intel-i9",
      name: "Intel Core i9-14900K (24-Core / 32-Thread)",
      price: 529.99,
      rating: 4.8,
      specs: {
        socket: "LGA1700",
        baseClock: "3.2 GHz",
        boostClock: "6.0 GHz",
        powerDraw: 125 // W TDP
      },
      perfGaming: 28, perfEditing: 35, perfOffice: 30
    },
    {
      id: "cpu-intel-i7",
      name: "Intel Core i7-14700K (20-Core / 28-Thread)",
      price: 389.99,
      rating: 4.7,
      specs: {
        socket: "LGA1700",
        baseClock: "3.4 GHz",
        boostClock: "5.6 GHz",
        powerDraw: 125 // W TDP
      },
      perfGaming: 25, perfEditing: 28, perfOffice: 28
    },
    {
      id: "cpu-amd-7800x3d",
      name: "AMD Ryzen 7 7800X3D (8-Core 3D V-Cache)",
      price: 394.99,
      rating: 4.9,
      specs: {
        socket: "AM5",
        baseClock: "4.2 GHz",
        boostClock: "5.0 GHz",
        powerDraw: 120 // W TDP
      },
      perfGaming: 30, perfEditing: 20, perfOffice: 25
    },
    {
      id: "cpu-amd-9950x",
      name: "AMD Ryzen 9 9950X (16-Core Zen 5)",
      price: 649.99,
      rating: 4.8,
      specs: {
        socket: "AM5",
        baseClock: "4.3 GHz",
        boostClock: "5.7 GHz",
        powerDraw: 170 // W TDP
      },
      perfGaming: 27, perfEditing: 40, perfOffice: 30
    }
  ],
  gpu: [
    {
      id: "gpu-rtx4090",
      name: "NVIDIA GeForce RTX 4090 24GB GDDR6X",
      price: 1599.99,
      rating: 4.9,
      specs: {
        vram: "24GB",
        length: 336, // mm
        powerDraw: 450, // W TDP
        interface: "PCIe 4.0 x16"
      },
      perfGaming: 65, perfEditing: 45, perfOffice: 30
    },
    {
      id: "gpu-rtx4080s",
      name: "NVIDIA GeForce RTX 4080 Super 16GB GDDR6X",
      price: 999.99,
      rating: 4.8,
      specs: {
        vram: "16GB",
        length: 310, // mm
        powerDraw: 320, // W TDP
        interface: "PCIe 4.0 x16"
      },
      perfGaming: 55, perfEditing: 35, perfOffice: 28
    },
    {
      id: "gpu-rtx4070ts",
      name: "NVIDIA GeForce RTX 4070 Ti Super 16GB",
      price: 799.99,
      rating: 4.7,
      specs: {
        vram: "16GB",
        length: 295, // mm
        powerDraw: 285, // W TDP
        interface: "PCIe 4.0 x16"
      },
      perfGaming: 46, perfEditing: 30, perfOffice: 25
    },
    {
      id: "gpu-rx7800xt",
      name: "AMD Radeon RX 7800 XT 16GB GDDR6",
      price: 499.99,
      rating: 4.6,
      specs: {
        vram: "16GB",
        length: 267, // mm
        powerDraw: 263, // W TDP
        interface: "PCIe 4.0 x16"
      },
      perfGaming: 38, perfEditing: 22, perfOffice: 22
    }
  ],
  cooling: [
    {
      id: "cooler-kraken-elite",
      name: "NZXT Kraken Elite 360 RGB LCD AIO",
      price: 279.99,
      rating: 4.9,
      specs: {
        type: "Liquid AIO Cooler",
        radiatorSize: "360mm",
        fanCount: "3x 120mm RGB",
        socketSupport: "LGA1700, AM5"
      },
      perfGaming: 2, perfEditing: 3, perfOffice: 1
    },
    {
      id: "cooler-peerless-assassin",
      name: "Thermalright Peerless Assassin 120 SE",
      price: 34.99,
      rating: 4.8,
      specs: {
        type: "Dual Tower Air Cooler",
        radiatorSize: "120mm Fan Tower",
        fanCount: "2x 120mm PWM",
        socketSupport: "LGA1700, AM5"
      },
      perfGaming: 1, perfEditing: 2, perfOffice: 1
    }
  ],
  ram: [
    {
      id: "ram-gskill-64",
      name: "G.Skill Trident Z5 RGB 64GB (2x32GB) DDR5-6000",
      price: 219.99,
      rating: 4.8,
      specs: {
        capacity: "64GB",
        speed: "6000 MHz",
        latency: "CL30-40-40-96",
        channels: "Dual Channel"
      },
      perfGaming: 3, perfEditing: 12, perfOffice: 8
    },
    {
      id: "ram-corsair-32",
      name: "Corsair Vengeance RGB 32GB (2x16GB) DDR5-6000",
      price: 114.99,
      rating: 4.7,
      specs: {
        capacity: "32GB",
        speed: "6000 MHz",
        latency: "CL36-44-44-96",
        channels: "Dual Channel"
      },
      perfGaming: 2, perfEditing: 8, perfOffice: 6
    }
  ],
  storage: [
    {
      id: "ssd-samsung-990-2tb",
      name: "Samsung 990 Pro 2TB NVMe M.2 SSD",
      price: 169.99,
      rating: 4.9,
      specs: {
        capacity: "2 TB",
        readSpeed: "7450 MB/s",
        writeSpeed: "6900 MB/s",
        interface: "PCIe 4.0 x4"
      },
      perfGaming: 2, perfEditing: 5, perfOffice: 5
    },
    {
      id: "ssd-crucial-p3-1tb",
      name: "Crucial P3 Plus 1TB NVMe M.2 SSD",
      price: 69.99,
      rating: 4.6,
      specs: {
        capacity: "1 TB",
        readSpeed: "5000 MB/s",
        writeSpeed: "3600 MB/s",
        interface: "PCIe 4.0 x4"
      },
      perfGaming: 1, perfEditing: 3, perfOffice: 4
    }
  ],
  psu: [
    {
      id: "psu-corsair-1000",
      name: "Corsair RM1000x Shift 1000W 80+ Gold Fully Mod",
      price: 189.99,
      rating: 4.8,
      specs: {
        wattage: 1000, // W
        efficiency: "80 Plus Gold",
        cabling: "Fully Modular",
        atx3: "Yes (PCIe 5.0 Ready)"
      },
      perfGaming: 0, perfEditing: 0, perfOffice: 0
    },
    {
      id: "psu-seasonic-850",
      name: "Seasonic Focus GX-850 850W 80+ Gold Fully Mod",
      price: 129.99,
      rating: 4.7,
      specs: {
        wattage: 850, // W
        efficiency: "80 Plus Gold",
        cabling: "Fully Modular",
        atx3: "Yes (PCIe 5.0 Ready)"
      },
      perfGaming: 0, perfEditing: 0, perfOffice: 0
    },
    {
      id: "psu-evga-650",
      name: "EVGA SuperNOVA 650 GT 650W 80+ Gold Fully Mod",
      price: 89.99,
      rating: 4.5,
      specs: {
        wattage: 650, // W
        efficiency: "80 Plus Gold",
        cabling: "Fully Modular",
        atx3: "No"
      },
      perfGaming: 0, perfEditing: 0, perfOffice: 0
    }
  ]
};

// --- Application State ---
let selectedParts = {
  case: null,
  motherboard: null,
  cpu: null,
  gpu: null,
  cooling: null,
  ram: null,
  storage: null,
  psu: null
};

// Current active color theme for LED fans
let activeLedTheme = "rgb";

// --- DOM References ---
const docBody = document.body;
const builderLink = document.querySelector('a[href="#builder"]');
const openHostingBtns = [document.getElementById('open-hosting-btn'), document.getElementById('learn-hosting-btn')];
const closeHostingBtn = document.getElementById('close-hosting-btn');
const hostingOkBtn = document.getElementById('hosting-ok-btn');
const hostingModal = document.getElementById('hosting-modal');
const hostingTabBtns = document.querySelectorAll('.host-tab-btn');
const hostingTabContents = document.querySelectorAll('.host-tab-content');

// Builder Elements
const categoryCards = document.querySelectorAll('.category-card');
const clearBuildBtn = document.getElementById('clear-build-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const exportBtn = document.getElementById('export-btn');
const summaryItemsList = document.getElementById('summary-items-list');
const invoiceSubtotal = document.getElementById('invoice-subtotal');
const invoiceTotal = document.getElementById('invoice-total');

// Checkout Modal Elements
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout-btn');
const checkoutForm = document.getElementById('checkout-form');
const submitPurchaseBtn = document.getElementById('submit-purchase-btn');
const checkoutSummaryList = document.getElementById('checkout-summary-list');
const checkoutTotalPrice = document.getElementById('checkout-total-price');

// Success Modal Elements
const successModal = document.getElementById('success-modal');
const successCloseBtn = document.getElementById('success-close-btn');
const successRef = document.getElementById('success-ref');

// Metrics / Benchmarks Elements
const powerWattage = document.getElementById('power-wattage');
const powerProgress = document.getElementById('power-progress');
const powerWarningMsg = document.getElementById('power-warning-msg');
const ruleCaseGpu = document.getElementById('rule-case-gpu');
const ruleSocket = document.getElementById('rule-socket');
const rulePower = document.getElementById('rule-power');
const perfGamingBar = document.getElementById('perf-gaming');
const perfEditingBar = document.getElementById('perf-editing');
const perfOfficeBar = document.getElementById('perf-office');
const valGaming = document.getElementById('val-gaming');
const valEditing = document.getElementById('val-editing');
const valOffice = document.getElementById('val-office');

// SVG LED elements
const caseGlowLayer = document.getElementById('chassis-glow-layer');
const internalGlowLayer = document.getElementById('internal-glow-layer');
const caseLightStatus = document.getElementById('case-light-status');
const themeDots = document.querySelectorAll('.theme-dot');

// Admin Panel Elements
let adminLink = null; // Dynamically added

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  // Add Admin Dashboard button to Header Navigation
  injectAdminNavigation();
  
  // Render PC Component lists
  renderAllCategories();
  
  // Initialize Accordion
  initAccordion();
  
  // Setup Event Listeners
  setupEventListeners();
  
  // Render initial SVG Rig Chassis inside the rig-display
  renderSvgRigChassis();
  
  // Initial metrics update
  updateMetricsAndUI();

  // Load active theme
  setLedTheme(activeLedTheme);
});

// --- Injections & Setup ---
function injectAdminNavigation() {
  const navContainer = document.querySelector('nav');
  if (navContainer) {
    adminLink = document.createElement('a');
    adminLink.href = "#admin-panel";
    adminLink.className = "nav-link";
    adminLink.id = "open-admin-btn";
    adminLink.innerHTML = `Manage Orders <span class="badge" style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); font-size: 0.65rem; padding: 0.1rem 0.3rem; margin-left: 0.25rem;" id="admin-order-count">0</span>`;
    navContainer.appendChild(adminLink);
    
    // Add navigation click listener
    adminLink.addEventListener('click', (e) => {
      e.preventDefault();
      toggleAdminView(true);
    });
    
    // Link for standard navigation
    builderLink.addEventListener('click', (e) => {
      e.preventDefault();
      toggleAdminView(false);
      // Smooth scroll to builder
      const builderSection = document.getElementById('builder');
      if (builderSection) {
        builderSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
    
    updateAdminOrderCountBadge();
  }

  // Inject Admin Dashboard container structure in body
  const mainBuilderElement = document.querySelector('main.builder-container');
  if (mainBuilderElement) {
    const adminSection = document.createElement('section');
    adminSection.className = "admin-container";
    adminSection.id = "admin-panel";
    adminSection.innerHTML = `
      <div class="admin-header">
        <div class="admin-title-area">
          <span class="badge">AEROFORGE BUILDER HUB</span>
          <h2>Customer Rig Orders Dashboard</h2>
          <p>Review customer configurations, mark off parts physically picked and installed, and manage dispatch workflows.</p>
        </div>
        <div class="admin-actions">
          <button class="btn btn-secondary btn-sm" id="admin-export-csv-btn">Export Orders JSON</button>
          <button class="btn btn-primary btn-sm" id="admin-back-btn">Go Back to Configurator</button>
        </div>
      </div>
      <div id="admin-orders-list">
        <!-- Dyn pop -->
      </div>
    `;
    mainBuilderElement.parentNode.insertBefore(adminSection, mainBuilderElement.nextSibling);
    
    // Bind buttons inside dynamically created element
    document.getElementById('admin-back-btn').addEventListener('click', () => toggleAdminView(false));
    document.getElementById('admin-export-csv-btn').addEventListener('click', exportOrdersJSON);
  }
}

// Render SVG Vector PC representation
function renderSvgRigChassis() {
  const displayArea = document.querySelector('.rig-display');
  if (!displayArea) return;
  
  // Clear any existing content inside .rig-display except overlay glows
  const existingSvg = displayArea.querySelector('svg');
  if (existingSvg) existingSvg.remove();
  
  const imgPlaceholder = document.getElementById('rig-image');
  if (imgPlaceholder) imgPlaceholder.remove(); // Remove old image mockup
  
  // Build a stunning inline SVG of a dual-chamber gaming PC chassis with component slots
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 400 450");
  svg.setAttribute("class", "rig-svg-container");
  svg.setAttribute("id", "pc-svg-rig");
  
  svg.innerHTML = `
    <defs>
      <!-- Premium Neon Light Filter -->
      <filter id="svg-neon-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      
      <!-- Motherboard texture pattern -->
      <pattern id="svg-mobo-circuits" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 10 H20 V30 H40" fill="none" stroke="#22252a" stroke-width="1.5" />
        <circle cx="20" cy="30" r="2" fill="#22252a" />
        <path d="M10 0 V40" fill="none" stroke="#22252a" stroke-width="1.5" stroke-dasharray="3,3" />
      </pattern>
      
      <!-- Shaders & Gradients -->
      <linearGradient id="svg-gpu-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#1e2024" />
        <stop offset="50%" stop-color="#2a2e35" />
        <stop offset="100%" stop-color="#181a1e" />
      </linearGradient>
      <linearGradient id="svg-case-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1a1c23" />
        <stop offset="100%" stop-color="#0d0e12" />
      </linearGradient>
    </defs>
    
    <!-- Outer Dual-Chamber Chassis Frame -->
    <rect x="30" y="30" width="340" height="390" rx="18" fill="url(#svg-case-grad)" stroke="#27272a" stroke-width="8" />
    <rect x="36" y="36" width="328" height="378" rx="14" fill="#050507" />
    
    <!-- Ventilation Honeycomb Mesh (Left/Back background) -->
    <rect x="45" y="70" width="30" height="250" fill="none" stroke="#121316" stroke-width="2" stroke-dasharray="4,2" opacity="0.3" />

    <!-- Power Supply Cage (Bottom Compartment) -->
    <g class="internal-part" id="svg-part-psu">
      <rect x="50" y="345" width="300" height="58" rx="6" fill="#121317" stroke="#22252e" stroke-width="2" />
      <!-- Ventilation lines on PSU shroud -->
      <line x1="60" y1="365" x2="150" y2="365" stroke="#1f2229" stroke-width="4" stroke-dasharray="10, 5" />
      <line x1="60" y1="375" x2="150" y2="375" stroke="#1f2229" stroke-width="4" stroke-dasharray="10, 5" />
      <line x1="60" y1="385" x2="150" y2="385" stroke="#1f2229" stroke-width="4" stroke-dasharray="10, 5" />
      <!-- Logo Badge on PSU -->
      <rect x="230" y="360" width="80" height="30" rx="4" fill="#1b1c21" stroke="#2a2d37" />
      <text x="270" y="378" fill="#525b68" font-size="9" font-family="sans-serif" font-weight="bold" text-anchor="middle">AERO POWER</text>
    </g>
    
    <!-- Motherboard Board Tray -->
    <g class="internal-part" id="svg-part-motherboard">
      <rect x="75" y="70" width="250" height="265" rx="8" fill="#121315" stroke="#252830" stroke-width="2" />
      <rect x="75" y="70" width="250" height="265" rx="8" fill="url(#svg-mobo-circuits)" opacity="0.8" />
      
      <!-- Motherboard VRM/M.2 Heatsinks -->
      <rect x="85" y="80" width="140" height="30" rx="3" fill="#1c1e24" stroke="#2d313c" />
      <rect x="85" y="115" width="40" height="85" rx="3" fill="#1c1e24" stroke="#2d313c" />
      <rect x="135" y="270" width="130" height="22" rx="3" fill="#1c1e24" stroke="#2d313c" />
      
      <!-- RAM Slot Base Rails -->
      <rect x="230" y="90" width="35" height="10" rx="1" fill="#121315" />
      <rect x="230" y="165" width="35" height="10" rx="1" fill="#121315" />
    </g>
    
    <!-- CPU Socket base and processor outline -->
    <rect x="140" y="105" width="65" height="65" rx="4" fill="#1a1c22" stroke="#2d313c" stroke-width="2" />
    <rect x="150" y="115" width="45" height="45" rx="2" fill="#2d313c" />
    
    <!-- M.2 SSD Drive Slot -->
    <g class="internal-part" id="svg-part-storage">
      <rect x="210" y="185" width="55" height="14" rx="2" fill="#1a1c22" stroke="#333742" />
      <rect x="215" y="189" width="42" height="6" rx="1" fill="var(--rgb-led-color)" class="svg-led-ring" filter="url(#svg-neon-glow)" opacity="0.6" />
    </g>
    
    <!-- RAM Memory Sticks (4 Slots right of CPU, dynamic LED stripes) -->
    <g class="internal-part" id="svg-part-ram">
      <!-- RAM 1 -->
      <rect x="232" y="95" width="4" height="75" rx="2" fill="#1a1c23" />
      <rect x="232" y="95" width="4" height="30" rx="1" fill="var(--rgb-led-color)" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <!-- RAM 2 -->
      <rect x="239" y="95" width="4" height="75" rx="2" fill="#1a1c23" />
      <rect x="239" y="95" width="4" height="30" rx="1" fill="var(--rgb-led-color)" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <!-- RAM 3 -->
      <rect x="246" y="95" width="4" height="75" rx="2" fill="#1a1c23" />
      <rect x="246" y="95" width="4" height="30" rx="1" fill="var(--rgb-led-color)" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <!-- RAM 4 -->
      <rect x="253" y="95" width="4" height="75" rx="2" fill="#1a1c23" />
      <rect x="253" y="95" width="4" height="30" rx="1" fill="var(--rgb-led-color)" class="svg-led-ring" filter="url(#svg-neon-glow)" />
    </g>

    <!-- Liquid Cooling Pump Block & Tubes -->
    <g class="internal-part" id="svg-part-cooling">
      <!-- Water Tubes braided going to top -->
      <path d="M 172 135 C 240 135, 290 100, 310 65" fill="none" stroke="#252932" stroke-width="7" stroke-linecap="round" />
      <path d="M 172 135 C 240 135, 290 100, 310 65" fill="none" stroke="#121316" stroke-width="3" stroke-linecap="round" />
      
      <path d="M 165 140 C 235 140, 285 105, 305 70" fill="none" stroke="#252932" stroke-width="7" stroke-linecap="round" />
      <path d="M 165 140 C 235 140, 285 105, 305 70" fill="none" stroke="#121316" stroke-width="3" stroke-linecap="round" />
      
      <!-- Liquid Pump Block -->
      <rect x="135" y="110" width="60" height="60" rx="30" fill="#121315" stroke="#2a2e37" stroke-width="3" />
      <!-- LCD Screen Outer Ring -->
      <circle cx="165" cy="140" r="23" fill="none" stroke="var(--rgb-led-color)" stroke-width="2.5" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <!-- Center LCD display mockup -->
      <circle cx="165" cy="140" r="16" fill="#050506" />
      <text x="165" y="143" fill="#fff" font-size="8" font-family="monospace" text-anchor="middle" font-weight="bold">38°C</text>
    </g>
    
    <!-- Motherboard Cable Plugs -->
    <rect x="315" y="140" width="8" height="35" fill="#111" rx="2" />
    <!-- Braided 24-Pin ATX Cable -->
    <path d="M 320 148 C 340 148, 350 250, 335 345" fill="none" stroke="#1c1e22" stroke-width="10" stroke-linecap="round" opacity="0.6" />
    
    <!-- GPU Custom Graphics Card (Large Detailed Block across board) -->
    <g class="internal-part" id="svg-part-gpu">
      <!-- Motherboard PCIe Slot base -->
      <rect x="80" y="210" width="220" height="6" fill="#121315" />
      
      <!-- GPU Core Assembly -->
      <rect x="62" y="195" width="265" height="56" rx="6" fill="url(#svg-gpu-body)" stroke="#3f434f" stroke-width="2" />
      
      <!-- Shroud Styling Lines -->
      <rect x="70" y="200" width="248" height="46" rx="4" fill="none" stroke="#2b2d35" stroke-width="1" />
      
      <!-- GPU Fans (Dual custom fan slots) -->
      <g>
        <!-- Fan 1 -->
        <circle cx="120" cy="223" r="20" fill="#0c0d10" stroke="#25272f" />
        <circle cx="120" cy="223" r="17" fill="none" stroke="rgba(255,255,255,0.04)" />
        <circle cx="120" cy="223" r="6" fill="#222" />
        <path d="M 120 205 L 120 241 M 102 223 L 138 223" stroke="#222" stroke-width="2" class="svg-led-fan" />
        <!-- Fan 2 -->
        <circle cx="210" cy="223" r="20" fill="#0c0d10" stroke="#25272f" />
        <circle cx="210" cy="223" r="17" fill="none" stroke="rgba(255,255,255,0.04)" />
        <circle cx="210" cy="223" r="6" fill="#222" />
        <path d="M 210 205 L 210 241 M 192 223 L 228 223" stroke="#222" stroke-width="2" class="svg-led-fan" />
      </g>
      
      <!-- Glowing LED Accent Strip on GPU Shroud -->
      <path d="M 75 244 L 280 244" stroke="var(--rgb-led-color)" stroke-width="2.5" stroke-linecap="round" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      
      <!-- GPU Brand Logo -->
      <text x="270" y="214" fill="#a1a1aa" font-size="7" font-family="sans-serif" font-weight="bold">RTX 4090</text>
      
      <!-- PCIe Power Cable running to PSU -->
      <path d="M 240 223 C 255 223, 260 280, 220 345" fill="none" stroke="#2b2e38" stroke-width="5" stroke-linecap="round" opacity="0.8" />
    </g>

    <!-- Case Exhaust Fans with LED Rings (Aesthetics!) -->
    <!-- Rear exhaust fan (Left side of back panel) -->
    <g>
      <circle cx="318" cy="135" r="28" fill="#121316" stroke="#252830" stroke-width="2" />
      <circle cx="318" cy="135" r="22" fill="none" stroke="var(--rgb-led-color)" stroke-width="3" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <circle cx="318" cy="135" r="7" fill="#222" />
      <path d="M 318 107 L 318 163 M 290 135 L 346 135" stroke="var(--rgb-led-color)" stroke-width="2" class="svg-led-fan" />
    </g>
    
    <!-- Top Radiator Fans (Pulsing lights under case top) -->
    <g>
      <rect x="90" y="44" width="220" height="12" rx="2" fill="#1b1c20" />
      <!-- Fan 1 -->
      <circle cx="130" cy="50" r="14" fill="none" stroke="var(--rgb-led-color)" stroke-width="2.5" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <path d="M 130 36 L 130 64 M 116 50 L 144 50" stroke="var(--rgb-led-color)" stroke-width="1.5" class="svg-led-fan" />
      <!-- Fan 2 -->
      <circle cx="200" cy="50" r="14" fill="none" stroke="var(--rgb-led-color)" stroke-width="2.5" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <path d="M 200 36 L 200 64 M 186 50 L 214 50" stroke="var(--rgb-led-color)" stroke-width="1.5" class="svg-led-fan" />
      <!-- Fan 3 -->
      <circle cx="270" cy="50" r="14" fill="none" stroke="var(--rgb-led-color)" stroke-width="2.5" class="svg-led-ring" filter="url(#svg-neon-glow)" />
      <path d="M 270 36 L 270 64 M 256 50 L 284 50" stroke="var(--rgb-led-color)" stroke-width="1.5" class="svg-led-fan" />
    </g>
    
    <!-- Side Intake Fans (Dual Chamber special!) -->
    <g>
      <!-- Fan 1 -->
      <circle cx="85" cy="290" r="15" fill="none" stroke="var(--rgb-led-color)" stroke-width="2.5" class="svg-led-ring" filter="url(#svg-neon-glow)" opacity="0.7" />
      <!-- Fan 2 -->
      <circle cx="130" cy="290" r="15" fill="none" stroke="var(--rgb-led-color)" stroke-width="2.5" class="svg-led-ring" filter="url(#svg-neon-glow)" opacity="0.7" />
    </g>

    <!-- Glass reflections (Premium tempered glass front overlay panel) -->
    <path d="M 45 42 L 320 370 M 310 42 L 350 90" stroke="rgba(255,255,255,0.05)" stroke-width="2" stroke-linecap="round" pointer-events="none" />
    <path d="M 75 42 L 345 340" stroke="rgba(255,255,255,0.02)" stroke-width="4" stroke-linecap="round" pointer-events="none" />
  `;
  
  displayArea.prepend(svg);
}

// --- Render Categories & Component cards ---
function renderAllCategories() {
  for (const category in COMPONENTS) {
    renderCategory(category);
  }
}

function renderCategory(category) {
  const card = document.querySelector(`.category-card[data-category="${category}"]`);
  if (!card) return;
  
  const optionsGrid = card.querySelector('.options-grid');
  if (!optionsGrid) return;
  
  optionsGrid.innerHTML = "";
  
  const items = COMPONENTS[category];
  items.forEach(item => {
    const isSelected = selectedParts[category] && selectedParts[category].id === item.id;
    const itemCard = document.createElement('div');
    itemCard.className = `item-card ${isSelected ? 'selected' : ''}`;
    itemCard.setAttribute('data-id', item.id);
    
    // Construct specs list html
    let specsHtml = "";
    for (const key in item.specs) {
      // Format spec keys into human readable (e.g. maxGpuLength -> Max Gpu Length)
      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      let value = item.specs[key];
      if (key === 'maxGpuLength' || key === 'length') value += " mm";
      if (key === 'powerDraw' || key === 'wattage') value += " W";
      specsHtml += `<li>${label}: <span>${value}</span></li>`;
    }
    
    itemCard.innerHTML = `
      <div>
        <div class="item-name">${item.name}</div>
        <ul class="item-specs">
          ${specsHtml}
        </ul>
      </div>
      <div class="item-footer">
        <div class="item-price">$${item.price.toFixed(2)}</div>
      </div>
    `;
    
    // Click listener to select item
    itemCard.addEventListener('click', (e) => {
      e.stopPropagation();
      selectComponent(category, item);
    });
    
    optionsGrid.appendChild(itemCard);
  });
}

function initAccordion() {
  categoryCards.forEach(card => {
    const header = card.querySelector('.category-header');
    header.addEventListener('click', () => {
      const category = card.getAttribute('data-category');
      const options = card.querySelector('.category-options');
      const isActive = card.classList.contains('active-card');
      
      // Close all others
      categoryCards.forEach(c => {
        c.classList.remove('active-card');
        c.querySelector('.category-options').classList.remove('active');
      });
      
      if (!isActive) {
        card.classList.add('active-card');
        options.classList.add('active');
      }
    });
  });
}

// --- Component Selection Engine ---
function selectComponent(category, item) {
  // If clicking already selected, deselect it
  if (selectedParts[category] && selectedParts[category].id === item.id) {
    selectedParts[category] = null;
  } else {
    selectedParts[category] = item;
  }
  
  // Re-render this category grid to update selected classes
  renderCategory(category);
  
  // Update header descriptions
  updateCategoryCardHeader(category);
  
  // Update overall app state, metrics, SVG chassis & invoices
  updateMetricsAndUI();
}

function updateCategoryCardHeader(category) {
  const card = document.querySelector(`.category-card[data-category="${category}"]`);
  if (!card) return;
  
  const summaryText = card.querySelector('.selected-summary');
  const part = selectedParts[category];
  
  if (part) {
    card.classList.add('completed');
    summaryText.innerHTML = `${part.name} — <span class="green-text">$${part.price.toFixed(2)}</span>`;
  } else {
    card.classList.remove('completed');
    summaryText.textContent = "None Selected";
  }
}

// --- UI Sync, Compatibility & Metrics Engine ---
function updateMetricsAndUI() {
  // 1. Sync SVG Parts Highlights
  for (const category in selectedParts) {
    const svgEl = document.getElementById(`svg-part-${category}`);
    if (svgEl) {
      if (selectedParts[category]) {
        svgEl.classList.add('active-part');
      } else {
        svgEl.classList.remove('active-part');
      }
    }
  }
  
  // 2. Calculate Pricing
  let subtotal = 0;
  for (const cat in selectedParts) {
    if (selectedParts[cat]) {
      subtotal += selectedParts[cat].price;
    }
  }
  
  invoiceSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  invoiceTotal.textContent = `$${subtotal.toFixed(2)}`;
  checkoutTotalPrice.textContent = `$${subtotal.toFixed(2)}`;
  
  // Update place order button price label in Checkout Modal
  submitPurchaseBtn.textContent = `Place Order ($${subtotal.toFixed(2)})`;
  
  // Disable checkout if critical elements are missing
  // Require at least: CPU, Motherboard, RAM, PSU, Case, Storage
  const isRunnable = selectedParts.cpu && selectedParts.motherboard && selectedParts.ram && selectedParts.psu && selectedParts.case && selectedParts.storage;
  checkoutBtn.disabled = !isRunnable;
  
  // 3. Render Invoice lists
  renderInvoiceLists();
  
  // 4. Calculate Wattage Loads
  calculateWattageLoad();
  
  // 5. Evaluate Compatibility Checklist
  evaluateCompatibility();
  
  // 6. Draw Performance benchmarks
  calculatePerformanceScores();
}

function renderInvoiceLists() {
  summaryItemsList.innerHTML = "";
  checkoutSummaryList.innerHTML = "";
  
  let hasItems = false;
  for (const cat in selectedParts) {
    const part = selectedParts[cat];
    if (part) {
      hasItems = true;
      
      // Build invoice row
      const row = document.createElement('div');
      row.className = "summary-row";
      row.innerHTML = `
        <div>
          <div class="sum-item-type">${cat}</div>
          <div class="sum-item-name" title="${part.name}">${part.name}</div>
        </div>
        <div class="sum-item-price">$${part.price.toFixed(2)}</div>
      `;
      summaryItemsList.appendChild(row);
      
      // Build checkout row
      const checkRow = document.createElement('div');
      checkRow.className = "summary-row";
      checkRow.innerHTML = `
        <div>
          <div class="sum-item-type">${cat}</div>
          <div class="sum-item-name">${part.name}</div>
        </div>
        <div class="sum-item-price">$${part.price.toFixed(2)}</div>
      `;
      checkoutSummaryList.appendChild(checkRow);
    }
  }
  
  if (!hasItems) {
    summaryItemsList.innerHTML = `<div class="empty-list-message">Choose a case to begin building your custom rig.</div>`;
    checkoutSummaryList.innerHTML = `<div class="empty-list-message">No parts selected.</div>`;
  }
}

function calculateWattageLoad() {
  let estimatedDraw = 0;
  // Base power for motherboard, fans, SSDs
  if (selectedParts.motherboard) estimatedDraw += 45;
  if (selectedParts.ram) estimatedDraw += 10;
  if (selectedParts.storage) estimatedDraw += 8;
  if (selectedParts.cooling) estimatedDraw += 25;
  
  if (selectedParts.cpu) {
    estimatedDraw += selectedParts.cpu.specs.powerDraw || 0;
  }
  if (selectedParts.gpu) {
    estimatedDraw += selectedParts.gpu.specs.powerDraw || 0;
  }
  
  const selectedPsu = selectedParts.psu;
  const psuLimit = selectedPsu ? selectedPsu.specs.wattage : 0;
  
  if (psuLimit > 0) {
    powerWattage.textContent = `${estimatedDraw}W / ${psuLimit}W`;
    const percentage = Math.min((estimatedDraw / psuLimit) * 100, 100);
    powerProgress.style.width = `${percentage}%`;
    
    // Change progress bar colors & warning strings
    if (percentage > 90) {
      powerProgress.className = "progress-bar danger";
      powerWarningMsg.className = "metric-warning danger-warning";
      powerWarningMsg.textContent = "CRITICAL: Wattage exceeds 90% of PSU capacity! Build may crash under load.";
    } else if (percentage > 75) {
      powerProgress.className = "progress-bar warning";
      powerWarningMsg.className = "metric-warning active-warning";
      powerWarningMsg.textContent = "WARNING: Heavy load close to safety threshold. Higher PSU recommended.";
    } else {
      powerProgress.className = "progress-bar";
      powerWarningMsg.className = "metric-warning";
      powerWarningMsg.textContent = "Power load is within safe operational headroom (75% or lower).";
    }
  } else {
    powerWattage.textContent = `${estimatedDraw}W / --W`;
    powerProgress.style.width = `0%`;
    powerWarningMsg.className = "metric-warning";
    powerWarningMsg.textContent = "Select a PSU to verify power headroom constraints.";
  }
}

function evaluateCompatibility() {
  // Rule 1: Case vs GPU clearance
  const currentCase = selectedParts.case;
  const currentGpu = selectedParts.gpu;
  const ruleCaseGpuEl = document.getElementById('rule-case-gpu');
  
  if (currentCase && currentGpu) {
    const clearance = currentCase.specs.maxGpuLength;
    const length = currentGpu.specs.length;
    if (length <= clearance) {
      setRuleStatus(ruleCaseGpuEl, "valid", `GPU fits! Length (${length}mm) fits Case clearance (${clearance}mm).`);
    } else {
      setRuleStatus(ruleCaseGpuEl, "invalid", `GPU too long! Length (${length}mm) exceeds Case limit (${clearance}mm).`);
    }
  } else {
    setRuleStatus(ruleCaseGpuEl, "neutral", "Select both Case and GPU to verify chassis space.");
  }
  
  // Rule 2: Socket matches (CPU vs Motherboard)
  const currentCpu = selectedParts.cpu;
  const currentMobo = selectedParts.motherboard;
  const ruleSocketEl = document.getElementById('rule-socket');
  
  if (currentCpu && currentMobo) {
    const cpuSocket = currentCpu.specs.socket;
    const moboSocket = currentMobo.specs.socket;
    
    if (cpuSocket === moboSocket) {
      setRuleStatus(ruleSocketEl, "valid", `Compatible socket matches: ${cpuSocket}.`);
    } else {
      setRuleStatus(ruleSocketEl, "invalid", `Socket Mismatch! CPU (${cpuSocket}) cannot fit Mobo (${moboSocket}).`);
    }
  } else {
    setRuleStatus(ruleSocketEl, "neutral", "Select CPU and Motherboard to verify matching sockets.");
  }
  
  // Rule 3: Power Headroom
  const rulePowerEl = document.getElementById('rule-power');
  const selectedPsu = selectedParts.psu;
  
  if (selectedPsu) {
    let estDraw = 0;
    if (selectedParts.motherboard) estDraw += 45;
    if (selectedParts.ram) estDraw += 10;
    if (selectedParts.storage) estDraw += 8;
    if (selectedParts.cooling) estDraw += 25;
    if (selectedParts.cpu) estDraw += selectedParts.cpu.specs.powerDraw || 0;
    if (selectedParts.gpu) estDraw += selectedParts.gpu.specs.powerDraw || 0;
    
    const capacity = selectedPsu.specs.wattage;
    if (estDraw <= capacity * 0.85) {
      setRuleStatus(rulePowerEl, "valid", `Wattage OK: Load is under recommended 85% of PSU ceiling.`);
    } else if (estDraw <= capacity) {
      setRuleStatus(rulePowerEl, "invalid", `Tight Headroom: Total load (${estDraw}W) exceeds 85% safety margins.`);
    } else {
      setRuleStatus(rulePowerEl, "invalid", `Overloaded! Power load (${estDraw}W) exceeds PSU cap (${capacity}W).`);
    }
  } else {
    setRuleStatus(rulePowerEl, "neutral", "Select Power Supply to compute wattage compliance.");
  }
}

function setRuleStatus(element, status, text) {
  const icon = element.querySelector('.check-icon');
  const label = element.querySelector('.check-text');
  
  icon.className = `check-icon status-${status}`;
  label.textContent = text;
  
  if (status === "invalid") {
    label.style.color = "var(--color-danger)";
  } else if (status === "valid") {
    label.style.color = "var(--color-text-primary)";
  } else {
    label.style.color = "var(--color-text-muted)";
  }
}

function calculatePerformanceScores() {
  let gamingTotal = 0;
  let editingTotal = 0;
  let officeTotal = 0;
  
  for (const cat in selectedParts) {
    const part = selectedParts[cat];
    if (part) {
      gamingTotal += part.perfGaming || 0;
      editingTotal += part.perfEditing || 0;
      officeTotal += part.perfOffice || 0;
    }
  }
  
  // Bound checks
  gamingTotal = Math.min(Math.max(gamingTotal, 0), 100);
  editingTotal = Math.min(Math.max(editingTotal, 0), 100);
  officeTotal = Math.min(Math.max(officeTotal, 0), 100);
  
  perfGamingBar.style.width = `${gamingTotal}%`;
  valGaming.textContent = `${gamingTotal}%`;
  
  perfEditingBar.style.width = `${editingTotal}%`;
  valEditing.textContent = `${editingTotal}%`;
  
  perfOfficeBar.style.width = `${officeTotal}%`;
  valOffice.textContent = `${officeTotal}%`;
}

// --- LED Fan Coloring System ---
function setLedTheme(theme) {
  activeLedTheme = theme;
  
  // Set theme controls active state
  themeDots.forEach(dot => {
    if (dot.getAttribute('data-color') === theme) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
  
  const styleEl = document.documentElement;
  
  if (theme === "rgb") {
    caseGlowLayer.className = "chassis-glow shadow-glow rgb";
    caseGlowLayer.style.boxShadow = "inset 0 0 80px rgba(16, 185, 129, 0.25)";
    internalGlowLayer.style.boxShadow = "inset 0 0 100px rgba(6, 182, 212, 0.1)";
    caseLightStatus.innerHTML = `LED Status: <span style="background: linear-gradient(90deg, #ef4444, #3b82f6, #10b981); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: bold;">Multi-Zone RGB</span>`;
    
    // Cycle custom property colors via timer or dynamic SVG styles
    styleEl.style.setProperty('--rgb-led-color', '#10b981');
    styleEl.style.setProperty('--rgb-led-glow', 'rgba(16, 185, 129, 0.5)');
  } else if (theme === "blue") {
    caseGlowLayer.className = "chassis-glow shadow-glow blue";
    caseGlowLayer.style.boxShadow = "inset 0 0 80px rgba(6, 182, 212, 0.4)";
    internalGlowLayer.style.boxShadow = "inset 0 0 100px rgba(6, 182, 212, 0.25)";
    caseLightStatus.innerHTML = `LED Status: <span style="color: var(--color-secondary); font-weight: bold;">Neon Cyber Blue</span>`;
    
    styleEl.style.setProperty('--rgb-led-color', '#06b6d4');
    styleEl.style.setProperty('--rgb-led-glow', 'rgba(6, 182, 212, 0.6)');
  } else if (theme === "orange") {
    caseGlowLayer.className = "chassis-glow shadow-glow orange";
    caseGlowLayer.style.boxShadow = "inset 0 0 80px rgba(249, 115, 22, 0.4)";
    internalGlowLayer.style.boxShadow = "inset 0 0 100px rgba(249, 115, 22, 0.25)";
    caseLightStatus.innerHTML = `LED Status: <span style="color: var(--color-accent-orange); font-weight: bold;">Amber Fire</span>`;
    
    styleEl.style.setProperty('--rgb-led-color', '#f97316');
    styleEl.style.setProperty('--rgb-led-glow', 'rgba(249, 115, 22, 0.6)');
  } else {
    // Stealth
    caseGlowLayer.className = "chassis-glow shadow-glow stealth";
    caseGlowLayer.style.boxShadow = "none";
    internalGlowLayer.style.boxShadow = "none";
    caseLightStatus.innerHTML = "LED Status: Stealth Mode Off";
    
    styleEl.style.setProperty('--rgb-led-color', '#3f3f46');
    styleEl.style.setProperty('--rgb-led-glow', 'rgba(0, 0, 0, 0)');
  }
}

// --- Order & Purchase Handling ---
function handleCheckoutOpen() {
  checkoutModal.classList.add('active-modal');
}

function handleCheckoutClose() {
  checkoutModal.classList.remove('active-modal');
}

function handleFormSubmit() {
  // Capture details
  const name = document.getElementById('cust-name').value;
  const email = document.getElementById('cust-email').value;
  const address = document.getElementById('cust-address').value;
  const city = document.getElementById('cust-city').value;
  const zip = document.getElementById('cust-zip').value;
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  
  // Format selected parts simplified array
  const finalPartsList = [];
  let totalCost = 0;
  for (const cat in selectedParts) {
    if (selectedParts[cat]) {
      finalPartsList.push({
        category: cat,
        id: selectedParts[cat].id,
        name: selectedParts[cat].name,
        price: selectedParts[cat].price
      });
      totalCost += selectedParts[cat].price;
    }
  }
  
  const orderRefId = `AF-${Math.floor(100000 + Math.random() * 900000)}`;
  const orderDateStr = new Date().toLocaleString();
  
  const orderObject = {
    id: orderRefId,
    date: orderDateStr,
    customer: {
      name,
      email,
      address: `${address}, ${city}, ${zip}`,
      payment: paymentMethod
    },
    parts: finalPartsList,
    total: totalCost,
    status: "Pending", // Pending, Building, Shipped
    checklist: finalPartsList.reduce((acc, part) => {
      acc[part.category] = false; // Initially not assembled
      return acc;
    }, {})
  };
  
  // Save order to Local Storage DB
  saveOrderToDatabase(orderObject);
  
  // Hide checkout
  handleCheckoutClose();
  
  // Show Success Modal
  successRef.textContent = `#${orderRefId}`;
  successModal.classList.add('active-modal');
  
  // Reset Form
  checkoutForm.reset();
  
  // Clear Configurator
  resetConfigurator();
}

function saveOrderToDatabase(order) {
  let existingOrders = [];
  try {
    const raw = localStorage.getItem('aeroforge_orders');
    if (raw) existingOrders = JSON.parse(raw);
  } catch (err) {
    console.error("Local storage read error, resetting database", err);
  }
  
  existingOrders.unshift(order); // Add to beginning
  localStorage.setItem('aeroforge_orders', JSON.stringify(existingOrders));
  
  updateAdminOrderCountBadge();
}

function updateAdminOrderCountBadge() {
  const badge = document.getElementById('admin-order-count');
  if (badge) {
    let orderCount = 0;
    try {
      const raw = localStorage.getItem('aeroforge_orders');
      if (raw) orderCount = JSON.parse(raw).length;
    } catch (err) {}
    badge.textContent = orderCount;
  }
}

function resetConfigurator() {
  for (const cat in selectedParts) {
    selectedParts[cat] = null;
    updateCategoryCardHeader(cat);
    renderCategory(cat);
  }
  updateMetricsAndUI();
}

// --- Admin Orders Panel Controller ---
function toggleAdminView(showAdmin) {
  if (showAdmin) {
    docBody.classList.add('admin-active');
    renderAdminOrdersList();
  } else {
    docBody.classList.remove('admin-active');
  }
}

function renderAdminOrdersList() {
  const listContainer = document.getElementById('admin-orders-list');
  if (!listContainer) return;
  
  let orders = [];
  try {
    const raw = localStorage.getItem('aeroforge_orders');
    if (raw) orders = JSON.parse(raw);
  } catch (e) {}
  
  listContainer.innerHTML = "";
  
  if (orders.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-orders-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <h4>No Custom Rig Orders Yet</h4>
        <p>Once clients configure and purchase systems using the builder interface, they will instantly appear here for your workbench team.</p>
      </div>
    `;
    return;
  }
  
  const grid = document.createElement('div');
  grid.className = "orders-grid";
  
  orders.forEach(order => {
    const card = document.createElement('div');
    card.className = "order-card";
    
    // Status badges
    let statusClass = "status-pending";
    if (order.status === "Building") statusClass = "status-building";
    if (order.status === "Shipped") statusClass = "status-shipped";
    
    // Generate checklist content
    let checklistHtml = "";
    order.parts.forEach(part => {
      const isChecked = order.checklist && order.checklist[part.category];
      checklistHtml += `
        <li class="builder-checklist-item ${isChecked ? 'checked' : ''}">
          <input type="checkbox" ${isChecked ? 'checked' : ''} data-category="${part.category}" data-order-id="${order.id}">
          <span><strong>${part.category.toUpperCase()}:</strong> ${part.name}</span>
        </li>
      `;
    });
    
    card.innerHTML = `
      <div class="order-card-header">
        <div>
          <div class="order-ref">${order.id}</div>
          <div class="order-date">${order.date}</div>
        </div>
        <span class="status-badge ${statusClass}">${order.status}</span>
      </div>
      
      <div class="order-details-group">
        <div class="detail-label">Client Details</div>
        <div class="order-customer-info">
          <p><strong>Name:</strong> ${order.customer.name}</p>
          <p><strong>Email:</strong> ${order.customer.email}</p>
          <p><strong>Address:</strong> ${order.customer.address}</p>
          <p><strong>Payment:</strong> ${order.customer.payment.toUpperCase()} (Simulated)</p>
        </div>
      </div>
      
      <div class="order-details-group">
        <div class="detail-label">Workbench Parts Assembly Checklist</div>
        <ul class="builder-checklist">
          ${checklistHtml}
        </ul>
      </div>
      
      <div class="order-card-footer">
        <div class="order-total-price">$${order.total.toFixed(2)}</div>
        <div class="order-controls">
          <button class="btn btn-secondary btn-sm print-sheet-btn" data-order-id="${order.id}">Print Invoice</button>
          <button class="btn btn-primary btn-sm status-toggle-btn" data-order-id="${order.id}">Update Status</button>
          <button class="btn btn-secondary btn-sm delete-order-btn" style="color: var(--color-danger); border-color: rgba(239,68,68,0.2);" data-order-id="${order.id}">×</button>
        </div>
      </div>
    `;
    
    // Bind checklist input changes
    const inputs = card.querySelectorAll('.builder-checklist-item input');
    inputs.forEach(input => {
      input.addEventListener('change', (e) => {
        const orderId = e.target.getAttribute('data-order-id');
        const category = e.target.getAttribute('data-category');
        toggleOrderPartChecklist(orderId, category, e.target.checked);
      });
    });
    
    // Status Toggle Click
    card.querySelector('.status-toggle-btn').addEventListener('click', () => {
      cycleOrderStatus(order.id);
    });
    
    // Print Sheet Click
    card.querySelector('.print-sheet-btn').addEventListener('click', () => {
      printOrderBuildSheet(order.id);
    });
    
    // Delete Click
    card.querySelector('.delete-order-btn').addEventListener('click', () => {
      if (confirm(`Are you sure you want to delete order ${order.id}?`)) {
        deleteOrder(order.id);
      }
    });
    
    grid.appendChild(card);
  });
  
  listContainer.appendChild(grid);
}

function toggleOrderPartChecklist(orderId, category, isChecked) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem('aeroforge_orders')) || [];
  } catch (e) {}
  
  const order = orders.find(o => o.id === orderId);
  if (order) {
    if (!order.checklist) order.checklist = {};
    order.checklist[category] = isChecked;
    
    localStorage.setItem('aeroforge_orders', JSON.stringify(orders));
    renderAdminOrdersList();
  }
}

function cycleOrderStatus(orderId) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem('aeroforge_orders')) || [];
  } catch (e) {}
  
  const order = orders.find(o => o.id === orderId);
  if (order) {
    if (order.status === "Pending") {
      order.status = "Building";
    } else if (order.status === "Building") {
      order.status = "Shipped";
    } else {
      order.status = "Pending";
    }
    
    localStorage.setItem('aeroforge_orders', JSON.stringify(orders));
    renderAdminOrdersList();
  }
}

function deleteOrder(orderId) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem('aeroforge_orders')) || [];
  } catch (e) {}
  
  const filtered = orders.filter(o => o.id !== orderId);
  localStorage.setItem('aeroforge_orders', JSON.stringify(filtered));
  
  renderAdminOrdersList();
  updateAdminOrderCountBadge();
}

function exportOrdersJSON() {
  const raw = localStorage.getItem('aeroforge_orders');
  if (!raw || raw === "[]") {
    alert("No orders available to export.");
    return;
  }
  
  const blob = new Blob([raw], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `aeroforge_orders_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function printOrderBuildSheet(orderId) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem('aeroforge_orders')) || [];
  } catch (e) {}
  
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  
  const printWindow = window.open('', '_blank');
  
  let partsRowsHtml = "";
  order.parts.forEach(part => {
    partsRowsHtml += `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #ccc; font-weight: bold;">${part.category.toUpperCase()}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ccc;">${part.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ccc; text-align: right;">$${part.price.toFixed(2)}</td>
      </tr>
    `;
  });
  
  printWindow.document.write(`
    <html>
      <head>
        <title>AeroForge Build Sheet - ${order.id}</title>
        <style>
          body { font-family: sans-serif; color: #333; margin: 40px; }
          .header { border-bottom: 3px double #333; padding-bottom: 10px; margin-bottom: 20px; }
          .summary-box { background-color: #f7f7f7; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th { background-color: #eaeaea; text-align: left; padding: 8px; }
          .total-row { font-size: 1.2em; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>AERO<span style="color:#10b981;">FORGE</span> CUSTOM PC BUILD SHEET</h1>
          <p>Order ID: <strong>#${order.id}</strong> | Dated: ${order.date}</p>
        </div>
        
        <div class="summary-box">
          <h3>Customer Details</h3>
          <p><strong>Name:</strong> ${order.customer.name}</p>
          <p><strong>Email:</strong> ${order.customer.email}</p>
          <p><strong>Shipping Destination:</strong> ${order.customer.address}</p>
          <p><strong>Workflow Status:</strong> ${order.status}</p>
        </div>
        
        <h3>Required Parts Configuration</h3>
        <table>
          <thead>
            <tr>
              <th style="padding: 8px;">Category</th>
              <th style="padding: 8px;">Selected Component</th>
              <th style="padding: 8px; text-align: right;">Unit Price</th>
            </tr>
          </thead>
          <tbody>
            ${partsRowsHtml}
            <tr class="total-row">
              <td colspan="2" style="padding: 15px 8px; border-top: 2px solid #333; text-align: right;">Total Price:</td>
              <td style="padding: 15px 8px; border-top: 2px solid #333; text-align: right;">$${order.total.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
        
        <div style="margin-top: 40px; border-top: 1px dashed #999; padding-top: 10px; font-size: 0.8em; text-align: center; color: #777;">
          AeroForge Workbench & Assembly Dispatch — Built on Honor.
        </div>
        
        <script>
          window.onload = function() { window.print(); window.close(); }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

// --- General Event Listeners Setup ---
function setupEventListeners() {
  // Clear Configurator click
  clearBuildBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset your configuration?")) {
      resetConfigurator();
    }
  });
  
  // Checkout Open click
  checkoutBtn.addEventListener('click', handleCheckoutOpen);
  
  // Checkout Close clicks
  closeCheckoutBtn.addEventListener('click', handleCheckoutClose);
  
  // Success Modal Close click
  successCloseBtn.addEventListener('click', () => {
    successModal.classList.remove('active-modal');
  });
  
  // Export configuration JSON
  exportBtn.addEventListener('click', () => {
    const activeParts = {};
    for (const key in selectedParts) {
      if (selectedParts[key]) {
        activeParts[key] = {
          id: selectedParts[key].id,
          name: selectedParts[key].name,
          price: selectedParts[key].price,
          specs: selectedParts[key].specs
        };
      }
    }
    
    if (Object.keys(activeParts).length === 0) {
      alert("Please select components first before exporting.");
      return;
    }
    
    const blob = new Blob([JSON.stringify(activeParts, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aeroforge_config_${Math.floor(100000 + Math.random() * 900000)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  
  // Hosting Guide Modal controls
  openHostingBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        hostingModal.classList.add('active-modal');
      });
    }
  });
  
  const closeHostingModal = () => hostingModal.classList.remove('active-modal');
  if (closeHostingBtn) closeHostingBtn.addEventListener('click', closeHostingModal);
  if (hostingOkBtn) hostingOkBtn.addEventListener('click', closeHostingModal);
  
  // Hosting tabs switching
  hostingTabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      hostingTabBtns.forEach(b => b.classList.remove('active'));
      hostingTabContents.forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });
  
  // Theme selection controllers
  themeDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const color = dot.getAttribute('data-color');
      setLedTheme(color);
    });
  });

  // Modal overlay dismiss
  document.querySelectorAll('.modal').forEach(modal => {
    const overlay = modal.querySelector('.modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        modal.classList.remove('active-modal');
      });
    }
  });
}

function toggleAdminView(showAdmin) {
  if (showAdmin) {
    docBody.classList.add('admin-active');
    renderAdminOrdersList();
    if (adminLink) {
      adminLink.classList.add('active');
      builderLink.classList.remove('active');
    }
  } else {
    docBody.classList.remove('admin-active');
    if (adminLink) {
      adminLink.classList.remove('active');
      builderLink.classList.add('active');
    }
  }
}
