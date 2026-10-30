export interface App {
  name: string;
  description: string;
  url: string;
  downloadUrl: string;
  iconSrc: string;
}

export const apps: App[] = [
  {
    name: 'Söka: AI Bucket List Generator',
    description: 'New travel goals in moments',
    url: 'https://soka.appdeco.ca',
    downloadUrl: 'https://soka.appdeco.ca/download',
    iconSrc: '/images/soka-icon.png',
  },
  {
    name: 'Sift: Swipe to Clean Photos',
    description: 'Declutter your camera roll',
    url: 'https://sift.appdeco.ca',
    downloadUrl: 'https://sift.appdeco.ca/download',
    iconSrc: '/images/sift-icon.png',
  },
  {
    name: 'Classifier Collection Tracker',
    description: 'Catalog, Wishlist & Organise!',
    url: 'https://classifier.appdeco.ca',
    downloadUrl: 'https://classifier.appdeco.ca/download',
    iconSrc: '/images/classifier-icon.png',
  },
  {
    name: 'Sunwise: UV Index & Sunburn',
    description: 'Sun safety: burn time forecast',
    url: 'https://sunwise.appdeco.ca',
    // sunwise.appdeco.ca has no /download redirect yet
    downloadUrl: 'https://apps.apple.com/app/id6757288371',
    iconSrc: '/images/sunwise-icon.png',
  },
  {
    name: 'Ceramispace: Ceramics Studio',
    description: 'Pottery Tracker & Kiln Log',
    url: 'https://ceramispace.appdeco.ca',
    downloadUrl: 'https://ceramispace.appdeco.ca/download',
    iconSrc: '/images/ceramispace-icon.png',
  },
];
