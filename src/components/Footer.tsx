import React from 'react';
import { Moon, Sun } from 'lucide-react';
import type { RoutePath } from '../types/speaker';
import { buildPath } from '../utils/audioLogic';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (route: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onToggleTheme, onNavigate }) => {
  const link = (label: string, route: RoutePath) => (
    <li key={label}>
      <a
        href={buildPath(route)}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(route);
        }}
        className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#0B57D0] dark:hover:text-[#60A5FA] transition-colors"
      >
        {label}
      </a>
    </li>
  );

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }}
              className="inline-flex items-center gap-2.5 text-lg font-display font-bold text-slate-900 dark:text-white"
            >
              <BrandLogo className="w-7 h-7" />
              <span>Fix My Speaker</span>
            </a>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
              Browser-based acoustic cleaning, speaker diagnostic tools, and practical hardware care
              guides that run directly on your device with zero uploads.
            </p>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
            </button>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Cleaning & Audio Tools
            </h3>
            <ul className="space-y-2.5">
              {link('Water Eject Sound', { page: 'tool', slug: 'water-eject' })}
              {link('Dust & Lint Cleaner', { page: 'tool', slug: 'dust-cleaner' })}
              {link('Stereo Left & Right Test', { page: 'tool', slug: 'stereo-test' })}
              {link('Frequency Tone Generator', { page: 'tool', slug: 'tone-generator' })}
              {link('Bass & Subwoofer Test', { page: 'tool', slug: 'bass-test' })}
              {link('Microphone Input Tester', { page: 'tool', slug: 'mic-test' })}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {link('All 9 Tools Directory', { page: 'tools' })}
              {link('Troubleshooting Guides', { page: 'guides' })}
              {link('Frequently Asked Questions', { page: 'faq' })}
              {link('About Fix My Speaker', { page: 'about' })}
              {link('Contact Support', { page: 'contact' })}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Policies & Legal
            </h3>
            <ul className="space-y-2.5">
              {link('Privacy Policy', { page: 'privacy-policy' })}
              {link('Terms of Service', { page: 'terms' })}
              {link('Disclaimer & Safety', { page: 'disclaimer' })}
              {link('Cookie Policy', { page: 'cookie-policy' })}
            </ul>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-5 leading-relaxed">
              Support email:{' '}
              <a
                href="mailto:durgeshkumarpatel6786@gmail.com"
                className="underline hover:text-[#0B57D0] dark:hover:text-[#60A5FA] break-all"
              >
                durgeshkumarpatel6786@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Fix My Speaker. All rights reserved.</p>
          <p>Audio processing runs locally inside your browser.</p>
        </div>
      </div>
    </footer>
  );
};
