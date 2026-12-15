import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { ORGANIZATION, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  // only used after the invite is revealed
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Cocoma Digital",
    "Cocoma Christmas party",
    "Santa's After Hours",
    "Christmas party invitation",
    "office Christmas party 2026",
    "Secret Santa",
    "scratch card invite",
    "Andheri West",
  ],
  authors: [{ name: ORGANIZATION }],
  creator: ORGANIZATION,
  publisher: ORGANIZATION,
  category: "event",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B0A14",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions (e.g. QuillBot, Grammarly) inject attributes into <html>/<body>
    // before hydration; suppress the attribute-only mismatch warning on these two tags.
    <html
      lang="en"
      className={`${anton.variable} ${jakarta.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
