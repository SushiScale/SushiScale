
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://sushiscale.com";


const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sushiscale.com/#organization",
      name: "SushiScale",
      url: "https://sushiscale.com/",
      email: "sushiscale@gmail.com",
      description:
        "SushiScale provides white-label digital marketing fulfillment services, including Meta Ads management, GoHighLevel setup, sales funnels, landing pages, and marketing automation for agencies.",
      areaServed: [
        {
          "@type": "Country",
          name: "United States",
        },
        {
          "@type": "Country",
          name: "India",
        },
      ],
      knowsAbout: [
        "Meta Ads Management",
        "Facebook Advertising",
        "GoHighLevel",
        "Lead Generation",
        "Sales Funnels",
        "CRM Automation",
        "White-Label Agency Fulfillment",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://sushiscale.com/#website",
      url: "https://sushiscale.com/",
      name: "SushiScale",
      publisher: {
        "@id": "https://sushiscale.com/#organization",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "Service",
      "@id": "https://sushiscale.com/#meta-ads",
      name: "White-Label Meta Ads Management",
      serviceType: "Meta Ads Management",
      provider: {
        "@id": "https://sushiscale.com/#organization",
      },
      areaServed: ["US", "IN"],
    },
    {
      "@type": "Service",
      "@id": "https://sushiscale.com/#ghl",
      name: "White-Label GoHighLevel Services",
      serviceType: "GoHighLevel Setup and CRM Automation",
      provider: {
        "@id": "https://sushiscale.com/#organization",
      },
      areaServed: ["US", "IN"],
    },
    {
      "@type": "Service",
      "@id": "https://sushiscale.com/#funnels",
      name: "White-Label Funnels and Landing Pages",
      serviceType: "Sales Funnel and Landing Page Creation",
      provider: {
        "@id": "https://sushiscale.com/#organization",
      },
      areaServed: ["US", "IN"],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "White-Label Meta Ads & Funnels for Agencies | SushiScale",
    template: "%s | SushiScale",
  },

  description:
    "Scale your agency without hiring an in-house team. SushiScale delivers white-label Meta Ads, GoHighLevel, high-converting funnels, and automated lead follow-up starting at $270/month per client.",

  applicationName: "SushiScale",

  keywords: [
    "white label Meta Ads agency",
    "white label Facebook Ads management",
    "white label GoHighLevel services",
    "agency fulfillment services",
    "white label lead generation",
    "white label marketing agency",
    "Meta Ads management for agencies",
    "white label sales funnels",
  ],

  verification: {
    other: {
      "facebook-domain-verification": "XBCB",
    },
  },

  openGraph: {
    title: "White-Label Meta Ads & Funnels for Agencies | SushiScale",
    description:
      "Scale your agency without hiring. Get white-label Meta Ads, GoHighLevel, funnels, creatives, and automated follow-up from SushiScale.",
    url: siteUrl,
    siteName: "SushiScale",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "White-Label Meta Ads & Funnels for Agencies | SushiScale",
    description:
      "Scale your agency without hiring. White-label Meta Ads, GoHighLevel, funnels, creatives, and automated follow-up.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
  }}
/>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;
            n.push=n;
            n.loaded=!0;
            n.version='2.0';
            n.queue=[];
            t=b.createElement(e);
            t.async=!0;
            t.src=v;
            s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)
            }(window, document, 'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '1747856426538196');
            fbq('track', 'PageView');
          `}
        </Script>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1747856426538196&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {children}
      </body>
    </html>
  );
}
