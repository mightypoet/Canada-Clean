import { motion } from 'motion/react';
import { Home, Building2, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    description: 'Keep your home spotless with our recurring and one-time cleaning services.',
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-100',
  },
  {
    icon: Building2,
    title: 'Commercial Cleaning',
    description: 'Professional cleaning solutions for offices, stores, and workplaces.',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'Detailed top-to-bottom cleaning for every corner of your space.',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sky-500 font-bold uppercase tracking-widest text-xs mb-3"
          >
            What We Do
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl"
          >
            Our Cleaning Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-slate-600"
          >
            We offer a comprehensive range of professional cleaning services customized to meet your specific needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              key={service.title}
              className="glass-panel p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-200"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${service.iconBg} ${service.iconColor}`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{service.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-6">
                <a href="#contact" className="inline-flex items-center text-xs font-bold text-sky-500 hover:text-sky-600 transition-colors uppercase tracking-wide">
                  Learn more
                  <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
