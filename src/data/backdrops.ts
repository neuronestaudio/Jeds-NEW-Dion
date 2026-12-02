/**
 * Top-of-page photo backdrops for the inner pages: frames from the Prestons
 * ducted install (Tree of Life Worship Centre, 30 Nov 2026), D_TealOrange
 * grade, one per page so each has its own character. Rendered by
 * src/components/PageBackdrop.astro behind the page's first section.
 *
 * `pos` is the object-position: the portrait frames are cropped to a wide
 * band, so it says which part of the frame survives.
 */
import p1972 from '@/assets/jed-install/prestons-ducted-1972.jpg?url';
import p1981 from '@/assets/jed-install/prestons-ducted-1981.jpg?url';
import p1983 from '@/assets/jed-install/prestons-ducted-1983.jpg?url';
import p1991 from '@/assets/jed-install/prestons-ducted-1991.jpg?url';
import p1992 from '@/assets/jed-install/prestons-ducted-1992.jpg?url';
import p1999 from '@/assets/jed-install/prestons-ducted-1999.jpg?url';
import p2015 from '@/assets/jed-install/prestons-ducted-2015.jpg?url';
import p2020 from '@/assets/jed-install/prestons-ducted-2020.jpg?url';
import p2022 from '@/assets/jed-install/prestons-ducted-2022.jpg?url';
import p2037 from '@/assets/jed-install/prestons-ducted-2037.jpg?url';
import p2041 from '@/assets/jed-install/prestons-ducted-2041.jpg?url';
import p2042 from '@/assets/jed-install/prestons-ducted-2042.jpg?url';
import p2055 from '@/assets/jed-install/prestons-ducted-2055.jpg?url';
import p2062 from '@/assets/jed-install/prestons-ducted-2062.jpg?url';
import p2064 from '@/assets/jed-install/prestons-ducted-2064.jpg?url';
import p2070 from '@/assets/jed-install/prestons-ducted-2070.jpg?url';
import p2072 from '@/assets/jed-install/prestons-ducted-2072.jpg?url';

export type Backdrop = { src: string; pos: string };

export const BACKDROPS = {
  installation: { src: p2070, pos: '50% 30%' }, // three techs pushing the unit up
  ducted: { src: p2020, pos: '50% 35%' }, // unit meeting the ceiling
  split: { src: p2055, pos: '50% 30%' }, // bracket to brick
  repair: { src: p2041, pos: '50% 35%' }, // measuring at the roller door
  service: { src: p1981, pos: '50% 40%' }, // kneeling at the unit, window light
  commercial: { src: p2037, pos: '50% 45%' }, // two techs over the duct units
  services: { src: p2015, pos: '50% 45%' }, // three on the stand
  serviceAreas: { src: p1983, pos: '50% 55%' }, // the building, sense of place
  daikin: { src: p2022, pos: '50% 30%' }, // drilling overhead from the lift
  contact: { src: p2042, pos: '50% 50%' }, // the team on the floor
} satisfies Record<string, Backdrop>;

/** Region hubs, by slug. */
export const HUB_BACKDROPS: Record<string, Backdrop> = {
  'north-shore': { src: p1992, pos: '50% 45%' },
  'northern-beaches': { src: p2062, pos: '50% 45%' },
  'eastern-suburbs': { src: p2064, pos: '50% 45%' },
};

/** Suburb pages rotate through these so neighbours do not all share one frame. */
const ROTATION: Backdrop[] = [
  { src: p1972, pos: '50% 25%' },
  { src: p1991, pos: '50% 45%' },
  { src: p1999, pos: '50% 40%' },
  { src: p2072, pos: '50% 35%' },
  { src: p2062, pos: '50% 45%' },
  { src: p2064, pos: '50% 45%' },
  { src: p1992, pos: '50% 45%' },
  { src: p2015, pos: '50% 45%' },
];

export function backdropFor(key: string): Backdrop {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return ROTATION[h % ROTATION.length];
}
