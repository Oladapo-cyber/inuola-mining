import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Layers, TrendingUp, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../constants/images';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.heroBg} 
            alt="Namibian Landscape" 
            className="w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-sm">
              Namibia • Otjozondjupa Region
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
              Unlocking Africa's <br />
              <span className="text-gradient-gold">Next Gold Giant</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Strategic exploration in the Damara Orogenic Belt. 
              <span className="text-white font-medium"> 65,000+ Hectares</span> of high-potential tenure near world-class deposits.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/INUOLA-MINING-BROCHURE.pdf"
                download="Inuola-Investor-Brochure.pdf"
                aria-label="Download Inuola investor brochure (PDF)"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#AA8C2C] text-slate-900 font-bold rounded hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
                rel="noopener noreferrer"
              >
                <Download size={20} />
                <span>Investor Brochure</span>
              </a>

              <Link
                to="/contact"
                className="px-8 py-4 glass-panel text-white font-medium rounded hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
              >
                <span>Partner With Us</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
        </motion.div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-32 relative z-20">
            {[
              {
                icon: ShieldCheck,
                title: "Tier-1 Jurisdiction",
                desc: "Operating in Namibia, one of Africa's most stable and mining-friendly democracies."
              },
              {
                icon: Layers,
                title: "Strategic Geology",
                desc: "Located in the Damara Belt, hosting Osino's Twin Hills & B2Gold's Otjikoto."
              },
              {
                icon: TrendingUp,
                title: "High Upside",
                desc: "Early-stage entry point with significant discovery potential in a de-risked district."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-colors group"
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#D4AF37] transition-colors duration-300">
                  <item.icon className="text-[#D4AF37] group-hover:text-slate-900" size={24} />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
