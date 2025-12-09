import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#D4AF37] rounded flex items-center justify-center">
                <span className="text-lg font-serif font-bold text-slate-900">I</span>
              </div>
              <span className="text-xl font-serif font-bold tracking-wide">INUOLA MINING</span>
            </Link>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-6">
              Unlocking Namibia's next major gold discovery. Committed to sustainable exploration and value creation in the Damara Orogenic Belt.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-slate-900 transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-slate-900 transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-[#D4AF37] uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">The Asset</Link></li>
              <li><Link to="/geology" className="hover:text-white transition-colors">Geology</Link></li>
              <li><Link to="/investment" className="hover:text-white transition-colors">Investment Case</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-[#D4AF37] uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-[#D4AF37]" />
                <span>18 Robert Mugabe St,<br/>Windhoek, Namibia</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#D4AF37]" />
                <a href="mailto:info@inuolamining.com" className="hover:text-white">info@inuolamining.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#D4AF37]" />
                <a href="tel:+264818748411" className="hover:text-white">+264 818748411</a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Inuola Commodities Mining (Pty) Ltd.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

