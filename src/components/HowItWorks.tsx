import { motion } from 'motion/react';
import { CalendarCheck, SprayCan, Smile } from 'lucide-react';

const steps = [
  {
    icon: CalendarCheck,
    title: 'Book',
    description: 'Schedule your cleaning easily via our simple online form or give us a call.',
    step: '1'
  },
  {
    icon: SprayCan,
    title: 'Clean',
    description: 'Our professional team arrives on time and cleans your space thoroughly. ',
    step: '2'
  },
  {
    icon: Smile,
    title: 'Relax',
    description: 'Enjoy your sparkling clean, healthy, and refreshed environment.',
    step: '3'
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sky-500 font-bold uppercase tracking-widest text-xs mb-3"
          >
            Process
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Getting a spotless space is as easy as 1-2-3.
          </motion.p>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                key={step.title}
                className="flex flex-col items-center text-center flex-1 z-10 bg-white/50 md:bg-transparent rounded-2xl p-4 md:p-0"
              >
                <div className="w-12 h-12 rounded-full bg-sky-500 text-white flex items-center justify-center text-lg font-bold mb-6 shadow-lg shadow-sky-200">
                  {step.step}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Connectors for desktop */}
          <div className="hidden md:block absolute top-[80px] left-[20%] right-[20%] h-px bg-slate-200 z-0"></div>
        </div>
      </div>
    </section>
  );
}
