'use client';

import { ArrowUp, Sparkles } from 'lucide-react';
import { content, type Language } from '@/data/content';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const c = content[lang].footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-10 bg-black border-t-4 border-yellow-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Sparkles className="text-yellow-400" size={20} />
            <div className="text-sm font-bold text-white">{c.copyright}</div>
            <Sparkles className="text-cyan-400" size={20} />
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-6 py-3 bg-yellow-400 border-3 border-white rounded-xl font-black text-sm text-black shadow-[4px_4px_0_#FF6B6B] hover:shadow-[6px_6px_0_#4ECDC4] transition-all hover:-translate-y-1"
          >
            <ArrowUp size={18} />
            {c.backToTop}
            <span className="text-red-500">★</span>
          </button>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 text-yellow-400 text-2xl">✦ ★ ✦</div>
    </footer>
  );
}