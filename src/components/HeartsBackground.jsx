import { motion } from 'framer-motion';

const HeartsBackground = () => {
    // عناصر الكريسماس المتساقطة (ثلوج ونجوم ذهبية)
    const flakes = Array.from({ length: 30 });
    const symbols = ['❄', '✦', '❄', '•'];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* طبقة إضاءة خافتة بألوان الكريسماس (Vignette) لتعزيز الأجواء */}
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/30 via-transparent to-red-950/30" />

            {flakes.map((_, i) => {
                // توليد خصائص عشوائية لكل عنصر لزيادة الواقعية
                const size = Math.random() * (24 - 10) + 10; // أحجام مختلفة
                const duration = Math.random() * 10 + 10;    // سرعات متفاوتة
                const delay = Math.random() * 10;            // تأخير عشوائي
                const blurValue = Math.random() > 0.7 ? 'blur(2px)' : 'blur(0px)'; // تأثير عمق (Bokeh)
                const symbol = symbols[i % symbols.length];
                const isGold = symbol === '✦';

                return (
                    <motion.div
                        key={i}
                        initial={{
                            y: "-10vh",
                            x: `${Math.random() * 100}%`,
                            opacity: 0,
                            rotate: 0,
                            scale: 0
                        }}
                        animate={{
                            y: "110vh",
                            x: [
                                `${Math.random() * 100}%`,
                                `${Math.random() * 100}%` // حركة متعرجة ناعمة (Swaying)
                            ],
                            opacity: [0, 0.8, 0.8, 0], // ظهور واختفاء تدريجي
                            rotate: [0, 45, -45, 90],  // دوران ناعم أثناء السقوط
                            scale: [0.5, 1, 0.8]       // نبض خفيف
                        }}
                        transition={{
                            duration: duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: delay,
                        }}
                        style={{
                            fontSize: size,
                            filter: isGold
                                ? `drop-shadow(0 0 10px rgba(251, 191, 36, 0.6)) ${blurValue}`
                                : `drop-shadow(0 0 8px rgba(255, 255, 255, 0.5)) ${blurValue}`,
                        }}
                        className={`absolute select-none ${isGold ? 'text-amber-300/70' : 'text-white/60'}`}
                    >
                        {symbol}
                    </motion.div>
                );
            })}

            {/* تأثير إضافي: لمعان عشوائي ذهبي وأبيض (Christmas Twinkle Stars) */}
            {[...Array(18)].map((_, i) => (
                <motion.div
                    key={`star-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Infinity,
                        delay: Math.random() * 5
                    }}
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    className={`absolute w-1 h-1 rounded-full blur-[0.5px] ${
                        i % 2 === 0 ? 'bg-amber-300' : 'bg-white'
                    }`}
                />
            ))}
        </div>
    );
};

export default HeartsBackground;