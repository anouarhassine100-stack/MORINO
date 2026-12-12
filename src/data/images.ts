/**
 * Image registry.
 *
 * All imagery currently in /src/assets/images is PLACEHOLDER photography
 * (Unsplash License, toned to the MORINO palette) — not MORINO campaigns,
 * products or stores. See /src/assets/images/CREDITS.md.
 *
 * To use official photography: replace the file (keep the name) or point the
 * entry to a new file, update `alt`, and set `placeholder: false`.
 */
import type { ImageMetadata } from 'astro';

import men01 from '../assets/images/men/men-01.jpg';
import men02 from '../assets/images/men/men-02.jpg';
import men03 from '../assets/images/men/men-03.jpg';
import men04 from '../assets/images/men/men-04.jpg';
import men05 from '../assets/images/men/men-05.jpg';
import men06 from '../assets/images/men/men-06.jpg';
import men07 from '../assets/images/men/men-07.jpg';
import men08 from '../assets/images/men/men-08.jpg';
import men09 from '../assets/images/men/men-09.jpg';
import men10 from '../assets/images/men/men-10.jpg';
import women01 from '../assets/images/women/women-01.jpg';
import women02 from '../assets/images/women/women-02.jpg';
import women03 from '../assets/images/women/women-03.jpg';
import women04 from '../assets/images/women/women-04.jpg';
import women05 from '../assets/images/women/women-05.jpg';
import women06 from '../assets/images/women/women-06.jpg';
import women07 from '../assets/images/women/women-07.jpg';
import women08 from '../assets/images/women/women-08.jpg';
import detail01 from '../assets/images/details/detail-01.jpg';
import detail02 from '../assets/images/details/detail-02.jpg';
import detail03 from '../assets/images/details/detail-03.jpg';
import detail04 from '../assets/images/details/detail-04.jpg';
import interior01 from '../assets/images/interiors/interior-01.jpg';
import interior02 from '../assets/images/interiors/interior-02.jpg';
import interior03 from '../assets/images/interiors/interior-03.jpg';
import interior04 from '../assets/images/interiors/interior-04.jpg';
import interior05 from '../assets/images/interiors/interior-05.jpg';
import morocco01 from '../assets/images/morocco/morocco-01.jpg';
import morocco02 from '../assets/images/morocco/morocco-02.jpg';
import morocco03 from '../assets/images/morocco/morocco-03.jpg';

export interface SiteImage {
  src: ImageMetadata;
  alt: string;
  placeholder: boolean;
}

const ph = (src: ImageMetadata, alt: string): SiteImage => ({ src, alt, placeholder: true });

export const images = {
  men01: ph(men01, 'Man in a black suit and black shirt, standing against pale architecture'),
  men02: ph(men02, 'Man in a dark knit sweater and sunglasses against a dark studio backdrop'),
  men03: ph(men03, 'Man seated on a wall beneath a circular architectural opening'),
  men04: ph(men04, 'Close crop of a man buttoning a dark tailored suit jacket'),
  men05: ph(men05, 'Man in a black leather jacket crouching on a ledge in front of a brick building'),
  men06: ph(men06, 'Man in a leather biker jacket and round sunglasses'),
  men07: ph(men07, 'Man in a pale hoodie looking upward, soft natural light'),
  men08: ph(men08, 'Man in a padded jacket over a hoodie, hands in pockets'),
  men09: ph(men09, 'Man in a short jacket and dark trousers standing beside a stone bench'),
  men10: ph(men10, 'Man in a relaxed jacket and sneakers seated on a wooden stool'),
  women01: ph(women01, 'Woman in a sheer black top against a dark studio backdrop'),
  women02: ph(women02, 'Woman in a long belted trench coat leaning on a stone wall'),
  women03: ph(women03, 'Woman in a checked coat walking down a city street, looking back'),
  women04: ph(women04, 'Woman in a utility jacket and knit beanie against a concrete wall'),
  women05: ph(women05, 'Woman in an off-shoulder fitted dress, seated in profile'),
  women06: ph(women06, 'Close portrait of a woman with her hair pinned up'),
  women07: ph(women07, 'Woman in an oversized dark jacket and sunglasses'),
  women08: ph(women08, 'Woman in a layered evening dress on desert sand'),
  detail01: ph(detail01, 'Black leather jacket laid flat on pale linen'),
  detail02: ph(detail02, 'Folded trousers, a dark t-shirt and white sneakers on a dark surface'),
  detail03: ph(detail03, 'A bomber jacket held up on a hanger'),
  detail04: ph(detail04, 'Leather shoes and folded garments in an open box'),
  interior01: ph(interior01, 'Clothing boutique interior with shelving and pendant lights'),
  interior02: ph(interior02, 'Garments hanging along a rail in a boutique window'),
  interior03: ph(interior03, 'A rail of jackets and shirts in muted tones'),
  interior04: ph(interior04, 'Knitwear and coats hanging beside dried pampas grass'),
  interior05: ph(interior05, 'Boutique wall of shelving with folded and hanging garments'),
  morocco01: ph(morocco01, 'The Koutoubia minaret over Marrakech with the Atlas Mountains behind'),
  morocco02: ph(morocco02, 'Carved plaster arches and a zellige-tiled fountain in Morocco'),
  morocco03: ph(morocco03, 'Earthen kasbah walls above a palm grove in Morocco'),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
