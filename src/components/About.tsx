import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Award, Target, Zap, Shield } from 'lucide-react';

const credentials = [
  { icon: Award, label: 'CSCS Certified' },
  { icon: Target, label: 'NSCA-CPT' },
  { icon: Zap, label: 'USAW Level 2' },
  { icon: Shield, label: 'FMS Certified' },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://img.vibestack.site/s/muscular%20trainer%20portrait%20gym/600/800"
                alt="Marcus Cole, elite sports performance trainer"
                loading="lazy"
                className="w-full h-[500px] sm:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl hidden sm:block">
              <div className="text-4xl font-black">12+</div>
              <div className="text-sm font-bold uppercase tracking-wider">Years</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4 block">About Me</span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-6 leading-tight">
              BUILT FOR
              <br />
              <span className="text-primary">PERFORMANCE</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I'm Marcus Cole — a former Division I track athlete turned elite performance coach.
              After competing at the highest collegiate level and spending a decade training
              professional athletes, I founded my practice with one mission: to bridge the gap
              between potential and peak performance.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My approach combines biomechanical analysis, periodized programming, and sports
              psychology to create training systems that don't just build strength — they build
              champions. Every program is backed by data, refined through experience, and
              tailored to your sport's specific demands.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {credentials.map((cred, i) => (
                <motion.div
                  key={cred.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 bg-secondary/50 rounded-xl p-4"
                >
                  <cred.icon className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-semibold uppercase tracking-wider">{cred.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
