import React, { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import type { RoutePath, SessionRecord, ToolCategory } from '../types/speaker';
import { TOOLS } from '../data/tools';
import { buildPath, formatDuration } from '../utils/audioLogic';

interface ToolsPageProps {
  history: SessionRecord[];
  onClearHistory: () => void;
  onNavigate: (route: RoutePath) => void;
}

export const ToolsPage: React.FC<ToolsPageProps> = ({
  history,
  onClearHistory,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | ToolCategory>('all');
  const visible = filter === 'all' ? TOOLS : TOOLS.filter((t) => t.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
            Tools Directory
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            All speaker cleaning & diagnostic tools
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Every utility runs directly inside your browser using the Web Audio API. Choose a tool
            below to eject moisture, loosen lint, verify stereo channels, or test your microphone.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter tool category"
          className="inline-flex flex-wrap gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start"
        >
          {(
            [
              { id: 'all', label: 'All (9)' },
              { id: 'cleaning', label: 'Cleaning' },
              { id: 'testing', label: 'Testing' },
              { id: 'diagnostics', label: 'Diagnostics' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((tool) => (
          <a
            key={tool.slug}
            href={buildPath({ page: 'tool', slug: tool.slug })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'tool', slug: tool.slug });
            }}
            className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/50 dark:hover:border-[#60A5FA]/50 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="capitalize">{tool.category}</span>
                <span className="font-mono tabular-nums">{tool.frequencyRange}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-3 group-hover:text-[#0B57D0] dark:group-hover:text-[#60A5FA] transition-colors">
                {tool.name}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                {tool.summary}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                Best for: {tool.idealFor}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
              <span>Launch tool</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </a>
        ))}
      </div>

      {/* Quick Symptom-to-Tool Selector */}
      <section className="mt-14 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Not sure which tool to run first?
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
          Match what happened to your device with the right acoustic test below for faster, safer
          troubleshooting.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-sm">
          {[
            {
              problem: 'Dropped in water, rain, or shower steam',
              solution: 'Start with Water Eject Sound (165 Hz), then verify clarity with Speaker Check.',
              slug: 'water-eject' as const,
            },
            {
              problem: 'Phone call earpiece sounds quiet or dusty',
              solution: 'Run Dust & Lint Cleaner pointing downward, then brush outside gently dry.',
              slug: 'dust-cleaner' as const,
            },
            {
              problem: 'One earbud or laptop side sounds quieter',
              solution: 'Use Stereo Left & Right Test or Headphone Tester to isolate mesh or balance.',
              slug: 'stereo-test' as const,
            },
            {
              problem: 'Callers say your voice sounds muffled or distant',
              solution: 'Check live decibels and local playback using the Microphone Input Tester.',
              slug: 'mic-test' as const,
            },
          ].map((item) => (
            <a
              key={item.problem}
              href={buildPath({ page: 'tool', slug: item.slug })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'tool', slug: item.slug });
              }}
              className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/50 transition-colors"
            >
              <p className="font-semibold text-slate-900 dark:text-white">{item.problem}</p>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {item.solution}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Recent Local Session History */}
      <section className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Recent cleaning & test sessions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Stored privately in your browser only.
            </p>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear history
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 p-6 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
            No completed cycles yet. Run Water Eject, Dust Cleaner, or Stereo Test to log a session
            here.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-3 px-4 font-semibold">Tool</th>
                  <th className="py-3 px-4 font-semibold">Mode / Detail</th>
                  <th className="py-3 px-4 font-semibold">Duration</th>
                  <th className="py-3 px-4 font-semibold">Completed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {history.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                      {item.toolName}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{item.detail}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      {formatDuration(item.durationSec)}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">
                      {new Date(item.completedAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
