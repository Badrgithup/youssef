import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Section1Generalites } from './components/Section1Generalites';
import { Section2Maintenance40 } from './components/Section2Maintenance40';
import { Section3Lean } from './components/Section3Lean';
import { Section4PdM } from './components/Section4PdM';
import { Section5Dashboard } from './components/Section5Dashboard';
import { Section6ISO50001 } from './components/Section6ISO50001';
import { Section7Conclusion } from './components/Section7Conclusion';
import { Section8Annexes } from './components/Section8Annexes';

export function App(): React.ReactElement {
  const [activeId, setActiveId] = useState<string>('sec-1');
  const [isPrintMode, setIsPrintMode] = useState<boolean>(false);
  const printTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onBeforePrint = () => setIsPrintMode(true);
    const onAfterPrint = () => setIsPrintMode(false);

    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);

    return () => {
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
      if (printTimerRef.current !== null) window.clearTimeout(printTimerRef.current);
      if (fallbackTimerRef.current !== null) window.clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  const handlePrint = useCallback(() => {
    if (printTimerRef.current !== null) window.clearTimeout(printTimerRef.current);
    if (fallbackTimerRef.current !== null) window.clearTimeout(fallbackTimerRef.current);

    setIsPrintMode(true);

    printTimerRef.current = window.setTimeout(() => {
      window.print();
      // Fallback si le navigateur ne déclenche pas afterprint immédiatement
      fallbackTimerRef.current = window.setTimeout(() => {
        setIsPrintMode(false);
      }, 1500);
    }, 450);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 print:block print:min-h-0 print:h-auto print:bg-white">
      <Navbar activeId={activeId} onPrint={handlePrint} />
      <main className="flex-1 print:block print:h-auto print:overflow-visible">
        <Hero />
        <Section1Generalites />
        <Section2Maintenance40 />
        <Section3Lean />
        <Section4PdM />
        <Section5Dashboard isPrintMode={isPrintMode} />
        <Section6ISO50001 />
        <Section7Conclusion />
        <Section8Annexes />
      </main>
      <footer className="bg-navy text-slate-400 text-xs py-6 border-t border-slate-800 print:bg-slate-900 print:text-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <span>
            Portfolio Numérique — Module Sûreté de Fonctionnement (SdF) et Maintenance • ENSIT
          </span>
          <span>Encadrant : Prof. Fayçal Ben Hmida • Données expérimentales réelles Kaggle</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
