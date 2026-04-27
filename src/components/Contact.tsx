import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_center,_var(--color-brand-gray)_0%,_var(--color-brand-black)_100%)] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="glass-card max-w-5xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2">
            
            <div className="p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/10 bg-black/20">
              <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Let's Talk</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Ready to start a <span className="text-gradient-silver italic">project?</span>
              </h2>
              <p className="text-gray-400 font-light leading-relaxed mb-12">
                We're currently taking on new projects. Fill out the form, and we'll get back to you within 24 hours to schedule a discovery call.
              </p>
              
              <div className="space-y-6 text-sm font-mono text-gray-400">
                <p>hello@luminadigital.com</p>
                <p>+1 (555) 123-4567</p>
                <p>100 Design Avenue, Suite 400<br/>New York, NY 10001</p>
              </div>
            </div>

            <div className="p-12 lg:p-16">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gray-400 transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gray-400 transition-colors"
                    placeholder="jane@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Project Details</label>
                  <textarea 
                    id="message"
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gray-400 transition-colors resize-none"
                    placeholder="Tell us about your goals..."
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-silver text-black font-semibold rounded-lg px-6 py-4 mt-4 transition-transform"
                >
                  Submit Inquiry
                </motion.button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
