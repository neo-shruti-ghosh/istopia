/**
 * Converts a string to a URL-safe slug: lowercase ASCII letters, digits, and single hyphens.
 * Accents are stripped (`é` -> `e`); other non-ASCII characters are dropped.
 *
 * @example
 * slugify('Hello, World!'); // 'hello-world'
 * slugify('Crème brûlée'); // 'creme-brulee'
 */
export const slugify = (str: string): string =>
  str
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
