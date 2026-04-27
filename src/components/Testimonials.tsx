import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "Lumina didn't just redesign our website; they redefined our digital presence. The attention to detail and engineering quality is unmatched.",
      author: "Sarah Jenkins",
      role: "CEO, Aura Fintech"
    },
    {
      text: "Working with them felt like an extension of our own team. Their design aesthetic is incredible, merging form and function beautifully.",
      author: "Marcus Ray",
      role: "Founder, Chronos"
    },
    {
      text: "They delivered a masterclass in UI/UX design. Our engagement metrics jumped 300% post-launch. Absolute professionals.",
      author: "Elena Rostova",
      role: "VP Marketing, Onyx"
    }
  ];

  return (
    <section className="py-24 relative border-t border-b border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-1 flex flex-col justify-center">
            <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Client Voices</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
              Hear from our <span className="text-gradient-silver italic">partners</span>.
            </h2>
            <p className="text-gray-400 font-light">
              We build long-term relationships with ambitious brands, helping them achieve digital excellence.
            </p>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`glass-card p-8 flex flex-col justify-between ${idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div>
                  <Quote className="w-8 h-8 text-white/20 mb-6" />
                  <p className="text-lg text-gray-300 font-light leading-relaxed mb-8">
                    "{t.text}"
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-white">{t.author}</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
