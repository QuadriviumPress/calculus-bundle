// site.js — site metadata for Nunjucks templates (title, description, repository URL).
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'Calculus',
  tagline: 'An Open Textbook (OpenStax)',
  description:
    'Calculus Volumes 1–3 are calculus textbooks by OpenStax, covering functions, ' +
    'limits, derivatives, integrals, sequences and series, and multivariable calculus.',
  keywords:
    'Calculus, Mathematics, Derivatives, Integrals, Multivariable Calculus, OpenStax',
  themeColor: '#3367D6',
  // Named in the attribution on every page.
  sourceTitle: 'Calculus, Volumes 1–3',
  author: 'OpenStax',
  url: book.origin,
  // Absolute URL of the canonical deployment (origin + path prefix, no trailing
  // slash). Used for <link rel="canonical"> so every deployment (GitHub Pages,
  // Vercel) points search engines at the same copy.
  baseUrl: book.baseUrl,
  // GitHub repository URL for footer links and metadata.
  repositoryUrl: book.repositoryUrl,
};
