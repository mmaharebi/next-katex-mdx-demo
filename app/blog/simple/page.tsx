import MDXContent from '@/components/MDXContent';
import DemoCard from '@/components/DemoCard';
import Math from '@/components/Math';
import fs from 'fs';
import path from 'path';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Simple Article from MDX File',
  description: 'Learn how to load and render MDX content from external files in Next.js with KaTeX math support',
  keywords: ['MDX', 'File loading', 'External content', 'Next.js', 'Tutorial'],
  alternates: {
    canonical: '/blog/simple',
  },
};

export default async function SimpleArticlePage() {
  // Read the MDX file
  const filePath = path.join(process.cwd(), 'content', 'simple-article.mdx');
  const source = fs.readFileSync(filePath, 'utf8');

  return (
    <>
      <MDXContent 
        source={source}
        components={{
          DemoCard,
        }}
      />
      
      <div className="mt-8">
        <DemoCard title="✨ Component Integration">
          <p>This <code>DemoCard</code> component is passed to the MDX renderer and can be used within the MDX content!</p>
          <ul className="list-disc ml-6 mt-2">
            <li>Custom React components work seamlessly</li>
            <li>You can pass props and handle interactions</li>
            <li>Perfect for creating rich, interactive content</li>
          </ul>
          <p className="mt-4">
            Even math works: <Math>{'E = mc^2'}</Math> and <Math>{'\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}'}</Math>
          </p>
        </DemoCard>
      </div>
    </>
  );
}
