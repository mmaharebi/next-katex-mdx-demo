# Complete Setup Guide: MDX + KaTeX + Motion in Next.js 16

> **Purpose:** This comprehensive guide shows how to set up a production-ready blog with MDX support, mathematical equations (KaTeX), and smooth animations (Motion) in Next.js 16.
>
> **Target:** Complex websites needing a blog section with rich content, math equations, and interactive components.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Package Installation](#package-installation)
3. [Project Structure](#project-structure)
4. [Configuration Files](#configuration-files)
5. [Core Components](#core-components)
6. [Page Setup](#page-setup)
7. [KaTeX Math Syntax](#katex-math-syntax)
8. [SEO Configuration](#seo-configuration)
9. [Usage Examples](#usage-examples)
10. [Best Practices](#best-practices)
11. [Common Pitfalls](#common-pitfalls)
12. [Troubleshooting](#troubleshooting)
13. [Performance Optimization](#performance-optimization)
14. [Testing Checklist](#testing-checklist)

---

## Prerequisites

- **Node.js:** 18.17 or later
- **Next.js:** 16.0.0 or later
- **React:** 19.2.0 or later
- **Package Manager:** pnpm, npm, or yarn

### Create New Next.js Project

```bash
npx create-next-app@latest my-blog-project --typescript --tailwind --app --eslint
cd my-blog-project
```

### Important Version Notes

- **Next.js 16+** introduced changes to MDX plugin serialization
- **React 19** is the recommended version for Next.js 16
- **Tailwind CSS 4** uses new `@tailwindcss/postcss` instead of separate postcss config

---

## Quick Start (TL;DR)

For experienced developers who want to get started immediately:

```bash
# 1. Create project
npx create-next-app@latest my-blog --typescript --tailwind --app
cd my-blog

# 2. Install packages
pnpm add next-mdx-remote remark-math remark-gfm rehype-katex katex motion

# 3. Create directories
mkdir -p components content/posts lib

# 4. Copy these critical files from this demo:
#    - components/MDXContent.tsx (Core renderer)
#    - components/Math.tsx (Math in React components)
#    - app/blog/layout.tsx (with KaTeX CSS import)
#    - app/blog/prose.css (Markdown styling)

# 5. Create your first post
echo "# Hello\n\nMath: \$E = mc^2\$" > content/posts/first-post.mdx

# 6. Create a blog page that reads and renders it
# (See "Page Setup" section for complete code)

# 7. Run dev server
pnpm dev
```

That's it! Your blog with math support is ready.

---

## Package Installation

### 📦 Required Dependencies

Install all required packages at once:

```

Or install individually:

```bash
# Core MDX rendering (Server-side)
pnpm add next-mdx-remote

# Math plugins
pnpm add remark-math      # Parses math syntax in markdown
pnpm add rehype-katex     # Converts parsed math to KaTeX HTML
pnpm add katex            # Math typesetting library

# GitHub Flavored Markdown (tables, strikethrough, etc.)
pnpm add remark-gfm

# Animations
pnpm add motion
```

### 📦 Package Breakdown & Importance

#### 1. **next-mdx-remote** ⭐⭐⭐⭐⭐
- **Purpose:** Server-side MDX compilation and rendering
- **Why:** Enables MDX in Next.js without complex webpack config
- **Alternative:** `@next/mdx` (requires webpack config, not recommended for Next.js 16)
- **Usage:** Renders MDX content with full React component support
- **SEO:** ✅ Excellent (server-side rendering)

```tsx
import { MDXRemote } from 'next-mdx-remote/rsc';
```

#### 2. **remark-math** ⭐⭐⭐⭐⭐
- **Purpose:** Parses math notation in markdown (`$...$` and `$$...$$`)
- **Why:** Required for KaTeX to recognize math in MDX
- **Syntax Support:**
  - Inline: `$E = mc^2$`
  - Display: `$$\int_0^\infty f(x)dx$$`

#### 3. **rehype-katex** ⭐⭐⭐⭐⭐
- **Purpose:** Transforms parsed math into KaTeX HTML
- **Why:** Bridges remark-math output to KaTeX rendering
- **Requires:** `katex` CSS to be imported

#### 4. **katex** ⭐⭐⭐⭐⭐
- **Purpose:** High-quality math typesetting
- **Why:** Industry standard, faster than MathJax
- **Output:** Beautiful, print-quality mathematical notation
- **CSS Required:** Must import `katex/dist/katex.min.css`

#### 5. **remark-gfm** ⭐⭐⭐⭐
- **Purpose:** GitHub Flavored Markdown support
- **Features:**
  - Tables
  - Strikethrough (`~~text~~`)
  - Task lists
  - Autolink literals
- **Why:** Essential for modern blog features

#### 6. **motion** ⭐⭐⭐⭐
- **Purpose:** Smooth animations (Framer Motion)
- **Why:** Production-ready animation library
- **Use Cases:**
  - Hover effects
  - Page transitions
  - Scroll animations
  - Interactive components

---

## Project Structure

### 📁 Recommended Folder Structure

```
my-blog-project/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with SEO metadata
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   ├── sitemap.ts              # SEO: Auto-generated sitemap
│   ├── robots.ts               # SEO: Crawler instructions
│   └── blog/                    # Blog section
│       ├── layout.tsx          # Blog layout (KaTeX CSS)
│       ├── prose.css           # Custom markdown styles
│       ├── page.tsx            # Blog index
│       ├── [slug]/             # Dynamic blog routes
│       │   └── page.tsx        # Individual post
│       └── category/           # Category pages
│           └── [category]/
│               └── page.tsx
│
├── components/                  # Reusable components
│   ├── MDXContent.tsx          # ⭐ Core MDX renderer
│   ├── Math.tsx                # Client-side math component
│   ├── AnimatedCard.tsx        # Motion animated card
│   ├── AnimatedSVG.tsx         # Motion animated SVG
│   └── DemoCard.tsx            # Example component
│
├── content/                     # MDX content files
│   ├── posts/                  # Blog posts
│   │   ├── post-1.mdx
│   │   ├── post-2.mdx
│   │   └── ...
│   └── pages/                  # Static pages
│       └── about.mdx
│
├── lib/                         # Utility functions
│   ├── mdx.ts                  # MDX file helpers
│   └── jsonld.ts               # SEO structured data
│
├── public/                      # Static assets
│   ├── images/                 # Blog images
│   └── og-images/              # Open Graph images
│
├── types/                       # TypeScript types
│   └── mdx.d.ts               # MDX type definitions
│
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── package.json                # Dependencies

```

### 🎯 Key Principles

1. **Server Components by Default:** All pages are server components for SEO
2. **Client Components Only When Needed:** Interactive components use `'use client'`
3. **Separation of Concerns:** Content (MDX) separate from code
4. **Type Safety:** TypeScript throughout

### 📝 File Responsibilities Explained

#### **Critical Files (Must Have)**

1. **`components/MDXContent.tsx`** ⭐⭐⭐⭐⭐
   - The heart of the system
   - Configures all remark/rehype plugins
   - Renders MDX with React components
   - Server component (no 'use client')

2. **`app/blog/layout.tsx`** ⭐⭐⭐⭐⭐
   - Imports KaTeX CSS (critical!)
   - Imports prose.css for styling
   - Wraps all blog pages

3. **`app/blog/prose.css`** ⭐⭐⭐⭐
   - Styles markdown elements
   - Handles tables, code, headings, lists
   - Dark mode support

#### **Important Files (Highly Recommended)**

4. **`components/Math.tsx`** ⭐⭐⭐
   - For math in React components
   - Client component (uses hooks)
   - Not needed if only using MDX

5. **`app/sitemap.ts`** ⭐⭐⭐⭐
   - SEO: Dynamic sitemap generation
   - Helps search engines discover content

6. **`app/robots.ts`** ⭐⭐⭐⭐
   - SEO: Crawler instructions
   - Controls what gets indexed

7. **`lib/jsonld.ts`** ⭐⭐⭐
   - SEO: Structured data
   - Improves search result appearance

#### **Optional Files (Nice to Have)**

8. **`components/AnimatedCard.tsx`** ⭐⭐
   - Example Motion component
   - Shows how to integrate animations

9. **`content/posts/*.mdx`** ⭐⭐⭐⭐⭐
   - Your actual blog content
   - External files (cleaner than inline)

10. **`next.config.ts`** ⭐⭐
    - Minimal config needed
    - Add image domains, redirects, etc.

### 🔄 Development Workflow

```bash
# 1. Create a new post
vim content/posts/my-new-post.mdx

# 2. Write content with math
# (Use $ for inline, $$ for display)

# 3. Save and view
pnpm dev
# Visit: http://localhost:3000/blog/my-new-post

# 4. Check build works
pnpm build

# 5. Test production
pnpm start
```

### 📦 What Gets Installed Where

```bash
# Production dependencies (included in build)
next-mdx-remote  → Server-side MDX compilation
katex            → Math rendering engine
rehype-katex     → MDX → KaTeX bridge
remark-math      → Parse $ syntax
remark-gfm       → Tables, strikethrough
motion           → Animations

# Dev dependencies (build-time only)
typescript       → Type checking
@types/*         → TypeScript definitions
tailwindcss      → Styling
eslint           → Code quality
```

---

## Configuration Files

### 1. **next.config.ts** (Next.js Configuration)

Since we're using `next-mdx-remote`, the config is minimal:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Optional: Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'your-cdn.com',
      },
    ],
  },
  
  // Optional: Redirects
  async redirects() {
    return [
      {
        source: '/old-blog/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
```

**Why it's so simple:** `next-mdx-remote` handles MDX compilation at runtime, no webpack config needed!

### 2. **app/layout.tsx** (Root Layout with SEO)

```tsx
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
  metadataBase: new URL('https://your-domain.com'),
  title: {
    default: 'Your Blog Name',
    template: '%s | Your Blog',
  },
  description: 'Your blog description',
  keywords: ['blog', 'tech', 'tutorials'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-domain.com',
    title: 'Your Blog Name',
    description: 'Your blog description',
    siteName: 'Your Blog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Blog Name',
    description: 'Your blog description',
    creator: '@yourhandle',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
```

### 3. **app/blog/layout.tsx** (Blog Layout with KaTeX CSS)

```tsx
import './prose.css';
import 'katex/dist/katex.min.css'; // ⭐ CRITICAL: KaTeX CSS

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <main className="mx-auto max-w-4xl px-4 py-8">
        {children}
      </main>
    </div>
  );
}
```

**⚠️ Critical:** KaTeX CSS MUST be imported for math to render correctly!

### 4. **app/blog/prose.css** (Markdown Styling)

```css
/* Prose styling for MDX content */
.prose {
  @apply text-gray-900 dark:text-gray-100;
  max-width: 65ch;
  font-size: 1.125rem;
  line-height: 1.75;
}

/* Headings */
.prose h1 {
  @apply text-4xl font-bold mt-8 mb-4 text-gray-900 dark:text-white;
}

.prose h2 {
  @apply text-3xl font-semibold mt-8 mb-4 text-gray-800 dark:text-gray-100;
}

.prose h3 {
  @apply text-2xl font-semibold mt-6 mb-3 text-gray-800 dark:text-gray-100;
}

.prose h4 {
  @apply text-xl font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-100;
}

/* Paragraphs */
.prose p {
  @apply mb-4 text-gray-700 dark:text-gray-300;
}

/* Links */
.prose a {
  @apply text-blue-600 dark:text-blue-400 hover:underline;
}

/* Lists */
.prose ul,
.prose ol {
  @apply mb-4 pl-6;
}

.prose li {
  @apply mb-2;
}

/* Code blocks */
.prose pre {
  @apply bg-gray-100 dark:bg-gray-800 rounded-lg p-4 overflow-x-auto mb-4;
}

.prose code {
  @apply bg-gray-100 dark:bg-gray-800 rounded px-1.5 py-0.5 text-sm font-mono;
}

.prose pre code {
  @apply bg-transparent p-0;
}

/* Blockquotes */
.prose blockquote {
  @apply border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-4;
}

/* Tables */
.prose table {
  @apply w-full border-collapse mb-4;
}

.prose th,
.prose td {
  @apply border border-gray-300 dark:border-gray-600 px-4 py-2 text-left;
}

.prose th {
  @apply bg-gray-100 dark:bg-gray-800 font-semibold;
}

/* Horizontal rule */
.prose hr {
  @apply border-t-2 border-gray-300 dark:border-gray-600 my-8;
}

/* Images */
.prose img {
  @apply rounded-lg my-4;
}

/* KaTeX math styling adjustments */
.prose .katex {
  @apply text-gray-900 dark:text-gray-100;
}

.prose .katex-display {
  @apply my-4 overflow-x-auto;
}
```

---

## Core Components

### 1. **components/MDXContent.tsx** ⭐ MOST IMPORTANT

This is the core component that renders MDX with all plugins:

```tsx
import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';

interface MDXContentProps {
  source: string;
  components?: MDXRemoteProps['components'];
}

/**
 * Core MDX renderer with KaTeX and GFM support
 * 
 * @param source - Raw MDX string content
 * @param components - Custom React components to use in MDX
 * 
 * @example
 * ```tsx
 * <MDXContent 
 *   source={mdxContent} 
 *   components={{ CustomButton, InfoCard }} 
 * />
 * ```
 */
export default function MDXContent({ source, components }: MDXContentProps) {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [
              remarkGfm,      // Tables, strikethrough, etc.
              remarkMath,     // Parse math syntax
            ],
            rehypePlugins: [
              rehypeKatex,    // Render math with KaTeX
            ],
          },
        }}
      />
    </div>
  );
}
```

**⚠️ Critical Points:**

1. **Plugin Order Matters:** `remarkMath` MUST come before `rehypeKatex`
2. **Server Component:** No `'use client'` directive (SEO-friendly!)
3. **Component Injection:** Pass custom components via `components` prop
4. **Prose Classes:** Tailwind Typography classes for styling

### 2. **components/Math.tsx** (Client-side Math for React Components)

```tsx
'use client';

import { useEffect, useRef } from 'react';

interface MathProps {
  children: string;
  display?: boolean;
}

/**
 * Client-side KaTeX rendering for math inside React components
 * 
 * Use this when you need math in interactive/client components
 * For MDX content, use inline/display math ($...$) instead
 * 
 * @example
 * ```tsx
 * <Math>{'E = mc^2'}</Math>
 * <Math display>{'\\int_0^\\infty f(x)dx'}</Math>
 * ```
 */
export default function Math({ children, display = false }: MathProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      import('katex').then((katex) => {
        katex.default.render(children, containerRef.current!, {
          displayMode: display,
          throwOnError: false,
          strict: false,
        });
      });
    }
  }, [children, display]);

  return display ? (
    <div ref={containerRef as any} className="my-4" />
  ) : (
    <span ref={containerRef} className="inline-block" />
  );
}
```

**When to Use:**
- ✅ Math inside React components (`<DemoCard>`)
- ✅ Dynamic/computed math expressions
- ❌ Don't use in MDX content (use `$...$` instead)

### 3. **components/AnimatedCard.tsx** (Motion Example)

```tsx
'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  title?: string;
}

/**
 * Animated card component with hover effects
 * Can be used in MDX content
 */
export default function AnimatedCard({ children, title }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      }}
      transition={{ 
        duration: 0.3,
        type: 'spring',
        stiffness: 300,
      }}
      className="border-2 border-blue-500 rounded-lg p-6 bg-white dark:bg-gray-800 shadow-md"
    >
      {title && (
        <motion.h3
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400"
        >
          {title}
        </motion.h3>
      )}
      {children}
    </motion.div>
  );
}
```

**Key Points:**
- `'use client'` required for Motion
- Can be used in MDX via component prop
- Works with KaTeX math inside

---

## Page Setup

### 1. **Blog Post Page** (app/blog/[slug]/page.tsx)

```tsx
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import MDXContent from '@/components/MDXContent';
import AnimatedCard from '@/components/AnimatedCard';
import Math from '@/components/Math';
import { Metadata } from 'next';

// Generate static params for all posts
export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), 'content', 'posts');
  const filenames = fs.readdirSync(postsDirectory);
  
  return filenames.map((filename) => ({
    slug: filename.replace(/\.mdx$/, ''),
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string } 
}): Promise<Metadata> {
  const { slug } = params;
  
  // In production, parse frontmatter for metadata
  return {
    title: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    description: `Blog post: ${slug}`,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPost({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), 'content', 'posts', `${slug}.mdx`);
  
  // Check if file exists
  if (!fs.existsSync(filePath)) {
    notFound();
  }
  
  // Read MDX content
  const source = fs.readFileSync(filePath, 'utf8');
  
  return (
    <article>
      <MDXContent 
        source={source}
        components={{
          AnimatedCard,
          Math,
          // Add more custom components here
        }}
      />
    </article>
  );
}
```

**Features:**
- ✅ Static generation at build time
- ✅ SEO metadata
- ✅ Custom components available in MDX
- ✅ 404 for missing posts

### 2. **Inline MDX Example** (Simpler Alternative)

```tsx
import MDXContent from '@/components/MDXContent';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Article',
  description: 'Article description',
};

