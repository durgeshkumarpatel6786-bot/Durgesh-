import React from 'react';

export type LegalDocType = 'privacy-policy' | 'terms' | 'disclaimer' | 'cookie-policy';

interface LegalPageProps {
  docType: LegalDocType;
}

const LEGAL_CONTENT: Record<
  LegalDocType,
  {
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  }
> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    updated: 'December 2026',
    intro:
      'At Fix My Speaker, protecting your privacy is fundamental to how our acoustic tools are engineered. This Privacy Policy describes what information is and is not processed when you use our Water Eject Sound tool, Dust & Lint Cleaner, Stereo Test, Frequency Tone Generator, Bass Test, Microphone Tester, and troubleshooting guides, as well as how third-party advertising partners such as Google AdSense operate on this site.',
    sections: [
      {
        heading: '1. Local Web Audio & Zero-Upload Guarantee',
        paragraphs: [
          'Every sound cleaning cycle, tone sweep, stereo channel ping, and noise check runs completely inside your own web browser using the standard Web Audio API. No audio signals, speaker diagnostics, or hearing-range selections are transmitted to external servers.',
          'When you choose to run the Microphone Input Tester, your browser displays a standard permission prompt before accessing your microphone. Live decibel readings and optional local playback clips stay strictly inside temporary device memory and are cleared permanently when you click Clear Clip, refresh, or close the tab.',
        ],
      },
      {
        heading: '2. Information Stored Locally on Your Device',
        paragraphs: [
          'To make repeat speaker maintenance convenient, Fix My Speaker stores a small amount of non-personal preference data in your browser’s localStorage. We do not require account registration, passwords, or payment details.',
        ],
        bullets: [
          'Appearance preference (light or dark display mode).',
          'Optional local session history showing which speaker cleaning tool, mode, and cycle length you ran recently. You can delete this history anytime from the Tools page.',
          'No personally identifiable contact profiles, location coordinates, or device serial numbers are stored.',
        ],
      },
      {
        heading: '3. Log Files & Standard Technical Metadata',
        paragraphs: [
          'Like most websites, our hosting infrastructure may record basic anonymized HTTP server logs (such as browser type, referring page, date/time stamp, and status code) strictly for reliability, security diagnostics, and aggregate bandwidth monitoring. These logs are not linked to individual identities.',
        ],
      },
      {
        heading: '4. Google AdSense & Third-Party Advertising Cookies',
        paragraphs: [
          'Fix My Speaker uses non-intrusive display advertising from third-party vendors, including Google AdSense, to keep all nine speaker tools and educational guides completely free. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to Fix My Speaker or other websites on the Internet.',
          'Google’s use of advertising cookies (including the DoubleClick cookie) enables Google and its partners to deliver ads tailored to your browsing history, measure ad impressions, cap frequency, and guard against invalid traffic.',
        ],
        bullets: [
          'You can opt out of personalized advertising at any time through Google Ads Settings (adssettings.google.com).',
          'You can also opt out of third-party vendor personalized cookies across participating networks by visiting aboutads.info.',
          'Visitors in the European Economic Area (EEA), the United Kingdom, and California may manage ad personalization and consent choices in accordance with GDPR, UK GDPR, and CCPA/CPRA regulations.',
        ],
      },
      {
        heading: '5. Children’s Privacy & External Links',
        paragraphs: [
          'Fix My Speaker is a general-audience hardware utility site and does not knowingly collect personal information from children under the age of 13. Any external reference links inside our guides or legal notices lead to independent third-party websites whose privacy practices are governed by their own policies.',
        ],
      },
      {
        heading: '6. Changes & Contact Information',
        paragraphs: [
          'We review and update this Privacy Policy whenever new audio tools, browser APIs, or advertising services are introduced. Changes take effect immediately upon publication with an updated revision date at the top of this page.',
          'If you have any questions about this Privacy Policy or how your data is handled, email us at durgeshkumarpatel6786@gmail.com or reach out via our Contact Us page.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'December 2026',
    intro:
      'Welcome to Fix My Speaker. By accessing our website, launching any browser-based audio cleaning or diagnostic utility, or reading our troubleshooting articles, you agree to comply with these Terms of Service.',
    sections: [
      {
        heading: '1. Scope of Service & Permitted Use',
        paragraphs: [
          'Fix My Speaker provides free acoustic cleaning sounds (including 165 Hz water-ejection tones and dust-loosening sweeps), stereo and frequency diagnostic tools, microphone input testing, and educational guides for personal, lawful, non-destructive use.',
          'You agree not to disrupt site availability, bypass security controls, redistribute our original guides without attribution, or use automated scrapers that degrade performance for other visitors.',
        ],
      },
      {
        heading: '2. Intellectual Property Rights',
        paragraphs: [
          'All original software utilities, custom vector logo artwork, interface design, and written troubleshooting guides on Fix My Speaker are owned by the publisher and protected under applicable copyright laws.',
        ],
      },
      {
        heading: '3. Accuracy of Content & Tool Availability',
        paragraphs: [
          'While our acoustic frequencies and maintenance checklists are carefully tuned for everyday consumer devices (smartphones, tablets, laptops, earbuds, and smartwatches), hardware acoustics vary widely across manufacturers. We reserve the right to update, refine, or remove tools or articles at any time without prior notice.',
        ],
      },
      {
        heading: '4. Limitation of Liability',
        paragraphs: [
          'All Fix My Speaker tools and guides are offered strictly on an “as is” and “as available” basis without warranties of any kind. Under no circumstances shall Fix My Speaker or its publisher be liable for direct, indirect, incidental, or consequential damages arising from pre-existing liquid damage, improper volume usage, hardware failure, or reliance on troubleshooting advice.',
        ],
      },
      {
        heading: '5. Governing Contact',
        paragraphs: [
          'Questions regarding these Terms of Service may be sent to durgeshkumarpatel6786@gmail.com.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer & Safety Notice',
    updated: 'December 2026',
    intro:
      'Fix My Speaker provides sound-based water-ejection tones, dust-loosening sweeps, stereo tests, and repair guides designed to assist with minor speaker muffling. Please read this safety disclaimer carefully before running any tool at maximum boost or high volume.',
    sections: [
      {
        heading: '1. Speaker Hardware & High-Loudness Precautions',
        paragraphs: [
          'Our Water Eject Sound, Dust & Lint Cleaner, and Bass & Subwoofer Test include Loud and Max Boost modes that drive your speaker strongly using harmonic reinforcement and soft-limited gain to move maximum air through clogged grilles.',
          'Run Max Boost cycles only in short 15–45 second bursts on healthy device speakers. If you hear harsh mechanical rattling, detect unusual heat, smell burning, or experience sudden audio cutoff, press Stop immediately and allow the device to rest.',
        ],
        bullets: [
          'Water-ejection tones work best for clear fresh water trapped inside the outer acoustic mesh.',
          'Sound waves cannot reverse corrosion, dissolved sugar/salt residue (from soda, tea, coffee, or seawater), cracked diaphragms, or damaged logic boards.',
          'For liquid spills inside laptop keyboards or vents, shut down the laptop immediately and seek professional hardware inspection before playing any audio.',
        ],
      },
      {
        heading: '2. Hearing Safety Warning',
        paragraphs: [
          'Always remove wired headphones, AirPods, and Bluetooth earbuds from your ears before activating Water Eject, Dust Cleaner, or Max Boost tones. When testing earbuds or upper-frequency tones directly on your ears, start at 25–40% volume and adjust gradually only to a comfortable level.',
        ],
      },
      {
        heading: '3. No Guarantee of Repair & Warranty Notice',
        paragraphs: [
          'Individual outcomes depend on the IP rating of your device, depth and duration of water exposure, and speaker condition. Fix My Speaker does not guarantee complete audio restoration and is not affiliated with Apple, Samsung, Google, Xiaomi, or any hardware manufacturer. If muffling persists after reasonable drying, contact your manufacturer or an authorized service center.',
        ],
      },
      {
        heading: '4. Informational Audibility Tool Disclaimer',
        paragraphs: [
          'The Audible Frequency Check (500 Hz – 18,000 Hz) is designed solely to help verify treble reproduction on speakers and headphones. It is not a medical audiogram, diagnostic hearing exam, or substitute for advice from a licensed audiologist.',
        ],
      },
    ],
  },
  'cookie-policy': {
    title: 'Cookie Policy',
    updated: 'December 2026',
    intro:
      'This Cookie Policy explains how Fix My Speaker uses browser storage technologies and outlines how third-party advertising providers such as Google AdSense may use cookies when displaying ads alongside our speaker tools and guides.',
    sections: [
      {
        heading: '1. Essential Local Browser Storage',
        paragraphs: [
          'Fix My Speaker uses minimal browser localStorage strictly to improve usability on your own device:',
        ],
        bullets: [
          'Theme Preference: remembers whether you selected Light mode or Dark mode.',
          'Recent Session Log: keeps an optional local record of completed Water Eject or Dust Cleaner cycles (cleared anytime with one click on the Tools page).',
        ],
      },
      {
        heading: '2. Advertising & Analytics Cookies',
        paragraphs: [
          'When Google AdSense ads are enabled on this domain, cookies or similar web technologies may be placed in your browser to serve relevant ads, measure impressions and clicks, prevent fraudulent clicks, and limit repeated ads.',
          'Fix My Speaker does not sell personal visitor information or link browser audio usage to advertising profiles.',
        ],
      },
      {
        heading: '3. How to Control or Disable Cookies',
        paragraphs: [
          'You can block, manage, or erase cookies anytime using your browser’s privacy settings (Chrome, Safari, Firefox, Edge). All nine speaker cleaning and diagnostic utilities on Fix My Speaker continue to work smoothly even when advertising cookies are disabled.',
          'For personalized Google ad controls, visit adssettings.google.com.',
        ],
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ docType }) => {
  const doc = LEGAL_CONTENT[docType];

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-enter">
      <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
        Fix My Speaker Legal & Policy · Updated {doc.updated}
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        {doc.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {doc.intro}
      </p>

      <div className="mt-10 space-y-8 border-t border-slate-200 dark:border-slate-800 pt-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p
                key={p}
                className="text-[15px] leading-[1.75] text-slate-700 dark:text-slate-300"
              >
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="pl-5 list-disc space-y-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
};
