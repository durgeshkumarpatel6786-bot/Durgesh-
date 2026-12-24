import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/speaker';
import { GUIDES } from '../data/guides';
import { TOOL_MAP } from '../data/tools';
import { buildPath } from '../utils/audioLogic';

interface GuideDetailPageProps {
  slug: string;
  onNavigate: (route: RoutePath) => void;
}

export const GuideDetailPage: React.FC<GuideDetailPageProps> = ({ slug, onNavigate }) => {
  const guide = GUIDES.find((g) => g.slug === slug) ?? GUIDES[0];
  const relatedTool = TOOL_MAP[guide.relatedToolSlug];
  const moreGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 2);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 lg:py-16 animate-enter">
      <a
        href="/guides"
        onClick={(e) => {
          e.preventDefault();
          onNavigate({ page: 'guides' });
        }}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#0B57D0] dark:hover:text-[#60A5FA] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All troubleshooting guides</span>
      </a>

      <header>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {guide.category} · {guide.readTime} · Updated {guide.publishedDate}
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-3 leading-tight"
          style={{ textWrap: 'balance' }}
        >
          {guide.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {guide.excerpt}
        </p>
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          By {guide.author}
        </p>
      </header>

      {guide.image && (
        <div className="mt-8 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-[16/10] bg-slate-100 dark:bg-slate-900">
          <img
            src={guide.image}
            alt={guide.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Key Takeaway (clean hairline box, no thick left bar) */}
      <div className="mt-8 p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/70">
        <p className="text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA] mb-1">
          Key takeaway
        </p>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
          {guide.keyTakeaway}
        </p>
      </div>

      {/* Long-form structured body */}
      <div className="mt-10 space-y-9">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p
                key={p}
                className="text-[15px] sm:text-base leading-[1.75] text-slate-700 dark:text-slate-300"
              >
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 pl-5 list-disc text-[15px] sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Direct tool call to action */}
      {relatedTool && (
        <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA]">
              Recommended tool
            </p>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {relatedTool.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-md">
              {relatedTool.summary}
            </p>
          </div>
          <a
            href={buildPath({ page: 'tool', slug: relatedTool.slug })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'tool', slug: relatedTool.slug });
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl whitespace-nowrap shrink-0"
          >
            <span>Open tool</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}

      {/* Further reading */}
      <section className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-5">
          Continue reading
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {moreGuides.map((g) => (
            <a
              key={g.slug}
              href={buildPath({ page: 'guide', slug: g.slug })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'guide', slug: g.slug });
              }}
              className="p-5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/40 transition-colors"
            >
              <p className="text-xs text-slate-500">{g.category} · {g.readTime}</p>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1.5 leading-snug">
                {g.title}
              </h3>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
};
