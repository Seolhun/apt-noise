import Script from 'next/script';

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

/**
 * GA4 provider for soeum (apt-noise.com).
 * Inline init script + external gtag.js CDN.
 */
export function SoeumGA4Provider() {
  if (!GA4_ID) {
    return null;
  }

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />;
}

/**
 * Inline gtag init script for layout <head>.
 * Raw <script> to avoid PendingScript hydration error.
 */
export function SoeumGtagInitScript() {
  if (!GA4_ID) {
    return null;
  }

  const initScript = [
    'window.dataLayer=window.dataLayer||[];',
    'function gtag(){dataLayer.push(arguments);}',
    // Google's required gtag.js API call — not a Firstage timestamp (nowUtc rule does not apply)
    "gtag('js',new Date());",
    `gtag('config','${GA4_ID}');`,
  ].join('');

  return <script dangerouslySetInnerHTML={{ __html: initScript }} />;
}
