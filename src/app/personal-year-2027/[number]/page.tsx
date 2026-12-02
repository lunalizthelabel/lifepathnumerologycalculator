import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PERSONAL_YEAR_THEMES } from '@/lib/numberMeanings';
import { PERSONAL_YEAR_PAGES, PY_YEAR } from '@/lib/content/personalYear2027';
import {
  SITE, breadcrumbLd, faqLd, JsonLd, Crumbs, Section, Prose, QuickAnswer, FaqList, NumberLinks, CalculatorCta, EntertainmentNote,
} from '@/components/content/Blocks';

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const sans = "'DM Sans', sans-serif";
const serif = "'Cormorant Garamond', serif";
const hub = `/personal-year-${PY_YEAR}`;

export const dynamicParams = false;

export function generateStaticParams() {
  return NUMBERS.map((n) => ({ number: String(n) }));
}

function parse(param: string): number | null {
  const n = Number(param);
  return NUMBERS.includes(n) && String(n) === param ? n : null;
}

const wrap = (n: number) => ((n - 1 + 9) % 9) + 1;

type Props = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { number } = await params;
  const n = parse(number);
  if (n === null) return {};
  const page = PERSONAL_YEAR_PAGES[n];
  const title = `Personal Year ${n} in ${PY_YEAR}: Meaning, Love and Work`;
  const description = `Personal year ${n} in ${PY_YEAR}: ${page.title.toLowerCase()}. What a numerology ${n} year tends to bring in relationships and work, what to watch for, and how to use it.`;
  const url = `${SITE}${hub}/${n}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function PersonalYearPage({ params }: Props) {
  const { number } = await params;
  const n = parse(number);
  if (n === null) notFound();

  const page = PERSONAL_YEAR_PAGES[n];
  const theme = PERSONAL_YEAR_THEMES[n];
  const prev = wrap(n - 1);
  const next = wrap(n + 1);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: `Personal year ${PY_YEAR}`, href: hub },
    { name: `Personal year ${n}`, href: `${hub}/${n}` },
  ];
  const inShort = `A personal year ${n} in ${PY_YEAR} is ${page.title.toLowerCase()}. Its main theme is ${theme.theme.toLowerCase()}. ${theme.focus}`;
  const faqs = [
    { q: `What does a personal year ${n} mean in ${PY_YEAR}?`, a: inShort },
    { q: `What should I watch for in a personal year ${n}?`, a: theme.watch },
    { q: `What comes before and after a personal year ${n}?`, a: `The personal year moves through a cycle of nine. If ${PY_YEAR} is your personal year ${n}, then ${PY_YEAR - 1} was your personal year ${prev} and ${PY_YEAR + 1} will be your personal year ${next}.` },
    { q: `How do I know if ${PY_YEAR} is my personal year ${n}?`, a: `Add the digits of your birth day and birth month to 2 + 0 + 2 + 7, then reduce the total to one digit. If the answer is ${n}, this is your year. The calculator on the personal year ${PY_YEAR} page does it for you.` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(faqs)} />
      <main className="pt-24">
        <section className="px-6 pb-16 pt-12 text-center" style={{ background: 'var(--color-bg-muted)' }}>
          <Crumbs crumbs={crumbs} />
          <p className="eyebrow mb-4 justify-center">Numerology {PY_YEAR}</p>
          <div aria-hidden="true" style={{ fontFamily: serif, fontSize: 'clamp(6rem, 18vw, 9rem)', lineHeight: 1, color: 'var(--color-accent)', marginBottom: 8 }}>
            {n}
          </div>
          <h1 className="mb-3" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)', lineHeight: 1.15 }}>
            Personal Year {n} in {PY_YEAR}
          </h1>
          <p className="mb-8" style={{ fontFamily: serif, fontSize: 'var(--fs-22)', fontStyle: 'italic', color: 'var(--color-muted)' }}>{page.title}</p>

          <div className="mx-auto mb-8 max-w-md">
            <ol className="lp-cycle" aria-label={`Year ${n} of the nine year cycle`}>
              {NUMBERS.map((k) => (
                <li key={k} data-state={k === n ? 'current' : k < n ? 'done' : undefined} aria-current={k === n ? 'step' : undefined}>
                  {k}
                </li>
              ))}
            </ol>
            <div className="lp-cycle-ends" aria-hidden="true">
              <span>New beginnings</span>
              <span>Completion</span>
            </div>
          </div>

          <QuickAnswer>{inShort}</QuickAnswer>
        </section>

        <Section id="overview" label="The year" title={`What a ${n} year feels like`}>
          <Prose>{page.overview}</Prose>
        </Section>

        <Section id="love" label="Relationships" title={`Personal year ${n} in love`} tone="raised">
          <Prose>{page.love}</Prose>
        </Section>

        <Section id="work" label="Work" title={`Personal year ${n} at work`}>
          <Prose>{page.work}</Prose>
        </Section>

        <Section id="use" label="In practice" title={`Three ways to use a ${n} year`} tone="raised">
          <ol style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg)' }}>
            {page.tips.map((tip, i) => (
              <li key={tip} className="flex gap-4 px-6 py-4" style={{ borderTop: i ? '1px solid var(--color-border-soft)' : 'none' }}>
                <span aria-hidden="true" style={{ fontFamily: sans, fontSize: 'var(--fs-11)', fontWeight: 'var(--fw-500)', letterSpacing: '1px', color: 'var(--color-accent)', paddingTop: 6 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p style={{ fontFamily: serif, fontSize: 'var(--fs-18)', fontWeight: 'var(--fw-400)', lineHeight: 1.6, color: 'var(--color-body)' }}>{tip}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 p-5" style={{ background: 'var(--color-accent-soft)', borderLeft: '2px solid var(--color-accent)' }}>
            <p style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent-deep)', marginBottom: 6 }}>
              Watch for
            </p>
            <p style={{ fontFamily: sans, fontSize: 'var(--fs-15)', fontWeight: 'var(--fw-400)', lineHeight: 1.65, color: 'var(--color-body)' }}>{theme.watch}</p>
          </div>
        </Section>

        <Section id="cycle" label="The cycle" title="Where this year sits in your nine years">
          <Prose>
            If {PY_YEAR} is your personal year {n}, then {PY_YEAR - 1} was your{' '}
            <Link href={`${hub}/${prev}`} style={{ color: 'var(--color-accent-deep)', textDecoration: 'underline', textUnderlineOffset: 2 }}>personal year {prev}</Link>{' '}
            and {PY_YEAR + 1} will be your{' '}
            <Link href={`${hub}/${next}`} style={{ color: 'var(--color-accent-deep)', textDecoration: 'underline', textUnderlineOffset: 2 }}>personal year {next}</Link>.
            Not sure this is your number? Use the{' '}
            <Link href={hub} style={{ color: 'var(--color-accent-deep)', textDecoration: 'underline', textUnderlineOffset: 2 }}>personal year {PY_YEAR} calculator</Link>.
          </Prose>
        </Section>

        <Section id="faq" label="Questions" title={`Personal year ${n}: common questions`} tone="raised">
          <FaqList items={faqs} />
        </Section>

        <Section id="all-years" label="Compare" title={`All personal years in ${PY_YEAR}`}>
          <NumberLinks current={n} items={NUMBERS.map((k) => ({ number: k, name: PERSONAL_YEAR_PAGES[k].title, href: `${hub}/${k}` }))} />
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
