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
    scienceTitle: 'Why 165 Hz acoustic pressure clears wet speaker grilles',
    scienceParagraphs: [
      'Modern phones rely on tightly woven hydrophobic mesh and water-resistant gaskets to keep liquid away from logic boards. When water splashes into the acoustic cutout, high surface tension pins thin droplets across those tiny openings, damping air movement and making music or ringtones sound underwater.',
      'Playing a continuous 165 Hz wave—or sweeping through the 130–240 Hz resonance band—drives the miniature speaker diaphragm to maximum safe back-and-forth excursion. That oscillating air column pushes against trapped droplets 165 times per second, breaking capillary tension so beads roll outward.',
      'Our Max Boost stage pairs clean harmonic reinforcement with a dynamic soft limiter so phone micro-speakers move stronger air pulses without harsh digital clipping. Holding the grille angled downward allows gravity to carry dislodged droplets cleanly onto a cloth instead of settling back onto the mesh.',
    ],
    diagnostics: [
      {
        symptom: 'Fine mist or droplets appear on the grille',
        cause: 'Acoustic excursion broke water surface tension',
        action: 'Blot gently with a microfiber cloth and run one more 30s cycle.',
      },
      {
        symptom: 'Volume improved slightly but still sounds damp',
        cause: 'Residual moisture inside secondary earpiece chamber',
        action: 'Switch to Deep Clean, tilt top earpiece downward, then air-dry 30 minutes.',
      },
      {
        symptom: 'Sticky residue or cracking after sugary spill',
        cause: 'Soda, juice, or saltwater leaves mineral films',
        action: 'Stop playback, power down device, and consult a repair technician.',
      },
    ],
    faqs: [
      {
        question: 'Which Water Eject mode should I start with?',
        answer:
          'Start with Standard (165 Hz) for 30 seconds after accidental splashes. Use Gentle for smartwatches or earbuds, Deep Clean for heavy soaking, and Pulse Burst for stubborn remaining beads.',
      },
      {
        question: 'Does Max Boost harm healthy phone speakers?',
        answer:
          'Short 30–45 second bursts pass through a protective dynamics limiter designed for micro-drivers. Always stop immediately if you hear mechanical rattling or harsh scraping.',
      },
      {
        question: 'Why does holding the phone downward make such a big difference?',
        answer:
          'Vibration detaches the droplet from the mesh, while gravity pulls it out of the port. Playing tones screen-up bounces beads inside the recess where they pool again.',
      },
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
    scienceTitle: 'How stepped 110–480 Hz sweeps break up compacted pocket lint',
    scienceParagraphs: [
      'Unlike liquid droplets, dry dust and fabric fibers wedge unevenly across the outer grille and upper frame edges. A single steady note excites only one mechanical vibration mode, leaving tightly packed particles undisturbed.',
      'By sweeping rhythmically across 110 Hz to 480 Hz with short pulsed transitions, the speaker cone and protective bezel experience changing air velocity and resonance points. Loose grains of sand, powdery makeup dust, and lint shake free from mesh edges and drop downward under gravity.',
      'For months-old compacted lint, acoustic vibration works best as step one before dry surface brushing. Loosening internal tension first prevents you from pushing fibers deeper into the acoustic cavity when wiping the outside openings.',
    ],
    diagnostics: [
      {
        symptom: 'Tiny grey specks drop onto white paper during sweep',
        cause: 'Surface pocket lint loosening from grille openings',
        action: 'Brush lightly sideways with a dry soft paintbrush and re-test volume.',
      },
      {
        symptom: 'Call audio still quiet at top earpiece slit',
        cause: 'Oily skin residue mixed with compacted dust',
        action: 'Lightly press low-tack painter tape across the dry slot and lift straight off.',
      },
      {
        symptom: 'Crunching sound even with visibly clean mesh',
        cause: 'Magnetic iron filings or metal dust stuck to driver magnet',
        action: 'Avoid strong playback; seek technician mesh cleaning so the cone is not punctured.',
      },
    ],
    faqs: [
      {
        question: 'Can I use compressed air after running Dust Cleaner?',
        answer:
          'Avoid canned compressed air held close to phone speaker slots. Sudden high-pressure blasts can tear delicate waterproof acoustic membranes behind the metal grille.',
      },
      {
        question: 'How often should I run the Dust Cleaner sweep?',
        answer:
          'Running a 45-second sweep once a month or whenever calls sound quieter helps prevent pocket lint from building a hard crust over your earpiece.',
      },
      {
        question: 'Does this work for bottom USB-C and Lightning speaker ports?',
        answer:
          'Yes. Point the bottom edge down over white paper so you can visually spot loosened debris falling free during the sweep.',
      },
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
    scienceTitle: 'Why asymmetric dual speakers fool listeners without isolated channel checks',
    scienceParagraphs: [
      'Modern phones, tablets, and laptops rely on asymmetric stereo layouts—for example, combining a small top earpiece speaker with a larger bottom-firing enclosure. Because both play simultaneously during normal videos, it is easy to miss when one channel weakens or cuts out.',
      'This tester sends isolated Web Audio StereoPannerNode signals strictly to -1.0 (Left) or +1.0 (Right) using balanced chimes and full-spectrum pink noise. Hearing each side individually lets you compare tonal brightness, perceived loudness, and rattle behavior side by side.',
      'When both sides play identically in pitch and loudness except for ear placement, your hardware balance is healthy. If the Left tone leaks softly into the Right channel, check operating-system Accessibility settings for Mono Audio or Spatial Audio head-tracking filters.',
    ],
    diagnostics: [
      {
        symptom: 'Left Only plays equally from both speakers',
        cause: 'Mono Audio enabled in Accessibility or mono Bluetooth profile',
        action: 'Disable Mono Audio in iOS/Android/Windows Sound settings and re-test.',
      },
      {
        symptom: 'Top earpiece sounds noticeably thinner than bottom speaker',
        cause: 'Normal asymmetric driver sizing on phones, or lint inside earpiece',
        action: 'Run Dust Cleaner briefly; check another phone model before assuming a fault.',
      },
      {
        symptom: 'Left and Right channels play reversed on PC speakers',
        cause: 'RCA or 3.5 mm stereo cable plugged into swapped jacks',
        action: 'Swap left and right speaker cables and re-run Left Only confirmation.',
      },
    ],
    faqs: [
      {
        question: 'Why does Left sound slightly different from Right on my phone?',
        answer:
          'Most phones pair a slim front earpiece tweeter with a larger bottom-edge enclosure, so slight tonal differences are normal. Volume, however, should remain balanced.',
      },
      {
        question: 'Can I test Bluetooth headphones and soundbars here?',
        answer:
          'Yes. Connect your Bluetooth earbuds, neckband, or soundbar first and press Left Only / Right Only to verify correct stereo pairing.',
      },
      {
        question: 'How do I check if a laptop speaker flex cable is loose?',
        answer:
          'Sweep the balance slider slowly left to right. Intermittent dropouts on one side while flexing the laptop hinge point to an internal cable issue.',
      },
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
    scienceTitle: 'Understanding Sine, Square, Triangle, and Sawtooth waveforms in speaker testing',
    scienceParagraphs: [
      'Complex music hides individual enclosure flaws because vocals, drums, and guitars overlap continuously. A calibrated single-frequency oscillator isolates exact mechanical resonances, showing precisely which Hertz value triggers buzzing plastic clips or strained diaphragms.',
      'Sine waves contain energy solely at the fundamental frequency, making them ideal for clean speaker sweeps, room tuning, and musical note calibration (such as 440 Hz A4). Triangle waves add gentle odd harmonics, while Sawtooth and Square waves deliver rich harmonic overtones useful for exposing loose screws or grille vibration.',
      'Because human pitch perception is logarithmic—doubling frequency raises pitch by one octave—our slider maps smoothly across octaves from 20 Hz sub-bass up to 20,000 Hz ultrasonic edges alongside live musical note matching.',
    ],
    diagnostics: [
      {
        symptom: 'Loud buzz only at one narrow frequency (e.g., 280–360 Hz)',
        cause: 'Loose case edge, camera trim, or desk object resonating sympathetically',
        action: 'Hold the phone out of its case; if buzz stops, tighten or swap the case.',
      },
      {
        symptom: 'Harsh static across all sine frequencies from 200 to 2,000 Hz',
        cause: 'Damaged voice coil rub or torn speaker surround',
        action: 'Test with headphones to verify the phone DAC is clean; replace speaker module.',
      },
      {
        symptom: 'Square wave sounds much louder than Sine at the same volume',
        cause: 'Square waves pack higher average RMS energy and strong odd harmonics',
        action: 'Keep device volume under 40% whenever testing Square or Sawtooth waves.',
      },
    ],
    faqs: [
      {
        question: 'What frequency is best for clearing water or tuning instruments?',
        answer:
          'Use 165 Hz Sine for speaker water ejection, 440 Hz Sine (A4) for standard musical concert tuning, and a slow 80–1,000 Hz Sine sweep for rattle diagnostics.',
      },
      {
        question: 'Why does my phone stay silent at 30 Hz or 19,000 Hz?',
        answer:
          'Micro-speakers are physically too small to move large air volumes at 30 Hz, and tiny tweeters or Bluetooth codecs roll off steep high frequencies near 16–20 kHz.',
      },
      {
        question: 'Which waveform is safest for speakers and ears?',
        answer:
          'Pure Sine waves are always the safest and smoothest waveform because they produce zero sharp clipping edges or harsh upper harmonics.',
      },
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
    scienceTitle: 'Sub-bass excursion physics and room port resonance from 20 Hz to 250 Hz',
    scienceParagraphs: [
      'Low frequencies demand far greater diaphragm travel than treble notes because reproducing deep bass requires pushing substantial volumes of air slowly. Below 60 Hz, most portable Bluetooth speakers reach their passive radiator tuning limit and begin tapering volume naturally.',
      'Stepping cleanly from 250 Hz down through 100 Hz, 60 Hz, 40 Hz, and 25 Hz helps home theater owners, car audio installers, and Bluetooth speaker buyers find their crossover point and real-world low-end cutoff without confusing room boom.',
      'Note that very low frequencies on subwoofers can cause picture frames, loose desk screws, or cabinet port tubes to chatter loudly. Our automated sub-bass sweep pinpoints the exact Hertz step where room rattles start so you can isolate and pad noisy surfaces.',
    ],
    diagnostics: [
      {
        symptom: 'Strong bass at 80 Hz that disappears almost completely at 35 Hz',
        cause: 'Normal acoustic roll-off for compact bookshelf or Bluetooth drivers',
        action: 'Set subwoofer crossover around 80–90 Hz or check with over-ear headphones.',
      },
      {
        symptom: 'Air chuffing noise from bass reflex port at 45 Hz',
        cause: 'Port turbulence at high SPL near cabinet tuning frequency',
        action: 'Lower boost level to Loud or Normal and reposition speaker 20 cm from walls.',
      },
      {
        symptom: 'Sharp metallic rattle inside Bluetooth speaker chassis',
        cause: 'Loose internal battery bracket or grille trim vibrating',
        action: 'Sweep slowly across 50–120 Hz to confirm whether defect worsens with gain.',
      },
    ],
    faqs: [
      {
        question: 'Can this tool test a car subwoofer via Bluetooth or AUX?',
        answer:
          'Yes. Connect your phone via AUX or Bluetooth, disable extra phone EQ boosts, and step from 100 Hz down to 30 Hz to check crossover blending and trunk rattles.',
      },
      {
        question: 'Why does 25 Hz barely sound audible yet shake the desk?',
        answer:
          'Human hearing sensitivity drops sharply below 40 Hz, meaning you feel sub-bass pressure physically before perceiving it as loud musical pitch.',
      },
      {
        question: 'Should I use Bass Test to clean water from phone speakers?',
        answer:
          'For wet phones, use the dedicated Water Eject tool tuned around 165 Hz—frequencies below 60 Hz barely couple air through tiny smartphone grilles.',
      },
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
    scienceTitle: 'Pink, White, and Brown noise curves for objective speaker clarity checks',
    scienceParagraphs: [
      'After ejecting water or sweeping dust out of a speaker grille, listening to random pop songs makes small improvements hard to judge. Standardized acoustic references like Pink Noise, White Noise, Brown Noise, and clean Harmonic Chimes give you a repeatable before-and-after baseline.',
      'White Noise spreads equal energy across every linear Hertz step, sounding crisp and bright—making it ideal for detecting muffled treble caused by wet mesh or earwax. Pink Noise drops energy by 3 dB per octave so every musical band feels equally loud to human ears, mirroring natural speech and music balance.',
      'Brown (Brownian) Noise shifts energy heavily toward warm lows and gentle mids, helping listeners check cabinet resonance comfortably without sharp sibilance, while Harmonic Chimes expose micro-crackling during quiet note decay.',
    ],
    diagnostics: [
      {
        symptom: 'White noise sounds dull and muffled like cloth is over the grille',
        cause: 'Moisture film or lint blocking high-frequency micro-mesh pores',
        action: 'Run one Dust Cleaner or Water Eject cycle and test White Noise again.',
      },
      {
        symptom: 'Harmonic Chime crackles at the very end as volume fades',
        cause: 'Minute water droplet clinging inside voice coil gap or damaged cone',
        action: 'Let device dry in moving room air for 1 hour before testing again.',
      },
      {
        symptom: 'Pink noise shifts pitch or fluctuates randomly on Bluetooth',
        cause: 'Active Hands-Free Call codec (HFP) or low-bitrate Bluetooth stream',
        action: 'Close background voice apps so device switches back to A2DP stereo mode.',
      },
    ],
    faqs: [
      {
        question: 'Which noise color is best for checking if water is completely gone?',
        answer:
          'Play the Harmonic Chime and White Noise briefly. High frequencies recover crispness immediately once water clears the outer grille.',
      },
      {
        question: 'Why does Brown Noise sound much deeper than White Noise?',
        answer:
          'Brown Noise decreases 6 dB per octave as frequency rises, emphasizing warm bass and filtering out harsh high-frequency hiss.',
      },
      {
        question: 'Are these noise signals generated live or downloaded?',
        answer:
          'All noise buffers are synthesized mathematically inside your browser using the Web Audio API, requiring zero external audio downloads.',
      },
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
    scienceTitle: 'Diagnosing earbud driver imbalance, mesh blockages, and phase wiring',
    scienceParagraphs: [
      'In-ear headphones sit millimeters from your eardrum inside a sealed ear canal, making tiny variations in driver sensitivity or blocked mesh immediately noticeable. Before returning headphones under warranty, structured channel, sweep, and bass-pulse checks quickly isolate whether the fault is hardware, cable, or hygiene.',
      'Our Headphone Tester stays capped at conservative, ear-safe gain levels so sudden sweeps never shock sensitive in-ear drivers. Running isolated Left and Right chimes confirms correct orientation and uncovers swapped jack soldering on third-party cables.',
      'Next, running the automated Driver Sweep checks whether stereo imaging stays locked dead-center as frequency climbs from 80 Hz toward 14,000 Hz. If the sound image pulls noticeably left or right at high frequencies only, dry wax across one nozzle grille is almost always the reason.',
    ],
    diagnostics: [
      {
        symptom: 'One earbud is 50% quieter during treble sweep but normal on bass',
        cause: 'Earwax or moisture film blocking high frequencies in one nozzle mesh',
        action: 'Remove silicone tip, clean gently with dry cotton swab and soft brush, re-test.',
      },
      {
        symptom: 'Buzzing rattle in one ear cup during Bass Pulse',
        cause: 'Stray hair touching the driver diaphragm or loose baffle plate',
        action: 'Inspect inner foam pad carefully under flashlight and lift away trapped hair.',
      },
      {
        symptom: 'Sound cuts out when moving 3.5 mm jack plug slightly',
        cause: 'Oxidized plug contacts or broken internal cable strain relief',
        action: 'Clean plug contacts with dry cloth and test on another device to confirm cable fault.',
      },
    ],
    faqs: [
      {
        question: 'Can I play Water Eject directly inside my ears with earbuds on?',
        answer:
          'Never wear earbuds or headphones while running high-volume Water Eject tones. Always take them out of your ears and use Gentle mode at moderate volume.',
      },
      {
        question: 'Why does my Bluetooth earbud pair lose stereo separation occasionally?',
        answer:
          'Check whether your phone switched to mono communication audio because a background app opened the earbud microphone.',
      },
      {
        question: 'How safe is Driver Sweep for studio monitors and IEMs?',
        answer:
          'Because Headphone Test skips aggressive boost curves and keeps levels controlled, it is completely safe for sensitive IEMs at 30–50% system volume.',
      },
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
    scienceTitle: 'Testing microphone sensitivity, water-blocked pinholes, and input clipping locally',
    scienceParagraphs: [
      'After dropping a phone in water or pocket dust, people often fix the loud speaker yet forget the tiny microphone pinhole located right beside the charging port. A single micro-droplet spanning that pin-sized acoustic hole makes voice calls sound distant, robotic, or muffled.',
      'Using standard browser MediaDevices and Web Audio AnalyserNode processing, this tester measures live decibel peaks and displays real-time voice waveform energy without ever sending a byte over the network. Recording a short 5-second sample lets you hear yourself just as callers hear you.',
      'When speaking normally 15–20 cm from your device, healthy microphones register smooth peaks without flat-topping at 100% distortion. Weak readings paired with loud background hiss point toward clogged mesh, a pinched phone case cutout, or an active noise-cancellation mic malfunction.',
    ],
    diagnostics: [
      {
        symptom: 'Voice sounds underwater on recorded playback clip',
        cause: 'Water droplet trapped inside bottom or rear microphone pinhole',
        action: 'Tap phone gently pinhole-down over dry tissue and allow 1–2 hours air drying.',
      },
      {
        symptom: 'Meter barely moves unless shouting directly into phone',
        cause: 'Dust plug inside pinhole or case misalignment blocking mic opening',
        action: 'Remove phone case and test again; inspect pinhole gently with bright flashlight.',
      },
      {
        symptom: 'Browser denies microphone access immediately',
        cause: 'Site microphone permission blocked earlier in Chrome or Safari',
        action: 'Tap the lock icon beside the address bar, set Microphone to Allow, and reload.',
      },
    ],
    faqs: [
      {
        question: 'Are my voice test clips saved or sent to any server?',
        answer:
          'No. Everything stays purely inside your device RAM via browser Blob memory and deletes automatically as soon as you clear or close the tab.',
      },
      {
        question: 'Can I play Water Eject sound to dry my phone microphone?',
        answer:
          'Do not rely on speaker tones alone for microphones; mics sit in sealed chambers. Gently tapping downward and letting room air circulate dries pinholes safely.',
      },
      {
        question: 'Why does my Bluetooth headset mic sound lower quality than my phone mic?',
        answer:
          'Bluetooth Hands-Free profiles compress speech around 8–16 kHz sample rates, which naturally sounds narrower than your phone built-in condenser mics.',
      },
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
    scienceTitle: 'What 500 Hz to 18,000 Hz treble steps reveal about speakers and hearing limits',
    scienceParagraphs: [
      'Upper treble clarity above 8,000 Hz is the first range to fade both in aging speaker tweeters and inside clogged phone grilles. Stepping calmly from 500 Hz speech fundamentals up toward 18,000 Hz gives audio enthusiasts a quick reference check for both speaker high-end roll-off and personal listening sensitivity.',
      'Every step uses smooth fade-in and fade-out envelopes at conservative gain so transitions never click or startle listeners. Testing first with phone speakers and then repeating with good wired headphones helps separate hardware limitations from ear perception.',
      'Remember that consumer audio gear is uncalibrated compared to clinical soundproof booths: ambient fan noise, SBC Bluetooth compression, and ear-tip fit significantly affect thresholds above 14 kHz. Treat results as helpful reference observations rather than medical health advice.',
    ],
    diagnostics: [
      {
        symptom: 'Nothing audible above 12,000 Hz on Bluetooth earbuds',
        cause: 'Low-bandwidth Bluetooth codec or clogged earbud mesh',
        action: 'Test with wired headphones at 35% volume in a quiet room to compare accurately.',
      },
      {
        symptom: 'Clicking sound instead of clear tone above 15 kHz',
        cause: 'Hardware speaker limiting or sample-rate aliasing on old devices',
        action: 'Lower device volume slightly and check whether wired headphones sound smoother.',
      },
      {
        symptom: 'One ear hears 14 kHz clearly while the other stops at 10 kHz',
        cause: 'Earbud mesh blockage, temporary congestion, or ear asymmetry',
        action: 'Swap left and right buds briefly; consult an audiologist for medical ear concerns.',
      },
    ],
    faqs: [
      {
        question: 'Is this tool a substitute for a clinical hearing exam?',
        answer:
          'No. Browser audio hardware is uncalibrated and cannot replace standardized clinical audiometry performed by a licensed audiologist.',
      },
      {
        question: 'What is a typical audible upper limit for healthy adults?',
        answer:
          'Young listeners often hear up to 17–19 kHz, while adults commonly perceive 13–16 kHz depending on environment, speaker hardware, and age.',
      },
      {
        question: 'Why keep volume around 30–40% during upper-frequency steps?',
        answer:
          'High frequencies carry intense perceived sharpness even when quiet. Keeping volume gentle prevents ear fatigue and protects delicate inner-ear hair cells.',
      },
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
