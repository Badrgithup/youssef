import React from 'react';

interface SectionShellProps {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const SectionShell: React.FC<SectionShellProps> = ({
  id,
  number,
  title,
  subtitle,
  icon,
  children,
}) => {
  return (
    <section
      id={id}
      className="py-10 sm:py-14 border-b border-slate-200/80 last:border-b-0 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-7">
          <div className="inline-flex items-center gap-2.5 self-start">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-navy text-cyan-400 font-bold text-sm shadow-sm">
              {number}
            </span>
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-700">
              {icon}
            </span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-0.5">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
};
