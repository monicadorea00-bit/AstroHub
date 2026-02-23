import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Play, Award, ChevronRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { Lesson } from '../types';

const tracks = [
  {
    title: 'Iniciante',
    description: 'Os primeiros passos para entender o cosmos.',
    lessons: [
      { 
        id: 'b1', 
        title: 'Como começar na astronomia', 
        duration: '15 min',
        content: `A astronomia é uma das ciências mais antigas da humanidade. Para começar, você não precisa de equipamentos caros.
        
        1. Observe a olho nu: Aprenda a identificar as fases da Lua e as constelações mais brilhantes como o Cruzeiro do Sul ou Órion.
        2. Use aplicativos: Ferramentas como o AstroHub ajudam a mapear o céu em tempo real.
        3. Escolha um local escuro: Longe das luzes da cidade, o céu revela milhares de estrelas a mais.
        4. Tenha paciência: Seus olhos levam cerca de 20 minutos para se adaptarem totalmente à escuridão.`
      },
      { 
        id: 'b2', 
        title: 'Como escolher seu primeiro telescópio', 
        duration: '20 min',
        content: `Não compre o primeiro telescópio que vir em uma loja de departamentos!
        
        - Refratores: Usam lentes. São ótimos para planetas e Lua, e exigem pouca manutenção.
        - Refletores: Usam espelhos. Oferecem mais abertura pelo mesmo preço, ideais para galáxias e nebulosas.
        - Montagens: A montagem (o tripé) é tão importante quanto o tubo. Uma montagem instável arruinará sua experiência.`
      },
      { 
        id: 'b3', 
        title: 'Noções básicas do céu noturno', 
        duration: '10 min',
        content: `O céu parece girar devido à rotação da Terra.
        
        - Eclíptica: O caminho aparente que o Sol, a Lua e os planetas percorrem no céu.
        - Magnitude: O brilho de uma estrela. Quanto menor o número, mais brilhante ela é.
        - Zênite: O ponto exatamente acima da sua cabeça.`
      },
    ]
  },
  {
    title: 'Intermediário',
    description: 'Aprofundando em catálogos e técnicas.',
    lessons: [
      { id: 'i1', title: 'O Catálogo Messier', duration: '30 min', content: 'O catálogo Messier contém 110 objetos do céu profundo...' },
      { id: 'i2', title: 'Coordenadas Celestes', duration: '25 min', content: 'Ascensão Reta e Declinação são a longitude e latitude do céu...' },
      { id: 'i3', title: 'Astrofotografia Básica', duration: '45 min', content: 'Comece com exposições curtas e um tripé estável...' },
    ]
  },
];

export const Academy: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  if (selectedLesson) {
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="p-4 md:p-8 space-y-8"
      >
        <button 
          onClick={() => setSelectedLesson(null)}
          className="flex items-center gap-2 text-star-white/60 hover:text-star-white transition-colors"
        >
          <ArrowLeft size={20} />
          Voltar para Trilhas
        </button>

        <div className="max-w-3xl mx-auto space-y-8">
          <header className="space-y-4">
            <div className="text-xs font-bold text-nebula-violet uppercase tracking-widest">{selectedLesson.duration} de conteúdo</div>
            <h2 className="text-4xl font-display font-bold">{selectedLesson.title}</h2>
          </header>

          <div className="glass-panel p-8 space-y-6 leading-relaxed text-star-white/80">
            <div className="whitespace-pre-wrap">
              {selectedLesson.content}
            </div>
            
            <div className="pt-8 border-t border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle size={20} />
                <span className="text-sm font-bold">Aula disponível</span>
              </div>
              <button 
                onClick={() => {
                  alert("Parabéns! Você ganhou 50 XP.");
                  setSelectedLesson(null);
                }}
                className="bg-nebula-violet px-6 py-3 rounded-xl font-bold hover:bg-nebula-violet/80 transition-colors"
              >
                Marcar como Concluída
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-8 md:space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Academia AstroHub</h2>
          <p className="text-sm md:text-base text-star-white/60">Trilhas de conhecimento para todos os níveis.</p>
        </div>
        <div className="glass-panel px-4 py-2 flex items-center gap-3 w-full md:w-auto">
          <Award className="text-nebula-violet shrink-0" />
          <div>
            <div className="text-[10px] uppercase font-bold text-star-white/40">Seu Progresso</div>
            <div className="text-sm font-bold">Nível: Iniciante (120 XP)</div>
          </div>
        </div>
      </header>

      <div className="space-y-12 md:space-y-16">
        {tracks.map((track, i) => (
          <section key={track.title} className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-nebula-violet flex items-center justify-center font-display font-bold text-lg md:text-xl shrink-0">
                0{i + 1}
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-display font-bold">{track.title}</h3>
                <p className="text-xs md:text-sm text-star-white/60">{track.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {track.lessons.map((lesson) => (
                <motion.div
                  key={lesson.id}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedLesson(lesson as Lesson)}
                  className="glass-panel p-5 md:p-6 group cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <BookOpen size={48} className="md:w-16 md:h-16" />
                  </div>
                  
                  <div className="text-[10px] font-bold text-nebula-violet uppercase mb-2">{lesson.duration}</div>
                  <h4 className="font-bold mb-4 group-hover:text-nebula-violet transition-colors text-sm md:text-base">{lesson.title}</h4>
                  
                  <button 
                    className="flex items-center gap-2 text-xs font-bold text-star-white/60 group-hover:text-star-white transition-colors"
                  >
                    <Play size={14} fill="currentColor" />
                    Começar Aula
                    <ChevronRight size={14} />
                  </button>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
