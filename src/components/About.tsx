import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-card">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1400" 
                alt="Creative team collaborating" 
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-8 left-8 right-8 z-20">
                <p className="text-2xl font-display font-light leading-snug">
                  "Design is the silent ambassador of your brand."
                </p>
                <p className="mt-2 text-sm text-gray-400 font-medium tracking-wide uppercase">- Paul Rand</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 space-y-8 lg:pl-8"
          >
            <div>
              <span className="text-sm font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 uppercase mb-4 block">About Us</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
                We believe in the power of <span className="text-gradient-silver italic">extraordinary</span> design.
              </h2>
            </div>
            
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Lumina is a premium digital agency specializing in UI/UX design, branding, and cutting-edge web development. We partner with ambitious companies to create digital products that are not only visually stunning but also engineered for scalable performance.
            </p>
            
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Our multidisciplinary team of designers, strategists, and technologists work together to transform complex problems into elegant, intuitive experiences that connect with users and drive business growth.
            </p>

            <div className="pt-6 grid grid-cols-2 gap-8 border-t border-white/10 mt-8">
              <div>
                <h4 className="text-white font-medium text-lg mb-2">Art & Science</h4>
                <p className="text-sm text-gray-400">Marrying beautiful aesthetics with technical excellence.</p>
              </div>
              <div>
                <h4 className="text-white font-medium text-lg mb-2">User-Centric</h4>
                <p className="text-sm text-gray-400">Every decision is driven by user needs and data.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
