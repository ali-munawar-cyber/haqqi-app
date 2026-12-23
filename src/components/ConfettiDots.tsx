import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
export function ConfettiDots() {
  const [dots, setDots] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      color: string;
      size: number;
    }>>(
    []);
  useEffect(() => {
    const colors = ['#E8A317', '#1A6B5C', '#A8201A', '#6B3FA0', '#D4762C'];
    const newDots = Array.from({
      length: 30
    }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 5
    }));
    setDots(newDots);
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {dots.map((dot) =>
      <motion.div
        key={dot.id}
        initial={{
          opacity: 0,
          scale: 0,
          y: 100
        }}
        animate={{
          opacity: [0, 1, 0],
          scale: [0, 1, 0.5],
          y: -100,
          x: Math.random() * 50 - 25
        }}
        transition={{
          duration: 3 + Math.random() * 2,
          repeat: Infinity,
          delay: Math.random() * 2
        }}
        style={{
          position: 'absolute',
          left: `${dot.x}%`,
          top: `${dot.y}%`,
          width: dot.size,
          height: dot.size,
          backgroundColor: dot.color,
          borderRadius: '50%'
        }} />

      )}
    </div>);

}