export default function ArticlePage() {
  const content = `
# Article Title

This is **bold** and this is *italic*.

## Math Example

Inline math: $E = mc^2$

Display math:

$$
\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}
$$

## Table Example

| Feature | Status |
|---------|--------|
| MDX | ✅ |
| KaTeX | ✅ |
| Motion | ✅ |
  `;

  return <MDXContent source={content} />;
}
```

---

## KaTeX Math Syntax

### Understanding Math Delimiters

KaTeX uses dollar signs as delimiters:
- **Inline math:** Single `$` for inline equations: `$E = mc^2$`
- **Display math:** Double `$$` for block equations:
  ```markdown
  $$
  \int_0^\infty f(x)dx
  $$
  ```

### ⚠️ Critical: Escaping Rules

**In MDX Files (content/*.mdx):**
- Use **SINGLE backslash** `\` for LaTeX commands
- Example: `$\frac{a}{b}$` ✅ NOT `$\\frac{a}{b}$` ❌

**In React Components (Math component):**
- Use **DOUBLE backslash** `\\` for LaTeX commands
- Example: `<Math>{'\\frac{a}{b}'}</Math>` ✅

```tsx
// In MDX file
$\int_0^\infty e^{-x^2} dx$  // ✅ Single backslash

// In React component with Math component
<Math>{'\\int_0^\\infty e^{-x^2} dx'}</Math>  // ✅ Double backslash
```

### Common LaTeX Commands

#### Basic Math
```markdown
# Fractions
$\frac{numerator}{denominator}$
$\frac{a + b}{c + d}$

