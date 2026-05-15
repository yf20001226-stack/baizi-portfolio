'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { type WorkItem } from '@/data/content';

interface WorkCardProps {
  work: WorkItem;
  index: number;
}

export default function WorkCard({ work, index }: WorkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, rotate: [-1, 1, 0] }}
      className="group bg-white border-4 border-black rounded-2xl overflow-hidden shadow-[6px_6px_0_#FF6B6B] hover:shadow-[10px_10px_0_#4ECDC4] transition-all"
    >
      <div className="aspect-video bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 relative overflow-hidden">
        <Image
          src={work.cover}
          alt={work.titleZh}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={() => null}
        />
        <div className="absolute top-3 right-3 text-2xl">✦</div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-black text-black mb-2 flex items-center gap-2">
          <span className="text-red-500">★</span>
          {work.titleZh}
        </h3>
        <p className="text-base text-slate-600 mb-4 font-medium">{work.descriptionZh}</p>
        <div className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-yellow-400 border-2 border-black rounded-lg text-sm font-bold text-black shadow-[2px_2px_0_#1A1A1A]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}