import type { ToolDefinition, ToolSlug } from '../types/speaker';

export const TOOLS: ToolDefinition[] = [
  {
    slug: 'water-eject',
    name: 'Water Eject Sound',
    shortName: 'Water Eject',
    category: 'cleaning',
    summary:
      'Play calibrated 165 Hz acoustic waves and pulsed sweeps to vibrate trapped water droplets out of phone, tablet, or smartwatch speaker grilles.',
    frequencyRange: '130 – 240 Hz',
    idealFor: 'Smartphones, watches, wet grilles',
    featured: true,
    steps: [
      'Disconnect headphones or Bluetooth audio so sound plays strictly through the wet speaker.',
      'Turn device media volume up to 80–100% and switch off silent/mute mode.',
      'Angle the device gently with the speaker grille facing downward over a dry lint-free cloth.',
      'Start the Standard 165 Hz cycle for 30 seconds. Dab away any visible droplets that appear.',
      'Repeat once with Deep Clean if audio still sounds slightly muffled, then let the device air dry.',
    ],
    tips: [
      'Never insert pins, toothpicks, or compressed air nozzles directly into speaker mesh.',
      'Do not charge the device until both the speaker grille and charging port are completely dry.',
    ],
  },
  {
    slug: 'dust-cleaner',
    name: 'Dust & Lint Cleaner',
    shortName: 'Dust Cleaner',
    category: 'cleaning',
    summary:
      'Multi-stage frequency sweep cycling from 110 Hz to 480 Hz to loosen fine dry dust, pocket lint, and sand settled around the speaker diaphragm.',
    frequencyRange: '110 – 480 Hz',
    idealFor: 'Clogged grilles, muffled calls',
    featured: true,
    steps: [
      'Power off any active music or video apps and keep the phone unplugged.',
      'Hold the speaker grille facing downward so loosened particles fall away cleanly.',
      'Run the 45-second Dust Sweep cycle at high volume on a flat surface or over a napkin.',
      'Finish by gently brushing the exterior mesh with a clean, dry soft-bristle brush.',
    ],
    tips: [
      'Acoustic sweeps loosen dry lint best; oily residue or sticky spills require gentle dry wiping or professional servicing.',
      'Avoid using alcohol sprays or wet wipes directly over acoustic mesh openings.',
    ],
  },
  {
    slug: 'stereo-test',
    name: 'Stereo Left & Right Test',
    shortName: 'Stereo Test',
    category: 'testing',
    summary:
      'Verify left and right speaker separation, balance alignment, and stereo panning accuracy using independent chimes, pink noise, and tone sweeps.',
    frequencyRange: 'Pan -100% to +100%',
    idealFor: 'Laptops, dual speakers, earbuds',
    featured: true,
    steps: [
      'Remove any mono audio accessibility setting on your phone or computer before testing.',
      'Set media volume to a comfortable 40–60% level to avoid discomfort with headphones.',
      'Trigger Left Only and Right Only to confirm each channel plays clearly without bleed.',
      'Drag the Balance slider smoothly across center to verify both drivers respond at equal loudness.',
    ],
    tips: [
      'If one channel is completely silent on earbuds, test a second audio source before assuming hardware failure.',
      'On Windows or macOS, verify system Sound Balance is centered.',
    ],
  },
  {
    slug: 'tone-generator',
    name: 'Frequency Tone Generator',
    shortName: 'Tone Generator',
    category: 'testing',
    summary:
      'Generate precise sine, square, triangle, and sawtooth waves across the entire 20 Hz to 20,000 Hz audible range with live oscilloscope visualization.',
    frequencyRange: '20 – 20,000 Hz',
    idealFor: 'Rattles, tuning, audio checks',
    featured: true,
    steps: [
      'Lower device volume to 25–35% before starting high-pitched or square-wave test tones.',
      'Pick a waveform type (Sine is smoothest; Square emphasizes harmonic rattle detection).',
      'Use quick presets or the logarithmic slider to sweep across bass, midrange, and treble.',
      'Listen closely for buzzing, distortion, or dead frequency bands inside your speaker enclosure.',
    ],
    tips: [
      'Small smartphone speakers naturally roll off below 150 Hz and above 16 kHz.',
      'Stop immediately if a piercing high frequency causes ear fatigue or cabinet buzz.',
    ],
  },
  {
    slug: 'bass-test',
    name: 'Bass & Subwoofer Test',
    shortName: 'Bass Test',
    category: 'testing',
    summary:
      'Test low-frequency response, excursion limits, and port resonance from 20 Hz to 250 Hz with stepped sub-bass checks and automated rumble sweeps.',
    frequencyRange: '20 – 250 Hz',
    idealFor: 'Subwoofers, Bluetooth speakers',
    steps: [
      'Place portable or bookshelf speakers on a solid, non-vibrating surface.',
      'Start with the 80 Hz or 100 Hz step and gradually step downward toward 30 Hz.',
      'Run the Continuous Sweep to identify unwanted rattling screws, buzz, or cabinet resonance.',
    ],
    tips: [
      'Never run maximum volume square waves below 40 Hz on compact laptop or phone speakers.',
      'Use headphones or a subwoofer to hear frequencies beneath 60 Hz clearly.',
    ],
  },
  {
    slug: 'speaker-test',
    name: 'Volume & Clarity Check',
    shortName: 'Speaker Check',
    category: 'diagnostics',
    summary:
      'Run pink noise, white noise, brown noise, and harmonic chimes to quickly evaluate overall loudness, hiss floor, and mid-frequency clarity.',
    frequencyRange: 'Full Spectrum',
    idealFor: 'Post-cleaning verification',
    steps: [
      'Start at 50% volume with the Harmonic Chime to verify clean decay without crackling.',
      'Play Pink Noise briefly to check smooth balance between lows, mids, and highs.',
      'Compare loudness before and after running the Water Eject or Dust Cleaner tools.',
    ],
    tips: [
      'Pink noise distributes equal energy per octave, matching how human ears perceive balanced loudness.',
      'Crackling during soft chimes often indicates residual moisture or torn cone surround.',
    ],
  },
  {
    slug: 'headphone-test',
    name: 'Headphone & Earbud Tester',
    shortName: 'Headphone Test',
    category: 'diagnostics',
    summary:
      'Inspect wired headphones, AirPods, and Bluetooth earbuds for channel reversal, driver mismatch, buzzing bass, or weak treble.',
    frequencyRange: '30 – 16,000 Hz',
    idealFor: 'In-ear monitors, Bluetooth buds',
    steps: [
      'Always keep volume below 50% when testing in-ear headphones to protect your hearing.',
      'Run Left and Right confirmation tones to ensure earbuds are seated in the proper ears.',
      'Use the Driver Sweep and Bass Pulse buttons to check whether both ears match smoothly.',
    ],
    tips: [
      'Uneven volume on wireless earbuds is very often caused by earwax on one acoustic mesh rather than a dead battery.',
      'Clean silicone ear tips separately using mild soap and water, then dry completely before reattaching.',
    ],
  },
  {
    slug: 'mic-test',
    name: 'Microphone Input Tester',
    shortName: 'Mic Test',
    category: 'diagnostics',
    summary:
      'Check live microphone loudness, peak dB level, waveform stability, and record a short local playback clip without uploading any audio.',
    frequencyRange: 'Live Input',
    idealFor: 'Calls, voice notes, wet mics',
    steps: [
      'Click Enable Microphone and approve the browser permission prompt.',
      'Speak at normal conversation distance and watch the level bar move steadily into the middle range.',
      'Record a 5-second test clip and play it back locally to detect muffling, static, or clipping.',
    ],
    tips: [
      'All microphone audio stays 100% in your browser memory and disappears as soon as you leave or reset.',
      'If your voice sounds underwater after water exposure, dry the bottom microphone pinhole gently and retry.',
    ],
  },
  {
    slug: 'hearing-test',
    name: 'Audible Frequency Check',
    shortName: 'Frequency Check',
    category: 'diagnostics',
    summary:
      'Perform a safe, step-by-step upper-frequency audibility check from 500 Hz to 18 kHz to verify both speaker treble output and personal hearing range.',
    frequencyRange: '500 – 18,000 Hz',
    idealFor: 'Treble check, reference test',
    steps: [
      'Move to a quiet room and set volume to a gentle 30–40% level before pressing Play.',
      'Step through each frequency band and mark whether the tone is clearly audible.',
      'Review your highest clearly heard frequency band at the end of the session.',
    ],
    tips: [
      'This is an informational audio check, not a medical audiogram or clinical diagnosis.',
      'Bluetooth codecs and budget laptop speakers sometimes cut off frequencies above 14–16 kHz.',
    ],
  },
];

export const TOOL_MAP: Record<ToolSlug, ToolDefinition> = TOOLS.reduce(
  (acc, tool) => {
    acc[tool.slug] = tool;
    return acc;
  },
  {} as Record<ToolSlug, ToolDefinition>
);