# Superscripts and Subscripts
$x^2$          # Superscript
$x_i$          # Subscript
$x_i^2$        # Both
$x^{2y}$       # Multiple characters (use braces)

# Square Root
$\sqrt{x}$
$\sqrt[n]{x}$  # nth root

# Summation and Products
$\sum_{i=1}^{n} x_i$
$\prod_{i=1}^{n} x_i$

# Integrals
$\int_0^1 f(x)dx$
$\iint$, $\iiint$ # Multiple integrals
$\oint$ # Contour integral
```

#### Greek Letters
```markdown
$\alpha, \beta, \gamma, \delta$
$\epsilon, \zeta, \eta, \theta$
$\lambda, \mu, \nu, \pi$
$\sigma, \tau, \phi, \psi, \omega$

# Capital letters
$\Gamma, \Delta, \Theta, \Lambda$
$\Sigma, \Phi, \Psi, \Omega$
```

#### Special Symbols
```markdown
$\infty$       # Infinity
$\partial$     # Partial derivative
$\nabla$       # Nabla/Del
$\pm, \mp$     # Plus-minus, minus-plus
$\times, \div$ # Multiplication, division
$\leq, \geq$   # Less/greater than or equal
$\neq, \approx$ # Not equal, approximately
$\in, \notin$  # Element of, not element of
$\subset, \subseteq$ # Subset
$\cup, \cap$   # Union, intersection
$\rightarrow, \leftarrow$ # Arrows
$\Rightarrow, \Leftarrow$ # Double arrows
```

#### Matrices and Arrays
```markdown
# Simple Matrix
$$
\begin{matrix}
a & b \\
c & d
\end{matrix}
$$

