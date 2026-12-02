'use client';

import type { CSSProperties, ReactNode } from 'react';

type Props = { children: ReactNode; style?: CSSProperties; className?: string };

/**
 * Link to the order form. The form only exists once a birth date has been
 * entered, so without a result this goes to the date fields instead.
 */
export default function OrderFormLink({ children, style, className }: Props) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const form = document.getElementById('full-report');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const first = document.querySelector<HTMLInputElement>('#calculator .lp-dob input');
    first?.focus({ preventScroll: true });
  }

  return (
    <a href="#full-report" onClick={handleClick} style={style} className={className}>
      {children}
    </a>
  );
}
