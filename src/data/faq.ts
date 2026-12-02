import type { IconName } from '../components/icons/types';
import { normalizeInternalPath, ROUTES } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'aim'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
  /** Utility slugs the answer talks about; the item is hidden when any of them is not sold. */
  requires?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const cheats = link('{cheatProduct}', ROUTES.cheats);
const hwid = link('HWID Spoofer', ROUTES.hwidSpoofer);
const cloudDma = link('Cloud DMA', ROUTES.cloudDma);
const skinChanger = link('Skin Changer', ROUTES.skinChanger);
const allProducts = link('products page', ROUTES.productsHub);
const faqPage = link('full FAQ', ROUTES.faq);
const blog = link('blog guides', ROUTES.blog);

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'status',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Where do I check if the loader is online?',
    a: a('The build label is on {siteDomain}. Read it after an {gameShort} patch and after an {antiCheat} update.'),
  },
  {
    id: 'after-buy',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'What happens after I buy?',
    a: a('After checkout, open the portal for the loader, setup guide, and saved configs. Finish the guide before you join a live session.'),
  },
  {
    id: 'ban-risk',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can I get banned for using third-party FC 27 tools?',
    a: a('Yes. Outside software can lead to account or hardware penalties. {antiCheat} rules change. Check the build label before you open the menu.'),
    aHtml:
      'Yes. Outside software can lead to account or hardware penalties. {antiCheat} rules change. Check the build label before you open the menu.',
  },
  {
    id: 'platforms',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Which platforms are supported?',
    a: a('{gameName} on 64-bit Windows 10 or Windows 11 with the official client. macOS and Linux are not supported.'),
  },
  {
    id: 'license-move',
    topic: 'setup',
    icon: 'faqLicenseMove',
    q: 'Can I move my license to a new PC?',
    a: a('Use the HWID reset in the portal, or open a support ticket. The number of moves depends on the tier.'),
  },
  {
    id: 'products-page',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where are products and utilities listed?',
    a: `Every product is on the ${allProducts}: {productList}. Each product page lists its features and links to checkout.`,
  },
  {
    id: 'cloud-dma-what',
    topic: 'products',
    icon: 'accountRecovery',
    q: 'What does Cloud DMA install?',
    a: `${cloudDma} sets up a Hyper-V virtual environment on one Windows PC and activates it over an encrypted connection.`,
    scopes: ['cloud-dma'],
    requires: ['cloud-dma'],
  },
  {
    id: 'cloud-dma-requires',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Do I need another product with Cloud DMA?',
    a: `No. ${cloudDma} is the infrastructure license. This PC needs Windows 10 or 11 with Hyper-V, firmware virtualization, TPM, and Secure Boot.`,
    scopes: ['cloud-dma'],
    requires: ['cloud-dma'],
  },
  {
    id: 'cloud-dma-license',
    topic: 'products',
    icon: 'faqHwidWhen',
    q: 'What does the Cloud DMA license cost?',
    a: `Current options, access terms and pricing are shown at checkout.`,
    scopes: ['cloud-dma'],
    requires: ['cloud-dma'],
  },
  {
    id: 'skin-visible',
    topic: 'products',
    icon: 'cosmetic',
    q: 'Will Skin Changer add items to my stash?',
    a: `No. ${skinChanger} previews kits, boots, and stadium looks in your EA SPORTS FC 27 client. Your live EA inventory stays unchanged. Other players are not expected to see the preview.`,
    scopes: ['skin-changer'],
    requires: ['skin-changer'],
  },
  {
    id: 'skin-games',
    topic: 'products',
    icon: 'faqPlatforms',
    q: 'Which titles does Skin Changer support?',
    a: a('{gameShort} and other supported games are named on the product page. A patch can drop that support. Email support and name your title before checkout.'),
    scopes: ['skin-changer'],
    requires: ['skin-changer'],
  },
  {
    id: 'utility-requirements',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'What Windows setup do the utilities need?',
    a: a('Windows 10 or 11. HVCI and Core Isolation on. TPM and Secure Boot on, in Windows Security and in firmware. HWID Spoofer also needs administrator rights. Each utility page lists the rest.'),
    scopes: ['hwid-spoofer', 'cloud-dma', 'skin-changer'],
  },
  {
    id: 'what-is-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What do the match overlays show?',
    a: `Match overlays on ${cheats} group mode presets, player readouts, and finishing assists. They are separate from Career Mode tools and from cosmetics on the Skin Changer.`,
    scopes: ['fc27'],
  },
  {
    id: 'esp-vs-aim',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'How are overlays different from finishing assists?',
    a: `Overlays display information. Finishing assists, where a build lists them, are separate toggles on ${cheats}. Neither one decides the result EA stores for an online match.`,
  },
  {
    id: 'elite-slots',
    topic: 'plans',
    icon: 'faqEliteSlots',
    q: 'Why is the cheat sold as a private build?',
    a: `The build is private, with direct developer support and priority patch delivery. A cap on slots keeps those patch cycles short. Read the banner before you pay.`,
    scopes: ['fc27'],
  },
  {
    id: 'stream-proof',
    topic: 'esp',
    icon: 'faqStreamProof',
    q: 'Can OBS capture my overlay?',
    a: `The option list on ${cheats} has no capture filter. Make a local recording before a live stream.`,
  },
  {
    id: 'build-status',
    topic: 'safety',
    icon: 'faqUndetected',
    q: 'Will the build stay online after every patch?',
    a: a('No. The build label and the product page show status at the time you look. If the build says updating, testing, or offline after an {antiCheat} update, wait.'),
  },
  {
    id: 'esp-safer',
    topic: 'safety',
    icon: 'faqEspSafer',
    q: 'Is an offline Career tool treated differently from an online module?',
    a: a('Offline Career edits and online Ultimate Team modules are different. Both are still third-party software. Turning one module off does not remove the loader from {antiCheat} review.'),
  },
  {
    id: 'hwid-when',
    topic: 'products',
    icon: 'faqHwidWhen',
    q: 'When should I use the HWID Spoofer?',
    a: `${hwid} is for a hardware ID flag: other PCs accept the login and this one refuses it. Disk serials are refreshed. MAC addresses, GPU IDs, and related values are refreshed too. A cleaner is included. An account that stays sanctioned is not cleared.`,
    scopes: ['hwid-spoofer'],
    requires: ['hwid-spoofer'],
  },
  {
    id: 'external-loader',
    topic: 'products',
    icon: 'faqExternalLoader',
    q: 'Is the loader injected into the game folder?',
    a: `{siteName} runs an external loader and syncs configs from the portal. It does not place files in the {gameShort} client directory. Account penalties can still follow. See ${cheats}.`,
  },
  {
    id: 'blog-vs-cheats',
    topic: 'blog',
    icon: 'faqBlogVsCheats',
    q: 'Does a blog article replace the build label?',
    a: `No. Guides explain a topic. A live session still depends on ${cheats} when the banner on {siteDomain} says online.`,
  },
  {
    id: 'blog-setup',
    topic: 'blog',
    icon: 'faqBlogSetup',
    q: 'Where do blog setup guides point for purchase?',
    a: `Guides link to product pages such as ${cheats}. Use the checkout link on the product page and download the loader from the portal.`,
  },
  {
    id: 'who-cheats',
    topic: 'plans',
    icon: 'faqWhoElite',
    q: 'Who should buy FC27 Cheats?',
    a: `Players who want FC 27 mode presets, attribute readouts, and finishing assists on Windows, and who accept that Cloud DMA is required for the full menu.`,
    scopes: ['fc27'],
  },
  {
    id: 'vac-update',
    topic: 'safety',
    icon: 'faqVacUpdate',
    q: 'What should I do after an EA Javelin update?',
    a: a('Open the status on {siteDomain}. Wait until the build label says online. After a patch, check which modules the current build still lists.'),
  },
  {
    id: 'discord-help',
    topic: 'setup',
    icon: 'headphones',
    q: 'How do I get install help?',
    a: a('After you pay, open a ticket with the order email and your Windows version. Support walks through the loader from there.'),
  },
  {
    id: 'career-versus-ultimate-team',
    topic: 'plans',
    icon: 'faqTurboRanked',
    q: 'Does the same menu cover Career Mode and Ultimate Team?',
    a: `Mode tabs on ${cheats} separate Career, Division Rivals, FUT Champions, and Pro Clubs. Offline tools stay apart from online overlays. A title update can change which of those tabs remain available.`,
  },
  {
    id: 'zoom-hack',
    topic: 'esp',
    icon: 'faqZoomHack',
    q: 'Which options cover player readouts?',
    a: `Player attribute readouts and PlayStyles references sit on ${cheats}. They are separate from kit, boot, and face previews on the Skin Changer.`,
    scopes: ['fc27'],
  },
  {
    id: 'trigger-bot',
    topic: 'aim',
    icon: 'faqAutoFarm',
    q: 'Are finishing assists a separate product?',
    a: `Finishing assists, where the current build lists them, are toggles inside ${cheats}. They are not a separate product, and they do not guarantee a goal.`,
    scopes: ['fc27'],
  },
  {
    id: 'private-cheats',
    topic: 'safety',
    icon: 'faqPrivateCheats',
    q: 'What does private mean here?',
    a: a('Private means a per-user key and a maintained build, delivered in the portal for the {gameShort} menu on one license. Undetected is not permanent. {antiCheat} can change after a patch.'),
  },
  {
    id: 'cloud-dma-required',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Is Cloud DMA required for the full cheat menu?',
    a: `Yes. The full menu on supported builds needs ${cloudDma}. The misc tab shows that connection. Windows 10 or 11, HVCI, Core Isolation, TPM, and Secure Boot stay on.`,
    requires: ['cloud-dma'],
  },
  {
    id: 'faq-more',
    topic: 'all',
    icon: 'faqMore',
    q: 'Where is the full FAQ?',
    a: `Short answers sit on the homepage and on each product page. The ${faqPage} holds the full set, and ${blog} is where longer guides go when they are published.`,
  },
];

/** Shared FAQ block copy + filters (home, /faq/, products, blog). */
export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'Faq: Browse by category',
  subtitle: 'Plans, match tools, products, setup, and the longer answers.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'aim',
  'safety',
  'products',
  'blog',
  'setup',
];

/** Section copy when FAQ list is scoped to the current page (not /faq/). */
export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Answers for this page. The FAQ page holds the rest.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export { getProductFaqs, getSiteFaqs, getLandingFaqs, getAllFaqs } from './faq/locale';