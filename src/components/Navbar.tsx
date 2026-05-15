'use client';

import { motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { content, type Language } from '@/data/content';

interface NavbarProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
}

export default function Navbar({ lang, onLangChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const c = content[lang];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { key: 'home', label: c.nav.home, id: 'hero' },
    { key: 'about', label: c.nav.about, id: 'about' },
    { key: 'works', label: c.nav.works, id: 'works' },
    { key: 'contact', label: c.nav.contact, id: 'contact' },
  ];

  return (
    <>
      <div className="rainbow-bar" />
      <nav className="sticky top-0 z-50 bg-white border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 border-3 border-black rounded-xl shadow-[4px_4px_0_#1A1A1A] hover:shadow-[6px_6px_0_#1A1A1A] transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles className="text-yellow-300" size={20} />
              <span className="text-xl font-black text-black">{c.nav.logo}</span>
            </motion.button>

            <div className="hidden md:flex items-center gap-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.key}
                  onClick={() => scrollToSection(item.id)}
                  className="px-5 py-2 text-black font-bold border-3 border-black rounded-xl bg-cyan-400 shadow-[3px_3px_0_#1A1A1A] hover:bg-yellow-300 hover:shadow-[5px_5px_0_#1A1A1A] transition-all"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 1 }}
                  style={{ boxShadow: `3px 3px 0 #1A1A1A` }}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-red-500">✦</span>
                    {item.label}
                  </span>
                </motion.button>
              ))}
              <motion.button
                onClick={() => onLangChange(lang === 'zh' ? 'en' : 'zh')}
                className="px-4 py-2 bg-yellow-400 border-3 border-black rounded-xl font-black text-sm shadow-[3px_3px_0_#1A1A1A] hover:bg-purple-400 hover:shadow-[5px_5px_0_#1A1A1A] transition-all"
                whileHover={{ rotate: [-5, 5, 0] }}
              >
                {lang === 'zh' ? 'EN' : '中文'}
              </motion.button>
            </div>

            <button
              className="md:hidden p-3 bg-cyan-400 border-3 border-black rounded-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="md:hidden pb-6 border-t-4 border-black pt-4"
            >
              <div className="flex flex-col gap-3">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.key}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left px-5 py-3 bg-yellow-300 border-3 border-black rounded-xl font-bold shadow-[3px_3px_0_#1A1A1A] hover:bg-cyan-400 transition-all"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-red-500">✦</span>
                      {item.label}
                    </span>
                  </motion.button>
                ))}
                <motion.button
                  onClick={() => {
                    onLangChange(lang === 'zh' ? 'en' : 'zh');
                    setMobileMenuOpen(false);
                  }}
                  className="self-start px-5 py-3 bg-purple-400 border-3 border-black rounded-xl font-bold shadow-[3px_3px_0_#1A1A1A] hover:bg-yellow-400 transition-all"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {lang === 'zh' ? '切换英文' : 'Switch 中文'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>
    </>
  );
}