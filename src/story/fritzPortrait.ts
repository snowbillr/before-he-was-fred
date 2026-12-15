import portrait from '../assets/fritz-riesenfeld-1940.webp'
import type { Figure } from './model'

/**
 * Fritz's photograph and signature, cropped from page 2 of his naturalization papers: the
 * Declaration of Intention sworn in Brooklyn on April 29, 1940 (No. 294750). The cover shows it,
 * and so does the closing Fred card.
 */
export const fritzPortrait = {
  src: portrait,
  alt: 'A small black-and-white identity photograph of a young man with short dark hair, in a jacket and tie, signed across the bottom “Fritz L. Riesenfeld”',
  caption: 'Fritz’s photograph and signature, from his Declaration of Intention, sworn in Brooklyn on April 29, 1940.',
  creator: 'U.S. Department of Labor, Immigration and Naturalization Service; family papers',
  source: 'https://snowbillr.github.io/before-he-was-fred/documents/fritz-riesenfeld-naturalization-papers.pdf',
  license: 'Public domain',
  licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
} satisfies Figure
