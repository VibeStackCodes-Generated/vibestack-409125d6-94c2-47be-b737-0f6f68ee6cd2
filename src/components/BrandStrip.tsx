import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const brands = [
  'NIKE TRAINING',
  'UNDER ARMOUR',
  'ROGUE FITNESS',
  'HYPERICE',
  'WHOOP',
  'GATORADE',
];

export default function BrandStrip() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 border-y border-border/30">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8"
        >
          Trusted by athletes sponsored by
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {brands.map((brand, i) => (
            <motion.span
              key={brand}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-lg sm:text-xl font-black tracking-tighter text-muted-foreground/40 hover:text-primary/60 transition-colors duration-300"
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
