import type { GuideArticle } from '../types/speaker';

export const GUIDES: GuideArticle[] = [
  {
    slug: 'how-165hz-water-eject-works',
    title: 'How 165 Hz Sound Waves Push Water Out of Phone Speakers',
    excerpt:
      'Understand the acoustics behind water-ejection tones, why surface tension traps droplets in micro-mesh grilles, and when sound waves actually solve the problem.',
    category: 'Acoustic Science',
    readTime: '6 min read',
    publishedDate: 'November 18, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/hero_acoustic_water_1798127235994.jpg',
    relatedToolSlug: 'water-eject',
    keyTakeaway:
      'Sound waves do not evaporate water; they physically vibrate the speaker diaphragm so rapidly that trapped droplets break free from mesh surface tension and push outward.',
    sections: [
      {
        heading: 'Why Trapped Water Makes Your Speaker Sound Muffled',
        paragraphs: [
          'Modern smartphones pack high-output micro-speakers behind water-resistant hydrophobic meshes. While these tight membranes stop liquid from flooding the motherboard, water droplets can cling directly inside the tiny perforations separating the speaker cone from open air.',
          'Because liquid is hundreds of times denser than air, a thin film sitting across the grille dampens high-frequency sound waves immediately. Vocals lose crispness, ringtones sound hollow, and volume can drop by 40 to 70 percent even though the internal driver is undamaged.',
        ],
      },
      {
        heading: 'The Role of Resonance and 165 Hz Sine Waves',
        paragraphs: [
          'Every miniature speaker enclosure has a physical excursion sweet spot where the diaphragm moves back and forth by the widest safe distance without overheating the voice coil. Across most iPhone, Android, and smartwatch drivers, that sweet spot lands between 150 Hz and 200 Hz—with 165 Hz widely proven as the most reliable general-purpose ejection tone.',
          'Playing a steady, pure sine wave around 165 Hz turns the speaker into a rapid miniature air pump. Repeated pressure pulses flex the diaphragm forward and back 165 times every second, overcoming the capillary attraction holding tiny water beads inside the grille.',
        ],
        bullets: [
          'Steady 165 Hz sine waves avoid harsh harmonic distortion while maximizing smooth air displacement.',
          'Lower sweeps down to 130 Hz help nudge heavier droplets behind wider laptop or Bluetooth grilles.',
          'Pulsed bursts break persistent surface tension when a continuous tone stops releasing mist.',
        ],
      },
      {
        heading: 'Why Angle and Volume Matter More Than Duration',
        paragraphs: [
          'Sound vibrations loosen water, but gravity finishes the job. Running an ejection tone with the screen facing straight up simply bounces droplets onto the mesh where they settle again. Holding the phone slightly tilted with the speaker pointing downward lets each vibrating bead roll cleanly onto a towel.',
          'Set media volume between 80% and 100% for short 30-second bursts. Playing a tone for ten consecutive minutes rarely improves results over two focused cycles with gentle blotting in between.',
        ],
      },
      {
        heading: 'When Sound Ejection Is Not Enough',
        paragraphs: [
          'Acoustic cleaning works best for clear fresh water sitting inside the outer speaker grille. If your device was dropped in sugary soda, saltwater, soapy bathwater, or coffee, sound alone will leave sticky or corrosive residue behind once moisture dries.',
          'Similarly, if the device was submerged deeper than its IP rating or continues showing liquid-detection charging alerts hours later, power it down and consult an authorized repair technician.',
        ],
      },
    ],
  },
  {
    slug: 'first-15-minutes-wet-phone-checklist',
    title: 'Dropped Your Phone in Water? The First 15 Minutes Emergency Checklist',
    excerpt:
      'Skip the rice myth. Follow these exact immediate steps to prevent short circuits, clear liquid safely from ports, and restore speaker audio without causing extra damage.',
    category: 'Emergency Care',
    readTime: '7 min read',
    publishedDate: 'November 24, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_water_rescue_1798127234690.jpg',
    relatedToolSlug: 'water-eject',
    keyTakeaway:
      'Unplug immediately, wipe external moisture dry, skip uncooked rice and hair dryers, and wait until charging ports are completely dry before plugging in power.',
    sections: [
      {
        heading: 'Step 1: Unplug Power and Remove Cases Immediately',
        paragraphs: [
          'Your top priority is stopping electricity from bridging damp connectors. If your phone is connected to a cable or wireless charger, remove power first. Slip off any protective case, silicone sleeve, or screen bumper—trapped water lingers inside case cutouts long after the back panel feels dry.',
          'For older phones with removable batteries or SIM trays, wipe the exterior dry before sliding out the tray so stray droplets do not get pulled deeper inside the frame.',
        ],
      },
      {
        heading: 'Step 2: Dry the Exterior and Tap Gently Downward',
        paragraphs: [
          'Pat the entire housing dry with a clean lint-free microfiber cloth or soft cotton towel. Hold the phone vertically with the charging port and bottom speaker pointing straight toward the floor, then tap the side gently against your open palm five or six times.',
          'This dislodges the largest pooled droplets before you ever run an acoustic water-eject tone, cutting drying time dramatically.',
        ],
      },
      {
        heading: 'Three Popular Myths You Should Avoid',
        paragraphs: [
          'Well-meaning advice online frequently causes far worse damage than the water itself:',
        ],
        bullets: [
          'Skip uncooked rice: Fine starch dust enters charging ports and acoustic mesh, mixing with moisture to form a gummy paste. Rice absorbs moisture slower than open moving air.',
          'Skip hair dryers and ovens: High heat weakens waterproof adhesive seals, warps speaker membranes, and can permanently degrade lithium-ion batteries.',
          'Skip shaking violently: Forceful shaking can fling water from a sealed speaker channel toward internal camera lenses or microphone gaskets.',
        ],
      },
      {
        heading: 'Step 3: Eject Speaker Moisture and Ventilate',
        paragraphs: [
          'Once exterior surfaces look dry and your phone boots normally without warning indicators, run two short 30-second Water Eject cycles with the speaker facing downward. Dab away any beads that collect on the grille edge after each cycle.',
          'After ejecting visible moisture, place the device in a cool, dry room with gentle airflow—a desk fan aimed nearby works far better than sealed bags. Wait at least several hours before connecting a wired charger.',
        ],
      },
    ],
  },
  {
    slug: 'clean-dust-and-lint-from-speaker-grille',
    title: 'How to Clean Dust and Lint from Speaker Grilles Without Damaging Mesh',
    excerpt:
      'Pocket lint silently reduces ringtone and call volume over months. Learn how to combine safe frequency sweeps with gentle dry tools to restore crisp sound.',
    category: 'Maintenance',
    readTime: '5 min read',
    publishedDate: 'December 2, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_dust_cleaning_1798127238650.jpg',
    relatedToolSlug: 'dust-cleaner',
    keyTakeaway:
      'Use multi-frequency sound sweeps to loosen compacted lint, then sweep outward gently with a dry soft-bristle brush—never poke sharp metal objects into the holes.',
    sections: [
      {
        heading: 'Recognizing Dust Buildup vs. Speaker Failure',
        paragraphs: [
          'Before assuming your speaker is blown, inspect the earpiece and bottom grille under a bright flashlight. Compacted grey lint, makeup powder, and fine pocket fibers gradually form an acoustic blanket across the mesh perforations.',
          'Dust buildup typically lowers maximum volume evenly without harsh tearing distortion. If voices sound far away during calls even at maximum earpiece volume, clogged mesh is the number-one culprit.',
        ],
      },
      {
        heading: 'Running a Safe Acoustic Dust Sweep',
        paragraphs: [
          'Unlike water droplets, dry fibers cling unevenly across different regions of the speaker grille. Playing a varied frequency sweep between 110 Hz and 480 Hz vibrates both the enclosure and the internal diaphragm across multiple resonant nodes.',
          'Run the Dust & Lint Cleaner tool for 45 seconds while angling the grille downward over a plain sheet of paper. You will often see fine specks shake free during the pulsed transitions.',
        ],
      },
      {
        heading: 'Safe Physical Tools for Stubborn Lint',
        paragraphs: [
          'After loosening particles acoustically, finish the exterior holes with the right tools:',
        ],
        bullets: [
          'A clean, dry soft-bristle paintbrush or unused soft toothbrush swept lightly sideways across the openings.',
          'Low-tack painter tape pressed gently over the grille and peeled back immediately to lift surface fuzz.',
          'Never use sewing needles, paperclips, safety pins, or high-pressure canned air nozzles—one slip tears the waterproof acoustic film permanently.',
        ],
      },
      {
        heading: 'Verifying Improvement with a Quick Clarity Check',
        paragraphs: [
          'Play a short chime or pink noise sweep using the Speaker Check tool after brushing. If volume improves noticeably but still favors one side, check your phone audio balance accessibility setting before assuming hardware damage.',
        ],
      },
    ],
  },
  {
    slug: 'diagnose-blown-or-crackling-speaker',
    title: 'Stereo, Bass & Distortion Testing: How to Diagnose a Blown Speaker',
    excerpt:
      'Not every crackle means a dead driver. Use structured left/right panning, sine sweeps, and bass tests to tell software glitches apart from physical hardware wear.',
    category: 'Diagnostics',
    readTime: '6 min read',
    publishedDate: 'December 8, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_studio_audio_1798127236136.jpg',
    relatedToolSlug: 'stereo-test',
    keyTakeaway:
      'Test across two different sources, verify mono/balance settings, and listen to a smooth 60–400 Hz sine sweep to distinguish rattling loose parts from a torn speaker cone.',
    sections: [
      {
        heading: 'Start with Software & Channel Balance Checks',
        paragraphs: [
          'Surprisingly often, uneven or muted speakers originate from system software rather than damaged hardware. Accessibility settings on iOS, Android, Windows, and macOS include a left/right balance slider that can accidentally drift off center.',
          'Open the Stereo Left & Right Test tool and trigger each side separately. Confirm Mono Audio is disabled, Bluetooth is disconnected, and no third-party equalizer app is boosting extreme bass frequencies.',
        ],
      },
      {
        heading: 'Running a Clean Sine Sweep to Catch Rattles',
        paragraphs: [
          'Music masks small speaker defects because dozens of instruments play simultaneously. A single pure sine wave from the Frequency Tone Generator exposes exactly where distortion begins.',
          'Set volume to 50% and sweep slowly from 100 Hz up to 2,000 Hz. Watch for three distinct symptoms:',
        ],
        bullets: [
          'Fuzzy buzz only at one narrow frequency (e.g., 320 Hz): Usually a loose screw, vibrating case edge, or speck of metal debris on the diaphragm.',
          'Continuous scraping or static at every volume level: Often indicates a rubbed voice coil or torn paper/polymer surround.',
          'Complete silence from one side across all frequencies: Check balance first, then suspect a disconnected flex cable or failed channel.',
        ],
      },
      {
        heading: 'Testing Bass Limits Safely',
        paragraphs: [
          'Use the Bass & Subwoofer Test at moderate volume rather than full blast. Compact smartphone speakers naturally roll off frequencies under 120 Hz—hearing silence at 35 Hz on a phone is normal physics, not a defect.',
        ],
      },
    ],
  },
  {
    slug: 'muffled-iphone-android-after-rain',
    title: 'Fixing Muffled iPhone & Android Speakers After Rain, Shower Steam, or Workouts',
    excerpt:
      'Compare brand-specific water-resistant designs across iPhone, Samsung Galaxy, Pixel, and Xiaomi phones, plus practical steps for clearing steam condensation.',
    category: 'Device Guides',
    readTime: '6 min read',
    publishedDate: 'December 12, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_water_rescue_1798127234690.jpg',
    relatedToolSlug: 'speaker-test',
    keyTakeaway:
      'Humidity and sweat leave faint films inside micro-speakers just like splashes. Keep steam away from phones regularly and dry grilles promptly using Gentle or Standard sweeps.',
    sections: [
      {
        heading: 'Why Shower Steam Sneaks Past Water-Resistance Ratings',
        paragraphs: [
          'IP67 and IP68 ratings test phones against cool, still liquid water—not hot pressurized shower spray or warm steam vapor. Microscopic steam molecules diffuse more easily past rubber seals and condense into tiny beads once your phone cools down.',
          'If your speaker sounds faint every morning after bringing your phone into the bathroom, condensation across the earpiece or bottom grille is the likely cause.',
        ],
      },
      {
        heading: 'Brand-Specific Quick Checks',
        paragraphs: [
          'Different smartphones place speakers and microphones in distinct cutouts:',
        ],
        bullets: [
          'iPhone (bottom right grille + top earpiece): Point the Lightning/USB-C edge downward while running Standard 165 Hz eject. Note the left bottom grille often hides the microphone.',
          'Samsung Galaxy & Google Pixel: Dual stereo output relies on both the top earpiece slit and bottom port; run one cycle with the top pointed down and one with the bottom pointed down.',
          'Xiaomi / Redmi / Poco devices: If your model includes a built-in Clear Speaker toggle in Settings, combine it with the Deep Clean mode for stubborn droplets.',
        ],
      },
      {
        heading: 'Post-Workout Sweat Prevention',
        paragraphs: [
          'Sweat contains salt minerals that dry into thin white crystals along speaker mesh. After heavy workouts or rain runs, lightly wipe the grille with a barely damp fresh-water cloth (never soaking), dry immediately, and run a single Gentle water-eject cycle.',
        ],
      },
    ],
  },
  {
    slug: 'laptop-tablet-smartwatch-speaker-care',
    title: 'Laptop, Tablet & Smartwatch Water Removal Guide',
    excerpt:
      'Spills on laptops and wet smartwatches require gentler handling than phones. Learn how to eject moisture from tiny watch ports and protect laptop keyboards.',
    category: 'Device Guides',
    readTime: '5 min read',
    publishedDate: 'December 17, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_studio_audio_1798127236136.jpg',
    relatedToolSlug: 'headphone-test',
    keyTakeaway:
      'Smartwatches respond well to short Gentle water-eject bursts, while liquid-spilled laptops must be powered off completely and dried before running any audio tests.',
    sections: [
      {
        heading: 'Smartwatches & Fitness Trackers',
        paragraphs: [
          'Many modern watches feature built-in water-lock ejection sounds, yet secondary speakers or Bluetooth buds often stay muffled after swimming. Use the Gentle mode at 65–80% volume with the watch speaker slot pointed down toward a dry towel.',
          'Wait 60 seconds between cycles so fine mist droplets coalesce and drain cleanly rather than recirculating inside the bezel.',
        ],
      },
      {
        heading: 'Tablets with Quad Stereo Speakers',
        paragraphs: [
          'Tablets place speakers at opposite corners. Use the Stereo Left & Right Test tool to confirm which corner sounds muffled before running targeted ejections tilted toward that specific edge.',
        ],
      },
      {
        heading: 'Critical Safety Rule for Laptops',
        paragraphs: [
          'Unlike sealed smartphones, laptops pull cooling air through keyboards, hinges, and underside vents. Never turn on a laptop immediately after a spill just to play a speaker-cleaning sound.',
          'Shut it down immediately, unplug the charger, flip it open in a tent shape over a towel for 24–48 hours, and have a technician inspect internal corrosion if anything other than plain water entered the chassis. Only run speaker tests once you are certain the system is completely dry.',
        ],
      },
    ],
  },
  {
    slug: 'speaker-mesh-vs-microphone-hole-cleaning',
    title: 'Speaker Grille vs. Microphone Pinhole: How to Clean Both Without Breaking Seals',
    excerpt:
      'Many people accidentally poke needles into bottom microphone pinholes thinking they are clearing dust. Learn how to tell every port apart and clean safely.',
    category: 'Maintenance',
    readTime: '6 min read',
    publishedDate: 'December 21, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_dust_cleaning_1798127238650.jpg',
    relatedToolSlug: 'mic-test',
    keyTakeaway:
      'Bottom edges contain both speaker slots and tiny sealed microphone pinholes. Acoustic tones clear speaker grilles, while microphones need gentle downward tapping and open airflow—never metal pins.',
    sections: [
      {
        heading: 'Identifying Ports Along the Bottom Edge of Your Phone',
        paragraphs: [
          'Look closely beside the USB-C or Lightning charging port on modern phones. On most devices, a row of four to six openings serves as the loudspeaker grille, while one isolated circular pinhole sits nearby—often mistakenly confused with the SIM eject hole or a secondary speaker vent.',
          'Inside that tiny microphone pinhole sits a sensitive MEMS diaphragm recessed behind an angled acoustic tunnel. While the opening appears empty under casual inspection, inserting a needle or paperclip easily punctures the internal environmental seal or tears the silicon sensor.',
        ],
      },
      {
        heading: 'How to Clean Each Opening Safely',
        paragraphs: [
          'Separating speaker cleaning from microphone care prevents permanent call-quality loss:',
        ],
        bullets: [
          'Multi-hole speaker grilles: Run a 45-second Dust Cleaner sweep pointing downward, then brush lightly across the outside surface with a dry, soft-bristle brush.',
          'Earpiece slits along the top bezel: Sweep with low-tack painter tape pressed flat and lifted straight upward so compacted skin oils release cleanly.',
          'Tiny circular microphone pinholes: Never use pins, compressed air, or liquid cleaner. Tap gently downward over a tissue and run the Microphone Input Tester to confirm clean speech levels.',
        ],
      },
      {
        heading: 'Testing Voice Clarity After Drying or Brushing',
        paragraphs: [
          'Once the outside frame looks spotless, record a 5-second voice check inside our Microphone Input Tester. Listen closely for crisp consonants and steady background silence before jumping on important phone calls.',
        ],
      },
    ],
  },
  {
    slug: 'monsoon-humidity-and-saltwater-speaker-rescue',
    title: 'Monsoon Rain, Pool Chlorine, and Saltwater Spills: Complete Speaker Survival Guide',
    excerpt:
      'Fresh rainwater evaporates cleanly after acoustic ejection, whereas salty ocean water and sugary drinks corrode contacts rapidly. Know exactly how to respond to every liquid.',
    category: 'Emergency Care',
    readTime: '7 min read',
    publishedDate: 'December 23, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_water_rescue_1798127234690.jpg',
    relatedToolSlug: 'water-eject',
    keyTakeaway:
      'Rainwater and clean splashes respond immediately to 165 Hz water ejection, while saltwater, chlorinated pools, and sweet beverages require thorough clean-air drying and technician inspection.',
    sections: [
      {
        heading: 'Not All Liquids Behave the Same Inside a Speaker Grille',
        paragraphs: [
          'During heavy monsoon commutes or sudden rainstorms, cool rainwater settles primarily across outer grille pores and microphone bezels. Because rainwater leaves minimal dissolved residue, running two focused Water Eject cycles with the speaker angled downward clears muffling reliably within minutes.',
          'Saltwater, swimming pool water, tea, and carbonated sodas behave very differently. As moisture dries, dissolved minerals, sugar crystals, and chlorine salts precipitate directly onto copper voice-coil leads and hydrophobic mesh surfaces—accelerating green oxidation even days after the splash.',
        ],
      },
      {
        heading: 'Immediate Action Plan by Liquid Type',
        paragraphs: [
          'Match your response to what contacted the device:',
        ],
        bullets: [
          'Clean rainwater or tap splash: Blot dry, remove the protective case, run Standard 165 Hz followed by Pulse Burst, and allow 30 minutes of airflow before charging.',
          'Pool chlorine or mild sweat: Dab the grille gently with a barely damp distilled-water microfiber cloth (never run under a faucet), wipe dry immediately, and eject surface moisture with Gentle mode.',
          'Ocean saltwater, milk, coffee, or juice: Power the device down completely, wipe external edges dry, skip high-heat drying or rice, and bring it to a service center for safe isopropyl ultrasonic cleaning.',
        ],
      },
      {
        heading: 'Preventing Humidity Buildup in Pocket Cases',
        paragraphs: [
          'Tight silicone phone cases trap rain mist against side rails and bottom grilles for hours after you step indoors. Make it a habit to pop off your case for ten minutes after walking through rain so air circulates freely around every acoustic opening.',
        ],
      },
    ],
  },
  {
    slug: 'bluetooth-earbuds-one-side-quieter-fix',
    title: 'One Earbud or AirPod Quieter Than the Other? Cleaning, Balance & Driver Checks',
    excerpt:
      'Before replacing wireless earbuds under warranty, walk through these exact mesh cleaning steps, OS accessibility checks, and channel sweeps to fix lopsided audio.',
    category: 'Diagnostics',
    readTime: '6 min read',
    publishedDate: 'December 25, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_studio_audio_1798127236136.jpg',
    relatedToolSlug: 'headphone-test',
    keyTakeaway:
      'Over 80% of one-sided quiet earbud complaints trace back to blocked nozzle mesh or accidental phone balance drift rather than a dead driver.',
    sections: [
      {
        heading: 'Check Software Balance Before Touching Hardware',
        paragraphs: [
          'Both iOS and Android store an independent Left/Right audio balance slider inside Accessibility settings. Even a tiny accidental nudge shifts 20% or more loudness to one ear across every Bluetooth device paired to that phone.',
          'Connect your earbuds, open the Stereo Left & Right Test tool at 40% volume, and trigger Left Only and Right Only. If moving the tool balance slider corrects loudness cleanly, re-center your phone Accessibility slider and turn off Mono Audio.',
        ],
      },
      {
        heading: 'Inspecting and Cleaning Earbud Acoustic Mesh Safely',
        paragraphs: [
          'In-ear buds warm up inside ear canals during exercise, softening fine earwax that gradually seals the metallic nozzle mesh. Because high frequencies have tiny wavelengths, even a translucent wax film blocks crisp treble and makes that side sound hollow.',
        ],
        bullets: [
          'Remove silicone or foam ear tips and wash only the rubber tips in mild warm soapy water; dry completely before reattaching.',
          'Hold the earbud nozzle pointing downward and sweep gently across the metal mesh with a clean, dry soft-bristle brush.',
          'Optionally play Gentle mode at moderate volume (with buds OUT of your ears) to shake dry specks free over tissue paper.',
        ],
      },
      {
        heading: 'Confirming Balanced Frequency Response',
        paragraphs: [
          'Re-seat the clean earbuds and run the Driver Sweep inside our Headphone & Earbud Tester below 50% volume. When both left and right images stay dead-center from bass into high treble, both drivers are matched properly.',
        ],
      },
    ],
  },
  {
    slug: 'web-audio-speaker-testing-frequency-chart',
    title: 'Speaker Frequency Response Guide: What 20 Hz to 20,000 Hz Means on Real Devices',
    excerpt:
      'Confused why 30 Hz bass sounds silent on a smartphone or why 18 kHz disappears on Bluetooth? Use this practical frequency map to benchmark any speaker accurately.',
    category: 'Acoustic Science',
    readTime: '6 min read',
    publishedDate: 'December 27, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/hero_acoustic_water_1798127235994.jpg',
    relatedToolSlug: 'tone-generator',
    keyTakeaway:
      'Healthy phones cleanly reproduce roughly 140 Hz to 15 kHz, laptops reach 90 Hz to 16 kHz, and only dedicated subwoofers or large over-ear headphones deliver true 20–50 Hz sub-bass.',
    sections: [
      {
        heading: 'Why Small Speakers Cannot Physics-Cheat Sub-Bass',
        paragraphs: [
          'Reproducing a 30 Hz wave requires moving an enormous volume of air cleanly. A smartphone micro-speaker diaphragm spans roughly one centimeter wide and pushes less than a millimeter outward—physically incapable of pressurizing a room at 30 Hz.',
          'When testing phones in our Bass Test or Tone Generator, hearing smooth warmth starting around 120–160 Hz is completely healthy. Manufacturers often simulate bass perceptually by boosting harmonic overtones between 160 Hz and 250 Hz.',
        ],
      },
      {
        heading: 'Practical Frequency Benchmarks Across Everyday Gear',
        paragraphs: [
          'Compare what your equipment should reproduce cleanly when running a steady sine sweep:',
        ],
        bullets: [
          '20 – 60 Hz (Sub-Bass): Felt physically on powered home subwoofers, car audio systems, and good over-ear headphones; naturally inaudible on phone speakers.',
          '60 – 250 Hz (Upper Bass & Water Eject Band): Primary excursion zone for portable Bluetooth speakers (60–120 Hz) and phone water-ejection resonance (145–185 Hz).',
          '250 Hz – 4,000 Hz (Vocals & Clarity): Core speech, ringtones, and notification chimes. Muffled audio here points immediately toward trapped water or packed pocket lint.',
          '4,000 – 20,000 Hz (Treble & Air): Cymbals, crisp consonants, and spatial sparkle. Bluetooth SBC compression and dust buildup reduce response noticeably above 13–15 kHz.',
        ],
      },
      {
        heading: 'Running a Controlled Calibration Sweep',
        paragraphs: [
          'Open the Frequency Tone Generator at 35% volume on Sine mode and sweep upward slowly from 100 Hz to 10,000 Hz. Any sudden buzz or volume drop inside the 300–3,000 Hz vocal core indicates physical debris, moisture, or enclosure looseness worth investigating immediately.',
        ],
      },
    ],
  },
  {
    slug: 'iphone-water-eject-shortcut-vs-web-tool',
    title: 'iPhone Speaker Cleaner & Water Eject: Browser Tool vs. Siri Shortcut Guide',
    excerpt:
      'Compare how browser-based 165 Hz water ejection stacks up against the Apple Water Eject shortcut on iPhone, plus exact Silent Switch and earpiece tips for iOS.',
    category: 'Device Guides',
    readTime: '6 min read',
    publishedDate: 'December 28, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/hero_acoustic_water_1798127235994.jpg',
    relatedToolSlug: 'water-eject',
    keyTakeaway:
      'On iPhone, always switch off the side Silent button before pressing Play so Safari outputs full acoustic excursion through the bottom grille and top earpiece.',
    sections: [
      {
        heading: 'Why Browser Water Ejection Beats Installing Random App Store Cleaners',
        paragraphs: [
          'Whenever an iPhone falls near water, many App Store cleaner apps display full-screen paywalls or monthly subscriptions before playing a single tone. Running calibrated 165 Hz sound directly inside Safari using our Water Eject tool requires zero downloads, costs nothing, and starts in two taps.',
          'Unlike static shortcut audio clips locked to one short loop, interactive browser controls let you pick Standard (165 Hz), Gentle (195 Hz), Deep Clean sweeps, or Pulse Burst transitions with adjustable 15 to 60 second cycles and Loudness Boost.',
        ],
      },
      {
        heading: 'Three Essential iPhone Checks Before Running Any Sound',
        paragraphs: [
          'iOS routes and mutes web audio differently from regular phone calls. Follow these three quick settings checks:',
        ],
        bullets: [
          'Flip the Ring/Silent switch off (no orange stripe visible) or disable Silent Mode in Control Center so Safari outputs sound.',
          'Disconnect AirPods or car Bluetooth temporarily so waves drive the wet internal iPhone speakers.',
          'Remember that along the bottom edge of modern iPhones, one side grille houses the speaker while the opposite grille hides the primary microphone—tilt both edges downward and avoid poking pins into either slot.',
        ],
      },
      {
        heading: 'Checking Both iPhone Stereo Channels Afterward',
        paragraphs: [
          'Once droplets clear from the bottom speaker and top earpiece, run the Stereo Left & Right Test to confirm crisp stereo balance, and wait for any iOS "Liquid Detected in USB-C / Lightning Connector" alert to clear naturally before plugging in power.',
        ],
      },
    ],
  },
  {
    slug: 'samsung-xiaomi-redmi-clear-speaker-sound',
    title: 'Samsung, Xiaomi, Redmi & OnePlus Speaker Cleaner: Built-In Feature vs. 165 Hz Sweep',
    excerpt:
      'Find where MIUI/HyperOS hides the built-in Clear Speaker switch, why Samsung Galaxy and OnePlus phones need browser sweeps, and how to clear dual grilles properly.',
    category: 'Device Guides',
    readTime: '6 min read',
    publishedDate: 'December 29, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_dust_cleaning_1798127238650.jpg',
    relatedToolSlug: 'dust-cleaner',
    keyTakeaway:
      'Xiaomi and Redmi offer a 30-second MIUI Clear Speaker utility in Additional Settings, while Samsung Galaxy, Pixel, and OnePlus users get deeper multi-frequency dust and water ejection straight from the browser.',
    sections: [
      {
        heading: 'Built-In Clear Speaker on Xiaomi, Redmi & Poco Phones',
        paragraphs: [
          'If you carry a Xiaomi, Redmi, or Poco smartphone running MIUI or HyperOS, open Settings → Additional Settings → Clear Speaker to trigger a preset 30-second audio tone. While convenient for light lint, that single fixed cycle sometimes stops before persistent water beads release.',
          'Combining Xiaomi built-in playback with our Deep Clean or Dust & Lint Cleaner (110–480 Hz) lets you target both lower moisture droplets and higher-frequency pocket dust across repeated controlled passes.',
        ],
      },
      {
        heading: 'Clearing Samsung Galaxy, Google Pixel & OnePlus Stereo Speakers',
        paragraphs: [
          'Samsung Galaxy, Google Pixel, and OnePlus phones do not include a built-in acoustic cleaner toggle inside Android settings. Instead, opening a calibrated Web Audio generator gives immediate control over volume, boost level, and cycle length.',
        ],
        bullets: [
          'Turn off Dolby Atmos or third-party bass equalizers temporarily so pure 165 Hz sine excursion runs cleanly.',
          'For dual-speaker Galaxy and OnePlus phones, run one 30-second cycle tilted bottom-down, then flip and tilt the top earpiece edge downward.',
          'Finish with a gentle stroke from a dry soft-bristle brush across the bottom grille to lift loosened dust fibers.',
        ],
      },
      {
        heading: 'Verifying Voice Clarity and Moisture Reset',
        paragraphs: [
          'If Samsung displays a moisture warning inside the USB-C port, keep cables unplugged, dry the frame with room-temperature airflow, run two short Water Eject cycles, and confirm clear output with the Volume & Clarity Check chime.',
        ],
      },
    ],
  },
  {
    slug: 'fix-crackling-or-scattered-speaker-sound',
    title: 'How to Fix Crackling, Distorted, or Scattered Phone Speaker Sound Step by Step',
    excerpt:
      'Voices breaking up, scattered buzzing during videos, or fuzzy distortion? Use targeted frequency sweeps and balance checks to fix software or debris-related distortion.',
    category: 'Diagnostics',
    readTime: '6 min read',
    publishedDate: 'December 30, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_studio_audio_1798127236136.jpg',
    relatedToolSlug: 'tone-generator',
    keyTakeaway:
      'Scattered or crackling speaker audio often stems from trapped dust specks, loose cases, Bluetooth codec glitches, or residual moisture—all testable in under three minutes.',
    sections: [
      {
        heading: 'Why Sound Turns Crackly or Scattered Suddenly',
        paragraphs: [
          'When phone audio suddenly turns fuzzy, metallic, or scattered during calls and reels, users often jump straight to replacing hardware. In reality, three everyday culprits create identical symptoms: fine magnetic dust clinging to the speaker diaphragm, lingering moisture droplets inside the mesh, or an accessory case edge rattling sympathetically.',
          'Running a smooth single-frequency tone makes separating temporary debris from permanent driver damage effortless compared to listening to complex music.',
        ],
      },
      {
        heading: 'Four-Step Diagnostic Routine to Isolate Distortion',
        paragraphs: [
          'Walk through these steps at 50% volume before visiting a repair shop:',
        ],
        bullets: [
          'Remove the protective case: Tight camera rings and bumper lips rattle at 200–400 Hz, mimicking a broken speaker.',
          'Run Dust & Lint Cleaner pointing downward: Shakes loose gritty dust specks sitting against the cone surround.',
          'Sweep slowly from 100 Hz to 2,000 Hz in the Tone Generator (Sine mode): Check whether buzzing happens at one exact pitch (debris/case vibration) or scrapes continuously across every frequency (worn coil).',
          'Test wired headphones: If distortion also appears inside headphones, reboot the phone or clear problematic media/equalizer apps.',
        ],
      },
      {
        heading: 'When Replacement Is Genuinely Needed',
        paragraphs: [
          'If pure sine waves still scrape harshly across medium volume after ejecting moisture, removing the case, and brushing dust dry, the internal speaker coil or polymer membrane has likely fatigued and can be replaced cleanly at an authorized service center.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-assess-speaker-bass-and-clarity',
    title: 'How to Check My Speaker Quality & Assess Bass Response Without Special Gear',
    excerpt:
      'Follow a practical 5-minute speaker inspection routine using stepped 20–250 Hz bass tests, pink noise clarity checks, and stereo panning—zero lab equipment required.',
    category: 'Diagnostics',
    readTime: '6 min read',
    publishedDate: 'December 31, 2026',
    author: 'Fix My Speaker Editorial Team',
    image: '/src/assets/images/guide_studio_audio_1798127236136.jpg',
    relatedToolSlug: 'bass-test',
    keyTakeaway:
      'Combine stepped bass checks (250 Hz down to 40 Hz), balanced pink noise, and Left/Right stereo separation to assess any phone, laptop, or Bluetooth speaker objectively.',
    sections: [
      {
        heading: 'Assessing Low-Frequency Bass & Cabinet Rattles',
        paragraphs: [
          'Whether you just bought a new Bluetooth speaker, repaired a laptop, or want to check your phone after drying, structured bass testing exposes hidden weak spots quickly. Instead of relying on bass-heavy songs that vary wildly in mastering, step cleanly through fixed frequencies in our Bass & Subwoofer Test.',
          'Place portable speakers on a solid wooden table away from loose coins or pens. Start around 100 Hz and step down to 80 Hz, 60 Hz, and 40 Hz. Listen for smooth, steady warmth without port air chuffing or loose plastic chatter.',
        ],
      },
      {
        heading: 'Evaluating Midrange Speech Clarity and Treble Air',
        paragraphs: [
          'Once bass stability looks clean, run these three companion checks:',
        ],
        bullets: [
          'Volume & Clarity Check (Pink Noise + Harmonic Chime): Verifies whether vocals and chimes project smoothly without a veiled, muffled blanket.',
          'Stereo Left & Right Test: Confirms both drivers match closely in perceived loudness and phase.',
          'Audible Frequency Check (500 Hz – 18 kHz): Checks high-frequency tweeter openness above 10 kHz.',
        ],
      },
      {
        heading: 'Setting Realistic Expectations by Speaker Size',
        paragraphs: [
          'Remember that compact phone drivers naturally roll off below 120–140 Hz, laptops taper around 80–100 Hz, and only powered subwoofers or large over-ear headphones deliver full impact down to 30 Hz. Clean, buzz-free output within your device physical band means your speaker is performing at its best.',
        ],
      },
    ],
  },
];
