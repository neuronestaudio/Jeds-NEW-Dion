import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Shield, Clock, Award, Sparkles, BadgeCheck } from 'lucide-react';
// Client-supplied render (936x1681, portrait).
import airconGlow from '@/assets/why-aircon.jpg?url';
// The mark builds itself into the corner instead of sitting there as a
// static watermark — the same clip and held-frame fallback as the hero's own
// lockup (src/components/HeroSection.tsx), so the two brand moments match.
import lockupStill from '@/assets/hero/lockup.png?url';
// Same marks as the marquee strip, reused here as a small static badge row —
// the empty space below the Residential/Commercial/All Brands chips needed
// something, and "every brand we install" is exactly what BrandsSection
// already proves further down the page.
import { BRANDS } from './BrandsSection';

const reasons = [
  {
    icon: Shield,
    title: 'Manufacturer‑Trained Service Agents',
    pill: 'Manufacturer-Trained',
    description: 'Daikin & Haier authorised service agents for faster diagnostics and repairs using genuine parts',
  },
  {
    icon: Award,
    title: 'Daikin Certified Dealer',
    pill: 'Daikin Certified',
    description: 'Authorised dealer with access to full Daikin product range and genuine parts',
  },
  {
    icon: Award,
    title: 'Haier Certified Dealer',
    pill: 'Haier Certified',
    description: 'Authorised Haier dealer with genuine parts and product support',
  },
  {
    icon: Shield,
    title: '10-Year Workmanship Warranty',
    pill: '10-Year Warranty',
    description: 'Complete peace of mind with our comprehensive labour warranty on all installations',
  },
  {
    icon: Clock,
    title: '25+ Years Experience Combined',
    pill: '25+ Yrs Experience',
    description: 'Over two decades of combined expertise serving Sydney homes and businesses with quality work',
  },
  {
    icon: BadgeCheck,
    title: 'Fully Licensed & Insured',
    pill: 'Licensed & Insured',
    description: 'Qualified technicians with all required licences and comprehensive insurance',
  },
  {
    icon: CheckCircle,
    title: 'Upfront Pricing',
    pill: 'Upfront Pricing',
    description: 'No surprises - detailed quotes before any work begins with no hidden fees',
  },
  {
    icon: Sparkles,
    title: 'Clean & Professional',
    pill: 'Clean & Professional',
    description: 'Respectful technicians who leave your property spotless every time',
  },
];

