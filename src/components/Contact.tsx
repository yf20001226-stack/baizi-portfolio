'use client';

import { motion } from 'framer-motion';
import { Mail, Code, BookOpen, MessageSquare } from 'lucide-react';
import { content, type Language } from '@/data/content';

interface ContactProps {
  lang: Language;
}

export default function Contact({ lang }: ContactProps) {
  const c = content[lang].contact;

  const contactItems = [
    { icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}`, color: 'bg-red-400', borderColor: 'border-red-600' },
    { icon: MessageSquare, label: '小红书', value: c.xiaohongshu, href: '#', color: 'bg-pink-400', borderColor: 'border-pink-600' },
    { icon: BookOpen, label: '公众号', value: c.wechatOfficial, href: '#', color: 'bg-purple-400', borderColor: 'border-purple-600' },
    { icon: Code, label: 'GitHub', value: c.github, href: '#', color: 'bg-cyan-400', borderColor: 'border-cyan-600' },
  ];

  return (
    <section id="contact" className="relative py-32 bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl sm:text-7xl font-black text-center text-white mb-16 drop-shadow-[4px_4px_0_#1A1A1A]"
        >
          ✦ {lang === 'zh' ? c.titleZh : c.titleEn} ✦
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {contactItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, rotate: [-1, 1, 0] }}
              className="flex items-center gap-5 p-8 bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0_#FFE66D] hover:shadow-[10px_10px_0_#4ECDC4] transition-all"
            >
              <div className={`w-16 h-16 flex items-center justify-center rounded-2xl ${item.color} border-3 border-black shadow-[3px_3px_0_#1A1A1A]`}>
                <item.icon size={28} className="text-black" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-500 mb-1">{item.label}</div>
                <div className="text-lg font-black text-black">{item.value}</div>
              </div>
              <span className="ml-auto text-2xl">✦</span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 text-6xl text-yellow-300/40">★</div>
      <div className="absolute bottom-30 left-10 text-5xl text-cyan-200/30">✦</div>
      <div className="absolute top-1/3 left-5 text-4xl text-white/20">✦</div>
    </section>
  );
}