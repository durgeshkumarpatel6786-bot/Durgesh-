import type { FaqItem } from '../types/speaker';

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Water Eject',
    question: 'Does the 165 Hz water eject sound actually work?',
    answer:
      'Yes, for liquid trapped in the outer speaker grille. A steady 165 Hz sine wave vibrates miniature phone diaphragms at a wide, safe amplitude that pushes air back and forth fast enough to break water surface tension. It is the same acoustic principle used in smartwatch water-lock ejection routines.',
  },
  {
    id: 'faq-2',
    category: 'Water Eject',
    question: 'Which volume level and phone angle work best?',
    answer:
      'Set your media volume between 80% and 100%, turn off Silent/Mute mode, disconnect Bluetooth audio, and angle the wet speaker downward over a dry cloth. Gravity works together with acoustic vibration to pull droplets cleanly out of the perforations.',
  },
  {
    id: 'faq-3',
    category: 'Water Eject',
    question: 'How many times should I run the Water Eject cycle?',
    answer:
      'Run one 30-second Standard cycle first and gently blot any droplets that emerge. If the sound still feels muffled, run one more cycle or switch to Deep Clean for 45 seconds. If there is no improvement after three cycles, stop and let the device air dry in a ventilated room.',
  },
  {
    id: 'faq-4',
    category: 'Water Eject',
    question: 'Why does my speaker still sound quiet right after rain or swimming?',
    answer:
      'Sometimes a thin film of moisture remains deeper behind the hydrophobic mesh or inside the earpiece chamber. Run a Gentle sweep facing each speaker edge downward, then give the phone 30–60 minutes of normal airflow before re-testing with the Speaker Check chime.',
  },
  {
    id: 'faq-5',
    category: 'Safety & Devices',
    question: 'Can sound waves damage my phone or laptop speaker?',
    answer:
      'Pure sine waves around 150–185 Hz played in short 25–45 second bursts stay comfortably within normal acoustic tolerances for healthy phone and tablet speakers. However, avoid playing maximum-volume square waves continuously, stop if you hear harsh buzzing, and never hold an active speaker directly against your ear.',
  },
  {
    id: 'faq-6',
    category: 'Safety & Devices',
    question: 'Does Fix My Speaker work on both iPhone and Android devices?',
    answer:
      'Yes. All audio tools run directly inside modern mobile and desktop browsers (Safari, Chrome, Edge, Firefox) using the standard Web Audio API—no app install or account required.',
  },
  {
    id: 'faq-7',
    category: 'Safety & Devices',
    question: 'Should I put my wet phone in uncooked rice?',
    answer:
      'No. Uncooked rice dries electronics slower than moving room air and can lodge fine starch dust inside charging ports and speaker holes. Wipe the exterior dry, tap excess droplets downward, run short acoustic sweeps if safe, and ventilate in a cool dry space.',
  },
  {
    id: 'faq-8',
    category: 'Safety & Devices',
    question: 'Can I use this tool for headphones or earbuds?',
    answer:
      'Yes—always remove earbuds from your ears first, choose the Gentle mode, and keep volume moderate (60–80%). For testing channel balance or driver clarity, use the Headphone & Earbud Tester below 50% volume before putting them back on.',
  },
  {
    id: 'faq-9',
    category: 'Dust & Audio',
    question: 'Can sound remove compacted dust and pocket lint?',
    answer:
      'Acoustic sweeps between 110 Hz and 480 Hz loosen dry, powdery dust and surface lint effectively. For tightly packed fibers, follow the sweep with gentle sideways strokes from a clean, dry soft-bristle brush.',
  },
  {
    id: 'faq-10',
    category: 'Dust & Audio',
    question: 'How can I tell if my speaker is blown versus just dirty?',
    answer:
      'Dust reduces overall volume evenly while keeping sound smooth. A blown speaker typically produces harsh crackling, scraping, or fuzzy distortion even at medium volume, especially when tested with a pure sine wave in our Tone Generator.',
  },
  {
    id: 'faq-11',
    category: 'Dust & Audio',
    question: 'Why does the Stereo Left & Right Test play on both sides?',
    answer:
      'First check whether Mono Audio is enabled inside your phone or computer Accessibility settings. Also verify that audio is not routed to a single-driver mono Bluetooth speaker.',
  },
  {
    id: 'faq-12',
    category: 'Dust & Audio',
    question: 'Why can I not hear 20 Hz or 18,000 Hz tones on my phone?',
    answer:
      'Most built-in smartphone speakers physically reproduce roughly 150 Hz to 15,000 Hz cleanly. Sub-bass below 60 Hz requires a subwoofer or over-ear headphones, and human upper-hearing thresholds naturally vary with age and environment.',
  },
  {
    id: 'faq-13',
    category: 'Using This Site',
    question: 'Why is there no sound when I press Play on iPhone Safari?',
    answer:
      'iPhones mute certain browser audio when the physical Ring/Silent switch (or Action Button Silent Mode) is enabled. Turn Silent Mode off, raise media volume using the side buttons, and tap Play again.',
  },
  {
    id: 'faq-14',
    category: 'Using This Site',
    question: 'Do you upload my microphone recordings when I use Mic Test?',
    answer:
      'Never. The Microphone Input Tester runs strictly inside your browser memory using the Web Audio API. Recordings are never transmitted to any server and are discarded the moment you clear the clip or close the page.',
  },
  {
    id: 'faq-15',
    category: 'Using This Site',
    question: 'Is Fix My Speaker free to use?',
    answer:
      'Yes. Every speaker cleaning tool, diagnostic utility, and troubleshooting guide on Fix My Speaker is completely free to use without registration, subscriptions, or hidden software downloads.',
  },
  {
    id: 'faq-16',
    category: 'Using This Site',
    question: 'What if I spilled soda, saltwater, or coffee on my phone?',
    answer:
      'Sugary drinks, salt, and milk leave conductive or sticky residues that acoustic waves cannot dissolve. Power off the device immediately, do not charge it, and visit a qualified repair technician for proper internal cleaning.',
  },
];
