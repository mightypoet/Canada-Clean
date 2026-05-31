import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Have a question or need a quote? Contact our friendly team today.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-slate-50 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
          
          {/* Contact Details */}
          <div className="flex flex-col justify-center space-y-10">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Contact Information</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-sm">
                 Fill out the form and our team will get back to you within 24 hours to schedule your cleaning or provide a free quote.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center shrink-0 mr-4">
                  <Phone className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Phone</h4>
                  <p className="text-base font-semibold text-slate-800">1-800-CLEAN-CA</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center shrink-0 mr-4">
                  <Mail className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email</h4>
                  <p className="text-base font-semibold text-slate-800">hello@canadaclean.ca</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center shrink-0 mr-4">
                  <MapPin className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Service Area</h4>
                  <p className="text-base font-semibold text-slate-800">Major cities across Canada</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 relative">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center text-center p-8 z-10"
              >
                <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Message Sent!</h3>
                <p className="text-slate-500 text-sm">Thank you for reaching out. We will get back to you shortly.</p>
              </motion.div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Name</label>
                  <input type="text" id="name" required className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 outline-none transition-all text-sm shadow-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Phone</label>
                  <input type="tel" id="phone" required className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 outline-none transition-all text-sm shadow-sm" placeholder="(555) 123-4567" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Email</label>
                <input type="email" id="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 outline-none transition-all text-sm shadow-sm" placeholder="john@example.com" />
              </div>
              
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Message</label>
                <textarea id="message" rows={4} required className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 outline-none transition-all resize-none text-sm shadow-sm" placeholder="Tell us about your cleaning needs..."></textarea>
              </div>
              
              <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-sky-200 hover:-translate-y-0.5 transition-transform mt-2">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
