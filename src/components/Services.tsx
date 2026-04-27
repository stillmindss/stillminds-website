import { motion } from 'motion/react';
import { PenTool, Layout, Box, Code } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Layout className="w-8 h-8 text-gray-300" />,
      title: "UI/UX Design",
      description: "Intuitive, user-centered interfaces that captivate and convert. We map out brilliant user journeys."
    },
    {
      icon: <PenTool className="w-8 h-8 text-gray-300" />,
      title: "Web Design",
      description: "High-end, bespoke website designs that reflect your brand's unique identity and position you as a leader."
    },
    {
      icon: <Box className="w-8 h-8 text-gray-300" />,
      title: "Branding",
      description: "Comprehensive visual identities including logos, typography, and design systems built for scale."
    },
    {
      icon: <Code className="w-8 h-8 text-gray-300" />,
      title: "Web Development",
      description: "Robust, high-performance modern web apps using React, Next.js, and cutting-edge headless CMS solutions."
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Capabilities designed to <span className="text-gradient-silver italic">accelerate</span> your growth.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-8 group hover:bg-white/10 transition-colors duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-silver opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500 rounded-full" />
              
              <div className="mb-6 w-14 h-14 rounded-2xl bg-brand-black border border-white/10 flex items-center justify-center -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-display font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
