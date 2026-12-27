import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import type { RoutePath, ToolSlug } from '../types/speaker';
import { TOOL_MAP, TOOLS } from '../data/tools';
import { GUIDES } from '../data/guides';
import { buildPath } from '../utils/audioLogic';
import { WaterEjectTool } from '../components/tools/WaterEjectTool';
import { DustCleanerTool } from '../components/tools/DustCleanerTool';
import { StereoTestTool } from '../components/tools/StereoTestTool';
import { ToneGeneratorTool } from '../components/tools/ToneGeneratorTool';
import { BassTestTool } from '../components/tools/BassTestTool';
import { SpeakerCheckTool } from '../components/tools/SpeakerCheckTool';
import { HeadphoneTestTool } from '../components/tools/HeadphoneTestTool';
import { MicTestTool } from '../components/tools/MicTestTool';
import { HearingTestTool } from '../components/tools/HearingTestTool';

interface ToolDetailPageProps {
  slug: ToolSlug;
  theme: 'light' | 'dark';
  onNavigate: (route: RoutePath) => void;
  onSessionComplete: (toolName: string, detail: string, durationSec: number) => void;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({
  slug,
  theme,
  onNavigate,
  onSessionComplete,
}) => {
  const tool = TOOL_MAP[slug] ?? TOOLS[0];
  const otherTools = TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 3);
  const relatedGuide = GUIDES.find((g) => g.relatedToolSlug === tool.slug) ?? GUIDES[0];

  const renderToolWidget = () => {
    switch (tool.slug) {
      case 'water-eject':
        return (
          <WaterEjectTool
            theme={theme}
            onSessionComplete={(detail, sec) => onSessionComplete(tool.name, detail, sec)}
          />
        );
      case 'dust-cleaner':
        return (
          <DustCleanerTool
            theme={theme}
            onSessionComplete={(detail, sec) => onSessionComplete(tool.name, detail, sec)}
          />
        );
      case 'stereo-test':
        return (
          <StereoTestTool
            theme={theme}
            onSessionComplete={(detail, sec) => onSessionComplete(tool.name, detail, sec)}
          />
        );
      case 'tone-generator':
        return <ToneGeneratorTool theme={theme} />;
      case 'bass-test':
        return <BassTestTool theme={theme} />;
      case 'speaker-test':
        return <SpeakerCheckTool theme={theme} />;
      case 'headphone-test':
        return <HeadphoneTestTool theme={theme} />;
      case 'mic-test':
        return <MicTestTool theme={theme} />;
      case 'hearing-test':
        return <HearingTestTool theme={theme} />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 lg:py-14 animate-enter">
      <a
        href="/tools"
        onClick={(e) => {
          e.preventDefault();
          onNavigate({ page: 'tools' });
        }}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#0B57D0] dark:hover:text-[#60A5FA] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All speaker tools</span>
      </a>

      <div className="mb-8">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 capitalize">
          {tool.category} · {tool.frequencyRange} · Best for {tool.idealFor}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
          {tool.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
          {tool.summary}
        </p>
      </div>

      {/* Live interactive tool widget */}
      {renderToolWidget()}

      {/* Substantial supporting guidance & safety tips for AdSense quality */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <section className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
            Step-by-step instructions
          </h2>
          <ol className="space-y-3">
            {tool.steps.map((step, idx) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA] mt-0.5 shrink-0">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
              Safety & accuracy tips
            </h2>
            <ul className="space-y-3">
              {tool.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <Info className="w-4 h-4 mt-0.5 shrink-0 text-[#0B57D0] dark:text-[#60A5FA]" />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={buildPath({ page: 'guide', slug: relatedGuide.slug })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'guide', slug: relatedGuide.slug });
            }}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/50 transition-colors"
          >
            <div>
              <p className="text-[11px] font-medium text-slate-500">Recommended guide</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {relatedGuide.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 text-[#0B57D0] dark:text-[#60A5FA]" />
          </a>
        </section>
      </div>

      {/* Rich Acoustic Science & Diagnostic Value Section */}
      <section className="mt-12 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-5">
        <div>
          <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-1.5">
            How it works · Acoustic principles
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tool.scienceTitle}
          </h2>
        </div>
        <div className="space-y-4 text-[15px] leading-[1.75] text-slate-700 dark:text-slate-300">
          {tool.scienceParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Diagnostic Symptom Matrix */}
      <section className="mt-10">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          What your test results mean
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-900/50">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Observed Symptom</th>
                <th className="py-3.5 px-4 font-semibold">Likely Cause</th>
                <th className="py-3.5 px-4 font-semibold">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {tool.diagnostics.map((row) => (
                <tr key={row.symptom} className="align-top">
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    {row.symptom}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{row.cause}</td>
                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tool-Specific Questions */}
      <section className="mt-10">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          Common questions about {tool.shortName}
        </h2>
        <div className="space-y-3">
          {tool.faqs.map((item) => (
            <div
              key={item.question}
              className="p-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800"
            >
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {item.question}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Continue checking with related tools */}
      <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-5">
          Try a complementary tool
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherTools.map((other) => (
            <a
              key={other.slug}
              href={buildPath({ page: 'tool', slug: other.slug })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'tool', slug: other.slug });
              }}
              className="group p-5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/50 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B57D0] dark:text-[#60A5FA]" />
                <span className="capitalize">{other.category}</span>
              </div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-2 group-hover:text-[#0B57D0] dark:group-hover:text-[#60A5FA]">
                {other.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                {other.summary}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
