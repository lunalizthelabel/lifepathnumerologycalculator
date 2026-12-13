import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Life Path Numerology Calculator: how we handle your data and your rights under GDPR.',
  alternates: { canonical: 'https://lifepathnumerologycalculator.com/privacy' },
  robots: { index: false, follow: false },
};

const LAST_UPDATED = '13 December 2026';

const sections = [
  {
    id: 'who-we-are',
    heading: 'Who we are',
    body: `This website is operated by Life Path Numerology Calculator ("we", "us", "our"). For the purposes of the General Data Protection Regulation (GDPR) and applicable Dutch and EU data protection law, we are the data controller for any personal data processed in connection with this website.

If you have any questions about how we handle your data, you can contact us at: info@lunalizbv.nl`,
  },
  {
    id: 'data-we-collect',
    heading: 'What data we collect and why',
    body: `We collect as little data as possible. Below is a complete overview of what this site collects and on what legal basis. The free calculator and the paid report are handled differently, so they are described separately.

**Date of birth (free calculator)**
When you enter a date of birth into the free life path calculator, it is processed entirely within your browser. It is not transmitted to our servers and not stored in a database. We do not see it, log it, or retain it in any form. This changes only if you order a full report, as described next.

**Full report (paid)**
If you order the full numerology report, we process the following data:

Your email address, which you enter in the order form. It is used to identify your purchase and is passed to our payment provider so that you receive your payment confirmation and invoice.

Your date of birth, together with the numerology numbers calculated from it (such as your Life Path and Personal Year). These are needed to write your report.

The text of your report, which is stored so that you can read it online and download it as a PDF.

Payment details. Your payment is handled by Stripe. Card and bank details are entered on Stripe's own payment page and never reach our servers. We receive only a confirmation that the payment succeeded, the amount, and your email address.

A record of your consent. Before payment you accept our terms, which state that your report is delivered immediately and that you thereby lose your 14-day right of withdrawal. We keep a record of this confirmation, including the date and time and the version of the text you agreed to, as proof.

Your report is written with the help of an artificial intelligence service. For this purpose your date of birth and the calculated numbers are sent to that service. Your email address, name and payment details are not sent to it. The report is for entertainment and self-reflection and has no legal or similarly significant effect on you.

Legal basis: Performance of a contract (Art. 6(1)(b) GDPR) for creating and delivering your report and handling your payment. Legal obligation (Art. 6(1)(c) GDPR) for keeping payment and invoice records as required by tax law. Legitimate interests (Art. 6(1)(f) GDPR) for keeping the record of your consent as proof.

**Analytics data (Google Analytics, with consent)**
If you consent to analytics cookies via the cookie banner, we use Google Analytics 4 to collect anonymised information about how visitors use the site. This includes pages visited, time on site, general geographic region (country level), device type, and browser. We have enabled IP anonymisation, which means your full IP address is never stored by Google Analytics.

If you consent, we also use Microsoft Clarity to see how visitors use the site. Clarity records visits as anonymous session recordings and heatmaps: the pages you view, where you click and tap, how far you scroll, your device type, browser and country. What you type into fields, such as your date of birth, is masked and is not recorded. Clarity is not loaded on your report page.

Legal basis: Consent (Art. 6(1)(a) GDPR). Analytics are only activated after you click "Got it!" on the cookie banner.

**Server logs**
Like all websites, our hosting provider may automatically record standard server log data (IP address, browser type, referring URL, time of request). This data is used only for security and operational purposes and is retained for a maximum of 30 days before being automatically deleted. We do not use this data to identify individuals.

Legal basis: Legitimate interests (Art. 6(1)(f) GDPR): maintaining a secure and functioning website.`,
  },
  {
    id: 'cookies',
    heading: 'Cookies',
    body: `We use the following cookies on this site:

**ynr_cookie_consent**: a first-party cookie stored in your browser's localStorage that records whether you have accepted analytics cookies. It does not expire and contains no personal data. It is set only when you click "Got it!" on the cookie banner.

**Google Analytics cookies (_ga, _ga_*)**: these are set only after you have given consent. They are used by Google Analytics to distinguish visitors and track session data. They expire after 13 months (_ga) and 13 months (_ga_*). These cookies are set by Google and are subject to Google's Privacy Policy.

**Microsoft Clarity cookies (_clck, _clsk)**: these are set only after you have given consent. They are used by Microsoft Clarity to recognise a returning visitor and to join the pages of one visit into a single recording. They expire after 12 months (_clck) and 1 day (_clsk). These cookies are subject to Microsoft's Privacy Statement.

We do not use advertising cookies, tracking pixels, or any cookies that identify you personally.`,
  },
  {
    id: 'data-retention',
    heading: 'How long we keep data',
    body: `Analytics data in Google Analytics is retained for 14 months, after which it is automatically deleted. You can withdraw your consent at any time by clearing your browser's localStorage (key: ynr_cookie_consent). This will cause the cookie banner to reappear on your next visit and no further analytics data will be collected until consent is given again.

Session recordings in Microsoft Clarity are retained for 30 days. Heatmap data is retained for up to 13 months.

Server log data is retained for a maximum of 30 days.

Inputs to the free calculator (date of birth) are never stored and therefore have no retention period.

Full report purchases: your email address, date of birth, calculated numbers and the report itself are kept for 12 months after your purchase, so that you can return to your report. After 12 months they are deleted automatically from our database and the link to your report stops working. The report page shows the date until which it stays online. We recommend downloading the PDF if you want to keep your report for longer. You can also ask us to delete your report earlier.

Payment and invoice records, including the record of your consent, are kept for 7 years, as required by Dutch tax law.`,
  },
  {
    id: 'third-parties',
    heading: 'Third-party services',
    body: `When analytics are enabled, data is processed by Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland) under the terms of Google's Data Processing Agreement. Google may transfer data to countries outside the EEA. Where this occurs, Google relies on Standard Contractual Clauses approved by the European Commission as the lawful transfer mechanism.

When analytics are enabled, Microsoft Clarity data is processed by Microsoft Ireland Operations Limited (One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Ireland). Microsoft may transfer data to countries outside the EEA, relying on the Standard Contractual Clauses or on an adequacy decision of the European Commission.

For the full report we use the following service providers, each of which only receives the data it needs for its task:

**Stripe** (Stripe Payments Europe, Limited, Ireland) handles the payment, sends your payment confirmation and invoice by email, and stores the payment record including your email address and the record of your consent. Stripe is an independent controller for the payment data it processes and has its own privacy policy.

**Anthropic** (Anthropic PBC, United States) provides the artificial intelligence service that helps write your report. It receives your date of birth and the calculated numbers, and no other data about you. Under Anthropic's commercial terms, data sent to this service is not used to train its models.

**Upstash** (Upstash, Inc., United States) provides the database in which your purchase and your report are stored.

**Vercel** (Vercel Inc., United States) hosts this website and runs the code that creates your report and its PDF.

Some of these providers process data outside the European Economic Area, mainly in the United States. Where this occurs, the transfer relies on the Standard Contractual Clauses approved by the European Commission or on an adequacy decision of the European Commission.

We do not sell your data and we do not share it with anyone for advertising. If the list of service providers changes, this policy will be updated.`,
  },
  {
    id: 'your-rights',
    heading: 'Your rights under GDPR',
    body: `Under the General Data Protection Regulation, you have the following rights regarding your personal data:

**Right of access (Art. 15)**: You may request a copy of any personal data we hold about you.

**Right to rectification (Art. 16)**: You may request that any inaccurate personal data be corrected.

**Right to erasure (Art. 17)**: You may request that we delete your personal data where there is no legitimate reason for us to continue holding it.

**Right to restriction of processing (Art. 18)**: You may request that we restrict the processing of your data in certain circumstances.

**Right to data portability (Art. 20)**: Where processing is based on consent and carried out by automated means, you may request your data in a structured, machine-readable format.

**Right to object (Art. 21)**: You may object at any time to processing based on our legitimate interests.

**Right to withdraw consent (Art. 7(3))**: Where processing is based on consent, you may withdraw that consent at any time. Withdrawal does not affect the lawfulness of processing prior to withdrawal. To withdraw analytics consent, clear your browser's localStorage key ynr_cookie_consent.

**Right to lodge a complaint**: If you believe we are handling your data unlawfully, you have the right to lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) at autoriteitpersoonsgegevens.nl, or with the supervisory authority in your country of residence.`,
  },
  {
    id: 'exercise-rights',
    heading: 'How to exercise your rights',
    body: `To exercise any of the rights listed above, please contact us at info@lunalizbv.nl. We will respond within 30 days. We may need to verify your identity before processing certain requests.

If you only used the free calculator, we hold no data that is tied to you. If you ordered a full report, please write to us from the email address you used for your order, so that we can find your purchase. On request we will send you a copy of your data, correct it, or delete your report before the 12 months have passed. Payment and invoice records must be kept for the legal retention period and cannot be deleted earlier.`,
  },
  {
    id: 'children',
    heading: "Children's privacy",
    body: `This site is not directed at children under the age of 16. We do not knowingly collect personal data from children. If you believe a child has provided data through this site, please contact us and we will take immediate steps to delete it.`,
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    body: `We may update this Privacy Policy from time to time, for example when we add new features, when legal requirements change, or when we change our data processing practices.

Any material changes will be reflected on this page with an updated date. We encourage you to review this page periodically. Continued use of the site after changes are posted constitutes acceptance of the revised policy.`,
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: `For any questions, requests, or concerns regarding this Privacy Policy or how we handle your data, please contact:

Life Path Numerology Calculator
Email: info@lunalizbv.nl

We will do our best to respond within 5 business days.`,
  },
];

