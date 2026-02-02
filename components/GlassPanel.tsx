
import React from 'react';
import { WidgetProps } from '../types';

export const GlassPanel: React.FC<WidgetProps> = ({ title, children, className = "" }) => {
  return (
    <div className={`glass rounded-[3rem] p-8 shadow-2xl flex flex-col transition-all border-white/10 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/30">
          {title}
        </h3>
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40 animate-pulse"></div>
      </div>
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};
