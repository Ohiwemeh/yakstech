
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Speaker, Volume2, Music, Mic2, Radio, Headphones, ArrowRight, Sun, Battery, Zap, ShieldCheck, Armchair, Layout, Monitor, Coffee } from 'lucide-react';
import { SERVICES_DATA, PROJECTS_DATA, COLORS } from '../constants';
import { ServiceType } from '../types';

const Services = () => {
  const soundService = SERVICES_DATA.find(s => s.type === ServiceType.SOUND);
  const solarService = SERVICES_DATA.find(s => s.type === ServiceType.SOLAR);
  const furnitureService = SERVICES_DATA.find(s => s.type === ServiceType.FURNITURE);
  
  // The images provided by the user
  const soundImages = [
    'https://static.vecteezy.com/system/resources/thumbnails/034/088/519/small/background-with-vibrant-disco-speakers-setting-the-party-atmosphere-ai-generated-photo.jpg',
    'https://static.vecteezy.com/system/resources/thumbnails/049/532/541/small/wall-of-speakers-photo.jpg'
  ];

  const solarImages = [
    'https://media.istockphoto.com/id/1414619118/photo/close-up-solar-panel-being-unloaded-on-roof.jpg?s=612x612&w=0&k=20&c=RSNbzZMUgdAtIT_mkAS6pszXQudNCbBP249-r0Zqh6Q=',
    'https://media.istockphoto.com/id/1742670724/photo/front-view-of-photovoltaic-panel-and-battery-instalation-leaning-on-the-beige-white-wall-with.jpg?s=612x612&w=0&k=20&c=BBjAh7KF-4QIS05waIpTyYvltueBoiBF4DH7W0hlmHw='
  ];

  const furnitureImages = [
    'https://i.pinimg.com/originals/cd/b7/88/cdb788bb1deae546c69d085f80ba9c03.jpg',
    'https://i.pinimg.com/originals/e6/8f/3d/e68f3d163123632e5d3553feaabf11d0.jpg'
  ];

  return (
    <div className="pt-24 bg-[#050505] min-h-screen text-white">
      {/* Sound Systems Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              Sound Systems <span className="text-[#FF8C00]">Solutions</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Engineering absolute acoustic perfection. From massive event arrays to intimate high-fidelity residential setups, we define the future of sound.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {soundImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative aspect-video rounded-[2rem] overflow-hidden group border border-white/10"
              >
                <img 
                  src={img} 
                  alt={`Sound System ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <p className="text-[#FF8C00] font-black uppercase tracking-widest text-sm">Industrial Grade Audio</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solar Energy Section */}
      <section className="py-20 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              Solar Energy <span className="text-[#FF8C00]">Infrastructure</span>
            </h2>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Sustainable power for a modern world. We provide Tier-1 solar installations and intelligent energy storage solutions for total grid independence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {solarImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative aspect-video rounded-[2rem] overflow-hidden group border border-white/10"
              >
                <img 
                  src={img} 
                  alt={`Solar System ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <p className="text-[#FF8C00] font-black uppercase tracking-widest text-sm">Sustainable Power Infrastructure</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Furniture Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              Modern Furniture <span className="text-[#FF8C00]">Sales</span>
            </h2>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Elevate your workspace with our curated collection of executive office solutions. Imported luxury suites designed for the elite professional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {furnitureImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative aspect-video rounded-[2rem] overflow-hidden group border border-white/10"
              >
                <img 
                  src={img} 
                  alt={`Furniture ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <p className="text-[#FF8C00] font-black uppercase tracking-widest text-sm">Executive Office Luxury</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details Section (Combined) */}
      <section className="py-24 bg-white text-black rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Sound Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
              <div className="inline-block px-4 py-2 bg-[#FF8C00]/10 text-[#FF8C00] rounded-xl text-xs font-black mb-6 uppercase tracking-[0.3em]">Audio Engineering</div>
              <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">Acoustic <br/>Precision</h2>
              <p className="text-slate-600 text-lg font-light mb-10 leading-relaxed">
                Our sound solutions utilize advanced DSP, acoustic modeling, and premium hardware to create immersive environments.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Volume2, title: 'Public Address', desc: 'Clear communication for large venues.' },
                  { icon: Music, title: 'Hi-Fi Audio', desc: 'Audiophile grade home systems.' },
                  { icon: Mic2, title: 'Studio Setup', desc: 'Professional recording environments.' },
                  { icon: Radio, title: 'Broadcasting', desc: 'Reliable transmission solutions.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-[#FF8C00] shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-black uppercase text-sm tracking-tighter mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-xs font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-[#FF8C00] rounded-[3rem] rotate-3 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800" 
                alt="Sound Engineering" 
                className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Solar Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-black rounded-[3rem] -rotate-3 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800" 
                alt="Solar Technology" 
                className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-block px-4 py-2 bg-black/5 text-black rounded-xl text-xs font-black mb-6 uppercase tracking-[0.3em]">Energy Independence</div>
              <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">Smart <br/>Solar Tech</h2>
              <p className="text-slate-600 text-lg font-light mb-10 leading-relaxed">
                We design and install intelligent energy ecosystems that maximize efficiency and provide reliable power in any condition.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Sun, title: 'Tier-1 Panels', desc: 'Highest efficiency photovoltaic cells.' },
                  { icon: Battery, title: 'Smart Storage', desc: 'Advanced lithium-ion battery banks.' },
                  { icon: Zap, title: 'Hybrid Inverters', desc: 'Seamless grid-to-solar switching.' },
                  { icon: ShieldCheck, title: 'Maintenance', desc: '24/7 monitoring and support.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#FF8C00] rounded-xl flex items-center justify-center text-black shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-black uppercase text-sm tracking-tighter mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-xs font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Furniture Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-[#FF8C00]/10 text-[#FF8C00] rounded-xl text-xs font-black mb-6 uppercase tracking-[0.3em]">Executive Office</div>
              <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">Luxury <br/>Workspaces</h2>
              <p className="text-slate-600 text-lg font-light mb-10 leading-relaxed">
                Our furniture collection blends ergonomic science with high-end aesthetics, creating environments that inspire productivity and success.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Armchair, title: 'Ergonomic Seating', desc: 'Premium leather luxury suites.' },
                  { icon: Layout, title: 'LED Desks', desc: 'Integrated ambient lighting systems.' },
                  { icon: Monitor, title: 'Smart Storage', desc: 'Minimalist glass-front solutions.' },
                  { icon: Coffee, title: 'Lounge Units', desc: 'Sophisticated breakout area furniture.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-[#FF8C00] shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-black uppercase text-sm tracking-tighter mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-xs font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-[#FF8C00] rounded-[3rem] rotate-3 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800" 
                alt="Luxury Office Furniture" 
                className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#111] to-[#000] p-16 rounded-[4rem] border border-white/5 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF8C00]/10 blur-[100px] -z-10"></div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter uppercase">Ready for <span className="text-[#FF8C00]">Innovation?</span></h2>
          <p className="text-slate-400 text-xl mb-12 font-light max-w-2xl mx-auto">
            Consult with our expert engineers to design a technical solution that fits your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/contact" className="bg-[#FF8C00] text-black px-10 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-3">
              Request Quote <ArrowRight size={20} />
            </Link>
            <Link to="/projects" className="border border-white/20 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white/5 transition-colors">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
