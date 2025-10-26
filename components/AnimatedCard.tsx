'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  title?: string;
}

export default function AnimatedCard({ children, title }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      }}
      transition={{ 
        duration: 0.3,
        type: 'spring',
        stiffness: 300,
      }}
      className="border-2 border-blue-500 rounded-lg p-6 bg-white dark:bg-gray-800 shadow-md"
    >
      {title && (
        <motion.h3
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400"
        >
          {title}
        </motion.h3>
      )}
      {children}
    </motion.div>
  );
}
