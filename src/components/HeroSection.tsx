import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Phone, ShieldCheck, BadgeCheck, Award, Leaf } from 'lucide-react';
import { Button } from './ui/button';
// The held final frame of /hero-sting.mp4, keyed the same way. It is what
// shows before the clip starts and instead of it whenever the clip cannot
// play — autoplay refused, reduced motion, JS off — so the lockup is never
// missing. Both are built together by scripts/build-hero-sting.mjs; never
// regenerate one without the other, they share the clip's frame.
import lockupStill from '@/assets/hero/lockup.png?url';
// Transparent, trimmed marks — the supplied PNGs ship on a near-black plate
// with different built-in padding, which renders as dark boxes at mismatched
// sizes. Regenerate with: node scripts/clean-brand-logos.mjs
import daikinLogo from '@/assets/daikin-clean.png?url';
import haierLogo from '@/assets/haier-clean.png?url';
import { trackEvent } from '@/lib/analytics';
// Both rooms are the supplied renders (D:\CLIENTS\JED AIR\media), brand mark
// retouched off the unit — JED sells Daikin and Haier.
import loungeWide from '@/assets/hero/lounge.jpg?url';

/**
 * Hero, to the layered design: one room photo, the JED lockup building itself
 * where the headline used to be, the wording underneath it at supporting
 * size, and a frosted trust bar along the bottom edge. No form here — the
 * quote panel is the section directly below, and every CTA scrolls to it.
 *
 * Two variants, same copy, layout and bar — only the backdrop differs:
 *   b — the Prestons ducted-install reel (the same text-free cut that runs
 *       behind the About section) as a full-bleed, muted, looping video.
 *       The homepage since 2 Dec 2026, after a side-by-side.
 *   a — the wide lounge render as a full-bleed photo. Kept at /b for
 *       comparison; AbToggle.tsx flips between the two for review.
 *       (An earlier B — the portrait render as a right-hand panel — was
 *       replaced by this on 2 Dec 2026.)
 *
 * Bar copy is limited to claims the site already makes elsewhere (footer
 * badges / trust bar). The reference design's "24/7" line is not used: JED's
 * published hours are Mon–Sat 7am–6pm.
 */
const TRUST = [
  { icon: ShieldCheck, label: 'Fully Licensed & Insured', sub: 'Your home in safe hands' },
  { icon: BadgeCheck, label: 'Daikin & Haier Certified', sub: 'Authorised dealer & installer' },
  { icon: Award, label: '10-Year Workmanship Warranty', sub: 'On all installations' },
  { icon: Leaf, label: 'Energy Efficient Solutions', sub: 'Comfort today. A cleaner tomorrow.' },
];

/**
 * Headline rotation under the lockup. Each phrase is split into its two lines
 * by hand (second line carries the gradient) so every one occupies the same
 * two line-boxes and the swap never shifts the layout. The first entry is the
 * one crawlers and no-JS visitors get: it is the only one rendered on the
 * server, and it is the SEO headline.
 */
const HEADLINES: ReadonlyArray<readonly [string, string]> = [
  ['Smarter Comfort', 'for Sydney Homes.'],
  ['Perfect Climate.', 'Every Season.'],
  ['Better Air. Better Comfort.', 'Better Living.'],
  ['Climate Control,', 'Engineered to Last.'],
];
const HEADLINE_MS = 4500;

const DAIKIN_LOGO_FALLBACK = 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Daikin-Logo.svg';
const HAIER_LOGO_FALLBACK = 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Haier_logo.svg';

type Props = { variant?: 'a' | 'b' };

