
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Volume2, Sun, Sparkles, Armchair } from 'lucide-react';
import { SERVICES_DATA, PROJECTS_DATA } from '../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
    <div className="absolute inset-0 z-0">
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      >
        <img 
          src="https://media.gettyimages.com/id/2185744000/photo/this-photograph-taken-on-november-21-2024-shows-an-employee-at-sunsource-energy-inspecting-a.jpg?s=612x612&w=0&k=20&c=BTaKIdyrzILA9FYp7r7OBUjTK78fmoF687SkmFxGINs=" 
          alt="Sound and Solar Energy Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/60 to-[#050505] z-10"></div>
    </div>
    
    <div className="relative z-20 max-w-7xl mx-auto px-4 w-full">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/10 shadow-2xl">
          <div className="flex -space-x-1">
            <Volume2 size={16} className="text-[#FF8C00]" />
            <Sun size={16} className="text-[#FF8C00]" />
          </div>
          <span className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Sound & Solar Energy Specialists</span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="text-7xl md:text-9xl lg:text-[12rem] font-black text-white leading-[0.85] tracking-tighter"
        >
          SOUND <span className="text-white/10">&</span> <br/>
          <span className="text-[#FF8C00] relative inline-block">
            SOLAR
            <Zap className="absolute -top-10 -right-16 text-[#FF8C00] w-16 h-16 lg:w-24 lg:h-24 animate-pulse" />
          </span> ENERGY
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-light">
          Yakstech Inventions Limited is your elite partner for industrial-grade audio engineering and sustainable solar power infrastructure. 
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 pt-4 w-full sm:w-auto">
          <Link 
            to="/services" 
            className="btn-primary flex items-center justify-center w-full sm:w-auto"
          >
            OUR SOLUTIONS <ArrowRight className="ml-3" size={24} />
          </Link>
          <Link 
            to="/about" 
            className="btn-secondary flex items-center justify-center w-full sm:w-auto"
          >
            COMPANY PROFILE
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex items-center space-x-8 pt-12 border-t border-white/10 w-full max-w-lg">
           <div>
             <p className="text-[#FF8C00] font-black text-2xl tracking-tighter">RC: 1473570</p>
             <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Registered Authority</p>
           </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const FurnitureShowcase = () => (
  <section className="py-32 bg-[#050505] overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-24"
      >
        <div className="inline-block p-4 bg-[#FF8C00]/10 rounded-2xl mb-6">
          <Armchair className="text-[#FF8C00]" size={40} />
        </div>
        <h2 className="text-white text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6">Modern Furniture</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light">Imported luxury executive suites that combine high-end technology with ergonomic woodcraft.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {PROJECTS_DATA.filter(p => p.category === 'Modern Furniture').map((item, idx) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-[#FF8C00]/30 transition-all flex flex-col"
          >
            <div className="h-80 overflow-hidden relative">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute top-6 right-6 bg-black/40 backdrop-blur-xl text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                Premium Series
              </div>
            </div>
            <div className="p-10 flex-grow">
              <h3 className="text-[#FF8C00] text-2xl font-black mb-4 uppercase tracking-tighter">{item.title}</h3>
              <p className="text-slate-400 text-sm font-light leading-relaxed mb-8">
                {item.description}
              </p>
              <Link to="/contact" className="text-white font-black text-xs uppercase tracking-widest flex items-center gap-3 group-hover:gap-5 transition-all">
                Request Specifications <ArrowRight size={16} className="text-[#FF8C00]" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ServicePreview = () => (
  <section className="py-40 bg-white text-black relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-black text-7xl md:text-8xl font-black mb-10 leading-[0.9] tracking-tighter uppercase">Innovative <br/>Lifestyle <br/>Leadership</h2>
          <p className="text-slate-600 text-xl leading-relaxed mb-10 font-light">
            From professional concert audio and residential solar grids to bespoke furniture and interior design, Yakstech Inventions Limited bridges the gap between technical invention and luxury lifestyle.
          </p>
          <div className="flex flex-wrap gap-4">
            {['Pro Sound', 'Solar Grid', 'Luxury Decor'].map((tag, i) => (
              <span key={i} className="px-6 py-3 bg-slate-100 rounded-full text-black text-xs font-black uppercase tracking-widest">{tag}</span>
            ))}
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 gap-6"
        >
           <img src="https://media.gettyimages.com/id/854389062/photo/stereo-loudspeaker-close-up.jpg?s=612x612&w=0&k=20&c=VwIStjOZLAdmNWQkgN1itxcNyToLv2-rhRvJhhiRXqs=" className="rounded-[3rem] shadow-2xl h-80 object-cover w-full mt-16" alt="Sound" referrerPolicy="no-referrer"/>
           <img src="https://static.vecteezy.com/system/resources/thumbnails/022/807/934/small/the-solar-panel-is-set-outside-against-a-background-of-sky-with-clouds-generative-ai-photo.jpg" className="rounded-[3rem] shadow-2xl h-80 object-cover w-full scale-x-[-1]" alt="Solar" referrerPolicy="no-referrer"/>
        </motion.div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {SERVICES_DATA.map((service, idx) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group bg-slate-50 rounded-[2rem] p-10 hover:bg-black transition-all border border-slate-100 hover:border-black hover:shadow-2xl"
          >
            <div className="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-[#FF8C00] mb-8 group-hover:scale-110 transition-transform">
              {service.id === '1' && <Volume2 size={28} />}
              {service.id === '2' && <Sun size={28} />}
              {service.id === '3' && <Armchair size={28} />}
              {service.id === '4' && <Sparkles size={28} />}
            </div>
            <h3 className="text-xl font-black text-black mb-4 group-hover:text-white leading-tight uppercase tracking-tighter">{service.title}</h3>
            <p className="text-slate-500 group-hover:text-slate-400 text-xs leading-relaxed line-clamp-3 font-light">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="py-32 bg-[#050505] text-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
        {[
          { label: 'Gigawatts Deployed', value: '2.4 GW' },
          { label: 'Project Portfolio', value: '1,500+' },
          { label: 'Global Presence', value: '2 Hubs' },
          { label: 'Performance Rating', value: '100%' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="space-y-4"
          >
            <div className="text-6xl lg:text-8xl font-black text-white tracking-tighter">1</div>
            <div className="text-[#FF8C00] text-[10px] font-black uppercase tracking-[0.4em]">Regional Hub</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturedProjects = () => (
  <section className="py-40 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-black text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase">Signature <br/>Inventions</h2>
          <p className="text-slate-500 max-w-xl text-xl font-light">Showcasing our engineering mastery in sound and renewable energy.</p>
        </motion.div>
        <Link to="/projects" className="hidden md:flex items-center text-[#FF8C00] font-black tracking-[0.2em] mt-6 md:mt-0 group uppercase text-xs">
          EXPLORE ALL <ArrowRight size={20} className="ml-3 group-hover:translate-x-3 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PROJECTS_DATA.filter(p => p.category !== 'Modern Furniture').map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="relative group overflow-hidden rounded-[3rem] h-[550px] shadow-2xl"
          >
            <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity"></div>
            <div className="absolute bottom-0 p-12 w-full">
              <span className="text-[#FF8C00] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">{project.category}</span>
              <h3 className="text-white text-4xl font-black mb-6 tracking-tighter leading-tight uppercase">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0 transform transition-transform font-light">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-0"
    >
      <Hero />
      <ServicePreview />
      <FurnitureShowcase />
      <FeaturedProjects />
      
      <section className="py-40 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-black rounded-[4rem] p-20 lg:p-32 text-center relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF8C00]/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[120px] -ml-48 -mb-48"></div>
            
            <h2 className="text-5xl lg:text-8xl font-black text-white mb-10 relative z-10 tracking-tighter uppercase leading-[0.9]">
              Power Your <br/><span className="text-[#FF8C00]">Future</span> Today
            </h2>
            <p className="text-slate-400 text-xl mb-14 max-w-2xl mx-auto relative z-10 font-light leading-relaxed">
              Experience the pinnacle of audio clarity and energy sustainability. Connect with our experts in Nigeria to discuss your next big invention.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center relative z-10">
              <Link to="/contact" className="btn-primary uppercase tracking-widest text-xs">Get a Quote</Link>
              <Link to="/contact" className="btn-secondary uppercase tracking-widest text-xs">Visit Offices</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
