import { motion } from 'framer-motion';
import { MapPin, FileText, Target, Award, TrendingUp, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header with Padding for Navbar */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            The <span className="text-gradient-gold">Asset</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            A commanding land position in the heart of Namibia's gold belt.
          </p>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Large Card: Licenses */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-2 glass-panel p-10 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <FileText size={120} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#D4AF37] mb-6">Exclusive Prospecting Licenses</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="text-[#D4AF37]" size={20} />
                  <span className="text-xl font-bold">EPL 10915</span>
                </div>
                <p className="text-sm text-gray-400">Primary exploration zone covering high-priority magnetic anomalies.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="text-[#D4AF37]" size={20} />
                  <span className="text-xl font-bold">EPL 10916</span>
                </div>
                <p className="text-sm text-gray-400">Contiguous extension expanding the strike length potential.</p>
              </div>
            </div>
          </motion.div>

          {/* Tall Card: Stats */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="md:row-span-2 glass-panel p-10 rounded-2xl flex flex-col justify-center items-center text-center bg-gradient-to-b from-slate-800 to-slate-900"
          >
            <div className="w-20 h-20 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="text-[#D4AF37]" size={40} />
            </div>
            <h2 className="text-6xl font-bold text-white mb-2">65k+</h2>
            <p className="text-[#D4AF37] uppercase tracking-widest text-sm font-bold mb-8">Hectares</p>
            
            <div className="w-full h-[1px] bg-white/10 mb-8"></div>
            
            <h2 className="text-6xl font-bold text-white mb-2">4</h2>
            <p className="text-[#D4AF37] uppercase tracking-widest text-sm font-bold">Defined Targets</p>
          </motion.div>

          {/* Medium Card: Location */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 glass-panel p-10 rounded-2xl flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-shrink-0 bg-[#D4AF37] p-4 rounded-xl">
              <MapPin className="text-slate-900" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Otjozondjupa Region</h3>
              <p className="text-gray-400 leading-relaxed">
                Strategically positioned between the <span className="text-white font-medium">Twin Hills</span> (Osino) and <span className="text-white font-medium">Ondundu</span> gold projects. The region boasts excellent infrastructure including power, water, and accessible road networks.
              </p>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default About;
