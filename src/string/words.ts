// Internal (not exported from the package): splits a string into words on case changes,
// separators, and letter/number boundaries. Handles acronyms ("XMLHttp" -> XML, Http)
// and Unicode letters. Apostrophes are dropped so "don't" stays one word.
// The regex lives inside the function so the module has no top-level work (tree-shaking).
export const words = (str: string): string[] =>
  str
    .replace(/['’]/g, '')
    .match(/\p{Lu}{2,}(?=\p{Lu}\p{Ll})|\p{Lu}?\p{Ll}+|\p{Lu}+|\p{L}+|\p{N}+/gu) ?? [];
