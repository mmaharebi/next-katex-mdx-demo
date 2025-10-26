# Next.js + MDX + KaTeX Demo

This is a demo project showcasing how to integrate **MDX** (Markdown with JSX) and **KaTeX** (mathematical equation rendering) in a Next.js application.

## Features

- ✅ **MDX Support**: Write markdown with embedded JSX components
- ✅ **KaTeX Integration**: Render beautiful mathematical equations
- ✅ **Motion Animations**: Smooth animations with Motion (Framer Motion)
- ✅ **Custom Styling**: Properly styled headings, tables, and typography
- ✅ **React Components**: Use custom React components within MDX content
- ✅ **TypeScript**: Full type safety
- ✅ **Tailwind CSS**: Modern styling
- ✅ **Server-Side Rendering**: MDX content rendered on the server using `next-mdx-remote`

## Getting Started

1. Install dependencies:
```bash
pnpm install
```

2. Run the development server:
```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Example Pages

- **[/blog/all](http://localhost:3000/blog/all)** - Complete showcase of ALL KaTeX & Markdown features
- **[/blog](http://localhost:3000/blog)** - Main article with complex math equations
- **[/blog/simple](http://localhost:3000/blog/simple)** - Example loading MDX from a file
- **[/blog/test](http://localhost:3000/blog/test)** - Comprehensive feature test (headings, tables, components)
- **[/blog/test-motion](http://localhost:3000/blog/test-motion)** - Motion.js animations with KaTeX and SVG

## Project Structure

```
```
/app
  /blog
    page.tsx          # Main blog article with inline MDX content
    layout.tsx        # Blog layout with KaTeX CSS and prose styling
    prose.css         # Custom CSS for proper markdown/MDX rendering
    /simple
      page.tsx        # Example loading MDX from a file
    /test
      page.tsx        # Feature test page
    /test-motion
      page.tsx        # Motion.js animations showcase
    /all
      page.tsx        # Complete KaTeX & Markdown showcase
  page.tsx            # Home page with links to examples
/components
  MDXContent.tsx      # Reusable MDX rendering component
  DemoCard.tsx        # Example React component for use in MDX
  AnimatedCard.tsx    # Motion-animated card component
  AnimatedSVG.tsx     # Motion-animated SVG wrapper
  Math.tsx            # Client-side KaTeX rendering component
/content
  simple-article.mdx  # Example external MDX file
  test-motion.mdx     # Motion test page content
  all-features.mdx    # Complete feature showcase content
/public
  wave.svg            # Example SVG for animations
```
/content
  simple-article.mdx  # Example MDX file
```

## Math Syntax

### Inline Math
Use single dollar signs: `$E = mc^2$` renders as: $E = mc^2$

### Display Math
Use double dollar signs:
```
$$
a^2 + b^2 = c^2
$$
```

## Using Tables in MDX

Tables work perfectly with proper styling:

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
| $E=mc^2$ | Math!    | ✅ Works |
```

## Using React Components in MDX

You can pass custom React components to the MDX renderer:

```tsx
import MDXContent from '@/components/MDXContent';
import DemoCard from '@/components/DemoCard';

export default function Page() {
  return (
    <MDXContent 
      source={content}
      components={{
        DemoCard,
      }}
    />
  );
}
```

## Key Dependencies

- `next-mdx-remote`: Runtime MDX compilation with plugin support
- `remark-math`: Parse math in markdown
- `remark-gfm`: GitHub Flavored Markdown (tables, strikethrough, etc.)
- `rehype-katex`: Render math with KaTeX
- `katex`: Math rendering library
- `motion`: Smooth animations (Framer Motion)

## Using Tables

Tables are fully supported with `remark-gfm`:

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
| $E=mc^2$ | Math!    | ✅ Works |
```

## Using Math in React Components

Math in MDX content (`$...$`) works automatically, but for math inside React components, use the `<Math>` component:

```tsx
import Math from '@/components/Math';

// Inline math
<p>The area: <Math>{'A = \\pi r^2'}</Math></p>

// Display math
<Math display>{'\\int_{0}^{\\infty} e^{-x^2} dx'}</Math>
```

See [MATH_IN_COMPONENTS.md](./MATH_IN_COMPONENTS.md) for detailed documentation.

## Using Motion.js Animations

The project includes Motion (Framer Motion) for smooth animations. Two custom animated components are available:

### AnimatedCard

Hover-animated card with fade-in and scale effects:

```tsx
import AnimatedCard from '@/components/AnimatedCard';

<AnimatedCard title="Card Title">
  Content with math: $E = mc^2$
</AnimatedCard>
```

### AnimatedSVG

Animated SVG wrapper with rotation and scale on hover:

```tsx
import AnimatedSVG from '@/components/AnimatedSVG';

<AnimatedSVG src="/wave.svg" alt="Wave" width={200} height={200} />
```

Both components work seamlessly with MDX and KaTeX math rendering!

## Styling

## Styling

The project uses a custom `prose.css` file to properly style all markdown elements including:
- Headings (h1-h4)
- Paragraphs and typography
- Tables with borders and proper spacing
- Code blocks with syntax highlighting colors
- Lists (ordered and unordered)
- Blockquotes
- Horizontal rules
- Links
- Dark mode support

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [MDX Documentation](https://mdxjs.com/)
- [KaTeX Documentation](https://katex.org/)
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote)

## Author

**Mohammadmahdi Maharebi**
- Email: mmaharebi@gmail.com
- GitHub: [@mahdi-maharebi](https://github.com/mahdi-maharebi)

## License

MIT License - feel free to use this project as a template for your own blog!

