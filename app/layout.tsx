import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Schema from "@/components/Schema";
import { orgSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/content";
import Link from "next/link";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Medical Billing Services for US Practices | OptiRev Healthcare", template: "%s | OptiRev Healthcare" },
  description: "Medical billing, coding, credentialing and revenue cycle management for US doctors and clinics — inside your existing EHR, with transparent KPI reporting and a free AR & Aging Review.",
  icons: { icon: "/images/optirev-logo.svg", apple: "/images/optirev-logo.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <Schema data={orgSchema} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white border-t p-3 flex gap-3">
          <Link href="/free-ar-review" className="flex-1 text-center rounded-full bg-teal-brand text-white font-semibold py-3">Free AR Review</Link>
          <Link href="/pricing" className="flex-1 text-center rounded-full border border-navy text-navy font-semibold py-3">Pricing</Link>
        </div>
        {ga ? <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /> : null}
      </body>
    </html>
  );
}
