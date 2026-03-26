import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { X } from 'lucide-react';

const images = [
  { src: 'https://img.vibestack.site/s/athlete%20barbell%20squat%20gym/600/400', alt: 'Athlete performing barbell squat', span: 'col-span-1 row-span-1' },
  { src: 'https://img.vibestack.site/s/sprint%20training%20track%20field/600/400', alt: 'Sprint training on the track', span: 'col-span-1 row-span-1 md:col-span-1 md:row-span-2' },
  { src: 'https://img.vibestack.site/s/kettlebell%20workout%20dark%20gym/600/400', alt: 'Kettlebell workout session', span: 'col-span-1 row-span-1' },
  { src: 'https://img.vibestack.site/s/agility%20ladder%20training%20athlete/600/400', alt: 'Agility ladder drills', span: 'col-span-1 row-span-1' },
  { src: 'https://img.vibestack.site/s/battle%20ropes%20fitness%20training/600/400', alt: 'Battle ropes conditioning', span: 'col-span-1 row-span-1' },
  { src: 'https://img.vibestack.site/s/deadlift%20powerlifting%20gym/600/400', alt: 'Deadlift training session', span: 'col-span-1 row-span-1' },
  { src: 'https://img.vibestack.site/s/box%20jump%20plyometric%20training/600/400', alt: 'Box jump plyometric training', span: 'col-span-1 row-span-1' },
  { src: 'https://img.vibestack.site/s/stretching%20recovery%20athlete/600/400', alt: 'Recovery and stretching session', span: 'col-span-1 row-span-1' },
];

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation();
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            Gallery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter"
          >
            INSIDE THE <span className="text-primary">GYM</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`${img.span} relative rounded-xl overflow-hidden cursor-pointer group`}
              onClick={() => setSelected(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full min-h-[180px] sm:min-h-[220px] object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-white bg-black/60 px-3 py-1 rounded-full">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
