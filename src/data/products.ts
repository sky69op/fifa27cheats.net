import {
  ALL_UTILITY_PRODUCT_SLUGS,
  CHEAT_PRODUCT_SLUGS,
  CHEATS_PRIMARY_SLUG,
  HWID_SPOOFER_SLUG,
  SKIN_CHANGER_SLUG,
  CLOUD_DMA_SLUG,
  UTILITY_PRODUCT_PATHS,
  UTILITY_PRODUCT_SLUGS,
  type UtilityProductSlug,
} from '../config/catalog';
import { PRODUCT_BASE } from '../config/site';
import { CHEAT_PRODUCT_NAME } from '../config/game';
import { getTranslations } from '../i18n';
import { deepApplySiteTokens } from '../i18n/brandTokens';
import type { SiteLocale } from '../i18n/locales';
import type { Translations } from '../i18n/types';
import { checkoutForSlug } from '../config/checkout';
import { HERO_GALLERY_KEYS, SHOWCASE_GALLERY_KEYS } from '../config/gameplayMedia';
import { HWID_GALLERY_KEYS } from '../config/hwidMedia';
import type { IconName } from '../components/icons/types';
import { registerProductCopyBundle, type ProductCopyBundle } from './products/exportCopy';

export interface ProductSlide {
  /** Still image, or the poster frame when `videoSrc` is set. */
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
  width?: number;
  height?: number;
  /** `image` unless a clip is attached. */
  kind?: 'image' | 'video';
  /** MP4 or WebM. The slider shows this instead of the still; `src` stays the poster. */
  videoSrc?: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  /** On-page H1 when the card title would repeat another page heading. */
  headline?: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
  relatedForumSlugs: string[];
}

/** Guides paired with each product detail page */
export const productRelatedBlogSlugs: Record<string, string[]> = {
  fc27: [
    'fc-27-cheats-guide',
    'fc-27-99-stats-cheat',
    'fc-27-playstyles-plus-cheat',
    'fc-27-pro-clubs-cheats',
    'fc-27-career-mode-cheats',
  ],
  'hwid-spoofer': [
    'fc-27-hwid-spoofer',
    'fc-27-temporary-vs-permanent-spoofer',
    'fc-27-hwid-spoofer-error-codes',
    'fc-27-hardware-vs-transfer-market-ban',
    'how-to-get-unbanned-fc-27',
  ],
  'cloud-dma': [
    'fc-27-cloud-dma',
    'fc-27-dma-vs-internal-cheats',
    'fc-27-dma-requirements',
    'fc-27-dma-javelin-detection',
    'fc-27-cloud-dma-not-working',
  ],
  'skin-changer': [
    'fc-27-skin-changer',
    'fc-27-kit-changer',
    'fc-27-boots-gloves-changer',
    'fc-27-player-face-changer',
    'fc-27-skin-changer-vs-unlock-all',
  ],
};

/** Community threads paired with each product detail page */
export const productRelatedForumSlugs: Record<string, string[]> = {
  fc27: [
    'fc-27-ultimate-team-overview',
    'fc-27-rivals-and-champions-calendar',
    'fc-27-pro-clubs-online-flow',
    'fc-27-build-labels-and-version-strings',
    'fc-27-ea-javelin-kernel-role',
    'fc-27-server-authority-explained',
  ],
  'hwid-spoofer': ['fc-27-hwid-fingerprint-overview', 'fc-27-account-restriction-types'],
  'cloud-dma': ['fc-27-dma-architecture-basics', 'fc-27-dma-versus-software-readers'],
  'skin-changer': ['fc-27-stadium-cosmetic-boundaries', 'fc-27-cosmetic-only-loader-tabs'],
};

const productBase = PRODUCT_BASE;

const hwidAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Confirm the hardware flag',
    desc: 'Use this when the block follows the PC, not the account name. Read the EA Javelin hardware notes on this page and the build label before checkout.',
  },
  {
    num: '02',
    title: 'Review available access options',
    desc: 'The license includes the spoofer panel and the trace cleaner.',
  },
  {
    num: '03',
    title: 'Set Windows before the first spoof',
    desc: 'In Windows Security, turn HVCI and Core Isolation on. In firmware, turn TPM and Secure Boot on. Do both before the first session. Administrator rights on this PC are also required for the spoof and the cleaner.',
  },
  {
    num: '04',
    title: 'Change IDs, clean, then launch',
    desc: 'The portal guide order is the identifier change, then the bundled cleanup, then the game client.',
  },
];

const cloudDmaAcquisitionSteps: AcquisitionStep[] = [
  { num: '01', title: 'Check Windows and firmware', desc: 'Confirm that your Windows edition supports Hyper-V and turn on CPU virtualization in firmware.' },
  { num: '02', title: 'Confirm the build label', desc: 'Check the current Cloud DMA build label on this site before checkout. No extra product is required.' },
  { num: '03', title: 'Review checkout terms', desc: 'Current options, access terms and pricing are shown at checkout.' },
  { num: '04', title: 'Run the guided setup', desc: 'Install the Hyper-V environment and activate it over a stable internet connection.' },
];

const skinChangerAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Confirm EA SPORTS FC 27 client support',
    desc: 'The cosmetic client tracks EA SPORTS FC 27 patch builds. Email support with your Steam client version before checkout and ask which kits, boots, and stadium skins are still listed.',
  },
  {
    num: '02',
    title: 'Review cosmetic access terms',
    desc: 'The library itself does not change with the term. Current options, access terms and pricing are shown at checkout.',
  },
  {
    num: '03',
    title: 'Prepare Windows for the cosmetic client',
    desc: 'Before the first session, Windows Security needs HVCI and Core Isolation. Firmware needs TPM and Secure Boot.',
  },
  {
    num: '04',
    title: 'Choose looks inside the client',
    desc: 'When the portal has delivered access, open the lightweight client. For that session, pick kits, boots, or gloves for local preview in the EA SPORTS FC 27 client.',
  },
];

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Check the build label on {siteDomain} before checkout, and again after a EA SPORTS FC 27 patch or EA Javelin update.',
  },
  {
    num: '02',
    title: 'Choose your access tier',
    desc: 'Choose {cheatProduct} or the utility that matches the job. Review its features before checkout.',
  },
  {
    num: '03',
    title: 'Contact the team',
    desc: 'Windows setup, or payment details confirmed, and write to support with the order email ready if you need availability.',
  },
  {
    num: '04',
    title: 'Follow guided setup',
    desc: 'Follow the setup guide after you pay. Ask support if the install stalls. Match the current game build before you launch.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'A new EA SPORTS FC 27 title update or EA Javelin Anti-Cheat change can alter which modules still run. Check the build label on {siteDomain} before checkout or queue.';

const sharedLimitations =
  'Third-party tools can be detected, can stop after a patch, and can lead to account sanctions under EA Javelin Anti-Cheat on PC. Compatibility can change before this page is edited. No provider can promise permanent undetectability.';

const mainProductSystemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: '64-bit Windows 10 or Windows 11.' },
  { icon: 'reqShieldGuide', text: 'HVCI and Core Isolation on in Windows Security.' },
  { icon: 'reqSettings', text: 'TPM and Secure Boot on. Cloud DMA may be required for the full module set.' },
  { icon: 'reqSettings', text: 'EA app and Steam client for EA SPORTS FC 27 installed and updated.' },
];

