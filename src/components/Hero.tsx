import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gray-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gray-400/5 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-gray-300 animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-wider text-gray-300">Award-winning Web Design Agency</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl sm:text-7xl lg:text-8xl font-display font-bold leading-[1.05] tracking-tight mb-6"
          >
            We Design Digital <br className="hidden sm:block" />
            Experiences That <br className="hidden sm:block" />
            <span className="text-gradient-silver italic pr-4">Elevate Brands</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-light"
          >
            Crafting premium, high-performance websites that merge aesthetic brilliance with flawless engineering. We build the future of your brand.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-6"
          >
            <a
              href="#work"
              className="group relative flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 active:scale-95"
            >
              View Portfolio
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#contact"
              className="group flex items-center gap-3 px-8 py-4 rounded-full font-medium border border-white/20 hover:bg-white/5 transition-all text-gray-300 hover:text-white"
            >
              Get a Quote
            </a>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, autoAlpha: 0 }}
          animate={{ opacity: 1, autoAlpha: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-24 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '150+', label: 'Projects Delivered' },
            { value: '45+', label: 'Industry Awards' },
            { value: '99%', label: 'Client Satisfaction' },
            { value: '10+', label: 'Years Experience' }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="text-4xl font-display font-light text-gradient-silver">{stat.value}</span>
              <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
