import React from 'react';
import { motion } from 'framer-motion';
interface ProgressDotsProps {
  totalSteps: number;
  currentStep: number;
}
export function ProgressDots({ totalSteps, currentStep }: ProgressDotsProps) {
  return (
    <div className="flex items-center justify-center space-x-2 mb-8">
      {Array.from({
        length: totalSteps
      }).map((_, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;
        return (
          <div key={index} className="flex items-center">
            {index > 0 &&
            <div
              className={`w-4 h-1 mx-1 rounded-full ${isCompleted ? 'bg-teal' : 'bg-gray-200'}`} />

            }
            <motion.div
              initial={false}
              animate={{
                scale: isActive ? 1.2 : 1,
                backgroundColor: isActive ?
                '#E8A317' :
                isCompleted ?
                '#1A6B5C' :
                '#E5E7EB'
              }}
              className="w-4 h-4 rounded-full" />
            
          </div>);

      })}
    </div>);

}