import { motion } from 'motion/react';
import { ImageComparison } from './ImageComparison';

export function BeforeAfter() {
  const examples = [
    {
      title: "Kitchen Cleaning",
      before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80",
      after: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80",
      descBefore: "Clutter and stains",
      descAfter: "Sparkling clean"
    },
    {
      title: "Bathroom Cleaning",
      before: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80",
      after: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80",
      descBefore: "Soap stains",
      descAfter: "Fresh & sanitized"
    },
    {
      title: "Living Room Cleaning",
      before: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80",
      after: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80",
      descBefore: "Dust and clutter",
      descAfter: "Organized & spotless"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl mb-4"
          >
            See The Difference
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Drag the slider to see our real cleaning results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {examples.map((example, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              key={example.title}
              className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800">{example.title}</h3>
                <span className="text-[10px] font-bold text-sky-500 uppercase tracking-wider">Interactive Demo</span>
              </div>
              <div className="shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] rounded-2xl overflow-hidden mb-5">
                <ImageComparison 
                  beforeImage={example.before}
                  afterImage={example.after}
                  beforeLabel="Before"
                  afterLabel="After"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">Before</p>
                    <p className="text-slate-400">{example.descBefore}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-sky-500">
                    <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">After</p>
                    <p className="text-slate-400">{example.descAfter}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
