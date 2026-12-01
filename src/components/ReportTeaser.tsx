import SampleCarousel from '@/components/report/SampleCarousel';
import ReviewCarousel from '@/components/ReviewCarousel';

const PRICE = process.env.NEXT_PUBLIC_LAYER2_PRICE_DISPLAY || '$11';

const sans = "'DM Sans', sans-serif";
const serif = "'Cormorant Garamond', serif";

/** Full report example with sample pages, shown under the hero until the visitor has a result. */
export default function ReportTeaser() {
  return (
    <section className="px-6 py-20" aria-labelledby="full-report-teaser" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-raised)' }}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-4 justify-center">Go deeper</p>
        <h2 id="full-report-teaser" className="mb-4" style={{ fontFamily: serif, fontWeight: 'var(--fw-400)', color: 'var(--color-ink)' }}>
          Your full numerology report
        </h2>
        <p className="mx-auto mb-10 max-w-lg" style={{ fontFamily: serif, fontSize: 'var(--fs-18)', fontWeight: 'var(--fw-400)', lineHeight: 1.75, color: 'var(--color-muted)' }}>
          Your life path number is free. The full report is a personal document of about 20 pages,
          written for your birth date. Read it online or download it as a PDF about 2 minutes after ordering.
        </p>
        <div className="mb-10">
          <SampleCarousel />
        </div>
        <a
          href="#calculator"
          style={{
            display: 'inline-block',
            background: 'var(--color-ink)',
            color: 'var(--color-bg-raised)',
            fontFamily: sans,
            fontSize: 'var(--fs-13)',
            fontWeight: 'var(--fw-600)',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            padding: '16px 28px',
            textDecoration: 'none',
          }}
        >
          Start with your birth date
        </a>
        <p style={{ fontFamily: sans, fontSize: 'var(--fs-12)', fontWeight: 'var(--fw-400)', color: 'var(--color-faint)', marginTop: 14 }}>
          Free result first. Full report {PRICE}, optional.
        </p>
        <ReviewCarousel />
      </div>
    </section>
  );
}
