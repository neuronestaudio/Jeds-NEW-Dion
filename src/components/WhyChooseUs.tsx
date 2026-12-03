import { useEffect, useRef, useState, type ComponentType, type SVGProps } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import {
  TrainedIcon,
  CertifiedCheckIcon,
  CertifiedStarIcon,
  WarrantyIcon,
  ExperienceIcon,
  LicensedIcon,
  PricingIcon,
  CleanIcon,
} from './WhyIcons';
// The mark builds itself into the card's top band instead of sitting there as
// a static watermark — the same clip and held-frame fallback as the hero's own
// lockup (src/components/HeroSection.tsx), so the two brand moments match.
import lockupStill from '@/assets/hero/lockup.png?url';
// Same marks as the marquee strip, reused here as a small static badge row —
// "every brand we install" is exactly what BrandsSection already proves
// further down the page.
import { BRANDS } from './BrandsSection';
// Eight 3:2 crops from the Prestons ducted install (Tree of Life Worship
// Centre, Nov 2026), one per reason, so the card is JED's own crew at work
// rather than a rendered lounge.
import tileTrained from '@/assets/jed-install/why/trained.jpg?url';
import tileDaikin from '@/assets/jed-install/why/daikin.jpg?url';
import tileHaier from '@/assets/jed-install/why/haier.jpg?url';
import tileWarranty from '@/assets/jed-install/why/warranty.jpg?url';
import tileExperience from '@/assets/jed-install/why/experience.jpg?url';
import tileLicensed from '@/assets/jed-install/why/licensed.jpg?url';
import tilePricing from '@/assets/jed-install/why/pricing.jpg?url';
import tileClean from '@/assets/jed-install/why/clean.jpg?url';
// The team photo (warehouse, 30 Nov 2026, Danny's Lightroom grade): one wide
// 2.4:1 crop from lg where the strip runs the full container width, and a
// 3:2 full-length crop for phones, where the strip is only ~360px wide.
import teamWide from '@/assets/jed-install/team/team-wide.jpg?url';
import teamMobile from '@/assets/jed-install/team/team-mobile.jpg?url';

type Reason = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  pill: string;
  description: string;
  photo: string;
  alt: string;
};

