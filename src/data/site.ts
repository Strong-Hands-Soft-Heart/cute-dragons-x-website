import characters from './characters.json';
import animals from './animals.json';

/** The facts about the game and the site. Edit here, not in the pages. */
export const SITE = {
  name: 'Cute Dragons X',
  /** For search results and shared links. */
  description:
    'Cute Dragons X is a cozy 3D dragon game for kids. Make your own little dragon, fly, hug, race, ride giants, and build a home with your friends. No fighting. No losing.',
  status: 'Coming soon!',
  maker: 'Strong Hands, Soft Heart',
  makerUrl: 'https://www.stronghandssoftheart.com',
  languages: ['en', 'es'],
};

/** The maker in structured data: the same @id and legal name the SH&SH site and its other games use. */
export const MAKER = {
  '@type': 'Organization',
  '@id': 'https://www.stronghandssoftheart.com/#organization',
  name: 'Strong Hands, Soft Heart LLC',
  url: 'https://www.stronghandssoftheart.com',
};

/** Stats, the Umami that Antonio hosts for all his sites. It counts visits without cookies; on the live site only. */
export const STATS = {
  host: 'https://antoniwan-stats.vercel.app',
  websiteId: '67d6c938-548c-42b8-acf3-b95130a2b17e',
};

export interface Dragon {
  id: string;
  group: 'you' | 'friend' | 'giant';
  friend?: boolean;
  name: string;
  home?: string;
  food?: string;
  size?: number;
  shy?: number;
  night?: boolean;
  voice: string;
  skin: string;
  trim: string;
}

export const DRAGONS = characters as Dragon[];
export const YOURS = DRAGONS.filter((one) => one.group === 'you');
export const FRIENDS = DRAGONS.filter((one) => one.friend);
export const GIANTS = DRAGONS.filter((one) => one.group === 'giant').sort((a, b) => Number(b.id === 'big-dragon') - Number(a.id === 'big-dragon'));
export const ANIMALS = animals;

export const MENU = [
  { href: '/dragons', word: 'Dragons' },
  { href: '/places', word: 'Places' },
  { href: '/play', word: 'Play' },
  { href: '/grown-ups', word: 'Grown-ups' },
];