const galleryRaw = {
  gpShowcase: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-cheats-showcase.webp',
    alt: 'EA SPORTS FC 27 gameplay with an overlay menu and session presets for Ultimate Team.',
    caption: 'FC27 menu overview',
    captionDesc: 'Mode presets and session controls shown over a live FC 27 match.',
  },
  gpGameplay: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-gameplay-match.webp',
    alt: 'EA SPORTS FC 27 match view with positioning assists and overlay toggles.',
    caption: 'Match overlay',
    captionDesc: 'Gameplay capture with positioning and finishing readouts on PC.',
  },
  gpFut: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-fut-menu.webp',
    alt: 'Football Ultimate Team squad screen in EA SPORTS FC 27 on PC.',
    caption: 'Ultimate Team',
    captionDesc: 'Squad hub with mode-specific preset slots for online play.',
  },
  gpClubs: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-pro-clubs-menu.webp',
    alt: 'Pro Clubs match lobby menu in EA SPORTS FC 27.',
    caption: 'Pro Clubs',
    captionDesc: 'Clubs lobby with Virtual Pro positioning aids called out in the menu.',
  },
  gpUtils: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-utilities-panel.webp',
    alt: 'FC 27 overlay utilities panel with session and safety toggles.',
    caption: 'Utilities panel',
    captionDesc: 'Misc utilities, config saves, and tunnel status in one column.',
  },
  gpMisc: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-misc-settings.webp',
    alt: 'EA SPORTS FC 27 third-party menu misc tab with hotkeys and stream options.',
    caption: 'Misc settings',
    captionDesc: 'Hotkeys, stream capture options, and named config profiles.',
  },
  gpOverlay: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-match-overlay.webp',
    alt: 'FC 27 match with player and ball readouts on the overlay.',
    caption: 'Pitch readout',
    captionDesc: 'Distance and pressure hints during online Division Rivals.',
  },
  gpOverlayPurple: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-overlay-purple.webp',
    alt: 'EA SPORTS FC 27 online match with purple-themed overlay markers.',
    caption: 'Online markers',
    captionDesc: 'Opponent spacing markers tuned for FUT Champions weekends.',
  },
  gpProClubs: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-pro-clubs-matchday.webp',
    alt: 'Pro Clubs matchday screen in EA SPORTS FC 27 with overlay active.',
    caption: 'Matchday',
    captionDesc: 'Clubs matchday UI before kick-off with overlay armed.',
  },
  gpClubsMenu: {
    width: 1280,
    height: 720,
    src: '/images/gameplay/fc27-clubs-match-menu.webp',
    alt: 'Darkened Pro Clubs match menu in FC 27 with customization shortcuts.',
    caption: 'Clubs menu',
    captionDesc: 'Pre-match Clubs menu with Virtual Pro appearance shortcuts.',
  },
} satisfies Record<
  string,
  {
    src: string;
    alt: string;
    caption: string;
    captionDesc: string;
    width: number;
    height: number;
    videoSrc?: string;
  }
>;

type GalleryKey = keyof typeof galleryRaw;

function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((key) => {
    const item: ProductSlide = galleryRaw[key];
    if (!item) throw new Error(`Missing gallery key: ${String(key)}`);
    const { src, alt, caption, captionDesc, width, height, videoSrc } = item;
    return {
      src,
      alt,
      caption,
      captionDesc,
      width,
      height,
      ...(videoSrc ? { videoSrc, kind: 'video' as const } : {}),
    };
  });
}

const heroOnlySlides = slide(...HERO_GALLERY_KEYS);
const showcaseSlides = slide(...SHOWCASE_GALLERY_KEYS);

const hwidGalleryRaw = {
  hwidSerialCheck: {
    src: '/images/hwid-spoofer/fc27-hwid-serial-panel.webp',
    width: 1600,
    height: 900,
    alt: 'Illustrated FC 27 hardware panel with disk, motherboard, GPU, MAC, and UUID rows.',
    caption: 'Hardware identification',
    captionDesc: 'Illustrated panel of disk, motherboard, GPU, MAC, and UUID rows. It is not an account-enforcement notice.',
  },
  hwidUefiSpoof: {
    src: '/images/hwid-spoofer/fc27-hwid-firmware-panel.webp',
    width: 1600,
    height: 900,
    alt: 'Illustrated FC 27 firmware screen with GPU and ethernet toggles and a seed field.',
    caption: 'Firmware controls',
    captionDesc: 'Illustrated firmware screen with GPU and ethernet toggles and a seed field. It does not clear an EA account sanction.',
  },
} satisfies Record<
  string,
  { src: string; alt: string; caption: string; captionDesc: string; width: number; height: number; videoSrc?: string }
