'use client';

import 'katex/dist/katex.min.css';
import { useEffect, useRef } from 'react';

interface MathProps {
  children: string;
  display?: boolean;
}

/**
 * Component to render KaTeX math expressions in React components
 * 
 * @example
 * <Math>E = mc^2</Math>
 * <Math display>a^2 + b^2 = c^2</Math>
 */
export default function Math({ children, display = false }: MathProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      // Dynamically import katex only on client side
      import('katex').then((katex) => {
        if (containerRef.current) {
          katex.default.render(children, containerRef.current, {
            displayMode: display,
            throwOnError: false,
            output: 'html',
          });
        }
      });
    }
  }, [children, display]);

  return display ? (
    <span ref={containerRef} className="block my-4 text-center" />
  ) : (
    <span ref={containerRef} className="inline-block" />
  );
}
