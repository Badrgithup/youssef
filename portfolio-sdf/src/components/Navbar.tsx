import React, { useState } from 'react';
import { Menu, Printer, ShieldCheck, X } from 'lucide-react';

export interface NavItem {
  id: string;
  short: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'sec-1', short: '1. Généralités', label: '1. Généralités Maintenance' },
  { id: 'sec-2', short: '2. Maint. 4.0', label: '2. Maintenance & GMAO 4.0' },
  { id: 'sec-3', short: '3. Lean', label: '3. Lean Maintenance' },
  { id: 'sec-4', short: '4. PdM', label: '4. Capteurs & PdM' },
  { id: 'sec-5', short: '5. PHM & Data', label: '5. Pronostic PHM & Résultats' },
  { id: 'sec-6', short: '6. ISO 50001', label: '6. Management Énergie' },
  { id: 'sec-7', short: '7. Conclusion', label: '7. Conclusion & Perspectives' },
  { id: 'sec-8', short: '8. Annexes', label: '8. Quiz, Glossaire & Réf.' },
];

interface NavbarProps {
  activeId: string;
  onPrint: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeId, onPrint }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handlePrintClick = () => {
    setDrawerOpen(false);
    onPrint();
  };

  return (
    <header className="no-print print:hidden sticky top-0 z-50 bg-navy/95 backdrop-blur-md border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/25 transition">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm tracking-tight text-white">
              Portfolio SdF &amp; Maint. 4.0
            </div>
            <div className="text-[11px] text-cyan-300/90 font-medium">ENSIT • Prof. F. Ben Hmida</div>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-1" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {item.short}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrintClick}
            className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm transition shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Exporter en PDF / Imprimer</span>
            <span className="sm:hidden">PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
            aria-label="Ouvrir le menu de navigation"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="xl:hidden print:hidden bg-slate-900 border-t border-slate-800 px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setDrawerOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={handlePrintClick}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition"
          >
            <Printer className="w-4 h-4" />
            Exporter en PDF / Imprimer
          </button>
        </div>
      )}
    </header>
  );
};
