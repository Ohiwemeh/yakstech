
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Settings, 
  FileText, 
  ShoppingBag, 
  Briefcase, 
  Users, 
  Image as ImageIcon,
  BarChart3,
  Plus,
  Trash2,
  Edit2,
  Cpu
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { SERVICES_DATA, BLOG_DATA, PROJECTS_DATA } from '../constants';
import { generateBlogContent } from '../services/geminiService';
import { YakstechLogo } from '../components/Logo';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState('');

  const handleGenerateBlog = async () => {
    if (!topic) return;
    setIsGenerating(true);
    const result = await generateBlogContent(topic);
    if (result) {
      alert(`AI Generated Post: ${result.title}\n\n${result.excerpt}`);
    } else {
      alert("Failed to generate content. Please check API Key.");
    }
    setIsGenerating(false);
  };

  const SidebarItem = ({ icon: Icon, label, id }: any) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center space-x-4 px-8 py-5 transition-all border-l-4 ${activeTab === id ? 'bg-white/5 border-[#FF8C00] text-white' : 'border-transparent text-slate-500 hover:bg-white/5 hover:text-slate-100'}`}
    >
      <Icon size={20} />
      <span className="font-black uppercase tracking-widest text-[10px]">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#050505]">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 flex flex-col">
        <div className="p-10">
          <div className="flex items-center space-x-4 text-white mb-2">
            <YakstechLogo className="w-10 h-10" />
            <span className="font-black tracking-tighter text-2xl uppercase">ADMIN</span>
          </div>
          <p className="text-[8px] text-slate-600 uppercase tracking-[0.4em] font-black">Yakstech Portal</p>
        </div>

        <nav className="flex-grow">
          <SidebarItem icon={LayoutDashboard} label="Overview" id="overview" />
          <SidebarItem icon={Briefcase} label="Services" id="services" />
          <SidebarItem icon={ImageIcon} label="Projects" id="projects" />
          <SidebarItem icon={ShoppingBag} label="Shop" id="shop" />
          <SidebarItem icon={FileText} label="Blog & AI" id="blog" />
          <SidebarItem icon={Users} label="Users" id="users" />
        </nav>

        <div className="p-8">
          <button className="w-full flex items-center space-x-4 px-6 py-4 text-slate-600 hover:text-white transition-colors">
            <Settings size={20} />
            <span className="text-[10px] font-black uppercase tracking-widest">Settings</span>
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-grow overflow-y-auto bg-slate-50 p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black text-black capitalize tracking-tighter uppercase">{activeTab}</h1>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Enterprise Control Center</p>
          </div>
          <div className="flex items-center space-x-6">
            <button className="bg-white border border-slate-200 p-3 rounded-2xl text-slate-600 hover:bg-slate-100 shadow-sm transition-all">
              <Plus size={24} />
            </button>
            <div className="w-12 h-12 bg-black rounded-2xl border-2 border-white shadow-sm flex items-center justify-center font-black text-white text-xs">
              AD
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'overview' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { label: 'Revenue', value: '$124,500', trend: '+12%', icon: BarChart3 },
                    { label: 'Leads', value: '48', trend: '+5%', icon: Users },
                    { label: 'Projects', value: '12', trend: 'Stable', icon: Briefcase },
                    { label: 'Uptime', value: '99.9%', trend: '+0.1%', icon: Cpu },
                  ].map((card, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 group hover:border-[#FF8C00] transition-all">
                      <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-[#FF8C00] transition-colors">
                          <card.icon size={24} />
                        </div>
                        <span className="text-[#FF8C00] text-[10px] font-black tracking-widest uppercase">{card.trend}</span>
                      </div>
                      <h3 className="text-slate-500 text-[8px] uppercase tracking-[0.4em] font-black mb-2">{card.label}</h3>
                      <p className="text-3xl font-black text-black tracking-tighter uppercase">{card.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
                    <h3 className="font-black text-black uppercase tracking-tighter text-xl mb-8">Traffic Analysis</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                          <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                          <Tooltip cursor={{fill: '#f8fafc'}} />
                          <Bar dataKey="value" fill="#FF8C00" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
                    <h3 className="font-black text-black uppercase tracking-tighter text-xl mb-8">Recent Activity</h3>
                    <div className="space-y-8">
                      {BLOG_DATA.slice(0, 3).map(post => (
                        <div key={post.id} className="flex items-center justify-between border-b border-slate-50 pb-6">
                          <div className="flex items-center space-x-6">
                            <img src={post.imageUrl} className="w-16 h-16 rounded-2xl object-cover" />
                            <div>
                              <p className="text-sm font-black text-black uppercase tracking-tighter">{post.title}</p>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{post.date}</p>
                            </div>
                          </div>
                          <span className="text-[8px] font-black text-[#FF8C00] bg-[#FF8C00]/10 px-4 py-1.5 rounded-full uppercase tracking-widest">LIVE</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'blog' && (
              <div className="space-y-10">
                <div className="bg-black rounded-[3rem] p-12 text-white relative overflow-hidden border border-white/5">
                   <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                     <div className="max-w-md text-center lg:text-left">
                       <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">Gemini AI Assistant</h2>
                       <p className="text-slate-400 text-sm font-light leading-relaxed uppercase tracking-[0.2em]">Generate enterprise-grade content and technical documentation instantly using Google GenAI.</p>
                     </div>
                     <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-6">
                       <input 
                        type="text" 
                        placeholder="Enter industry topic..."
                        className="flex-grow sm:w-80 bg-white/5 border border-white/10 rounded-[2rem] px-8 py-5 text-white placeholder-slate-600 focus:ring-2 focus:ring-[#FF8C00] outline-none text-sm font-black uppercase tracking-widest"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                       />
                       <button 
                        onClick={handleGenerateBlog}
                        disabled={isGenerating}
                        className="bg-[#FF8C00] text-black px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest hover:bg-[#e67e00] transition-all flex items-center justify-center min-w-[200px] shadow-xl shadow-[#FF8C00]/20"
                       >
                         {isGenerating ? 'Drafting...' : 'DRAFT POST'}
                       </button>
                     </div>
                   </div>
                   <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF8C00]/10 rounded-full -mr-48 -mt-48 blur-[120px]"></div>
                </div>

                <div className="bg-white rounded-[3rem] shadow-sm overflow-hidden border border-slate-100">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] text-slate-500 font-black">Title</th>
                        <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] text-slate-500 font-black">Category</th>
                        <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] text-slate-500 font-black">Author</th>
                        <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] text-slate-500 font-black text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {BLOG_DATA.map(post => (
                        <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-10 py-6 text-sm font-black text-black uppercase tracking-tighter">{post.title}</td>
                          <td className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">{post.category}</td>
                          <td className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">{post.author}</td>
                          <td className="px-10 py-6 text-right">
                            <div className="flex justify-end space-x-4">
                              <button className="p-3 text-slate-400 hover:text-[#FF8C00] transition-colors"><Edit2 size={20}/></button>
                              <button className="p-3 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={20}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
