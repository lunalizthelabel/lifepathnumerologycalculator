import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NUMBER_MEANINGS, NUMBER_ORDER } from '@/lib/numberMeanings';
import { LIFE_PATH_PAGES } from '@/lib/content/lifePathPages';
import { calculateLifePath, formatBirthDate } from '@/lib/numerology';
import {
  SITE, breadcrumbLd, faqLd, JsonLd, Crumbs, Section, Prose, QuickAnswer, FaqList, NumberLinks, CalculatorCta, EntertainmentNote,
} from '@/components/content/Blocks';

const MASTER = [11, 22, 33];
const sans = "'DM Sans', sans-serif";
const serif = "'Cormorant Garamond', serif";

export const dynamicParams = false;

export function generateStaticParams() {
  return NUMBER_ORDER.map((n) => ({ number: String(n) }));
}

function parse(param: string): number | null {
  const n = Number(param);
  return NUMBER_ORDER.includes(n) && String(n) === param ? n : null;
}

function keywords(tagline: string) {
  return tagline.replace(/\.$/, '').replace(/^Master number:\s*/i, '').toLowerCase();
}

/** A real birth date that reduces to this number, with the sum written out. */
function workedExample(target: number) {
  const date = new Date(Date.UTC(1985, 0, 1));
  for (let i = 0; i < 6000; i++) {
    const iso = date.toISOString().slice(0, 10);
    if (calculateLifePath(iso) === target) {
      const [y, m, d] = iso.split('-');
      const digits = (d + m + y).split('').map(Number);
      const steps: string[] = [];
      let total = digits.reduce((a, b) => a + b, 0);
      steps.push(`${digits.join(' + ')} = ${total}`);
      while (total > 9 && !MASTER.includes(total)) {
        const parts = String(total).split('').map(Number);
        total = parts.reduce((a, b) => a + b, 0);
        steps.push(`${parts.join(' + ')} = ${total}`);
      }
      return { label: formatBirthDate(iso), steps };
    }
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return null;
}

type Props = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { number } = await params;
  const n = parse(number);
  if (n === null) return {};
  const m = NUMBER_MEANINGS[n];
  const title = `Life Path ${n} Meaning: ${m.name}, Love, Work and Challenges`;
  const description = `Life path number ${n} is ${m.name} in numerology: ${keywords(m.tagline)}. Read what a life path ${n} means for personality, love, work and personal growth.`;
  const url = `${SITE}/life-path-number/${n}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function LifePathNumberPage({ params }: Props) {
  const { number } = await params;
  const n = parse(number);
  if (n === null) notFound();

  const m = NUMBER_MEANINGS[n];
  const page = LIFE_PATH_PAGES[n];
  const isMaster = MASTER.includes(n);
  const example = workedExample(n);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Life path numbers', href: '/life-path-number' },
    { name: `Life Path ${n}`, href: `/life-path-number/${n}` },
  ];
  const inShort = `Life path ${n} is ${m.name} in numerology. ${isMaster ? `It is one of the three Master Numbers. ` : ''}Its themes are ${keywords(m.tagline)}. ${m.description}`;
  const faqs = [
    { q: `What does life path number ${n} mean?`, a: inShort },
    { q: `What are the strengths of a life path ${n}?`, a: `The strengths most associated with life path ${n} are: ${m.strengths.join(', ').toLowerCase()}. ${page.work}` },
    { q: `What is the biggest challenge for a life path ${n}?`, a: `The challenges most associated with life path ${n} are: ${m.challenges.join(', ').toLowerCase()}. ${page.shadow}` },
    { q: `How do I know if my life path number is ${n}?`, a: `Add every digit of your full date of birth and keep adding the digits of the result until you reach a single digit, or 11, 22 or 33. ${example ? `For example, someone born on ${example.label}: ${example.steps.join(', then ')}.` : ''} The free calculator on this site does it for you in a few seconds.` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(faqs)} />
      <main className="pt-24">
        {/* ── Opening ── */}
        <section className="px-6 pb-16 pt-12 text-center" style={{ background: 'var(--color-bg-muted)' }}>
          <Crumbs crumbs={crumbs} />
          <p className="eyebrow mb-4 justify-center">{isMaster ? 'Master Number' : 'Life path number'}</p>
          <div aria-hidden="true" style={{ fontFamily: serif, fontSize: 'clamp(6rem, 18vw, 9rem)', lineHeight: 1, color: 'var(--color-accent)', marginBottom: 8 }}>
            {n}
          </div>
          <h1 className="mb-6" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)', lineHeight: 1.15 }}>
            Life Path {n}: {m.name}
          </h1>
          <ul className="lp-chips" aria-label="Keywords for this life path">
            {keywords(m.tagline).split(/,| and /).map((w) => w.trim()).filter(Boolean).map((w) => (
              <li key={w}>{w.charAt(0).toUpperCase() + w.slice(1)}</li>
            ))}
          </ul>
          <QuickAnswer>{inShort}</QuickAnswer>
        </section>

        {/* ── Hook ── */}
        <section className="px-6 py-14" style={{ borderTop: '1px solid var(--color-border)' }}>
          <p className="lp-pullquote text-center">{m.hook}</p>
        </section>

        {/* ── Strengths and challenges ── */}
        <Section id="traits" label="At a glance" title={`Strengths and challenges of life path ${n}`} tone="raised">
          <div className="grid grid-cols-1 sm:grid-cols-2" style={{ border: '1px solid var(--color-border)', gap: 1, background: 'var(--color-border)' }}>
            {[
              { title: 'Strengths', items: m.strengths },
              { title: 'Challenges', items: m.challenges },
            ].map(({ title, items }) => (
              <div key={title} className="p-6" style={{ background: 'var(--color-bg)' }}>
                <h3 style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 14 }}>
                  {title}
                </h3>
                <ul className="lp-traits">
                  {items.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true" style={{ color: 'var(--color-accent)' }}>{title === 'Strengths' ? '+' : '−'}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 p-6" style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg)' }}>
            <h3 style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 10 }}>
              The fear underneath
            </h3>
            <p style={{ fontFamily: serif, fontSize: 'var(--fs-20)', fontWeight: 'var(--fw-400)', fontStyle: 'italic', lineHeight: 1.5, color: 'var(--color-ink)' }}>{m.coreWound}</p>
          </div>
        </Section>

        <Section id="love" label="Relationships" title={`Life path ${n} in love`}>
          <Prose>{page.love}</Prose>
        </Section>

        <Section id="work" label="Work" title={`Life path ${n} at work`} tone="raised">
          <Prose>{page.work}</Prose>
        </Section>

        <Section id="growth" label="Growth" title={`The hard days, and the way through`}>
          <div className="mb-6 flex gap-3 p-5" style={{ background: 'var(--color-accent-soft)', borderLeft: '2px solid var(--color-accent)' }}>
            <div>
              <p style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent-deep)', marginBottom: 6 }}>
                Watch for
              </p>
              <p style={{ fontFamily: sans, fontSize: 'var(--fs-15)', fontWeight: 'var(--fw-400)', lineHeight: 1.65, color: 'var(--color-body)' }}>{page.shadow}</p>
            </div>
          </div>
          <Prose>{page.growth}</Prose>
        </Section>

        {/* ── How to check ── */}
        <Section id="calculate" label="Calculation" title={`Is your life path number ${n}?`} tone="raised">
          <Prose>
            Your life path number comes from your full date of birth. Add every digit, then keep adding the digits of the
            result until you reach a single digit. The totals 11, 22 and 33 are Master Numbers and are not reduced further.
          </Prose>
          {example && (
            <div className="mt-6 p-6" style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg)' }}>
              <p style={{ fontFamily: sans, fontSize: 'var(--fs-10)', fontWeight: 'var(--fw-500)', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 10 }}>
                Example: born {example.label}
              </p>
              <ol className="space-y-1">
                {example.steps.map((step) => (
                  <li key={step} style={{ fontFamily: sans, fontSize: 'var(--fs-15)', fontWeight: 'var(--fw-500)', color: 'var(--color-ink)' }}>
                    {step}
                  </li>
                ))}
              </ol>
              <p style={{ fontFamily: serif, fontSize: 'var(--fs-17)', fontWeight: 'var(--fw-400)', color: 'var(--color-muted)', marginTop: 10 }}>
                Life Path {n}, {m.name}.
              </p>
            </div>
          )}
        </Section>

        <CalculatorCta
          title="Calculate your own life path number"
          text="Free, no account needed. Enter your date of birth and see your number and your personal year in seconds."
          href="/life-path-number-calculator"
          button="Open the free calculator"
        />

        <Section id="faq" label="Questions" title={`Life path ${n}: common questions`}>
          <FaqList items={faqs} />
        </Section>

        <Section id="all-numbers" label="Compare" title="All life path numbers" tone="raised">
          <NumberLinks
            current={n}
            items={NUMBER_ORDER.map((num) => ({ number: num, name: NUMBER_MEANINGS[num].name, href: `/life-path-number/${num}` }))}
          />
        </Section>

        <EntertainmentNote />
      </main>
    </>
  );
}
