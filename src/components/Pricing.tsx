import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '149',
    period: '/month',
    description: 'Perfect for athletes beginning their performance journey.',
    features: [
      '3 training sessions per week',
      'Custom workout programming',
      'Monthly progress assessment',
      'Nutrition guidelines',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Pro Athlete',
    price: '299',
    period: '/month',
    description: 'The complete package for serious competitive athletes.',
    features: [
      '5 training sessions per week',
      'Sport-specific programming',
      'Bi-weekly video analysis',
      'Full nutrition coaching',
      'Recovery protocols',
      'Priority scheduling',
      '24/7 text support',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: '499',
    period: '/month',
    description: 'For professional athletes demanding the absolute best.',
    features: [
      'Unlimited training sessions',
      'Full biomechanical analysis',
      'Weekly video review',
      'Personalized meal plans',
      'Mental performance coaching',
      'Travel programming',
      'Direct phone access',
      'Competition day support',
    ],
    popular: false,
  },
];

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-4"
          >
            INVEST IN YOUR <span className="text-primary">GAME</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Choose the program that matches your commitment level. Every plan includes a free initial consultation.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
              className={plan.popular ? 'md:-mt-4 md:mb-[-16px]' : ''}
            >
              <Card className={`h-full relative overflow-hidden ${
                plan.popular
                  ? 'bg-card border-primary/50 shadow-[0_0_40px_rgba(173,255,47,0.1)]'
                  : 'bg-card/50 border-border/50'
              }`}>
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-xl flex items-center gap-1">
                    <Zap className="h-3 w-3" /> Most Popular
                  </div>
                )}
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-lg font-bold uppercase tracking-wider mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                  <div className="mb-8">
                    <span className="text-5xl font-black text-foreground">${plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={`w-full font-bold uppercase tracking-wider text-sm h-12 ${
                      plan.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'bg-secondary text-foreground hover:bg-secondary/80 border border-border'
                    }`}
                  >
                    <a href="#contact">Get Started</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
