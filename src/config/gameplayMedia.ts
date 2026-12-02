/** Default Open Graph / Twitter preview (first hero slide). */
export const DEFAULT_OG_GAMEPLAY_IMAGE = '/images/gameplay/fc27-cheats-showcase.webp';

export const DEFAULT_OG_GAMEPLAY_ALT =
  'EA SPORTS FC 27 match screen with an overlay menu showing mode presets and session controls.';

/** Intrinsic size target for fc27-cheats-showcase.webp. */
export const DEFAULT_OG_GAMEPLAY_WIDTH = 1280;
export const DEFAULT_OG_GAMEPLAY_HEIGHT = 720;

/** Homepage hero auto-slider (max four frames). */
export const HERO_GALLERY_KEYS = [
  'gpShowcase',
  'gpGameplay',
  'gpFut',
  'gpClubs',
] as const;

/** Product detail gallery — FC 27 captures only. */
export const SHOWCASE_GALLERY_KEYS = [
  'gpShowcase',
  'gpGameplay',
  'gpFut',
  'gpClubs',
  'gpUtils',
  'gpMisc',
  'gpOverlay',
  'gpOverlayPurple',
  'gpProClubs',
  'gpClubsMenu',
] as const;