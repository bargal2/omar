import React from 'react';
import { motion } from 'framer-motion';

const FloatingGallery = () => {
    const photoData = [
        { id: 1, img: "1.jpg", text: "بحبك يا نور عيني ❤️", date: "Forever" },
        { id: 2, img: "2.jpg", text: "كل لحظة في عمري بتمنى تكون معاك", date: "Always" },
        { id: 3, img: "3.jpg", text: "كل سنة واحنا مع بعض ❤️", date: "Together" },
        { id: 4, img: "4.jpg", text: "عمري ما كنت مبسوطه زي ما انا معاك ❤️", date: "Happy" },
    ];

    return (
        <section className="relative min-h-screen w-full bg-gradient-to-b from-[#0b2919] via-[#0f3822] to-[#1a0508] flex flex-col items-center justify-center py-16 px-4 overflow-hidden font-sans select-none text-white" dir="rtl">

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
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-red-600/20 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-500/15 rounded-full blur-[110px] pointer-events-none" />

            {/* 2. العنوان الرئيسي */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 text-center mb-10 px-4"
            >
                <div className="text-3xl mb-2">🎄📸</div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-amber-300 mb-3 tracking-wide drop-shadow">
                    حياتي باختصار هنا
                </h2>
                <p className="text-emerald-100/85 text-xs md:text-sm font-medium">
                    أجمل اللحظات والذكريات المقربة لقلبي ❄️
                </p>
            </motion.div>

            {/* 3. شبكة صور الذكريات بنمط Bento Glassmorphism */}
            <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 z-10 px-2">
                {photoData.map((photo, index) => (
                    <motion.div
                        key={photo.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        whileHover={{ y: -8 }}
                        className="group relative"
                    >
                        {/* إطار الصورة الزجاجي الشفاف بلمسة ذهبية */}
                        <div className="relative bg-gradient-to-b from-white/10 via-emerald-950/35 to-red-950/40 backdrop-blur-2xl border border-amber-400/25 rounded-[2.5rem] p-3 overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all duration-500">

                            {/* حاوية الصورة */}
                            <div className="relative overflow-hidden rounded-[2rem] h-72 w-full border border-amber-300/20">
                                <img
                                    src={photo.img}
                                    alt="Moment"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* تظليل خفيف فوق الصورة */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-85" />

                                {/* كلمة أو تاريخ عائم */}
                                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-red-950/60 border border-amber-300/30 backdrop-blur-md">
                                    <span className="text-amber-200 text-[10px] font-mono tracking-widest uppercase">
                                        {photo.date} ✦
                                    </span>
                                </div>
                            </div>

                            {/* النص الرومانسي تحت الصورة */}
                            <div className="mt-4 mb-2 px-2 text-center">
                                <p className="text-white font-bold text-base leading-relaxed group-hover:text-amber-200 transition-colors duration-300">
                                    {photo.text}
                                </p>
                                <div className="h-0.5 w-8 bg-amber-400/60 mx-auto mt-2 rounded-full group-hover:w-16 transition-all duration-500" />
                            </div>

                        </div>
                    </motion.div>
                ))}
            </div>

        </section>
    );
};

export default FloatingGallery;