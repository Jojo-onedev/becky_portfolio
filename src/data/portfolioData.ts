export type ProjectCategory = 'brand-identity' | 'social-media';

export interface CropBounds {
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
  industry: string;
  year: string;
  image: string;
  crop: CropBounds;
  summary: string;
  conceptNotes: string;
  outcome: string;
  typography: string;
  deliverables: string[];
  palette: ColorSwatch[];
  featured?: boolean;
}

export interface LogoMarkItem {
  id: string;
  name: string;
  sector: string;
  concept: string;
  linkedProjectId?: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SoftwareSkill {
  name: string;
  level: number;
  specialty: string;
}

export interface ClientReview {
  id: string;
  quote: string;
  context: string;
  timestamp: string;
  projectType: string;
}

export const DESIGNER_PROFILE = {
  name: 'Nwaoha Becky',
  studioName: 'Becky Digital Creations',
  role: 'Creative Graphic Designer & Brand Identity Designer',
  phoneDisplay: '+234 (0) 816 072 5180',
  phoneHref: 'tel:+2348160725180',
  whatsappHref: 'https://wa.me/2348160725180',
  socialHandle: 'Nwaoha Becky',
  heroPortrait: '/assets/aistudio/681278828_4449834418617520_4973712011190571653_n_c6553760.jpg',
  processPortrait: '/assets/aistudio/498233407_4103093256624973_5737890269553977544_n_2e12cdad.jpg',
  coverSlideImage: '/assets/aistudio/934026742_2341028553400715_2383322078477181494_n_37887ab6.jpg',
  studioCapPortrait: '/assets/aistudio/933120003_1467368918290015_3925905306228562349_n_14bd32c0.jpg',
  logoFolioImage: '/assets/aistudio/931892139_1317443947233969_4113424852173235732_n_37f276b2.jpg',
  reviewsPlateImage: '/assets/aistudio/933121702_1160046750258021_3603570273241155399_n_42c25766.jpg',
  bioParagraphs: [
    'I am Nwaoha Becky, a creative graphic and brand identity designer helping individuals, startups, and established enterprises turn ideas into cohesive, memorable visual systems.',
    'Through Becky Digital Creations, I have partnered with brands across multiple industries and countries, crafting distinctive logos, comprehensive brand guidelines, marketing collateral, social media campaigns, and large-format billboards.',
    'Beyond client work, I am deeply passionate about design education: teaching graphic design fundamentals and empowering creatives to harness AI tools for visual creation, video production, and modern storytelling.',
  ],
  philosophy:
    'Design is more than making things look beautiful. It is about communicating ideas clearly, telling authentic stories, creating a lasting impression, and helping businesses connect deeply with their customers.',
};

export const PORTFOLIO_METRICS = [
  { value: 100, suffix: '+', label: 'Satisfied Clients' },
  { value: 16, suffix: '', label: 'Brand & Social Case Studies' },
  { value: 15, suffix: '', label: 'Bespoke Logo Marks' },
];

export interface DesignPillar {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetSection: string;
}

export const DESIGN_PILLARS: DesignPillar[] = [
  {
    id: 'strategic-identity',
    title: 'Strategic Brand Identity',
    description:
      'Every logo mark and color palette is grounded in your market positioning so your business looks credible from day one.',
    ctaLabel: 'Explore Identity Work',
    targetSection: '#work',
  },
  {
    id: 'conversion-social',
    title: 'Scroll-Stopping Campaigns',
    description:
      'Cohesive social media grids, promotional flyers, and launch campaigns crafted to engage audiences and drive real inquiries.',
    ctaLabel: 'View Social Suites',
    targetSection: '#work',
  },
  {
    id: 'print-ai-craft',
    title: 'Print Precision & AI Craft',
    description:
      'Production-ready billboards, packaging, and editorial layouts paired with modern AI-assisted creative workflows.',
    ctaLabel: 'See Capabilities',
    targetSection: '#services',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const CREATIVE_PROCESS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Discover Your Brand Story & Goals',
    description: 'We align on your audience, competitors, and visual positioning before sketching.',
  },
  {
    number: '02.',
    title: 'Craft Custom Concepts & Systems',
    description: 'Iterative logo geometry, typography pairings, and real-world mockups built for clarity.',
  },
  {
    number: '03.',
    title: 'Deliver Print & Digital Assets',
    description: 'Receive organized vector files, brand guidelines, and launch-ready social kits.',
  },
];

export const PROCESS_METRICS = [
  { value: 100, suffix: '+', label: 'Clients Served' },
  { value: 95, suffix: '%', label: 'CorelDraw Mastery' },
  { value: 90, suffix: '%', label: 'Photoshop Fluency' },
  { value: 15, suffix: '+', label: 'Logo Identities' },
];

export const SERVICES: ServiceOffering[] = [
  {
    number: '01.',
    title: 'Brand Identity Design',
    description:
      'Creating unique visual identities, custom logos, color architectures, and brand books that give businesses a professional and memorable presence.',
    deliverables: ['Logo Systems', 'Brand Guidelines', 'Stationery & Packaging'],
  },
  {
    number: '02.',
    title: 'Social Media Design',
    description:
      'Designing engaging campaign visuals, carousels, and promotional templates that help brands communicate, connect, and convert online.',
    deliverables: ['Campaign Suites', 'Story & Feed Ads', 'Product Launch Kits'],
  },
  {
    number: '03.',
    title: 'Marketing & Advertising Design',
    description:
      'Crafting eye-catching promotional visuals, flyers, and digital ad creatives that capture immediate attention and amplify brand messages.',
    deliverables: ['Digital Ad Creatives', 'Promotional Flyers', 'Event Collateral'],
  },
  {
    number: '04.',
    title: 'Print & Large Format Design',
    description:
      'Designing high-impact billboards, outdoor signage, vehicle wraps, roll-up banners, and merchandise ready for professional press production.',
    deliverables: ['Billboards & Pylons', 'Vehicle Livery', 'Branded Merch'],
  },
  {
    number: '05.',
    title: 'Editorial & Publication Design',
    description:
      'Structuring clean, readable magazines, brochures, corporate profiles, book covers, and pitch decks with disciplined typographic hierarchy.',
    deliverables: ['Brochures & Catalogs', 'Book Covers', 'Brand Profiles'],
  },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  { name: 'CorelDraw', level: 95, specialty: 'Vector Logos, Print & Large Format' },
  { name: 'Adobe Photoshop', level: 90, specialty: 'Photo Manipulation, Mockups & Social Ads' },
  { name: 'CapCut', level: 65, specialty: 'Motion Reels & AI Video Production' },
  { name: 'Affinity', level: 60, specialty: 'Editorial Layouts & Vector Illustration' },
];

export const LOGO_FOLIO_MARKS: LogoMarkItem[] = [
  {
    id: 'uchecyn-soft',
    name: 'UcheCyn Soft',
    sector: 'Software & Digital Products',
    concept: 'Geometric bracket monogram expressing clean code architecture.',
  },
  {
    id: 'gratitude-grocery',
    name: 'Gratitude Grocery Mart',
    sector: 'Retail Grocery',
    concept: 'Letter G fused with a minimal shopping cart silhouette.',
    linkedProjectId: 'gratitude-grocery-mart',
  },
  {
    id: 'crave-home',
    name: 'Crave Home',
    sector: 'Food & Catering',
    concept: "Stylised chef's toque and cloche integrated into rounded display lettering.",
    linkedProjectId: 'crave-home',
  },
  {
    id: 'verbatimly',
    name: 'Verbatimly',
    sector: 'AI Transcription',
    concept: 'Audio waveform enclosed within a crisp dialogue speech box.',
    linkedProjectId: 'verbatimly',
  },
  {
    id: 'zinny-shop',
    name: 'Zinny Shop',
    sector: 'E-Commerce Retail',
    concept: 'Dynamic Z-monogram merged with a boutique shopping bag handle.',
  },
  {
    id: 'millyz',
    name: 'Millyz Professional Services',
    sector: 'Cleaning & Facility Care',
    concept: 'Circular M crest accented by effervescent cleanliness bubbles.',
    linkedProjectId: 'millyz-services',
  },
  {
    id: 'uchecyn-media',
    name: 'UcheCyn Entertainment & Media',
    sector: 'Broadcasting & Media',
    concept: 'Open play-button contour enclosing dual vertical audio bars.',
    linkedProjectId: 'uchecyn-media',
  },
  {
    id: '628-gadgets',
    name: '628 Gadgets',
    sector: 'Tech & Mobile Retail',
    concept: 'Overlapping shopping bag and smartphone forms with bold numeric type.',
    linkedProjectId: '628-gadgets',
  },
  {
    id: 'jehomes',
    name: "Je'Homes Nigeria",
    sector: 'Real Estate & Architecture',
    concept: 'Ascending skyline silhouette conveying upward property value.',
  },
  {
    id: 'tranz-express',
    name: 'Tranz Express Logistics',
    sector: 'Logistics & Courier',
    concept: 'Forward-leaning motion chevron signifying speed and precision.',
    linkedProjectId: 'tranz-express-identity',
  },
  {
    id: 'maobiplus',
    name: 'Maobiplus Tech Hub',
    sector: 'Tech & Cybersecurity',
    concept: 'Structured concentric M emblem representing digital connectivity.',
    linkedProjectId: 'maobiplus-tech-hub',
  },
  {
    id: 'lucky-craft',
    name: 'Lucky Craft Furnishing & Interior',
    sector: 'Interior Architecture',
    concept: 'Curved and angular planes balancing spatial harmony.',
    linkedProjectId: 'lucky-craft',
  },
  {
    id: 'fast-mundus',
    name: 'Fast Mundus',
    sector: 'Luxury Real Estate & Wealth',
    concept: 'Yin-Yang inspired interlocking F and M inside a global circle.',
    linkedProjectId: 'fast-mundus',
  },
  {
    id: 'jenny-spa',
    name: 'Jenny Spa Studio & Luxury Hair',
    sector: 'Beauty & Wellness',
    concept: 'Minimalist high-fashion JS monogram with refined stroke contrast.',
  },
  {
    id: 'house-of-cluxuries',
    name: 'House of C_Luxuries',
    sector: 'Luxury Fashion & Accessories',
    concept: 'Architectural framed H monogram tailored for upscale packaging.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'tranz-express-identity',
    title: 'Tranz Express Logistics LTD',
    client: 'Tranz Express Logistics Limited',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Logistics & Courier',
    year: '2025',
    featured: true,
    image: '/assets/aistudio/936246823_1003491636168133_4821219754108857251_n_25ebd2f2.jpg',
    crop: { leftPct: 0.09, topPct: 0.478, widthPct: 0.735, heightPct: 0.445 },
    summary:
      'A high-velocity visual identity built for a leading Enugu State logistics and parcel delivery company, engineered to communicate speed, dependability, and urban visibility.',
    conceptNotes:
      'The forward-moving chevron emblem captures package motion and directional precision. Paired with the bold Guton typeface, vibrant orange injects urgency and visibility on busy roads while deep purple anchors corporate trust.',
    outcome:
      'Rolled out across roadside billboards, dispatch rider boxes, tote bags, flyers, caps, and illuminated street signage.',
    typography: 'Guton (Regular to Black)',
    deliverables: ['Logo Mark', 'Color & Type System', 'Billboard & Rider Box Wrap', 'Apparel & Print'],
    palette: [
      { name: 'Signal Orange', hex: '#FB4803' },
      { name: 'Deep Indigo Purple', hex: '#302B49' },
      { name: 'Pure White', hex: '#FEFEFE' },
    ],
  },
  {
    id: 'uchecyn-media',
    title: 'UcheCyn Entertainment & Media',
    client: 'UcheCyn Entertainment & Media',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Broadcasting & Media',
    year: '2025',
    featured: true,
    image: '/assets/aistudio/932597305_29290914930529770_6873318212932417560_n_c8111024.jpg',
    crop: { leftPct: 0.122, topPct: 0.478, widthPct: 0.728, heightPct: 0.448 },
    summary:
      'A sleek, high-contrast entertainment and broadcasting identity built around creativity, innovation, and modern digital streaming.',
    conceptNotes:
      'The icon pairs a play-inspired geometric frame with dual vertical equalizer bars symbolizing audio production and live broadcast. Its open-loop contour reflects continuous creative growth.',
    outcome:
      'Deployed across glowing neon/acrylic signage, mobile streaming interfaces, business stationery, and studio merchandise.',
    typography: 'Roboto & Clean Geometric Sans',
    deliverables: ['Broadcast Emblem', 'Brand Color Spec', 'Storefront Signage', 'App & Merch Mockups'],
    palette: [
      { name: 'Vivid Crimson', hex: '#DC2626' },
      { name: 'Dark Red', hex: '#7F1D1D' },
      { name: 'Studio Black', hex: '#09090B' },
    ],
  },
  {
    id: 'fast-mundus',
    title: 'Fast Mundus Luxury Real Estate',
    client: 'Fast Mundus',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Real Estate & Wealth',
    year: '2025',
    featured: true,
    image: '/assets/aistudio/934386809_1504918428444127_1589772400183446147_n_bbc505e6.jpg',
    crop: { leftPct: 0.095, topPct: 0.518, widthPct: 0.748, heightPct: 0.405 },
    summary:
      'An authoritative luxury real estate and wealth-building brand identity crafted to communicate exclusivity, generational trust, and capital growth.',
    conceptNotes:
      'Inspired by the Yin-Yang principle, the interlocking F and M monogram sits within a complete circle representing global vision, balance, and continuity of wealth.',
    outcome:
      'Applied across architectural site hoardings, corporate building facades, safety helmets, investor lookbooks, and tote bags.',
    typography: 'Modern Geometric Display',
    deliverables: ['Monogram System', 'Architectural Hoardings', 'Field Safety Gear', 'Investor Collateral'],
    palette: [
      { name: 'Deep Forest Green', hex: '#063B2B' },
      { name: 'Champagne Gold', hex: '#EAB308' },
      { name: 'Warm Sand', hex: '#F3E8C8' },
    ],
  },
  {
    id: 'gratitude-grocery-mart',
    title: 'Gratitude Grocery Mart',
    client: 'Gratitude Grocery Mart',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Retail & Supermarket',
    year: '2025',
    image: '/assets/aistudio/938246149_1735709501455523_7366328213242469875_n_b21c8680.jpg',
    crop: { leftPct: 0.12, topPct: 0.448, widthPct: 0.625, heightPct: 0.50 },
    summary:
      'A welcoming, community-first retail supermarket identity designed to radiate freshness, everyday affordability, and effortless shopping.',
    conceptNotes:
      'A clever negative-space G monogram doubles as a rolling shopping cart. Fresh leaf green anchors organic produce quality while warm citrus orange injects neighborhood friendliness.',
    outcome:
      'Unified branding spanning delivery trucks, reusable shopper totes, store staff uniforms, aisle totems, and roadside pylon signs.',
    typography: 'Clean Modern Sans',
    deliverables: ['Cart-G Monogram', 'Fleet Truck Livery', 'Packaging & Bags', 'In-Store Wayfinding'],
    palette: [
      { name: 'Fresh Market Green', hex: '#14532D' },
      { name: 'Citrus Orange', hex: '#F97316' },
      { name: 'Crisp Off-White', hex: '#F8FAFC' },
    ],
  },
  {
    id: 'crave-home',
    title: 'Crave Home',
    client: 'Crave Home Foods',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Food & Catering',
    year: '2025',
    image: '/assets/aistudio/935397539_1101502952922097_9066884177011003947_n_1bed0f30.jpg',
    crop: { leftPct: 0.132, topPct: 0.365, widthPct: 0.688, heightPct: 0.556 },
    summary:
      'An appetizing, warm culinary brand identity celebrating home-cooked flavor, catering excellence, and joyful dining experiences.',
    conceptNotes:
      'A puffy chef toque crowns bold rounded display typography, with a serving cloche subtly tucked into the letter A to anchor the brand directly in hospitality and freshly prepared meals.',
    outcome:
      'Translated across thermal delivery bags, branded tableware, food boxes, kitchen aprons, and delivery van wraps.',
    typography: 'Rounded Display Wordmark',
    deliverables: ['Custom Wordmark', 'Takeout Packaging', 'Chef Apparel', 'Delivery Van Branding'],
    palette: [
      { name: 'Culinary Forest', hex: '#14532D' },
      { name: 'Saffron Yellow', hex: '#FACC15' },
      { name: 'Warm Cream', hex: '#FAF7F0' },
    ],
  },
  {
    id: '628-gadgets',
    title: '628 Gadgets',
    client: '628 Gadgets Store',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Consumer Electronics',
    year: '2025',
    image: '/assets/aistudio/939671236_1027177383762940_6538310599318228324_n_9a6a7d92.jpg',
    crop: { leftPct: 0.098, topPct: 0.493, widthPct: 0.75, heightPct: 0.45 },
    summary:
      'A bold, energetic retail identity for a modern smartphone, accessories, and consumer electronics destination.',
    conceptNotes:
      'Overlapping a tilted shopping bag with a smartphone silhouette creates an unmistakable fusion of commerce and tech. Safety orange sparks youthful energy against confident Persian indigo.',
    outcome:
      'Featured across multi-story building wraps, bus shelter lightboxes, branded merchandise, and digital social badges.',
    typography: 'Heavy Futuristic Block',
    deliverables: ['Fusion Icon & Wordmark', 'Outdoor Transit Ads', 'Building Wrap', 'Social Favicon Kit'],
    palette: [
      { name: 'Safety Orange', hex: '#FF5722' },
      { name: 'Persian Indigo', hex: '#2E1A7A' },
      { name: 'Clean White', hex: '#FFFFFF' },
    ],
  },
  {
    id: 'verbatimly',
    title: 'Verbatimly',
    client: 'Verbatimly AI',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'AI & SaaS Technology',
    year: '2025',
    image: '/assets/aistudio/935838726_1067709966342171_4499317604506595082_n_3cf40207.jpg',
    crop: { leftPct: 0.12, topPct: 0.415, widthPct: 0.67, heightPct: 0.535 },
    summary:
      'A precision-focused tech brand identity for an AI-powered platform converting audio and video speech into searchable, accurate text.',
    conceptNotes:
      'Soundwave bars live directly inside a crisp dialogue speech box, instantly communicating the product core: transforming spoken voice into written clarity.',
    outcome:
      'Implemented across iOS/Android app icons, illuminated office signage, textured business cards, street posters, and headwear.',
    typography: 'Clean Humanist Sans',
    deliverables: ['App Icon & Logotype', 'Business Stationery', 'Outdoor Posters', 'Merchandise'],
    palette: [
      { name: 'Electric Cobalt', hex: '#2563EB' },
      { name: 'Deep Slate', hex: '#0F172A' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
  },
  {
    id: 'maobiplus-tech-hub',
    title: 'Maobiplus Tech Hub',
    client: 'Maobiplus Tech Hub',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Cybersecurity & EdTech',
    year: '2025',
    image: '/assets/aistudio/934429278_1849017859749440_1253146842210947540_n_d0208e48.jpg',
    crop: { leftPct: 0.098, topPct: 0.53, widthPct: 0.764, heightPct: 0.408 },
    summary:
      'A forward-thinking visual system for a technology hub championing cybersecurity awareness, digital solutions, and practical tech literacy.',
    conceptNotes:
      'A continuous concentric letter M encased within a rounded squircle evokes digital circuits, protective shields, and structured engineering.',
    outcome:
      'Rolled out across mobile app suites, branded hoodies, laptop skins, caps, and textured print business cards.',
    typography: 'Structured Geometric Sans',
    deliverables: ['Circuit-M Mark', 'Color Palette Specs', 'Apparel & Merch', 'Digital App Icons'],
    palette: [
      { name: 'Cyber Navy', hex: '#001F54' },
      { name: 'Neon Mint Green', hex: '#63FF83' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
  },
  {
    id: 'millyz-services',
    title: 'Millyz Professional Services',
    client: 'Millz Professional Services',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Commercial Cleaning',
    year: '2025',
    image: '/assets/aistudio/935309780_2401402890675554_5065142756074006325_n_724601e9.jpg',
    crop: { leftPct: 0.142, topPct: 0.52, widthPct: 0.574, heightPct: 0.432 },
    summary:
      'A crisp, hygiene-driven brand identity for a residential and commercial cleaning service built around thoroughness and trust.',
    conceptNotes:
      'A bold circular M emblem surrounded by effervescent bubbles and sparkles instantly communicates spotless freshness. Trust blue pairs with energetic lime-green accents.',
    outcome:
      'Delivered with a complete Poppins typographic specification, staff ID lanyards, uniforms, and storefront blade signage.',
    typography: 'Poppins',
    deliverables: ['Emblem & Lockups', 'Typography Spec', 'Staff ID & Apparel', 'Storefront Sign'],
    palette: [
      { name: 'Trust Cobalt', hex: '#0029D0' },
      { name: 'Fresh Lime', hex: '#00FF00' },
      { name: 'Deep Navy', hex: '#001B6B' },
    ],
  },
  {
    id: 'lucky-craft',
    title: 'Lucky Craft Furnishing & Interior',
    client: 'Lucky Craft Furnishing & Interior',
    category: 'brand-identity',
    categoryLabel: 'Brand Identity',
    industry: 'Interior Architecture',
    year: '2025',
    image: '/assets/aistudio/933563242_3251847565010423_7963593612356754205_n_4885c2ec.jpg',
    crop: { leftPct: 0.075, topPct: 0.594, widthPct: 0.85, heightPct: 0.318 },
    summary:
      'A refined, architectural identity for an interior decoration studio transforming residential and commercial spaces into timeless environments.',
    conceptNotes:
      'Curved and angular planes intersect to mirror architectural geometry, bespoke furniture silhouettes, and spatial balance.',
    outcome:
      'Applied across debossed cotton business cards, brick-mounted blade signage, interior moodbooks, and matte black client gifts.',
    typography: 'Architectural Sans',
    deliverables: ['Geometric Monogram', 'Debossed Print Stationery', 'Blade Signage', 'Interior Lookbook'],
    palette: [
      { name: 'Espresso Charcoal', hex: '#1C1917' },
      { name: 'Warm Sandstone', hex: '#E7E5E4' },
      { name: 'Muted Taupe', hex: '#78716C' },
    ],
  },
  {
    id: 'so-clean-laundry',
    title: 'So Clean Laundry Campaign',
    client: 'So Clean Laundry (Ogudu, Lagos)',
    category: 'social-media',
    categoryLabel: 'Social Media Campaign',
    industry: 'Lifestyle & Laundry',
    year: '2025',
    image: '/assets/aistudio/938393955_1456137996678951_7674863877075001837_n_713e5293.jpg',
    crop: { leftPct: 0.092, topPct: 0.238, widthPct: 0.83, heightPct: 0.57 },
    summary:
      'A 6-part culturally resonant social media campaign designed for a Lagos laundry brand, turning everyday chore stress into relatable humor.',
    conceptNotes:
      'Built on electric cobalt blue and soap-bubble framing with high-contrast lime location footers, pairing relatable Nigerian Pidgin hooks with crisp before-and-after garment visuals.',
    outcome:
      'Created a unified 6-card Instagram & WhatsApp status series driving local pickup bookings in Ogudu, Lagos.',
    typography: 'Bold Headline Sans',
    deliverables: ['6-Part Social Carousel', 'Copy & Art Direction', 'Location Footer System'],
    palette: [
      { name: 'Cobalt Wash', hex: '#1D4ED8' },
      { name: 'Neon Lime', hex: '#4ADE80' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
  },
  {
    id: 'laurel-perfect-fit',
    title: 'Laurel Perfect Fit Lookbook',
    client: 'Laurel Perfect Fit',
    category: 'social-media',
    categoryLabel: 'Social Media Campaign',
    industry: 'Fashion & Apparel',
    year: '2025',
    image: '/assets/aistudio/935112894_1440760888078729_8491264746269884619_n_8c611108.jpg',
    crop: { leftPct: 0.088, topPct: 0.308, widthPct: 0.822, heightPct: 0.548 },
    summary:
      'An editorial fashion campaign series crafted for a menswear and womenswear boutique, balancing clean studio photography with bold burnt-orange accents.',
    conceptNotes:
      'Asymmetric curved orange shapes frame curated fashion silhouettes on warm cream backdrops, anchored by high-contrast black footer bars for brand consistency.',
    outcome:
      'Delivered 6 high-conversion campaign flyers tailored for seasonal drops and weekly wardrobe promotions.',
    typography: 'Editorial Serif & Clean Sans',
    deliverables: ['6 Fashion Promo Tiles', 'Editorial Framing', 'Call-to-Action Layouts'],
    palette: [
      { name: 'Burnt Tangerine', hex: '#EA580C' },
      { name: 'Studio Jet', hex: '#09090B' },
      { name: 'Soft Silk Cream', hex: '#FFF7ED' },
    ],
  },
  {
    id: 'dandatec-real-estate',
    title: 'Dandatec Real Estate Suite',
    client: 'Dandatec Real Estate & Group',
    category: 'social-media',
    categoryLabel: 'Social Media Campaign',
    industry: 'Property & Land Sales',
    year: '2025',
    image: '/assets/aistudio/936293780_1714213243547798_8209360285299167283_n_5560df6c.jpg',
    crop: { leftPct: 0.095, topPct: 0.296, widthPct: 0.835, heightPct: 0.45 },
    summary:
      'A multi-angle property marketing suite spanning estate launches, land allocation notices, seasonal greetings, and witty investor outreach.',
    conceptNotes:
      'Combines clean property photography, bold red conversion banners, and relatable storytelling hooks to attract diaspora and local land buyers in Enugu.',
    outcome:
      'Equipped the sales team with 6 cohesive social flyers for estate allocation events and recurring weekly engagement.',
    typography: 'Display Serif & Heavy Sans',
    deliverables: ['Event Launch Flyers', 'Investor Ad Creatives', 'Seasonal Brand Posts'],
    palette: [
      { name: 'Sky Trust Blue', hex: '#0284C7' },
      { name: 'Alert Crimson', hex: '#DC2626' },
      { name: 'Estate Emerald', hex: '#16A34A' },
    ],
  },
  {
    id: 'mimis-beauty',
    title: "Mimi's Beauty Social Campaign",
    client: "Mimi's Beauty Studio",
    category: 'social-media',
    categoryLabel: 'Social Media Campaign',
    industry: 'Beauty, Nails & Lashes',
    year: '2025',
    image: '/assets/aistudio/934408293_30698001943121986_5340496357856971331_n_73875210.jpg',
    crop: { leftPct: 0.075, topPct: 0.288, widthPct: 0.855, heightPct: 0.56 },
    summary:
      'A vibrant, feminine social media suite showcasing nail artistry, lash extensions, and luxury braiding services.',
    conceptNotes:
      'Radiant magenta-to-blush gradients frame close-up beauty photography, using crisp pill CTAs and clean service callouts while dark bottom bars ground contact URLs.',
    outcome:
      'Produced a 6-part visual grid that elevated salon bookings and unified the studio Instagram feed.',
    typography: 'Modern Chic Sans',
    deliverables: ['6 Beauty Grid Designs', 'Service Highlight Graphics', 'Booking Promo Cards'],
    palette: [
      { name: 'Rose Magenta', hex: '#DB2777' },
      { name: 'Blush Silk', hex: '#FDF2F8' },
      { name: 'Obsidian Bar', hex: '#18181B' },
    ],
  },
  {
    id: 'tranz-express-social',
    title: 'Tranz Express Social Suite',
    client: 'Tranz Express Logistics Ltd',
    category: 'social-media',
    categoryLabel: 'Social Media Campaign',
    industry: 'Logistics & Courier',
    year: '2025',
    image: '/assets/aistudio/932091838_4605142739773539_7373373703567403227_n_301025d3.jpg',
    crop: { leftPct: 0.08, topPct: 0.335, widthPct: 0.84, heightPct: 0.462 },
    summary:
      'A 6-piece digital campaign extending the Tranz Express brand identity into street-smart, high-conversion social ads across Enugu.',
    conceptNotes:
      'Pairs authentic rider photography with bold Enugu-centric copy ("Sharp Sharp Delivery, No Stories!", "Ndi Enugu") and consistent orange booking bars.',
    outcome:
      'Provided an always-on social media kit highlighting speed, route mastery, and effortless doorstep pickup.',
    typography: 'Guton & Clean Condensed Sans',
    deliverables: ['6 Campaign Creatives', 'Rider Photography Art Direction', 'Booking Footer Strip'],
    palette: [
      { name: 'Signal Orange', hex: '#FB4803' },
      { name: 'Charcoal Slate', hex: '#18181B' },
      { name: 'Sky Horizon', hex: '#E0F2FE' },
    ],
  },
  {
    id: 'gratitude-grocery-social',
    title: 'Gratitude Grocery Social Suite',
    client: 'Gratitude Grocery Mart',
    category: 'social-media',
    categoryLabel: 'Social Media Campaign',
    industry: 'Retail & Supermarket',
    year: '2025',
    image: '/assets/aistudio/934052780_1161756772934257_2722166899845274136_n_9691e76c.jpg',
    crop: { leftPct: 0.08, topPct: 0.288, widthPct: 0.835, heightPct: 0.56 },
    summary:
      'A fresh, appetite-appealing 6-part social media campaign promoting weekly restocks, budget-friendly baskets, and online grocery ordering.',
    conceptNotes:
      'Crisp product cutouts of overflowing green shopping baskets and itemized receipt graphics reinforce value, variety, and affordability.',
    outcome:
      'Created a cohesive 6-tile digital ad grid driving both walk-in supermarket traffic and online cart orders.',
    typography: 'Friendly Bold Sans',
    deliverables: ['6 Retail Social Ads', 'Product Basket Compositing', 'Promo Receipt Graphics'],
    palette: [
      { name: 'Market Green', hex: '#15803D' },
      { name: 'Citrus Orange', hex: '#EA580C' },
      { name: 'Clean White', hex: '#FFFFFF' },
    ],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-1',
    quote:
      'I love your design. It captures everything I envisioned. Just a little adjustment needed. Thank you!',
    context: 'Music Cover Art Commission',
    timestamp: '7:33 AM',
    projectType: 'Cover & Visual Identity',
  },
  {
    id: 'review-2',
    quote: "Really awesome. You've done well. Thank you so much.",
    context: 'Brand Design Delivery',
    timestamp: '4:31 PM',
    projectType: 'Brand & Campaign Visuals',
  },
  {
    id: 'review-3',
    quote: "You've done well Becky. Kudos to you!",
    context: 'Cover Art Revision Approval',
    timestamp: '2:52 PM',
    projectType: 'Artwork & Release Kit',
  },
  {
    id: 'review-4',
    quote: 'This is beautiful. This is good, well done Ma!',
    context: 'Client Approval Thread',
    timestamp: '5:15 PM',
    projectType: 'Social & Marketing Flyer',
  },
];
