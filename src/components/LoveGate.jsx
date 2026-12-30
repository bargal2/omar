import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LoveGate = ({ onUnlock }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);
    const correctPassword = "omar"; // كلمة المرور

    // حساب عدد الأيام منذ البداية
    const startDate = new Date('2026-01-14');
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password.trim() === correctPassword) {
            setError(false);
            if (onUnlock) onUnlock();
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-gradient-to-b from-[#0b2919] via-[#0f3822] to-[#1a0508] flex flex-col items-center justify-between overflow-hidden font-sans select-none py-8 px-4 text-white" dir="rtl">

            {/* 1. خلفية الثلوج المتساقطة (Snowfall) */}
            <div className="absolute inset-0 opacity-70 pointer-events-none overflow-hidden">
                {[...Array(35)].map((_, i) => {
                    const duration = Math.random() * 6 + 5;
                    const delay = Math.random() * 5;
                    const size = Math.random() * 14 + 8;
                    const left = Math.random() * 100;

                    return (
                        <motion.div
                            key={i}
                            initial={{ y: "-10vh", x: 0, opacity: 0 }}
                            animate={{ 
                                y: "105vh", 
                                x: [0, 15, -15, 0],
                                opacity: [0, 0.9, 0.9, 0] 
                            }}
                            transition={{
                                duration: duration,
                                repeat: Infinity,
                                delay: delay,
                                ease: "linear",
                            }}
                            className="absolute text-white/90 drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]"
                            style={{
                                left: `${left}%`,
                                fontSize: `${size}px`,
                            }}
                        >
                            {i % 4 === 0 ? '✦' : '❄'}
                        </motion.div>
                    );
                })}
            </div>

            {/* إضاءة خفيفة دافئة بألوان الكريسماس في الخلفية */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-red-600/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-500/15 rounded-full blur-[100px] pointer-events-none" />

            {/* 2. شريط التواريخ المميزة في الأعلى */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 w-full max-w-sm flex flex-col gap-2 text-center"
            >
                <div className="bg-black/35 backdrop-blur-md border border-amber-400/30 rounded-2xl py-2 px-4 shadow-lg flex justify-center items-center text-xs">
                    <div>
                        <p className="text-amber-300 font-bold">بداية حكايتنا 🎄✨</p>
                        <p className="text-gray-100 font-mono">14 / 01 / 2026</p>
                    </div>
                </div>

                {/* عداد الأيام */}
                <div className="bg-white/10 backdrop-blur-md border border-emerald-400/25 rounded-full py-1.5 px-4 text-center shadow-inner">
                    <p className="text-emerald-100 text-xs font-medium">
                        مع بعض بقالنا <span className="text-amber-300 font-extrabold font-mono text-sm">{diffDays}</span> يوم من أجمل أيام حياتي 🎁
                    </p>
                </div>
            </motion.div>

            {/* 3. الحاوية الرئيسية للقلب وقفل الدخول */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative w-full max-w-[420px] aspect-square flex items-center justify-center z-10 my-auto"
            >
                {/* رسمة القلب الأساسية بستايل الكريسماس مع إطار ذهبي */}
                <svg
                    viewBox="0 0 500 500"
                    className="absolute inset-0 w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.75)]"
                >
                    <path
                        d="M250,440 C120,340 40,260 40,165 C40,95 95,40 165,40 C205,40 235,60 250,85 C265,60 295,40 335,40 C405,40 460,95 460,165 C460,260 380,340 250,440 Z"
                        fill="#7f1d1d"
                        stroke="#fbbf24"
                        strokeWidth="6"
                    />
                </svg>

                {/* المحتوى الداخلي فوق القلب */}
                <div className="relative z-10 flex flex-col items-center justify-center w-[75%] max-w-[260px] -mt-2 text-center">

                    {/* الصورة الشخصية بإطار ذهبي وأحمر */}
                    <div className="relative mb-2">
                        <span className="absolute -top-3 -right-1 text-xl drop-shadow-md rotate-12">🎅</span>
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-yellow-200 to-emerald-500 shadow-[0_0_20px_rgba(251,191,36,0.4)] overflow-hidden flex items-center justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=400"
                                alt="Love Avatar"
                                className="w-full h-full rounded-full object-cover"
                            />
                        </div>
                    </div>

                    {/* النصوص */}
                    <h1 className="text-xl sm:text-2xl font-black text-amber-300 tracking-wide drop-shadow">
                        Merry Love Gate
                    </h1>
                    <p className="text-[11px] text-amber-100/90 flex items-center justify-center gap-1 font-medium mb-3">
                        🎄 My Best Christmas Gift
                    </p>

                    {/* نموذج إدخال كلمة المرور */}
                    <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-2">

                        {/* حقل الإدخال */}
                        <div className="relative w-full">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="كلمة السر..."
                                className="w-full h-10 px-4 text-center text-white bg-black/45 rounded-xl border border-amber-400/35 focus:outline-none focus:border-amber-300 placeholder:text-white/50 font-medium text-sm transition-all backdrop-blur-sm"
                                autoFocus
                            />
                        </div>

                        {/* زر Unlock */}
                        <button
                            type="submit"
                            className="w-full h-10 bg-gradient-to-r from-emerald-700 via-emerald-600 to-green-700 hover:from-emerald-600 hover:to-green-600 text-amber-100 font-bold text-sm rounded-xl border border-amber-300/40 shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                        >
                            🎄 دخول لعالمنا 🎁
                        </button>
                    </form>

                    {/* رسالة الخطأ */}
                    {error && (
                        <p className="text-xs text-amber-300 font-bold animate-bounce mt-2 absolute -bottom-6">
                            كلمة السر غير صحيحة! ❄️
                        </p>
                    )}

                </div>
            </motion.div>

        </div>
    );
};

export default LoveGate;