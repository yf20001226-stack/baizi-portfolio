'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { Download, Grid3X3, LayoutList } from 'lucide-react';
import { aigcWorks, content, pptWorks, type Language, type WorkItem, type PptItem } from '@/data/content';

interface WorksProps {
  lang: Language;
}

type ViewMode = 'scroll' | 'grid';

export default function Works({ lang }: WorksProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('scroll');
  const c = content[lang].works;

  return (
    <section id="works" className="relative py-20 overflow-hidden">
      {/* Bright gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400" />
      <div className="absolute inset-0 bg-gradient-to-t from-yellow-300/20 via-transparent to-transparent" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-yellow-400 border-4 border-black rounded-full opacity-70 rotate-12" />
      <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400 border-4 border-black rotate-45 opacity-70" />
      <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-pink-400 border-4 border-black rounded-full opacity-60" />
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-purple-400 border-4 border-black opacity-60" />
      <div className="absolute top-1/2 left-5 w-8 h-8 bg-yellow-300 border-3 border-black rotate-12" />
      <div className="absolute top-32 right-1/3 text-5xl text-yellow-300 opacity-60">✦</div>
      <div className="absolute bottom-60 left-20 text-4xl text-pink-300 opacity-50">★</div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with comic-style title */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-16 gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl sm:text-6xl md:text-7xl font-black text-white"
            style={{ textShadow: '4px 4px 0 #000, -2px -2px 0 #FFE21F' }}
          >
            ✦ {lang === 'zh' ? c.titleZh : c.titleEn} ✦
          </motion.h2>

          {/* Comic-style view toggle */}
          <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border-4 border-black shadow-[4px_4px_0_#000]">
            <button
              onClick={() => setViewMode('scroll')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-black text-sm transition-all ${
                viewMode === 'scroll'
                  ? 'bg-cyan-400 text-black border-4 border-black shadow-[3px_3px_0_#FF2E88]'
                  : 'bg-yellow-300 text-black border-4 border-transparent hover:border-black'
              }`}
            >
              <LayoutList size={18} />
              {lang === 'zh' ? c.scrollMode : c.scrollMode}
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-black text-sm transition-all ${
                viewMode === 'grid'
                  ? 'bg-cyan-400 text-black border-4 border-black shadow-[3px_3px_0_#FF2E88]'
                  : 'bg-yellow-300 text-black border-4 border-transparent hover:border-black'
              }`}
            >
              <Grid3X3 size={18} />
              {lang === 'zh' ? c.gridMode : c.gridMode}
            </button>
          </div>
        </div>

        {/* AIGC Works Section */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-4xl">★</span>
            <h3
              className="text-3xl sm:text-4xl font-black text-white"
              style={{ textShadow: '3px 3px 0 #000' }}
            >
              {lang === 'zh' ? c.aigcTitleZh : c.aigcTitleEn}
            </h3>
            <span className="text-4xl">✦</span>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === 'scroll' ? (
              <ScrollView works={aigcWorks} lang={lang} />
            ) : (
              <GridView works={aigcWorks} lang={lang} />
            )}
          </AnimatePresence>
        </div>

        {/* PPT Works Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <span className="text-4xl">✦</span>
            <h3
              className="text-3xl sm:text-4xl font-black text-white"
              style={{ textShadow: '3px 3px 0 #000' }}
            >
              {lang === 'zh' ? c.pptTitleZh : c.pptTitleEn}
            </h3>
            <span className="text-4xl">★</span>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === 'scroll' ? (
              <ScrollViewPPT works={pptWorks} lang={lang} c={c} />
            ) : (
              <GridViewPPT works={pptWorks} lang={lang} c={c} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// Scroll View for AIGC Works - Comic style cards
function ScrollView({ works, lang }: { works: WorkItem[]; lang: Language }) {
  return (
    <div className="space-y-12">
      {works.map((work, index) => (
        <motion.div
          key={work.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.3) }}
          className="relative max-w-5xl mx-auto"
        >
          {/* White comic card with black border and shadow */}
          <div className="relative bg-white rounded-3xl border-4 border-black shadow-[8px_8px_0_#000] overflow-hidden group hover:shadow-[12px_12px_0_#FF2E88] transition-shadow duration-300">
            {/* Image container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={work.cover}
                alt={work.titleZh}
                fill
                priority={index === 0}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => null}
              />
              {/* White overlay for better contrast */}
              <div className="absolute inset-0 bg-white/10" />
            </div>

            {/* Number badge - comic style */}
            <div className="absolute top-4 left-4 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-black font-black text-white text-base shadow-[3px_3px_0_#000]">
              {String(index + 1).padStart(2, '0')}
            </div>

            {/* Content section */}
            <div className="p-8 sm:p-10 bg-white">
              <h4 className="text-2xl sm:text-3xl font-black text-black mb-3 flex items-center gap-3">
                <span className="text-red-500 text-3xl">★</span>
                {lang === 'zh' ? work.titleZh : work.titleEn}
              </h4>
              <p className="text-gray-800 text-base sm:text-lg font-medium">
                {lang === 'zh' ? work.descriptionZh : work.descriptionEn}
              </p>

              {/* Yellow comic tags */}
              <div className="flex flex-wrap gap-3 mt-6">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-yellow-400 border-3 border-black rounded-full text-sm font-black text-black shadow-[2px_2px_0_#000]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative corner */}
            <div className="absolute bottom-4 right-4 text-3xl text-pink-400 opacity-50">✦</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Grid View for AIGC Works - Comic style with rotation
function GridView({ works, lang }: { works: WorkItem[]; lang: Language }) {
  const rotations = [
    'rotate-[-1.5deg]',
    'rotate-[1deg]',
    'rotate-[-0.5deg]',
    'rotate-[1.2deg]',
    'rotate-[-1deg]',
    'rotate-[0.8deg]',
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {works.map((work, index) => (
        <motion.div
          key={work.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(index * 0.04, 0.4) }}
          whileHover={{ y: -10, rotate: 0 }}
          className={`group ${rotations[index % rotations.length]} hover:rotate-0 transition-transform duration-300`}
        >
          {/* White comic card */}
          <div className="bg-white rounded-2xl border-4 border-black shadow-[6px_6px_0_#000] overflow-hidden group-hover:shadow-[8px_8px_0_#FF2E88] transition-all duration-300">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src={work.cover}
                alt={work.titleZh}
                fill
                priority={index === 0}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => null}
              />
              <div className="absolute top-3 left-3 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-3 border-black font-black text-white text-xs shadow-[2px_2px_0_#000]">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
            <div className="p-5 bg-white">
              <h4 className="text-lg font-black text-black mb-2 flex items-center gap-2">
                <span className="text-red-500">★</span>
                {lang === 'zh' ? work.titleZh : work.titleEn}
              </h4>
              <p className="text-gray-700 text-sm mb-4 font-medium line-clamp-2">
                {lang === 'zh' ? work.descriptionZh : work.descriptionEn}
              </p>
              <div className="flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-yellow-400 border-2 border-black rounded-full text-xs font-black text-black shadow-[1px_1px_0_#000]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Scroll View for PPT Works
function ScrollViewPPT({
  works,
  lang,
  c,
}: {
  works: PptItem[];
  lang: Language;
  c: { viewPreview: string; downloadPdf: string };
}) {
  return (
    <div className="space-y-12">
      {works.map((work, index) => (
        <motion.div
          key={work.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* White comic card for PPT */}
          <div className="bg-white rounded-3xl border-4 border-black shadow-[8px_8px_0_#000] overflow-hidden group hover:shadow-[12px_12px_0_#06D6E8] transition-shadow duration-300">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={work.cover}
                alt={work.titleZh}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => null}
              />
              <div className="absolute inset-0 bg-white/10" />
              {/* PPT badge */}
              <div className="absolute top-4 left-4 px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full border-4 border-black font-black text-black text-base shadow-[3px_3px_0_#000]">
                PPT
              </div>
            </div>

            <div className="p-8 sm:p-10 bg-white">
              <h4 className="text-2xl sm:text-3xl font-black text-black mb-3 flex items-center gap-3">
                <span className="text-yellow-500 text-3xl">★</span>
                {lang === 'zh' ? work.titleZh : work.titleEn}
              </h4>
              <p className="text-gray-800 text-base sm:text-lg mb-6 font-medium">
                {lang === 'zh' ? work.descriptionZh : work.descriptionEn}
              </p>

              {/* Comic-style buttons */}
              <div className="flex flex-wrap gap-4">
                <motion.button
                  className="flex items-center gap-2 px-7 py-4 bg-cyan-400 border-4 border-black rounded-xl font-black text-black text-base shadow-[4px_4px_0_#000] hover:shadow-[6px_6px_0_#000] transition-all"
                  whileHover={{ scale: 1.05, rotate: [-1, 1, 0] }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-red-500">★</span>
                  {c.viewPreview}
                </motion.button>
                <motion.a
                  href={work.pdfUrl}
                  download
                  className="flex items-center gap-2 px-7 py-4 bg-yellow-400 border-4 border-black rounded-xl font-black text-black text-base shadow-[4px_4px_0_#000] hover:shadow-[6px_6px_0_#000] transition-all"
                  whileHover={{ scale: 1.05, rotate: [-1, 1, 0] }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download size={20} />
                  {c.downloadPdf}
                  <span className="text-purple-500">✦</span>
                </motion.a>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 text-3xl text-cyan-400 opacity-50">★</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Grid View for PPT Works
function GridViewPPT({
  works,
  lang,
  c,
}: {
  works: PptItem[];
  lang: Language;
  c: { viewPreview: string; downloadPdf: string };
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-4xl">
      {works.map((work, index) => (
        <motion.div
          key={work.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -8 }}
          className="bg-white rounded-2xl border-4 border-black shadow-[6px_6px_0_#000] overflow-hidden group hover:shadow-[10px_10px_0_#FF2E88] transition-all duration-300"
        >
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={work.cover}
              alt={work.titleZh}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => null}
            />
            <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full border-3 border-black font-black text-black text-sm shadow-[2px_2px_0_#000]">
              PPT
            </div>
          </div>

          <div className="p-6 bg-white">
            <h4 className="text-xl font-black text-black mb-3 flex items-center gap-2">
              <span className="text-yellow-500">★</span>
              {lang === 'zh' ? work.titleZh : work.titleEn}
            </h4>
            <p className="text-gray-700 text-sm mb-5 font-medium">
              {lang === 'zh' ? work.descriptionZh : work.descriptionEn}
            </p>

            <div className="flex gap-3 flex-wrap">
              <motion.button
                className="flex items-center gap-2 px-5 py-3 bg-cyan-400 border-3 border-black rounded-lg font-bold text-black text-sm shadow-[3px_3px_0_#000] hover:shadow-[4px_4px_0_#000] transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-red-500">★</span>
                {c.viewPreview}
              </motion.button>
              <motion.a
                href={work.pdfUrl}
                download
                className="flex items-center gap-2 px-5 py-3 bg-yellow-400 border-3 border-black rounded-lg font-bold text-black text-sm shadow-[3px_3px_0_#000] hover:shadow-[4px_4px_0_#000] transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={16} />
                {c.downloadPdf}
              </motion.a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}