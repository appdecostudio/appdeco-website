export interface AppLink {
  label: string;
  url: string;
}

export interface App {
  name: string;
  description: string;
  url: string;
  downloadUrl: string;
  iconSrc: string;
  /** Extra links shown on the app's home page card, beside the link to its site. */
  links?: AppLink[];
}

export const apps: App[] = [
  {
    name: 'Söka: AI Bucket List Generator',
    description: 'Keep all your bucket lists in one place, and let AI suggest new goals in moments.',
    url: 'https://soka.appdeco.ca',
    downloadUrl: 'https://soka.appdeco.ca/download',
    iconSrc: '/images/soka-icon.png',
  },
  {
    name: 'Sift: Swipe to Clean Photos',
    description: 'Declutter your camera roll one swipe at a time: right to keep, left to bin. Nothing goes until you say so.',
    url: 'https://sift.appdeco.ca',
    downloadUrl: 'https://sift.appdeco.ca/download',
    iconSrc: '/images/sift-icon.png',
    links: [
      { label: 'Photo guides', url: 'https://sift.appdeco.ca/guides' },
      { label: 'App Store', url: 'https://apps.apple.com/app/id6821441311' },
    ],
  },
  {
    name: 'Classifier: Collection Tracker',
    description: "Catalogue your coins, stamps, licence plates and more, and keep a wishlist of what you're still hunting for.",
    url: 'https://classifier.appdeco.ca',
    downloadUrl: 'https://classifier.appdeco.ca/download',
    iconSrc: '/images/classifier-icon.png',
  },
  {
    name: 'Sunwise: UV Index & Sunburn',
    description: 'Hourly and daily UV forecasts with a burn time for your skin, on iPhone, iPad and Apple Watch.',
    url: 'https://sunwise.appdeco.ca',
    // sunwise.appdeco.ca has no /download redirect yet
    downloadUrl: 'https://apps.apple.com/app/id6757288371',
    iconSrc: '/images/sunwise-icon.png',
  },
  {
    name: 'Ceramispace: Ceramics Studio',
    description: 'Keep your glaze recipes, kiln firings and pottery projects in one place, on iPhone, iPad and Mac.',
    url: 'https://ceramispace.appdeco.ca',
    downloadUrl: 'https://ceramispace.appdeco.ca/download',
    iconSrc: '/images/ceramispace-icon.png',
  },
];
