'use client';
import { useState, useEffect } from 'react';
import Script from 'next/script';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const GA_ID = 'G-QC29FYQCGX';
const CLARITY_ID = 'zseyb7cy5b';
const CONSENT_KEY = 'ynr_cookie_consent';
// 'true' is consent given before Microsoft Clarity was added: it covers Google
// Analytics only, so the banner is shown once more. '2' covers both.
const CONSENT_ALL = '2';

export default function CookieBanner() {
  const [consent, setConsent] = useState<boolean>(false);
  const [clarityConsent, setClarityConsent] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const pathname = usePathname();
  // Report pages carry a private link and a personal reading: never record them.
  const recordable = !pathname?.startsWith('/report');

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === CONSENT_ALL) {
      setConsent(true);
      setClarityConsent(true);
    } else if (stored === 'true') {
      setConsent(true);
      setVisible(true);
    } else if (stored === null) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, CONSENT_ALL);
    setConsent(true);
    setClarityConsent(true);
    setVisible(false);
  };

  return (
    <>
      {/* Google Analytics — only loads after explicit consent */}
      {consent && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {/* Microsoft Clarity — only loads after explicit consent, never on report pages */}
      {clarityConsent && recordable && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
      )}

      {/* Banner */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-50 px-6 py-5"
            style={{ background: 'var(--color-bg-raised)', borderTop: '1px solid var(--color-border)' }}
            role="dialog"
            aria-label="Cookie consent"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 'var(--fw-400)', color: 'var(--color-muted)' }}>
                We use Google Analytics and Microsoft Clarity to understand how visitors use this site. No personal data is
                sold or shared with third parties. You can read more in our{' '}
                <Link
                  href="/privacy"
                  style={{ color: 'var(--color-accent)', textDecoration: 'underline', textUnderlineOffset: 2 }}
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <button
                onClick={accept}
                className="shrink-0 px-8 py-2.5 text-sm uppercase tracking-widest transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 'var(--fw-400)', border: '1px solid var(--color-accent)', color: 'var(--color-accent)', background: 'transparent', cursor: 'pointer' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--color-accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-bg-raised)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--color-accent)'; }}
              >
                Got it!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
