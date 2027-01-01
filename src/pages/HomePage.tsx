import React, { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { RoutePath, ToolCategory } from '../types/speaker';
import { TOOLS } from '../data/tools';
import { GUIDES } from '../data/guides';
import { FAQS } from '../data/faqs';
import { buildPath } from '../utils/audioLogic';
import { WaterEjectTool } from '../components/tools/WaterEjectTool';
import { FaqAccordion } from '../components/FaqAccordion';

interface HomePageProps {
  theme: 'light' | 'dark';
  onNavigate: (route: RoutePath) => void;
  onSessionComplete: (toolName: string, detail: string, durationSec: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  theme,
  onNavigate,
  onSessionComplete,
}) => {
  const [filter, setFilter] = useState<'all' | ToolCategory>('all');
  const [heroImgError, setHeroImgError] = useState(false);

  const visibleTools =
    filter === 'all' ? TOOLS : TOOLS.filter((tool) => tool.category === filter);

  const handleLink = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="animate-enter">
      {/* Hero Section with Interactive Water Eject Studio */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-14 lg:pt-8 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
            <div>
              <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
                Free browser audio utilities · iPhone, Android, laptop & smartwatch
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-[clamp(1.9rem,3.3vw,2.95rem)] leading-[1.09]"
                style={{ textWrap: 'balance' }}
              >
                Eject trapped water and fix muffled speakers in seconds.
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                Play calibrated 165 Hz acoustic waves to push droplets out of your speaker grille,
                sweep loose pocket lint away, and verify audio clarity with nine precision testing
                tools—no downloads or uploads required.
              </p>
            </div>

            <WaterEjectTool
              theme={theme}
              compact
              onSessionComplete={(detail, durationSec) =>
                onSessionComplete('Water Eject Sound', detail, durationSec)
              }
            />
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[260px] lg:min-h-0 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_acoustic_water_1798127235994.jpg"
                  alt="Water droplets vibrating away from a matte titanium smartphone speaker grille"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-900 dark:to-blue-950/40">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    165 Hz acoustic vibration clears liquid droplets from micro-mesh speaker grilles.
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent pt-14 p-5 sm:p-6">
                <p className="font-mono tabular-nums text-xs font-semibold text-blue-100">
                  Acoustic Excursion Principle
                </p>
                <p className="text-sm font-medium text-white mt-1 leading-snug">
                  Repeated low-frequency diaphragm pulses break water surface tension safely inside
                  modern hydrophobic grilles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Editorial Numbered Strip */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                How to clear your speaker safely
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl">
                Follow these three quick steps before assuming your speaker needs repair.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="font-mono tabular-nums text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
                01. Prepare the device
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-2">
                Disconnect Bluetooth and raise volume
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                Turn off Silent mode, unplug headphones, and set media volume between 80% and 100%
                so sound vibrates the wet or dusty internal speaker directly.
              </p>
            </div>

            <div>
              <p className="font-mono tabular-nums text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
                02. Angle downward and run cycle
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-2">
                Let gravity finish the ejection
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                Hold the phone with the speaker grille angled down over a dry cloth while running
                Standard 165 Hz or Deep Clean. Blot emerging droplets gently.
              </p>
            </div>

            <div>
              <p className="font-mono tabular-nums text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
                03. Verify audio clarity
              </p>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-2">
                Run stereo and chime checks
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                Confirm both left and right channels sound balanced with our Stereo Test or
                Speaker Check before plugging your device back into a charger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Suite of 9 Audio Tools */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Complete speaker & audio toolkit
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl">
              Nine dedicated browser tools for ejecting water, loosening dust, checking stereo
              balance, testing bass, and inspecting microphones.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter speaker tools"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start"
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
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleTools.map((tool) => (
            <a
              key={tool.slug}
              href={buildPath({ page: 'tool', slug: tool.slug })}
              onClick={(e) => handleLink(e, { page: 'tool', slug: tool.slug })}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/50 dark:hover:border-[#60A5FA]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="capitalize">{tool.category}</span>
                  <span className="font-mono tabular-nums">{tool.frequencyRange}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-3 group-hover:text-[#0B57D0] dark:group-hover:text-[#60A5FA] transition-colors">
                  {tool.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                  {tool.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
                <span>Open tool</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Safe vs Unsafe Quick Comparison */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            What to do — and what to avoid — with wet speakers
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Most permanent speaker damage after water exposure happens from improper drying
            shortcuts rather than the water itself.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-semibold text-emerald-800 dark:text-emerald-300 mb-4">
                Recommended safe steps
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {[
                  'Remove protective cases and wipe the outer frame dry with a microfiber cloth.',
                  'Play short 30-second 165 Hz water-eject cycles pointing the grille downward.',
                  'Place the device in a cool, ventilated room with gentle moving air before charging.',
                  'Use a soft, dry bristle brush to sweep away loosened surface dust gently.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-red-800 dark:text-red-300 mb-4">
                Shortcuts to avoid
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {[
                  'Do not bury the phone in uncooked rice — starch dust clogs ports and mesh.',
                  'Do not use hair dryers, ovens, or heat guns that warp waterproof adhesives.',
                  'Do not poke needles, pins, or compressed air nozzles into the speaker holes.',
                  'Do not plug in a wired charger until both speaker and port are completely dry.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <X className="w-4 h-4 mt-0.5 shrink-0 text-red-600 dark:text-red-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Device Compatibility & Frequency Reference */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
              Device compatibility & acoustic reference
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Recommended settings by device type
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Different speaker enclosures resonate at slightly different frequencies. Use this
              quick reference to pick the safest volume, angle, and frequency mode for your device.
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Device</th>
                  <th className="py-3.5 px-4 font-semibold">Best Cleaning Mode</th>
                  <th className="py-3.5 px-4 font-semibold">Recommended Volume</th>
                  <th className="py-3.5 px-4 font-semibold">Key Placement Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    iPhone & Android Phones
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs">Standard 165 Hz / Deep Clean</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-xs">85 – 100% (Max Boost)</td>
                  <td className="py-3.5 px-4">
                    Turn off Silent switch, remove case, tilt bottom grille down over tissue.
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    Smartwatches & Trackers
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs">Gentle 195 Hz</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-xs">70 – 85%</td>
                  <td className="py-3.5 px-4">
                    Point watch speaker vent downward; wipe mist after every 25s burst.
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    Tablets & Laptops
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs">Dust Sweep / Standard</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-xs">65 – 85%</td>
                  <td className="py-3.5 px-4">
                    Only run after liquid spills are fully powered down and externally dry.
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    Bluetooth Earbuds & AirPods
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs">Gentle / Headphone Test</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-xs">45 – 65% (Out of ears)</td>
                  <td className="py-3.5 px-4">
                    Always remove buds from ears before ejecting moisture or sweeping dust.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured Editorial Guides */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Troubleshooting guides & acoustics
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl">
              Practical, original guides on water-damage rescue, dust maintenance, and diagnosing
              speaker hardware issues.
            </p>
          </div>
          <a
            href="/guides"
            onClick={(e) => handleLink(e, { page: 'guides' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B57D0] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Browse all {GUIDES.length} guides</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUIDES.slice(0, 6).map((guide) => (
            <a
              key={guide.slug}
              href={buildPath({ page: 'guide', slug: guide.slug })}
              onClick={(e) => handleLink(e, { page: 'guide', slug: guide.slug })}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-[#0B57D0]/40 dark:hover:border-[#60A5FA]/40 transition-colors"
            >
              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {guide.category} · {guide.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-2 leading-snug group-hover:text-[#0B57D0] dark:group-hover:text-[#60A5FA] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B57D0] dark:text-[#60A5FA]">
                  Read guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Straightforward answers about speaker safety, iPhone and Android support, and audio
              testing.
            </p>
          </div>
          <a
            href="/faq"
            onClick={(e) => handleLink(e, { page: 'faq' })}
            className="text-sm font-semibold text-[#0B57D0] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            View all FAQs
          </a>
        </div>

        <FaqAccordion items={FAQS.slice(0, 6)} />
      </section>

      {/* Essential Site Information & Policy Links */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-2">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Site information & policies
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Everything you need to know about how Fix My Speaker operates, protects your privacy,
            and keeps audio testing safe.
          </p>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm font-medium">
            {(
              [
                { label: 'About Us', route: { page: 'about' as const } },
                { label: 'Contact Us', route: { page: 'contact' as const } },
                { label: 'Privacy Policy', route: { page: 'privacy-policy' as const } },
                { label: 'Disclaimer & Safety', route: { page: 'disclaimer' as const } },
                { label: 'Terms of Service', route: { page: 'terms' as const } },
                { label: 'Cookie Policy', route: { page: 'cookie-policy' as const } },
              ]
            ).map((item) => (
              <a
                key={item.label}
                href={buildPath(item.route)}
                onClick={(e) => handleLink(e, item.route)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#0B57D0]/50 hover:text-[#0B57D0] dark:hover:text-[#60A5FA] transition-colors"
              >
                <span className="truncate">{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-2 opacity-70" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