>;

type HwidGalleryKey = keyof typeof hwidGalleryRaw;

function hwidSlide(...keys: HwidGalleryKey[]): ProductSlide[] {
  return keys.map((key) => {
    const item: ProductSlide = hwidGalleryRaw[key];
    const { src, alt, caption, captionDesc, width, height, videoSrc } = item;
    return {
      src,
      alt,
      caption,
      captionDesc,
      width,
      height,
      ...(videoSrc ? { videoSrc, kind: 'video' as const } : {}),
    };
  });
}

const hwidShowcaseSlides = hwidSlide(...HWID_GALLERY_KEYS);

const skinChangerShowcaseSlides: ProductSlide[] = [
  {
    src: '/images/skin-changer/fc27-skin-changer.webp',
    width: 1600,
    height: 900,
    alt: 'Three football kits on mannequins with boots and goalkeeper gloves in a stadium studio.',
    caption: 'Local cosmetics',
    captionDesc: 'Kits, boots, and gloves are a local preview. They are not Ultimate Team inventory.',
  },
];

function slugFromHref(href: string): string {
  const normalized = href.replace(/^\//, '').replace(/\/$/, '');
  for (const slug of ALL_UTILITY_PRODUCT_SLUGS) {
    if (normalized === slug || normalized.endsWith(`/${slug}`)) return slug;
  }
  const segment = href.replace(productBase, '').replace(/^\//, '').replace(/\/$/, '');
  if (!segment || segment === 'cheats' || segment === 'product') {
    return CHEATS_PRIMARY_SLUG;
  }
  return segment;
}

const tierAbout: Record<string, ProductPage['about']> = {
  fc27: [
    {
      type: 'p',
      text: 'Mode tabs cover Division Rivals, FUT Champions, Career, and Pro Clubs presets. Positioning and pass-weight sliders sit beside finishing assists tuned per mode. Offline Career tools are separated from online overlays so you can keep risky modules off competitive queues.',
    },
    { type: 'h2', text: 'Configuration and support' },
    {
      type: 'p',
      text: 'Named configs save from Misc. Setup notes ship in the portal. An EA SPORTS FC 27 title update or EA Javelin push can change which settings remain available online.',
    },
  ],
};

const tierBodies: Record<string, ProductPage['body']> = {
  fc27: [
    { type: 'h2', text: 'Checkout and delivery' },
    {
      type: 'p',
      text: 'The checkout page confirms the available access options. The portal provides delivery instructions after purchase. Open the build label before a match.',
    },
    { type: 'h2', text: 'Updates and compatibility' },
    {
      type: 'p',
      text: 'Compatibility can shift after an EA SPORTS FC 27 patch or an EA Javelin update. The full menu may need Cloud DMA on a supported Windows build. Check the EA app version, Steam build, and the label on {siteDomain} before you queue.',
    },
  ],
};

const utilityBodies: Record<string, ProductPage['body']> = {
  'hwid-spoofer': [
    { type: 'h2', text: 'Flags that stay with the machine' },
    {
      type: 'p',
      text: 'A hardware flag follows the PC. Changing the username does not move it. Refresh the identifiers, and if other rigs accept a sign-in and this one rejects every new account. Disk serials are rewritten in the panel. MAC addresses, GPU IDs, and related fingerprints are in that same pass. Sign-in can then use a clean hardware profile. A sanction that remains on the account is not lifted.',
    },
    { type: 'h2', text: 'EA Javelin and hardware flags' },
    {
      type: 'p',
      text: 'EA SPORTS FC 27 on PC uses EA Javelin Anti-Cheat at kernel level while the game runs. Spoofing hardware identifiers can conflict with the game terms and can bring new penalties. It does not lift a sanction that is still on the account. Enforcement can change after a title update. Read this page and confirm the title before checkout.',
    },
    { type: 'h2', text: 'Cleanup that ships with the license' },
    {
      type: 'p',
      text: 'A cleaner is included and it removes leftover traces after the spoof. Finish the identifier changes, run that cleanup, and start the game in the order the current portal guide gives.',
    },
    { type: 'h2', text: 'Requirements on this PC' },
    {
      type: 'p',
      text: 'Windows 10 or 11, 64-bit, is the OS here. The spoof and the cleaner need administrator rights. In Windows Security, HVCI and Core Isolation stay on. Internet stays up for activation and updates. In firmware, TPM and Secure Boot stay on.',
    },
  ],
  'cloud-dma': [
    { type: 'h2', text: 'Hyper-V setup on one PC' },
    { type: 'p', text: 'The installer provisions a virtual environment on your gaming PC. Activation uses an encrypted service connection.' },
    { type: 'h2', text: 'What you need before checkout' },
    { type: 'p', text: 'Cloud DMA is the infrastructure layer for the full menu on one Windows PC.' },
  ],
  'skin-changer': [
    { type: 'h2', text: 'What the client previews' },
    {
      type: 'p',
      text: 'This lightweight client swaps local assets for kits, boots, and stadium cosmetics in the EA SPORTS FC 27 client. You do not buy each look for preview. Nothing is written to your live EA inventory.',
    },
    { type: 'h2', text: 'Seen on your display alone' },
    {
      type: 'p',
      text: 'Previews stay on your machine. Other players see whatever your account owns. Store unlocks and collection progress stay unchanged. Closing the client restores default looks.',
    },
    { type: 'h2', text: 'The supported list can move' },
    {
      type: 'p',
      text: 'A EA SPORTS FC 27 patch can remove outfits or gear skins from the current library. A Windows update can affect the loader too. Before purchase, ask support whether your Steam client build is still listed. A cosmetic client can still conflict with game terms and can lead to account action.',
    },
    { type: 'h2', text: 'PC setup for the cosmetic client' },
    {
      type: 'p',
      text: 'Windows 10 or 11 is required, with HVCI and Core Isolation on, and with TPM and Secure Boot on. After purchase you also need loader access.',
    },
  ],
};

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  fc27: {
    images: showcaseSlides,
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: mainProductSystemRequirements,
    fullFeatures: [
      'Mode presets for Rivals and Champions',
      'Positioning and pass-weight sliders',
      'Finishing assist tuning',
      'Pro Clubs Virtual Pro assists',
      'Career offline tool separation',
      'Timed finishing readouts where supported',
      'AI Auto Play limits in offline modes',
      'Player attribute readouts',
      'PlayStyles+ reference panel',
      'Stream-proof capture',
      'Save and load config profiles',
      'Menu key and panic key',
      'Cloud DMA status',
    ],
    overview: {
      title: 'FC27 Cheats on Windows PC',
      paragraphs: [
        'The menu groups settings by Football Ultimate Team, Career, and Pro Clubs so online and offline modules stay separated. Check the build label on {siteDomain} before you enable anything in Division Rivals or FUT Champions.',
        'Positioning and pass-weight sliders are adjustable per mode. Finishing assists, where listed for your build, are toggles—not guarantees about match outcomes EA records on its servers.',
        'Misc holds stream-proof capture, named configs, and Cloud DMA status when your checkout tier includes infrastructure modules.',
      ],
    },
  },
  'hwid-spoofer': {
    images: hwidShowcaseSlides,
    goodToKnow:
      'Run the identifier change and the cleaner, in the portal guide order, before you open the EA SPORTS FC 27 client that raised the hardware flag. Open the EA Javelin notes on the build label again before checkout.',
    limitations:
      'This product is for hardware ID flags. An account sanction that is still active stays active. Spoofing can conflict with game terms and can bring new penalties. An EA Javelin or client update can change hardware enforcement without a warning on this page first.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11, 64-bit.' },
      { icon: 'reqShieldGuide', text: 'In Windows Security, HVCI and Core Isolation on.' },
      { icon: 'reqSettings', text: 'Administrator rights for the spoof and the cleaner.' },
      { icon: 'reqWifi', text: 'Internet that stays up for activation and updates.' },
      { icon: 'reqSettings', text: 'TPM and Secure Boot on, in BIOS/UEFI.' },
    ],
    fullFeatures: [
      'Disk serial rewrite',
      'MAC address rewrite',
      'GPU identifier rewrite',
      'Related hardware fingerprints',
      'Trace cleaner in the license',
      'Hardware flag on this PC',
      'Does not clear an account sanction',
    ],
    overview: {
      title: 'A refresh when the block is this PC',
      paragraphs: [
        'Start here after an EA Javelin hardware flag on this EA SPORTS FC 27 PC. Refresh disk serials on this machine. The same pass covers MAC addresses, GPU IDs, and related fingerprints. A cleaner is in the package. This is a spoof tool for the machine, not a pardon for the account.',
        'Other computers can launch EA SPORTS FC 27 with a new login while this one fails at Steam launch or install. A sanction stored on the game account stays. Spoofing only addresses machine-level refusal tied to hardware.',
      ],
    },
  },
  'cloud-dma': {
    images: [{
      src: '/images/cloud-dma/fc27-cloud-dma-slider.webp',
      width: 1600,
      height: 900,
      alt: 'Gaming PC linked by a data beam to a cloud server, with a football pitch on the monitor.',
      caption: 'Hosted connection',
      captionDesc: 'Cloud DMA is the hosted layer for one Windows PC. It is not a gameplay feature list.',
    }],
    goodToKnow: 'Cloud DMA is the hosted layer for one Windows PC. The full menu does not run without this license on supported builds.',
    limitations: 'Cloud DMA is the infrastructure layer. It is designed for one PC. Setups that require an external DMA device or a second physical computer are outside its scope.',
    systemRequirements: [
      { icon: 'reqWindows', text: '64-bit Windows 10 or 11 with Hyper-V available. Pro, Enterprise or Education is recommended.' },
      { icon: 'reqSettings', text: 'Intel VT-x or AMD-V enabled in firmware, with TPM and Secure Boot on.' },
      { icon: 'reqShieldGuide', text: 'HVCI and Core Isolation enabled in Windows Security.' },
      { icon: 'reqSettings', text: 'At least 8 GB RAM. 16 GB is recommended.' },
      { icon: 'reqWifi', text: 'Stable broadband for activation and ongoing connectivity.' },
    ],
    fullFeatures: ['Single-PC setup', 'Guided Hyper-V installation', 'Encrypted activation', 'Required for the full menu'],
    overview: {
      title: 'Cloud DMA on one Windows PC',
      paragraphs: [
        'Cloud DMA runs its virtual environment on your gaming PC. The installer sets up Hyper-V and activates the service over an encrypted connection.',
        'Read the Windows and firmware requirements on this page before you order. Cloud DMA is the only extra license the full menu needs.',
      ],
    },
  },
  'skin-changer': {
    images: skinChangerShowcaseSlides,
    goodToKnow:
      'Kits, boots, and gloves preview inside your EA SPORTS FC 27 client only. Ultimate Team inventory does not change. Confirm the cosmetic is in the current library before checkout.',
    limitations:
      'A cosmetic client can still conflict with game terms and can lead to account action under EA Javelin. Previews are not owned goods, and they are not written to your EA inventory. They end when the client exits. A patch or a Windows update can change which EA SPORTS FC 27 cosmetics are listed.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11, 64-bit.' },
      { icon: 'reqShieldGuide', text: 'Core Isolation and HVCI enabled in Windows Security.' },
      { icon: 'reqSettings', text: 'Secure Boot and TPM enabled in BIOS/UEFI.' },
      { icon: 'reqWifi', text: 'Internet, plus loader access, after you purchase.' },
    ],
    fullFeatures: [
      'Kit previews',
      'Boot previews',
      'Goalkeeper glove previews',
      'Created-player appearance previews',
      'EA SPORTS FC 27 client local swap',
      'Lightweight cosmetic client',
      'Visible to you only in game',
      'Preview ends when the client exits',
      'Windows 10 and Windows 11 support',
    ],
    overview: {
      title: 'Cosmetics on your client, not in inventory',
      paragraphs: [
        'Skin Changer loads kits, boots, and stadium looks for local preview in the EA SPORTS FC 27 client. You do not purchase each cosmetic for preview.',
        'Other players still see your owned cosmetics. Nothing is written to your live EA inventory. Before you purchase, confirm the skin list matches your client patch.',
      ],
    },
  },
};

