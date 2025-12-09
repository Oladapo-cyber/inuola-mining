import { motion } from 'framer-motion';
import { Mountain, Compass, Radio, Layers, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../constants/images';

const Geology = () => {
  const targets = [
    {
      id: 'A',
      title: 'Target A',
      desc: 'High-frequency magnetic anomaly similar to Ondundu.',
      detail: 'Fluid-conductive structural corridor.',
    },
    {
      id: 'B',
      title: 'Target B',
      desc: 'Fault-controlled magnetic trend northeast of Zebraberg.',
      detail: 'Linear structures acting as fluid pathways.',
    },
    {
      id: 'C',
      title: 'Target C',
      desc: 'Strong magnetic anomaly with sulfide indicators.',
      detail: 'Profile mirrors the Ondundu deposit structure.',
    },
    {
      id: 'D',
      title: 'Target D',
      desc: 'Intrusive-sedimentary contact zone.',
      detail: 'Epithermal-style fluid pathway potential.',
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.geologySite} alt="Geology" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6 pt-20">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Geological Potential</h1>
          <p className="text-xl text-gray-300 font-light">
            Kuiseb Formation turbidites deformed by the Damara Orogen (~500-520 Ma).
          </p>
        </div>
      </section>

      {/* Technical Content */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Regional Context */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-[#D4AF37] mb-6">Regional Context</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                The project is located in the <strong className="text-white">Damara Orogenic Belt</strong>, a world-class metallogenic province. The structural setting is defined by large-scale faults including the Otjohorongo and Omaruru Lineaments.
              </p>
              <ul className="space-y-4">
                {['Twin Hills (Osino Resources)', 'Ondundu (Osino/ex-B2Gold)', 'Kokoseb (WIA Gold)'].map((mine, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                    {mine}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-2 rounded-2xl">
              <div className="bg-slate-800 rounded-xl h-80 flex items-center justify-center border border-white/5">
                <span className="text-gray-500 italic">[Interactive Map Placeholder]</span>
              </div>
            </div>
          </div>

          {/* Targets Grid */}
          <h2 className="text-3xl font-serif font-bold text-white mb-10 border-l-4 border-[#D4AF37] pl-6">
            Exploration Targets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {targets.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-xl hover:border-[#D4AF37]/50 transition-colors group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center text-[#D4AF37]">
                    <Radio size={20} />
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Priority</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {t.title}
                </h3>
                <p className="text-gray-300 mb-4">{t.desc}</p>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <ArrowUpRight size={16} className="text-[#D4AF37]" />
                    {t.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Geology;
