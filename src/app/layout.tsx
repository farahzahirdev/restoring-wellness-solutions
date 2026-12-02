import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import "./sections.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { PHONE_NUMBER, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Spravato, IV Ketamine & Women’s Health in Winston-Salem`,
  description: `Women-led care in Winston-Salem, NC: FDA-approved Spravato® and IV ketamine for depression, anxiety and PTSD, plus women’s health care for PMDD, perimenopause and menopause. Find out if you qualify or call ${PHONE_NUMBER}.`,
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png", sizes: "180x180" }],
    apple: "/images/favicon.png",
  },
  keywords: [
    "Restoring Wellness Solutions",
    "Spravato Winston-Salem",
    "IV ketamine Winston-Salem",
    "ketamine therapy NC",
    "treatment-resistant depression",
    "PMDD treatment",
    "perimenopause care",
    "menopause hormone therapy",
    "women’s health Winston-Salem",
  ],
  openGraph: {
    title: `${SITE_NAME} | Feel like yourself again, in mind and body`,
    description:
      "Spravato®, IV ketamine and women’s health care for PMDD, perimenopause and menopause. Women-led, collaborative care in Winston-Salem, NC.",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#31221f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#top" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <Script src="https://go.4tms.com/js/form_embed.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
