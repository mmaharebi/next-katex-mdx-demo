'use client';

export default function DemoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-2 border-blue-500 rounded-lg p-6 my-4 bg-blue-50 dark:bg-blue-950">
      <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-2">
        {title}
      </h3>
      <div className="text-gray-700 dark:text-gray-300">
        {children}
      </div>
    </div>
  );
}
