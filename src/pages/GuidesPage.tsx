import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/speaker';
import { GUIDES } from '../data/guides';
import { buildPath } from '../utils/audioLogic';

interface GuidesPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({ onNavigate }) => {
  const categories = ['All', ...Array.from(new Set(GUIDES.map((g) => g.category)))];
  const [selected, setSelected] = useState('All');

  const visible = selected === 'All' ? GUIDES : GUIDES.filter((g) => g.category === selected);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-enter">
      <div className="mb-10">
        <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
          Editorial Library
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Speaker care & water damage guides
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
          Practical, original articles explaining how acoustic cleaning works, emergency drying
          checklists, dust removal best practices, and how to spot hardware defects.
        </p>

        <div className="mt-6 inline-flex flex-wrap gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selected === cat
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((guide) => (
          <a
            key={guide.slug}
            href={buildPath({ page: 'guide', slug: guide.slug })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'guide', slug: guide.slug });
            }}
            className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/50 transition-colors"
          >
            {guide.image && (
              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            )}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {guide.category} · {guide.readTime} · {guide.publishedDate}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-2 leading-snug group-hover:text-[#0B57D0] dark:group-hover:text-[#60A5FA]">
                  {guide.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                  {guide.excerpt}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
                Read article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
