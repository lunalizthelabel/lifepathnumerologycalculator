'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PERSONAL_YEAR_PAGES, PY_YEAR, personalYearFor } from '@/lib/content/personalYear2027';

const sans = "'DM Sans', sans-serif";
const serif = "'Cormorant Garamond', serif";

/** Day and month are enough: the personal year does not use the birth year. */
export default function PersonalYearCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState<{ number: number; master: number | null } | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!birthDate) return;
    setResult(personalYearFor(birthDate, PY_YEAR));
  }

  return (
    <div className="mx-auto max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-5">
        <label htmlFor="py-birthdate" style={{ fontFamily: sans, fontSize: 'var(--fs-13)', fontWeight: 'var(--fw-500)', color: 'var(--color-ink)' }}>
          Your date of birth
        </label>
        <input
          id="py-birthdate"
          type="date"
          required
          min="1900-01-01"
          max={new Date().toISOString().split('T')[0]}
          value={birthDate}
          onChange={(e) => {
            setBirthDate(e.target.value);
            setResult(null);
          }}
          className="lp-field"
          style={{ background: 'var(--color-bg-raised)', borderRadius: 0, padding: '12px 16px', fontFamily: sans, fontSize: 'var(--fs-14)', color: 'var(--color-ink)', width: '100%', colorScheme: 'light' }}
        />
        <button
          type="submit"
          style={{ background: 'var(--color-accent)', color: '#FDFAF6', fontFamily: sans, fontSize: 'var(--fs-12)', fontWeight: 'var(--fw-500)', letterSpacing: '2px', textTransform: 'uppercase', padding: '14px 28px', border: 'none', borderRadius: 0, cursor: 'pointer', width: '100%' }}
        >
          Show my {PY_YEAR} personal year
        </button>
      </form>

      {/* Reserved space, so the page does not jump when the result appears. */}
      <div aria-live="polite" style={{ minHeight: 190, marginTop: 28 }}>
        {result && (
          <div className="p-6 text-center" style={{ border: '1px solid var(--color-accent)', background: 'var(--color-bg-raised)' }}>
            <p style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 6 }}>
              Your personal year in {PY_YEAR}
            </p>
            <p style={{ fontFamily: serif, fontSize: 'var(--fs-72)', lineHeight: 1, color: 'var(--color-accent)' }}>{result.number}</p>
            <p style={{ fontFamily: serif, fontSize: 'var(--fs-22)', fontWeight: 'var(--fw-400)', color: 'var(--color-ink)', margin: '6px 0 4px' }}>
              {PERSONAL_YEAR_PAGES[result.number].title}
            </p>
            {result.master && (
              <p style={{ fontFamily: sans, fontSize: 'var(--fs-12)', color: 'var(--color-muted)', marginBottom: 4 }}>
                Your sum passes through the Master Number {result.master} before it reduces to {result.number}.
              </p>
            )}
            <Link href={`/personal-year-${PY_YEAR}/${result.number}`} style={{ display: 'inline-block', marginTop: 10, fontFamily: sans, fontSize: 'var(--fs-13)', fontWeight: 'var(--fw-600)', color: 'var(--color-accent-deep)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              Read what a personal year {result.number} means in {PY_YEAR}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
