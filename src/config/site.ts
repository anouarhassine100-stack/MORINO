/**
 * MORINO — site configuration.
 *
 * Every piece of brand information lives here. Values set to `null` are
 * NOT VERIFIED YET: the UI renders them as clearly marked "To be confirmed"
 * placeholders. Replace them with official information before launch.
 */

export interface InstagramAccount {
  label: string;
  /** Official handle without "@", e.g. "morino.example". null = not verified. */
  handle: string | null;
}

export interface Store {
  id: 'massira' | 'sidi-abbad';
  index: string;
  name: string;
  /** Neighbourhood in Marrakech (verified). */
  area: string;
  city: string;
  /** Collections carried in this boutique. */
  collections: string;
  /** Full street address. null = not verified (the area is shown instead). */
  address: string | null;
  /** Opening hours rows. null = not verified. (09:00 – 23:00 confirmed; days assumed daily.) */
  hours: { days: string; time: string }[] | null;
  phone: string | null;
  email: string | null;
  /**
   * Google Maps link. Until the exact place link is verified this is a
   * Google Maps search for MORINO in the boutique's neighbourhood.
   * Replace with the official "Share > Copy link" URL of the store's Maps listing.
   */
  mapsUrl: string;
  mapsVerified: boolean;
  image: string;
  imageAlt: string;
}

const mapsSearch = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const instagram = {
  men: { label: 'MORINO Men', handle: 'morino.man' },
  women: { label: 'MORINO Women', handle: null },
} satisfies Record<string, InstagramAccount>;

export const instagramUrl = (account: InstagramAccount) =>
  account.handle ? `https://www.instagram.com/${account.handle}/` : 'https://www.instagram.com/';

export const site = {
  name: 'MORINO',
  tagline: 'Beyond the ordinary.',
  location: 'Marrakech, Morocco',
  description:
    'MORINO is an independent fashion label with two boutiques in Marrakech, Morocco — Massira 1 and Sidi Abbad — each presenting the Men and Women collections. A different perspective on everyday style.',
  /**
   * While true, images that are NOT official MORINO photography carry a small
   * "Placeholder image" tag, so stock imagery is never mistaken for MORINO
   * campaigns or stores. Set to false once all placeholders are replaced.
   */
  showPlaceholderBadges: true,
  /** General contact e-mail. null = not verified. */
  email: null as string | null,
};

export const nav = [
  { href: '/men/', label: 'Men' },
  { href: '/women/', label: 'Women' },
  { href: '/our-world/', label: 'Our World' },
  { href: '/our-stores/', label: 'Our Stores' },
] as const;

export const stores: Store[] = [
  {
    id: 'massira',
    index: '01',
    name: 'MORINO Massira',
    area: 'Massira 1',
    city: 'Marrakech, Morocco',
    collections: 'Men & Women',
    address: null,
    hours: [{ days: 'Daily', time: '09:00 – 23:00' }],
    phone: null,
    email: null,
    mapsUrl: mapsSearch('MORINO Massira 1 Marrakech'),
    mapsVerified: false,
    image: 'interior01',
    imageAlt: 'Placeholder image of a clothing boutique interior, standing in for MORINO Massira',
  },
  {
    id: 'sidi-abbad',
    index: '02',
    name: 'MORINO Sidi Abbad',
    area: 'Sidi Abbad',
    city: 'Marrakech, Morocco',
    collections: 'Men & Women',
    address: null,
    hours: [{ days: 'Daily', time: '09:00 – 23:00' }],
    phone: null,
    email: null,
    mapsUrl: mapsSearch('MORINO Sidi Abbad Marrakech'),
    mapsVerified: false,
    image: 'interior04',
    imageAlt: 'Placeholder image of garments on a rail, standing in for MORINO Sidi Abbad',
  },
];

/** Address line: the verified street address, else the verified neighbourhood. */
export const addressLine = (s: Store) => s.address ?? `${s.area}, Marrakech`;

export const getStore = (id: Store['id']) => stores.find((s) => s.id === id)!;
