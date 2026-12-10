// Top-level folders under content/docs that are product tabs.
export const products = ['cloud', 'token-factory', 'bio'] as const;

export type Product = (typeof products)[number];

export function getProduct(segment: string | undefined): Product | undefined {
  return products.find((product) => product === segment);
}

/**
 * Root folders beside the product docs, such as content/docs/legal. Each has its own sidebar,
 * but they are not products: they stay out of the product dropdown and are reached from the
 * navbar tabs instead.
 */
export const sections = ['pricing', 'legal'] as const;

export type Section = (typeof sections)[number];

export function getSection(pathname: string): Section | undefined {
  return sections.find(
    (section) => pathname === `/${section}` || pathname.startsWith(`/${section}/`),
  );
}
