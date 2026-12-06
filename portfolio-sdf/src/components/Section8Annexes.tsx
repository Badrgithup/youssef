import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle,
  ExternalLink,
  HelpCircle,
  RotateCcw,
  Search,
  Terminal,
  XCircle,
} from 'lucide-react';
import { SectionShell } from './SectionShell';
import { QUIZ_QUESTIONS } from '../content/quiz';
import { GLOSSARY_ENTRIES } from '../content/glossary';
import { IEEE_REFERENCES, USEFUL_LINKS } from '../content/references';

export const Section8Annexes: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [glossaryCat, setGlossaryCat] = useState<string>('Toutes');

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(() => {
    return QUIZ_QUESTIONS.reduce((acc, q) => {
      return answers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [answers]);

  const categories = ['Toutes', 'FMDS & Survie', 'PHM & IA', 'Stratégie & Normes', 'Lean & GMAO'];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchCat = glossaryCat === 'Toutes' || entry.category === glossaryCat;
      const matchText =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [glossaryQuery, glossaryCat]);

  return (
    <SectionShell
      id="sec-8"
      number="08"
      title="Annexes, Quiz Interactif & Bibliographie IEEE"
      subtitle="Auto-évaluation en 10 questions, glossaire technique filtrable, références IEEE et démonstrateur CLI"
      icon={<BookMarked className="w-5 h-5" />}
    >
      {/* 1. Interactive Quiz */}
      <div className="mb-10 rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 bg-navy text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-base">
                1. Quiz Interactif SdF, Maintenance 4.0 &amp; PHM ({QUIZ_QUESTIONS.length} Questions)
              </h3>
              <p className="text-xs text-slate-300">
                Cliquez sur une réponse pour obtenir la correction immédiate et son explication
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-sm font-bold">
              Score :{' '}
              <span className="text-cyan-400 font-mono">
                {score} / {QUIZ_QUESTIONS.length}
              </span>{' '}
              <span className="text-xs font-normal text-slate-400">
                ({answeredCount} rép.)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="no-print print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Recommencer le Quiz
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {QUIZ_QUESTIONS.map((q) => {
            const selected = answers[q.id];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 print-break-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                    Question {q.id} • {q.category}
                  </span>
                  {isAnswered && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5" /> Bonne réponse
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> Réponse incorrecte
                        </>
                      )}
                    </span>
                  )}
                </div>

                <p className="font-semibold text-slate-900 text-sm sm:text-base mb-3">
                  {q.question}
                </p>

                <div className="no-print print:hidden grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const isThisSelected = selected === idx;
                    const isThisCorrect = idx === q.correctIndex;

                    let btnStyle =
                      'bg-white border-slate-200 hover:border-cyan-400 text-slate-700';
                    if (isAnswered) {
                      if (isThisCorrect) {
                        btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                      } else if (isThisSelected) {
                        btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                      } else {
                        btnStyle = 'bg-white/60 border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${btnStyle}`}
                      >
                        <span className="font-mono font-bold mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {/* Version imprimable propre des choix + corrigé */}
                <div className="print-only text-xs text-slate-700 space-y-1">
                  {q.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className={idx === q.correctIndex ? 'font-bold text-emerald-800' : ''}
                    >
                      <span className="font-mono mr-1.5">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                      {idx === q.correctIndex ? ' ✓' : ''}
                    </div>
                  ))}
                  <div className="mt-1.5 pt-1 border-t border-slate-200 text-slate-700">
                    <strong>Explication : </strong>
                    {q.explanation}
                  </div>
                </div>

                {isAnswered && (
                  <div className="no-print print:hidden mt-3 p-3 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <strong className="text-slate-900">Explication : </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Searchable Glossary */}
      <div className="mb-10 rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">
              2. Méthodes &amp; Glossaire Technique Filtrable ({filteredGlossary.length} /{' '}
              {GLOSSARY_ENTRIES.length} termes)
            </h3>
            <p className="text-xs text-slate-500">
              Recherche instantanée par mot-clé ou par domaine technique
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Filtrer (ex: Weibull, SOH, GMAO...)"
                className="pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-cyan-500 w-64"
                aria-label="Rechercher dans le glossaire"
              />
            </div>
            <select
              value={glossaryCat}
              onChange={(e) => setGlossaryCat(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-cyan-500"
              aria-label="Filtrer par catégorie"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredGlossary.map((item) => (
            <div
              key={item.term}
              className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 print-break-avoid"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-slate-900 text-sm">{item.term}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 whitespace-nowrap">
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
        {filteredGlossary.length === 0 && (
          <p className="text-sm text-slate-500 py-6 text-center">
            Aucun terme ne correspond à « {glossaryQuery} ».
          </p>
        )}
      </div>

      {/* 3. IEEE Bibliography */}
      <div className="mb-8 rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
        <h3 className="font-bold text-slate-900 text-lg mb-3">
          3. Références Bibliographiques (Style IEEE)
        </h3>
        <ol className="space-y-2 text-xs sm:text-sm text-slate-700">
          {IEEE_REFERENCES.map((ref) => (
            <li key={ref.num} className="flex gap-2.5 leading-relaxed">
              <span className="font-mono font-bold text-cyan-700 shrink-0">[{ref.num}]</span>
              <span>{ref.citation}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* 4. Useful Links, Media Credits & CLI Demo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <h3 className="font-bold text-slate-900 text-base mb-3">
            4. Liens Utiles &amp; Crédits Multimédias
          </h3>
          <div className="space-y-2.5">
            {USEFUL_LINKS.map((lnk) => (
              <a
                key={lnk.title}
                href={lnk.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start justify-between gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-cyan-400 transition group"
              >
                <div>
                  <div className="font-semibold text-sm text-slate-900 group-hover:text-cyan-700">
                    {lnk.title}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">{lnk.desc}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 text-white p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-emerald-300 font-bold text-base mb-2">
            <Terminal className="w-5 h-5" />
            <h3>Démonstrateur CLI d’Inférence Temps Réel (Soutenance)</h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
            Le script autonome <span className="font-mono text-cyan-300">demo_inference.py</span>{' '}
            charge les modèles entraînés (
            <span className="font-mono text-xs">
              battery_lstm_attention.keras, battery_xgb.json, battery_preprocess.pkl
            </span>
            ), extrait l’embedding 32D <span className="font-mono text-xs">bat_bottleneck</span>, le
            fusionne aux 18 statistiques de fenêtre et prédit le RUL en direct :
          </p>
          <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto">
{`# Exécution dans un environnement Python (3.10–3.12) avec TF & XGBoost
python demo_inference.py
python demo_inference.py --csv chemin/vers/cycles_batterie.csv`}
          </pre>
        </div>
      </div>
    </SectionShell>
  );
};
