
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA, COLORS } from '../constants';
import { ServiceType } from '../types';
import { ExternalLink, Filter } from 'lucide-react';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ServiceType | 'ALL'>('ALL');

  const filteredProjects = filter === 'ALL' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter);

  const categories = ['ALL', ...Object.values(ServiceType)];

  return (
    <div className="bg-[#050505] min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FF8C00] font-black uppercase tracking-[0.3em] text-xs mb-4"
          >
            Our Portfolio
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9]"
          >
            Engineering <br />
            <span className="text-transparent border-t-2 border-b-2 border-white/20 px-2">Excellence</span>
          </motion.h1>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-12 border-b border-white/10 pb-8">
          <div className="flex items-center space-x-2 text-white/40 mr-4">
            <Filter size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">Filter By</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === cat 
                  ? 'bg-[#FF8C00] text-black' 
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-white/5 rounded-[2rem] overflow-hidden border border-white/5 hover:border-[#FF8C00]/30 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Category Tag */}
                <div className="absolute top-6 left-6">
                  <span className="bg-black/80 backdrop-blur-md text-[#FF8C00] px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">
                    {project.category.replace('_', ' ')}
                  </span>
                </div>

                {/* Year Tag */}
                <div className="absolute top-6 right-6">
                  <span className="text-white/40 text-[10px] font-mono">
                    [{project.year}]
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-3 group-hover:text-[#FF8C00] transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">
                    Yakstech Project
                  </span>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#FF8C00] hover:text-black transition-all">
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-white/20 text-xl font-light italic">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
