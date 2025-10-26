import MDXContent from '@/components/MDXContent';
import DemoCard from '@/components/DemoCard';
import Math from '@/components/Math';
import fs from 'fs';
import path from 'path';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Complete KaTeX & Markdown Showcase',
  description: 'A comprehensive demonstration of all KaTeX math features including Greek letters, integrals, matrices, fractions, and advanced mathematical notation with Markdown formatting.',
  keywords: ['KaTeX', 'LaTeX', 'Markdown', 'Math showcase', 'Greek letters', 'Integrals', 'Matrices', 'Mathematical symbols'],
  openGraph: {
    title: 'Complete KaTeX & Markdown Showcase',
    description: 'Explore every KaTeX math feature and Markdown syntax in one place',
    type: 'article',
  },
  alternates: {
    canonical: '/blog/all',
  },
};

export default async function AllFeaturesPage() {
  // Read the MDX file
  const filePath = path.join(process.cwd(), 'content', 'all-features.mdx');
  const source = fs.readFileSync(filePath, 'utf8');

  return (
    <>
      <MDXContent 
        source={source}
        components={{
          DemoCard,
        }}
      />
      
      <div className="mt-12 space-y-4">
        <DemoCard title="🎨 React Component with Math">
          <p>This demonstrates that custom React components work alongside all the KaTeX features above!</p>
          <p className="mt-4">
            Some inline math: <Math>{'E = mc^2'}</Math>, <Math>{'\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}'}</Math>
          </p>
          <p className="mt-4">Display math:</p>
          <Math display>{'\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}'}</Math>
        </DemoCard>

        <DemoCard title="📊 Feature Summary">
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Typography:</strong> Bold, italic, strikethrough, code, blockquotes</li>
            <li><strong>Lists:</strong> Ordered, unordered, nested</li>
            <li><strong>Code:</strong> Inline code and syntax-highlighted blocks</li>
            <li><strong>Math:</strong> Greek letters, operators, functions, matrices</li>
            <li><strong>Advanced:</strong> Integrals, limits, aligned equations</li>
            <li><strong>Tables:</strong> With proper formatting and math support</li>
            <li><strong>Components:</strong> Custom React components with math</li>
          </ul>
        </DemoCard>
      </div>
    </>
  );
}
