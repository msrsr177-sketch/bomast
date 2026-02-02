import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { SkyMode } from '../types';

interface SkyBackgroundProps {
  mode: SkyMode;
}

const FlyingOwl = ({ delay, duration, startY }: { delay: number, duration: number, startY: number }) => {
  return (
    <motion.div
      initial={{ x: '-10%', y: `${startY}%`, opacity: 0, scale: 0.5 }}
      animate={{ 
        x: '110%', 
        y: [`${startY}%`, `${startY - 10}%`, `${startY + 5}%`, `${startY}%`],
        opacity: [0, 0.2, 0.2, 0],
        scale: [0.5, 0.8, 0.5]
      }}
      transition={{ 
        duration: duration, 
        repeat: Infinity, 
        delay: delay,
        ease: "linear"
      }}
      className="absolute pointer-events-none z-0"
    >
      <div className="relative w-12 h-8 flex flex-col items-center">
        <div className="w-6 h-8 bg-sky-400/20 backdrop-blur-sm border border-white/30 rounded-full shadow-lg shadow-sky-500/10" />
        <motion.div 
          animate={{ rotateX: [0, 60, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="absolute -left-4 top-1 w-6 h-4 bg-sky-300/10 border-l border-white/20 rounded-full origin-right"
        />
        <motion.div 
          animate={{ rotateX: [0, 60, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="absolute -right-4 top-1 w-6 h-4 bg-sky-300/10 border-r border-white/20 rounded-full origin-left"
        />
      </div>
    </motion.div>
  );
};

export const SkyBackground: React.FC<SkyBackgroundProps> = ({ mode }) => {
  const owls = useMemo(() => {
    return [...Array(10)].map((_, i) => ({
      id: i,
      delay: i * 2,
      duration: 20 + Math.random() * 15,
      startY: 5 + Math.random() * 90
    }));
  }, []);

  const getGradient = () => {
    // Light Sky Themes
    switch (mode) {
      case 'dawn': return 'from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc]';
      case 'noon': return 'from-[#f0f9ff] via-[#e0f2fe] to-[#bae6fd]';
      case 'sunset': return 'from-[#fff7ed] via-[#fed7aa] to-[#fdba74]';
      case 'midnight': return 'from-[#f0f9ff] via-[#bae6fd] to-[#f0f9ff]'; // Defaulting to light sky for "Sky Color" request
      default: return 'from-[#f0f9ff] via-[#e0f2fe] to-[#f0f9ff]';
    }
  };

  return (
    <div className={`absolute inset-0 z-0 transition-all duration-[3000ms] ease-in-out bg-gradient-to-br ${getGradient()}`}>
      {/* Mesh Pattern */}
      <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />
      
      {/* Background Owls */}
      {owls.map(owl => (
        <FlyingOwl key={owl.id} {...owl} />
      ))}
      
      {/* Soft Glows */}
      <div className="absolute top-[20%] left-[10%] w-[50vw] h-[50vw] bg-white/40 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-sky-400/10 blur-[100px] rounded-full"></div>
      
      {/* Grain Texture */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};