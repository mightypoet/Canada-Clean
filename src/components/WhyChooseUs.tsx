import { motion } from 'motion/react';
import { ShieldCheck, Leaf, PiggyBank, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Trusted Professionals',
    description: 'Verified, background-checked, and highly trained cleaners.',
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-100',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Products',
    description: 'Safe for your family and pets, tough on dirt and grime.',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
  },
  {
    icon: PiggyBank,
    title: 'Affordable Pricing',
    description: 'Transparent and competitive rates with no hidden fees.',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
  },
  {
    icon: ThumbsUp,
    title: 'Satisfaction Guaranteed',
    description: 'We don\'t leave until you\'re completely happy with our work.',
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-100',
  }
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl mb-4"
          >
            Why Canada Clean?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Experience the difference with our premium cleaning standards and dedicated professionals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={feature.title}
              className="glass-panel p-6 rounded-3xl hover:-translate-y-1 transition-transform duration-200 text-center flex flex-col items-center"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${feature.iconBg} ${feature.iconColor}`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
