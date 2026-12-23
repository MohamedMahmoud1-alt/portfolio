import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./overrides.css";
import { site } from "@/data/site";
import { Monogram } from "@/components/ui/Monogram";
import { ScrollMotion } from "@/components/ui/ScrollMotion";

const sans = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-geist-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.seoDescription,
  keywords: [...site.seoKeywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — ${site.role}`,
    description: site.seoDescription,
    siteName: site.name,
    images: [
      {
        url: "/images/avatar.jpg",
        width: 512,
        height: 512,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${site.name} — ${site.role}`,
    description: site.seoDescription,
    images: ["/images/avatar.jpg"],
  },
  robots: { index: true, follow: true },
};

// Runs before paint so the first frame already has the right palette.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  // Tells the stylesheet that scripting is alive. Sections are only allowed to
  // start hidden when this class is present, so a visitor with JavaScript off
  // sees the whole page instead of an empty one.
  document.documentElement.classList.add('js');
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ScrollMotion />
        {/* First-load screen. Pure CSS, no image and no JS: it paints with the
            first frame and fades itself out on a timer, so it can never get
            stuck or block a click. */}
        <div className="splash" aria-hidden="true">
          <Monogram height={150} />
        </div>
        {children}
      </body>
    </html>
  );
}
