// Blog posts, published on Medium. Newest first.
// To add a post, copy the example below into `posts` and fill it in:
//   { title: 'Same name, different cohort', date: '2026-12-01', summary: 'One or two sentences on what the post finds.', href: 'https://medium.com/@you/post-slug', tags: ['cohort-diff', 'MIMIC-IV'] },
// Set `mediumProfile` to your Medium profile URL to show a "Read on Medium" link.

export type BlogPost = {
  title: string;
  date?: string; // YYYY-MM-DD
  summary: string;
  href: string;
  tags?: string[];
};

export const mediumProfile = 'https://medium.com/@ericyanghtc';

export const posts: BlogPost[] = [
  {
    title: 'Same Cohort, But Different Outcomes: How Different Definitions Bias Research Results',
    summary: 'Two studies can start from the same patients and still reach different conclusions, just because they define the cohort differently. This post looks at how those choices bias research results.',
    href: 'https://medium.com/@ericyanghtc/same-cohort-but-different-outcomes-how-different-definitions-bias-research-results-36e995aab953',
  },
];
