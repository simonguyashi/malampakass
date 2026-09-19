import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { SCHOOL } from "@/lib/data";
import { BottomNav } from "@/components/layout/BottomNav";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.malampakasecondary.sc.tz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Malampaka Secondary School | Excellence in Simiyu, Tanzania",
    template: "%s | Malampaka Secondary School",
  },
  description:
    "Malampaka Secondary School (NECTA S0826) is a government secondary school in Malampaka Ward, Maswa District Council, Simiyu Region — offering O-Level and A-Level education with a verified, publicly-checkable NECTA examination record.",
  keywords: [
    "Malampaka Secondary School",
    "MLPSS",
    "S0826",
    "secondary school Simiyu",
    "secondary school Maswa",
    "A-Level Simiyu",
    "O-Level Tanzania",
    "Malampaka school",
    "ACSEE results Simiyu",
    "government school Simiyu",
  ],
  authors: [{ name: "Malampaka Secondary School" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Malampaka Secondary School",
    title: "Malampaka Secondary School | Simiyu, Tanzania",
    description:
      "A government secondary school in Maswa District Council, Simiyu Region, offering O-Level and A-Level education with a publicly-verified NECTA examination record.",
    images: [{ url: SCHOOL.logo, width: 512, height: 512, alt: "Malampaka Secondary School logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Malampaka Secondary School | Simiyu, Tanzania",
    description:
      "A government secondary school in Maswa District Council, Simiyu Region, offering O-Level and A-Level education with a publicly-verified NECTA examination record.",
    images: [SCHOOL.logo],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: SCHOOL.logo, apple: SCHOOL.logo },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: SCHOOL.name,
    logo: SCHOOL.logo,
    image: SCHOOL.logo,
    telephone: SCHOOL.phone,
    email: SCHOOL.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "S.L.P 82",
      addressLocality: "Maswa",
      addressRegion: "Simiyu",
      addressCountry: "TZ",
    },
    sameAs: [SCHOOL.instagram, SCHOOL.facebook, SCHOOL.profileUrl].filter(Boolean),
  };

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
