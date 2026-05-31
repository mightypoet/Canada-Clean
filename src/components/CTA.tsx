import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="blue-gradient rounded-3xl p-12 lg:p-20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Ready for a Spotless Space?
            </h2>
            <p className="text-xl text-sky-50 mb-10 max-w-2xl mx-auto">
              Book your cleaning service today and enjoy a cleaner, healthier environment in no time.
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-10 py-4 bg-white text-sky-600 rounded-xl font-bold text-lg hover:-translate-y-1 transition-transform shadow-xl"
            >
              Book Now
              <Sparkles className="ml-2 w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
