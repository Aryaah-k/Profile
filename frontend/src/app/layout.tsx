import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const display = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Your Name — AI & ML Engineer",
    template: "%s | Your Name",
  },
  description:
    "MSc AI & ML student and Python full-stack developer building intelligent, end-to-end products.",
  keywords: ["AI", "Machine Learning", "Python", "Django", "Next.js", "Full Stack Developer", "Portfolio"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name — AI & ML Engineer",
    description: "MSc AI & ML student and Python full-stack developer building intelligent, end-to-end products.",
    url: "/",
    siteName: "Your Name",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name — AI & ML Engineer",
    description: "MSc AI & ML student and Python full-stack developer building intelligent, end-to-end products.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${body.variable} ${mono.variable} ${display.variable} antialiased`}>
        <ThemeProvider>
          <CustomCursor />
          <a className="skip-link" href="#main">Skip to content</a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
