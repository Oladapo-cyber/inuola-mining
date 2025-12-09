import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Geology', path: '/geology' },
    { name: 'Investment', path: '/investment' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Area */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#8A6D1F] rounded flex items-center justify-center shadow-lg shadow-yellow-900/20">
              <span className="text-xl font-serif font-bold text-slate-900">I</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold text-white tracking-wide group-hover:text-[#D4AF37] transition-colors">
                INUOLA
              </span>
              <span className="text-[10px] text-[#D4AF37] tracking-[0.2em] uppercase font-sans">
                Commodities
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium tracking-wide transition-all duration-300 hover:text-[#D4AF37] ${
                  isActive(link.path) ? 'text-[#D4AF37]' : 'text-gray-300'
                }`}
              >
                {link.name.toUpperCase()}
                {isActive(link.path) && (
                  <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]"></span>
                )}
              </Link>
            ))}
            
            <Link 
              to="/contact" 
              className="ml-4 px-6 py-2.5 border border-[#D4AF37] text-[#D4AF37] text-sm font-medium rounded hover:bg-[#D4AF37] hover:text-slate-900 transition-all duration-300 uppercase tracking-wider"
            >
              Invest Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#D4AF37] transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full glass-nav border-t border-white/10 animate-in slide-in-from-top-5">
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium ${
                    isActive(link.path) ? 'text-[#D4AF37]' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
