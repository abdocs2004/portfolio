import localFont from "next/font/local";
import { IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Providers from "../components/Providers";
import Preloader from "../components/Preloader";
import { site } from "../data/site";

// Space Grotesk and Inter are local files. JetBrains Mono and IBM Plex Sans Arabic
// come from next/font/google, which downloads them at build time and self-hosts them.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk.ttf",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
  adjustFontFallback: false,
});

const inter = localFont({
  src: "./fonts/Inter.ttf",
  variable: "--font-inter",
  weight: "300 800",
  display: "swap",
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  adjustFontFallback: false,
});

// Not preloaded: English visitors never need to download it.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

const fontVariables = [spaceGrotesk, inter, jetbrainsMono, plexArabic].map((font) => font.variable).join(" ");

// Restores the saved language before first paint, so RTL never flashes as LTR.
const languageScript = `try{if(localStorage.getItem("lang")==="ar"){var d=document.documentElement;d.lang="ar";d.dir="rtl"}}catch(e){}`;

export const metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Full-Stack Web Developer specializing in React.js and Node.js, with practical experience delivering WordPress websites. Final-year Computer Science student.",
  keywords: [
    "Full-Stack Developer",
    "React.js Developer",
    "Node.js Developer",
    "WordPress Developer",
    "Egypt",
    site.name,
  ],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: "Full-Stack Web Developer specializing in React.js and Node.js.",
    url: site.siteUrl,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: "Full-Stack Web Developer specializing in React.js and Node.js.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain">
        <Preloader />
        <Providers>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
