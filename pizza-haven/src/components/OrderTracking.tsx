import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ClipboardList, ChefHat, Flame, Truck, CheckCircle2 } from 'lucide-react';

const stages = [
  { id: 'received', label: 'Received', icon: ClipboardList },
  { id: 'preparing', label: 'Preparing', icon: ChefHat },
  { id: 'baking', label: 'Baking', icon: Flame },
  { id: 'delivery', label: 'Out for Delivery', icon: Truck },
];

export const OrderTracking: React.FC = () => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    // Simulate real-time progress
    const timer = setInterval(() => {
      setCurrentStageIndex((prev) => {
        if (prev < stages.length - 1) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, 4000); // Change stage every 4 seconds for demo

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto p-8 bg-white rounded-3xl shadow-xl mt-8">
      <h3 className="text-2xl font-bold font-serif mb-12 text-center text-dark-900">Live Order Tracking</h3>
      
      <div className="relative flex justify-between items-center mb-10 px-2 sm:px-8">
        {/* Connecting Line (Background) */}
        <div className="absolute left-8 right-8 top-6 h-1.5 bg-gray-100 rounded-full z-0 overflow-hidden">
           {/* Active Line (Foreground) */}
           <motion.div
             className="h-full bg-primary-500 origin-left"
             initial={{ scaleX: 0 }}
             animate={{ scaleX: currentStageIndex / (stages.length - 1) }}
             transition={{ duration: 0.5, ease: 'easeInOut' }}
           />
        </div>
        
        {/* Stages */}
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = index <= currentStageIndex;
          const isCurrent = index === currentStageIndex;
          
          return (
            <div key={stage.id} className="relative z-10 flex flex-col items-center">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{ 
                  scale: isActive ? 1 : 0.9, 
                  opacity: isActive ? 1 : 0.5,
                  backgroundColor: isActive ? '#ef4444' : '#ffffff', // Using Tailwind's red-500 hex
                  borderColor: isActive ? '#ef4444' : '#e5e7eb',
                }}
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 flex items-center justify-center transition-colors mb-4 relative ${
                  isActive ? 'text-white shadow-lg shadow-primary-500/30' : 'bg-white border-gray-200 text-gray-400'
                }`}
              >
                <Icon className="w-6 h-6" />
                
                {/* Completed Checkmark */}
                {isActive && !isCurrent && (
                   <motion.div 
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                     className="absolute -top-2 -right-2 bg-green-500 rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm"
                   >
                     <CheckCircle2 className="w-3 h-3 text-white" />
                   </motion.div>
                )}
              </motion.div>
              
              <span className={`text-sm sm:text-base font-bold text-center ${isActive ? 'text-dark-900' : 'text-gray-400'}`}>
                {stage.label}
              </span>
              
              {isCurrent && (
                <motion.span 
                   animate={{ opacity: [0.5, 1, 0.5] }}
                   transition={{ repeat: Infinity, duration: 1.5 }}
                   className="text-xs sm:text-sm text-primary-600 font-semibold absolute -bottom-6 whitespace-nowrap"
                >
                  In Progress...
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
