# Using Math in React Components

## The Problem

When you use React components inside or alongside MDX content, any math notation (`$...$`) is treated as plain text and won't render as equations.

## The Solution

Use the `<Math>` component to render KaTeX equations inside React components.

## Usage

### Import the Math Component

```tsx
import Math from '@/components/Math';
```

### Inline Math

```tsx
<p>
  The area of a circle: <Math>{'A = \\pi r^2'}</Math>
</p>
```

### Display Math

```tsx
<Math display>{'\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}'}</Math>
```

### Important Notes

1. **Use curly braces with strings**: The LaTeX must be passed as a string in curly braces
2. **Escape backslashes**: Use `\\` instead of `\` for LaTeX commands
3. **Display mode**: Set `display={true}` for block-level equations

## Examples

### In a Custom Component

```tsx
export default function MyComponent() {
  return (
    <div>
      <h3>Mathematical Formulas</h3>
      <p>
        Einstein's equation: <Math>{'E = mc^2'}</Math>
      </p>
      <p>
        Pythagorean theorem: <Math>{'a^2 + b^2 = c^2'}</Math>
      </p>
      <Math display>{'\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}'}</Math>
    </div>
  );
}
```

### Inside DemoCard

```tsx
<DemoCard title="Math Example">
  <p>
    Volume of sphere: <Math>{'V = \\frac{4}{3}\\pi r^3'}</Math>
  </p>
</DemoCard>
```

## Why This Works

The `<Math>` component uses KaTeX's JavaScript API to render the LaTeX on the client side, allowing math to work anywhere in your React components, not just in MDX markdown content.

## Comparison

### ❌ This won't work in React components:
```tsx
<p>Einstein's formula: $E = mc^2$</p>
// Renders as plain text: "Einstein's formula: $E = mc^2$"
```

### ✅ This works:
```tsx
<p>Einstein's formula: <Math>{'E = mc^2'}</Math></p>
// Renders as properly formatted equation
```
