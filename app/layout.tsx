import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'), // Replace with your actual domain
  title: {
    default: 'MDX + KaTeX Math Blog',
    template: '%s | MDX Math Blog',
  },
  description: 'A blog demonstrating mathematical equations, KaTeX rendering, and MDX content with animations',
  keywords: ['MDX', 'KaTeX', 'Mathematics', 'LaTeX', 'Next.js', 'Blog', 'Math Equations', 'Technical Writing'],
  authors: [{ name: 'Your Name' }], // Replace with your name
  creator: 'Your Name',
  publisher: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-domain.com',
    title: 'MDX + KaTeX Math Blog',
    description: 'A blog demonstrating mathematical equations and MDX content',
    siteName: 'MDX Math Blog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MDX + KaTeX Math Blog',
    description: 'A blog demonstrating mathematical equations and MDX content',
    creator: '@yourhandle', // Replace with your Twitter handle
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
