export type AppCategory = 'productivity' | 'security' | 'creative' | 'ai-legal';
export type PlatformFamily = 'apple' | 'windows' | 'android';
export type ReleaseStatus = 'live' | 'review' | 'prerelease';

export interface ScreenshotItem {
  src: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait';
  title: string;
  caption: string;
}

export interface DirectCheckoutOption {
  provider: 'gumroad';
  url: string;
  label: string;
  platform: string;
  price: string;
  sublabel: string;
}

export interface StoreLink {
  label: string;
  url: string;
  platform: string;
  primary?: boolean;
  live?: boolean;
}

export interface PricingTier {
  name: string;
  price: string;
  cadence: string;
  note?: string;
  recommended?: boolean;
}

export interface FeatureCard {
  eyebrow: string;
  title: string;
  description: string;
  span: 'wide' | 'narrow';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AppProduct {
  slug: string;
  name: string;
  shortName: string;
  category: AppCategory;
  categoryLabel: string;
  status: ReleaseStatus;
  statusBadge: string;
  statusDetail: string;
  accent: string;
  icon: string;
  platforms: string[];
  platformFamilies: PlatformFamily[];
  tagline: string;
  summary: string;
  overview: string;
  supportEmail: string;
  appStoreId?: string;
  appStoreUrl?: string;
  trialLabel: string;
  pricingSummary: string;
  pricingTable: {
    monthly: string;
    annualOrTerm: string;
    lifetime: string;
  };
  pricingTiers: PricingTier[];
  hasLifetime: boolean;
  isFree?: boolean;
  directCheckouts?: DirectCheckoutOption[];
  storeLinks: StoreLink[];
  screenshots: ScreenshotItem[];
  features: FeatureCard[];
  architecture: { label: string; value: string }[];
  faq: FaqItem[];
  legacySiteUrl?: string;
  privacyUrl: string;
  compareUrl?: string;
  extraUrl?: { label: string; url: string };
  schemaCategory: string;
  schemaOffers: { name: string; price: string; currency: string }[];
}

export interface StudioEmail {
  address: string;
  title: string;
  description: string;
  primary?: boolean;
}

export const STUDIO_EMAILS: StudioEmail[] = [
  {
    address: 'support@nativecraftapps.com',
    title: 'Customer & Technical Support',
    description: 'Troubleshooting, StoreKit or Gumroad license restoration, receipts, and feature feedback directly with the developer.',
    primary: true,
  },
  {
    address: 'hello@nativecraftapps.com',
    title: 'General Inquiries & Press',
    description: 'Studio inquiries, review codes, press kits, and collaboration requests.',
  },
  {
    address: 'privacy@nativecraftapps.com',
    title: 'Privacy, GDPR & Security',
    description: 'Data-protection questions, GDPR inquiries, and responsible security vulnerability disclosures.',
  },
  {
    address: 'legal@nativecraftapps.com',
    title: 'Legal, EULA & EU GPSR',
    description: 'Commercial licensing, Apple Standard EULA, and EU General Product Safety Regulation (2023/988) notices.',
  },
];

export const STUDIO_SOCIALS = [
  { label: 'YouTube', url: 'https://www.youtube.com/@PettoCompanion' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@petto.companion' },
  { label: 'Instagram', url: 'https://www.instagram.com/rares.cristea/' },
  { label: 'X / Twitter', url: 'https://x.com/cristea_rares' },
  { label: 'Bluesky', url: 'https://bsky.app/profile/rares-cristea.bsky.social' },
  { label: 'Gumroad Store', url: 'https://rarescristea6.gumroad.com/' },
  { label: 'Product Hunt', url: 'https://www.producthunt.com/products/petto-companion' },
];

export const APPS: AppProduct[] = [
  {
    slug: 'petto-companion',
    name: 'Petto Companion',
    shortName: 'Petto Companion',
    category: 'creative',
    categoryLabel: 'Creative & 3D',
    status: 'review',
    statusBadge: 'Direct Live',
    statusDetail: 'Live Direct on Gumroad, Microsoft Store & Google Play · Apple App Store in Review',
    accent: '#D45B3E',
    icon: '/media/petto-companion/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'watchOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: '96 photorealistic 3D companions that live right over your desktop and mobile workspace.',
    summary: '96 3D animals across 12 species, 2,129 alpha-rendered clips, 576 3D costume scenes, Ask Petto on-device AI, Daily Hub, Animated GIF Studio, Widgets & 3-Pet Squad.',
    overview: 'Petto Companion brings 96 photorealistic 3D companions onto Mac, Windows, iPhone, iPad, Apple Watch, and Android. Every animation renders natively with hardware-accelerated HEVC Alpha compositing and zero keystroke logging—now featuring Ask Petto on-device AI, Daily Hub, Animated GIF Studio, Custom Sticker Packs, Home/Lock Screen Widgets, Pomodoro focus rituals, and OLED Nightstand mode.',
    supportEmail: 'petto@nativecraftapps.com',
    appStoreId: '6843961651',
    appStoreUrl: 'https://apps.apple.com/app/id6843961651',
    trialLabel: '3-Day Free Trial',
    pricingSummary: 'From $2.99/mo · $29.99 Lifetime',
    pricingTable: {
      monthly: '$2.99 / mo',
      annualOrTerm: '$14.99 / yr',
      lifetime: '$29.99 one-time',
    },
    pricingTiers: [
      { name: 'Monthly', price: '$2.99', cadence: 'per month', note: '3-day free trial · Cancel anytime' },
      { name: 'Yearly', price: '$14.99', cadence: 'per year', note: 'Save 58% · 3-day free trial' },
      {
        name: 'Lifetime Direct',
        price: '$29.99',
        cadence: 'one-time',
        note: 'Own forever · Direct macOS/Win/Android checkout via Gumroad or App Store',
        recommended: true,
      },
    ],
    hasLifetime: true,
    directCheckouts: [
      {
        provider: 'gumroad',
        url: 'https://rarescristea6.gumroad.com/l/petto-companion-macos',
        label: 'Buy macOS Lifetime ($29.99)',
        platform: 'macOS (Universal DMG)',
        price: '$29.99',
        sublabel: 'Apple Notarized · Up to 3 Macs · Offline 2,129 Clips',
      },
      {
        provider: 'gumroad',
        url: 'https://rarescristea6.gumroad.com/l/petto-companion-windows',
        label: 'Buy Windows Lifetime ($29.99)',
        platform: 'Windows 10 / 11',
        price: '$29.99',
        sublabel: 'Full 2,129-Clip Offline Edition · Up to 3 PCs',
      },
      {
        provider: 'gumroad',
        url: 'https://rarescristea6.gumroad.com/l/petto-companion-android',
        label: 'Buy Android Lifetime ($29.99)',
        platform: 'Android (Direct APK)',
        price: '$29.99',
        sublabel: 'Signed Universal APK · Up to 3 Devices',
      },
    ],
    storeLinks: [
      { label: 'Microsoft Store (Windows)', url: 'https://apps.microsoft.com/detail/9N8SPV1S7ZLQ', platform: 'Windows', live: true },
      { label: 'Google Play (Android)', url: 'https://play.google.com/store/apps/details?id=ro.petto.app', platform: 'Android', live: true },
      { label: 'Apple App Store (In Review)', url: 'https://apps.apple.com/app/id6843961651', platform: 'macOS · iOS · iPadOS', live: false },
    ],
    screenshots: [
      {
        src: '/media/petto-companion/01-studio-light.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Desktop Studio — 96 Photorealistic Companions',
        caption: 'Browse 12 species across Young & Adult stages with Classic Cozy and Fierce Tactical personalities.',
      },
      {
        src: '/media/petto-companion/02-studio-fierce-dark.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Dark Studio — Fierce Collection & 576 3D Costumes',
        caption: 'Switch outfits, props, and mood reactions instantly with native Metal/HEVC alpha playback.',
      },
      {
        src: '/media/petto-companion/03-desktop-floating.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Floating Over Your Real Workspace',
        caption: 'Companions float cleanly above code editors, browsers, and design tools with quick focus controls.',
      },
      {
        src: '/media/petto-companion/04-iphone-stage.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: 'iPhone & iPad 3D Companion Stage',
        caption: 'Full companion studio, OLED nightstand mode, and interactive focus timers on mobile.',
      },
    ],
    features: [
      {
        eyebrow: '01 / 96 3D COMPANIONS · 12 SPECIES',
        title: '2,129 photorealistic alpha clips & 576 3D costumes',
        description: 'Choose from Stoat, Wolf, Golden Leopard, Tiger, Fox, Black Panther, Bear, Snow Leopard, German Shepherd, Golden Retriever, Welsh Corgi, and Carpathian Shepherd across Young & Adult stages in Classic Cozy and Fierce collections.',
        span: 'wide',
      },
      {
        eyebrow: '02 / 3-PET DESKTOP SQUAD & WIDGETS',
        title: 'Favorites, Surprise Me & Home/Lock Screen Widgets',
        description: 'Pin up to 3 companions on screen together, save favorite outfits in one click, roll a fresh random squad, or keep your companion on Home/Lock Screen Widgets and Apple Watch.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / ASK PETTO AI, DAILY HUB & GIF STUDIO',
        title: 'On-device AI assistant, Pomodoro & Animated GIF Studio',
        description: 'Pair Pomodoro focus sessions and OLED nightstand mode with Ask Petto on-device AI, Daily Hub routines, Animated GIF Studio, and Custom Sticker Packs.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / ZERO-KEYLOGGING ARCHITECTURE',
        title: '100% local & private by engineering design',
        description: 'Zero keystroke logging, zero screen capture, zero ad SDKs. Optional frontmost-app awareness reads only the active bundle name locally.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Rendering', value: 'Hardware HEVC Alpha & Native GPU Compositing' },
      { label: 'Catalog', value: '96 Companions · 2,129 Clips · 576 3D Costumes' },
      { label: 'Privacy', value: '100% On-Device · Zero Keylogging · Zero Ads' },
      { label: 'Checkout', value: 'Direct Gumroad Overlay (Mac/Win/Android) + Official Stores' },
    ],
    faq: [
      {
        question: 'Can I buy Petto Companion directly on nativecraftapps.com?',
        answer: 'Yes. The macOS Universal DMG, Windows 10/11, and Android APK Lifetime licenses ($29.99 one-time, up to 3 devices) open right inside this page via Gumroad Overlay Checkout with instant delivery. iPhone and iPad editions are distributed exclusively through the Apple App Store.',
      },
      {
        question: 'Does Petto Companion monitor my keyboard or screen content?',
        answer: 'Never. Petto never requests accessibility keystroke monitoring or screen recording permissions and sends zero analytics data off your device.',
      },
      {
        question: 'Are all 96 companions included offline?',
        answer: 'Yes. Direct desktop and mobile editions include the full 2,129-clip catalog for smooth offline playback without mandatory cloud streaming.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/petto-companion/',
    privacyUrl: 'https://nativecraftapps.com/petto-companion/privacy.html',
    extraUrl: { label: 'All Download Links & Social Hub', url: 'https://nativecraftapps.com/petto-companion/links.html' },
    schemaCategory: 'LifestyleApplication',
    schemaOffers: [
      { name: 'Petto Companion Monthly', price: '2.99', currency: 'USD' },
      { name: 'Petto Companion Yearly', price: '14.99', currency: 'USD' },
      { name: 'Petto Companion Lifetime', price: '29.99', currency: 'USD' },
    ],
  },
  {
    slug: 'petto-stickers',
    name: 'Petto Stickers — 3D Pets',
    shortName: 'Petto Stickers',
    category: 'creative',
    categoryLabel: 'Creative & 3D',
    status: 'live',
    statusBadge: 'Live · Free',
    statusDetail: 'Live Free on the Apple App Store (iOS & iPadOS) · Plus Free WhatsApp, Telegram & Signal Packs',
    accent: '#D45B3E',
    icon: '/media/petto-stickers/icon.webp',
    platforms: ['iOS', 'iPadOS', 'Apple Messages', 'WhatsApp', 'Telegram', 'Signal'],
    platformFamilies: ['apple', 'android'],
    tagline: '30 expressive animated and static 3D pet stickers—free for Messages, 1-Tap WhatsApp, Telegram & Signal.',
    summary: '12 animated transparent 3D video stickers + 18 crisp static PNG reactions with optical auto-crop framing and a unified 1-tap Messages, WhatsApp & Telegram hub.',
    overview: 'Petto Stickers brings the studio’s 3D animal cast directly into everyday chats. Download free on the Apple App Store for iPhone, iPad, and Apple Messages—or install free animated packs on Telegram, Signal, and WhatsApp immediately with zero ads and zero subscription nags.',
    supportEmail: 'petto@nativecraftapps.com',
    appStoreId: '6852424773',
    appStoreUrl: 'https://apps.apple.com/app/petto-stickers-3d-pets/id6852424773',
    trialLabel: '100% Free Forever',
    pricingSummary: 'Free forever',
    pricingTable: {
      monthly: 'Free',
      annualOrTerm: 'Free',
      lifetime: '100% Free',
    },
    pricingTiers: [
      {
        name: 'Petto Stickers Pack',
        price: '$0',
        cadence: 'free forever',
        note: '30 3D stickers (12 animated + 18 static) · Messages, WhatsApp, Telegram & Signal',
        recommended: true,
      },
      {
        name: 'Creator Emotes Pack (Optional)',
        price: '$7.99',
        cadence: 'one-time',
        note: '48 transparent animated & static files for Twitch, Discord & Slack via Gumroad Overlay',
      },
    ],
    hasLifetime: false,
    isFree: true,
    directCheckouts: [
      {
        provider: 'gumroad',
        url: 'https://rarescristea6.gumroad.com/l/petto-3d-animated-emotes',
        label: 'Buy Creator Emotes Pack ($7.99)',
        platform: 'Twitch · Discord · Slack',
        price: '$7.99',
        sublabel: '48 Transparent 3D Files · Commercial Creator License',
      },
    ],
    storeLinks: [
      { label: 'Download Free on App Store', url: 'https://apps.apple.com/app/petto-stickers-3d-pets/id6852424773', platform: 'iOS · iPadOS · iMessage', primary: true, live: true },
      { label: 'Add Free to Telegram', url: 'https://t.me/addstickers/PettoCompanion', platform: 'Telegram', live: true },
      { label: 'Free WhatsApp Sticker Pack', url: 'https://nativecraftapps.com/petto-companion/whatsapp-stickers.html', platform: 'WhatsApp', live: true },
      {
        label: 'Add Free to Signal',
        url: 'https://signal.art/addstickers/#pack_id=0e56ba7486a2dea9751fdf2dcc6f2139&pack_key=b630cd405d27ed58b5af2e38638f023f58016da6187dae922aa14d002d3aa11b',
        platform: 'Signal',
        live: true,
      },
    ],
    screenshots: [
      {
        src: '/media/petto-stickers/00-iphone-1tap-hub-light.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: '1-Tap Messaging Hub — Light Mode (v1.0.1)',
        caption: 'Open Apple Messages, export to WhatsApp in 1 tap, or add the Telegram pack — with optical auto-crop framing on every 3D pet.',
      },
      {
        src: '/media/petto-stickers/00-ipad-1tap-hub-dark.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'iPad Full Grid & 1-Tap Hub — Dark Mode (v1.0.1)',
        caption: 'Browse all 30 animated and static 3D companions with instant copy, share, and 1-tap messaging pack export.',
      },
      {
        src: '/media/petto-stickers/01-messages-drawer.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: 'Apple Messages Native Drawer',
        caption: 'Peel and stick animated 3D pets directly onto message bubbles in iOS and iPadOS.',
      },
      {
        src: '/media/petto-stickers/02-animated-companions.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: '12 Animated 3D Characters',
        caption: 'Transparent WebP & GIF loops tuned for crisp legibility on both light and dark chat backgrounds.',
      },
      {
        src: '/media/petto-stickers/03-dark-static-pack.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: 'Dark Mode & 18 Static Reactions',
        caption: 'Complete static reaction grid alongside one-tap export hubs for WhatsApp and Telegram.',
      },
      {
        src: '/media/petto-stickers/04-ipad-pack.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'iPad Full-Grid Preview',
        caption: 'Full-resolution preview stage optimized for iPad displays and Dynamic Type accessibility.',
      },
    ],
    features: [
      {
        eyebrow: '01 / 30 TRANSPARENT 3D STICKERS',
        title: '12 animated loops + 18 crisp static expressions',
        description: 'Every sticker is alpha-trimmed and optically framed so characters stay crisp on Light and Dark chat wallpapers.',
        span: 'wide',
      },
      {
        eyebrow: '02 / 1-TAP MULTI-MESSENGER',
        title: 'Messages, WhatsApp, Telegram & Signal',
        description: 'One-tap Telegram and Signal links, native WhatsApp stickerPack import, and a dedicated Apple Messages app extension.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / ZERO ADS & ZERO PAYWALLS',
        title: 'Genuinely free without third-party sticker apps',
        description: 'No ad banners, no account sign-in, and no paid third-party importer subscriptions required.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / OPTIONAL CREATOR EMOTES',
        title: 'Commercial 48-file Twitch, Discord & Slack bundle',
        description: 'Streamers and communities can grab the extended 48-file transparent pack via instant Gumroad Overlay Checkout.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Formats', value: 'Animated GIF · Animated WebP · APNG · 512px PNG' },
      { label: 'Platforms', value: 'Apple Messages · WhatsApp · Telegram · Signal' },
      { label: 'Privacy', value: 'Zero Account · Zero Tracking · Zero Ads' },
      { label: 'Price', value: '100% Free Forever (Optional $7.99 Creator Emotes)' },
    ],
    faq: [
      {
        question: 'Are Petto Stickers really 100% free?',
        answer: 'Yes. All 30 stickers (12 animated + 18 static) are completely free with zero ads, zero subscriptions, and zero tracking.',
      },
      {
        question: 'How do I install the pack on WhatsApp or Telegram right now?',
        answer: 'Tap "Add Free to Telegram" or "Add Free to Signal" for instant 1-tap installation, or open the Free WhatsApp Sticker Pack page for direct animated WebP download.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/petto-companion/whatsapp-stickers.html',
    privacyUrl: 'https://nativecraftapps.com/petto-companion/privacy.html',
    schemaCategory: 'LifestyleApplication',
    schemaOffers: [{ name: 'Petto Stickers Free Pack', price: '0.00', currency: 'USD' }],
  },
  {
    slug: 'unacleaner',
    name: 'UnaCleaner',
    shortName: 'UnaCleaner',
    category: 'productivity',
    categoryLabel: 'Productivity & System',
    status: 'live',
    statusBadge: 'Live on App Store',
    statusDetail: 'Live on Apple App Store (macOS 1.1 & iOS 1.1)',
    accent: '#1D9BF0',
    icon: '/media/unacleaner/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'Reclaim gigabytes in seconds—natively, privately, and without background bloat.',
    summary: 'Apple Silicon & iPhone Duo Dual-Screen Cockpit storage optimizer: 22-category junk cleaner, Vision AI Best Shot & Swipe-to-Clean, HEVC video compressor & smart contacts merge.',
    overview: 'UnaCleaner is a native system, storage, and media optimizer built in Swift 6 and SwiftUI for Mac, iPhone, iPhone Duo, and iPad. Clean 22 categories of system and developer junk, declutter photos with Vision AI Best Shot and Swipe-to-Clean decks, compress heavy videos with HEVC, merge duplicate contacts with VCF backup, and enjoy a native iPhone Duo Dual-Screen Cockpit—100% on-device inside Apple App Sandbox.',
    supportEmail: 'unacleaner@nativecraftapps.com',
    appStoreId: '6826772783',
    appStoreUrl: 'https://apps.apple.com/app/id6826772783?ct=nativecraft-detail&mt=8',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$19.99/yr · $44.99 Lifetime',
    pricingTable: {
      monthly: '—',
      annualOrTerm: '$19.99 / yr',
      lifetime: '$44.99 one-time',
    },
    pricingTiers: [
      { name: 'Annual Plan', price: '$19.99', cadence: 'per year', note: '3-day free trial · Universal Apple license' },
      {
        name: 'Lifetime License',
        price: '$44.99',
        cadence: 'one-time',
        note: 'Pay once, own forever across Mac, iPhone & iPad',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'Download on App Store', url: 'https://apps.apple.com/app/id6826772783?ct=nativecraft-detail&mt=8', platform: 'macOS · iOS · iPadOS', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/unacleaner/01-system-optimizer.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'One-Click Native System Optimizer',
        caption: 'Audit user caches, logs, build artifacts, and reclaimable gigabytes cleanly inside the macOS App Sandbox.',
      },
      {
        src: '/media/unacleaner/02-disk-visualizer.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Interactive Space Lens & Disk Visualizer',
        caption: 'Pinpoint oversized folders, forgotten downloads, and multi-gigabyte media archives visually.',
      },
      {
        src: '/media/unacleaner/03-md5-engine.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Accelerated MD5 Duplicate & Photo Audit',
        caption: 'Verify exact file duplicates by cryptographic hash before deleting a single byte.',
      },
      {
        src: '/media/unacleaner/04-menubar-telemetry.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Real-Time Menu Bar Telemetry',
        caption: 'Monitor CPU load, memory pressure, disk headroom, and thermal posture directly from your menu bar.',
      },
    ],
    features: [
      {
        eyebrow: '01 / IPHONE DUO DUAL-SCREEN COCKPIT',
        title: 'Native 50/50 Book, Wide Book & Tabletop/Tent Modes',
        description: 'Engineered with a zero-straddle 24pt Hinge Safe Gutter and Cover Continuity: navigate Cleanup, Protection, Performance, and Files on the left while inspecting live results on the right.',
        span: 'wide',
      },
      {
        eyebrow: '02 / VISION AI BEST SHOT & HEVC COMPRESSOR',
        title: 'Swipe-to-Clean photo deck & in-place video shrink',
        description: 'Detect duplicate, blurry, and burst photos locally with Apple Vision AI, shrink oversized videos and Live Photos via hardware HEVC, and reclaim gigabytes with zero cloud uploads.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / 22-CATEGORY JUNK & CONTACTS FUSION',
        title: 'Space Lens disk map, MD5 hashes & Union-Find contacts merge',
        description: 'Audit 22 cache/log/Xcode junk categories, verify exact duplicate files by MD5 hash, and merge duplicate contacts safely with automatic VCF backup.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / SANDBOXED & PRIVATE',
        title: 'Strict Apple App Sandbox · Live menu bar telemetry',
        description: 'Zero kernel extensions, zero background bloat, and zero third-party trackers—with universal macOS, iOS, iPhone Duo, and iPadOS StoreKit 2 licensing.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Core Engine', value: 'Swift 6 · Apple Vision AI · HEVC & MD5 Engines' },
      { label: 'Dual-Screen', value: 'iPhone Duo 50/50 Book, Wide Book & Tent Modes' },
      { label: 'Privacy', value: 'Strict App Sandbox · 100% On-Device · Zero Telemetry' },
      { label: 'App Store', value: 'Live Universal App (ID 6826772783)' },
    ],
    faq: [
      {
        question: 'Does UnaCleaner install background daemons or kernel extensions?',
        answer: 'No. UnaCleaner is distributed through the Mac App Store inside the strict macOS App Sandbox with zero kernel extensions or intrusive background bloat.',
      },
      {
        question: 'Does one purchase cover both Mac and iPhone/iPad?',
        answer: 'Yes. Both the Annual Plan ($19.99/yr) and Lifetime License ($44.99 one-time) are universal Apple StoreKit 2 purchases linked to your Apple Account.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/unacleaner-public/',
    privacyUrl: 'https://nativecraftapps.com/unacleaner-public/privacy.html',
    compareUrl: 'https://nativecraftapps.com/unacleaner-public/compare.html',
    schemaCategory: 'UtilitiesApplication',
    schemaOffers: [
      { name: 'UnaCleaner Annual Plan', price: '19.99', currency: 'USD' },
      { name: 'UnaCleaner Lifetime License', price: '44.99', currency: 'USD' },
    ],
  },
  {
    slug: 'vaultgenie',
    name: 'VaultGenie',
    shortName: 'VaultGenie',
    category: 'security',
    categoryLabel: 'Security & Privacy',
    status: 'live',
    statusBadge: 'Live on App Store',
    statusDetail: 'Live on Apple App Store (macOS 1.0.2 & iOS 1.0.2)',
    accent: '#1B8755',
    icon: '/media/vaultgenie/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'Your passwords, 2FA codes, SSH/PGP keys, documents, and receipts—locked exclusively on your hardware.',
    summary: 'Zero-knowledge vault with 64 MiB Argon2id + AES-256-GCM, Keychain biometrics, SSH Git signing, Duress Decoy Mode, iPhone Duo Book/Tent modes & Vision Receipt OCR.',
    overview: 'VaultGenie combines an offline-first Zero-Knowledge Password Manager, Live 2FA (TOTP/HOTP) Authenticator, Encrypted Document Vault, SSH Git Signing & PGP Key Manager, Duress Decoy Mode, and On-Device Apple Vision Receipt & Subscription Auditor—crafted natively for Mac, iPhone, iPhone Duo, and iPad.',
    supportEmail: 'vaultgenie@nativecraftapps.com',
    appStoreId: '6821668172',
    appStoreUrl: 'https://apps.apple.com/app/id6821668172?ct=nativecraft-detail&mt=8',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$7.99/mo · $59.99/yr · $149.99 Lifetime',
    pricingTable: {
      monthly: '$7.99 / mo',
      annualOrTerm: '$59.99 / yr',
      lifetime: '$149.99 one-time',
    },
    pricingTiers: [
      { name: 'Monthly', price: '$7.99', cadence: 'per month', note: '3-day free trial · Cancel anytime' },
      { name: 'Yearly', price: '$59.99', cadence: 'per year', note: 'Save 37% · Full cross-device Apple sync' },
      {
        name: 'Lifetime Pass',
        price: '$149.99',
        cadence: 'one-time',
        note: 'Zero recurring security tax—own your vault forever',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'Download on App Store', url: 'https://apps.apple.com/app/id6821668172?ct=nativecraft-detail&mt=8', platform: 'macOS · iOS', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/vaultgenie/01-vault-dashboard.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Zero-Knowledge Credentials Dashboard',
        caption: 'Instant search across logins, FIDO2 passkeys, SSH/PGP keys, and security health indicators.',
      },
      {
        src: '/media/vaultgenie/02-totp-radar.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Live Radar 2FA / TOTP Authenticator',
        caption: 'Built-in rotating 2FA codes with visual countdown rings and instant one-click copy.',
      },
      {
        src: '/media/vaultgenie/03-encrypted-docs.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Encrypted Documents & Identity Vault',
        caption: 'Store passports, recovery kits, contracts, and private keys encrypted at rest with AES-GCM.',
      },
      {
        src: '/media/vaultgenie/04-ai-finance.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'On-Device Financial & Subscription Audit',
        caption: 'Track recurring renewals and financial vaults privately on your own hardware without bank aggregators.',
      },
    ],
    features: [
      {
        eyebrow: '01 / HARDENED ZERO-KNOWLEDGE CRYPTO',
        title: '64 MiB Argon2id, AES-256-GCM & memset_s key wiping',
        description: 'Keys derive locally (64 MiB Argon2id, 3 iterations, 4 lanes) with biometric domain-state pinning, unmanaged memory zeroed via memset_s on lock/sleep, and 45-second concealed clipboard auto-clear.',
        span: 'wide',
      },
      {
        eyebrow: '02 / 2FA, SSH GIT SIGNING & DURESS DECOY',
        title: 'TOTP/HOTP radar, PGP keys & Duress Decoy Mode',
        description: 'Rotating live 2FA codes, FIDO2 passkeys, developer SSH Git signing and PGP key vaulting, plus a silent Duress Decoy vault mode.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / VISION RECEIPT OCR & IPHONE DUO',
        title: 'Offline receipt auditing & Book/Tent Mode layouts',
        description: 'Scan and audit receipts and recurring subscriptions 100% locally using Apple Vision OCR, with adaptive iPhone Duo Book & Tent Mode support.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / LIFETIME OWNERSHIP OPTION',
        title: 'Never lose access to your vault over a subscription',
        description: 'Choose monthly, yearly, or a permanent one-time Lifetime Pass with full offline export portability and zero vendor lock-in.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Encryption', value: '64 MiB Argon2id KDF · AES-256-GCM · memset_s Wiping' },
      { label: 'Hardware Lock', value: 'Keychain · Touch ID/Face ID Domain-State Pinning' },
      { label: 'Developer & OCR', value: 'TOTP/HOTP · SSH Git Signing · PGP · Vision Receipt OCR' },
      { label: 'App Store', value: 'Live Universal App (ID 6821668172 · iPhone Duo Ready)' },
    ],
    faq: [
      {
        question: 'Can NativeCraft Apps see or reset my VaultGenie master password?',
        answer: 'No. VaultGenie is strictly zero-knowledge: encryption happens exclusively on your device, and we have zero access to your vault contents or master key.',
      },
      {
        question: 'Does VaultGenie support 2FA TOTP codes and Passkeys?',
        answer: 'Yes. VaultGenie includes a live TOTP/HOTP authenticator, FIDO2 passkeys, encrypted document storage, and secure SSH/PGP key management.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/vaultgenie/',
    privacyUrl: 'https://nativecraftapps.com/vaultgenie/privacy.html',
    compareUrl: 'https://nativecraftapps.com/vaultgenie/compare.html',
    schemaCategory: 'SecurityApplication',
    schemaOffers: [
      { name: 'VaultGenie Monthly', price: '7.99', currency: 'USD' },
      { name: 'VaultGenie Yearly', price: '59.99', currency: 'USD' },
      { name: 'VaultGenie Lifetime Pass', price: '149.99', currency: 'USD' },
    ],
  },
  {
    slug: 'uniloops',
    name: 'Uniloops',
    shortName: 'Uniloops',
    category: 'productivity',
    categoryLabel: 'Productivity & Sync',
    status: 'live',
    statusBadge: 'Live · iOS',
    statusDetail: 'Live on iOS App Store (1.0.0) · macOS & Build 17 Pipelines v2 in Review',
    accent: '#2563EB',
    icon: '/media/uniloops/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'Encrypted P2P transfers, Interactive Pipelines v2, Live Window Streaming & Deck across all your devices.',
    summary: 'End-to-end encrypted P2P (Ed25519 + X25519 SIGMA + ChaCha20-Poly1305) uniting Interactive Pipelines v2, Live Single-Window Streaming, 64 GiB resumable transfers, Two-Way Folder Sync & opt-in E2EE Relay.',
    overview: 'Uniloops links your Mac, iPhone, iPad, Windows PC, and Android devices over authenticated end-to-end encrypted P2P—zero accounts and zero mandatory cloud servers. Build multi-step Interactive Pipelines v2 with on-device media transforms and Face ID approval gates, stream any Mac window with 48 kHz AAC audio, move up to 64 GiB with SHA-256 verified resume, mirror folders two-way, or toggle the optional zero-knowledge E2EE WAN Relay when off-LAN.',
    supportEmail: 'uniloop@nativecraftapps.com',
    appStoreId: '6839615198',
    appStoreUrl: 'https://apps.apple.com/app/id6839615198?ct=nativecraft-detail&mt=8',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$4.99/mo · $34.99/yr · $79.99 Lifetime',
    pricingTable: {
      monthly: '$4.99 / mo',
      annualOrTerm: '$34.99 / yr',
      lifetime: '$79.99 one-time',
    },
    pricingTiers: [
      { name: 'Pro Monthly', price: '$4.99', cadence: 'per month', note: '3-day free trial · Cancel anytime' },
      { name: 'Pro Yearly', price: '$34.99', cadence: 'per year', note: 'Save 42% · Unlimited local transfers' },
      {
        name: 'Lifetime Pass',
        price: '$79.99',
        cadence: 'one-time',
        note: 'One-time ownership for unlimited private LAN sync',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'Download on App Store', url: 'https://apps.apple.com/app/id6839615198?ct=nativecraft-detail&mt=8', platform: 'iOS Live · macOS Review', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/uniloops/01-encrypted-bridge.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Encrypted Local Bridge Dashboard',
        caption: 'Automatic LAN discovery and cryptographic device pairing with real-time throughput metrics.',
      },
      {
        src: '/media/uniloops/02-resumable-transfers.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Resumable Transfers & Two-Way Folder Sync',
        caption: 'Resume multi-gigabyte video and project transfers cleanly if Wi-Fi drops, with SHA-256 verification.',
      },
      {
        src: '/media/uniloops/03-smart-clipboard.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Universal Clipboard & Shared Scratchpad',
        caption: 'Copy code, links, screenshots, and notes across devices in milliseconds—zero cloud clipboard history.',
      },
      {
        src: '/media/uniloops/04-macro-deck.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Customizable Touch Macro Deck',
        caption: 'Turn your iPhone or iPad into a low-latency wireless control surface for media, apps, and workflows.',
      },
    ],
    features: [
      {
        eyebrow: '01 / INTERACTIVE PIPELINES V2 (BUILD 17)',
        title: 'Visual workflows, local transforms, Face ID gates & Live Activities',
        description: 'Build, drag-reorder, and E2EE-sync workflows across Mac, iPhone, and 2-column iPadOS: strip EXIF/GPS, run Vision OCR, zip batches, merge PDFs, branch with If/Else, approve with Face ID, and track progress in Dynamic Island Live Activities, Widgets, Share Sheet & Menu Bar drop.',
        span: 'wide',
      },
      {
        eyebrow: '02 / LIVE SINGLE-WINDOW STREAMING',
        title: 'ScreenCaptureKit HEVC video & 48 kHz AAC audio',
        description: 'View your full Mac display or isolate a single app window on iPhone or iPad with Crisp Text mode, multi-path connection racing, and Link Check diagnostics.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / 64 GiB TRANSFERS, FOLDER SYNC & DECK',
        title: 'Resumable transfers, two-way delta sync & tactile Deck',
        description: 'Move up to 64 GiB with SHA-256 verified resume, mirror folders with version history, auto-back up iPhone photo albums to Mac, bridge clipboard/scratchpad, and trigger Apple Shortcuts.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / ZERO-KNOWLEDGE P2P + OPT-IN E2EE RELAY',
        title: 'Ed25519 + X25519 SIGMA locally, plus optional WAN Relay',
        description: '100% direct LAN/BLE by default with ChaCha20-Poly1305 AEAD. Optionally toggle the Official Zero-Knowledge E2EE Relay (or 1-click self-host your own free Cloudflare Worker relay) for off-LAN sync.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Cryptography', value: 'Ed25519 + X25519 SIGMA · ChaCha20-Poly1305 AEAD' },
      { label: 'Automation', value: 'Interactive Pipelines v2 · Live Activities · App Intents' },
      { label: 'Streaming & Sync', value: 'ScreenCaptureKit HEVC + 48 kHz AAC · 64 GiB Resume' },
      { label: 'WAN Option', value: 'Off by Default · Opt-In Zero-Knowledge E2EE Relay' },
    ],
    faq: [
      {
        question: 'Do my files pass through a cloud server when syncing with Uniloops?',
        answer: 'No by default. Every transfer, pipeline, folder sync, Live Screen stream, and Deck command travels directly peer-to-peer over your local network or BLE. If you want off-LAN connectivity, you can explicitly opt into the zero-knowledge E2EE Relay or deploy your own free Cloudflare Relay in one click.',
      },
      {
        question: 'What is new in Interactive Pipelines v2 (Build 17)?',
        answer: 'Pipelines v2 adds on-device media transforms (ImageIO resize & EXIF/GPS stripping, Apple Vision OCR, native zip, PDF merge), If/Else conditional branching, Face ID/Touch ID approval gates with live file selection, E2EE peer Flow Sync, Share Sheet routing, Home Screen Widgets, and Dynamic Island Live Activities.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/uniloop/',
    privacyUrl: 'https://nativecraftapps.com/uniloop/privacy.html',
    compareUrl: 'https://nativecraftapps.com/uniloop/compare.html',
    schemaCategory: 'UtilitiesApplication',
    schemaOffers: [
      { name: 'Uniloops Pro Monthly', price: '4.99', currency: 'USD' },
      { name: 'Uniloops Pro Yearly', price: '34.99', currency: 'USD' },
      { name: 'Uniloops Lifetime Pass', price: '79.99', currency: 'USD' },
    ],
  },
  {
    slug: 'kip',
    name: 'Kip — Clipboard & Capture',
    shortName: 'Kip',
    category: 'productivity',
    categoryLabel: 'Productivity & Capture',
    status: 'live',
    statusBadge: 'Live · iOS',
    statusDetail: 'Live on iOS App Store (2.0.0) · macOS in Review',
    accent: '#C83E2B',
    icon: '/media/kip/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'Your private clipboard archive, scrolling screenshot studio, and instant on-device Vision OCR.',
    summary: '100% on-device ⌘K clipboard archive, Capture v2 with Freeze Screen & 6x Pixel Magnifier, Live Scrolling Stitch, Annotation v2 (13 tools), Vision OCR & AES-256 Vault.',
    overview: 'Kip 2.0 replaces scattered clipboard managers, clunky screenshot editors, and cloud OCR tools with one crisp native workspace. Capture open menus with Freeze Screen, inspect exact #HEX colors with a 6x Pixel Magnifier, stitch scrolling pages automatically, float click-through screen pins, annotate with 13 non-destructive tools, extract text offline via Apple Vision, and lock sensitive clips in an AES-256 Vault.',
    supportEmail: 'kip@nativecraftapps.com',
    appStoreId: '6852212027',
    appStoreUrl: 'https://apps.apple.com/app/id6852212027?ct=nativecraft-detail&mt=8',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$3.99/mo · $24.99/yr · $49.99 Lifetime',
    pricingTable: {
      monthly: '$3.99 / mo',
      annualOrTerm: '$24.99 / yr',
      lifetime: '$49.99 one-time',
    },
    pricingTiers: [
      { name: 'Kip Pro Monthly', price: '$3.99', cadence: 'per month', note: '3-day free trial · Cancel anytime' },
      { name: 'Kip Pro Yearly', price: '$24.99', cadence: 'per year', note: 'Save 48% · Full clipboard & OCR studio' },
      {
        name: 'Kip Pro Lifetime',
        price: '$49.99',
        cadence: 'one-time',
        note: 'Permanent unlock with zero recurring fees',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'Download on App Store', url: 'https://apps.apple.com/app/id6852212027?ct=nativecraft-detail&mt=8', platform: 'iOS Live · macOS Review', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/kip/01-command-palette.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Instant ⌘K Clipboard Command Palette',
        caption: 'Filter text, code snippets, color hex swatches, links, and captured images with millisecond keyboard recall.',
      },
      {
        src: '/media/kip/02-capture-scroll.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Precision Window & Scrolling Capture',
        caption: 'Capture full scrolling webpages, documentation, and clean macOS windows without manual stitching.',
      },
      {
        src: '/media/kip/03-annotation-studio.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Annotation & Redaction Studio',
        caption: 'Add crisp callouts, numbered steps, arrows, and sensitive-info blur before sharing.',
      },
      {
        src: '/media/kip/04-vision-ocr.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: '100% On-Device Vision OCR & Table Extraction',
        caption: 'Grab text and structured tables from any screen region or screenshot completely offline.',
      },
    ],
    features: [
      {
        eyebrow: '01 / CAPTURE V2 & SCROLLING STITCH',
        title: 'Freeze Screen, 6x Pixel Magnifier & Live Scrolling Capture',
        description: 'Freeze open menus and tooltips while selecting regions, sample #HEX colors with a live 6x crosshair magnifier, and scroll smoothly as Kip detects pixel overlap and stitches long pages automatically.',
        span: 'wide',
      },
      {
        eyebrow: '02 / FLOATING PINS & ANNOTATION V2',
        title: '13 non-destructive tools & click-through screen pins',
        description: 'Drag captures straight from Quick Access Overlay into Mail or Finder, pin references above all windows with adjustable opacity/click-through, and redact or annotate cleanly.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / ⌘K CLIPBOARD & ON-DEVICE VISION OCR',
        title: 'Millisecond recall & offline text/table extraction',
        description: 'Categorize code, links, hex colors, and images locally—and extract copyable text or structured tables via Apple Vision with zero cloud OCR APIs.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / AES-256 PRIVATE VAULT & EXCLUSIONS',
        title: 'Encrypted vault & auto password-manager filtering',
        description: 'Automatically ignores concealed password-manager items, protects private clips in an AES-256 Vault, and keeps every byte strictly on your hardware.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Capture & Stitch', value: 'Capture v2 Freeze Screen · 6x Magnifier · Auto-Stitch' },
      { label: 'OCR & Vault', value: 'On-Device Apple Vision OCR · CryptoKit AES-256 Vault' },
      { label: 'Privacy', value: 'Auto Password-Manager Exclusion · Zero Cloud' },
      { label: 'App Store', value: 'Live on iOS 2.0 (ID 6852212027) · macOS 2.0 in Review' },
    ],
    faq: [
      {
        question: 'Does Kip save passwords copied from VaultGenie or 1Password?',
        answer: 'No. Kip respects concealed/transient clipboard pasteboard types and lets you configure per-app privacy exclusions so secrets are never stored in history.',
      },
      {
        question: 'Does Vision OCR require an internet connection?',
        answer: 'Never. All text and table recognition executes 100% locally on your Apple Silicon Neural Engine or CPU.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/kip/',
    privacyUrl: 'https://nativecraftapps.com/kip/privacy.html',
    schemaCategory: 'ProductivityApplication',
    schemaOffers: [
      { name: 'Kip Pro Monthly', price: '3.99', currency: 'USD' },
      { name: 'Kip Pro Yearly', price: '24.99', currency: 'USD' },
      { name: 'Kip Pro Lifetime', price: '49.99', currency: 'USD' },
    ],
  },
  {
    slug: 'deskstacks',
    name: 'DeskStacks',
    shortName: 'DeskStacks',
    category: 'productivity',
    categoryLabel: 'Productivity & Workspace',
    status: 'live',
    statusBadge: 'Live · macOS',
    statusDetail: 'Live on Mac App Store (1.0)',
    accent: '#3B82F6',
    icon: '/media/deskstacks/icon.webp',
    platforms: ['macOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'A calm, organized desktop—intelligent floating stacks, drop shelf, and instant OmniSearch.',
    summary: 'Floating desktop file stacks, quick drop shelf, ⌘-driven Spotlight OmniSearch HUD, scratchpad notes & zero-cloud App Sandbox privacy.',
    overview: 'DeskStacks turns a cluttered desktop into calm, floating workspaces. Group files, downloads, documents, media, and quick notes into tidy translucent stacks that fan out smoothly when you need them and stay completely out of your way when you focus.',
    supportEmail: 'deskstacks@nativecraftapps.com',
    appStoreId: '6809901591',
    appStoreUrl: 'https://apps.apple.com/app/id6809901591?ct=nativecraft-detail&mt=12',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$19.99/yr · $34.99 Lifetime',
    pricingTable: {
      monthly: '—',
      annualOrTerm: '$19.99 / yr',
      lifetime: '$34.99 one-time',
    },
    pricingTiers: [
      { name: 'Yearly', price: '$19.99', cadence: 'per year', note: '3-day free trial · Full workspace suite' },
      {
        name: 'Lifetime Pass',
        price: '$34.99',
        cadence: 'one-time',
        note: 'One-time Mac App Store unlock, no subscription',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'Download on Mac App Store', url: 'https://apps.apple.com/app/id6809901591?ct=nativecraft-detail&mt=12', platform: 'macOS', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/deskstacks/01-desktop-stacks.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Floating Desktop File Stacks',
        caption: 'Group projects, PDFs, screenshots, and folders into calm floating stacks directly on your wallpaper.',
      },
      {
        src: '/media/deskstacks/02-capsules-dock.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Capsules Dock & One-Click Sweep',
        caption: 'Switch between Focus, Design, and Admin workspace capsules in a single click.',
      },
      {
        src: '/media/deskstacks/03-spotlight-hud.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Spotlight OmniSearch HUD',
        caption: 'Jump straight to stacked files, markdown scratchpads, and folders from anywhere on macOS.',
      },
      {
        src: '/media/deskstacks/04-drop-shelf.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Temporary Drop Shelf Staging',
        caption: 'Park dragged files between spaces, emails, and apps without polluting your Desktop folder.',
      },
    ],
    features: [
      {
        eyebrow: '01 / FLOATING STACKS & CAPSULES',
        title: 'Smart grouping & one-click desktop sweep',
        description: 'Organize Desktop, Downloads, Documents, and media into tidy visual capsules that expand cleanly on click or hover.',
        span: 'wide',
      },
      {
        eyebrow: '02 / DROP SHELF STAGING',
        title: 'Drag-and-drop shelf across Spaces',
        description: 'Hold temporary attachments and assets while switching full-screen apps without losing your place.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / OMNISEARCH & SCRATCHPAD',
        title: 'Instant keyboard HUD & Markdown notes',
        description: 'Search files across all stacks or jot quick Markdown notes directly from the floating workspace bar.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / LOCAL SANDBOXED PRIVACY',
        title: 'Your files never move to an external cloud',
        description: 'Built strictly within macOS App Sandbox bookmarks—zero file telemetry, zero hidden indexing uploads.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Platform', value: 'Native SwiftUI & AppKit for macOS' },
      { label: 'Security', value: 'macOS App Sandbox · Security-Scoped Bookmarks' },
      { label: 'Privacy', value: '100% Local File Indexing · Zero Cloud Sync Required' },
      { label: 'App Store', value: 'Live on Mac App Store (ID 6809901591)' },
    ],
    faq: [
      {
        question: 'Does DeskStacks move or rename my underlying Finder files?',
        answer: 'No unless you explicitly sweep or drag them. Stacks reference your existing folders cleanly via macOS security-scoped bookmarks.',
      },
      {
        question: 'Is there a one-time Lifetime option?',
        answer: 'Yes. DeskStacks offers a $34.99 one-time Lifetime Pass alongside the $19.99/year plan, both starting with a 3-day free trial.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/deskstacks/',
    privacyUrl: 'https://nativecraftapps.com/deskstacks/privacy.html',
    schemaCategory: 'ProductivityApplication',
    schemaOffers: [
      { name: 'DeskStacks Yearly', price: '19.99', currency: 'USD' },
      { name: 'DeskStacks Lifetime Pass', price: '34.99', currency: 'USD' },
    ],
  },
  {
    slug: 'notchpilot',
    name: 'NotchPilot',
    shortName: 'NotchPilot',
    category: 'productivity',
    categoryLabel: 'Productivity & Hardware',
    status: 'live',
    statusBadge: 'Live · macOS',
    statusDetail: 'Live on Mac App Store (1.2)',
    accent: '#475569',
    icon: '/media/notchpilot/icon.webp',
    platforms: ['macOS'],
    platformFamilies: ['apple'],
    tagline: 'Turn your MacBook notch into a calm hardware command center and live telemetry HUD.',
    summary: 'Liquid Glass MacBook notch HUD for live Apple Silicon CPU, RAM, GPU/Unified VRAM, disk, network & Universal AI Agent Auto-Discovery with tokens/sec & Smart Notch Alerts—$7.99 Lifetime.',
    overview: 'NotchPilot 1.2 turns the MacBook camera notch into a sleek Liquid Glass telemetry HUD. Glance at Apple Silicon CPU cores, live GPU utilization & Unified VRAM, disk, network, and active local or developer AI agents—complete with streaming status badges, context-window meters, tokens/sec readouts, and Smart Notch Alerts—all for a one-time $7.99 Lifetime purchase.',
    supportEmail: 'notchpilot@nativecraftapps.com',
    appStoreId: '6809762077',
    appStoreUrl: 'https://apps.apple.com/app/id6809762077?ct=nativecraft-detail&mt=12',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$7.99 Lifetime',
    pricingTable: {
      monthly: 'No subscription',
      annualOrTerm: 'No subscription',
      lifetime: '$7.99 one-time',
    },
    pricingTiers: [
      {
        name: 'NotchPilot Lifetime',
        price: '$7.99',
        cadence: 'one-time',
        note: '3-day free trial · Zero subscription ever · Mac App Store',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'Download on Mac App Store', url: 'https://apps.apple.com/app/id6809762077?ct=nativecraft-detail&mt=12', platform: 'macOS', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/notchpilot/01-expanded-notch-hud.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Expanded Notch Hardware HUD',
        caption: 'Hover or tap the MacBook notch to expand unified CPU, memory, GPU, network, and volume controls.',
      },
      {
        src: '/media/notchpilot/02-cpu-monitoring.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Apple Silicon Core-Level CPU Telemetry',
        caption: 'Track performance and efficiency core utilization with smooth tabular-nums precision.',
      },
      {
        src: '/media/notchpilot/03-ai-agents.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Local AI & Coding Agents Monitor',
        caption: 'Watch active local LLM servers, inference memory, and developer agent processes right from the notch.',
      },
      {
        src: '/media/notchpilot/04-full-analytics.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Full Analytics & Diagnostics Window',
        caption: 'Expand into a complete hardware breakdown for disks, bandwidth, Metal GPU, and thermals.',
      },
    ],
    features: [
      {
        eyebrow: '01 / LIQUID GLASS SILICON HUD',
        title: 'CPU, Unified RAM, Live GPU/VRAM, Disk & Network',
        description: 'Hugs the MacBook Pro and Air camera notch (or docks cleanly on external displays) with Liquid Glass telemetry rings for P/E CPU cores, real-time Apple Silicon GPU utilization, allocated Unified VRAM, APFS storage, network, and battery.',
        span: 'wide',
      },
      {
        eyebrow: '02 / UNIVERSAL AI AGENT AUTO-DISCOVERY',
        title: 'Context-window meters, tokens/sec & quick session actions',
        description: 'Automatically detects active local LLM/MCP agents and OpenAI-compatible localhost models (llama-server, Ollama, LM Studio, coding agents) with live streaming badges and right-click controls.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / SMART NOTCH ALERTS & $7.99 LIFETIME',
        title: 'Task-done alerts, thermal warnings & zero subscriptions',
        description: 'Get subtle notch alerts when AI runs finish or RAM/thermal pressure spikes—pay $7.99 once after a 3-day free trial with zero recurring subscription.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / SANDBOX-SAFE & BATTERY-CONSCIOUS',
        title: 'Strict macOS App Sandbox with negligible idle footprint',
        description: 'Optional read-only NSOpenPanel bookmarks for session metadata, adaptive battery-aware polling, and zero telemetry.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Engine', value: 'Pure Swift 6 · Metal & Darwin System Counters' },
      { label: 'Footprint', value: 'Ultra-Low Idle CPU · Adaptive Battery Polling' },
      { label: 'Pricing', value: '$7.99 One-Time Lifetime · Zero Subscription' },
      { label: 'App Store', value: 'Live on Mac App Store (ID 6809762077)' },
    ],
    faq: [
      {
        question: 'Does NotchPilot work on external displays or Macs without a physical notch?',
        answer: 'Yes. On external monitors or non-notch Macs, NotchPilot docks cleanly as a compact floating pill anchored to the top center of the menu bar.',
      },
      {
        question: 'Is there any subscription?',
        answer: 'No. NotchPilot is a single $7.99 one-time Lifetime purchase after a 3-day free trial.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/notchpilot/',
    privacyUrl: 'https://nativecraftapps.com/notchpilot/privacy.html',
    compareUrl: 'https://nativecraftapps.com/notchpilot/compare.html',
    schemaCategory: 'UtilitiesApplication',
    schemaOffers: [{ name: 'NotchPilot Lifetime', price: '7.99', currency: 'USD' }],
  },
  {
    slug: 'lexpenal-copilot',
    name: 'LexPenal Copilot',
    shortName: 'LexPenal Copilot',
    category: 'ai-legal',
    categoryLabel: 'AI & Legal',
    status: 'live',
    statusBadge: 'Live · Mac & iOS',
    statusDetail: 'Live on Apple App Store (macOS 2.0 & iOS 2.0)',
    accent: '#8C2D3A',
    icon: '/media/lexpenal-copilot/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS'],
    platformFamilies: ['apple'],
    tagline: 'Structured Romanian criminal defense case analysis—100% offline on Mac and iPhone.',
    summary: 'On-device Apple Silicon MLX, Core ML & Apple Intelligence criminal law workspace for Romanian Penal Code (CP) & CPP, Vision OCR, syllogistic defense matrices & LexMemoryManager.',
    overview: 'LexPenal Copilot 2.0 is a native, offline-first legal AI workspace built for Romanian criminal defense attorneys on Mac, iPhone, and iPad. Run local LLMs directly via Apple Silicon MLX, Core ML, and Apple Intelligence alongside pre-installed & on-demand CP/CPP doctrine packs, unified Vision OCR, strict criminal jurisprudence filtering, and 12-section syllogistic defense analysis—protecting attorney-client privilege offline.',
    supportEmail: 'lexpenal@nativecraftapps.com',
    appStoreId: '6766702987',
    appStoreUrl: 'https://apps.apple.com/app/id6766702987?ct=nativecraft-detail&mt=8',
    trialLabel: 'Professional Suite',
    pricingSummary: '$299.99/mo · $999.99/6 mo',
    pricingTable: {
      monthly: '$299.99/mo',
      annualOrTerm: '$999.99/6 mo',
      lifetime: 'Subscription only',
    },
    pricingTiers: [
      {
        name: 'LexPenal Pro Monthly',
        price: '$299.99',
        cadence: 'per month',
        note: '1,489.99 RON (RO) · €349.99 (EU) · Mac & iPhone',
      },
      {
        name: 'LexPenal Pro Semiannual',
        price: '$999.99',
        cadence: 'per 6 months',
        note: '5,999.99 RON (RO) · €999.99 (EU) · Save 44% vs monthly',
        recommended: true,
      },
    ],
    hasLifetime: false,
    storeLinks: [
      { label: 'Download on App Store', url: 'https://apps.apple.com/app/id6766702987?ct=nativecraft-detail&mt=8', platform: 'macOS · iOS', primary: true, live: true },
    ],
    screenshots: [
      {
        src: '/media/lexpenal-copilot/01-macos-home.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Criminal Defense Workspace Overview',
        caption: 'Central command hub for active criminal case files, procedural deadlines, and local AI readiness.',
      },
      {
        src: '/media/lexpenal-copilot/02-macos-ai-center.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'On-Device Local LLM AI Center',
        caption: 'Run confidential legal synthesis and 12-section defense briefs completely offline on Apple Silicon.',
      },
      {
        src: '/media/lexpenal-copilot/03-macos-documents.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Case Documents & Doctrine Analysis',
        caption: 'Index indictments, witness statements, and Penal Code / Criminal Procedure citations locally.',
      },
      {
        src: '/media/lexpenal-copilot/04-macos-cases.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Structured Case Files & Procedural Tracking',
        caption: 'Manage multi-defendant dossiers, court dates, and defense milestones across Mac and iPhone.',
      },
    ],
    features: [
      {
        eyebrow: '01 / ATTORNEY-CLIENT PRIVILEGE',
        title: '100% offline local LLM inference on Apple Silicon',
        description: 'Zero mandatory cloud API calls—indictments, evidence transcripts, and defense strategies stay exclusively inside your encrypted local hardware.',
        span: 'wide',
      },
      {
        eyebrow: '02 / 12-SECTION DEFENSE REPORTS',
        title: 'Structured criminal defense strategy builder',
        description: 'Systematically map factual timelines, nullities, evidentiary challenges, and legal qualification arguments.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / CP & CPP REFERENCE ENGINE',
        title: 'Built-in Romanian Penal Code & Jurisprudence packs',
        description: 'Fast offline search across Codul Penal, Codul de Procedură Penală, and doctrine summaries.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / MAC & IPHONE CONTINUITY',
        title: 'Courtroom mobility with desktop analysis power',
        description: 'Review dossiers, procedural calendars, and citations in court on iPhone and draft deep analyses on Mac.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'AI Engine', value: 'Apple Silicon MLX · Core ML · Apple Intelligence · Optional BYOK' },
      { label: 'Legal Corpus', value: 'Pre-Installed & On-Demand CP/CPP Doctrine · Criminal Jurisprudence' },
      { label: 'Case Pipeline', value: 'LexMemoryManager · Unified Vision OCR · 12-Section Matrix' },
      { label: 'App Store', value: 'Live on macOS & iOS (ID 6766702987)' },
    ],
    faq: [
      {
        question: 'Are confidential client case files uploaded to external AI servers?',
        answer: 'No. LexPenal Copilot executes language models locally on your Mac or iPhone hardware by default. Optional cloud providers remain disabled unless explicitly enabled with your own API key.',
      },
      {
        question: 'What are the verified App Store subscription tiers?',
        answer: 'LexPenal Copilot offers LexPenal Pro Monthly ($299.99/mo · 1,489.99 RON · €349.99) and LexPenal Pro Semiannual ($999.99/6 mo · 5,999.99 RON · €999.99), covering both macOS and iOS.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/lexpenal-copilot/',
    privacyUrl: 'https://nativecraftapps.com/lexpenal-copilot/privacy.html',
    schemaCategory: 'ProductivityApplication',
    schemaOffers: [
      { name: 'LexPenal Pro Monthly', price: '299.99', currency: 'USD' },
      { name: 'LexPenal Pro Semiannual', price: '999.99', currency: 'USD' },
    ],
  },
  {
    slug: 'polishr',
    name: 'Polishr',
    shortName: 'Polishr',
    category: 'creative',
    categoryLabel: 'Creative & 3D',
    status: 'review',
    statusBadge: 'In Apple Review',
    statusDetail: 'macOS 1.0.0 in Apple App Review · iOS & Windows in Prep',
    accent: '#D97706',
    icon: '/media/polishr/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows'],
    platformFamilies: ['apple', 'windows'],
    tagline: 'Cinematic 3D device mockups, 4K60 product demos, and App Store launch kits—rendered natively.',
    summary: '83 parametric 3D device bezels, 5 calibrated PBR/IBL studio lighting rigs, 53 motion presets, ScreenCaptureKit 4K60 timeline, on-device AI & 24-bit sRGB App Store ASO batches.',
    overview: 'Polishr is a native release-media studio crafted for indie developers and product teams. Frame captures inside 83 parametric 3D device bezels with 5 calibrated PBR/IBL lighting rigs and 53 motion presets, record Mac windows and Simulator screens directly with ScreenCaptureKit and automatic idle trimming, export 4K60 VideoToolbox launch videos, generate pixel-exact 24-bit zero-alpha sRGB App Store screenshot batches, and save everything in portable .polishrpackage bundles.',
    supportEmail: 'polishr@nativecraftapps.com',
    appStoreId: '6843166806',
    appStoreUrl: 'https://apps.apple.com/app/id6843166806',
    trialLabel: '3-Day Free Trial',
    pricingSummary: '$19.99/mo · $119.99/yr · $249.99 Lifetime',
    pricingTable: {
      monthly: '$19.99 / mo',
      annualOrTerm: '$119.99 / yr',
      lifetime: '$249.99 one-time',
    },
    pricingTiers: [
      { name: 'Polishr Pro Monthly', price: '$19.99', cadence: 'per month', note: '3-day free trial · Full 3D & 4K60 studio' },
      { name: 'Polishr Pro Yearly', price: '$119.99', cadence: 'per year', note: 'Save 50% · Resumable ASO batch exports' },
      {
        name: 'Polishr Pro Lifetime',
        price: '$249.99',
        cadence: 'one-time',
        note: 'Permanent studio license with zero monthly seat fees',
        recommended: true,
      },
    ],
    hasLifetime: true,
    storeLinks: [
      { label: 'App Store (In Review)', url: 'https://apps.apple.com/app/id6843166806', platform: 'macOS · iOS', live: false },
    ],
    screenshots: [
      {
        src: '/media/polishr/01-studio-3d-dark.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: '3D Device Editor (Dark Studio)',
        caption: 'Compose angled MacBook, iPhone, and iPad hardware scenes with calibrated Metal lighting.',
      },
      {
        src: '/media/polishr/02-studio-editorial-light.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Editorial Light Studio Workspace',
        caption: 'Design clean App Store marketing slides and product press assets in Light or Dark mode.',
      },
      {
        src: '/media/polishr/03-publish-aso-suite.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Publish & App Store ASO Export Suite',
        caption: 'Generate exact 2880×1800, 1320×2868, and 2064×2752 zero-alpha 24-bit sRGB batches ready for upload.',
      },
      {
        src: '/media/polishr/04-export-4k60.webp',
        width: 1440,
        height: 900,
        orientation: 'landscape',
        title: 'Hardware-Accelerated 4K60 Video Export',
        caption: 'Render smooth product reveal videos and App Previews natively using Apple VideoToolbox.',
      },
    ],
    features: [
      {
        eyebrow: '01 / 83 PARAMETRIC 3D BEZELS & PBR/IBL RIGS',
        title: 'Real-time SceneKit/Metal hardware frames & 53 motion presets',
        description: 'Compose single or dual-device scenes across 83 MacBook, iMac, iPhone, iPad, and Apple Watch bezels with 5 calibrated PBR/IBL studio lighting rigs, 20 studio mesh backgrounds, and custom brand colors.',
        span: 'wide',
      },
      {
        eyebrow: '02 / SCREENCAPTUREKIT & 4K60 TIMELINE',
        title: 'Direct Mac/Simulator capture, idle trim & VideoToolbox 4K60',
        description: 'Record app windows and Simulator screens directly on macOS with automatic idle trimming, multi-track cursor choreography, and hardware-accelerated 4K60 rendering.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / APP STORE ASO & ON-DEVICE AI',
        title: 'Strict 24-bit zero-alpha sRGB batches & release prep',
        description: 'Export resumable pixel-exact screenshot sets across all required App Store and Google Play display classes with built-in on-device AI and ASO workflow tools.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / PORTABLE .POLISHRPACKAGE',
        title: 'Git-friendly self-contained launch projects',
        description: 'Keep templates, localized copy, and media neatly packaged locally inside macOS App Sandbox with zero mandatory cloud lock-in.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: '3D & Lighting', value: '83 Parametric Bezels · 5 PBR/IBL Rigs · 53 Motion Presets' },
      { label: 'Video Pipeline', value: 'ScreenCaptureKit · Multi-Track Timeline · VideoToolbox 4K60' },
      { label: 'Compliance', value: '24-bit sRGB Zero-Alpha ASO Presets · .polishrpackage' },
      { label: 'Status', value: 'macOS 1.0.0 in Apple App Review (ID 6843166806)' },
    ],
    faq: [
      {
        question: 'Are Polishr exports compliant with Apple App Store Connect screenshot rules?',
        answer: 'Yes. Export presets output exact Retina pixel dimensions in 24-bit sRGB with alpha channels stripped automatically so App Store Connect accepts them cleanly.',
      },
      {
        question: 'When will Polishr be available on the Mac App Store?',
        answer: 'Polishr macOS 1.0.0 is currently in Apple App Review. Email polishr@nativecraftapps.com to be notified on release day.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/polishr/',
    privacyUrl: 'https://nativecraftapps.com/polishr/privacy.html',
    schemaCategory: 'DesignApplication',
    schemaOffers: [
      { name: 'Polishr Pro Monthly', price: '19.99', currency: 'USD' },
      { name: 'Polishr Pro Yearly', price: '119.99', currency: 'USD' },
      { name: 'Polishr Pro Lifetime', price: '249.99', currency: 'USD' },
    ],
  },
  {
    slug: 'qveil',
    name: 'QVeil',
    shortName: 'QVeil',
    category: 'security',
    categoryLabel: 'Security & Privacy',
    status: 'prerelease',
    statusBadge: 'Pre-Release',
    statusDetail: 'In Active Pre-Release Preparation (Apple, Windows & Android)',
    accent: '#014AF1',
    icon: '/media/qveil/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'Private messaging engineered for the post-quantum era—with zero phone numbers and minimal metadata.',
    summary: 'Post-quantum MLS group & 1:1 encryption, Secure Enclave hardware identity, 2-hop oblivious routing & disappearing encrypted media.',
    overview: 'QVeil rethinks private messaging from first cryptographic principles. Identity keys are generated inside your hardware Secure Enclave—requiring zero phone numbers and zero email addresses—while post-quantum Messaging Layer Security (MLS) and 2-hop oblivious routing shield both content and social-graph metadata.',
    supportEmail: 'qveil@nativecraftapps.com',
    appStoreId: '6846668988',
    trialLabel: '3-Day Free Trial (Planned)',
    pricingSummary: 'Planned $7.99/mo · $59.99/yr',
    pricingTable: {
      monthly: '$7.99 / mo*',
      annualOrTerm: '$59.99 / yr*',
      lifetime: 'Pre-Release',
    },
    pricingTiers: [
      { name: 'QVeil Pro Monthly (Planned)', price: '$7.99', cadence: 'per month', note: 'Planned launch tier · 3-day free trial' },
      {
        name: 'QVeil Pro Annual (Planned)',
        price: '$59.99',
        cadence: 'per year',
        note: 'Planned launch tier · Save 37% annually',
        recommended: true,
      },
    ],
    hasLifetime: false,
    storeLinks: [
      { label: 'Request Early Access via Email', url: 'mailto:qveil@nativecraftapps.com?subject=QVeil%20Early%20Access', platform: 'Pre-Release', primary: true, live: false },
    ],
    screenshots: [
      {
        src: '/media/qveil/01-ipad-video-call.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'End-to-End Encrypted Group Video Calls',
        caption: 'Post-quantum MLS group encryption extended cleanly to crisp multi-party voice and video.',
      },
      {
        src: '/media/qveil/02-ipad-settings-vault.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'Hardware Identity & Vault Controls',
        caption: 'Inspect Secure Enclave keys, safety fingerprints, and oblivious relay routing posture.',
      },
      {
        src: '/media/qveil/03-iphone-onboarding.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: 'Zero Phone Number Onboarding',
        caption: 'Create a cryptographic identity directly on your device—no SIM card, phone number, or email required.',
      },
      {
        src: '/media/qveil/04-iphone-group-call.webp',
        width: 506,
        height: 1100,
        orientation: 'portrait',
        title: 'Private Mobile Calls & Disappearing Media',
        caption: 'Minimal-metadata voice, video, and ephemeral attachments on iOS, macOS, Windows, and Android.',
      },
    ],
    features: [
      {
        eyebrow: '01 / POST-QUANTUM MLS',
        title: 'Hybrid post-quantum encryption for 1:1 and groups',
        description: 'Protects today’s conversations against harvest-now-decrypt-later threats with forward secrecy and post-compromise security.',
        span: 'wide',
      },
      {
        eyebrow: '02 / HARDWARE IDENTITY',
        title: 'Zero phone numbers · Zero email sign-up',
        description: 'Cryptographic identity stays bound to Apple Secure Enclave / hardware keystore—never tied to your SIM.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / 2-HOP OBLIVIOUS ROUTING',
        title: 'Metadata isolation by transport architecture',
        description: 'Separates sender network IP from recipient routing so no single relay node sees both ends of a conversation.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / NATIVE CROSS-PLATFORM',
        title: 'Native Swift, Windows & Android clients',
        description: 'Fast, battery-respectful clients without Electron memory overhead.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Cryptography', value: 'Post-Quantum Hybrid MLS · Forward Secrecy' },
      { label: 'Identity', value: 'Apple Secure Enclave · Zero Phone/Email Required' },
      { label: 'Metadata', value: '2-Hop Oblivious Relay Architecture' },
      { label: 'Release State', value: 'Pre-Release (Planned $7.99/mo · $59.99/yr)' },
    ],
    faq: [
      {
        question: 'Does QVeil ask for my phone number or address book?',
        answer: 'No. QVeil generates your cryptographic identity locally on your device and never uploads your contacts or requires a phone number.',
      },
      {
        question: 'How can I join the QVeil beta before public launch?',
        answer: 'Write directly to qveil@nativecraftapps.com and we will include you in the next TestFlight / desktop beta wave.',
      },
    ],
    legacySiteUrl: 'https://nativecraftapps.com/qveil/',
    privacyUrl: 'https://nativecraftapps.com/qveil/privacy.html',
    schemaCategory: 'SocialNetworkingApplication',
    schemaOffers: [
      { name: 'QVeil Pro Monthly (Planned)', price: '7.99', currency: 'USD' },
      { name: 'QVeil Pro Annual (Planned)', price: '59.99', currency: 'USD' },
    ],
  },
  {
    slug: 'extractr',
    name: 'Extractr',
    shortName: 'Extractr',
    category: 'ai-legal',
    categoryLabel: 'AI & Documents',
    status: 'prerelease',
    statusBadge: 'Pre-Release',
    statusDetail: 'In Active Pre-Release Preparation (macOS, iOS, iPadOS, Windows & Android)',
    accent: '#14B8A6',
    icon: '/media/extractr/icon.webp',
    platforms: ['macOS', 'iOS', 'iPadOS', 'Windows', 'Android'],
    platformFamilies: ['apple', 'windows', 'android'],
    tagline: 'Turn complex PDFs, scans, and Office archives into searchable structured data—100% offline.',
    summary: 'Native PDFKit & unlimited Vision OCR pipeline, local Office ZIP/XML parsing, SQLite FTS5 full-text indexing & explicit local-only AI privacy controls.',
    overview: 'Extractr is a local-first document intelligence studio for researchers, analysts, and legal or engineering teams dealing with large archives. Ingest PDFs, scanned batches, and Office documents natively on-device, index every page into instant SQLite FTS5 search, and export clean Markdown or structured data—with strict Local-Only switches that keep every cloud toggle off.',
    supportEmail: 'extractr@nativecraftapps.com',
    appStoreId: '6774574828',
    trialLabel: 'Free Local Core',
    pricingSummary: 'Pricing at launch',
    pricingTable: {
      monthly: 'TBA at launch',
      annualOrTerm: 'TBA at launch',
      lifetime: 'Pre-Release',
    },
    pricingTiers: [
      {
        name: 'Local-First Core',
        price: 'TBA',
        cadence: 'announced at launch',
        note: 'PDFKit, Vision OCR, Office XML parsing & SQLite FTS5 indexing on-device',
        recommended: true,
      },
    ],
    hasLifetime: false,
    storeLinks: [
      { label: 'Request Early Access via Email', url: 'mailto:extractr@nativecraftapps.com?subject=Extractr%20Early%20Access', platform: 'Pre-Release', primary: true, live: false },
    ],
    screenshots: [
      {
        src: '/media/extractr/01-local-first.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'Strict Local-First Document Workspace',
        caption: 'Organize confidential PDFs, scans, and Office archives with explicit offline processing switches.',
      },
      {
        src: '/media/extractr/02-scan-import.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'Multi-Format Scan & Archive Import',
        caption: 'Ingest camera scans, multi-page PDFs, DOCX/XLSX/PPTX XML archives, and batch folders seamlessly.',
      },
      {
        src: '/media/extractr/03-vision-ocr.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'Unlimited On-Device Vision OCR',
        caption: 'Run high-accuracy optical character recognition offline with zero per-page cloud API fees.',
      },
      {
        src: '/media/extractr/04-large-batches.webp',
        width: 825,
        height: 1100,
        orientation: 'portrait',
        title: 'High-Volume Batch Extraction & FTS5 Search',
        caption: 'Index hundreds of documents into SQLite FTS5 for millisecond full-text recall and structured export.',
      },
    ],
    features: [
      {
        eyebrow: '01 / PDFKIT & UNLIMITED VISION OCR',
        title: 'Native offline extraction with zero per-page fees',
        description: 'Extract clean text, layout blocks, and tables from dense scans and PDFs directly on Apple Silicon without sending pages to third-party OCR APIs.',
        span: 'wide',
      },
      {
        eyebrow: '02 / OFFICE XML & SQLITE FTS5',
        title: 'Instant millisecond full-text archive search',
        description: 'Parse DOCX, XLSX, and PPTX containers natively and query your entire local library instantaneously with SQLite FTS5.',
        span: 'narrow',
      },
      {
        eyebrow: '03 / EXPLICIT PRIVACY SWITCHES',
        title: 'Strict Local-Only mode blocks cloud AI & CloudKit',
        description: 'Granular Processing & Privacy controls guarantee sensitive dossiers never leave your hardware unless you explicitly opt in.',
        span: 'narrow',
      },
      {
        eyebrow: '04 / ON-DEVICE OR BYOK AI',
        title: 'Local summarization & clean Markdown/JSON export',
        description: 'Run local models or connect your own API key explicitly to transform messy documents into structured outputs.',
        span: 'wide',
      },
    ],
    architecture: [
      { label: 'Extraction', value: 'PDFKit · Apple Vision OCR · Native Office ZIP/XML' },
      { label: 'Search Index', value: 'Local SQLite FTS5 Full-Text Engine' },
      { label: 'Privacy Control', value: 'Strict Local-Only Mode · Optional Explicit BYOK' },
      { label: 'Release State', value: 'Pre-Release (Dedicated Page Live at /extractr/)' },
    ],
    faq: [
      {
        question: 'Does Extractr upload my PDFs to a cloud OCR server?',
        answer: 'No. Extractr performs PDFKit parsing, Office XML extraction, Apple Vision OCR, and SQLite FTS5 indexing completely on your device.',
      },
      {
        question: 'When will Extractr launch publicly?',
        answer: 'Extractr is in active pre-release preparation. Email extractr@nativecraftapps.com to request early access or release notifications.',
      },
    ],
    privacyUrl: 'https://nativecraftapps.com/extractr/privacy/',
    schemaCategory: 'ProductivityApplication',
    schemaOffers: [],
  },
];

export const LIVE_APP_STORE_APPS = APPS.filter((a) => a.status === 'live');

export function getAppBySlug(slug: string): AppProduct | undefined {
  return APPS.find((app) => app.slug === slug);
}
