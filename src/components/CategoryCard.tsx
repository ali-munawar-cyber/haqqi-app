import React from 'react';
import { motion } from 'framer-motion';
import { BoxIcon } from 'lucide-react';
interface CategoryCardProps {
  name: string;
  icon: BoxIcon;
  color: string;
  bgClass: string;
  onClick: () => void;
  selected?: boolean;
}
export function CategoryCard({
  name,
  icon: Icon,
  color,
  bgClass,
  onClick,
  selected
}: CategoryCardProps) {
  return (
    <motion.button
      whileHover={{
        scale: 1.02,
        y: -2
      }}
      whileTap={{
        scale: 0.98
      }}
      onClick={onClick}
      className={`
        relative w-full p-6 rounded-2xl shadow-md flex flex-col items-center justify-center text-center min-h-[140px]
        transition-all duration-300
        ${selected ? 'ring-4 ring-offset-2 ring-marigold' : ''}
      `}
      style={{
        backgroundColor: color
      }}>
      
      <div className="bg-white/20 p-4 rounded-full mb-3 backdrop-blur-sm">
        <Icon size={32} className="text-white" />
      </div>
      <span className="text-white font-bold text-lg leading-tight drop-shadow-sm">
        {name}
      </span>

      {selected &&
      <div className="absolute top-3 right-3 w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <div className="w-3 h-3 bg-marigold rounded-full" />
        </div>
      }
    </motion.button>);

}