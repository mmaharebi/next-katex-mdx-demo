'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

interface AnimatedSVGProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export default function AnimatedSVG({ src, alt, width = 200, height = 200 }: AnimatedSVGProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ 
        scale: 1.2,
        rotate: 360,
      }}
      transition={{ 
        duration: 0.6,
        type: 'spring',
        stiffness: 200,
      }}
      className="inline-block"
    >
      <Image 
        src={src} 
        alt={alt} 
        width={width} 
        height={height}
        className="drop-shadow-lg"
      />
    </motion.div>
  );
}
