import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NumberedLoveCards = () => {
    const cards = [
        { id: 1, text: "محبتش", subText: "البداية كانت عندك" },
        { id: 2, text: "ولا بحب", subText: "الحاضر كل ليك" },
        { id: 3, text: "ولا هحب حد", subText: "المستقبل محجوز باسمك" },
        { id: 4, text: "زي ما حبيتك يا اجمل حاجة في حياتي ❤️", subText: "النهاية السعيدة" },
    ];

    return (
        <section className="relative min-h-screen w-full bg-gradient-to-b from-[#0b2919] via-[#0f3822] to-[#1a0508] flex flex-col items-center justify-center py-16 px-4 overflow-hidden font-sans select-none text-white" dir="rtl">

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
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 text-center mb-10 px-4"
            >
                <div className="text-3xl mb-2">🎄✨</div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-amber-300 mb-3 tracking-wide drop-shadow">
                    اكتشف الحكاية
                </h2>
                <p className="text-emerald-100/85 text-xs md:text-sm font-medium">
                    اضغط على الكروت بالترتيب من 01 إلى 04 ❄️
                </p>
            </motion.div>

            {/* 3. شبكة الكروت الزجاجية */}
            <div className="z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl px-2">
                {cards.map((card, index) => (
                    <CardItem key={card.id} card={card} index={index} />
                ))}
            </div>

        </section>
    );
};

const CardItem = ({ card }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="group relative h-56 w-full cursor-pointer [perspective:1000px]"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="relative w-full h-full transition-all duration-700"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                whileHover={{ scale: 1.02 }}
            >
                {/* الوجه الأمامي: زجاجي ناعم بلمسة كريسماس ورقم الكارت */}
                <div
                    className="absolute inset-0 w-full h-full bg-gradient-to-b from-emerald-950/65 via-white/10 to-red-950/65 backdrop-blur-2xl border border-amber-400/35 rounded-[2rem] flex flex-col items-center justify-center shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                    <span className="text-6xl font-black text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.4)]">
                        {card.id.toString().padStart(2, '0')}
                    </span>
                    <div className="h-0.5 w-12 bg-amber-400/60 mt-3 rounded-full" />
                    <span className="mt-4 text-[11px] text-emerald-100/80 font-medium tracking-wider uppercase">
                        اضغطي للفتح 🎁
                    </span>
                </div>

                {/* الوجه الخلفي: عنابي داكن مع إطار ذهبي */}
                <div
                    className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#4a0812] to-[#1a0508] border border-amber-300/45 rounded-[2rem] flex flex-col items-center justify-center p-6 shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    }}
                >
                    <span className="text-xs text-amber-300/90 mb-2 font-semibold">
                        {card.subText} ✦
                    </span>

                    <motion.p
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: isFlipped ? 1 : 0, scale: isFlipped ? 1 : 0.9 }}
                        transition={{ delay: 0.15 }}
                        className="text-lg md:text-xl font-bold text-amber-50 text-center leading-relaxed drop-shadow-sm"
                    >
                        {card.text}
                    </motion.p>
                </div>
            </motion.div>
        </div>
    );
};

export default NumberedLoveCards;