import MDXContent from '@/components/MDXContent';
import DemoCard from '@/components/DemoCard';
import Math from '@/components/Math';
import { Metadata } from 'next';
import { generateArticleJsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'Mathematical Equations with MDX and KaTeX',
  description: 'Learn how to render beautiful mathematical equations in Next.js using MDX and KaTeX. Explore inline math, display equations, matrices, and complex formulas.',
  keywords: ['MDX', 'KaTeX', 'LaTeX', 'Math equations', 'Next.js', 'Mathematical notation', 'Technical blog'],
  openGraph: {
    title: 'Mathematical Equations with MDX and KaTeX',
    description: 'A comprehensive guide to rendering mathematical equations in Next.js',
    type: 'article',
    publishedTime: new Date().toISOString(),
  },
  alternates: {
    canonical: '/blog',
  },
};

const content = `# Mathematical Equations with MDX and KaTeX

Welcome to this demo article showcasing **MDX** and **KaTeX** integration in Next.js!

## What is MDX?

MDX allows you to use JSX in your markdown content. You can import components, export metadata, and write JSX alongside your markdown.

## Mathematical Equations

### Inline Math

Here's an inline equation: $E = mc^2$. This is Einstein's famous mass-energy equivalence formula.

The quadratic formula is $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.

### Display Math

Here's a display equation for the Pythagorean theorem:

$$
a^2 + b^2 = c^2
$$

### Complex Equations

The Gaussian integral:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

Euler's identity, often considered the most beautiful equation in mathematics:

$$
e^{i\\pi} + 1 = 0
$$

The Schrödinger equation:

$$
i\\hbar\\frac{\\partial}{\\partial t}\\Psi(\\mathbf{r},t) = \\left[-\\frac{\\hbar^2}{2m}\\nabla^2 + V(\\mathbf{r},t)\\right]\\Psi(\\mathbf{r},t)
$$

### Matrix Example

A simple matrix:

$$
\\begin{bmatrix}
a & b \\\\
c & d
\\end{bmatrix}
$$

## Data Table

Here's a comparison table of mathematical constants:

| Constant | Symbol | Approximate Value | Description |
|----------|--------|-------------------|-------------|
| Pi | $\\pi$ | 3.14159 | Ratio of circumference to diameter |
| Euler's Number | $e$ | 2.71828 | Base of natural logarithm |
| Golden Ratio | $\\phi$ | 1.61803 | $(1 + \\sqrt{5})/2$ |
| Planck's Constant | $h$ | $6.626 \\times 10^{-34}$ | Quantum of action |

## Conclusion

This demonstrates how you can seamlessly combine markdown content with mathematical equations using MDX and KaTeX in Next.js. The equations render beautifully and are fully interactive!

---

<div className="text-sm text-gray-500 dark:text-gray-400 mt-8">
  Published: October 26, 2025
</div>
`;

export default function BlogPage() {
  const jsonLd = generateArticleJsonLd({
    headline: 'Mathematical Equations with MDX and KaTeX',
    description: 'Learn how to render beautiful mathematical equations in Next.js using MDX and KaTeX',
    datePublished: '2025-10-26',
    authorName: 'Your Name', // Replace with your name
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MDXContent 
        source={content}
        components={{
          DemoCard,
        }}
      />
      
      <div className="mt-8">
        <DemoCard title="React Component Test">
          <p>This is a <strong>custom React component</strong> rendered within the MDX content!</p>
          <p>It proves that JSX components work perfectly with MDX. 🎉</p>
          <p className="mt-4">
            Math in components: <Math>{'\\pi r^2'}</Math> and <Math>{'e^{i\\pi} + 1 = 0'}</Math>
          </p>
        </DemoCard>
      </div>
    </>
  );
}
