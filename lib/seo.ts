import type { Metadata } from "next";
import { SITE_URL } from "./content";
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "OptiRev Healthcare", type: "website", images: [{ url: `${SITE_URL}/images/optirev-logo.svg`, alt: "OptiRev Healthcare logo" }] },
    twitter: { card: "summary_large_image", title, description },
  };
}
export const orgSchema = {
  "@context": "https://schema.org", "@type": "ProfessionalService",
  name: "OptiRev Healthcare", url: SITE_URL, logo: `${SITE_URL}/images/optirev-logo.svg`,
  email: "contact@optirevhealthcare.com", areaServed: "US",
  description: "Medical billing, coding, credentialing and revenue cycle management for US doctors and clinics.",
};
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })) };
}