const utilityAcquisitionSteps: Record<UtilityProductSlug, AcquisitionStep[]> = {
  [HWID_SPOOFER_SLUG]: hwidAcquisitionSteps,
  [CLOUD_DMA_SLUG]: cloudDmaAcquisitionSteps,
  [SKIN_CHANGER_SLUG]: skinChangerAcquisitionSteps,
};

const utilityAcquisitionTitles: Record<UtilityProductSlug, string> = {
  [HWID_SPOOFER_SLUG]: 'Order for this HWID license',
  [CLOUD_DMA_SLUG]: 'Setting up Cloud DMA',
  [SKIN_CHANGER_SLUG]: 'Before the cosmetic client',
};

function buildTierPages(t: Translations): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayName = CHEAT_PRODUCT_NAME;
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      headline: 'FC 27 Trainer Menu for Ultimate Team and Pro Clubs',
      subtitle: cheat.heroDesc ?? cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
      relatedForumSlugs: productRelatedForumSlugs[slug] ?? [],
    };
  });
}

function findProductCard(t: Translations, slug: UtilityProductSlug) {
  const match = (items: Translations['products']['items']) =>
    items.find((item) => slugFromHref(item.href) === slug);
  return match(t.products.items) ?? match(getTranslations('en').products.items);
}

