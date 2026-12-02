import { CHEATS_PRIMARY_SLUG, CLOUD_DMA_SLUG, HWID_SPOOFER_SLUG, SKIN_CHANGER_SLUG } from '../config/catalog';
import type { SiteLocale } from '../i18n/locales';

export interface CatalogCopyScenario {
  slug: string;
  need: string;
  answer: string;
}

export interface CatalogCompareRow {
  label: string;
  values: Record<string, string>;
}

export interface CatalogCopy {
  menuHeading: string;
  menuViewAll: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  trust: string[];
  featuredEyebrow: string;
  utilitiesEyebrow: string;
  utilitiesTitle: string;
  utilitiesDesc: string;
  chooserEyebrow: string;
  chooserTitle: string;
  chooserDesc: string;
  scenarios: CatalogCopyScenario[];
  compareEyebrow: string;
  compareTitle: string;
  compareDesc: string;
  compareRows: CatalogCompareRow[];
  ctaTitle: string;
  ctaDesc: string;
  ctaSupport: string;
}

const english: CatalogCopy = {
  menuHeading: 'Products',
  menuViewAll: 'View all products',
  eyebrow: 'Store',
  title: 'FC27 Cheats and utilities for EA SPORTS FC 27 on PC',
  subtitle:
    'Compare the main trainer menu with Cloud DMA, the HWID panel, and the cosmetic preview client. Open a product page for module lists and checkout links.',
  trust: [
    'Build label published on {siteDomain}',
    'Separate pages for each license type',
    'Support tickets through the merchant portal',
  ],
  featuredEyebrow: 'Main product',
  utilitiesEyebrow: 'Utilities',
  utilitiesTitle: 'Hardware, infrastructure, and cosmetics',
  utilitiesDesc: 'Order these when the issue is the PC fingerprint, Cloud DMA setup, or local kit previews—not the main menu modules.',
  chooserEyebrow: 'Which license',
  chooserTitle: 'Match the problem to the product',
  chooserDesc: 'Each link opens a detail page with requirements, risks, and the checkout path.',
  scenarios: [
    {
      slug: CHEATS_PRIMARY_SLUG,
      need: 'Online Ultimate Team or Pro Clubs overlays',
      answer: 'FC27 Cheats — mode presets and match readouts',
    },
    {
      slug: HWID_SPOOFER_SLUG,
      need: 'Sign-in fails on this PC for every new account',
      answer: 'HWID panel — refresh hardware fingerprints',
    },
    {
      slug: CLOUD_DMA_SLUG,
      need: 'Full menu requires Cloud DMA on this machine',
      answer: 'Cloud DMA — Hyper-V setup on one PC',
    },
    {
      slug: SKIN_CHANGER_SLUG,
      need: 'Preview kits or boots locally',
      answer: 'Skin Changer — client-side cosmetic preview',
    },
  ],
  compareEyebrow: 'Compare',
  compareTitle: 'What each license covers',
  compareDesc: 'Rows summarize scope. Exact modules are listed on each product page and at checkout.',
  compareRows: [
    {
      label: 'Primary use',
      values: {
        [CHEATS_PRIMARY_SLUG]: 'Match overlays and mode presets',
        [HWID_SPOOFER_SLUG]: 'Hardware identifier refresh',
        [CLOUD_DMA_SLUG]: 'Single-PC virtual environment',
        [SKIN_CHANGER_SLUG]: 'Local cosmetic preview',
      },
    },
    {
      label: 'Delivery',
      values: {
        [CHEATS_PRIMARY_SLUG]: 'Portal after checkout',
        [HWID_SPOOFER_SLUG]: 'Portal panel download',
        [CLOUD_DMA_SLUG]: 'Guided Hyper-V installer',
        [SKIN_CHANGER_SLUG]: 'Lightweight preview client',
      },
    },
    {
      label: 'Online play',
      values: {
        [CHEATS_PRIMARY_SLUG]: 'User discretion; sanctions possible',
        [HWID_SPOOFER_SLUG]: 'Does not clear account bans',
        [CLOUD_DMA_SLUG]: 'Infrastructure only',
        [SKIN_CHANGER_SLUG]: 'Previews are local only',
      },
    },
    {
      label: 'Before checkout',
      values: {
        [CHEATS_PRIMARY_SLUG]: 'Match live FC 27 build label',
        [HWID_SPOOFER_SLUG]: 'Confirm hardware vs account block',
        [CLOUD_DMA_SLUG]: 'Verify Hyper-V and extra purchases',
        [SKIN_CHANGER_SLUG]: 'Confirm library for your patch',
      },
    },
  ],
  ctaTitle: 'Still unsure which license fits?',
  ctaDesc: 'Open support with your Windows build, EA app version, and whether the block follows the account or the PC.',
  ctaSupport: 'Contact support',
};

export function getCatalogCopy(_locale: SiteLocale): CatalogCopy {
  return english;
}