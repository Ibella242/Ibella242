import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { siteConfig } from '@/data/site';

const title = `${siteConfig.ebookTitle} | Ebook premium para transformar tu realidad`;
const description = 'Descubre el ebook premium en español para reprogramar tu mentalidad, elevar tu energía y manifestar una realidad más alineada. Acceso inmediato y pago seguro.';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://example.com',
    siteName: siteConfig.ebookTitle,
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { gaId, metaPixelId } = siteConfig.analytics;

  return (
    <html lang="es">
      <body>
        {children}
        <Script id="ga-script" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${gaId}', { page_path: window.location.pathname });
          `}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
        <Script id="scroll-depth" strategy="afterInteractive">
          {`
            const milestones = [25, 50, 75, 100];
            const fired = new Set();
            const emitScroll = () => {
              const scrollTop = window.scrollY;
              const height = document.documentElement.scrollHeight - window.innerHeight;
              if (height <= 0) return;
              const percent = Math.round((scrollTop / height) * 100);
              milestones.forEach((mark) => {
                if (percent >= mark && !fired.has(mark) && window.gtag) {
                  fired.add(mark);
                  window.gtag('event', 'scroll_depth', { percent_scrolled: mark });
                }
              });
            };
            window.addEventListener('scroll', emitScroll, { passive: true });
          `}
        </Script>
      </body>
    </html>
  );
}
