
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Coins, 
  Megaphone, 
  Palette, 
  Video, 
  Mic2,
  ShoppingBag,
  LucideIcon,
  ChevronLeft,
  Activity,
  LogOut,
  TrendingUp,
  Share2
} from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';

interface Service {
  id: string;
  icon: LucideIcon;
  label: string;
  desc: string;
  color: string;
  glow: string;
}

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative group h-full"
    >
      <div className="glass h-full p-4 md:p-8 rounded-[2rem] md:rounded-[3rem] border-white/60 flex flex-col items-center text-center gap-4 md:gap-6 cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-white/50 hover:border-sky-400/40">
        
        {/* Icon Container with Mesh/Glow */}
        <div className={`relative p-5 md:p-7 rounded-[1.5rem] md:rounded-[2.5rem] ${service.color} transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 shadow-lg overflow-hidden`}>
          <service.icon size={28} className="text-sky-700 relative z-10 md:w-[40px] md:h-[40px]" strokeWidth={1.5} />
          <div className={`absolute inset-0 blur-xl opacity-30 ${service.glow}`} />
        </div>

        <div className="space-y-2 relative z-10">
          <h4 className="text-lg md:text-2xl font-black text-sky-900 tracking-tight text-glow-sky">{service.label}</h4>
          <p className="text-[10px] md:text-sm text-sky-900/40 leading-relaxed font-medium px-1 line-clamp-2 md:line-clamp-none">{service.desc}</p>
        </div>

        <div className="mt-auto pt-2 md:pt-6 flex items-center justify-center gap-1 md:gap-2 text-sky-900/20 group-hover:text-sky-500 transition-all">
          <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em]">عرض التفاصيل</span>
          <ChevronLeft size={14} className="md:w-[16px]" />
        </div>
      </div>
    </motion.div>
  );
};

export const ServicesDashboard: React.FC = () => {
  const handleExit = () => {
    if (Capacitor.isNativePlatform()) {
      CapApp.exitApp();
    } else {
      // إذا كان في المتصفح، يمكن فقط إظهار تنبيه
      alert("هذا الزر يقوم بإغلاق التطبيق على الأجهزة المحمولة.");
    }
  };

  const services: Service[] = [
    { id: 'crypto', icon: Coins, label: 'العملات الرقمية', desc: 'بيع، شراء، وتداول آمن بأفضل الأسعار العالمية.', color: 'bg-amber-100', glow: 'bg-amber-400' },
    { id: 'ads', icon: Megaphone, label: 'حملات إعلانية', desc: 'وصول ذكي لجمهورك المستهدف عبر مختلف المنصات.', color: 'bg-sky-100', glow: 'bg-sky-400' },
    { id: 'promotion', icon: TrendingUp, label: 'ترويج', desc: 'نشر وتوسيع نطاق أعمالك ليصل لأكبر جمهور ممكن.', color: 'bg-orange-100', glow: 'bg-orange-400' },
    { id: 'social', icon: Share2, label: 'إدارة حسابات تواصل', desc: 'إدارة احترافية لمنصات التواصل الاجتماعي لتعزيز حضورك الرقمي.', color: 'bg-indigo-100', glow: 'bg-indigo-400' },
    { id: 'design', icon: Palette, label: 'هوية بصرية', desc: 'تصاميم إبداعية تجسد روح علامتك التجارية.', color: 'bg-rose-100', glow: 'bg-rose-400' },
    { id: 'motion', icon: Video, label: 'موشن جرافيك', desc: 'قصص بصرية متحركة تشرح أفكارك ببراعة.', color: 'bg-purple-100', glow: 'bg-purple-400' },
    { id: 'voice', icon: Mic2, label: 'تعليق صوتي', desc: 'أصوات احترافية لكافة مشاريعك الإعلامية.', color: 'bg-emerald-100', glow: 'bg-emerald-400' },
  ];

  return (
    <div className="h-full w-full flex flex-col overflow-y-auto overflow-x-hidden relative z-10 font-sans scroll-smooth scroll-hide" dir="rtl">
      
      {/* Floating Exit Button */}
      <div className="absolute top-6 left-6 z-50">
        <button 
          onClick={handleExit}
          className="glass p-3 md:p-4 rounded-full text-sky-900/50 hover:text-red-500 hover:bg-white/80 transition-all shadow-lg flex items-center gap-2 group border-white"
        >
          <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
          <span className="text-[10px] font-bold hidden md:block">خروج</span>
        </button>
      </div>

      <div className="flex flex-col p-4 md:p-12 space-y-10 md:space-y-16 w-full max-w-7xl mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col items-center text-center mt-6 md:mt-10">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col items-center gap-4 md:gap-6"
          >
            <div className="glass p-5 rounded-[2.5rem] border-white/60 shadow-xl relative">
              <ShoppingBag className="text-sky-500" size={40} />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-sky-400 rounded-full blur-[2px] animate-pulse" />
            </div>
            <div className="space-y-1">
              <h2 className="text-4xl md:text-7xl font-black text-sky-900 tracking-tighter text-glow-sky">بومة ستور</h2>
              <div className="flex items-center justify-center gap-3 text-sky-900/30">
                <span className="h-[1px] w-8 bg-sky-900/10" />
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase">الإبداع في كل بكسل</p>
                <span className="h-[1px] w-8 bg-sky-900/10" />
              </div>
            </div>
          </motion.div>
        </header>

        {/* Grid Area - Services side-by-side on mobile */}
        <main className="w-full relative pb-16">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="col-span-2 lg:col-span-1"
            >
              <div className="glass h-full p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border-white/60 border-dashed bg-white/30">
                <div className="flex flex-col h-full gap-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Activity className="text-emerald-500 animate-pulse w-5 h-5" />
                      <div className="text-right">
                        <p className="text-sm md:text-lg font-bold text-sky-900">متصل وآمن</p>
                        <p className="text-[8px] text-sky-900/30 uppercase tracking-widest">جميع الأنظمة تعمل بكفاءة</p>
                      </div>
                    </div>
                    <div className="px-2 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600 text-[8px] font-bold">LIVE</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-[8px] font-bold text-sky-900/40 uppercase tracking-tighter">
                      <span>زمن التنفيذ المقدر</span>
                      <span className="text-sky-500">0.5 ثانية</span>
                    </div>
                    <div className="h-1.5 w-full bg-sky-900/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: '98%' }} 
                        transition={{ duration: 1.5 }}
                        className="h-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.5)]" 
                      />
                    </div>
                  </div>
                  
                  <p className="text-[10px] text-sky-900/40 leading-relaxed italic text-center mt-auto">
                    "نحن هنا لخدمتكم بأفضل الحلول الرقمية."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <footer className="mt-auto py-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-sky-900/5 opacity-60">
          <p className="text-[8px] md:text-[10px] font-bold tracking-[0.4em] text-sky-900 uppercase">
            BOMA STORE &bull; EST. 2025 &bull; SKY GLASS EDITION
          </p>
          <div className="flex gap-6 md:gap-10">
             <span className="text-[8px] text-sky-900/40 hover:text-sky-600 cursor-pointer transition-colors">اتفاقية الخدمة</span>
             <span className="text-[8px] text-sky-900/40 hover:text-sky-600 cursor-pointer transition-colors">الخصوصية</span>
             <span className="text-[8px] text-sky-900/40 hover:text-sky-600 cursor-pointer transition-colors">الدعم التقني</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
