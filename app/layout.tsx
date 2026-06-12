import type { Metadata } from "next";
import { Archivo, IBM_Plex_Serif } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const siteTitle = "Same-Day Site Rescue";
const siteDescription =
  "Proof pages for same-day Webflow, landing page, Shopify and local-service lead-gen work.";

export const metadata: Metadata = {
  metadataBase: new URL("https://same-day-webflow-proof.vercel.app"),
  title: {
    default: siteTitle,
    template: `%s | ${siteTitle}`,
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    siteName: siteTitle,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-serif",
  display: "swap",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexSerif.variable}`}>
      <body>
        <div className="grain" aria-hidden="true" />
        <a
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f5f0e8] focus:px-4 focus:py-3 focus:text-[#08090b]"
          href="#main"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08090b]/88 backdrop-blur-md">
          <nav className="container-x flex min-h-16 items-center justify-between gap-4">
            <Link className="focus-ring text-sm font-black tracking-normal text-[#f5f0e8]" href="/">
              Same-Day Site Rescue
            </Link>
            <div className="hidden items-center gap-5 text-sm font-bold text-[#b7b0a4] sm:flex">
              <Link className="focus-ring hover:text-[#f5f0e8]" href="/#services">
                Services
              </Link>
              <Link className="focus-ring hover:text-[#f5f0e8]" href="/#proof">
                Proof cases
              </Link>
              <Link className="focus-ring hover:text-[#f5f0e8]" href="/#pricing">
                Pricing
              </Link>
            </div>
            <a
              className="button-secondary focus-ring px-3 py-2 text-sm"
              href="mailto:replace-with-your-email@example.com?subject=Same-day%20site%20rescue"
            >
              Contact
            </a>
          </nav>
        </header>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
