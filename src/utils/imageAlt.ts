/** Use the alt stored on the image. Do not prefix the H1 or cut the description. */
export function uniqueImageAlt(title: string, imageAlt?: string): string {
  const detail = imageAlt?.replace(/\s+/g, ' ').trim();
  if (detail) return detail;
  return title.replace(/\s+/g, ' ').trim();
}
