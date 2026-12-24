import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../types/speaker';
import { buildPath } from '../utils/audioLogic';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const NAV_ITEMS: { label: string; route: RoutePath; match: (r: RoutePath) => boolean }[] = [
  {
    label: 'Tools',
    route: { page: 'tools' },
    match: (r) => r.page === 'tools' || r.page === 'tool',
  },
  {
    label: 'Guides',
    route: { page: 'guides' },
    match: (r) => r.page === 'guides' || r.page === 'guide',
  },
  {
    label: 'FAQ',
    route: { page: 'faq' },
    match: (r) => r.page === 'faq',
  },
  {
    label: 'About',
    route: { page: 'about' },
    match: (r) => r.page === 'about',
  },
  {
    label: 'Contact',
    route: { page: 'contact' },
    match: (r) => r.page === 'contact',
  },
];

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, { page: 'home' })}
          className="flex items-center gap-2.5 text-[17px] font-display font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
        >
          <BrandLogo className="w-7 h-7 shrink-0" />
          <span>Fix My Speaker</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = item.match(currentRoute);
            return (
              <a
                key={item.label}
                href={buildPath(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'text-[#0B57D0] dark:text-[#60A5FA] border-[#0B57D0] dark:border-[#60A5FA]'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/tools/water-eject"
            onClick={(e) => handleLinkClick(e, { page: 'tool', slug: 'water-eject' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Clean Speaker
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = item.match(currentRoute);
            return (
              <a
                key={item.label}
                href={buildPath(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-[#0B57D0] dark:text-[#60A5FA]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/tools/water-eject"
            onClick={(e) => handleLinkClick(e, { page: 'tool', slug: 'water-eject' })}
            className="block mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-center text-white bg-[#0B57D0] hover:bg-[#0842A0]"
          >
            Clean Speaker
          </a>
        </div>
      )}
    </header>
  );
};
