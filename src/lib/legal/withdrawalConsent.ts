/**
 * Withdrawal-waiver consent for the paid (Layer 2) report.
 *
 * EU consumer law: buyers of digital content have a 14-day right of withdrawal
 * unless they (a) expressly consent to immediate delivery and (b) acknowledge
 * that they thereby lose that right. Both are captured by this single checkbox.
 *
 * Since v3 the checkbox no longer spells the waiver out. Its label is
 * CHECKOUT_CONSENT_LABEL, which accepts the terms; the waiver sentence
 * (WITHDRAWAL_CONSENT_TEXT, unchanged) is printed in those terms on the
 * disclaimer page. Owner's decision of 2026-12-08 for a shorter checkout.
 * Note: consent given by accepting linked terms is weaker than a waiver
 * stated in the checkbox itself, so EU buyers may keep their 14-day right.
 *
 * The texts and their version live together here so they always change together.
 * If you change either text in any way, bump WITHDRAWAL_CONSENT_VERSION.
 *
 * Versions:
 *   v1-2026-11  two checkboxes: entertainment acknowledgement, and the waiver on its own
 *   v2-2026-11  one checkbox whose label is the entertainment acknowledgement + WITHDRAWAL_CONSENT_TEXT
 *   v3-2026-12  one checkbox: CHECKOUT_CONSENT_LABEL; the waiver sits in the linked terms
 */

export const WITHDRAWAL_CONSENT_VERSION = 'v3-2026-12';

/** The checkout checkbox label. The words in CHECKOUT_TERMS_LINK_TEXT link to CHECKOUT_TERMS_HREF. */
export const CHECKOUT_CONSENT_LABEL =
  'I understand this report is for entertainment purposes and I agree to the terms and conditions.';
export const CHECKOUT_TERMS_LINK_TEXT = 'terms and conditions';
export const CHECKOUT_TERMS_HREF = '/disclaimer#right-of-withdrawal';

/** The waiver sentence, part of the terms the buyer accepts. Shown on the disclaimer page. */
export const WITHDRAWAL_CONSENT_TEXT =
  'I agree that my report is generated and delivered immediately after payment, and I acknowledge that I thereby lose my 14-day right of withdrawal.';

/** Metadata keys written to Stripe (session + PaymentIntent) and the purchase record. */
export const CONSENT_METADATA_KEYS = {
  consent: 'withdrawal_waiver_consent',
  timestamp: 'consent_timestamp',
  version: 'consent_text_version',
} as const;

export type ConsentRecord = {
  withdrawalWaiverConsent: true;
  consentTimestamp: string; // ISO 8601, UTC
  consentTextVersion: string;
};

/** Builds the proof-of-consent record. The timestamp is taken on the server. */
export function buildConsentRecord(now: Date = new Date()): ConsentRecord {
  return {
    withdrawalWaiverConsent: true,
    consentTimestamp: now.toISOString(),
    consentTextVersion: WITHDRAWAL_CONSENT_VERSION,
  };
}

/** Stripe metadata values must be strings. */
export function consentToMetadata(record: ConsentRecord): Record<string, string> {
  return {
    [CONSENT_METADATA_KEYS.consent]: 'true',
    [CONSENT_METADATA_KEYS.timestamp]: record.consentTimestamp,
    [CONSENT_METADATA_KEYS.version]: record.consentTextVersion,
  };
}

/** Reads consent back from Stripe metadata. Returns null unless all fields are present and valid. */
export function consentFromMetadata(
  metadata: Record<string, string> | null | undefined
): ConsentRecord | null {
  if (!metadata) return null;
  const consent = metadata[CONSENT_METADATA_KEYS.consent];
  const timestamp = metadata[CONSENT_METADATA_KEYS.timestamp];
  const version = metadata[CONSENT_METADATA_KEYS.version];
  if (consent !== 'true' || !timestamp || !version) return null;
  if (Number.isNaN(Date.parse(timestamp))) return null;
  return { withdrawalWaiverConsent: true, consentTimestamp: timestamp, consentTextVersion: version };
}

/** Human-readable UTC date/time, e.g. "16 November 2026, 14:03 UTC". */
export function formatConsentTimestamp(iso: string): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  return `${date}, ${time} UTC`;
}

/** Statement printed on the Stripe invoice (emailed to the customer). Max 5000 chars for invoice footers. */
export function consentConfirmationStatement(record: ConsentRecord): string {
  return (
    `Right of withdrawal: on ${formatConsentTimestamp(record.consentTimestamp)} you accepted our terms ` +
    `and conditions at checkout ("${CHECKOUT_CONSENT_LABEL}"). These terms (${record.consentTextVersion}) include: ` +
    `"${WITHDRAWAL_CONSENT_TEXT}"`
  );
}