export default function PrivacyPage() {
  return (
    <main className="pt-24">
      {/* Header */}
      <section className="px-6 py-20" style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-muted)' }}>
        <div className="mx-auto max-w-3xl">
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'var(--fs-10)', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 16, fontWeight: 'var(--fw-400)' }}>
            Legal
          </p>
          <h1 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 'var(--fw-400)', color: 'var(--color-ink)' }}>
            Privacy Policy
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'var(--fs-12)', fontWeight: 'var(--fw-400)', color: 'var(--color-faint)' }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-12" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="mx-auto max-w-3xl">
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'var(--fs-17)', fontWeight: 'var(--fw-400)', lineHeight: 1.85, color: 'var(--color-body)' }}>
            Your privacy matters to us. This policy explains exactly what data Life Path Numerology Calculator
            collects, why we collect it, how long we keep it, and what rights you have under the
            General Data Protection Regulation (GDPR). We have written it in plain language, not
            legalese, because we believe you deserve to understand it.
          </p>
        </div>
      </section>

      {/* Sections */}
      <div className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-12">
          {sections.map(({ id, heading, body }) => (
            <section key={id} id={id} className="scroll-mt-28 pt-10" style={{ borderTop: '1px solid var(--color-border)' }}>
              <h2 className="mb-5" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 'var(--fw-400)', color: 'var(--color-ink)' }}>{heading}</h2>
              <div className="space-y-4">
                {body.split('\n\n').map((para, i) => {
                  const parts = para.split(/\*\*(.+?)\*\*/g);
                  return (
                    <p key={i} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'var(--fs-17)', fontWeight: 'var(--fw-400)', lineHeight: 1.85, color: 'var(--color-body)' }}>
                      {parts.map((part, j) =>
                        j % 2 === 1 ? (
                          <strong key={j} style={{ fontWeight: 'var(--fw-500)', color: 'var(--color-ink)' }}>{part}</strong>
                        ) : part
                      )}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