export function WhyChooseUs() {
  const stingRef = useRef<HTMLVideoElement>(null);
  const [logoPlaying, setLogoPlaying] = useState(false);
  // The section's backdrop reel only runs while the section is on screen, and
  // not at all for reduced-motion users (they keep the poster frame).
  const reelRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = reelRef.current;
    if (!v) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="relative isolate overflow-hidden py-12 sm:py-16 md:py-24 bg-card/30">
      {/* Backdrop: the Prestons ducted install reel (Tree of Life Worship
          Centre, Nov 2026) with the titles stripped, muted and looping at 50%
          over the brick wall. -z-10 inside the section's own stacking context
          keeps it under the copy but over the .brick wallpaper. A soft scrim
          under the left column keeps the paragraph legible where the footage
          is brightest; it fades out towards the photo card. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <video
          ref={reelRef}
          className="h-full w-full object-cover opacity-50"
          poster="/about-reel-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
        >
          <source src="/about-reel-mobile.mp4" media="(max-width: 767px)" />
          <source src="/about-reel.mp4" />
        </video>
        <div className="absolute inset-0 bg-background/15 lg:bg-gradient-to-r lg:from-background/55 lg:via-background/15 lg:to-transparent" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: copy. Centred on mobile, back to the original left
              alignment from lg — a left-aligned block reads unbalanced on a
              narrow phone screen where it is the full-width, top element
              rather than one half of a two-column row. */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="eyebrow">Why JED</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-5 sm:mb-6">
              Sydney’s Trusted <span className="text-gradient">Daikin & Haier Installation Experts</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
              When choosing air conditioning installation in Sydney, brand expertise matters.
              As certified Daikin and Haier dealers and authorised service agents, we install systems to manufacturer standards — ensuring warranty protection, optimal performance and long-term reliability.
              Whether you're installing a new ducted system, upgrading an older split system, or fitting out an apartment or commercial property, our licensed technicians deliver compliant, energy-efficient installations tailored to your space.
            </p>
            {/* One line even on the narrowest phone: at the old px-4/gap-4/
                text-sm sizing the three pills totalled well over 400px, so
                "All Brands" wrapped to its own line. Mobile now runs smaller
                padding, gap and icons; sm: and up is the original sizing. */}
            <div className="flex flex-nowrap justify-center gap-1.5 sm:flex-wrap sm:justify-start sm:gap-4">
              <div className="flex items-center gap-1 whitespace-nowrap rounded-lg bg-primary/10 px-2 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
                <CheckCircle className="h-3.5 w-3.5 shrink-0 text-primary sm:h-5 sm:w-5" />
                <span className="text-[11px] font-medium sm:text-sm">Residential</span>
              </div>
              <div className="flex items-center gap-1 whitespace-nowrap rounded-lg bg-primary/10 px-2 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
                <CheckCircle className="h-3.5 w-3.5 shrink-0 text-primary sm:h-5 sm:w-5" />
                <span className="text-[11px] font-medium sm:text-sm">Commercial</span>
              </div>
              <div className="flex items-center gap-1 whitespace-nowrap rounded-lg bg-primary/10 px-2 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
                <CheckCircle className="h-3.5 w-3.5 shrink-0 text-primary sm:h-5 sm:w-5" />
                <span className="text-[11px] font-medium sm:text-sm">All Brands</span>
              </div>
            </div>

            {/* Fills what was otherwise a large block of empty space under
                the three chips, and backs up "All Brands" above with the
                actual list of them. */}
            <div className="mt-7 sm:mt-9">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
                Why JEDs?
              </span>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5">
                {BRANDS.map((brand) => (
                  <div
                    key={brand.name}
                    /* Fixed light chip, not a theme token: the marks are
                       brand-coloured ink (same files as BrandsSection),
                       so they need the same light background in both
                       themes rather than turning illegible on a dark one. */
                    className="flex h-10 items-center justify-center rounded-lg border border-black/10 bg-white px-2 shadow-sm sm:h-11"
                    title={brand.name}
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      loading="lazy"
                      decoding="async"
                      className="h-4 w-auto object-contain opacity-90 sm:h-[18px]"
                      style={{ transform: `scale(${brand.scale ?? 1})` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: the photo, now the section's second visual anchor rather
              than a small accent under the copy — full column width, a JED
              watermark so it reads as the company's own work rather than
              stock, and the eight reasons as a chip cloud on a bottom scrim
              instead of a grid of eight separate cards competing with it
              for space. */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onViewportEnter={() => {
              if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
              const v = stingRef.current;
              if (v) { v.muted = true; v.play().catch(() => {}); }
            }}
            className="why-card relative overflow-hidden rounded-2xl border border-border shadow-[0_24px_54px_-24px_hsl(240_8%_10%/0.45)]"
          >
            <img
              src={airconGlow}
              alt="A JED technician's Daikin split system cooling a Sydney living room"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover sm:aspect-[3/4] lg:aspect-[4/5]"
            />
            {/* The mark builds itself in once the card scrolls into view,
                centred in the half of the photo above the buttons — hence the
                h-1/2 box and items-center rather than a translate, which would
                make this a stacking context. See .why-logo-video: no z-index,
                opacity, transform or filter may sit between the mark and the
                photo or the blend is trapped and the clip's black plate comes
                back as a box. The 30% that softens it lives on the img/video
                themselves for the same reason. */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex h-1/2 flex-col items-center justify-center px-4">
              <span className="why-logo-video" aria-hidden="true">
                <img src={lockupStill} alt="" className={logoPlaying ? 'opacity-0' : 'opacity-30'} decoding="async" />
                <video
                  ref={stingRef}
                  src="/hero-sting.mp4"
                  className={logoPlaying ? 'opacity-30' : 'opacity-0'}
                  onPlaying={() => setLogoPlaying(true)}
                  muted
                  playsInline
                  preload="auto"
                  tabIndex={-1}
                />
              </span>
              {/* Names the row of buttons underneath, in the same pale blue as
                  their icons. A sibling of the mark, not a child: inside the
                  blended span it would be keyed along with the clip. */}
              <span className="why-card-label">Why JEDs?</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/80 to-transparent p-3 pt-[16%] sm:p-4 sm:pt-[18%]">
              {/* A grid, not flex-wrap: content-driven widths made
                  "Manufacturer-Trained" and "Upfront Pricing" wildly
                  different sizes. Fixed columns give all eight the same
                  footprint, with the label wrapping inside its own cell
                  instead of forcing the pill wider. Sized to fill about half
                  the card's height — see .why-pill. */}
              <ul className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {reasons.map((reason) => (
                  <li key={reason.title} className="why-pill" title={reason.description}>
                    <reason.icon className="why-pill__icon shrink-0" aria-hidden="true" />
                    {reason.pill}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
