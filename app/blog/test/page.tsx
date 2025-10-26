import MDXContent from '@/components/MDXContent';
import DemoCard from '@/components/DemoCard';
import Math from '@/components/Math';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MDX Feature Test',
  description: 'Comprehensive testing of MDX features including headings, tables, React components, and mathematical equations',
  keywords: ['MDX', 'Feature test', 'Components', 'Tables', 'Headings', 'Testing'],
  alternates: {
    canonical: '/blog/test',
  },
};

const content = `# MDX Feature Test Page

This page tests all major MDX features to ensure everything works correctly.

## Headings Test

### Level 3 Heading
#### Level 4 Heading

All heading levels should render with proper sizing and spacing.

## Typography Test

This paragraph contains **bold text**, *italic text*, and \`inline code\`. You can also combine them like ***bold italic*** or **\`bold code\`**.

> This is a blockquote. It should have a left border and distinct styling.
> It can span multiple lines.

## Lists Test

### Unordered List
- First item
- Second item with **bold**
- Third item with $E = mc^2$ (inline math)
  - Nested item 1
  - Nested item 2

### Ordered List
1. First step
2. Second step with *emphasis*
3. Third step with \`code\`
   1. Sub-step A
   2. Sub-step B

## Table Test

### Basic Table

| Feature | Status | Notes |
|---------|--------|-------|
| Headings | ✅ Working | All levels |
| Tables | ✅ Working | With borders |
| Math | ✅ Working | KaTeX rendering |
| Components | ✅ Working | React integration |

### Table with Math

| Formula | LaTeX | Result |
|---------|-------|--------|
| Einstein | \`$E = mc^2$\` | $E = mc^2$ |
| Pythagorean | \`$a^2 + b^2 = c^2$\` | $a^2 + b^2 = c^2$ |
| Quadratic | \`$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$\` | $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$ |

## Math Test

### Inline Math

Here are some inline equations: $\\pi \\approx 3.14159$, $e^{i\\pi} + 1 = 0$, and $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$.

### Display Math

Complex display equations:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

$$
\\frac{d}{dx} \\left( \\int_{a}^{x} f(t) dt \\right) = f(x)
$$

$$
\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}
$$

### Matrix

$$
\\begin{pmatrix}
1 & 2 & 3 \\\\
4 & 5 & 6 \\\\
7 & 8 & 9
\\end{pmatrix}
$$

## Code Test

Inline \`code\` and code blocks:

\`\`\`javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55
\`\`\`

\`\`\`python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120
\`\`\`

## Horizontal Rule Test

Above the line.

---

Below the line.

## Link Test

Check out the [Next.js documentation](https://nextjs.org) or visit [MDX docs](https://mdxjs.com).

---

<div className="text-sm text-gray-500 dark:text-gray-400 mt-8">
  All features tested successfully! ✅
</div>
`;

export default function TestPage() {
  return (
    <>
      <MDXContent 
        source={content}
        components={{
          DemoCard,
        }}
      />
      
      <div className="mt-8 space-y-4">
        <DemoCard title="🎯 Interactive Component Test">
          <p>This is a <strong>React component</strong> rendered alongside MDX content.</p>
          <p className="mt-2">Components can have:</p>
          <ul className="list-disc ml-6 mt-2">
            <li>Custom styling</li>
            <li>Interactive elements</li>
            <li>Dynamic content</li>
          </ul>
        </DemoCard>

        <DemoCard title="🧮 Math in Components">
          <p>You can include math in React components using the Math component:</p>
          <p className="text-lg mt-2">
            The area of a circle: <Math>{'A = \\pi r^2'}</Math>
          </p>
          <p className="text-lg">
            The volume of a sphere: <Math>{'V = \\frac{4}{3}\\pi r^3'}</Math>
          </p>
        </DemoCard>
      </div>
    </>
  );
}
