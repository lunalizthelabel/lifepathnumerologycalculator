/**
 * Customer reviews shown in the rotating review strip under the full report teaser.
 *
 * Only add reviews that real customers actually wrote, with their permission.
 * Keep each one short (one or two sentences). While this list is empty the
 * strip is not rendered at all.
 */
export type Review = {
  /** The review text, without quotation marks. */
  text: string;
  /** How the customer wants to be shown, for example "Sanne, Netherlands" or "Life Path 7". */
  author?: string;
};

export const REVIEWS: Review[] = [
  {
    text: 'The report looks wonderful. For me it had interesting insights that really made sense for me. Interesting that nothing is a coincidence!',
    author: 'Nicole F.',
  },
  {
    text: 'Truly fascinating how spot on some topics are, thanks for the report!',
    author: 'Frank J.',
  },
  {
    text: 'Wonderful content, thanks.',
    author: 'Jenny H.',
  },
  {
    text: 'Lovely report and great value, gracias',
    author: 'Pedro L.',
  },
];