const reasons: Reason[] = [
  {
    icon: TrainedIcon,
    title: 'Manufacturer‑Trained Service Agents',
    pill: 'Manufacturer-Trained',
    description: 'Daikin & Haier authorised service agents for faster diagnostics and repairs using genuine parts',
    photo: tileTrained,
    alt: 'Two JED technicians drilling overhead from a scissor lift',
  },
  {
    icon: CertifiedCheckIcon,
    title: 'Daikin Certified Dealer',
    pill: 'Daikin Certified',
    description: 'Authorised dealer with access to full Daikin product range and genuine parts',
    photo: tileDaikin,
    alt: 'JED technician on a ladder measuring up a brick wall',
  },
  {
    icon: CertifiedStarIcon,
    title: 'Haier Certified Dealer',
    pill: 'Haier Certified',
    description: 'Authorised Haier dealer with genuine parts and product support',
    photo: tileHaier,
    alt: 'JED technician beside a boxed Haier outdoor unit',
  },
  {
    icon: WarrantyIcon,
    title: '10-Year Workmanship Warranty',
    pill: '10-Year Warranty',
    description: 'Complete peace of mind with our comprehensive labour warranty on all installations',
    photo: tileWarranty,
    alt: 'JED technician fixing a bracket to a brick wall',
  },
  {
    icon: ExperienceIcon,
    title: '25+ Years Experience Combined',
    pill: '25+ Yrs Experience',
    description: 'Over two decades of combined expertise serving Sydney homes and businesses with quality work',
    photo: tileExperience,
    alt: 'Two JED technicians working on ducted units',
  },
  {
    icon: LicensedIcon,
    title: 'Fully Licensed & Insured',
    pill: 'Licensed & Insured',
    description: 'Qualified technicians with all required licences and comprehensive insurance',
    photo: tileLicensed,
    alt: 'JED technician at full height on a scissor lift under the roof',
  },
  {
    icon: PricingIcon,
    title: 'Upfront Pricing',
    pill: 'Upfront Pricing',
    description: 'No surprises - detailed quotes before any work begins with no hidden fees',
    photo: tilePricing,
    alt: 'JED technician fitting a ducted unit in window light',
  },
  {
    icon: CleanIcon,
    title: 'Clean & Professional',
    pill: 'Clean & Professional',
    description: 'Respectful technicians who leave your property spotless every time',
    photo: tileClean,
    alt: 'JED team assembling ductwork on drop sheets',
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
          keeps it under the copy but over the .brick wallpaper. The copy sits
          on its own frosted panel (below) so it no longer depends on a scrim
          here for contrast. */}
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
        <div className="absolute inset-0 bg-background/10" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* The crew, before the reasons: a human face on the section the
            About links land on. Wide strip, caption on a bottom scrim so it
            adds no height of its own; the same card chrome as .why-card. */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="team-photo mb-8 sm:mb-10 lg:mb-14"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={teamMobile} />
            <img
              src={teamWide}
              alt="The JED Air Conditioning team standing together at the warehouse"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <span className="team-photo__scrim" aria-hidden="true" />
          <figcaption className="team-photo__caption">
            <span className="team-photo__kicker">Meet the team</span>
            <span className="team-photo__line">
              Authorised warranty agents and installers for over 10 years, with 20 years of combined servicing experience.
            </span>
          </figcaption>
        </motion.figure>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: copy on a frosted panel. The paragraph was muted grey over
              moving footage and hard to read; a blurred panel in the page's
              own background tone gives it a steady surface in both themes
              while the reel stays visible around it. Centred on mobile, left
              from lg. */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="why-copy text-center lg:text-left"
          >
            <span className="eyebrow">Why JED</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-5 sm:mb-6">
              Sydney’s Trusted <span className="text-gradient">Daikin & Haier Installation Experts</span>
            </h2>
            <p className="text-foreground/85 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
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

            {/* Backs up "All Brands" above with the actual list of them. */}
            <div className="mt-7 sm:mt-9">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
                Brands we install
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

          {/* Right: the eight reasons as a wall of photo tiles — each one a
              frame from the Prestons install with its own drawn icon and
              label on a bottom scrim — under a slim brand band where the
              mark builds itself in. Replaces the rendered lounge photo with
              a chip cloud over it. */}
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
            className="why-card relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_54px_-24px_hsl(240_8%_10%/0.55)]"
          >
            <div className="why-band">
              {/* See .why-logo-video: no z-index, opacity, transform or
                  filter may sit between the mark and the band or the blend
                  is trapped and the clip's black plate comes back as a box. */}
              <span className="why-logo-video why-logo-video--band" aria-hidden="true">
                <img src={lockupStill} alt="" className={logoPlaying ? 'opacity-0' : 'opacity-60'} decoding="async" />
                <video
                  ref={stingRef}
                  src="/hero-sting.mp4"
                  className={logoPlaying ? 'opacity-60' : 'opacity-0'}
                  onPlaying={() => setLogoPlaying(true)}
                  muted
                  playsInline
                  preload="auto"
                  tabIndex={-1}
                />
              </span>
              <span className="why-card-label">Why JEDs?</span>
            </div>
            <ul className="why-tiles">
              {reasons.map((reason) => (
                <li key={reason.title} className="why-tile" title={reason.description}>
                  <img src={reason.photo} alt={reason.alt} loading="lazy" decoding="async" />
                  <span className="why-tile__scrim" aria-hidden="true" />
                  <span className="why-tile__icon" aria-hidden="true">
                    <reason.icon />
                  </span>
                  <span className="why-tile__label">{reason.pill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
