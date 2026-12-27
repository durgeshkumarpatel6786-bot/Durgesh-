import type {
  ContactFormData,
  ContactValidationErrors,
  RoutePath,
  ToolSlug,
  WaterEjectMode,
} from '../types/speaker';

export const MIN_FREQ = 20;
export const MAX_FREQ = 20000;

export const VALID_TOOL_SLUGS: ToolSlug[] = [
  'water-eject',
  'dust-cleaner',
  'stereo-test',
  'tone-generator',
  'bass-test',
  'speaker-test',
  'headphone-test',
  'mic-test',
  'hearing-test',
];

export interface WaterModeConfig {
  id: WaterEjectMode;
  label: string;
  baseHz: number;
  peakHz: number;
  pulseHz: number;
  defaultDurationSec: number;
  description: string;
  volumeHint: string;
}

export const WATER_EJECT_MODES: Record<WaterEjectMode, WaterModeConfig> = {
  standard: {
    id: 'standard',
    label: 'Standard',
    baseHz: 165,
    peakHz: 185,
    pulseHz: 0,
    defaultDurationSec: 30,
    description: 'Steady 165 Hz acoustic wave tuned to break water surface tension inside phone grilles.',
    volumeHint: '80–100% media volume',
  },
  gentle: {
    id: 'gentle',
    label: 'Gentle',
    baseHz: 150,
    peakHz: 165,
    pulseHz: 0,
    defaultDurationSec: 25,
    description: 'Lower-stress continuous wave suitable for compact earbuds, smartwatches, and earpiece grilles.',
    volumeHint: '60–80% media volume',
  },
  deep: {
    id: 'deep',
    label: 'Deep Clean',
    baseHz: 130,
    peakHz: 240,
    pulseHz: 2.2,
    defaultDurationSec: 45,
    description: 'Repeating low-frequency pressure sweep designed for stubborn droplets trapped deep behind mesh.',
    volumeHint: '90–100% media volume',
  },
  pulse: {
    id: 'pulse',
    label: 'Pulse Burst',
    baseHz: 165,
    peakHz: 210,
    pulseHz: 4,
    defaultDurationSec: 30,
    description: 'Rhythmic burst pattern alternating diaphragm push and release to dislodge lingering moisture.',
    volumeHint: '85–100% media volume',
  },
};

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function clampFrequency(hz: number): number {
  if (!Number.isFinite(hz)) return 165;
  return Math.min(MAX_FREQ, Math.max(MIN_FREQ, Math.round(hz * 10) / 10));
}

export function clampVolume(vol: number): number {
  if (!Number.isFinite(vol)) return 1;
  return Math.min(1, Math.max(0, vol));
}

export function getBoostMultiplier(level: 'normal' | 'loud' | 'max'): number {
  switch (level) {
    case 'normal':
      return 1;
    case 'loud':
      return 2.1;
    case 'max':
      return 3.4;
  }
}

export function sliderToFreq(sliderValue: number, min = MIN_FREQ, max = MAX_FREQ): number {
  const clamped = Math.min(1000, Math.max(0, sliderValue));
  const minLog = Math.log10(min);
  const maxLog = Math.log10(max);
  const raw = Math.pow(10, minLog + (clamped / 1000) * (maxLog - minLog));
  return raw >= 1000 ? Math.round(raw) : Math.round(raw * 10) / 10;
}

export function freqToSlider(hz: number, min = MIN_FREQ, max = MAX_FREQ): number {
  const clamped = Math.min(max, Math.max(min, hz));
  const minLog = Math.log10(min);
  const maxLog = Math.log10(max);
  return Math.round(((Math.log10(clamped) - minLog) / (maxLog - minLog)) * 1000);
}

