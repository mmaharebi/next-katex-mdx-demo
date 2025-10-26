import 'katex/dist/katex.min.css';
import { ReactNode } from 'react';

interface MathWrapperProps {
  children: ReactNode;
}

export default function MathWrapper({ children }: MathWrapperProps) {
  return (
    <div className="prose dark:prose-invert max-w-none">
      <style jsx global>{`
        /* Ensure KaTeX renders properly */
        .katex { font-size: 1.1em; }
        .katex-display { overflow: auto hidden; margin: 1.5em 0; }
      `}</style>
      {children}
    </div>
  );
}
