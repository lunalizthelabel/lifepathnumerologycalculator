'use client';

import { useEffect, useRef, useState } from 'react';

const sans = "'DM Sans', sans-serif";

type Part = 'day' | 'month' | 'year';

const PARTS: Record<Part, { label: string; example: string; max: number; autoComplete: string; width: string }> = {
  day: { label: 'Day', example: '14', max: 2, autoComplete: 'bday-day', width: '1fr' },
  month: { label: 'Month', example: '03', max: 2, autoComplete: 'bday-month', width: '1fr' },
  year: { label: 'Year', example: '1990', max: 4, autoComplete: 'bday-year', width: '1.5fr' },
};

const MIN_YEAR = 1900;

/** Builds a YYYY-MM-DD string, or explains what is wrong with the entry. */
export function readBirthDate(day: string, month: string, year: string): { iso: string; error: string } {
  if (!day || !month || year.length < 4) {
    return { iso: '', error: 'Enter your day, month and year of birth, for example 14 03 1990.' };
  }
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  if (m < 1 || m > 12) return { iso: '', error: 'Month must be a number from 1 to 12.' };
  const date = new Date(Date.UTC(y, m - 1, d));
  if (d < 1 || date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    return { iso: '', error: 'That day does not exist in that month.' };
  }
  if (y < MIN_YEAR) return { iso: '', error: `Year must be ${MIN_YEAR} or later.` };
  const iso = `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  if (iso > new Date().toISOString().slice(0, 10)) return { iso: '', error: 'Your date of birth cannot be in the future.' };
  return { iso, error: '' };
}

type Props = {
  /** Prefix for the three input ids. */
  id: string;
  /** Called with YYYY-MM-DD when the date is complete and valid, otherwise with ''. */
  onChange: (iso: string) => void;
  /** Show the error message (set after a submit attempt). */
  showError?: boolean;
  /** Visible label above the fields. Hidden from view (still read aloud) when false. */
  showLegend?: boolean;
};

/**
 * Date of birth as three number fields. A calendar picker is slow for birth
 * dates (decades of scrolling), so each part gets its own field with a number
 * keypad, and focus moves on by itself once a part is complete.
 */
export default function BirthDateField({ id, onChange, showError = false, showLegend = true }: Props) {
  const [values, setValues] = useState<Record<Part, string>>({ day: '', month: '', year: '' });
  const [order, setOrder] = useState<Part[]>(['day', 'month', 'year']);
  const refs = useRef<Record<Part, HTMLInputElement | null>>({ day: null, month: null, year: null });

  // Visitors from the United States expect the month first.
  useEffect(() => {
    if (navigator.language === 'en-US') setOrder(['month', 'day', 'year']);
  }, []);

  const { error } = readBirthDate(values.day, values.month, values.year);
  const invalid = showError && error !== '';

  function update(next: Record<Part, string>) {
    setValues(next);
    onChange(readBirthDate(next.day, next.month, next.year).iso);
  }

  function focusPart(part: Part | undefined) {
    if (!part) return;
    const el = refs.current[part];
    if (el) {
      el.focus();
      el.select();
    }
  }

  function handleChange(part: Part, raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, PARTS[part].max);
    update({ ...values, [part]: digits });
    // Move on when the part cannot get any longer: "14", or a first digit that
    // can only be a single-digit day (4 to 9) or month (2 to 9).
    const complete =
      digits.length === PARTS[part].max ||
      (part === 'day' && digits.length === 1 && Number(digits) > 3) ||
      (part === 'month' && digits.length === 1 && Number(digits) > 1);
    if (complete) focusPart(order[order.indexOf(part) + 1]);
  }

  function handleKeyDown(part: Part, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && values[part] === '') {
      e.preventDefault();
      focusPart(order[order.indexOf(part) - 1]);
    }
  }

  // Pasting a whole date such as 14/03/1990 fills all three fields at once.
  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const pieces = e.clipboardData.getData('text').trim().split(/\D+/).filter(Boolean);
    if (pieces.length !== 3) return;
    e.preventDefault();
    const next = { ...values };
    if (pieces[0].length === 4) {
      [next.year, next.month, next.day] = pieces;
    } else {
      order.forEach((p, i) => { next[p] = pieces[i].slice(0, PARTS[p].max); });
    }
    update(next);
  }

  const errorId = `${id}-error`;

  return (
    <fieldset className="lp-dob" aria-describedby={invalid ? errorId : undefined}>
      <legend className={showLegend ? 'lp-dob-legend' : 'sr-only'}>Your date of birth</legend>
      <div className="lp-dob-row" style={{ gridTemplateColumns: order.map((p) => PARTS[p].width).join(' ') }}>
        {order.map((part) => {
          const cfg = PARTS[part];
          return (
            <label key={part} className="lp-dob-part" htmlFor={`${id}-${part}`}>
              <span>{cfg.label}</span>
              <input
                ref={(el) => { refs.current[part] = el; }}
                id={`${id}-${part}`}
                name={`bday-${part}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete={cfg.autoComplete}
                enterKeyHint={part === order[2] ? 'done' : 'next'}
                placeholder={cfg.example}
                maxLength={cfg.max}
                value={values[part]}
                onChange={(e) => handleChange(part, e.target.value)}
                onKeyDown={(e) => handleKeyDown(part, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
                aria-invalid={invalid || undefined}
                className="lp-field"
                data-invalid={invalid ? 'true' : undefined}
              />
            </label>
          );
        })}
      </div>
      <p id={errorId} role="alert" className="lp-dob-error" style={{ fontFamily: sans }}>
        {invalid ? error : ''}
      </p>
    </fieldset>
  );
}
