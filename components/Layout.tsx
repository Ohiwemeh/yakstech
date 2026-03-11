
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, Globe } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { YakstechLogo } from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Shop', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isAdmin = location.pathname.startsWith('/admin');
  if (isAdmin) return null;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-4 group">
            <YakstechLogo className="w-12 h-12 transition-transform group-hover:rotate-12" />
            <div className="flex flex-col">
              <span className="text-white font-black text-2xl tracking-tighter leading-none">YAKSTECH</span>
              <span className="text-[#FF8C00] text-[8px] uppercase tracking-[0.4em] font-black">Inventions Limited</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 hover:text-[#FF8C00] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin"
              className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#FF8C00] transition-all"
            >
              Portal
            </Link>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-black text-white hover:text-[#FF8C00] tracking-tighter uppercase"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admin"
                className="w-full bg-[#FF8C00] text-black text-center py-5 rounded-2xl font-black uppercase tracking-widest"
              >
                Admin Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Footer = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  if (isAdmin) return null;

  return (
    <footer className="bg-[#050505] text-slate-400 pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 mb-24">
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-4">
              <YakstechLogo className="w-12 h-12" />
              <span className="text-white font-black text-2xl tracking-tighter uppercase">YAKSTECH</span>
            </Link>
            <p className="text-sm leading-relaxed font-light">
              Yakstech Inventions Limited (RC No: 1473570) is a premier technology and lifestyle leader specializing in SOUND & SOLAR ENERGY solutions.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#FF8C00] hover:text-black transition-all">
                <Facebook size={20} />
              </a>
              <a href={CONTACT_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#FF8C00] hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href={CONTACT_INFO.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#FF8C00] hover:text-black transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-[10px] uppercase tracking-[0.4em]">Business Units</h4>
            <ul className="space-y-5 text-xs font-light">
              {['Sound Systems', 'Solar Energy', 'Modern Furniture', 'Interior Decoration'].map(item => (
                <li key={item}><Link to="/services" className="hover:text-[#FF8C00] transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-[10px] uppercase tracking-[0.4em]">Nigeria Offices</h4>
            <ul className="space-y-8 text-xs font-light">
              <li className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#FF8C00] mt-1 shrink-0" size={20} />
                  <div className="flex flex-col">
                    <span className="text-white font-black text-[10px] uppercase tracking-widest mb-1">Headquarters</span>
                    <span className="leading-relaxed">{CONTACT_INFO.nigeria.address}</span>
                  </div>
                </div>
              </li>
              <li className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#FF8C00] mt-1 shrink-0" size={20} />
                  <div className="flex flex-col">
                    <span className="text-white font-black text-[10px] uppercase tracking-widest mb-1">Abuja Office</span>
                    <span className="leading-relaxed">{CONTACT_INFO.abuja.address}</span>
                  </div>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Phone className="text-[#FF8C00] mt-1 shrink-0" size={20} />
                <div className="flex flex-col space-y-2">
                  {CONTACT_INFO.nigeria.phones.map(p => <span key={p}>{p}</span>)}
                </div>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="text-[#FF8C00] shrink-0" size={20} />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[8px] text-slate-600 font-black tracking-[0.4em] uppercase">
          <p>© {new Date().getFullYear()} Yakstech Inventions Limited. RC No: 1473570.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
