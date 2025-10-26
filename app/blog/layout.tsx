import 'katex/dist/katex.min.css';
import './prose.css';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <article className="prose-custom">
          {children}
        </article>
      </div>
    </div>
  );
}
