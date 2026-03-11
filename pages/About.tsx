
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Target, Eye, MapPin, Globe, Phone, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Dr. Emmanuel Okoro",
    role: "CEO, Tech Hub Africa",
    quote: "Yakstech transformed our conference hall with a sound system that delivers absolute clarity. Their engineering team in Nigeria is world-class.",
    category: "Sound Systems",
    rating: 5
  },
  {
    id: 2,
    name: "Hajia Fatima Yusuf",
    role: "Estate Developer",
    quote: "Switching to Yakstech Solar was the best decision for our luxury apartments in Abuja. Consistent power and zero maintenance issues for 2 years.",
    category: "Solar Energy",
    rating: 5
  }
];

export default function About() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 pb-0 bg-[#050505]"
    >
      {/* Hero Section */}
      <section className="py-40 bg-white text-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
            <div className="inline-block px-6 py-2 bg-black/5 text-black rounded-full text-[10px] font-black mb-10 uppercase tracking-[0.4em]">Our Identity</div>
            <h1 className="text-7xl lg:text-9xl font-black text-black mb-10 leading-[0.85] tracking-tighter uppercase">YAKSTECH <br/><span className="text-[#FF8C00]">INVENTIONS</span></h1>
            <div className="flex items-center space-x-3 mb-10">
              <span className="bg-black text-white px-4 py-1.5 rounded-full font-black text-[10px] tracking-widest uppercase">RC NO: 1473570</span>
            </div>
            <div className="space-y-8 text-slate-600 leading-relaxed text-xl font-light">
              <p>
                Yakstech Inventions Limited is a globally-minded technology and lifestyle enterprise. With core expertise spanning <strong>Sound Systems Engineering</strong> and <strong>Solar Energy Infrastructure</strong>, we deliver industrial-grade solutions to clients across Africa.
              </p>
              <p>
                We are more than just a service provider; we are inventors. Our operations in Nigeria allow us to source and implement the highest quality components for sound, power, and luxury lifestyle.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 grid grid-cols-2 gap-8"
          >
            <div className="space-y-8 mt-16">
              <img src="https://media.istockphoto.com/id/1620576275/photo/close-up-view-of-home-battery-storage-system-on-building-facade.jpg?s=612x612&w=0&k=20&c=cw9G-1NlMoBdjJNwXh3VlKS8PfZSVFE5vXQ9wAroqCc=" alt="Tech" className="rounded-[3rem] shadow-2xl h-96 w-full object-cover" />
              <div className="bg-black p-10 rounded-[3rem] text-white shadow-2xl">
                <Globe className="text-[#FF8C00] mb-6" size={40} />
                <h4 className="font-black text-2xl mb-4 uppercase tracking-tighter">Dual Presence</h4>
                <p className="text-slate-400 text-sm font-light">Leveraging international markets to deliver local excellence.</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="bg-[#FF8C00] p-10 rounded-[3rem] text-black shadow-2xl">
                <Shield className="text-black mb-6" size={40} />
                <h4 className="font-black text-2xl mb-4 uppercase tracking-tighter">RC Certified</h4>
                <p className="text-black/60 text-sm font-light">Fully registered and compliant with international standards.</p>
              </div>
              <img src="https://media.istockphoto.com/id/1372085619/photo/electric-car-power-charging-charging-technology-clean-energy-filling-technology.jpg?s=612x612&w=0&k=20&c=52qjrwxiL-yy4kf2g3dgU8_Pqb5M_BhBfkJCjlXC2os=" alt="Solar" className="rounded-[3rem] shadow-2xl h-96 w-full object-cover scale-x-[-1]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-40 bg-[#050505] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-32"
          >
            <div className="inline-block px-6 py-2 bg-[#FF8C00]/10 text-[#FF8C00] rounded-full text-[10px] font-black mb-8 uppercase tracking-[0.4em]">Client Feedback</div>
            <h2 className="text-white text-6xl md:text-8xl font-black uppercase tracking-tighter">Trusted by Leaders</h2>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-white/5 border border-white/5 rounded-[4rem] p-16 lg:p-24 shadow-2xl relative"
            >
              <Quote className="text-[#FF8C00] opacity-10 absolute top-16 right-16" size={120} />
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex space-x-2 mb-10">
                    {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} size={24} fill="#FF8C00" className="text-[#FF8C00]" />
                    ))}
                  </div>
                  
                  <p className="text-white text-3xl md:text-5xl font-light italic leading-tight mb-14 tracking-tight">
                    "{TESTIMONIALS[activeTestimonial].quote}"
                  </p>
                  
                  <div className="space-y-4">
                    <h4 className="text-[#FF8C00] font-black text-3xl uppercase tracking-tighter">{TESTIMONIALS[activeTestimonial].name}</h4>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">{TESTIMONIALS[activeTestimonial].role}</p>
                    <span className="inline-block mt-6 px-6 py-2 bg-white/5 border border-white/10 rounded-full text-white/40 text-[10px] font-black uppercase tracking-widest">
                      {TESTIMONIALS[activeTestimonial].category}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="absolute top-1/2 -translate-y-1/2 -left-8 lg:-left-16">
                <button 
                  onClick={prevTestimonial}
                  className="w-16 h-16 lg:w-24 lg:h-24 bg-[#FF8C00] text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl"
                >
                  <ChevronLeft size={40} />
                </button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-8 lg:-right-16">
                <button 
                  onClick={nextTestimonial}
                  className="w-16 h-16 lg:w-24 lg:h-24 bg-[#FF8C00] text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl"
                >
                  <ChevronRight size={40} />
                </button>
              </div>
            </motion.div>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-16 space-x-4">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-1.5 transition-all rounded-full ${activeTestimonial === i ? 'w-12 bg-[#FF8C00]' : 'w-3 bg-white/10'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-40 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
             <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="bg-slate-50 p-16 rounded-[4rem] shadow-xl border border-slate-100 flex flex-col md:flex-row gap-10 items-start"
             >
                <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-white shrink-0">
                  <MapPin size={40} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-black mb-6 uppercase tracking-tighter">Nigeria Headquarters</h3>
                  <p className="text-slate-600 mb-8 text-lg font-light leading-relaxed">{CONTACT_INFO.nigeria.address}</p>
                  <div className="flex flex-col gap-4">
                    {CONTACT_INFO.nigeria.phones.map(p => (
                      <div key={p} className="flex items-center gap-3 text-[#FF8C00] font-black text-sm tracking-widest">
                        <Phone size={16} /> <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="bg-slate-50 p-16 rounded-[4rem] shadow-xl border border-slate-100 flex flex-col md:flex-row gap-10 items-start"
             >
                <div className="w-20 h-20 bg-[#FF8C00] rounded-3xl flex items-center justify-center text-black shrink-0">
                  <MapPin size={40} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-black mb-6 uppercase tracking-tighter">Abuja Office</h3>
                  <p className="text-slate-600 mb-8 text-lg font-light leading-relaxed">{CONTACT_INFO.abuja.address}</p>
                  <div className="flex flex-col gap-4">
                    {CONTACT_INFO.abuja.phones.map(p => (
                      <div key={p} className="flex items-center gap-3 text-black font-black text-sm tracking-widest">
                        <Phone size={16} /> <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
             </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Target, title: 'Strategic Mission', text: 'To engineer high-performance audio and energy independence for the modern world.' },
              { icon: Eye, title: 'Futuristic Vision', text: 'To be the global benchmark for technical innovation and luxury lifestyle integration.' },
              { icon: Shield, title: 'Unwavering Values', text: 'Integrity, innovation, and absolute quality in every circuit and solar cell we deploy.' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-16 bg-slate-50 rounded-[4rem] border border-slate-100 text-center hover:bg-black group transition-all"
              >
                <div className="w-20 h-20 bg-white shadow-md flex items-center justify-center rounded-[2rem] text-[#FF8C00] mx-auto mb-10 group-hover:scale-110 transition-transform">
                  <item.icon size={40} />
                </div>
                <h3 className="text-3xl font-black text-black mb-6 uppercase tracking-tighter group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-slate-500 font-light leading-relaxed group-hover:text-slate-400 transition-colors">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
