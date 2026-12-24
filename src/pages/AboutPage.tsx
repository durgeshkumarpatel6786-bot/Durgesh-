import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/speaker';
import { BrandLogo } from '../components/BrandLogo';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-enter space-y-10">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-3">
          <BrandLogo className="w-10 h-10" />
          <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA]">
            About Fix My Speaker
          </p>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Simple, loud, privacy-first speaker tools built for everyday devices.
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
          Fix My Speaker was built to replace cluttered, popup-heavy sound-cleaner websites with a
          fast, reliable, browser-based toolkit backed by high-output Web Audio engineering and
          practical hardware safety guides.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            01. Browser-native privacy
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
            Every tone, water-eject sweep, stereo ping, and microphone check executes locally in
            your browser via the Web Audio API. Your audio clips never leave your phone or laptop.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            02. High-output acoustic design
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
            Unlike quiet single-sine demos, our Water Eject and Dust Cleaner tools feature optional
            Loud and Max Boost modes using harmonic reinforcement and soft-limited gain to move
            stronger air through wet or dusty speaker grilles.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            03. Free for every device
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
            Works instantly on iPhone, Android, Samsung Galaxy, Pixel, Xiaomi, tablets, Windows and
            Mac laptops, earbuds, and smartwatches with zero downloads or sign-ups.
          </p>
        </div>
      </section>

      <section className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-slate-700 dark:text-slate-300">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          What we offer on Fix My Speaker
        </h2>
        <p>
          Whether you accidentally dropped your phone near a sink, got caught in heavy rain, or
          noticed muffled calls caused by months of pocket lint, Fix My Speaker brings together
          every essential acoustic utility under one roof:
        </p>
        <ul className="pl-5 list-disc space-y-2">
          <li>
            <strong>Speaker Cleaning Utilities:</strong> Water Eject Sound (165 Hz & pulsed
            sweeps) and Dust & Lint Cleaner (110–480 Hz) with Normal, Loud, and Max Boost levels.
          </li>
          <li>
            <strong>Channel & Frequency Testing:</strong> Stereo Left & Right Test, Precision
            Frequency Tone Generator (20 Hz – 20,000 Hz), and Bass & Subwoofer Test.
          </li>
          <li>
            <strong>Diagnostics & Input Verification:</strong> Volume & Clarity Check (pink, white,
            and brown noise), Headphone & Earbud Tester, Microphone Input Tester with local
            playback recording, and Audible Frequency Check.
          </li>
          <li>
            <strong>Original Troubleshooting Library:</strong> Step-by-step guides explaining
            emergency wet-phone care, debunking the uncooked rice myth, safe dust removal, and
            diagnosing blown speakers.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-slate-700 dark:text-slate-300">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Editorial standards & transparency
        </h2>
        <p>
          Our guides focus on realistic, manufacturer-aligned care advice—explaining clearly when
          acoustic vibration solves muffled audio and when you should power down and consult a
          repair technician. To keep all tools free, this website may display non-intrusive ads
          served through Google AdSense in compliance with publisher quality guidelines, strictly
          separated from play buttons and interactive controls.
        </p>
      </section>

      <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Have feedback or a device question?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Contact our team directly at durgeshkumarpatel6786@gmail.com.
          </p>
        </div>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'contact' });
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl whitespace-nowrap shrink-0"
        >
          <span>Contact Us</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
