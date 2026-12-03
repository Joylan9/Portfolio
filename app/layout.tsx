import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import localFont from 'next/font/local';
import "./globals.css";
import { HOME_KEYWORDS } from "./lib/keywords";
import { SITE_URL } from "./lib/site";

const HOME_TITLE = "Joylan Dsouza — Full-Stack Developer Portfolio, Udupi";
const HOME_DESCRIPTION =
  "Interactive 3D portfolio of Joylan Dsouza, full-stack software engineer in Udupi & Mangalore, India: Next.js, Node.js and AI projects, experience, resume.";

const soriaFont = localFont({
  src: "../public/soria-font.ttf",
  variable: "--font-soria",
});

const vercettiFont = localFont({
  src: "../public/Vercetti-Regular.woff",
  variable: "--font-vercetti",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s · Joylan Dsouza",
  },
  description: HOME_DESCRIPTION,
  keywords: HOME_KEYWORDS,
  category: "technology",
  applicationName: "Joylan Dsouza Portfolio",
  alternates: { canonical: "/" },
  authors: [{ name: "Joylan Dsouza", url: SITE_URL }],
  creator: "Joylan Dsouza",
  publisher: "Joylan Dsouza",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: "Joylan Dsouza",
    locale: "en_IN",
    type: "profile",
    firstName: "Joylan",
    lastName: "Dsouza",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overscroll-y-none">
      <body
        className={`${soriaFont.variable} ${vercettiFont.variable} font-sans antialiased`}
      >
        {children}
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ''} />
    </html>
  );
}
