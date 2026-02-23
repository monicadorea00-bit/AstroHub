import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Telescope, 
  Map as MapIcon, 
  Calendar, 
  GraduationCap, 
  Users, 
  Sparkles, 
  Home,
  Menu,
  X,
  Compass,
  Moon,
  Sun,
  Eye
} from 'lucide-react';
import { SkyMap } from './components/SkyMap';
import { AIAssistant } from './components/AIAssistant';
import { TelescopeGuide } from './components/TelescopeGuide';
import { EventsCenter } from './components/EventsCenter';
import { Academy } from './components/Academy';
import { SocialFeed } from './components/SocialFeed';
import { View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isNightMode, setIsNightMode] = useState(false);
  const [brightness, setBrightness] = useState(100);

  useEffect(() => {
    document.documentElement.style.setProperty('--app-brightness', `${brightness}%`);
  }, [brightness]);

  const navItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'map', icon: MapIcon, label: 'Mapa' },
    { id: 'ai', icon: Sparkles, label: 'AstroAI' },
    { id: 'events', icon: Calendar, label: 'Eventos' },
    { id: 'academy', icon: GraduationCap, label: 'Academia' },
    { id: 'social', icon: Users, label: 'Social' },
    { id: 'telescope', icon: Telescope, label: 'Equipamento' },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'map': return <SkyMap />;
      case 'ai': return <AIAssistant />;
      case 'telescope': return <TelescopeGuide />;
      case 'events': return <EventsCenter />;
      case 'academy': return <Academy />;
      case 'social': return <SocialFeed />;
      default: return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className={`flex flex-col md:flex-row h-screen bg-space-black overflow-hidden ${isNightMode ? 'night-vision' : ''}`}>
      {/* Desktop Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="hidden md:flex glass-panel m-4 mr-0 flex-col border-r-0 rounded-r-none"
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-nebula-violet rounded-lg flex items-center justify-center">
                <Compass className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-display font-bold tracking-tighter">AstroHub</h1>
            </motion.div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as View)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                currentView === item.id 
                  ? 'bg-nebula-violet text-white shadow-lg shadow-nebula-violet/20' 
                  : 'text-star-white/60 hover:bg-white/5 hover:text-star-white'
              }`}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 space-y-4">
          {/* Night Mode Controls */}
          {isSidebarOpen && (
            <div className="glass-panel p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-star-white/40">
                  <Eye size={12} />
                  Visão Noturna
                </div>
                <button 
                  onClick={() => setIsNightMode(!isNightMode)}
                  className={`w-10 h-5 rounded-full relative transition-colors ${isNightMode ? 'bg-nebula-violet' : 'bg-white/10'}`}
                >
                  <motion.div 
                    animate={{ x: isNightMode ? 20 : 2 }}
                    className="w-4 h-4 bg-white rounded-full absolute top-0.5"
                  />
                </button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-star-white/40">
                  <span>Brilho</span>
                  <span>{brightness}%</span>
                </div>
                <input 
                  type="range" min="10" max="100" step="5"
                  value={brightness}
                  onChange={(e) => setBrightness(parseInt(e.target.value))}
                  className="w-full accent-nebula-violet h-1"
                />
              </div>
            </div>
          )}

          <div className={`glass-panel p-4 flex items-center gap-3 ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-10 h-10 rounded-full bg-nebula-violet/20 flex items-center justify-center font-bold text-nebula-violet shrink-0">
              U
            </div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <div className="text-sm font-bold truncate">Explorador</div>
                <div className="text-[10px] text-star-white/40">Nível Iniciante</div>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-space-black/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-nebula-violet rounded-lg flex items-center justify-center">
            <Compass className="text-white" size={18} />
          </div>
          <h1 className="text-lg font-display font-bold tracking-tighter">AstroHub</h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsNightMode(!isNightMode)}
            className={`p-2 rounded-lg transition-colors ${isNightMode ? 'bg-nebula-violet text-white' : 'bg-white/5 text-star-white/60'}`}
          >
            {isNightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <div className="w-8 h-8 rounded-full bg-nebula-violet/20 flex items-center justify-center font-bold text-nebula-violet text-xs">
            U
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 m-0 md:m-4 md:ml-0 glass-panel md:rounded-l-none overflow-hidden relative border-0 md:border">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full overflow-y-auto pb-20 md:pb-0"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel m-2 rounded-2xl border-white/10 flex justify-around p-2 z-50 bg-space-black/90">
        {navItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as View)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
              currentView === item.id 
                ? 'text-nebula-violet' 
                : 'text-star-white/40'
            }`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
        <button
          onClick={() => setCurrentView('social')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            currentView === 'social' || currentView === 'telescope'
              ? 'text-nebula-violet' 
              : 'text-star-white/40'
          }`}
        >
          <Menu size={20} />
          <span className="text-[10px] font-medium">Mais</span>
        </button>
      </nav>
    </div>
  );
}

const HomeView: React.FC<{ onNavigate: (v: View) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-4 md:p-8 space-y-8 md:space-y-12">
      <header className="space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-display font-bold leading-tight"
        >
          O que vamos descobrir <br /> 
          <span className="text-nebula-violet">hoje, Explorador?</span>
        </motion.h2>
        <p className="text-base md:text-lg text-star-white/60 max-w-2xl">
          O céu está limpo em sua região. Júpiter e Marte estão em conjunção ideal para observação às 21:00.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div 
          onClick={() => onNavigate('map')}
          className="glass-panel p-6 md:p-8 space-y-4 cursor-pointer hover:bg-white/10 transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <MapIcon size={24} />
          </div>
          <h3 className="text-xl font-bold">Mapa em Tempo Real</h3>
          <p className="text-sm text-star-white/60">Aponte para o céu e identifique estrelas e planetas instantaneamente.</p>
        </div>

        <div 
          onClick={() => onNavigate('ai')}
          className="glass-panel p-6 md:p-8 space-y-4 cursor-pointer hover:bg-white/10 transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-nebula-violet/20 text-nebula-violet flex items-center justify-center group-hover:scale-110 transition-transform">
            <Sparkles size={24} />
          </div>
          <h3 className="text-xl font-bold">AstroAI Explicativa</h3>
          <p className="text-sm text-star-white/60">Tire suas dúvidas sobre o cosmos com nossa inteligência artificial.</p>
        </div>

        <div 
          onClick={() => onNavigate('events')}
          className="glass-panel p-6 md:p-8 space-y-4 cursor-pointer hover:bg-white/10 transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Calendar size={24} />
          </div>
          <h3 className="text-xl font-bold">Próximos Eventos</h3>
          <p className="text-sm text-star-white/60">Não perca a próxima chuva de meteoros ou eclipse visível.</p>
        </div>
      </div>

      <section className="space-y-6">
        <h3 className="text-2xl font-display font-bold">Destaques da Comunidade</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="aspect-square rounded-2xl overflow-hidden glass-panel group cursor-pointer">
              <img 
                src={`https://picsum.photos/seed/astro${i}/400/400`} 
                alt="Astro photo" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
