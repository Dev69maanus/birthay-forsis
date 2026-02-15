
import React from 'react';
import { motion } from 'framer-motion';
import { BalloonData } from '../types';
import { triggerPopConfetti } from './PopConfetti';

interface BalloonProps {
  data: BalloonData;
  onPop: (id: number) => void;
}

const Balloon: React.FC<BalloonProps> = ({ data, onPop }) => {
  const handlePop = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    triggerPopConfetti(clientX, clientY);
    onPop(data.id);
  };

  return (
    <motion.div
      initial={{ y: '100vh', x: data.x }}
      animate={{ 
        y: '-20vh',
        x: [data.x, data.x + 20, data.x - 20, data.x]
      }}
      transition={{ 
        y: { duration: data.speed, ease: "linear", repeat: Infinity },
        x: { duration: 4, ease: "easeInOut", repeat: Infinity }
      }}
      style={{
        position: 'absolute',
        zIndex: 10,
        cursor: 'pointer'
      }}
      onMouseDown={handlePop}
      onTouchStart={handlePop}
    >
      <div 
        className="relative"
        style={{
          width: data.size,
          height: data.size * 1.2,
          backgroundColor: data.color,
          borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
          boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.1), 0 10px 20px rgba(0,0,0,0.1)`
        }}
      >
        <div className="absolute top-1/4 left-1/4 w-4 h-8 bg-white/30 rounded-full blur-sm -rotate-12" />
        <div 
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px]"
          style={{ borderBottomColor: data.color }}
        />
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gray-400/50" />
      </div>
    </motion.div>
  );
};

export default Balloon;
