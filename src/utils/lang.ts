/**
 * Myanmar blocks: main (U+1000–109F), Extended-A (U+AA60–AA7F),
 * Extended-B (U+A9E0–A9FF).
 */
const MYANMAR = /[က-႟ꧠ-꧿ꩠ-ꩿ]/;

export type Lang = 'en' | 'my';

const hasMyanmar = (text: string | undefined): boolean =>
  MYANMAR.test(text ?? '');

/**
 * Language of a string, inferred from its script. Any Myanmar codepoint marks
 * the whole run as Burmese — mixed "Firewall ဆိုတာဘာလဲ" text is primarily
 * Burmese and wants Burmese line metrics.
 */
export const langOf = (...parts: (string | undefined)[]): Lang =>
  parts.some(hasMyanmar) ? 'my' : 'en';
