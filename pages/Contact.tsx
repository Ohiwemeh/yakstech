
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare, User, AtSign, Briefcase } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target as HTMLFormElement);
    
    try {
      const response = await fetch('https://formspree.io/f/mykdrlzy', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      const data = await response.json();
      if (response.ok) {
        setSubmitted(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        alert(data.errors ? data.errors.map((e: any) => e.message).join(', ') : 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-0 bg-[#050505]"
    >
      {/* Hero Section */}
      <section className="py-32 bg-white text-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-6 py-2 bg-black/5 text-black rounded-full text-[10px] font-black mb-10 uppercase tracking-[0.4em]"
            >
              Get In Touch
            </motion.div>
            <h1 className="text-7xl lg:text-9xl font-black text-black mb-10 leading-[0.85] tracking-tighter uppercase">
              LET'S BUILD <br/><span className="text-[#FF8C00]">TOGETHER</span>
            </h1>
            <p className="text-slate-600 text-xl font-light leading-relaxed max-w-2xl">
              Whether you're looking for world-class sound engineering, sustainable solar solutions, or luxury interior design, our team is ready to bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-32 bg-[#050505] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            
            {/* Form Side */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-12 lg:p-16 rounded-[3rem] border border-white/10"
            >
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-24 h-24 bg-[#FF8C00] rounded-full flex items-center justify-center text-black mb-8">
                    <Send size={40} />
                  </div>
                  <h3 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter">Message Sent</h3>
                  <p className="text-slate-400 font-light">Thank you for reaching out. A Yakstech specialist will contact you shortly.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-10 text-[#FF8C00] font-black text-[10px] uppercase tracking-widest hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2 flex items-center gap-2">
                        <User size={12} /> Full Name
                      </label>
                      <input 
                        required
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#FF8C00] transition-colors"
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2 flex items-center gap-2">
                        <AtSign size={12} /> Email Address
                      </label>
                      <input 
                        required
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#FF8C00] transition-colors"
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2 flex items-center gap-2">
                      <Briefcase size={12} /> Subject
                    </label>
                    <select 
                      name="subject"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#FF8C00] transition-colors appearance-none"
                      value={formState.subject}
                      onChange={(e) => setFormState({...formState, subject: e.target.value})}
                    >
                      <option value="" className="bg-black">Select a service</option>
                      <option value="Sound Systems" className="bg-black">Sound Systems Solutions</option>
                      <option value="Solar Energy" className="bg-black">Solar Energy Solutions</option>
                      <option value="Furniture" className="bg-black">Modern Furniture Sales</option>
                      <option value="Interior" className="bg-black">Interior Decoration</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2 flex items-center gap-2">
                      <MessageSquare size={12} /> Your Message
                    </label>
                    <textarea 
                      required
                      name="message"
                      rows={6}
                      placeholder="Tell us about your project..."
                      className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-[#FF8C00] transition-colors resize-none"
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#FF8C00] text-black py-6 rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info Side */}
            <div className="space-y-16">
              <div>
                <h3 className="text-[#FF8C00] font-black text-sm uppercase tracking-[0.4em] mb-10">Our Locations</h3>
                <div className="space-y-12">
                  <div className="flex items-start gap-8">
                    <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-[#FF8C00] shrink-0 border border-white/5">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <p className="text-white font-black text-[10px] uppercase tracking-widest mb-2">Nigeria Headquarters</p>
                      <p className="text-slate-400 font-light leading-relaxed">{CONTACT_INFO.nigeria.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-8">
                    <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-[#FF8C00] shrink-0 border border-white/5">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <p className="text-white font-black text-[10px] uppercase tracking-widest mb-2">Abuja Office</p>
                      <p className="text-slate-400 font-light leading-relaxed">{CONTACT_INFO.abuja.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[#FF8C00] font-black text-sm uppercase tracking-[0.4em] mb-10">Direct Contact</h3>
                <div className="space-y-8">
                  <div className="flex items-center gap-8">
                    <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-[#FF8C00] shrink-0 border border-white/5">
                      <Phone size={28} />
                    </div>
                    <div>
                      <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">Call Us</p>
                      <div className="flex flex-col">
                        {CONTACT_INFO.nigeria.phones.map(p => (
                          <span key={p} className="text-slate-400 font-light">{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-[#FF8C00] shrink-0 border border-white/5">
                      <Mail size={28} />
                    </div>
                    <div>
                      <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-slate-400 font-light">{CONTACT_INFO.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10">
                <div className="p-10 bg-[#FF8C00] rounded-[3rem] text-black">
                  <h4 className="text-2xl font-black uppercase tracking-tighter mb-4">Urgent Inquiry?</h4>
                  <p className="font-light mb-8 opacity-80">Our technical support team is available 24/7 for critical system failures.</p>
                  <a 
                    href={`tel:${CONTACT_INFO.nigeria.phones[0]}`}
                    className="inline-flex items-center gap-3 font-black text-[10px] uppercase tracking-widest bg-black text-white px-8 py-4 rounded-full hover:scale-105 transition-transform"
                  >
                    Call Support Now
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </motion.div>
  );
}
