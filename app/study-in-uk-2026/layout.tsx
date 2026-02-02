import type { Metadata } from "next";
import Script from "next/script";
import ApplyScrollHandler from "../components/ApplyScrollHandler";
export const metadata: Metadata = {
  title: "VJC Overseas | Study Abroad & Immigration Experts",
  description:
    "VJC Overseas provides expert guidance for Study Abroad, Work Visas, PR, and Immigration services across UK, Germany, Canada & more.",
 keywords: "study in uk 2026, uk student visa 2026, study in uk for indian students, uk universities for indian students, study abroad uk 2026, uk intake 2026, uk education consultants india, study in uk without ielts, uk student visa requirements 2026, uk psw visa 2026, 2 years post study work uk, uk masters for indian students, top universities in uk 2026, cheap universities in uk for indian students, uk scholarships for indian students, study in uk 2026, uk student visa 2026, study in uk for indian students, uk universities for indian students, study abroad uk 2026, uk intake 2026, uk education consultants india, study in uk without ielts, uk student visa requirements 2026, uk psw visa 2026, 2 years post study work uk, uk masters for indian students, top universities in uk 2026, cheap universities in uk for indian students, uk scholarships for indian students, study in uk without ielts",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="L_PNy3dgEzp57F2JsXfvTXBc7aedqUdzow1IyvEmCUE"
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-16767451796"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JPH0CGYTXT');
          `}
        </Script>
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16767451796');
          `}
        </Script>

        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2003555746606868');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>

      <body className="font-times antialiased bg-gray-50 text-gray-900">
        <ApplyScrollHandler />
        {children}
      </body>
    </html>
  );
}
