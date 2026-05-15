'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { content, type Language } from '@/data/content';

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  const c = content[lang].hero;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-red-500"
    >
      {/* Decorative layers */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-400 border-4 border-black rounded-full opacity-60" />
        <div className="absolute top-20 right-20 w-24 h-24 bg-cyan-400 border-4 border-black rotate-45 opacity-70" />
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-purple-400 border-4 border-black rounded-full" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-red-500 border-4 border-black rotate-12 opacity-70" />
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-yellow-300 border-4 border-black rotate-45" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-[ repeating-linear-gradient(45deg,transparent,transparent_20px,black_20px,black_21px),repeating-linear-gradient(-45deg,transparent,transparent_20px,black_20px,black_21px)]" />
      </div>

      {/* Stars decoration */}
      <div className="absolute top-32 left-1/3 text-6xl text-yellow-300 animate-pulse">✦</div>
      <div className="absolute top-48 right-1/4 text-4xl text-cyan-300 animate-pulse">★</div>
      <div className="absolute bottom-40 left-20 text-5xl text-pink-300 animate-pulse">✦</div>
      <div className="absolute bottom-32 right-32 text-3xl text-yellow-200 animate-pulse">★</div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="relative inline-block">
            <div className="w-48 h-48 mx-auto rounded-full border-6 border-black shadow-[8px_8px_0_#FFE66D] bg-white">
              <Image
                src="/avatar.png"
                alt={c.name}
                width={180}
                height={180}
                priority
                className="rounded-full object-cover"
                onError={() => null}
              />
            </div>
            <span className="absolute -top-4 -right-4 text-4xl">✦</span>
            <span className="absolute -bottom-2 -left-4 text-3xl">★</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-7xl sm:text-8xl md:text-9xl font-black text-white mb-6 drop-shadow-[4px_4px_0_#1A1A1A]"
          style={{ textShadow: '4px 4px 0 #1A1A1A, -2px -2px 0 #FFE66D' }}
        >
          {c.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl sm:text-3xl md:text-4xl text-yellow-300 font-bold mb-4"
        >
          ✦ {lang === 'zh' ? c.titleZh : c.titleEn} ✦
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg sm:text-xl text-white/80 mb-10"
        >
          {lang === 'zh' ? c.titleEn : c.titleZh}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.button
            onClick={() => scrollToSection('works')}
            className="px-10 py-5 bg-yellow-400 border-4 border-black rounded-2xl font-black text-xl text-black shadow-[6px_6px_0_#1A1A1A] hover:shadow-[10px_10px_0_#1A1A1A] hover:-translate-x-1 hover:-translate-y-1 transition-all"
            whileHover={{ scale: 1.05, rotate: [-2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
          >
            ★ {c.viewWorks} ★
          </motion.button>
          <motion.button
            onClick={() => scrollToSection('contact')}
            className="px-10 py-5 bg-cyan-400 border-4 border-black rounded-2xl font-black text-xl text-black shadow-[6px_6px_0_#1A1A1A] hover:shadow-[10px_10px_0_#1A1A1A] hover:-translate-x-1 hover:-translate-y-1 transition-all"
            whileHover={{ scale: 1.05, rotate: [-2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
          >
            ✦ {c.contactMe} ✦
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="text-white text-4xl animate-bounce">↓</div>
        </motion.div>
      </div>
    </section>
  );
}