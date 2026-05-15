'use client';

import { motion } from 'framer-motion';
import { content, type Language } from '@/data/content';

interface AboutProps {
  lang: Language;
}

export default function About({ lang }: AboutProps) {
  const c = content[lang].about;

  return (
    <section id="about" className="relative py-32 bg-gradient-to-br from-cyan-400 via-yellow-300 to-purple-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl sm:text-7xl font-black text-center text-white mb-16 drop-shadow-[4px_4px_0_#1A1A1A]"
        >
          ★ {lang === 'zh' ? c.titleZh : c.titleEn} ★
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white border-4 border-black rounded-3xl p-10 shadow-[10px_10px_0_#FF6B6B] mb-12"
        >
          <p className="text-xl sm:text-2xl text-slate-800 leading-relaxed font-medium">
            {lang === 'zh' ? c.descriptionZh : c.descriptionEn}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-3xl">✦</span>
            <span className="text-lg text-purple-600 font-bold">{lang === 'zh' ? '自我描述' : 'Self Introduction'}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {c.skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: [-5, 5, 0] }}
              className="px-6 py-3 bg-yellow-400 border-3 border-black rounded-2xl text-lg font-black text-black shadow-[4px_4px_0_#1A1A1A] hover:shadow-[6px_6px_0_#1A1A1A]"
            >
              <span className="flex items-center gap-2">
                <span className="text-red-500">✦</span>
                {skill}
                <span className="text-cyan-500">★</span>
              </span>
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 text-6xl text-white/30">✦</div>
      <div className="absolute bottom-20 left-10 text-5xl text-yellow-200/40">★</div>
      <div className="absolute top-1/3 left-5 text-4xl text-pink-200/30">✦</div>
    </section>
  );
}