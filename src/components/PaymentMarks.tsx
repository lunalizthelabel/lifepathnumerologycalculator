// Small row of payment badges shown under the pay button. Which methods a buyer
// actually gets is decided by Stripe Checkout (device, country, dashboard
// settings); this row only signals the common ones.
// Apple Pay, Google Pay and Stripe badges: activemerchant/payment_icons (MIT,
// Shopify), stored in public/payment. Link has no badge in that set, so it is
// set as text in a matching card until an official file is supplied.

const W = 41;
const H = 26;

const badges = [
  { src: '/payment/apple-pay.svg', name: 'Apple Pay' },
  { src: '/payment/google-pay.svg', name: 'Google Pay' },
];

export default function PaymentMarks() {
  return (
    <ul
      aria-label="Ways to pay: Apple Pay, Google Pay, Link and cards, processed by Stripe"
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, listStyle: 'none', margin: '12px 0 8px', padding: 0 }}
    >
      {badges.map(({ src, name }) => (
        <li key={name} style={{ display: 'flex' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" title={name} width={W} height={H} loading="lazy" decoding="async" />
        </li>
      ))}
      <li
        title="Link"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
          width: W,
          height: H,
          border: '1px solid rgba(0,0,0,0.07)',
          borderRadius: 3,
          background: '#fff',
          color: '#1d3944',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 12,
          fontWeight: 'var(--fw-600)',
          letterSpacing: '-0.2px',
          lineHeight: 1,
        }}
      >
        <span aria-hidden="true">link</span>
      </li>
      <li style={{ display: 'flex' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/payment/stripe.svg" alt="" title="Stripe" width={W} height={H} loading="lazy" decoding="async" />
      </li>
    </ul>
  );
}
