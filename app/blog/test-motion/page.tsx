import fs from 'fs';
import path from 'path';
import MDXContent from '@/components/MDXContent';
import AnimatedCard from '@/components/AnimatedCard';
import AnimatedSVG from '@/components/AnimatedSVG';
import Math from '@/components/Math';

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
