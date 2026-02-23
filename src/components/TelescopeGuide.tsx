import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { getTelescopeRecommendation } from '../services/geminiService';
import { TelescopeRecommendation } from '../types';

export const TelescopeGuide: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    budget: 2000,
    experience: 'Iniciante',
    location: 'Urbana',
    interest: 'Planetas'
  });
  const [recommendation, setRecommendation] = useState<TelescopeRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      setLoading(true);
      const rec = await getTelescopeRecommendation(formData);
      setRecommendation(rec);
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-nebula-gradient">
      {!recommendation && !loading && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-panel p-8 space-y-6"
        >
          <div className="text-center">
            <h2 className="text-2xl font-display font-bold mb-2">Guia de Telescópios</h2>
            <p className="text-star-white/60 text-sm">Encontre o equipamento perfeito para sua jornada.</p>
          </div>

          <div className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <label className="block text-sm font-medium">Qual seu orçamento aproximado?</label>
                <input 
                  type="range" min="500" max="20000" step="500"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                  className="w-full accent-nebula-violet"
                />
                <div className="text-center text-xl font-bold text-nebula-violet">R$ {formData.budget.toLocaleString()}</div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <label className="block text-sm font-medium">Qual seu nível de experiência?</label>
                <div className="grid grid-cols-1 gap-2">
                  {['Iniciante', 'Intermediário', 'Avançado'].map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setFormData({...formData, experience: lvl})}
                      className={`p-3 rounded-xl border transition-all ${formData.experience === lvl ? 'bg-nebula-violet border-nebula-violet' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <label className="block text-sm font-medium">Onde você vai observar?</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Urbana', 'Rural'].map(loc => (
                    <button
                      key={loc}
                      onClick={() => setFormData({...formData, location: loc})}
                      className={`p-3 rounded-xl border transition-all ${formData.location === loc ? 'bg-nebula-violet border-nebula-violet' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <label className="block text-sm font-medium">O que mais te interessa?</label>
                <div className="grid grid-cols-1 gap-2">
                  {['Planetas e Lua', 'Céu Profundo (Galáxias/Nebulosas)', 'Astrofotografia'].map(int => (
                    <button
                      key={int}
                      onClick={() => setFormData({...formData, interest: int})}
                      className={`p-3 rounded-xl border transition-all ${formData.interest === int ? 'bg-nebula-violet border-nebula-violet' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                      {int}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={handleNext}
            className="w-full bg-nebula-violet hover:bg-nebula-violet/80 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
          >
            {step === 4 ? 'Gerar Recomendação' : 'Próximo'}
          </button>
        </motion.div>
      )}

      {loading && (
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-nebula-violet border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-star-white/60 animate-pulse">Consultando os astros para você...</p>
        </div>
      )}

      {recommendation && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full glass-panel p-8 space-y-6 overflow-y-auto max-h-[90vh]"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-nebula-violet">Recomendação Ideal</span>
              <h2 className="text-3xl font-display font-bold">{recommendation.modelName}</h2>
              <p className="text-star-white/60">{recommendation.type}</p>
            </div>
            <Search className="text-nebula-violet" size={32} />
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <h3 className="font-bold mb-2 flex items-center gap-2"><Info size={16} /> Por que este modelo?</h3>
            <p className="text-sm text-star-white/80 leading-relaxed">{recommendation.why}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-emerald-400">Prós</h4>
              <ul className="space-y-1">
                {recommendation.pros.map((p, i) => (
                  <li key={i} className="text-sm flex items-start gap-2"><CheckCircle2 size={14} className="mt-1 shrink-0" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-rose-400">Contras</h4>
              <ul className="space-y-1">
                {recommendation.cons.map((c, i) => (
                  <li key={i} className="text-sm flex items-start gap-2"><AlertCircle size={14} className="mt-1 shrink-0" /> {c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-nebula-violet/20 rounded-2xl border border-nebula-violet/30">
            <h3 className="font-bold mb-1">O que você verá:</h3>
            <p className="text-sm italic text-star-white/90">{recommendation.whatToSee}</p>
          </div>

          <button 
            onClick={() => {setRecommendation(null); setStep(1);}}
            className="w-full border border-white/20 hover:bg-white/5 py-3 rounded-xl transition-colors"
          >
            Refazer Teste
          </button>
        </motion.div>
      )}
    </div>
  );
};
