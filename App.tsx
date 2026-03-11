
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO } from './constants';
import { Phone, Mail } from 'lucide-react';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-[#050505]">
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
      className="w-16 h-16 border-t-4 border-[#FF8C00] rounded-full animate-spin"
    ></motion.div>
  </div>
);

// Fallback pages (Simulated)
const PlaceholderPage = ({ title }: { title: string }) => {
  const isContact = title === "Contact Us";
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-40 pb-20 px-6 min-h-[80vh] flex flex-col items-center justify-center text-center bg-[#050505]"
    >
      <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase text-white">{title}</h1>
      
      {isContact ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl w-full mt-12 text-left">
          <div className="bg-white/5 p-12 rounded-[3rem] border border-white/10">
            <h3 className="text-[#FF8C00] font-black text-2xl mb-6 uppercase tracking-tighter">Headquarters</h3>
            <p className="text-white text-lg font-light mb-8 leading-relaxed">{CONTACT_INFO.nigeria.address}</p>
            <div className="space-y-4">
              {CONTACT_INFO.nigeria.phones.map(p => (
                <div key={p} className="flex items-center space-x-4 text-slate-400">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-[#FF8C00]">
                    <Phone size={18} />
                  </div>
                  <span className="font-black text-sm tracking-widest">{p}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white/5 p-12 rounded-[3rem] border border-white/10">
            <h3 className="text-[#FF8C00] font-black text-2xl mb-6 uppercase tracking-tighter">Abuja Office</h3>
            <p className="text-white text-lg font-light mb-8 leading-relaxed">{CONTACT_INFO.abuja.address}</p>
            <div className="space-y-4">
              {CONTACT_INFO.abuja.phones.map(p => (
                <div key={p} className="flex items-center space-x-4 text-slate-400">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-[#FF8C00]">
                    <Phone size={18} />
                  </div>
                  <span className="font-black text-sm tracking-widest">{p}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2 bg-[#FF8C00] p-12 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-[#FF8C00]">
                <Mail size={32} />
              </div>
              <div>
                <p className="text-black/60 text-[10px] font-black uppercase tracking-widest">Email Us</p>
                <p className="text-black font-black text-2xl tracking-tighter">{CONTACT_INFO.email}</p>
              </div>
            </div>
            <a href={`mailto:${CONTACT_INFO.email}`} className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform">
              Send Message
            </a>
          </div>
        </div>
      ) : (
        <p className="text-slate-500 max-w-lg font-light text-xl">
          This section of Yakstech Inventions Limited website is currently showcasing the core structural vision. Functional content for {title} will be rendered here.
        </p>
      )}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          {/* Public Routes with Layout */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/projects" element={<Layout><Projects /></Layout>} />
          <Route path="/shop" element={<Layout><PlaceholderPage title="Luxury Shop" /></Layout>} />
          <Route path="/blog" element={<Layout><PlaceholderPage title="Insights & News" /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          
          {/* Admin Routes without main Layout */}
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <AnimatedRoutes />
      </Suspense>
    </Router>
  );
};

export default App;
