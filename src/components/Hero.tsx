import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-24 pb-12 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="blue-gradient rounded-3xl p-10 lg:p-20 text-white relative overflow-hidden shadow-2xl w-full flex flex-col lg:flex-row items-center gap-12"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
          
          <div className="relative z-10 flex-1">
            <span className="bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block mb-6 backdrop-blur-sm">
              Professional Cleaning
            </span>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              A Cleaner Home, <br/>
              A Happier You
            </h1>
            
            <p className="text-lg sm:text-xl text-sky-50 mb-8 max-w-xl leading-relaxed">
              Professional residential and commercial cleaning services across Canada. Reliable, eco-friendly, and affordable cleaning solutions for every space.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="inline-flex justify-center items-center px-8 py-3.5 bg-white text-sky-600 rounded-xl font-bold text-lg shadow-xl hover:-translate-y-1 transition-transform"
              >
                Get a Free Quote
              </a>
              <a 
                href="#services"
                className="inline-flex justify-center items-center px-8 py-3.5 bg-sky-400/30 border border-white/30 text-white rounded-xl font-bold text-lg backdrop-blur-sm hover:-translate-y-1 transition-transform"
              >
                Our Services
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    className="w-12 h-12 rounded-full border-2 border-sky-400 object-cover" 
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt={`Customer ${i}`} 
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-yellow-300">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <span className="text-sm font-medium text-sky-50 mt-1">Trusted by 5,000+ Canadians</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block relative z-10 flex-1 w-full max-w-md ml-auto">
             <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-[4/5]">
               <img 
                 src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80" 
                 alt="Clean modern living room" 
                 className="w-full h-full object-cover"
               />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
