import type { Metadata, Viewport } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "WEBNOX® — Elite Digital Partner | Strategic Design & Engineering",
  description: "Exclusive digital studio. Web design, development, and design subscription partnerships. Engineering high-performance assets for visionary startups and established SMEs.",
  keywords: ["Web Design", "Web Development", "Next.js", "React", "E-commerce", "Branding", "Digital Agency", "Netherlands"],
  authors: [{ name: "WEBNOX" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>",
  },
  openGraph: {
    title: "WEBNOX® — Elite Digital Partner",
    description: "Exclusive digital studio. Limited slots Q1 2026.",
    url: "https://webnox.online",
    siteName: "WEBNOX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WEBNOX® — Elite Digital Partner",
    description: "Exclusive digital studio. Limited slots Q1 2026.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${spaceGrotesk.variable} antialiased bg-[#050505] text-white font-sans`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
