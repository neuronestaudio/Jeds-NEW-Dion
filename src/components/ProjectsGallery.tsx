import { motion } from 'framer-motion';
import WorkBento from './WorkBento';

/**
 * "Our Recent Work" header: eyebrow + headline on the left, a slash-separated
 * category line on the right at the headline's own baseline. The gallery
 * itself is now a labelled bento grid (WorkBento) with a Residential /
 * Commercial filter; the earlier diagonal marquee wall (WorkMarquee.tsx) is
 * unused but left intact, not deleted.
 */
const CATEGORIES = ['Split Systems', 'Ducted AC', 'Commercial Fit-Outs'];

export function ProjectsGallery() {
  return (
    <section id="projects" className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <span className="eyebrow">Recent installs</span>
            <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">Our Recent Work</h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base md:text-lg">
              Quality installations across Sydney homes and businesses.
            </p>
          </div>
          <p className="hidden shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground lg:block">
            {CATEGORIES.join(' / ')}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <WorkBento />
      </motion.div>
    </section>
  );
}

export default ProjectsGallery;
