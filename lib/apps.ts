export interface App {
  name: string;
  description: string;
  url: string;
  downloadUrl: string;
  iconSrc: string;
}

export const apps: App[] = [
  {
    name: 'Söka: Bucket Lists Made Easy',
    description: 'The easy way to manage your bucket lists and discover new goals.',
    url: 'https://soka.appdeco.ca',
    downloadUrl: 'https://soka.appdeco.ca/download',
    iconSrc: '/images/soka-icon.png',
  },
  {
    name: 'Sift: Swipe to Clean Photos',
    description: 'Declutter your camera roll one swipe at a time: right to keep, left to bin.',
    url: 'https://sift.appdeco.ca',
    downloadUrl: 'https://sift.appdeco.ca/download',
    iconSrc: '/images/sift-icon.png',
  },
  {
    name: 'Classifier: Collection Tracker',
    description: 'Digitize your collections and take them everywhere you go.',
    url: 'https://classifier.appdeco.ca',
    downloadUrl: 'https://classifier.appdeco.ca/download',
    iconSrc: '/images/classifier-icon.png',
  },
  {
    name: 'Sunwise: UV Index & Sunburn',
    description: 'A UV forecast for your skin, hourly and 7-day, on iPhone, iPad and Apple Watch.',
    url: 'https://sunwise.appdeco.ca',
    // sunwise.appdeco.ca has no /download redirect yet
    downloadUrl: 'https://apps.apple.com/app/id6757288371',
    iconSrc: '/images/sunwise-icon.png',
  },
  {
    name: "Ceramispace: Potter's Studio",
    description: 'Bring your studio with you wherever you go, and take your practice to the next level.',
    url: 'https://ceramispace.appdeco.ca',
    downloadUrl: 'https://ceramispace.appdeco.ca/download',
    iconSrc: '/images/ceramispace-icon.png',
  },
];
