import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import EnquiryModal from "@/components/EnquiryModal";
import SocialSidebar from "@/components/SocialSidebar";
import { absoluteUrl, images, institute, seoKeywords, siteUrl } from "@/lib/site";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Best Accounting Institute in Chomu Jaipur | Tally GST Courses - ZIXA",
    template: "%s | ZIXA Accounting Institute",
  },
  description:
    "Join ZIXA Accounting Institute in Chomu Jaipur for Tally Prime, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing courses with practical training and job-oriented learning.",
  keywords: seoKeywords,
  applicationName: institute.name,
  icons: {
    icon: [
      {
        url: institute.logo,
        type: "image/png",
      },
    ],
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title:
      "Best Accounting Institute in Chomu Jaipur | Tally GST Courses - ZIXA",
    description:
      "Practical Tally Prime, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing courses in Chomu Jaipur.",
    url: absoluteUrl("/"),
    type: "website",
    locale: "en_IN",
    siteName: institute.name,
    images: [
      {
        url: images.hero,
        width: 1200,
        height: 630,
        alt: "ZIXA Accounting Institute in Chomu Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Accounting Institute in Chomu Jaipur - ZIXA",
    description:
      "Learn Tally Prime, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing in Chomu Jaipur.",
    images: [images.hero],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#071a38",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`font-sans antialiased overflow-x-hidden`} suppressHydrationWarning>
        {/* Google Analytics - replace NEXT_PUBLIC_GA_ID in .env with your measurement ID */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');`}
        </Script>
        <Navbar />
        <SocialSidebar />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer />
        <WhatsAppFAB />
        <EnquiryModal />
      </body>
    </html>
  );
}
