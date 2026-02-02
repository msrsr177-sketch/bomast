
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { OwlIntro } from './components/OwlIntro';
import { ServicesDashboard } from './components/ServicesDashboard';
import { SkyBackground } from './components/SkyBackground';
import { SkyMode } from './types';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { App as CapApp } from '@capacitor/app';

const App: React.FC = () => {
  const [skyMode] = useState<SkyMode>('midnight');
  const [isAppVisible, setIsAppVisible] = useState(false);

  useEffect(() => {
    // إعداد الإشعارات
    const setupNotifications = async () => {
      if (!Capacitor.isNativePlatform()) return;
      try {
        const status = await PushNotifications.checkPermissions();
        if (status.receive === 'prompt') {
          await PushNotifications.requestPermissions();
        }
        if (status.receive === 'granted') {
          await PushNotifications.register();
        }
      } catch (e) {
        console.error("Notification Setup Error:", e);
      }
    };

    // إعداد زر الرجوع (Hardware Back Button) للخروج بضغط مزدوج
    const setupBackButton = () => {
      if (!Capacitor.isNativePlatform()) return;
      
      let lastTimeBackPress = 0;
      CapApp.addListener('backButton', () => {
        const now = Date.now();
        // إذا كان الفارق بين الضغطتين أقل من 2000 مللي ثانية (ثانيتين)
        if (now - lastTimeBackPress < 2000) {
          CapApp.exitApp();
        } else {
          lastTimeBackPress = now;
          // هنا يمكن إظهار رسالة بسيطة "اضغط مرة أخرى للخروج" إذا أردت
          console.log("Press back again to exit");
        }
      });
    };

    setupNotifications();
    setupBackButton();

    return () => {
      if (Capacitor.isNativePlatform()) {
        CapApp.removeAllListeners();
      }
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden font-sans text-white bg-[#020617]">
      <SkyBackground mode={skyMode} />
      
      <AnimatePresence mode="wait">
        {!isAppVisible ? (
          <OwlIntro key="intro" onActivate={() => setIsAppVisible(true)} />
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full h-full overflow-hidden"
          >
            <ServicesDashboard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
