import Link from 'next/link';

/**
 * Building blocks for the reference pages (life path numbers, personal year).
 * Server components: all text is in the HTML from the first paint.
 */

export const SITE = 'https://lifepathnumerologycalculator.com';

const sans = "'DM Sans', sans-serif";
const serif = "'Cormorant Garamond', serif";

export type Crumb = { name: string; href: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.href === '/' ? '' : c.href}`,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Crumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap justify-center gap-x-2 gap-y-1" style={{ fontFamily: sans, fontSize: 'var(--fs-12)', color: 'var(--color-faint)' }}>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.href} className="flex gap-2">
              {last ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <>
                  <Link href={c.href} style={{ color: 'var(--color-accent-deep)', textDecoration: 'underline', textUnderlineOffset: 2 }}>
                    {c.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Section({
  id,
  label,
  title,
  tone = 'plain',
  children,
}: {
  id: string;
  label?: string;
  title: string;
  tone?: 'plain' | 'raised' | 'muted';
  children: React.ReactNode;
}) {
  const background = tone === 'raised' ? 'var(--color-bg-raised)' : tone === 'muted' ? 'var(--color-bg-muted)' : 'var(--color-bg)';
  return (
    <section className="px-6 py-16" aria-labelledby={id} style={{ borderTop: '1px solid var(--color-border)', background }}>
      <div className="mx-auto max-w-3xl">
        {label && <p className="eyebrow mb-4">{label}</p>}
        <h2 id={id} className="mb-6" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)' }}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: serif, fontSize: 'var(--fs-18)', fontWeight: 'var(--fw-400)', lineHeight: 1.8, color: 'var(--color-body)' }}>
      {children}
    </p>
  );
}

/** A short, direct answer near the top of the page. */
export function QuickAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl p-6 text-left" style={{ background: 'var(--color-accent-soft)', borderLeft: '2px solid var(--color-accent)' }}>
      <p style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent-deep)', marginBottom: 8 }}>
        In short
      </p>
      <p style={{ fontFamily: serif, fontSize: 'var(--fs-18)', fontWeight: 'var(--fw-400)', lineHeight: 1.75, color: 'var(--color-body)' }}>{children}</p>
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg-raised)' }}>
      {items.map(({ q, a }, i) => (
        <div key={q} className="p-6" style={{ borderTop: i ? '1px solid var(--color-border)' : 'none' }}>
          <dt style={{ fontFamily: serif, fontSize: 'var(--fs-20)', fontWeight: 'var(--fw-500)', lineHeight: 1.3, color: 'var(--color-ink)', marginBottom: 8 }}>{q}</dt>
          <dd style={{ fontFamily: serif, fontSize: 'var(--fs-17)', fontWeight: 'var(--fw-400)', lineHeight: 1.75, color: 'var(--color-body)' }}>{a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Tiles linking to sibling pages (the other numbers). */
export function NumberLinks({ items, current }: { items: { number: number; name: string; href: string }[]; current?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4" style={{ background: 'var(--color-border)', border: '1px solid var(--color-border)' }}>
      {items.map(({ number, name, href }) => {
        const active = number === current;
        return (
          <li key={number} style={{ background: active ? 'var(--color-bg-muted)' : 'var(--color-bg-raised)' }}>
            <Link href={href} aria-current={active ? 'page' : undefined} className="flex h-full items-center gap-4 p-4" style={{ textDecoration: 'none' }}>
              <span style={{ fontFamily: serif, fontSize: 'var(--fs-36)', lineHeight: 1, color: 'var(--color-accent)', minWidth: 36 }}>{number}</span>
              <span style={{ fontFamily: serif, fontSize: 'var(--fs-17)', fontWeight: 'var(--fw-400)', lineHeight: 1.3, color: 'var(--color-ink)' }}>{name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function CalculatorCta({ title, text, href, button }: { title: string; text: string; href: string; button: string }) {
  return (
    <section className="px-6 py-20" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-muted)' }}>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-4" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)' }}>
          {title}
        </h2>
        <p className="mx-auto mb-8 max-w-md" style={{ fontFamily: serif, fontSize: 'var(--fs-18)', fontWeight: 'var(--fw-400)', lineHeight: 1.75, color: 'var(--color-muted)' }}>
          {text}
        </p>
        <Link href={href} className="lp-unlock">
          {button}
        </Link>
      </div>
    </section>
  );
}

export function EntertainmentNote() {
  return (
    <p className="mx-auto max-w-3xl px-6 py-8 text-center" style={{ fontFamily: sans, fontSize: 'var(--fs-11)', fontWeight: 'var(--fw-400)', lineHeight: 1.7, color: 'var(--color-disclaimer)' }}>
      Numerology is a symbolic tradition, not a science. This page is for entertainment and self-reflection only and is not
      advice of any kind. See our{' '}
      <Link href="/disclaimer" style={{ textDecoration: 'underline' }}>
        disclaimer
      </Link>
      .
    </p>
  );
}
