import React, { useState } from 'react';
import type { FaqItem, RoutePath } from '../types/speaker';
import { FAQS } from '../data/faqs';
import { FaqAccordion } from '../components/FaqAccordion';

interface FaqPageProps {
  onNavigate: (route: RoutePath) => void;
}

const CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'Water Eject',
  'Safety & Devices',
  'Dust & Audio',
  'Using This Site',
];

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [selected, setSelected] = useState<'All' | FaqItem['category']>('All');
  const filtered = selected === 'All' ? FAQS : FAQS.filter((f) => f.category === selected);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-enter">
      <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
        Help Center
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        Frequently asked questions
      </h1>
      <p className="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
        Practical answers about how 165 Hz water ejection works, keeping devices safe, fixing
        browser audio quirks, and privacy protections.
      </p>

      <div className="mt-7 mb-8 inline-flex flex-wrap gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
        {CATEGORIES.map((cat) => (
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

      <FaqAccordion items={filtered} defaultOpenId={filtered[0]?.id} />

      <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Still need help with your speaker?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Send us a question about your device model or browser audio setup.
          </p>
        </div>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'contact' });
          }}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl whitespace-nowrap shrink-0"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};
