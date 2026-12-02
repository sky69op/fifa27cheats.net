import type { Translations } from './types';
import {
  HWID_SPOOFER_PATH,
  PRODUCT_BASE,
  PRODUCTS_HUB_PATH,
  SITE_DOMAIN,
  SITE_NAME,
  SKIN_CHANGER_PATH,
  CLOUD_DMA_PATH,
} from '../config/site';

const productBase = PRODUCT_BASE;

export const en: Translations = {
  site: {
    name: SITE_NAME,
    domain: SITE_DOMAIN,
    title: 'FC27 Cheats for Windows | EA SPORTS FC 27 Trainer Menu',
    description:
      'Windows FC27 Cheats for EA SPORTS FC 27: match trainer toggles, mode-specific menus for Ultimate Team and Career, pitch radar, and stream-proof overlay on supported builds.',
  },
  nav: [
    {
      id: 'products',
      href: PRODUCTS_HUB_PATH,
      label: 'Products',
      shortLabel: 'Products',
      sheetLabel: 'Browse products',
    },
    { id: 'blog', href: '/blog/', label: 'Blog', sheetLabel: 'Read the blog' },
    { id: 'forum', href: '/forum/', label: 'Forum', sheetLabel: 'Open the forum' },
    { id: 'faq', href: '/faq/', label: 'FAQ', sheetLabel: 'Pre-purchase questions' },
    { id: 'support', href: '/support/', label: 'Support', sheetLabel: 'Get support' },
  ],
  hero: {
    status: 'Online',
    eyebrow: 'FC27 Cheats',
    titleLead: 'FC27 Cheats',
    titleAccent: ' for Windows',
    subtitle:
      'Private {cheatProduct} for EA SPORTS FC 27 on Windows: Ultimate Team, Career, Clubs, and Virtual Pro tabs in one overlay. Set finishing timing, skill-move cues, pitch radar, and stream-proof capture. Match the live build label on {siteDomain} before you open the menu.',
    ctaPrimary: 'View products',
    metrics: [
      { label: 'Windows', strong: '10 and 11' },
      { label: 'Cloud DMA', strong: 'Required' },
      { label: 'Menu groups', strong: '~8' },
      { label: 'Client', strong: 'Steam' },
    ],
    statusPills: [
      'Ultimate Team',
      'Career',
      'Clubs',
      'Virtual Pro',
      'Match trainer',
      'Pitch radar',
      'Stream-proof',
      'Cloud DMA',
      'Configs',
    ],
  },
  features: {
    eyebrow: 'Menu',
    title: 'Ultimate Team, Career, Clubs, and Virtual Pro in one menu',
    subtitle:
      'Each mode has its own tab so Career training tweaks do not leak into a Clubs session. The match trainer, pitch radar, and Misc controls sit alongside those mode groups.',
    items: [
      {
        title: 'Ultimate Team',
        subtitle: 'Squad and match toggles for FUT sessions.',
        desc: 'The FUT tab groups chemistry readouts, stamina hints, and match-trainer switches you can enable before kickoff. Nothing here promises pack odds or Division Rivals results — the rows only expose what the menu lists for that build.',
        bullets: ['Squad readouts', 'Stamina hints', 'Match trainer link', 'Kickoff presets', 'Per-build toggles'],
        tags: ['FUT', 'Ultimate Team', 'online'],
        bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
      },
      {
        title: 'Career',
        subtitle: 'Manager and player career helpers.',
        desc: 'Career mode covers training sim shortcuts, youth scout labels, and transfer-window reminders shown on the overlay. Use it in single-player saves where the menu tab is enabled for your tier.',
        bullets: ['Training shortcuts', 'Youth labels', 'Transfer reminders', 'Sim controls', 'Save-specific profiles'],
        tags: ['Career', 'manager', 'player'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
      },
      {
        title: 'Clubs',
        subtitle: 'Pro Clubs positioning on the pitch.',
        desc: 'Clubs mode adds teammate distance, role markers, and stamina rows for 11v11 Pro Clubs. Filters can hide keepers or highlight attackers so the overlay stays readable in tight boxes.',
        bullets: ['Role markers', 'Teammate distance', 'Stamina rows', 'Position filters', 'Club-only profile slot'],
        tags: ['Clubs', 'Pro Clubs', '11v11'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
      },
      {
        title: 'Virtual Pro',
        subtitle: 'Build feedback for your Pro avatar.',
        desc: 'Virtual Pro shows attribute deltas, skill-move cues, and weak-foot reminders tied to your online Pro. The tab mirrors in-club and drop-in sessions when Virtual Pro modules are marked online on the build label.',
        bullets: ['Attribute readouts', 'Skill cues', 'Weak-foot hint', 'Drop-in filter', 'Pro-only hotkeys'],
        tags: ['Virtual Pro', 'Pro', 'attributes'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-3',
      },
      {
        title: 'Match trainer',
        subtitle: 'Finishing timing and skill-move assists.',
        desc: 'The trainer tab sets timed finishing guides, powered shot indicators, and optional skill-move prompts. Each switch is independent so you can limit help to practice or friendly matches if your tier allows.',
        bullets: ['Timed finishing guide', 'Powered shot cue', 'Skill prompts', 'Practice filter', 'Intensity slider'],
        tags: ['trainer', 'finishing', 'skills'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-3',
      },
      {
        title: 'Pitch radar',
        subtitle: 'Top-down spacing for online matches.',
        desc: 'Pitch radar is a separate 2D window with range, zoom, and filters for teammates, opponents, and the ball. It is not a duplicate of the on-pitch player column.',
        bullets: ['2D pitch map', 'Range and zoom', 'Teammate filter', 'Opponent filter', 'Ball marker'],
        tags: ['radar', 'pitch', 'spacing'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-4',
      },
      {
        title: 'Stream-proof and configs',
        subtitle: 'Hide the overlay, keep the setup.',
        desc: 'Stream-proof capture keeps the menu off recordings. Named configs save trainer, radar, and mode-tab settings so the next kickoff starts from the same layout. Cloud DMA has to be connected before the full module list is available.',
        bullets: ['Stream-proof capture', 'Save and load profiles', 'Menu and panic keys', 'Cloud DMA status', 'Windows 10 and 11'],
        tags: ['stream-proof', 'configs', 'cloud dma'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-4',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why these cheats',
    title: 'The {gameName} menu is written out before checkout',
    subtitle:
      'The product page names the same menu groups: Ultimate Team, Career, Clubs, Virtual Pro, match trainer, pitch radar, Cloud DMA, and Misc. Checkout shows the current access terms. A live label is not a promise against {antiCheat} sanctions.',
    usLabel: '{siteName}',
    otherLabel: 'Other providers',
    variesLabel: 'Varies',
    rows: [
      {
        title: 'Build label before a session',
        desc: 'Open the label on {siteDomain} after a {gameName} patch or a {antiCheat} update. Yesterday’s build can already be out of date.',
      },
      {
        title: 'Mode tabs stay separate',
        desc: 'Ultimate Team, Career, Clubs, and Virtual Pro each have their own tab. Match trainer and pitch radar sit on shared rows so a Career profile does not overwrite Clubs toggles.',
      },
      {
        title: 'Tickets with the order email',
        desc: 'Order and setup questions go through the support page. Include the order email, the Windows build, Steam client version, and whether {antiCheat} is running on this PC.',
      },
      {
        title: 'One switch per option',
        desc: 'Every listed option has its own switch. After a patch, open each mode tab and Misc to see which modules still run on your tier.',
      },
      {
        title: 'The same PC baseline as {antiCheat}',
        desc: 'Windows 10 and 11 with TPM, Secure Boot, and Core Isolation left as {antiCheat} already expects. The full module set needs Cloud DMA connected.',
      },
      {
        title: 'Hardware IDs are a separate license',
        desc: 'Changing hardware identifiers is its own utility. How many times a purchase can move machines is stated at checkout.',
      },
    ],
    metrics: [
      {
        value: 'Win',
        title: 'Windows 10 and 11',
        desc: '{cheatProduct} is listed for 64-bit Windows 10 and Windows 11. macOS and Linux are outside that list.',
      },
      {
        value: 'DMA',
        title: 'Cloud DMA before the full set',
        desc: 'Checkout states Cloud DMA is required before every module can run on a supported build. The misc tab shows whether that tunnel is up.',
      },
      {
        value: '8',
        title: 'Menu groups',
        desc: 'Ultimate Team, Career, Clubs, Virtual Pro, match trainer, pitch radar, Cloud DMA, and Misc. Profiles save and load from Misc.',
      },
    ],
  },
  setup: {
    eyebrow: 'Setup guide',
    titleLead: 'From the portal to kickoff in',
    titleHighlight: 'three short steps',
    intro:
      'The {gameShort} menu arrives through the checkout portal. Download the loader, set a session profile, and open the Steam {gameName} client only after the build label says the package is current.',
    ctaPrimary: 'View product',
    ctaSecondary: 'Read the setup FAQ',
    ctaPrimaryHref: productBase,
    ctaSecondaryHref: '/faq/',
    steps: [
      {
        step: 'Step 1',
        title: 'Download the Windows loader from the portal',
        desc: 'Finish checkout, open the portal, and take the current Windows loader from that page.',
      },
      {
        step: 'Step 2',
        title: 'Enable the mode tabs you will use',
        desc: 'Start the loader, then turn on Ultimate Team, Career, Clubs, or Virtual Pro modules plus match trainer and radar settings for that session.',
      },
      {
        step: 'Step 3',
        title: 'Match the build label, then open Steam',
        desc: 'Check the build label, start the {gameName} client from Steam, and store the profile in the portal for the next match.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Platform support',
    title: 'Built for a Windows PC.',
    subtitle: 'Recheck the build label after a {gameName} patch or a {antiCheat} update before you queue.',
    items: [
      'Windows 10 and 11',
      '{gameName}',
      'Cloud DMA',
      'TPM and Secure Boot',
      '{antiCheat} on PC',
      'Config save and load',
      'External loader',
    ],
  },
  cheats: {
    eyebrow: 'Main product',
    title: 'FC27 Cheats',
    subtitle:
      'Mode tabs for Ultimate Team, Career, Clubs, and Virtual Pro, plus match trainer, pitch radar, stream-proof capture, and Misc controls.',
    viewAll: 'View product details',
    explore: 'Explore',
    items: [
      {
        badge: 'Main product',
        tier: 'Private',
        name: 'FC27 Cheats',
        title: 'FC27 Cheats',
        desc: 'A Windows menu for EA SPORTS FC 27 with separate Ultimate Team, Career, Clubs, and Virtual Pro tabs, match trainer toggles, and pitch radar. Cloud DMA has to be connected before the full set runs.',
        homeDesc:
          'FC27 Cheats with mode menus and pitch radar on supported Windows builds. Check the build label before checkout.',
        heroDesc:
          'Pick the mode tab for your session, set match trainer and radar, then match the live build before you launch {gameName}.',
        features: [
          'Ultimate Team tab',
          'Career tab',
          'Clubs tab',
          'Virtual Pro tab',
          'Match trainer',
          'Pitch radar',
          'Cloud DMA',
        ],
        more: 10,
        href: productBase,
        variant: 'essential',
      },
    ],
  },
  products: {
    eyebrow: 'Store',
    title: 'Trainer menu, utilities, and other licenses',
    subtitle:
      'Compare {cheatProduct} and the utilities on this grid. Open a product page for the feature list and the checkout link.',
    viewAll: 'View all cheats',
    backToCheats: 'Back to product',
    showcaseHeading: 'Product Overview',
    experience: {
      eyebrow: 'Experience',
      title: 'Menu layers after the portal opens',
      subtitle:
        'The shots above are the {gameShort} menu: mode tabs, match trainer, pitch radar, and misc. The notes below explain each group and how the portal opens after checkout.',
      previewLabel: 'In-client layers',
      accessDividerTop: 'Preview',
      accessDividerBottom: 'Access',
    },
    hwidPage: {
      showcaseHeading: 'Panel captures',
      overviewSubtitle:
        'Which identifiers the panel rewrites, how {antiCheat} fingerprints this PC, and how a machine flag differs from an account sanction on {gameName}.',
      highlights: {
        eyebrow: 'At a glance',
        title: 'A panel for flagged {gameShort} PCs',
        desc: 'After a hardware flag, the panel can rewrite disk serials, MAC addresses, GPU IDs, and TPM-related rows {antiCheat} may store. The aim is a clean sign-in on this machine.',
      },
      featuresSection: {
        eyebrow: 'Listed rows',
        title: 'Fingerprint rows on this page',
        desc: 'Each row names a fingerprint the panel edits, or an anti-cheat family described here.',
      },
      experience: {
        eyebrow: 'After checkout',
        title: 'Panel notes, then the portal order',
        subtitle:
          'Panel callouts stay on the left. License delivery and the setup order stay on the right.',
        previewLabel: 'Panel shots',
        accessDividerTop: 'Panel',
        accessDividerBottom: 'Order',
      },
      highlightsMore: '{count} further rows are in the feature table lower on the page.',
    },
    utilityPages: {
      'cloud-dma': {
        showcaseHeading: 'Cloud DMA setup',
        overviewSubtitle: 'Check the Windows edition, Hyper-V, and the extra purchases before you order.',
        highlights: {
          eyebrow: 'In short',
          title: 'Hyper-V on the same gaming PC',
          desc: 'The guided installer builds the virtual environment and activates the service over an encrypted connection the full {gameShort} menu expects.',
        },
        featuresSection: {
          eyebrow: 'Included',
          title: 'What the Cloud DMA license covers',
          desc: 'The license covers Cloud DMA setup on this Windows PC for {cheatProduct}.',
        },
        experience: {
          eyebrow: 'Setup',
          title: 'Purchase, then activation',
          subtitle: 'Finish the Windows and Hyper-V checks before you run the installer.',
          previewLabel: 'Setup',
          accessDividerTop: 'Setup',
          accessDividerBottom: 'Order',
        },
        highlightsMore: '{count} more capability rows are further down this page.',
      },
      'skin-changer': {
        showcaseHeading: 'Client preview frames',
        overviewSubtitle:
          'Where kits, boots, and stadium cosmetics render locally, what never syncs to {gamePublisher} servers, and how to confirm a look is listed before checkout.',
        highlights: {
          eyebrow: 'Library',
          title: 'FC kits and cosmetics on this PC only',
          desc: 'Home, away, and third kits, boots, and ball trails show up in a client-side preview library. Nothing here claims to unlock items on EA servers.',
        },
        featuresSection: {
          eyebrow: 'Groups',
          title: 'Cosmetic groups in the library',
          desc: 'These cosmetic types open once the skin utility license is active.',
        },
        experience: {
          eyebrow: 'When access arrives',
          title: 'Frames first, portal access second',
          subtitle: 'Frame notes stay on the left. The right side covers portal access and how the preview client is set up.',
          previewLabel: 'Shots',
          accessDividerTop: 'Frames',
          accessDividerBottom: 'Order',
        },
        highlightsMore: '{count} cosmetic rows continue lower on the page.',
      },
    },
    swipeHint: 'Swipe for more screenshots',
    checkoutEyebrow: 'Checkout',
    checkoutSelect: 'Select subscription',
    checkoutSingle: 'Purchase option',
    checkoutTotal: 'Total',
    bestValue: 'Best value',
    planWeekly: '1 Week',
    planWeeklyNote: '7 days',
    planMonthly: 'Monthly',
    planLifetime: 'Lifetime',
    planOneTime: 'One-time access',
    planPerMonth: '31 days of access',
    planOneTimeNote: 'Unlimited access',
    get: 'Get',
    explore: 'Explore',
    buyNow: 'View Purchase Options',
    viewDetails: 'View details',
    items: [
      {
        badge: 'Available',
        category: 'Hardware utility',
        title: 'HWID panel for {gameShort} PCs',
        subtitle:
          'Disk serials, MAC addresses, GPU IDs, and TPM rows get a new pass when {antiCheat} flags this PC. A cleaner runs before the next sign-in.',
        desc: 'After a hardware flag, this license rewrites disk serials, MAC addresses, GPU IDs, and related fingerprints {antiCheat} may collect. Trace cleanup is in the same license.',
        features: ['Disk serial rewrite', 'MAC rewrite', 'GPU ID rewrite', 'TPM row handling', 'Cleaner in the license'],
        more: 0,
        href: HWID_SPOOFER_PATH,
      },
      {
        badge: 'Available',
        category: 'Single-PC infrastructure',
        title: 'Cloud DMA',
        subtitle: 'Hyper-V on one Windows PC, with a guided install and encrypted activation.',
        desc: 'Cloud DMA sets up Hyper-V on one Windows PC and activates over an encrypted connection. Read the requirements on the Cloud DMA page before you order.',
        features: ['Single-PC setup', 'Guided Hyper-V installation', 'Encrypted activation', 'Required for the full menu'],
        more: 0,
        href: CLOUD_DMA_PATH,
      },
      {
        badge: 'Available',
        category: 'On-screen cosmetics',
        title: '{gameShort} kit and stadium preview',
        subtitle:
          'Kit, boot, and stadium visuals drawn on this PC for preview only — not unlocks on official EA servers.',
        desc: 'A small client previews home, away, and goalie kits, boots, and ball trails on your screen. The look stays on this PC and is not written into your live {gameName} inventory.',
        features: ['Home kit preview', 'Away kit preview', 'Boot visual preview', 'Stadium theme preview', 'Local preview only'],
        more: 0,
        href: SKIN_CHANGER_PATH,
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: '{gameShort} guides',
    subtitle:
      'Guides on Ultimate Team setup, Career sim tricks, Clubs positioning, Virtual Pro builds, Cloud DMA, cosmetic tools, and {antiCheat} troubleshooting for Steam.',
    latestTitle: 'FC27 cheat guides for modes, trainer, DMA, and setup',
    authorBio:
      '{siteName} writes these notes from the current Windows menu. The byline is the shop, and a guide gets a new updated date only when its text changes.',
    latestSubtitle:
      'Filter by mode tabs, match trainer, Cloud DMA, Skin Changer, HWID tools, or {antiCheat} errors.',
    filterAll: 'All articles',
    emptyFilter: 'No articles match this filter.',
    emptyArchive: 'No articles yet. New guides will show up here.',
    viewAll: 'View all articles',
    read: 'Read full article',
    articleActionsAria: 'Continue reading',
    buyCta: 'Buy {cheatProduct}',
    buyHwidCta: 'Buy the HWID license',
    moreArticles: 'More articles',
    sidebarAria: 'Article sidebar',
    tocTitle: 'In this article',
    relatedTitle: 'Related guides',
    filterToolbarAria: 'Filter articles by topic',
    items: [],
  },
  workflow: {
    eyebrow: 'How it works',
    badge: '4 easy steps',
    titleBefore: 'From the build label to',
    titleHighlight: 'a saved profile.',
    subtitle: 'Four steps from the live build label to a portal profile you can load before the next {gameShort} match.',
    ctaLabel: 'View product',
    ctaHref: productBase,
    ctaSecondary: 'Setup FAQ',
    ctaSecondaryHref: '/faq/',
    items: [
      {
        num: '01',
        phase: 'Before purchase',
        title: 'Check the live build',
        desc: 'Open {siteDomain} and read the build label before you pay or start the Steam client.',
      },
      {
        num: '02',
        phase: 'Checkout',
        title: 'Pick the matching product',
        desc: 'Take {cheatProduct}, or a utility when the problem is this PC, {antiCheat}, or a license limit.',
      },
      {
        num: '03',
        phase: 'Loader',
        title: 'Load the menu and set modules',
        desc: 'Download the loader from the portal, enable mode tabs, and set match trainer and radar before you enter a lobby.',
      },
      {
        num: '04',
        phase: 'In-game',
        title: 'Store the profile',
        desc: 'Save the menu profile in the portal so the next session starts from those mode and trainer settings.',
      },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: '{siteName} help for orders, setup, and licenses',
    subtitle: 'Sort out an order, find setup notes, or look up a question that already has an answer.',
    channels: [
      {
        id: 'tickets',
        title: 'Support tickets',
        desc: 'Sign in for help with an order, a license, or an install, and keep the replies in one thread.',
        linkLabel: 'Open a ticket',
      },
      {
        id: 'documentation',
        title: 'Setup guides',
        desc: 'Find install steps, where the license key is shown, and notes on common loader errors.',
        linkLabel: 'View setup guides',
      },
      {
        id: 'faq',
        title: 'Common questions',
        desc: 'Answers on payment, delivery, license access, and where an order stands.',
        linkLabel: 'Read the FAQ',
      },
    ],
    ticketTitle: 'What to include in a ticket',
    ticketItems: [
      { title: 'Order email', desc: 'Include the order email for payment or delivery questions.' },
      {
        title: 'Setup details',
        desc: 'For a technical issue, include the product name, the Windows build, Steam client version, and whether {antiCheat} is running.',
      },
      { title: 'The failed step', desc: 'Name the step that failed and paste the exact error or attach a screenshot.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions to settle before checkout.',
    subtitle: 'Steam, {antiCheat}, Cloud DMA, display mode, access length, and moving a license to another PC.',
    items: [
      {
        num: '01',
        q: 'Where do I see if the {gameShort} menu is current?',
        a: 'The build label lives on {siteDomain}. Open it after a {gameName} Steam patch and after a {antiCheat} update.',
      },
      {
        num: '02',
        q: 'Does {gameName} need the Steam client?',
        a: 'Yes. {gameName} runs through Steam on 64-bit Windows 10 or Windows 11. Keep the client updated and match the build label before you load the menu.',
      },
      {
        num: '03',
        q: 'Why is Cloud DMA required?',
        a: 'The full {cheatProduct} module list expects Cloud DMA connected on a supported Windows build. Misc shows tunnel status. Order Cloud DMA from the products page if checkout says it is missing.',
      },
      {
        num: '04',
        q: 'Should the game run borderless or windowed?',
        a: 'Borderless windowed is the usual setup so overlays and the menu stay aligned on top of the Steam client. Fullscreen exclusive can hide the overlay until you switch modes.',
      },
      {
        num: '05',
        q: 'Can a license move to another PC?',
        a: 'Use the hardware reset in the portal, or open a support ticket. How many moves you get depends on the tier.',
      },
      {
        num: '06',
        q: 'Can third-party tools lead to a sanction?',
        a: 'Yes. Third-party software can lead to an account penalty under {antiCheat}. Enforcement changes. Check the build label before you open the menu.',
      },
    ],
  },
  footer: {
    homeLink: '{siteName}',
    tagline:
      'FC27 Cheats for Windows. Mode menus and match trainer for {gameName}. Access options are shown at checkout.',
    trademark: '{game} is a trademark of its respective owner. {siteDomain} is not affiliated with or endorsed by {gamePublisher}.',
    products: 'Products',
    productLinks: [
      { href: PRODUCTS_HUB_PATH, label: 'All products' },
      { href: productBase, label: 'FC27 Cheats' },
      { href: HWID_SPOOFER_PATH, label: 'Hardware ID panel' },
      { href: CLOUD_DMA_PATH, label: 'Cloud DMA' },
      { href: SKIN_CHANGER_PATH, label: 'Kit preview utility' },
    ],
    guides: 'Guides',
    guideLinks: [
      { href: '/#features', label: 'Feature overview', scrollTarget: 'features' },
      { href: '/blog/', label: 'Notes and articles' },
      { href: '/forum/', label: 'Community forum' },
      { href: '/faq/', label: 'Questions before you buy' },
      { href: '/support/', label: 'Contact support' },
    ],
    official: 'Official',
    officialLinks: [
      {
        href: 'https://store.steampowered.com/app/4080220/EA_SPORTS_FC_27/',
        label: '{gameName} on Steam',
        external: true,
      },
      { href: 'https://www.ea.com/games/ea-sports-fc/fc-27', label: 'EA SPORTS FC 27', external: true },
    ],
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    about: 'About',
  },
  legalPages: {
    about: {
      title: 'About the {siteName} shop and support desk',
      description:
        '{siteName} lists {cheatProduct}, the utility pages, and support notes at {siteDomain}.',
      sections: [
        {
          heading: 'Who runs this site',
          paragraphs: [
            '{siteName} sells {gameName} cheats for Windows. The same site lists the HWID panel, Cloud DMA, and the kit preview utility.',
            'Setup notes and the build label are here so you can judge {cheatProduct} before you pay. Product names identify the software. They are not a claim that we own the game.',
          ],
        },
        {
          heading: 'What is on the site',
          paragraphs: [
            'The main product covers Ultimate Team, Career, Clubs, and Virtual Pro tabs, match trainer toggles, pitch radar, stream-proof capture, and Misc controls. Cloud DMA has to be connected before the full set runs on a supported build.',
            'Current prices appear at checkout. Articles cover menu setup, patch-day checks, and what a {antiCheat} update changes.',
            'Pages change when a patch lands or a module moves. Open the homepage build label before a session.',
          ],
        },
        {
          heading: 'How delivery works',
          paragraphs: [
            'After payment, the checkout portal opens. Download the current Windows loader from that page.',
            'Set the menu, then read the build label. Open the {gameName} Steam client only after that check. Patches and anti-cheat updates can change which modules still run.',
          ],
        },
        {
          heading: 'Requirements',
          paragraphs: [
            'The menu is listed for 64-bit Windows 10 or Windows 11 with the Steam client. macOS and Linux are not on that list.',
            'Utilities also ask for HVCI, Core Isolation, TPM, and Secure Boot where their pages say so — the same PC baseline {antiCheat} already expects.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Use the Support page to open a ticket for an order or a setup issue. Include the order email or the exact error, depending on the issue.',
            'The FAQ and the read-only forum archive cover setup notes that are not repeated on this page.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy notes for analytics, cookies, and support mail',
      description:
        'How {siteDomain} handles analytics, the cookies it sets, and how long a support ticket keeps the email and message you send.',
      sections: [
        {
          heading: 'Information we collect',
          paragraphs: [
            'If Google Analytics is enabled, it can record page views, the page path, device type, browser, and an approximate region. The site does not ask you to create an account here, and it does not keep a customer database of its own.',
            'Payment and license delivery run on external checkout pages. {siteDomain} does not receive or store payment card numbers. A support ticket can include the email address you type and the message you send.',
          ],
        },
        {
          heading: 'How we use data',
          paragraphs: [
            'Analytics show which notes and product pages get used, so broken links and thin pages can be fixed. They are not used to build an advertising profile on this domain, and ticket email is not sold or rented.',
            'A support ticket keeps the email and the message until that issue is closed. After it is closed, the message is kept only as long as needed to see whether the same order fails again. It is not used as a mailing list.',
          ],
        },
        {
          heading: 'Cookies',
          paragraphs: [
            'Cookies on this site are limited to analytics and to remembering the theme you pick in the browser. Blocking them still leaves the pages usable. Checkout pages you leave this site to reach set their own cookies under their own policy.',
          ],
        },
        {
          heading: 'What this site does not collect',
          paragraphs: [
            'The public pages do not ask for a hardware ID, a license key, or a Steam password. Those checks, when they exist, happen inside the checkout portal or the Windows loader after you pay, not in the HTML of this site.',
            'Guides and product pages describe the menu. They are not a log of your matches, your packs, or your account standing.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Privacy questions go through the Support page. Include the address you want the reply sent to. Purchase and refund rules are in the Terms & Conditions on this site.',
            'If a page on {siteDomain} starts asking for a card number or a password, leave it and use the Support page. This shop does not collect either one in its own forms.',
          ],
        },
      ],
    },
    terms: {
      title: 'Sale terms for license limits, account risk, and refunds',
      description:
        'Checkout on {siteDomain} is final. Read the license limits, refund exceptions, and account-risk rules before you buy {cheatProduct} or a utility.',
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'Last updated: December 2, 2026. Using {siteDomain}, or finishing checkout for a product listed here, means you accept these Terms & Conditions and the Privacy Policy.',
          ],
        },
        {
          heading: 'What you purchase',
          paragraphs: [
            'The products are {cheatProduct} and the utilities on the products page. Delivery is a checkout portal plus a Windows loader.',
            'Each product page states what that purchase includes at the time you pay. A {gameName} update or a {antiCheat} update can change which modules still run.',
          ],
        },
        {
          heading: 'Checkout and delivery',
          paragraphs: [
            'Payment and the license are handled on external checkout pages. {siteDomain} does not process or store card numbers.',
            'After you pay, open the checkout portal from the order flow and download the current loader and setup notes before a session.',
          ],
        },
        {
          heading: 'License use',
          paragraphs: [
            'A license is for one customer. Do not share loader files, portal logins, or license keys. Hardware and device limits follow the tier and are enforced in the portal.',
          ],
        },
        {
          heading: 'Refunds and purchases',
          paragraphs: [
            'A sale is final when checkout completes. There is no refund for a change of mind, an account penalty, an anti-cheat penalty, or a problem caused by skipping the setup notes or running modules while the build label says offline.',
            'If the product fails on the setup it describes — {gameName} on Windows 10 or 11, the current portal loader, and the build label showing online when you started — use the Support page. Include the order email, Windows build, Steam client version, and a screenshot or the exact loader error.',
            'Support may offer a fix, replacement access, or a partial or full refund when the fault is on our side. Support does not have to approve every request.',
          ],
        },
        {
          heading: 'What a menu readout is',
          paragraphs: [
            'Match trainer rows show timing guides, skill prompts, and intensity values on screen. Those readouts describe what the menu draws for that kickoff. They do not change pack odds, Division Rivals results, or what EA servers record.',
            'Pitch radar and mode-tab overlays show spacing and labels. They do not add coins, clear a ban, or write kits into the live EA inventory. The skin utility is a local preview. The HWID panel changes identifiers on the PC and leaves an account sanction where it is.',
          ],
        },
        {
          heading: 'Availability and risk',
          paragraphs: [
            'Third-party tools for {gameName} can stop working after a game update or a {antiCheat} update. Using them can lead to action on the account.',
            'Open the homepage build label before a session. Stay out of competitive playlists while that label says modules are offline or still being aligned after a patch.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'These terms can change. The Last updated date at the top changes when that happens. Using the site after that date means you accept the revised terms.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Terms, billing, and loader questions go through the buttons on the Support page. The Privacy Policy covers how this site handles data.',
          ],
        },
      ],
    },
    support: {
      title: '{siteName} Support',
      description:
        'Loader errors, hardware resets, and checkout questions are handled from {siteDomain}.',
    },
  },
  common: {
    breadcrumbHome: 'Home',
    breadcrumbProducts: 'Products',
    breadcrumbBlog: 'Blog',
    breadcrumbForum: 'Forum',
    breadcrumbFaq: 'FAQ',
    breadcrumbAbout: 'About',
    breadcrumbPrivacy: 'Privacy',
    breadcrumbTerms: 'Terms',
    breadcrumbSupport: 'Support',
    contactSupport: 'Contact support',
  },
  notFound: {
    metaDescription:
      'That address is not a page on {siteDomain}. Use the homepage or the product list to keep browsing.',
    title: 'Page not found',
    documentTitle: 'That address is not on this site',
    body: 'That address is missing. Return to the homepage or open the product list.',
    backHome: 'Back to home',
    viewProducts: 'View products',
    viewElite: 'View product page',
  },
  pages: {
    faq: {
      eyebrow: 'Help center',
      title: 'FC27 Cheats FAQ for modes, trainer, setup, and DMA',
      description:
        'Questions about {cheatProduct}: Ultimate Team and Career tabs, match trainer, pitch radar, Cloud DMA, the HWID panel, and what to check after a {antiCheat} update.',
      schemaName: 'FC27 Cheats FAQ',
      schemaDescription:
        'Mode menus, match trainer, loader delivery, and checkout answers for {cheatProduct}.',
    },
    forum: {
      eyebrow: 'FC27 cheats Q&A',
      title: 'FC27 cheats questions on modes, trainer, DMA, and setup',
      description:
        'Read-only answers on {cheatProduct}: Ultimate Team, Career, Clubs, Virtual Pro, Cloud DMA, and the HWID panel. Each answer points at a longer note.',
      exploreGuides: 'Explore the guides',
      postsAria: 'Community posts',
      sortAria: 'Post sorting',
      sortPopular: 'Popular',
      sortLatest: 'Latest',
      sortTop: 'Most discussed',
      filterAria: 'Filter discussions by topic',
      filterAll: 'All topics',
      resultsCount: 'guide discussions',
      voteAria: 'Discussion voting',
      upvoteAria: 'Upvote this discussion',
      downvoteUnavailableAria: 'Downvoting is unavailable',
      guideTeam: '{siteName}',
      guideBasedQa: 'Site answer',
      fromGuide: 'Full guide:',
      comments: 'replies',
      closedThread: 'Read-only Q&A',
      closedBy: 'Answer from the site',
      repliesClosed: 'No new replies',
      readDiscussion: 'Read discussion',
      empty: 'No discussions match. Try another search or topic.',
      emptyArchive: 'No discussions yet. New threads will show up here.',
      categoryGeneral: 'General',
      categoryGuides: 'Guides & Builds',
      categoryPatch: 'Patch Talk',
      categoryCommunity: 'Community',
      paginationAria: 'Discussion pages',
      pagePrevious: 'Previous',
      pageNext: 'Next',
      sidebarTitle: '{siteName} Community',
      sidebarIntro: 'Read-only archive. Threads stay up for reference; starting a thread or leaving a reply is closed.',
      statsDiscussions: 'guide discussions',
      statsTopics: 'topics',
      exploreAllGuides: 'Explore all guides',
      communitiesHeading: 'Communities',
      browseRelated: 'Browse related Q&A',
      browseAllCommunities: 'Browse all communities',
      guidelinesHeading: 'Community guidelines',
      guideline1: 'Keep it friendly and constructive',
      guideline2: 'Stay on topic and add context',
      guideline3: 'Mark spoilers and sensitive content',
      readFullGuidelines: 'Read the full guidelines',
      sidebarFoot: 'About · Guidelines · Privacy · Terms',
    },
    utilities: {
      title: 'HWID Spoofer',
      description:
        'Hardware identifiers are refreshed when other PCs accept a login and this one rejects it immediately under {antiCheat}.',
      viewDetails: 'Open the utility page',
      includes: 'In the license:',
      schemaName: 'HWID Spoofer',
    },
  },
  pageSeo: {
    '/': {
      title: 'FC27 Cheats for Windows | EA SPORTS FC 27 Trainer Menu',
      description:
        'FC27 Cheats for EA SPORTS FC 27 on Windows: Ultimate Team, Career, Clubs, and Virtual Pro menus, match trainer, pitch radar, and stream-proof overlay.',
    },
    '/cheats/': {
      title: 'FC 27 Trainer Menu | Ultimate Team and Pro Clubs',
      description:
        'Trainer menu for Ultimate Team, Career, Clubs, and Virtual Pro on Windows. Check the build label before you launch {gameName}.',
    },
    '/hwid-spoofer/': {
      title: 'FC 27 HWID Spoofer | Hardware ID Reset for Windows',
      description:
        'HWID spoofer for an EA SPORTS FC 27 PC that fails the hardware check. Rewrites disk, MAC, and GPU identifiers. An account ban stays on the account.',
    },
    '/products/': {
      title: 'FC27 Cheats Shop | Trainer, Cloud DMA, HWID, Kit Preview',
      description:
        'Shop {cheatProduct}, Cloud DMA, HWID panel, and kit preview utility for fifa27cheats.net. Each license lists its own features before checkout.',
    },
    '/cloud-dma/': {
      title: 'FC 27 Cloud DMA | License for Windows 10 and 11',
      description:
        'FC 27 Cloud DMA on one Windows PC for {cheatProduct}. The full mode and trainer menu does not run without this license on supported builds.',
    },
    '/skin-changer/': {
      title: 'FC 27 Skin Changer | Local Kit Preview on Windows',
      description:
        'FC 27 skin changer for home, away, and goalie kits, boots, and stadium themes on this PC. Looks stay out of your live EA inventory.',
    },
    '/blog/': {
      title: 'FC27 Cheat Guides | Ultimate Team, Career, DMA, and Setup',
      description:
        'Guides for FC27 Cheats: mode tabs, match trainer, pitch radar, Cloud DMA, HWID tools, kit preview, and {antiCheat} patch-day checks.',
    },
    '/forum/': {
      title: 'FC27 Cheats Q&A Archive | Modes, Trainer, DMA, Guides',
      description:
        'Read-only FC27 Cheats answers on Ultimate Team, Career, Clubs, Virtual Pro, Cloud DMA, and the HWID panel. New replies stay closed on this archive.',
    },
    '/faq/': {
      title: 'FC27 Cheats FAQ for PC | Modes, Trainer, Setup, and DMA',
      description:
        'FC27 Cheats FAQ covering mode menus, match trainer, pitch radar, Cloud DMA, the HWID panel, and Windows checks to make before checkout.',
    },
    '/terms/': {
      title: 'Sale Terms | License Limits, Account Risk, and Refund Rules',
      description:
        'Checkout on {siteDomain} is final. Read the license limits, refund exceptions, and account-risk rules before you buy {cheatProduct} or a utility.',
    },
    '/privacy/': {
      title: 'Privacy Policy Notes | Analytics, Cookies, and Support Mail',
      description:
        'How {siteDomain} handles analytics, the cookies it sets, and how long a support ticket keeps the email and message you send.',
    },
    '/about/': {
      title: 'About FC27 Cheats | Shop Status, Support, and Policy',
      description:
        '{siteName} sells Windows cheats for EA SPORTS FC 27, utilities, and support on {siteDomain}. This shop is not affiliated with {gamePublisher}.',
    },
    '/support/': {
      title: 'FC27 Cheats Support | Orders, Setup, and License Help',
      description:
        'Open a ticket for a {siteName} order, loader setup, or license move. Include the order email and your Windows build in the message.',
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheatsNav: 'Try Now',
    browseCheatsNavMobile: 'View product',
    homeAria: 'FC27 Cheats home',
    menuOpen: 'Open menu',
    themeLight: 'Switch to light mode',
  },
};