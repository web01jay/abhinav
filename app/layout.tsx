import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Web with Jay - Jay Panchal's Portfolio & Blog",
    template: "%s | Web with Jay"
  },
  description: "Personal blog and portfolio of Jay Panchal - Software Developer, AI Enthusiast, and Storyteller. Explore projects, stories, and insights about technology.",
  keywords: ['Jay Panchal', 'Software Developer', 'AI', 'Machine Learning', 'Portfolio', 'Blog', 'React', 'Next.js'],
  authors: [{ name: 'Jay Panchal' }],
  creator: 'Jay Panchal',
  publisher: 'Jay Panchal',
  metadataBase: new URL('https://webwithjay.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://webwithjay.com',
    siteName: 'Web with Jay',
    title: "Web with Jay - Jay Panchal's Portfolio & Blog",
    description: "Personal blog and portfolio of Jay Panchal - Software Developer, AI Enthusiast, and Storyteller.",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Web with Jay - Jay Panchal's Portfolio & Blog",
    description: "Personal blog and portfolio of Jay Panchal - Software Developer, AI Enthusiast, and Storyteller.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&family=Poiret+One&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Jay Panchal",
              "jobTitle": "Software Developer",
              "description": "Software Developer, AI Enthusiast, and Storyteller",
              "url": "https://webwithjay.com",
              "sameAs": [
                "https://github.com/jaypanchal",
                "https://linkedin.com/in/jaypanchal"
              ],
              "knowsAbout": [
                "Software Development",
                "Artificial Intelligence",
                "Machine Learning",
                "React",
                "Next.js",
                "TypeScript",
                "Python"
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}
