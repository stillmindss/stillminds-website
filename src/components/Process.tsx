import { motion } from 'motion/react';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: <Search size={24} />,
      title: "Discovery",
      desc: "Deep dive into your brand, audience, and market landscape."
    },
    {
      icon: <PenTool size={24} />,
      title: "Design",
      desc: "Crafting visually stunning, user-centric interfaces."
    },
    {
      icon: <Code2 size={24} />,
      title: "Develop",
      desc: "Robust, scalable frontend and backend engineering."
    },
    {
      icon: <Rocket size={24} />,
      title: "Launch",
      desc: "Rigorous testing and seamless deployment to production."
    }
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Our Workflow</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            A refined process for <span className="text-gradient-silver italic">precision</span> execution.
          </h2>
        </div>

        <div className="relative">
           {/* Connecting Line */}
          <div className="absolute top-[3rem] left-6 right-6 h-[1px] bg-white/10 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative"
              >
                <div className="w-24 h-24 rounded-full glass-card mx-auto mb-6 flex items-center justify-center border-white/20 bg-brand-black relative z-10">
                  <div className="absolute inset-2 rounded-full border border-dashed border-gray-600 animate-[spin_20s_linear_infinite]" />
                  <span className="text-gray-200 relative z-20">{step.icon}</span>
                </div>
                
                <div className="text-center">
                  <span className="text-xs font-mono text-gray-500 mb-2 block">/* STEP 0{idx + 1} */</span>
                  <h3 className="text-xl font-display font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