export function freqToMusicalNote(hz: number): string {
  if (!Number.isFinite(hz) || hz < 16 || hz > 20000) return '—';
  const semitonesFromA4 = Math.round(12 * Math.log2(hz / 440));
  const midi = semitonesFromA4 + 69;
  const noteName = NOTE_NAMES[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `${noteName}${octave}`;
}

export function computeWaterSweepFrequency(mode: WaterEjectMode, elapsedSec: number): number {
  const cfg = WATER_EJECT_MODES[mode];
  const t = Math.max(0, elapsedSec);

  switch (mode) {
    case 'standard': {
      const slowDrift = Math.sin(t * Math.PI * 0.5) * 4;
      return Math.round((cfg.baseHz + slowDrift) * 10) / 10;
    }
    case 'gentle': {
      const breath = (Math.sin(t * Math.PI * 0.4) + 1) / 2;
      return Math.round((cfg.baseHz + breath * (cfg.peakHz - cfg.baseHz)) * 10) / 10;
    }
    case 'deep': {
      const cycle = (t % 3) / 3;
      const eased = cycle < 0.5 ? cycle * 2 : (1 - cycle) * 2;
      return Math.round((cfg.baseHz + eased * (cfg.peakHz - cfg.baseHz)) * 10) / 10;
    }
    case 'pulse': {
      const step = Math.floor(t * cfg.pulseHz) % 2;
      return step === 0 ? cfg.baseHz : cfg.peakHz;
    }
  }
}

export function computeDustSweepFrequency(elapsedSec: number): number {
  const cycle = Math.max(0, elapsedSec) % 4;
  if (cycle < 1.2) {
    return Math.round(110 + (cycle / 1.2) * 190);
  }
  if (cycle < 2.4) {
    return Math.round(300 + ((cycle - 1.2) / 1.2) * 180);
  }
  if (cycle < 3.2) {
    return 185;
  }
  return 135;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDb(rms: number): string {
  if (!Number.isFinite(rms) || rms <= 0.0001) return '-60 dB';
  const db = Math.max(-60, Math.min(0, Math.round(20 * Math.log10(rms))));
  return `${db} dB`;
}

export function computeMicLevelPercent(rms: number): number {
  if (!Number.isFinite(rms) || rms <= 0) return 0;
  return Math.min(100, Math.round(Math.pow(rms * 2.2, 0.72) * 100));
}

export function parseRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'home' };
  if (clean === '/tools') return { page: 'tools' };
  if (clean.startsWith('/tools/')) {
    const slug = clean.slice('/tools/'.length) as ToolSlug;
    if (VALID_TOOL_SLUGS.includes(slug)) {
      return { page: 'tool', slug };
    }
    return { page: 'tools' };
  }
  if (clean === '/guides') return { page: 'guides' };
  if (clean.startsWith('/guides/')) {
    const slug = clean.slice('/guides/'.length).trim();
    if (slug) return { page: 'guide', slug };
    return { page: 'guides' };
  }
  if (clean === '/faq') return { page: 'faq' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/contact') return { page: 'contact' };
  if (clean === '/privacy-policy') return { page: 'privacy-policy' };
  if (clean === '/terms') return { page: 'terms' };
  if (clean === '/disclaimer') return { page: 'disclaimer' };
  if (clean === '/cookie-policy') return { page: 'cookie-policy' };
  return { page: 'home' };
}

export function buildPath(route: RoutePath): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'tools':
      return '/tools';
    case 'tool':
      return `/tools/${route.slug}`;
    case 'guides':
      return '/guides';
    case 'guide':
      return `/guides/${route.slug}`;
    case 'faq':
      return '/faq';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
    case 'disclaimer':
      return '/disclaimer';
    case 'cookie-policy':
      return '/cookie-policy';
  }
}

export function validateContactForm(data: ContactFormData): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const trimmedName = data.name.trim();
  const trimmedEmail = data.email.trim();
  const trimmedTopic = data.topic.trim();
  const trimmedMessage = data.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedTopic) {
    errors.topic = 'Please select a topic for your message.';
  }

  if (trimmedMessage.length < 20) {
    errors.message = 'Please share at least 20 characters so we can help effectively.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getPageMeta(route: RoutePath): { title: string; description: string } {
  switch (route.page) {
    case 'home':
      return {
        title: 'Phone Speaker Cleaner — Fix My Speaker & Water Eject',
        description:
          'Remove water and dust from phone speakers with calibrated 165 Hz water eject sounds, tone generator, stereo test, and practical troubleshooting guides.',
      };
    case 'tools':
      return {
        title: 'All Speaker Tools — Phone Speaker Cleaner',
        description:
          'Explore 9 free browser-based speaker utilities: water eject, dust cleaner, stereo test, frequency tone generator, bass test, headphone check, and microphone tester.',
      };
    case 'tool': {
      const label = route.slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      return {
        title: `${label} — Phone Speaker Cleaner`,
        description: `Run the free browser-based ${label.toLowerCase()} tool on Phone Speaker Cleaner (Fix My Speaker) with real-time waveform feedback and safe volume guidance.`,
      };
    }
    case 'guides':
      return {
        title: 'Audio & Water Damage Guides — Phone Speaker Cleaner',
        description:
          'Original, practical guides covering water ejection physics, emergency drying steps, dust cleaning, diagnosing blown speakers, and laptop care.',
      };
    case 'guide': {
      const label = route.slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      return {
        title: `${label} — Phone Speaker Cleaner`,
        description: `Step-by-step guide: ${label.toLowerCase()}. Practical speaker care and acoustic cleaning tips from Phone Speaker Cleaner.`,
      };
    }
    case 'faq':
      return {
        title: 'Frequently Asked Questions — Fix My Speaker',
        description:
          'Answers to common questions about 165 Hz water ejection, speaker safety, iPhone and Android support, dust cleaning, and browser permissions.',
      };
    case 'about':
      return {
        title: 'About Us — Fix My Speaker',
        description:
          'Learn how Fix My Speaker builds accessible, privacy-respecting browser audio tools and practical hardware care documentation.',
      };
    case 'contact':
      return {
        title: 'Contact Us — Fix My Speaker',
        description:
          'Reach the Fix My Speaker team for tool feedback, bug reports, accessibility requests, or partnership inquiries.',
      };
    case 'privacy-policy':
      return {
        title: 'Privacy Policy — Fix My Speaker',
        description:
          'Read how Fix My Speaker handles local browser audio processing, cookies, analytics, and third-party advertising disclosures including Google AdSense.',
      };
    case 'terms':
      return {
        title: 'Terms of Service — Fix My Speaker',
        description: 'Terms governing your use of the Fix My Speaker audio utility suite and educational articles.',
      };
    case 'disclaimer':
      return {
        title: 'Disclaimer & Safety Notice — Fix My Speaker',
        description:
          'Important hardware safety, hearing protection, and limitation-of-liability notices for using sound-based speaker cleaning tools.',
      };
    case 'cookie-policy':
      return {
        title: 'Cookie Policy — Fix My Speaker',
        description:
          'Details on essential browser storage, preferences, and optional advertising cookies used on Fix My Speaker.',
      };
  }
}
