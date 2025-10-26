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
  metadataBase: new URL('https://github.com/mahdi-maharebi/next-katex-mdx-demo'),
  title: {
    default: 'MDX + KaTeX Math Blog',
    template: '%s | MDX Math Blog',
  },
  description: 'A blog demonstrating mathematical equations, KaTeX rendering, and MDX content with animations',
  keywords: ['MDX', 'KaTeX', 'Mathematics', 'LaTeX', 'Next.js', 'Blog', 'Math Equations', 'Technical Writing'],
  authors: [{ name: 'Mohammadmahdi Maharebi' }],
  creator: 'Mohammadmahdi Maharebi',
  publisher: 'Mohammadmahdi Maharebi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://github.com/mahdi-maharebi/next-katex-mdx-demo',
    title: 'MDX + KaTeX Math Blog',
    description: 'A blog demonstrating mathematical equations and MDX content',
    siteName: 'MDX Math Blog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MDX + KaTeX Math Blog',
    description: 'A blog demonstrating mathematical equations and MDX content',
    creator: '@mahdi_maharebi',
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
