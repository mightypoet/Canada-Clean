import { Droplet, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 blue-gradient rounded-lg flex items-center justify-center text-white shadow-md">
                <Droplet className="w-5 h-5 fill-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Canada<span className="text-sky-500">Clean</span></span>
            </div>
            <p className="text-slate-500 leading-relaxed text-sm mb-6">
              Professional Cleaning Services You Can Trust. Bringing unparalleled cleanliness to homes and businesses across Canada.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-sky-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-sky-500 transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-sky-500 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-sky-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-6 text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-sky-500 transition-colors">Residential Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-500 transition-colors">Commercial Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-500 transition-colors">Deep Cleaning</a></li>
              <li><a href="#" className="hover:text-sky-500 transition-colors">Move-in/Move-out</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-6 text-white uppercase tracking-wider">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-sky-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-sky-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-sky-500 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[11px] font-medium tracking-wide uppercase">
          <p>&copy; {currentYear} Canada Clean. Professional Cleaning Services.</p>
          <div className="mt-4 md:mt-0 flex gap-6">
             <span>Support</span>
             <span>Privacy</span>
             <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
