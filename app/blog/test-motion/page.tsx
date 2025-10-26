import fs from 'fs';
import path from 'path';
import MDXContent from '@/components/MDXContent';
import AnimatedCard from '@/components/AnimatedCard';
import AnimatedSVG from '@/components/AnimatedSVG';
import Math from '@/components/Math';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Motion.js Animation Test',
  description: 'Demonstrating Motion (Framer Motion) animations with KaTeX math equations, animated cards, and SVG graphics',
  keywords: ['Motion', 'Framer Motion', 'Animations', 'KaTeX', 'SVG', 'React animations', 'Interactive'],
  alternates: {
    canonical: '/blog/test-motion',
  },
};

export default function TestMotionPage() {
  const content = fs.readFileSync(
    path.join(process.cwd(), 'content', 'test-motion.mdx'),
    'utf8'
  );

  return (
    <div className="max-w-4xl mx-auto">
      <MDXContent 
        source={content} 
        components={{
          AnimatedCard,
          AnimatedSVG,
          Math,
        }} 
      />
    </div>
  );
}