# Matrix with Parentheses
$$
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
$$

# Matrix with Brackets
$$
\begin{bmatrix}
1 & 2 & 3 \\
4 & 5 & 6 \\
7 & 8 & 9
\end{bmatrix}
$$

# Determinant
$$
\begin{vmatrix}
a & b \\
c & d
\end{vmatrix}
$$
```

#### Aligned Equations
```markdown
$$
\begin{aligned}
f(x) &= x^2 + 2x + 1 \\
&= (x + 1)^2
\end{aligned}
$$

# System of equations
$$
\begin{aligned}
x + y &= 5 \\
2x - y &= 1
\end{aligned}
$$
```

#### Special Cases
```markdown
# Cases/Piecewise Functions
$$
f(x) = \begin{cases}
x^2 & \text{if } x \geq 0 \\
-x^2 & \text{if } x < 0
\end{cases}
$$

# Text in Math Mode
$\text{This is text}$
```

#### Accents and Decorations
```markdown
$\hat{x}$      # Hat
$\bar{x}$      # Bar
$\vec{x}$      # Vector arrow
$\tilde{x}$    # Tilde
$\dot{x}$      # Dot (derivative)
$\ddot{x}$     # Double dot
```

### Math in Tables

```markdown
| Function | Derivative |
|----------|------------|
| $x^n$ | $nx^{n-1}$ |
| $\sin(x)$ | $\cos(x)$ |
| $e^x$ | $e^x$ |
| $\ln(x)$ | $\frac{1}{x}$ |
```

### Complex Example: Full Equation

```markdown
$$
\frac{\partial u}{\partial t} = h^2 \left( \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2} \right)
$$

