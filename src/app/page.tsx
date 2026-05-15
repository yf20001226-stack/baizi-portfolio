'use client';

import { useState } from 'react';
import { type Language } from '@/data/content';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Works from '@/components/Works';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const [lang, setLang] = useState<Language>('zh');

  return (
    <main className="flex flex-col flex-1">
      <Navbar lang={lang} onLangChange={setLang} />
      <Hero lang={lang} />
      <About lang={lang} />
      <Works lang={lang} />
      <Contact lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}