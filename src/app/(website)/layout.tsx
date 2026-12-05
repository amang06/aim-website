import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Association of Indian Manufacturers and Services (AIMAS) - Empowering MSMEs in India",
    template: "%s | Association of Indian Manufacturers and Services (AIMAS)",
  },
  description:
    "Association of Indian Manufacturers and Services (AIMAS) is dedicated to empowering Micro, Small and Medium Enterprises (MSMEs) across India through advocacy, networking, and support services.",
  keywords: [
    "AIMAS",
    "Association of Indian Manufacturers and Services",
    "MSME",
    "Manufacturing",
    "India",
    "Business Association",
  ],
  authors: [{ name: "Association of Indian Manufacturers and Services" }],
  creator: "Association of Indian Manufacturers and Services",
  publisher: "Association of Indian Manufacturers and Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://aimas.org.in"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aimas.org.in",
    title: "Association of Indian Manufacturers and Services (AIMAS)",
    description:
      "Empowering Micro, Small and Medium Enterprises (MSMEs) across India",
    siteName: "Association of Indian Manufacturers and Services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Association of Indian Manufacturers and Services (AIMAS)",
    description: "Empowering MSMEs across India",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
