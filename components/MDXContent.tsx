import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';

interface MDXContentProps {
  source: string;
  components?: MDXRemoteProps['components'];
}

/**
 * A reusable component for rendering MDX content with KaTeX support
 * 
 * @example
 * ```tsx
 * <MDXContent source={markdownContent} />
 * ```
 */
export default function MDXContent({ source, components }: MDXContentProps) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkMath],
          rehypePlugins: [rehypeKatex],
        },
      }}
    />
  );
}
