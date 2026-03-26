import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent } from '@/components/ui/card';
import { Dumbbell, Zap, Target, Users, Brain, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength & Conditioning',
    description: 'Periodized resistance training programs designed to maximize force production, power output, and muscular endurance specific to your sport.',
    features: ['Olympic lifting', 'Plyometrics', 'Functional strength'],
  },
  {
    icon: Zap,
    title: 'Speed & Agility',
    description: 'Explosive movement training that develops first-step quickness, top-end speed, change of direction, and reactive agility on the field.',
    features: ['Sprint mechanics', 'Lateral quickness', 'Reaction drills'],
  },
  {
    icon: Target,
    title: 'Sport-Specific Programs',
    description: 'Custom training protocols built around the biomechanical and metabolic demands of your exact sport and position.',
    features: ['Football', 'Basketball', 'Track & Field'],
  },
  {
    icon: Brain,
    title: 'Performance Analysis',
    description: 'Data-driven movement assessments using force plates, velocity tracking, and video analysis to identify weaknesses and track progress.',
    features: ['FMS screening', 'Force plate testing', 'Video review'],
  },
  {
    icon: Users,
    title: 'Team Training',
    description: 'Group performance sessions for teams of 5-20 athletes, building competitive culture while developing individual athletic qualities.',
    features: ['Team culture', 'Competition days', 'Position groups'],
  },
  {
    icon: TrendingUp,
    title: 'Nutrition Coaching',
    description: 'Fuel your performance with periodized nutrition plans that optimize body composition, recovery, and game-day energy systems.',
    features: ['Meal planning', 'Supplement guidance', 'Body comp tracking'],
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            What I Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-4"
          >
            ELITE <span className="text-primary">SERVICES</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Comprehensive training solutions designed to elevate every aspect of your athletic performance.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            >
              <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-500 h-full group hover:bg-card/80">
                <CardContent className="p-6 sm:p-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 tracking-tight">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((f) => (
                      <span key={f} className="text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {f}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
