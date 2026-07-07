import type { Metadata } from "next";
import { Geist, Noto_Sans_TC } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingCta } from "@/components/floating-cta";
import { siteConfig } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-tc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "b1ueocean.ai - bo.ai | 企業 AI 顧問與數碼轉型夥伴",
    template: "%s | b1ueocean.ai - bo.ai",
  },
  description:
    "b1ueocean.ai - bo.ai（BlueOcean）是企業 AI 業務增長夥伴，提供 AI 顧問、業務自動化、CRM 策略、企業培訓與數碼轉型服務，協助香港及亞太企業以 AI 驅動增長。",
  openGraph: {
    type: "website",
    locale: "zh_HK",
    siteName: "b1ueocean.ai - bo.ai",
    url: siteConfig.url,
    images: [
      {
        url: "/images/og-cover-1200x630.png",
        width: 1200,
        height: 630,
        alt: "b1ueocean.ai — 用 AI 驅動企業成長，讓數碼轉型更簡單",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-cover-1200x630.png"],
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organization`,
  name: "b1ueocean.ai - bo.ai",
  alternateName: [
    "b1ueocean.ai",
    "bo.ai",
    "BlueOcean.ai",
    "BlueOcean",
    "藍海智能商業導航",
  ],
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo-mark.png`,
  image: `${siteConfig.url}/images/og-cover-1200x630.png`,
  email: siteConfig.email,
  description:
    "企業 AI 顧問公司，提供 AI 顧問、業務自動化、CRM 策略、企業 AI 培訓與數碼轉型服務。",
  areaServed: [
    { "@type": "Place", name: "Hong Kong" },
    { "@type": "Place", name: "Taiwan" },
    { "@type": "Place", name: "Greater Bay Area" },
    { "@type": "Place", name: "Asia-Pacific" },
  ],
  serviceType: [
    "AI Consulting",
    "Business Automation",
    "CRM Strategy",
    "Digital Marketing Growth",
    "Corporate AI Training",
    "Digital Transformation",
  ],
  knowsAbout: [
    "Artificial Intelligence Consulting",
    "Business Process Automation",
    "CRM Strategy",
    "Digital Marketing",
    "Search Engine Optimization",
    "Marketing Automation",
    "Corporate AI Training",
    "Digital Transformation",
    "Generative AI Workflows",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.email,
    availableLanguage: ["zh-Hant", "en"],
  },
  sameAs: [
    siteConfig.social.facebook,
    siteConfig.social.instagram,
    siteConfig.social.threads,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant-HK">
      <body className={`${geist.variable} ${notoSansTC.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main id="main" className="w-full max-w-full overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <FloatingCta />
      </body>
    </html>
  );
}
