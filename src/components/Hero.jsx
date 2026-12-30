import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// ✍️ قم بتعديل نص الرسالة هنا فقط وسيتم تحديثها في كل المكان تلقائياً
const MESSAGE_TEXT = `عمر 
من يوم ما دخلت حياتي وحاجات كتير اتغيرت جوايا، بقيت أشوف أيامي بشكل مختلف، بقي في تفاصيل صغيرة بتفرحني لمجرد إنها منك، وبقي لليوم طعم تاني لما تكون موجود فيه. إنت غيرت حاجات كتير في حياتي للأحلى من غير ما تحس، خليت لوجودك معنى ولتفاصيل يومي قيمة مختلفه
أنا مش عارفة أوصفلك قد إيه وجودك فارق معايا، وقد إيه أنا بحمد ربنا إن طريقنا اتكتبلنا نكون سوا وإننا بقينا جزء من حياة بعض. بحب تفاصيلك وضحكتك وكلامك وحتى أبسط الحاجات اللي ممكن متاخدش بالك منها، بحب إنك الشخص اللي بيفرحني من غير مجهود وإن مجرد وجوده بيخلّي الدنيا أهون وأحلى وبيخليني اسعد انسانه في الدنيا ومكفيني 
نفسي نفضل نعمل ذكريات كتير سوا، ونحتفل بكل تاريخ جديد ونفتكر دايماً إن كل حاجة حلوة ليها بداية، وبدايتنا بالنسبالي هتفضل من أجمل الحاجات واجمل بدايه لعمري الجديد واجمل البدايات اللي حصلتلي.
كل سنة وإنت حكاية قلبي الحلوه كل سنه وانت دايما مفرحني ودايما بتدور على اي حاجه تبسطني بيها كل سنه وانت الدعوه اللي بدعيها من كل قلبي واتمنا انها تستجاب كل سنه وانت النعمه اللي بحمد ربنا دايما انها موجوده في حياتي 
أنا مش عارفة أوصفلك قد إيه وجودك فارق معايا، وقد إيه أنا بحمد ربنا إن طريقنا اتكتب وبقينا سوا وإننا بقينا جزء من حياة بعض. بحب تفاصيلك وضحكتك وكلامك وحتى أبسط الحاجات اللي ممكن متاخدش بالك منها، بحب إنك الشخص اللي بيفرحني من غير مجهود وإ
نفسي نفضل نعمل ذكريات كتير سوا، ونحتفل بكل تاريخ جديد ونفتكر دايماً إن كل حاجة حلوة ليها بداية، وبدايتنا بالنسبالي هتفضل من أجمل الحاجات اللي حصلتلي
كل سنة وإنت حكاية قلبي الحلوة، وكل سنة وإحنا بنكتب فصل جديد من حكايتنا، ويا رب أفضل أشوفك في كل خططي وأحلامي وأيامي الجاية.

2026/1/14
مش مجرد تاريخ...
دا اليوم اللي بدأت فيه أحلى حكاية في حياتي 
بحبك يبطتي ♥♥♥`;

const Hero = ({ onNext }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let currentIndex = 0;
    setDisplayedText(""); // إعادة ضبط النص عند تغيير المتغير

    const interval = setInterval(() => {
      if (currentIndex < MESSAGE_TEXT.length) {
        setDisplayedText(MESSAGE_TEXT.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 45); // سرعة كتابة الحروف (بالميللي ثانية)

    return () => clearInterval(interval);
  }, [MESSAGE_TEXT]);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#0b2919] via-[#0f3822] to-[#1a0508] flex items-center justify-center overflow-hidden font-sans select-none p-4" dir="rtl">
      
      {/* 1. إضاءات الخلفية الساحرة (Christmas Ambient Glows) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[400px] h-[400px] bg-amber-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-10 -left-20 w-[400px] h-[400px] bg-emerald-700/25 rounded-full blur-[130px] pointer-events-none" />

      {/* 2. خلفية الثلوج والنجوم المتألقة */}
      <div className="absolute inset-0 opacity-65 pointer-events-none overflow-hidden">
        {[...Array(28)].map((_, i) => {
          const duration = Math.random() * 6 + 7;
          const delay = Math.random() * 5;
          const size = Math.random() * 16 + 10;
          const left = Math.random() * 100;
          const isGold = i % 4 === 0;

          return (
            <motion.div
              key={i}
              initial={{ y: "-10vh", x: 0, opacity: 0, scale: 0.5 }}
              animate={{ 
                y: "105vh", 
                x: [0, 20, -20, 0],
                opacity: [0, 0.9, 0.9, 0],
                scale: [0.5, 1, 0.8, 0.5]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut",
              }}
              className={`absolute ${
                isGold
                  ? 'text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.8)]'
                  : 'text-white/90 drop-shadow-[0_0_10px_rgba(255,255,255,0.75)]'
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

      {/* 3. الكارت الزجاجي الرئيسي الفاخر بلمسة كريسماس */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[450px] bg-gradient-to-b from-emerald-950/55 via-white/10 to-red-950/60 backdrop-blur-3xl border border-amber-400/35 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.85)] p-7 md:p-10 flex flex-col items-center justify-between min-h-[540px] overflow-hidden group"
      >
        {/* توهج علوي ذهبي وقرمزي داخل الكارت */}
        <div className="absolute -top-20 inset-x-0 h-40 bg-gradient-to-b from-amber-400/25 via-red-500/20 to-transparent blur-2xl pointer-events-none" />

        {/* شارة كريسماس نبض جوهرية */}
        <div className="relative mt-2 mb-6">
          <motion.div 
            animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-amber-400/70 blur-xl"
          />
          
          <motion.div 
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-20 h-20 rounded-3xl bg-gradient-to-tr from-red-700 via-amber-400 to-emerald-600 p-[1.5px] shadow-[0_0_30px_rgba(251,191,36,0.45)] flex items-center justify-center backdrop-blur-md"
          >
            <div className="w-full h-full bg-[#12261b]/90 rounded-[22px] flex items-center justify-center text-3xl">
              🎄
            </div>
          </motion.div>
        </div>

        {/* النص المكتوب بتأثير آلة الكاتبة */}
        <div className="w-full text-center my-auto px-2 py-2">
          <p className="text-amber-50 text-lg md:text-xl font-light leading-relaxed tracking-wide whitespace-pre-line text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            {displayedText}
            <span className="inline-block w-1 h-5 mr-1 bg-amber-300 rounded-full animate-pulse align-middle shadow-[0_0_10px_#fbbf24]" />
          </p>
        </div>

        {/* زر الاستكمال */}
        {onNext && (
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 0 35px rgba(251,191,36,0.55)" }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="mt-6 px-10 py-3.5 rounded-full bg-gradient-to-r from-red-700 via-emerald-700 to-red-700 text-amber-100 font-medium text-sm tracking-wider shadow-[0_10px_30px_rgba(0,0,0,0.4)] border border-amber-300/40 transition-all duration-300"
          >
            التالي 🎄
          </motion.button>
        )}

      </motion.div>

    </div>
  );
};

export default Hero;