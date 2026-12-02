import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Dialog, DialogContent } from '@/components/ui/dialog';

/**
 * "Our Recent Work" as a bento grid: one wall of mixed-size photo tiles, each
 * labelled Residential or Commercial, with a filter above it. Replaces the
 * diagonal marquee rows (WorkMarquee.tsx, left intact but unused).
 *
 * Layout: a 4-column grid from lg (2 on phones) with fixed-height rows and
 * dense auto-placement, so a tile can be a 2x2 anchor, a 2x1 wide or a 1x2
 * tall and the grid packs around it. Spans hold on every breakpoint, so the
 * composition is the same on a phone, just two columns of it.
 */

const assetModules = import.meta.glob('../assets/*.{jpeg,jpg,png}', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;
const shootModules = import.meta.glob('../assets/jed-install/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;
const resolveAsset = (name: string) =>
  assetModules[`../assets/${name}`] ?? shootModules[`../assets/jed-install/${name}`] ?? '';

type Kind = 'Residential' | 'Commercial';
type Size = 'anchor' | 'wide' | 'tall' | 'std';

type Tile = {
  file: string;
  title: string;
  location: string;
  type: Kind;
  size: Size;
  /** object-position for the cover crop, when the subject is off-centre. */
  focus?: string;
};

const PRESTONS = 'Ducted Install — Tree of Life Worship Centre';

const TILES: Tile[] = [
  { file: 'prestons-ducted-2070.jpg', title: PRESTONS, location: 'Prestons', type: 'Commercial', size: 'anchor', focus: '50% 30%' },
  { file: 'Residential 1.jpeg', title: 'Modern Home Split System', location: 'Parramatta', type: 'Residential', size: 'std' },
  { file: 'MS 1.jpeg', title: 'Multi-Head Split System', location: 'Bondi', type: 'Residential', size: 'std' },
  { file: 'Commercial 1.jpeg', title: 'Commercial Fitout', location: 'North Sydney', type: 'Commercial', size: 'std' },
  { file: 'Ducted system install 1.jpeg', title: 'Ducted System Installation', location: 'Castle Hill', type: 'Residential', size: 'std' },
  { file: 'prestons-ducted-2037.jpg', title: PRESTONS, location: 'Prestons', type: 'Commercial', size: 'wide', focus: '50% 40%' },
  { file: 'prestons-ducted-2020.jpg', title: PRESTONS, location: 'Prestons', type: 'Commercial', size: 'tall', focus: '50% 35%' },
  { file: 'Apartment 1.jpeg', title: 'Apartment HVAC Fitout — Daikin VRV / VRF', location: 'Chatswood', type: 'Commercial', size: 'std' },
  { file: 'Residential 3.jpeg', title: 'Modern Home Split System', location: 'Parramatta', type: 'Residential', size: 'std' },
  { file: 'JED action 1.jpeg', title: 'JED in Action', location: 'Western Sydney', type: 'Commercial', size: 'std' },
  { file: 'Commercial 3.jpeg', title: 'Commercial Fitout', location: 'North Sydney', type: 'Commercial', size: 'std' },
  { file: 'Residential 6.jpeg', title: 'Modern Home Split System', location: 'Parramatta', type: 'Residential', size: 'std' },
  { file: 'MS 2.jpeg', title: 'Multi-Head Split System', location: 'Bondi', type: 'Residential', size: 'std' },
  { file: 'prestons-ducted-2064.jpg', title: PRESTONS, location: 'Prestons', type: 'Commercial', size: 'wide', focus: '50% 35%' },
  { file: 'Residential 2.jpeg', title: 'Modern Home Split System', location: 'Parramatta', type: 'Residential', size: 'std' },
  { file: 'Commercial 2.jpeg', title: 'Commercial Fitout', location: 'North Sydney', type: 'Commercial', size: 'std' },
  { file: 'prestons-ducted-1983.jpg', title: PRESTONS, location: 'Prestons', type: 'Commercial', size: 'std', focus: '50% 60%' },
  { file: 'Ducted system install 2.jpeg', title: 'Ducted System Installation', location: 'Castle Hill', type: 'Residential', size: 'std' },
  { file: 'Residential 5.jpeg', title: 'Modern Home Split System', location: 'Parramatta', type: 'Residential', size: 'std' },
];

const SIZE_CLASS: Record<Size, string> = {
  anchor: 'col-span-2 row-span-2',
  wide: 'col-span-2 row-span-1',
  tall: 'col-span-1 row-span-2',
  std: 'col-span-1 row-span-1',
};

type Filter = 'All' | Kind;
const FILTERS: Filter[] = ['All', 'Residential', 'Commercial'];

function BentoTile({ tile, onOpen }: { tile: Tile; onOpen: () => void }) {
  return (
    <motion.button
      layout
      type="button"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      onClick={onOpen}
      aria-label={`Enlarge ${tile.title}, ${tile.location}`}
      className={`bento-tile ${SIZE_CLASS[tile.size]}`}
      data-kind={tile.type}
    >
      <img
        src={resolveAsset(tile.file)}
        alt={`${tile.title} — ${tile.location}`}
        loading="lazy"
        decoding="async"
        style={tile.focus ? { objectPosition: tile.focus } : undefined}
      />
      <span className="bento-tile__scrim" aria-hidden="true" />
      <span className="bento-tile__kind">{tile.type}</span>
      <span className="bento-tile__cap">
        <span className="bento-tile__title">{tile.title}</span>
        <span className="bento-tile__loc">{tile.location}</span>
      </span>
    </motion.button>
  );
}

export function WorkBento() {
  const [filter, setFilter] = useState<Filter>('All');
  const [active, setActive] = useState<Tile | null>(null);
  const shown = filter === 'All' ? TILES : TILES.filter((t) => t.type === filter);

  return (
    <>
      <div className="container mx-auto mb-6 px-4 sm:px-6 lg:px-10">
        <div className="bento-filter" role="tablist" aria-label="Filter projects by type">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className="bento-filter__btn"
              onClick={() => setFilter(f)}
            >
              {filter === f && <motion.span layoutId="bento-filter-pill" className="bento-filter__pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <LayoutGroup>
          <motion.div layout className="bento-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((tile) => (
                <BentoTile key={tile.file} tile={tile} onOpen={() => setActive(tile)} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="w-auto max-w-[95vw] border-none bg-transparent p-0 shadow-none">
          <div className="flex h-[85vh] w-[95vw] flex-col items-center justify-center gap-4">
            {active && (
              <>
                <img
                  src={resolveAsset(active.file)}
                  alt={`${active.title} — ${active.location} enlarged`}
                  className="max-h-full max-w-full rounded-lg object-contain"
                />
                <p className="text-center text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{active.title}</span>
                  {' · '}
                  {active.location}
                  {' · '}
                  {active.type}
                </p>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default WorkBento;
