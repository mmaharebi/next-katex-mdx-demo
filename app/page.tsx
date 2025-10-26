import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            MDX + KaTeX Demo
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This is a demo project showcasing MDX and KaTeX integration in Next.js. 
            Explore our examples:
          </p>
          <div className="flex flex-col gap-2 text-left w-full">
            <Link
              href="/blog/all"
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
            >
              🌟 <span className="underline">Complete Showcase</span> - ALL KaTeX & Markdown features
            </Link>
            <Link
              href="/blog"
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
            >
              📐 <span className="underline">Main Article</span> - Complex math equations and KaTeX demos
            </Link>
            <Link
              href="/blog/simple"
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
            >
              📄 <span className="underline">Simple Example</span> - Loading MDX from an external file
            </Link>
            <Link
              href="/blog/test"
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
            >
              🧪 <span className="underline">Feature Test</span> - Headings, tables, components, and more
            </Link>
            <Link
              href="/blog/test-motion"
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400"
            >
              🎨 <span className="underline">Motion Test</span> - Animated cards, SVG, and math with Motion.js
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/blog/all"
          >
            View Showcase
          </Link>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
