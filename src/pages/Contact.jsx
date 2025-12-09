import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
  // Formspree form state management
  const [state, handleSubmit] = useForm("xblnanbg");

  if (state.succeeded) {
      return (
        <div className="min-h-screen bg-slate-900 text-white pt-32 pb-20 px-6 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-12 rounded-3xl text-center max-w-lg border border-[#D4AF37]/30"
            >
                <div className="flex justify-center mb-6">
                  <CheckCircle className="text-green-500 w-16 h-16" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-[#D4AF37] mb-4">Message Sent</h2>
                <p className="text-gray-400 mb-8">
                  Thank you for contacting Inuola Commodities Mining. We will respond to your inquiry shortly.
                </p>
                <button 
                  onClick={() => window.location.reload()} 
                  className="text-white underline hover:text-[#D4AF37] transition-colors"
                >
                  Send another message
                </button>
            </motion.div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Info Side */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div>
            <h1 className="text-5xl font-serif font-bold mb-6">Get in Touch</h1>
            <p className="text-xl text-gray-400 font-light">
              We welcome inquiries from institutional investors, partners, and stakeholders.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Headquarters</h3>
                <p className="text-gray-400">18 Robert Mugabe Street<br />Windhoek, Namibia</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
                <a href="mailto:info@inuolamining.com" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  info@inuolamining.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                <a href="tel:+264818748411" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  +264 818748411
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Side */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-10 rounded-3xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-4 text-white focus:border-[#D4AF37] focus:outline-none transition-colors" 
                  placeholder="John Doe" 
                  required 
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-sm"/>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-4 text-white focus:border-[#D4AF37] focus:outline-none transition-colors" 
                  placeholder="john@company.com" 
                  required 
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm"/>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Message</label>
              <textarea 
                rows="5" 
                name="message" 
                className="w-full bg-slate-800/50 border border-white/10 rounded-lg p-4 text-white focus:border-[#D4AF37] focus:outline-none transition-colors" 
                placeholder="How can we help you?" 
                required
              ></textarea>
              <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-sm"/>
            </div>

            <button 
              type="submit" 
              disabled={state.submitting}
              className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#AA8C2C] text-slate-900 font-bold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {state.submitting ? <Loader2 className="animate-spin" /> : <>Send Message <Send size={18} /></>}
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;