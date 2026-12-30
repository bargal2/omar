import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoveTimer = () => {
  // 🎯 قم بتعديل التاريخ هنا فقط بفرمتة (YYYY-MM-DD)
  const START_DATE_STRING = '2026-01-14';

  // تحويل النص إلى كائن Date للحسابات
  const startDate = new Date(`${START_DATE_STRING}T00:00:00`);

  // تنسيق التاريخ للعرض النصي (DD-MM-YYYY)
  const formattedDate = START_DATE_STRING.split('-').reverse().join('-');

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 / 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [START_DATE_STRING]);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#0b2919] via-[#0f3822] to-[#1a0508] flex flex-col items-center justify-center overflow-hidden font-sans select-none p-4 text-white" dir="rtl">
      
      {/* 1. خلفية الثلوج والنجوم المتساقطة */}
      <div className="absolute inset-0 opacity-70 pointer-events-none overflow-hidden">
        {[...Array(32)].map((_, i) => {
          const duration = Math.random() * 6 + 5;
          const delay = Math.random() * 5;
          const size = Math.random() * 16 + 10;
          const left = Math.random() * 100;
          const isGold = i % 4 === 0;

          return (
            <motion.div
              key={i}
              initial={{ y: "-10vh", x: 0, opacity: 0 }}
              animate={{
                y: "105vh",
                x: [0, 15, -15, 0],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "linear",
              }}
              className={`absolute ${
                isGold
                  ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]'
                  : 'text-white/90 drop-shadow-[0_0_6px_rgba(255,255,255,0.75)]'
              }`}
              style={{
                left: `${left}%`,
                fontSize: `${size}px`,
              }}
            >
              {isGold ? '✦' : '❄'}
            </motion.div>
          );
        })}
      </div>

      {/* إضاءة خلفية شتوية دافئة */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-red-600/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-500/15 rounded-full blur-[110px] pointer-events-none" />

      {/* 2. العنوان الرئيسي */}
      <div className="z-10 flex items-center gap-2 mb-6 text-3xl md:text-4xl font-extrabold tracking-wide text-amber-300 drop-shadow">
        <span className="text-2xl">🎄</span>
        <h2>بدايتنا</h2>
      </div>

      {/* 3. كارت العداد الرئيسي */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[460px] bg-gradient-to-b from-emerald-950/65 via-white/10 to-red-950/65 backdrop-blur-2xl border border-amber-400/35 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-6 md:p-8 flex flex-col items-center gap-6"
      >
        {/* تاريخ البداية العلوي */}
        <div className="text-sm md:text-base font-bold text-amber-200 tracking-wider flex items-center gap-1">
          ✦ سوا من {formattedDate} ✦
        </div>

        {/* المربعات الأربعة للعداد */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full">
          
          {/* يوم */}
          <div className="flex flex-col items-center justify-center bg-black/30 backdrop-blur-md border border-amber-300/25 rounded-2xl p-3 h-20 sm:h-24 shadow-inner">
            <span className="text-xl sm:text-2xl font-black text-amber-300">
              {timeLeft.days}
            </span>
            <span className="text-[11px] sm:text-xs text-emerald-100 mt-1 font-medium">
              يوم
            </span>
          </div>

          {/* ساعة */}
          <div className="flex flex-col items-center justify-center bg-black/30 backdrop-blur-md border border-amber-300/25 rounded-2xl p-3 h-20 sm:h-24 shadow-inner">
            <span className="text-xl sm:text-2xl font-black text-amber-300">
              {timeLeft.hours.toString().padStart(2, '0')}
            </span>
            <span className="text-[11px] sm:text-xs text-emerald-100 mt-1 font-medium">
              ساعة
            </span>
          </div>

          {/* دقيقة */}
          <div className="flex flex-col items-center justify-center bg-black/30 backdrop-blur-md border border-amber-300/25 rounded-2xl p-3 h-20 sm:h-24 shadow-inner">
            <span className="text-xl sm:text-2xl font-black text-amber-300">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </span>
            <span className="text-[11px] sm:text-xs text-emerald-100 mt-1 font-medium">
              دقيقة
            </span>
          </div>

          {/* ثانية مع الحركة */}
          <div className="flex flex-col items-center justify-center bg-black/30 backdrop-blur-md border border-amber-300/25 rounded-2xl p-3 h-20 sm:h-24 shadow-inner">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={timeLeft.seconds}
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-xl sm:text-2xl font-black text-amber-300"
              >
                {timeLeft.seconds.toString().padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <span className="text-[11px] sm:text-xs text-emerald-100 mt-1 font-medium">
              ثانية
            </span>
          </div>

        </div>

        {/* النص السفلي للكارت */}
        <div className="text-xs sm:text-sm font-semibold text-amber-100 flex items-center gap-1">
          🎄 كل ثانية بتعدي وانت في قلبي 🎁
        </div>
      </motion.div>

    </div>
  );
};

export default LoveTimer;