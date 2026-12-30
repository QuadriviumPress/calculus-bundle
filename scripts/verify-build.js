// Expected contents of the built site. The checks live in eleventy-tools.
import { verifyCnxml } from '@quadriviumpress/eleventy-tools/cnxml.js';

verifyCnxml({
  // Content pages in each volume.
  volumes: {
    'calculus-volume-1': 55,
    'calculus-volume-2': 54,
    'calculus-volume-3': 54,
  },
  // Pages repeated in a later volume, which name the first copy as canonical.
  canonicals: 30,
  // Pages with a learning objectives box.
  abstracts: 131,
  spotChecks: [
    {
      page: 'calculus-volume-1/1-introduction',
      name: 'chapter 1 opens with splash Figure 1.1',
      ok: html => html.includes('class="splash"') && html.includes('Figure 1.1'),
    },
    {
      page: 'calculus-volume-1/1-1-review-of-functions',
      name: 'Example 1.1 in 1-1-review-of-functions',
      ok: html => html.includes('data-label="Example 1.1"'),
    },
  ],
});
