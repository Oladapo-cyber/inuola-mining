import { motion } from 'framer-motion';
import { TrendingUp, Shield, Globe, Target, ArrowRight } from 'lucide-react';

const Investment = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header Section */}
      <section className="pt-40 pb-20 px-6 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6"
          >
            Investment <span className="text-[#D4AF37]">Case</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A compelling opportunity to participate in the next major African gold discovery.
          </p>
        </div>
      </section>

      {/* Why Invest Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Left Column: The Pitch */}
            <div className="space-y-12">
              <div className="glass-panel p-8 rounded-2xl border-l-4 border-[#D4AF37]">
                <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
                  <Shield className="text-[#D4AF37]" /> World-Class Jurisdiction
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Namibia is consistently ranked as one of Africa's most stable and mining-friendly jurisdictions. It offers a transparent regulatory framework, strong rule of law, and established mining infrastructure.
                </p>
              </div>

              <div className="glass-panel p-8 rounded-2xl border-l-4 border-[#D4AF37]">
                <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
                  <TrendingUp className="text-[#D4AF37]" /> Market Fundamentals
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  With gold prices at historical highs and central banks accumulating reserves, the macro environment for gold exploration is exceptionally strong.
                </p>
              </div>
            </div>

            {/* Right Column: Strategy */}
            <div className="bg-slate-800 p-10 rounded-3xl border border-white/5">
              <h3 className="text-3xl font-serif font-bold mb-8 text-white">Strategic Upside</h3>
              
              <div className="space-y-8">
                {[
                  { title: "First-Mover Advantage", desc: "Access to a Tier-1 gold province at an early-stage valuation." },
                  { title: "De-Risked District", desc: "Over N$6 Billion raised in this district recently, validating the model." },
                  { title: "Multiple Exit Paths", desc: "Potential for offtake, acquisition, or Joint Venture (JV)." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-full flex items-center justify-center flex-shrink-0 text-[#D4AF37] font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-12 py-4 bg-[#D4AF37] text-slate-900 font-bold rounded-xl hover:bg-[#AA8C2C] transition-colors flex items-center justify-center gap-2">
                Request Pitch Deck <ArrowRight size={20} />
              </button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Investment;
