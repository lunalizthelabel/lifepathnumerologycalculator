'use client';

import { useEffect, useState } from 'react';
import { REVIEWS, type Review } from '@/data/reviews';

const INTERVAL_MS = 4000;

type Props = {
  reviews?: Review[];
};

/**
 * Text-only reviews, one at a time, switching every 4 seconds.
 * All reviews sit in the same grid cell, so the block is as tall as the
 * longest one and the page never jumps when the text changes.
 */
export default function ReviewCarousel({ reviews = REVIEWS }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = reviews.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [count, paused]);

  if (count === 0) return null;

  return (
    <div
      className="lp-reviews"
      aria-label="Customer reviews"
      role="group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <p className="eyebrow mb-6 justify-center">What others say</p>
      <div className="lp-reviews-stage">
        {reviews.map((review, i) => (
          <figure key={i} className="lp-review" data-active={i === index ? 'true' : undefined} aria-hidden={i === index ? undefined : true}>
            <blockquote
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'var(--fs-20)',
                fontWeight: 'var(--fw-400)',
                fontStyle: 'italic',
                lineHeight: 1.6,
                color: 'var(--color-ink)',
                margin: 0,
              }}
            >
              &ldquo;{review.text}&rdquo;
            </blockquote>
            {review.author && <figcaption
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'var(--fs-11)',
                fontWeight: 'var(--fw-400)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--color-faint)',
                marginTop: 12,
              }}
            >
              {review.author}
            </figcaption>}
          </figure>
        ))}
      </div>
      {count > 1 && (
        <div className="lp-reviews-dots" aria-hidden="true">
          {reviews.map((_, i) => (
            <span key={i} data-active={i === index ? 'true' : undefined} />
          ))}
        </div>
      )}
    </div>
  );
}
