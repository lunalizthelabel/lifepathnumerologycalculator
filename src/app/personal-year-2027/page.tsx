import type { Metadata } from 'next';
import PersonalYearCalculator from '@/components/PersonalYearCalculator';
import { PERSONAL_YEAR_PAGES, PY_YEAR } from '@/lib/content/personalYear2027';
import {
  SITE, breadcrumbLd, faqLd, JsonLd, Crumbs, Section, Prose, QuickAnswer, FaqList, NumberLinks, CalculatorCta, EntertainmentNote,
} from '@/components/content/Blocks';

const serif = "'Cormorant Garamond', serif";
const sans = "'DM Sans', sans-serif";
const url = `${SITE}/personal-year-${PY_YEAR}`;
const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const metadata: Metadata = {
  title: { absolute: `Personal Year ${PY_YEAR} Calculator: Your Numerology Year Number` },
  description: `Free personal year ${PY_YEAR} calculator. Enter your date of birth to find your numerology personal year number for ${PY_YEAR} and read what each year, 1 to 9, tends to bring.`,
  alternates: { canonical: url },
  openGraph: {
    title: `Personal Year ${PY_YEAR} Calculator: Your Numerology Year Number`,
    description: `Find your numerology personal year number for ${PY_YEAR} and what it means.`,
    url,
  },
};

const crumbs = [
  { name: 'Home', href: '/' },
  { name: `Personal year ${PY_YEAR}`, href: `/personal-year-${PY_YEAR}` },
];

const faqs = [
  {
    q: `How do I calculate my personal year number for ${PY_YEAR}?`,
    a: `Add the digits of your birth day, your birth month and the year ${PY_YEAR}, then keep adding the digits of the result until one digit is left. For someone born on 14 March: 1 + 4 + 0 + 3 + 2 + 0 + 2 + 7 = 19, then 1 + 9 = 10, then 1 + 0 = 1. That person is in a personal year 1 in ${PY_YEAR}.`,
  },
  {
    q: 'What is a personal year number?',
    a: 'A personal year number describes the main theme of one calendar year for you. It is based on your birth day and month together with the year in question, so it changes every year and moves through a repeating cycle from 1 to 9.',
  },
  {
    q: 'When does a personal year start?',
    a: 'This site uses the calendar year, so your personal year runs from 1 January to 31 December. Some numerologists count from birthday to birthday instead. Many people feel the new theme build up in the last months of the year before.',
  },
  {
    q: `What is the universal year number for ${PY_YEAR}?`,
    a: `The universal year is the same for everyone and comes from the year alone: 2 + 0 + 2 + 7 = 11. Eleven is a Master Number in numerology and reduces to 2, so ${PY_YEAR} as a whole carries themes of intuition, cooperation and patience. Your personal year adds your own theme to that.`,
  },
];

export default function PersonalYearHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(faqs)} />
      <main className="pt-24">
        <section className="px-6 pb-12 pt-12 text-center" style={{ background: 'var(--color-bg-muted)' }}>
          <Crumbs crumbs={crumbs} />
          <p className="eyebrow mb-4 justify-center">Numerology {PY_YEAR}</p>
          <h1 className="mb-6" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)', lineHeight: 1.15 }}>
            Personal Year {PY_YEAR} Calculator
          </h1>
          <p className="mx-auto mb-10 max-w-xl" style={{ fontFamily: serif, fontSize: 'var(--fs-18)', fontWeight: 'var(--fw-400)', lineHeight: 1.75, color: 'var(--color-muted)' }}>
            What will {PY_YEAR} be about for you? Enter your date of birth to see your personal year number and its theme.
          </p>
          <PersonalYearCalculator />
        </section>

        <section className="px-6 py-12" style={{ borderTop: '1px solid var(--color-border)' }}>
          <QuickAnswer>
            Your personal year number for {PY_YEAR} is found by adding the digits of your birth day and birth month to the
            digits of {PY_YEAR} and reducing the total to a single digit from 1 to 9. It describes the main theme of the
            year for you, from new beginnings in a 1 year to completion in a 9 year.
          </QuickAnswer>
        </section>

        <Section id="all-years" label={`All nine in ${PY_YEAR}`} title={`Personal year numbers 1 to 9 in ${PY_YEAR}`} tone="raised">
          <NumberLinks
            items={NUMBERS.map((n) => ({ number: n, name: PERSONAL_YEAR_PAGES[n].title, href: `/personal-year-${PY_YEAR}/${n}` }))}
          />
        </Section>

        <Section id="how" label="Calculation" title="How the personal year is calculated">
          <Prose>
            The personal year uses three things: the day you were born, the month you were born, and the year you want to
            look at. Your birth year plays no part. Add all the digits together and reduce the result.
          </Prose>
          <div className="mt-6 p-6" style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg-raised)' }}>
            <p style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 10 }}>
              Example: born 14 March, for {PY_YEAR}
            </p>
            <ol className="space-y-1" style={{ fontFamily: sans, fontSize: 'var(--fs-15)', fontWeight: 'var(--fw-500)', color: 'var(--color-ink)' }}>
              <li>1 + 4 + 0 + 3 + 2 + 0 + 2 + 7 = 19</li>
              <li>1 + 9 = 10</li>
              <li>1 + 0 = 1</li>
            </ol>
            <p style={{ fontFamily: serif, fontSize: 'var(--fs-17)', color: 'var(--color-muted)', marginTop: 10 }}>Personal year 1 in {PY_YEAR}.</p>
          </div>
        </Section>

        <Section id="faq" label="Questions" title={`Personal year ${PY_YEAR}: common questions`} tone="raised">
          <FaqList items={faqs} />
        </Section>

        <CalculatorCta
          title="Your year is one part of the picture"
          text="Your life path number describes the whole journey. Calculate it for free and see how it sits next to your personal year."
          href="/life-path-number-calculator"
          button="Calculate my life path number"
        />
        <EntertainmentNote />
      </main>
    </>
  );
}
