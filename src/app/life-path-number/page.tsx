import type { Metadata } from 'next';
import Link from 'next/link';
import { NUMBER_MEANINGS, NUMBER_ORDER } from '@/lib/numberMeanings';
import { SITE, breadcrumbLd, JsonLd, Crumbs, Section, Prose, QuickAnswer, CalculatorCta, EntertainmentNote } from '@/components/content/Blocks';

const serif = "'Cormorant Garamond', serif";
const sans = "'DM Sans', sans-serif";
const url = `${SITE}/life-path-number`;

export const metadata: Metadata = {
  title: { absolute: 'Life Path Numbers 1 to 9, 11, 22 and 33: Meanings' },
  description:
    'All 12 life path numbers in numerology and what each one means: the nine single digits and the Master Numbers 11, 22 and 33. Choose a number to read its full profile.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Life Path Numbers 1 to 9, 11, 22 and 33: Meanings',
    description: 'All 12 life path numbers in numerology and what each one means.',
    url,
  },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Life path numbers', href: '/life-path-number' },
];

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Life path numbers',
  itemListElement: NUMBER_ORDER.map((n, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `Life Path ${n}: ${NUMBER_MEANINGS[n].name}`,
    url: `${url}/${n}`,
  })),
};

export default function LifePathNumbersPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={itemListLd} />
      <main className="pt-24">
        <section className="px-6 pb-16 pt-12 text-center" style={{ background: 'var(--color-bg-muted)' }}>
          <Crumbs crumbs={crumbs} />
          <p className="eyebrow mb-4 justify-center">Numerology</p>
          <h1 className="mb-8" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)', lineHeight: 1.15 }}>
            Life path numbers and their meanings
          </h1>
          <QuickAnswer>
            There are 12 life path numbers in numerology: the single digits 1 to 9 and the three Master Numbers 11, 22 and
            33. Your life path number is found by adding every digit of your date of birth and reducing the total. It
            describes your natural strengths, your recurring challenges, and the direction your life tends to take.
          </QuickAnswer>
        </section>

        <section className="px-6 py-16" aria-label="All life path numbers" style={{ borderTop: '1px solid var(--color-border)' }}>
          <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3" style={{ background: 'var(--color-border)', border: '1px solid var(--color-border)' }}>
            {NUMBER_ORDER.map((n) => {
              const m = NUMBER_MEANINGS[n];
              return (
                <li key={n} style={{ background: 'var(--color-bg-raised)' }}>
                  <Link href={`/life-path-number/${n}`} className="flex h-full flex-col p-6" style={{ textDecoration: 'none' }}>
                    <span className="mb-3 flex items-end gap-3">
                      <span style={{ fontFamily: serif, fontSize: 'var(--fs-48)', lineHeight: 1, color: 'var(--color-accent)' }}>{n}</span>
                      {[11, 22, 33].includes(n) && (
                        <span style={{ fontFamily: sans, fontSize: 'var(--fs-9)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-faint)', marginBottom: 6 }}>
                          Master
                        </span>
                      )}
                    </span>
                    <h2 style={{ fontFamily: serif, fontSize: 'var(--fs-22)', fontWeight: 'var(--fw-400)', lineHeight: 1.25, color: 'var(--color-ink)', marginBottom: 6 }}>
                      Life Path {n}: {m.name}
                    </h2>
                    <span style={{ fontFamily: sans, fontSize: 'var(--fs-13)', fontWeight: 'var(--fw-400)', lineHeight: 1.5, color: 'var(--color-muted)', marginBottom: 14 }}>
                      {m.tagline}
                    </span>
                    <span style={{ fontFamily: sans, fontSize: 'var(--fs-12)', fontWeight: 'var(--fw-500)', color: 'var(--color-accent-deep)', marginTop: 'auto', textDecoration: 'underline', textUnderlineOffset: 3 }}>
                      Read the full profile
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <Section id="master-numbers" label="Good to know" title="What makes 11, 22 and 33 different?" tone="raised">
          <Prose>
            When the digits of a birth date add up to 11, 22 or 33, the total is kept as it is. These are the Master
            Numbers. Each one carries the themes of its base digit, which is 2, 4 and 6 in that order, in a more intense
            form, along with a stronger sense of both potential and pressure.
          </Prose>
        </Section>

        <CalculatorCta
          title="Not sure which number is yours?"
          text="Enter your date of birth in the free calculator. It takes a few seconds and needs no account."
          href="/life-path-number-calculator"
          button="Calculate my life path number"
        />
        <EntertainmentNote />
      </main>
    </>
  );
}
