// Top-level folders under content/docs that are product tabs.
export const products = ['cloud', 'token-factory', 'bio'] as const;

export type Product = (typeof products)[number];

export function getProduct(segment: string | undefined): Product | undefined {
  return products.find((product) => product === segment);
}

/**
 * Legal pages (content/docs/legal) are a root folder with their own sidebar, but not a product:
 * they stay out of the product dropdown and are reached from the header instead.
 */
export function isLegalPath(pathname: string): boolean {
  return pathname === '/legal' || pathname.startsWith('/legal/');
}