const utilityHeadlines: Record<UtilityProductSlug, string> = {
  'hwid-spoofer': 'FC 27 HWID Spoofer for Windows PCs',
  'cloud-dma': 'FC 27 Cloud DMA for one Windows PC',
  'skin-changer': 'FC 27 Skin Changer for kits and stadiums',
};

function buildUtilityPages(t: Translations): ProductPage[] {
  return UTILITY_PRODUCT_SLUGS.flatMap((slug) => {
    const product = findProductCard(t, slug);
    const content = productContent[slug];
    if (!product || !content) return [];

    return [
      {
        slug,
        kind: 'utility' as const,
        badge: product.badge,
        category: product.category,
        name: product.title,
        title: product.title,
        headline: utilityHeadlines[slug],
        subtitle: product.subtitle,
        desc: product.desc,
        features: product.features,
        more: Math.max(0, content.fullFeatures.length - product.features.length),
        buyUrl: checkoutForSlug(slug),
        images: content.images,
        overview: content.overview,
        acquisition: {
          title: utilityAcquisitionTitles[slug],
          steps: utilityAcquisitionSteps[slug],
        },
        goodToKnow: content.goodToKnow,
        limitations: content.limitations,
        fullFeatures: content.fullFeatures,
        systemRequirements: content.systemRequirements,
        body: utilityBodies[slug] ?? [],
        relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
        relatedForumSlugs: productRelatedForumSlugs[slug] ?? [],
      },
    ];
  });
}

