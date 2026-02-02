import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft, MousePointer2 } from 'lucide-react';

interface OwlIntroProps {
  onActivate: () => void;
}

export const OwlIntro: React.FC<OwlIntroProps> = ({ onActivate }) => {
  const [isFlying, setIsFlying] = useState(false);

  const handleClick = () => {
    setIsFlying(true);
    setTimeout(onActivate, 800);
  };

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4 md:p-10 bg-sky-100/30 backdrop-blur-md font-sans overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={isFlying ? { opacity: 0, y: -100, scale: 1.1 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        onClick={handleClick}
        className="glass max-w-6xl w-full p-1 md:p-2 rounded-[3.5rem] md:rounded-[5rem] cursor-pointer group relative shadow-2xl shadow-sky-500/10 border-white"
      >
        <div className="bg-gradient-to-br from-white/60 to-white/20 backdrop-blur-3xl rounded-[3.2rem] md:rounded-[4.8rem] p-8 md:p-20 flex flex-col md:flex-row-reverse items-center justify-between gap-10 md:gap-12 border border-white shadow-inner">
          
          <div className="flex-1 text-center md:text-right space-y-4 md:space-y-6" dir="rtl">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-600 text-[10px] md:text-xs font-bold uppercase tracking-widest"
            >
              <Sparkles size={14} className="animate-pulse" />
              عصر الخدمات الرقمية المتطور
            </motion.div>
            
            <h1 className="text-5xl md:text-9xl font-black text-sky-900 tracking-tighter text-glow-sky">
              بومة ستور
            </h1>
            
            <p className="text-lg md:text-3xl text-sky-900/60 font-medium leading-relaxed max-w-2xl">
              نجمع بين <span className="text-sky-500">الإبداع والتقنية</span> لنقدم لك حلولاً رقمية تفوق التوقعات في عالم العملات والتصميم.
            </p>

            <div className="pt-6 flex flex-col md:flex-row items-center justify-center md:justify-start gap-5">
              <div className="flex items-center gap-3 text-white font-bold text-base md:text-lg bg-sky-500 px-8 py-4 rounded-3xl hover:bg-sky-400 transition-all shadow-xl shadow-sky-500/20">
                ابدأ رحلتك
                <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
              </div>
              <div className="flex items-center gap-2 text-sky-900/30 text-xs font-bold animate-bounce">
                <MousePointer2 size={14} />
                انقر للدخول للمتجر
              </div>
            </div>
          </div>

          <div className="relative flex-shrink-0">
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <div className="w-36 h-52 md:w-56 md:h-80 bg-gradient-to-tr from-white to-sky-50 backdrop-blur-3xl border border-white rounded-[4rem] md:rounded-[7rem] flex flex-col items-center justify-center shadow-xl relative">
                <div className="flex space-x-reverse space-x-8 md:space-x-10 mb-8 md:mb-10">
                  <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.8)]" />
                  <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.8)]" />
                </div>
                <div className="w-2 md:w-3 h-6 md:h-8 bg-sky-200 rounded-full" />
                
                <div className="absolute -left-8 md:-left-12 top-1/4 w-16 md:w-24 h-32 md:h-48 bg-white/40 backdrop-blur-xl border-l border-white rounded-full -z-10 origin-right shadow-sm" />
                <div className="absolute -right-8 md:-right-12 top-1/4 w-16 md:w-24 h-32 md:h-48 bg-white/40 backdrop-blur-xl border-r border-white rounded-full -z-10 origin-left shadow-sm" />
              </div>
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-sky-400/5 blur-[80px] -z-20 rounded-full" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};