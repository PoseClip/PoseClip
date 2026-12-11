import type { LegalSection } from '../LegalDocument';

/** design/PrivacyPolicy.dc.html — header meta and the sections, word for word. */
export const PRIVACY_UPDATED = 'Updated Dec 2, 2026';
export const PRIVACY_INTRO = 'The short version of how POSECLIP handles your data. The full legal text follows each section once counsel supplies it.';
export const PRIVACY_EMAIL = 'privacy@poseclip.com';

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'collect',
    title: 'What we collect',
    body: 'Your profile, the fit details you enter, the looks and clips you post, pieces you tag, messages, orders, and how you use the app. Payment cards and ID documents go to Stripe, not to us.',
  },
  {
    id: 'dont',
    title: 'What we don’t',
    body: 'We don’t sell your data or share it for cross-site ads, and we honor Global Privacy Control signals from your browser or phone. We don’t keep your location in photos: it’s stripped when you upload.',
  },
  {
    id: 'camera',
    title: 'Camera and body tracking',
    body: 'Pose tracking runs on your phone to recognize each angle. The body points it finds are never uploaded or stored. It is never used to estimate your size or body shape.',
  },
  {
    id: 'fit',
    title: 'Your fit data',
    body:
      'Your height, usual sizes and how you like things to fit. You type these in yourself; we never work them out from photos or video, and we don’t ask for your weight. Fit data isn’t biometric, but it is personal data, and we treat it that way in every country, including the UK and EU. We use it to match you with creators and suggest sizes. We never use your saved fit profile for ads or share it with advertisers. Sponsored posts may match the filters you choose while browsing. Advertisers only see totals, never who you are or your fit details. A brand only gets your fit data if you turn on Fit Passport for that brand, and only what you entered. You can download, change or delete it at any time.',
  },
  {
    id: 'who',
    title: 'Who sees what',
    body: 'Public looks are visible to everyone. A private lookbook is visible only to followers you approve. Sellers see the name and address on orders you place with them.',
  },
  {
    id: 'services',
    title: 'Services we use',
    body: 'Supabase (data storage), Mux (video), Stripe (payments and ID checks), and email, push and crash-report providers, each only for its job.',
  },
  {
    id: 'choices',
    title: 'Your choices',
    body: 'Download your data, change who can message you, turn off any notification, or delete your account at any time.',
  },
];
