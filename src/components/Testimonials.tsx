import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Jaylen Carter',
    role: 'NFL Wide Receiver',
    image: 'https://img.vibestack.site/s/athletic%20man%20headshot%20studio/200/200',
    quote: 'Marcus completely transformed my off-season prep. I gained 15 lbs of lean muscle and dropped my 40 time by 0.2 seconds. The attention to detail in his programming is unmatched.',
    rating: 5,
  },
  {
    name: 'Aisha Thompson',
    role: 'D1 Track & Field',
    image: 'https://img.vibestack.site/s/athletic%20woman%20headshot%20studio/200/200',
    quote: 'I came to Marcus after a hamstring injury that nearly ended my season. Not only did he get me back on the track, but I set a personal record in the 200m within 4 months.',
    rating: 5,
  },
  {
    name: 'Derek Okafor',
    role: 'Professional Basketball',
    image: 'https://img.vibestack.site/s/basketball%20player%20headshot%20portrait/200/200',
    quote: 'The sport-specific programming Marcus designed for my game was a game-changer. My vertical went up 6 inches and my lateral quickness improved dramatically.',
    rating: 5,
  },
  {
    name: 'Sarah Mitchell',
    role: 'CrossFit Competitor',
    image: 'https://img.vibestack.site/s/fit%20woman%20headshot%20studio/200/200',
    quote: 'Marcus helped me qualify for Regionals for the first time. His periodization approach kept me healthy and peaking at the right time. Best investment I\'ve ever made.',
    rating: 5,
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter"
          >
            ATHLETE <span className="text-primary">RESULTS</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[320px] sm:min-h-[280px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction >= 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction >= 0 ? -100 : 100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <Card className="bg-card/50 border-border/50 h-full">
                  <CardContent className="p-8 sm:p-12 flex flex-col items-center text-center h-full justify-center">
                    <Quote className="h-10 w-10 text-primary/30 mb-6" />
                    <p className="text-lg sm:text-xl text-foreground/90 leading-relaxed mb-8 max-w-2xl italic">
                      "{t.quote}"
                    </p>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <img
                        src={t.image}
                        alt={t.name}
                        loading="lazy"
                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                      />
                      <div className="text-left">
                        <div className="font-bold text-foreground">{t.name}</div>
                        <div className="text-sm text-primary font-medium">{t.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prev} className="rounded-full border-border/50 hover:border-primary hover:text-primary">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-primary w-8' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={next} className="rounded-full border-border/50 hover:border-primary hover:text-primary">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