export function getProductPages(locale: SiteLocale): ProductPage[] {
  const t = getTranslations(locale);
  return [...buildTierPages(t), ...buildUtilityPages(t)].map((page) =>
    deepApplySiteTokens(applyProductCopy(page, locale)),
  );
}

export function getCheatPages(locale: SiteLocale) {
  return getProductPages(locale).filter((p) => p.kind === 'tier');
}

export function getProductPage(slug: string, locale: SiteLocale) {
  return getProductPages(locale).find((p) => p.slug === slug);
}

/** Tier slugs for sitemap extras, store lives at `PRODUCT_BASE` only. */
export function getAllProductSlugs(): string[] {
  const slugs = getAllCheatSlugs();
  const catalog = new Set<string>(CHEAT_PRODUCT_SLUGS);
  for (const slug of slugs) {
    if (!catalog.has(slug as (typeof CHEAT_PRODUCT_SLUGS)[number])) {
      throw new Error(`Cheat slug "${slug}" missing from CHEAT_PRODUCT_SLUGS in src/config/catalog.ts`);
    }
  }
  return [];
}

export function getHwidSpooferPage(locale: SiteLocale) {
  return getProductPage(HWID_SPOOFER_SLUG, locale);
}

export function getUtilityPages(locale: SiteLocale) {
  return getProductPages(locale).filter((p) => p.kind === 'utility');
}

