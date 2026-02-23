import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Eye, Bell } from 'lucide-react';
import { AstroEvent } from '../types';

export const EventsCenter: React.FC = () => {
  const [events, setEvents] = useState<AstroEvent[]>([]);

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(setEvents);
  }, []);

  return (
    <div className="space-y-6 md:space-y-8 p-4 md:p-6">
      <header>
        <h2 className="text-2xl md:text-3xl font-display font-bold">Eventos Astronômicos</h2>
        <p className="text-sm md:text-base text-star-white/60">Fique por dentro do que acontece no cosmos.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-5 md:p-6 hover:bg-white/10 transition-all group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 md:p-3 bg-nebula-violet/20 rounded-xl text-nebula-violet">
                <Calendar size={20} className="md:w-6 md:h-6" />
              </div>
              <span className={`px-2 md:px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-wider ${
                event.visibility === 'Alta' || event.visibility === 'Excelente' 
                  ? 'bg-emerald-500/20 text-emerald-400' 
                  : 'bg-amber-500/20 text-amber-400'
              }`}>
                {event.visibility}
              </span>
            </div>

            <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-nebula-violet transition-colors">{event.title}</h3>
            
            <div className="space-y-2 text-xs md:text-sm text-star-white/60">
              <div className="flex items-center gap-2">
                <Calendar size={12} className="md:w-3.5 md:h-3.5" />
                <span>{new Date(event.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={12} className="md:w-3.5 md:h-3.5" />
                <span>Visível em todo o Brasil</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={12} className="md:w-3.5 md:h-3.5" />
                <span>{event.type}</span>
              </div>
            </div>

            <button 
                onClick={() => alert(`Lembrete definido para: ${event.title}`)}
                className="mt-4 md:mt-6 w-full py-2.5 md:py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-nebula-violet hover:border-nebula-violet transition-all flex items-center justify-center gap-2 text-xs md:text-sm"
            >
              <Bell size={14} className="md:w-4 md:h-4" />
              Lembrar-me
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
