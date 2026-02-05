
import React from 'react';
import type { Decoration } from '../../types';
import { StarIcon, SparklesIcon } from '@heroicons/react/24/solid';

interface DecorationPanelProps {
  decorations: Decoration[];
  money: number;
  onActivate: (id: string) => void;
}

const DecorationPanel: React.FC<DecorationPanelProps> = ({ decorations, money, onActivate }) => {
  return (
    <div className="space-y-4">
        <header className="mb-4">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
                <SparklesIcon className="h-5 w-5 text-yellow-400" /> Decoración Estacional
            </h3>
            <p className="text-xs text-slate-400">Ambienta el Mall para mejorar la experiencia y atraer más gente.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {decorations.map(decor => {
                const isActive = decor.active;
                let bgClass = "bg-slate-800";
                if (isActive) bgClass = "bg-gradient-to-br from-indigo-900 to-slate-900 border-indigo-500";
                if (decor.season === 'christmas') bgClass = isActive ? "bg-gradient-to-br from-red-900 to-green-900 border-red-500" : "bg-slate-800";
                if (decor.season === 'halloween') bgClass = isActive ? "bg-gradient-to-br from-orange-900 to-purple-900 border-orange-500" : "bg-slate-800";

                return (
                    <div key={decor.id} className={`${bgClass} p-4 rounded-2xl border ${isActive ? 'border-2 shadow-lg scale-[1.02]' : 'border-white/5'} transition-all relative overflow-hidden group`}>
                        {isActive && <div className="absolute top-2 right-2 text-yellow-400"><StarIcon className="h-4 w-4" /></div>}
                        
                        <h4 className="font-bold text-white mb-1 relative z-10">{decor.name}</h4>
                        <div className="text-xs text-slate-400 space-y-1 relative z-10 mb-3">
                            <p>Mantenimiento: <span className="text-red-300">-${decor.maintenance}/día</span></p>
                            <p>Bonus Tráfico: <span className="text-emerald-300 font-bold">+{Math.round((decor.attractionBonus - 1) * 100)}%</span></p>
                        </div>

                        {!isActive && (
                            <button
                                onClick={() => onActivate(decor.id)}
                                disabled={money < decor.cost}
                                className="w-full bg-white/10 hover:bg-white/20 text-white font-black text-[10px] py-2 rounded-lg uppercase transition-colors"
                            >
                                Instalar (${decor.cost})
                            </button>
                        )}
                        {isActive && <div className="text-[10px] font-black uppercase text-center text-white/50 py-2">Instalado</div>}
                    </div>
                );
            })}
        </div>
    </div>
  );
};

export default DecorationPanel;
