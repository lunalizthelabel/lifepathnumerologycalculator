const sans = "'DM Sans', sans-serif";

export const GUARANTEE_DAYS = 3;

/**
 * Satisfaction guarantee badge with the refund line. This is a voluntary
 * promise on top of the law; it does not change the withdrawal-waiver consent.
 */
export default function GuaranteeNote({ className = '' }: { className?: string }) {
  return (
    <div className={`lp-guarantee ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/satisfaction-guarantee.webp" alt="Satisfaction guarantee" width={72} height={72} loading="lazy" decoding="async" />
      <p style={{ fontFamily: sans }}>
        Not happy with the report? Email us within {GUARANTEE_DAYS} days for a refund.
      </p>
    </div>
  );
}