$$
E = mc^2 = \frac{mc^2}{\sqrt{1-\frac{v^2}{c^2}}}
$$

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$
```

### Troubleshooting Math

| Issue | Cause | Solution |
|-------|-------|----------|
| Math not rendering | KaTeX CSS not imported | Add `import 'katex/dist/katex.min.css'` in layout |
| `<` or `>` errors | HTML conflict | Use `\lt` and `\gt` instead |
| Braces disappearing | MDX parsing | Escape: `\{` and `\}` |
| Double backslash error | Wrong context | Single `\` in MDX, double `\\` in React strings |
| Alignment issues | Wrong environment | Use `\begin{aligned}...\end{aligned}` |

### KaTeX Limitations

KaTeX doesn't support:
- `\def` and `\newcommand` (use macros option instead)
- Some obscure LaTeX packages
- Complex TikZ diagrams

For unsupported features, consider:
1. Using images instead
2. Simplifying the notation
3. Using MathJax (slower but more complete)

---

## SEO Configuration

### 1. **Sitemap** (app/sitemap.ts)

```typescript
import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://your-domain.com';
  
  // Get all blog posts
  const postsDirectory = path.join(process.cwd(), 'content', 'posts');
  const filenames = fs.readdirSync(postsDirectory);
  
  const posts = filenames.map((filename) => ({
    url: `${baseUrl}/blog/${filename.replace(/\.mdx$/, '')}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...posts,
  ];
}
```

### 2. **Robots.txt** (app/robots.ts)

```typescript
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: 'https://your-domain.com/sitemap.xml',
  };
}
```

### 3. **JSON-LD Structured Data** (lib/jsonld.ts)

```typescript
export function generateArticleJsonLd({
  headline,
  description,
  datePublished,
  authorName,
}: {
  headline: string;
  description: string;
  datePublished: string;
  authorName: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Your Blog Name',
    },
  };
}
```

Usage in blog post:

```tsx
export default function BlogPost() {
  const jsonLd = generateArticleJsonLd({
    headline: 'Post Title',
    description: 'Post description',
    datePublished: '2025-10-26',
    authorName: 'Your Name',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MDXContent source={content} />
    </>
  );
}
```

---

## Usage Examples

### Example 1: Complete Blog Post with Everything

**File:** `content/posts/advanced-math.mdx`

```markdown
# Advanced Mathematics with KaTeX

This post demonstrates all features working together.

## Inline Math

The Pythagorean theorem states that $a^2 + b^2 = c^2$ for right triangles.

## Display Math

The quadratic formula:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## Table with Math

| Theorem | Formula | Use Case |
|---------|---------|----------|
| Pythagorean | $a^2 + b^2 = c^2$ | Right triangles |
| Quadratic | $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ | Solving equations |

## Animated Component

<AnimatedCard title="Interactive Example">
  Hover over this card to see the animation!
  
  Math inside components: $E = mc^2$
</AnimatedCard>

## Complex Math

Maxwell's equations:

$$
\begin{aligned}
\nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t} \\
\nabla \times \mathbf{B} &= \mu_0\mathbf{J} + \mu_0\epsilon_0\frac{\partial \mathbf{E}}{\partial t}
\end{aligned}
$$

## Lists with Math

1. First equation: $f(x) = x^2$
2. Second equation: $g(x) = \sin(x)$
3. Composition: $f(g(x)) = \sin^2(x)$

That's all!
```

### Example 2: Page Component

```tsx
import fs from 'fs';
import path from 'path';
import MDXContent from '@/components/MDXContent';
import AnimatedCard from '@/components/AnimatedCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Advanced Mathematics',
  description: 'Learn advanced mathematical concepts with interactive examples',
  keywords: ['mathematics', 'KaTeX', 'equations'],
};

export default async function AdvancedMathPage() {
  const filePath = path.join(
    process.cwd(),
    'content',
    'posts',
    'advanced-math.mdx'
  );
  const source = fs.readFileSync(filePath, 'utf8');

  return (
    <article>
      <MDXContent 
        source={source}
        components={{ AnimatedCard }}
      />
    </article>
  );
}
```

---

## Best Practices

### ✅ DO's

1. **Server Components First**
   ```tsx
   // ✅ Default (no 'use client')
   export default function BlogPost() { ... }
   ```

2. **Import KaTeX CSS Once**
   ```tsx
   // ✅ In blog layout only
   import 'katex/dist/katex.min.css';
   ```

3. **Pass Components Explicitly**
   ```tsx
   // ✅ Clear and type-safe
   <MDXContent components={{ Card, Button }} />
   ```

4. **Use Single Backslash in LaTeX**
   ```markdown
   ✅ $\frac{a}{b}$
   ```

5. **Static Generation for Performance**
   ```tsx
   // ✅ Generate all posts at build time
   export async function generateStaticParams() { ... }
   ```

### ❌ DON'Ts

1. **Don't Use Client Components for Content**
   ```tsx
   // ❌ Bad for SEO
   'use client';
   export default function BlogPost() { ... }
   ```

2. **Don't Import KaTeX CSS Multiple Times**
   ```tsx
   // ❌ Causes styling conflicts
   import 'katex/dist/katex.min.css'; // everywhere
   ```

3. **Don't Use Double Backslash**
   ```markdown
   ❌ $\\frac{a}{b}$
   ```

4. **Don't Mix Math Rendering Methods**
   ```tsx
   // ❌ Inconsistent
   <Math>...</Math> // in one place
   $...$ // in another
   ```

5. **Don't Skip Metadata**
   ```tsx
   // ❌ Bad for SEO
   export default function Page() { ... }
   // No metadata export
   ```

---

## Common Pitfalls

### 1. **Forgetting KaTeX CSS Import**

❌ **Problem:**
```tsx
// Math doesn't render - missing CSS!
export default function Layout({ children }) {
  return <>{children}</>;
}
```

✅ **Solution:**
```tsx
import 'katex/dist/katex.min.css'; // Add this!

export default function Layout({ children }) {
  return <>{children}</>;
}
```

### 2. **Using @next/mdx Instead of next-mdx-remote**

❌ **Problem:**
```typescript
// next.config.ts - Complex webpack config required
import createMDX from '@next/mdx';

const withMDX = createMDX({
  // Serialization errors in Next.js 16!
});

export default withMDX(nextConfig);
```

✅ **Solution:**
```typescript
// next.config.ts - Simple!
const nextConfig: NextConfig = {};
export default nextConfig;

// Use next-mdx-remote in components instead
import { MDXRemote } from 'next-mdx-remote/rsc';
```

### 3. **Wrong Backslash Count**

❌ **Problem:**
```tsx
// In MDX file - double backslash doesn't work!
$\\frac{a}{b}$

// In React component - single backslash gets escaped!
<Math>{'\frac{a}{b}'}</Math>
```

✅ **Solution:**
```tsx
// In MDX file - single backslash
$\frac{a}{b}$

// In React component - double backslash
<Math>{'\\frac{a}{b}'}</Math>
```

### 4. **Forgetting Plugin Order**

❌ **Problem:**
```tsx
// Wrong order - KaTeX before math parsing!
remarkPlugins: [rehypeKatex, remarkMath]  // WRONG!
```

✅ **Solution:**
```tsx
// Correct order - parse first, then render
remarkPlugins: [remarkMath]
rehypePlugins: [rehypeKatex]
```

### 5. **Using Client Components for MDX Content**

❌ **Problem:**
```tsx
'use client';  // Bad for SEO!

export default function BlogPost() {
  const content = fs.readFileSync(...); // Error! Can't use fs in client
  return <MDXContent source={content} />;
}
```

✅ **Solution:**
```tsx
// No 'use client' - Server Component by default
export default async function BlogPost() {
  const content = fs.readFileSync(...); // Works!
  return <MDXContent source={content} />;
}
```

### 6. **Not Passing Components to MDXContent**

❌ **Problem:**
```tsx
// MDX file uses <AnimatedCard>
<AnimatedCard title="Example">
  Content here
</AnimatedCard>

// But component not passed!
<MDXContent source={content} />  // Error: AnimatedCard not defined
```

✅ **Solution:**
```tsx
import AnimatedCard from '@/components/AnimatedCard';

<MDXContent 
  source={content}
  components={{ AnimatedCard }}  // Pass it!
/>
```

### 7. **Mixing Math in Components**

❌ **Problem:**
```tsx
// Using $ syntax in React component - doesn't render!
export default function Card() {
  return <p>Formula: $E = mc^2$</p>;  // Shows as plain text
}
```

✅ **Solution:**
```tsx
import Math from '@/components/Math';

export default function Card() {
  return <p>Formula: <Math>{'E = mc^2'}</Math></p>;  // Renders!
}
```

### 8. **Not Using Static Generation**

❌ **Problem:**
```tsx
// Dynamic rendering on every request - slow!
export default async function BlogPost({ params }: { params: { slug: string } }) {
  const content = fs.readFileSync(`content/${params.slug}.mdx`, 'utf8');
  return <MDXContent source={content} />;
}
// No generateStaticParams!
```

✅ **Solution:**
```tsx
// Static generation at build time - fast!
export async function generateStaticParams() {
  const files = fs.readdirSync('content');
  return files.map(file => ({ slug: file.replace('.mdx', '') }));
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const content = fs.readFileSync(`content/${params.slug}.mdx`, 'utf8');
  return <MDXContent source={content} />;
}
```

### 9. **Forgetting Error Boundaries for MDX**

❌ **Problem:**
```tsx
// Invalid MDX crashes entire page
<MDXContent source={invalidMDX} />
```

✅ **Solution:**
```tsx
// Add error handling
try {
  return <MDXContent source={content} />;
} catch (error) {
  return <div>Error rendering content</div>;
}

// Or use error.tsx in app directory
```

### 10. **Not Styling Markdown Elements**

❌ **Problem:**
```tsx
// All markdown renders as plain, unstyled text
<MDXContent source={content} />
```

✅ **Solution:**
```css
/* Create app/blog/prose.css */
.prose h1 { @apply text-4xl font-bold; }
.prose p { @apply mb-4; }
.prose table { @apply border; }
/* ... more styles */
```

```tsx
// Import in layout
import './prose.css';
```

---

## Troubleshooting

### Issue 1: Math Not Rendering

**Symptoms:** Math shows as plain text with `$` symbols

**Solutions:**
```tsx
// 1. Check KaTeX CSS is imported
import 'katex/dist/katex.min.css';

// 2. Verify remark-math is in plugins
remarkPlugins: [remarkMath]

// 3. Verify rehype-katex is in plugins
rehypePlugins: [rehypeKatex]

// 4. Check plugin order (math before katex)
```

### Issue 2: Tables Not Working

**Symptoms:** Tables show as raw markdown

**Solution:**
```tsx
// Add remark-gfm plugin
import remarkGfm from 'remark-gfm';

remarkPlugins: [remarkGfm, remarkMath]
```

### Issue 3: Components Not Found in MDX

**Symptoms:** `ReferenceError: Component is not defined`

**Solution:**
```tsx
// Pass components to MDXContent
<MDXContent 
  source={content}
  components={{
    YourComponent, // ✅ Add here
  }}
/>
```

### Issue 4: `\\ or \newline` Warning

**Symptoms:** Console warning about LaTeX compatibility

**Solution:**
```markdown
# Use single backslash in aligned environments
$$
\begin{aligned}
a &= b \\    <!-- This causes warning -->
a &= b       <!-- Use this instead -->
\end{aligned}
$$
```

### Issue 5: Build Errors with TypeScript

**Symptoms:** Type errors in MDX components

**Solution:**
```tsx
// Create types/mdx.d.ts
declare module '*.mdx' {
  const content: string;
  export default content;
}
```

### Issue 6: Motion Animations Not Working

**Symptoms:** Components don't animate

**Solution:**
```tsx
// Ensure 'use client' directive
'use client';

import { motion } from 'motion/react';
```

### Issue 7: Slow Page Loads

**Symptoms:** Pages take long to load

**Solutions:**
```tsx
// 1. Use static generation
export async function generateStaticParams() { ... }

// 2. Minimize client components
// Only use 'use client' when necessary

// 3. Optimize images
import Image from 'next/image';
```

---

## Performance Optimization

### 1. **Static Generation**

Generate all pages at build time:

```tsx
export async function generateStaticParams() {
  const files = fs.readdirSync('content/posts');
  return files.map(file => ({
    slug: file.replace('.mdx', ''),
  }));
}
```

### 2. **Image Optimization**

```tsx
import Image from 'next/image';

// In MDX
<Image 
  src="/images/example.png"
  alt="Example"
  width={800}
  height={600}
/>
```

### 3. **Code Splitting**

```tsx
// Dynamic imports for heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

### 4. **Caching**

```tsx
// Enable static export
export const dynamic = 'force-static';
```

---

## Testing Checklist

Before deploying your blog:

- [ ] Math renders correctly (inline and display)
- [ ] Tables display properly
- [ ] Custom components work in MDX
- [ ] Animations are smooth
- [ ] Dark mode works (if implemented)
- [ ] SEO metadata is present on all pages
- [ ] Sitemap is generated (`/sitemap.xml`)
- [ ] robots.txt is accessible (`/robots.txt`)
- [ ] Images load and are optimized
- [ ] Build completes without errors
- [ ] All pages are statically generated
- [ ] TypeScript has no errors
- [ ] Lighthouse score > 90
- [ ] Test on mobile devices
- [ ] Check console for warnings

### Testing Commands

```bash
# Start development server
pnpm dev

# Check TypeScript errors
pnpm tsc --noEmit

# Run linter
pnpm lint

# Build for production
pnpm build

# Test production build locally
pnpm build && pnpm start

# Check build output size
pnpm build
# Look at: Route (app) Size

# Test math rendering
# Visit: http://localhost:3000/blog/[your-post]
# Open browser console, check for:
# - KaTeX warnings
# - Missing component errors
# - CSS loading issues

# Lighthouse audit
npx lighthouse http://localhost:3000 --view
```

---

## Development Tips

### 1. **Live Reloading for MDX Files**

Next.js automatically reloads when MDX files change. No extra config needed!

```bash
# Edit content/posts/my-post.mdx
# Save → Browser auto-refreshes
```

### 2. **Debugging Math Rendering**

```tsx
// Add console.log to see what's being parsed
import { MDXRemote } from 'next-mdx-remote/rsc';

export default function MDXContent({ source }: { source: string }) {
  console.log('Rendering MDX:', source.substring(0, 100));
  return <MDXRemote source={source} options={{...}} />;
}
```

### 3. **Check KaTeX CSS Loaded**

```tsx
// In browser console:
document.querySelector('link[href*="katex"]')
// Should return the <link> element
```

### 4. **Preview Math Before Publishing**

Use online KaTeX editor: https://katex.org/

```markdown
# Type your LaTeX there
\frac{a}{b}

# Copy working syntax to MDX
$\frac{a}{b}$
```

### 5. **VS Code Extensions Recommended**

- **MDX** (unified.vscode-mdx) - Syntax highlighting
- **ESLint** - Code quality
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - CSS autocomplete

### 6. **MDX Frontmatter (Optional)**

```mdx
---
title: My Blog Post
date: 2025-10-26
author: Your Name
tags: [math, tutorial]
---

# Content starts here
```

Parse with gray-matter:
```bash
pnpm add gray-matter
```

```tsx
import matter from 'gray-matter';

const { data, content } = matter(mdxSource);
console.log(data.title); // "My Blog Post"
```

### 7. **Hot Tips for Better DX**

```tsx
// 1. Type your MDX props
interface BlogPostProps {
  params: { slug: string };
}

export default async function BlogPost({ params }: BlogPostProps) {
  // Now you get autocomplete!
}

// 2. Create a helper to read MDX
// lib/mdx.ts
export function getPost(slug: string) {
  const filePath = path.join(process.cwd(), 'content/posts', `${slug}.mdx`);
  return fs.readFileSync(filePath, 'utf8');
}

// 3. Create reusable metadata helper
export function generatePostMetadata(slug: string): Metadata {
  const post = getPost(slug);
  const { data } = matter(post);
  return {
    title: data.title,
    description: data.description,
  };
}
```

### 8. **Common Console Warnings (Safe to Ignore)**

```bash
# This is just a KaTeX preference warning
⚠️  KaTeX parse warning: \\ or \newline is not supported in display mode

# Solution: Use single backslash or ignore
```

### 9. **Keyboard Shortcuts for Math**

When writing LaTeX:
- **Fractions:** Type `\frac{}{}`
- **Subscripts:** Type `x_1` (one character) or `x_{10}` (multiple)
- **Superscripts:** Type `x^2` (one character) or `x^{10}` (multiple)
- **Greek:** Type `\alpha`, `\beta`, etc.

### 10. **Git Ignore Recommendations**

```bash
# .gitignore additions for this setup
.next/
node_modules/
*.log
.env*.local
.DS_Store
.vscode/ # or commit if you want shared settings
```

---
- [ ] Lighthouse score > 90

### Quick Test Commands

```bash
# Development
pnpm dev

# Production build
pnpm build

# Check build output
pnpm start

# Type check
pnpm tsc --noEmit

# Lighthouse audit
npx lighthouse http://localhost:3000 --view
```

---

## Migration from Existing Blog

### From WordPress

1. Export posts as Markdown
2. Convert to MDX (add frontmatter)
3. Update internal links
4. Move images to `/public`
5. Test math rendering

### From Jekyll

1. Posts are already in Markdown
2. Convert frontmatter format
3. Update liquid tags to MDX components
4. Test build

### From Ghost

1. Export posts via Ghost Admin
2. Convert HTML to MDX
3. Extract images
4. Update URLs

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### Netlify

```toml
# netlify.toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Docker

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm install -g pnpm && pnpm build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```

---

## Summary

### Quick Start Checklist

1. **Install Dependencies**
   ```bash
   pnpm add next-mdx-remote remark-math remark-gfm rehype-katex katex motion
   ```

2. **Create MDXContent Component**
   - Copy `components/MDXContent.tsx`
   - Import KaTeX CSS in blog layout

3. **Create Blog Layout**
   - Import KaTeX CSS
   - Add prose styling

4. **Create Blog Pages**
   - Use Server Components
   - Add metadata
   - Pass components to MDXContent

5. **Add SEO**
   - Sitemap
   - Robots.txt
   - JSON-LD

6. **Test Everything**
   - Math rendering
   - Tables
   - Components
   - Animations

### Key Files Summary

| File | Purpose | Critical? |
|------|---------|-----------|
| `components/MDXContent.tsx` | Core MDX renderer | ⭐⭐⭐⭐⭐ |
| `app/blog/layout.tsx` | KaTeX CSS import | ⭐⭐⭐⭐⭐ |
| `app/blog/prose.css` | Markdown styling | ⭐⭐⭐⭐ |
| `components/Math.tsx` | Client-side math | ⭐⭐⭐ |
| `next.config.ts` | Next.js config | ⭐⭐ |
| `app/sitemap.ts` | SEO sitemap | ⭐⭐⭐⭐ |

### Package Importance

| Package | Required? | Alternative |
|---------|-----------|-------------|
| next-mdx-remote | ✅ Yes | @next/mdx (not recommended) |
| remark-math | ✅ Yes | None |
| rehype-katex | ✅ Yes | None |
| katex | ✅ Yes | MathJax (slower) |
| remark-gfm | ⭐ Highly recommended | None |
| motion | 🎨 Optional | react-spring |

---

## Additional Resources

### Official Documentation
- [Next.js Documentation](https://nextjs.org/docs) - App Router, Server Components
- [MDX Documentation](https://mdxjs.com/) - MDX syntax and usage
- [KaTeX Documentation](https://katex.org/) - Supported functions and options
- [Motion Documentation](https://motion.dev/) - Animation API reference
- [Remark Plugins](https://github.com/remarkjs/remark/blob/main/doc/plugins.md) - Markdown processing
- [Rehype Plugins](https://github.com/rehypejs/rehype/blob/main/doc/plugins.md) - HTML processing

### Helpful Tools
- [KaTeX Online Editor](https://katex.org/) - Test LaTeX before using
- [Detexify](https://detexify.kirelabs.org/classify.html) - Draw symbol to find LaTeX command
- [MDX Playground](https://mdxjs.com/playground/) - Test MDX syntax
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Styling reference

### Community Resources
- [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions) - Ask questions
- [MDX GitHub Issues](https://github.com/mdx-js/mdx/issues) - Report MDX bugs
- [Stack Overflow - Next.js](https://stackoverflow.com/questions/tagged/next.js)
- [Stack Overflow - KaTeX](https://stackoverflow.com/questions/tagged/katex)

### Example Websites Using Similar Stack
- [Next.js Blog Examples](https://github.com/vercel/next.js/tree/canary/examples/blog)
- [Mathematical Blogs with KaTeX](https://katex.org/docs/showcase.html)

### Useful npm Packages (Optional Extensions)
```bash
# Frontmatter parsing
pnpm add gray-matter

# Reading time estimation
pnpm add reading-time

# Syntax highlighting for code blocks
pnpm add rehype-highlight

# Auto-linking headings
pnpm add rehype-slug rehype-autolink-headings

# Mermaid diagrams
pnpm add remark-mermaid

# Copy button for code blocks
pnpm add rehype-pretty-code
```

### Learning Path Recommendations

**If you're new to:**

1. **Next.js 16** → Start with [official tutorial](https://nextjs.org/learn)
2. **MDX** → Read [MDX documentation](https://mdxjs.com/docs/) thoroughly
3. **LaTeX/KaTeX** → Practice with [Overleaf Learn](https://www.overleaf.com/learn)
4. **Motion/Framer** → Watch [Motion tutorials](https://motion.dev/docs)
5. **TypeScript** → Complete [TypeScript handbook](https://www.typescriptlang.org/docs/)

---

## Real-World Use Cases

### 1. **Academic Blog**
```markdown
# Use Case: Mathematics professor's blog
- Inline equations in text: $\int f(x)dx$
- Display formulas: $$E = mc^2$$
- Tables for data
- Custom components for theorems
```

### 2. **Technical Documentation**
```markdown
# Use Case: Software library docs
- Code examples with syntax highlighting
- Animated demos with Motion
- Math for algorithms: $O(n \log n)$
- Interactive components
```

### 3. **Educational Platform**
```markdown
# Use Case: Online course content
- Step-by-step tutorials
- Animated visualizations
- Practice problems with math
- Progress tracking components
```

### 4. **Research Portfolio**
```markdown
# Use Case: Data scientist's portfolio
- Project write-ups with LaTeX
- Statistical formulas
- Charts and graphs (with libraries)
- Code snippets
```

---

## Version Compatibility

### Tested Versions (As of October 2025)

| Package | Version | Status |
|---------|---------|--------|
| Next.js | 16.0.0 | ✅ Tested |
| React | 19.2.0 | ✅ Tested |
| next-mdx-remote | 5.0.0 | ✅ Tested |
| katex | 0.16.25 | ✅ Tested |
| remark-math | 6.0.0 | ✅ Tested |
| rehype-katex | 7.0.1 | ✅ Tested |
| remark-gfm | 4.0.1 | ✅ Tested |
| motion | 12.23.24 | ✅ Tested |

### Known Compatibility Issues

- ❌ **@next/mdx with Next.js 16** - Serialization errors
- ⚠️ **next-mdx-remote < 5.0** - May have React 19 issues
- ⚠️ **katex < 0.16** - Missing some features
- ✅ **All tested versions work together** with this guide

---

## Frequently Asked Questions

### Q: Why next-mdx-remote instead of @next/mdx?

**A:** Next.js 16 has serialization issues with `@next/mdx` plugin configuration. `next-mdx-remote` compiles MDX at runtime (server-side), avoiding these issues entirely while maintaining SEO benefits.

### Q: Can I use MathJax instead of KaTeX?

**A:** Yes, but KaTeX is faster. If you need features KaTeX doesn't support, use `rehype-mathjax` instead of `rehype-katex`.

### Q: How do I add syntax highlighting to code blocks?

**A:** Add `rehype-highlight`:
```bash
pnpm add rehype-highlight
```

```tsx
import rehypeHighlight from 'rehype-highlight';
// Add to rehypePlugins array
```

### Q: Can I use this with Contentful/Sanity/other CMS?

**A:** Yes! Just fetch MDX content from your CMS and pass to `MDXContent`:
```tsx
const content = await fetchFromCMS(id);
return <MDXContent source={content} />;
```

### Q: How do I add a table of contents?

**A:** Use `remark-toc`:
```bash
pnpm add remark-toc remark-slug
```

### Q: Does this work with TypeScript strict mode?

**A:** Yes, all examples are TypeScript-compatible.

### Q: How large is the bundle size?

**A:** Approximate sizes:
- KaTeX: ~140KB (gzipped)
- next-mdx-remote: ~20KB
- Motion: ~60KB (tree-shakeable)

All are server-rendered, so initial page load is fast.

### Q: Can I use this for a documentation site?

**A:** Absolutely! This setup is perfect for docs. Consider adding:
- Sidebar navigation
- Search (with Algolia or similar)
- Version dropdown
- Edit on GitHub links

---

## Changelog & Updates

### What's New in This Setup (October 2025)

- ✅ Updated for Next.js 16
- ✅ React 19 compatibility
- ✅ Tailwind CSS 4 support
- ✅ Motion (Framer Motion) integration
- ✅ Comprehensive SEO guide
- ✅ Server Components best practices
- ✅ TypeScript throughout

### Migration from Older Setups

If you're migrating from an older MDX setup:

1. **Remove @next/mdx** → Use next-mdx-remote
2. **Update plugins** → Use latest remark/rehype
3. **Check escaping** → Single `\` in MDX files
4. **Add KaTeX CSS** → Must be in layout
5. **Test math** → Verify rendering
6. **Update metadata** → Use Next.js 16 metadata API

---

## License & Credits

This setup guide is based on the Next.js 16 + MDX + KaTeX demo project.

**Created by:** Mohammadmahdi Maharebi (mmaharebi@gmail.com)

**Technologies:**
- **Next.js:** Vercel
- **MDX:** Unified collective
- **KaTeX:** Khan Academy
- **Motion:** Framer

---

**Questions or issues?** Check the troubleshooting section or open an issue in the [demo repository](https://github.com/mahdi-maharebi/next-katex-mdx-demo).

Happy blogging! 🚀📝✨
