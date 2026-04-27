import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: "Aura Fintech",
      category: "Web Design & Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400",
      colSpan: "md:col-span-2"
    },
    {
      title: "Chronos",
      category: "App Redesign",
      image: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&q=80&w=800",
      colSpan: "md:col-span-1"
    },
    {
      title: "Onyx E-comm",
      category: "E-Commerce",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      colSpan: "md:col-span-1"
    },
    {
      title: "Verdant AI",
      category: "Branding & Web",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1400",
      colSpan: "md:col-span-2"
    }
  ];

  return (
    <section id="work" className="py-24 relative bg-black/30 w-full overflow-visible">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Selected Work</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              Engineering <span className="text-gradient-silver italic">elegant</span> solutions.
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-gray-300 transition-colors pb-2 border-b border-white/20 hover:border-white">
            View All Projects <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden glass-card cursor-pointer ${project.colSpan} aspect-[4/3] md:aspect-auto md:min-h-[400px]`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700 custom-ease"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500 z-20" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-xs font-semibold tracking-widest text-gray-300 uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{project.category}</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-display font-semibold text-white">{project.title}</h3>
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