export function HeroSection({ variant = 'a' }: Props) {
  const isB = variant === 'b';

  /**
   * The lockup clip is started here rather than by the `autoplay` attribute:
   * that way the reduced-motion check actually wins, and setting `muted` as a
   * property first satisfies autoplay policies the attribute alone does not.
   * Until it reports `playing` the still holds the space, so a refused
   * autoplay leaves the finished mark on screen instead of an empty box.
   */
  const stingRef = useRef<HTMLVideoElement>(null);
  // Variant B's backdrop reel; null in A.
  const reelRef = useRef<HTMLVideoElement>(null);
  const [lockupPlaying, setLockupPlaying] = useState(false);
  // True once the clip has finished building the mark, which is when the
  // sheen below can line up with it. A refused autoplay never fires
  // `ended`, so the still simply holds with no sheen — same as reduced
  // motion, where the clip never starts.
  const [lockupSettled, setLockupSettled] = useState(false);
  const [headline, setHeadline] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const v = stingRef.current;
    if (v) {
      v.muted = true;
      v.play().catch(() => {});
    }
    const reel = reelRef.current;
    if (reel) {
      reel.muted = true;
      reel.play().catch(() => {});
    }
    // Same gate as the clip: reduced motion means a still mark and a still
    // headline, not a slideshow.
    const id = window.setInterval(() => setHeadline((i) => (i + 1) % HEADLINES.length), HEADLINE_MS);
    return () => window.clearInterval(id);
  }, []);

  // opacity-50, not 100: "50% shadow" by request. See the note on .hero-lockup
  // in index.css for why it is on these and not the wrapper.
  //
  // The sheen is a separate layer OUTSIDE .hero-lockup, not a child of it: the
  // lockup carries a filter and a blend mode that key the clip's black plate
  // away, and anything inside would be keyed with it. It is masked to the
  // settled mark's own shape, so it only appears once the clip has finished
  // building that shape — during the build the mark is still moving and the
  // mask would not line up with it.
  const lockup = (
    <span className="hero-lockup-wrap block" aria-hidden="true">
      <span className="hero-lockup">
        <img src={lockupStill} alt="" className={lockupPlaying ? 'opacity-0' : 'opacity-50'} decoding="async" />
        <video
          ref={stingRef}
          src="/hero-sting.mp4"
          className={lockupPlaying ? 'opacity-50' : 'opacity-0'}
          onPlaying={() => setLockupPlaying(true)}
          onEnded={() => setLockupSettled(true)}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
        />
      </span>
      <span className="hero-lockup-sheen" data-on={lockupSettled || undefined} />
    </span>
  );

  return (
    <section
      data-hero={variant}
      className="relative flex min-h-[88svh] flex-col justify-center overflow-hidden lg:min-h-[92vh]"
    >
      {isB ? (
        /* B: the install reel, full-bleed, under the same veils A uses so the
           copy and lockup sit on it exactly as they do on the photo. Started
           by the effect above (not `autoplay`) so reduced motion keeps the
           poster. Phones get the 854-wide encode. */
        <div className="absolute inset-0" aria-hidden="true">
          <video
            ref={reelRef}
            className="h-full w-full object-cover object-[50%_45%]"
            poster="/about-reel-poster.jpg"
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
          >
            <source src="/about-reel-mobile.mp4" media="(max-width: 767px)" />
            <source src="/about-reel.mp4" />
          </video>
          {/* Light theme: a lighter page-colour veil than before (the 60%
              wash read as flat and milky) plus a dark vignette that shades
              the edges and the foot of the frame, so the footage keeps its
              contrast while the centre, where the mark and headline sit,
              stays the lightest part. Dark theme keeps A's flat shadow. */}
          <div className="absolute inset-0 bg-background/35 dark:bg-black/35" />
          <div className="hero-reel-vignette absolute inset-0 dark:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent sm:h-32 lg:h-40" />
        </div>
      ) : (
        /* A: full-bleed. The veil runs left→right so the copy sits on page
           colour and the room carries the right. */
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={loungeWide}
            alt=""
            className="h-full w-full object-cover object-[62%_40%]"
            decoding="async"
            fetchPriority="high"
          />
          {/* Light theme: enough page colour to settle the photo without
              dulling it — the photo should stay the dominant visual here at
              roughly 85% strength; an 85%-opacity veil (previous pass)
              inverted that and blew the room out to near-white, which read
              as "way too bright". Dark theme asks for something else: a
              flat 30% black shadow rather than a colour-matched whisper. */}
          <div className="absolute inset-0 bg-background/15 dark:bg-black/35" />
          {/* Feathers the seam into the section below (see the matching top
              fade on QuotePanel's own backdrop) instead of a hard cut where
              the photo simply ends. */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent sm:h-32 lg:h-40" />
        </div>
      )}

      {/* Corner texture, variant A only ("the back background... some lines,
          some stripes, some radial circles... more premium"). Positioned
          clear of both the copy column and the hero-people card: the stripe
          sits top-right near the header, the rings bottom-left near the CTA
          row, both faint enough to read as texture, not decoration fighting
          the photo. Desktop only — see the CSS media query. */}
      {!isB && (
        <>
          <div className="hero-deco-stripe hero-deco-stripe--tr" aria-hidden="true" />
          <svg
            className="hero-deco-rings"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="96" />
            <circle cx="100" cy="100" r="80" />
            <circle cx="100" cy="100" r="64" />
            <circle cx="100" cy="100" r="48" />
            <circle cx="100" cy="100" r="32" />
          </svg>
        </>
      )}

      {/* Copy. No z-index here on purpose: the lockup below blends with the
          room photo, and a z-index would make this column its own stacking
          context, trapping the blend and turning the mark's plate into a grey
          box. Both this and the backdrop are positioned, so DOM order already
          paints the copy on top. */}
      <div className="container relative mx-auto px-4 pb-8 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pb-12 lg:pt-32">
        {/* Variant A is centred at every width. The column spans the whole
            container rather than a max-w, because the lockup and headline are
            sized in vw and wider than any narrow column — auto margins only
            centre a child that fits inside its parent. Variant B keeps its
            left-aligned column from lg, beside the portrait panel. */}
        <div className="mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 inline-flex items-center gap-4 rounded-full border border-foreground/10 bg-background/70 px-5 py-2.5 shadow-[0_6px_24px_hsl(var(--foreground)/0.12)] backdrop-blur-md sm:gap-5 sm:px-6"
            aria-label="Daikin and Haier certified dealer"
          >
            <img
              src={daikinLogo}
              alt="Daikin"
              className="h-[18px] w-auto object-contain sm:h-[22px]"
              loading="eager"
              decoding="async"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = DAIKIN_LOGO_FALLBACK; }}
            />
            <span aria-hidden className="h-5 w-px bg-foreground/20 sm:h-6" />
            <img
              src={haierLogo}
              alt="Haier"
              className="h-[18px] w-auto object-contain invert dark:invert-0 sm:h-[22px]"
              loading="eager"
              decoding="async"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = HAIER_LOGO_FALLBACK; }}
            />
          </motion.div>

          {/* The wrapper is load-bearing: the badge above is inline-flex and
              the eyebrow is inline-block, and without a block between them the
              two share a line. */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              // Brushed metal with a glint, see .hero-eyebrow in index.css. The
              // fill and its animation live on the two line spans below, so no
              // text colour is set here. The size steps down with the viewport
              // below ~393px so the longer line stays on one line on small
              // phones instead of dropping its last word.
              className="hero-eyebrow mb-4 inline-block text-[min(0.75rem,3.05vw)] font-bold uppercase leading-relaxed tracking-[0.24em]"
            >
              <span className="block">Certified installer &amp; dealer</span>
              <span className="block">Sydney air conditioning specialists</span>
            </motion.p>
          </div>

          {/* The mark carries the top of the hero; deliberately NOT inside a
              motion element, whose animated opacity/transform would isolate
              the blend that removes its black plate. */}
          {lockup}

          {/* The wording sits under the lockup at supporting size — still
              Bebas Neue, the condensed caps face from the Next Lvl Protection
              heroes — and rotates through HEADLINES. Only the active phrase is
              in the DOM (the h1 stays a clean single headline for crawlers and
              screen readers); .hero-headline reserves the two lines so the
              swap never moves anything. `initial={false}` matters: without it
              framer server-renders the entering phrase at opacity 0, and a
              visitor whose JS never arrives gets an invisible headline.
              font-normal is load-bearing: the face has one weight, and the
              base h1 rule would otherwise ask the browser to fake a bold. */}
          <h1 className="hero-headline font-condensed mb-5 font-normal uppercase leading-[0.95] tracking-[0.01em]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={headline}
                initial={{ opacity: 0, y: '0.3em' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '-0.25em' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                <span className="hero-headline-primary block">{HEADLINES[headline][0]}</span>
                <span className="hero-headline-accent block">{HEADLINES[headline][1]}</span>
              </motion.span>
            </AnimatePresence>
          </h1>

          {/* Glass panel behind the copy: at full-strength photo behind it,
              this text sat directly over whatever part of the room happened
              to be there — the couch, the light wall — and lost contrast
              wherever that was bright, in both themes. A frosted panel gives
              it a consistent, legible surface regardless of what's behind.
              Fill is 55%: 40% read as bare, so another 15% of page colour
              went back in. The flat hairline border is gone in favour of the
              gradient outline in .hero-copy-panel, and the blur plus
              full-strength text colour carry the legibility. */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hero-copy-panel mb-8 inline-block max-w-xl rounded-xl bg-background/55 px-4 py-3 text-base text-foreground shadow-[0_6px_24px_hsl(var(--foreground)/0.1)] backdrop-blur-md sm:px-5 sm:py-4 sm:text-lg md:text-xl"
          >
            Authorised Daikin & Haier ducted and split system air conditioning installation,
            servicing and repairs for homes, apartments and commercial spaces across Sydney.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4"
          >
            <Button variant="hero" size="xl" asChild>
              <a
                href="#quote"
                className="flex w-full items-center justify-center gap-2 sm:w-auto"
                onClick={() => trackEvent('cta_click', { location: `hero-${variant}`, type: 'quote' })}
              >
                Get a Free Quote
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a
                href="tel:0434308070"
                className="flex w-full items-center justify-center gap-2 sm:w-auto"
                onClick={() => trackEvent('cta_click', { location: `hero-${variant}`, type: 'call' })}
              >
                <Phone className="h-5 w-5" />
                {/* Metal fill, light theme only — the button is a solid
                    light badge there, which is what the brushed-chrome text
                    effect assumes; dark theme's .hero-phone-metal override
                    neutralises it back to plain text. */}
                <span className="hero-phone-metal">0434 308 070</span>
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Trust bar: in flow underneath the copy at every width. It used to be
          absolutely positioned at the bottom edge from lg, with the copy
          column reserving room for it via padding — but the copy is sized in
          vw, so from 1024px up it outgrew that reservation and the CTA buttons
          sat ON the bar (measured: 80px of overlap at 1024, 4px at 1280+).
          In flow it cannot overlap at any width, and since the copy is taller
          than the section's min-height here, the bar still lands on the
          bottom edge of the photo. */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-10 pb-8 lg:pb-10"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <ul className="hero-bar grid grid-cols-1 divide-y divide-foreground/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {TRUST.map((t) => {
              // "Energy Efficient Solutions" called out bigger/more prominent
              // than its three neighbours, by request — a larger leaf icon
              // and bolder, primary-coloured label rather than the plain
              // foreground text the others use.
              const isEnergy = t.label === 'Energy Efficient Solutions';
              return (
                <li key={t.label} className="flex items-center justify-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
                  {/* The icon is the node — drawn at the full 44px with a light
                      stroke, rather than a small glyph floating inside a ring. */}
                  <t.icon
                    className={
                      isEnergy
                        ? 'h-16 w-16 shrink-0 text-primary [stroke-width:1.4]'
                        : 'h-11 w-11 shrink-0 text-foreground [stroke-width:1.4]'
                    }
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className={isEnergy ? 'block text-base font-bold leading-tight text-primary sm:text-lg' : 'block text-sm font-semibold leading-tight sm:text-base'}>{t.label}</span>
                    <span className={isEnergy ? 'mt-0.5 block text-sm text-foreground/80 sm:text-base' : 'mt-0.5 block text-xs text-foreground/70 sm:text-sm'}>{t.sub}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