export function utilityProductPath(slug: UtilityProductSlug): string {
  return UTILITY_PRODUCT_PATHS[slug];
}

export function getAllCheatSlugs() {
  return getCheatPages('en').map((p) => p.slug);
}

export function getHeroSlides(_locale: SiteLocale): ProductSlide[] {
  return heroOnlySlides;
}

function acquisitionTitleFor(productName: string) {
  return `How to get ${productName}`;
}

function buildEnglishProductCopyBundle(): ProductCopyBundle {
  const tierSlugs = ['fc27'] as const;
  const utilitySlugs = ALL_UTILITY_PRODUCT_SLUGS;

  const tiers = Object.fromEntries(
    tierSlugs.map((slug) => {
      const content = productContent[slug];
      const displayName = CHEAT_PRODUCT_NAME;
      return [
        slug,
        {
          about: tierAbout[slug],
          body: tierBodies[slug] ?? [],
          overview: content.overview,
          goodToKnow: content.goodToKnow,
          limitations: content.limitations,
          acquisitionTitle: acquisitionTitleFor(displayName),
        },
      ];
    }),
  ) as ProductCopyBundle['tiers'];

  const utilities = Object.fromEntries(
    utilitySlugs.map((slug) => {
      const content = productContent[slug];
      return [
        slug,
        {
          body: utilityBodies[slug] ?? [],
          overview: content.overview,
          goodToKnow: content.goodToKnow,
          limitations: content.limitations,
          acquisitionTitle: utilityAcquisitionTitles[slug],
          acquisitionSteps: utilityAcquisitionSteps[slug],
          systemRequirements: content.systemRequirements.map((r) => r.text),
        },
      ];
    }),
  ) as ProductCopyBundle['utilities'];

  return {
    sharedGoodToKnow,
    sharedLimitations,
    acquisitionSteps: defaultAcquisitionSteps.map(({ num, title, desc }) => ({ num, title, desc })),
    systemRequirements: mainProductSystemRequirements.map((r) => r.text),
    gallery: Object.values(galleryRaw).map(({ alt, caption, captionDesc }) => ({
      alt,
      caption,
      captionDesc,
    })),
    tiers,
    utilities,
  };
}

registerProductCopyBundle(buildEnglishProductCopyBundle());

export const heroSlides = getHeroSlides('en');

function applyProductCopy(page: ProductPage, _locale: SiteLocale): ProductPage {
  return page;
}
