
import React, { useMemo } from 'react';
import type { GameState, MallSpace, ActiveTenant, VisitorVisual } from '../types';
import { LockClosedIcon, BuildingStorefrontIcon } from '@heroicons/react/24/solid';

interface GameViewProps {
  gameState: GameState;
  isMallOpen: boolean;
  spaces: MallSpace[];
  tenants: ActiveTenant[];
  visitorVisuals: VisitorVisual[];
  onToggleMall?: () => void;
}

const MallSpaceVisual: React.FC<{ space: MallSpace; tenant?: ActiveTenant }> = ({ space, tenant }) => {
    let bgColor = "bg-slate-800";
    let borderColor = "border-slate-700";
    
    if (!space.unlocked) {
        bgColor = "bg-black/40 diagonal-stripes";
        borderColor = "border-slate-800";
    } else if (tenant) {
        switch(tenant.category) {
            case 'fashion': bgColor = "bg-pink-900/40"; borderColor = "border-pink-500/30"; break;
            case 'food': bgColor = "bg-orange-900/40"; borderColor = "border-orange-500/30"; break;
            case 'tech': bgColor = "bg-blue-900/40"; borderColor = "border-blue-500/30"; break;
            case 'entertainment': bgColor = "bg-purple-900/40"; borderColor = "border-purple-500/30"; break;
            default: bgColor = "bg-emerald-900/40"; borderColor = "border-emerald-500/30"; break;
        }
    } else {
        bgColor = "bg-slate-700/50";
        borderColor = "border-dashed border-slate-500/50";
    }

    const sizeClass = space.size === 'large' ? 'col-span-2 row-span-2' : space.size === 'medium' ? 'col-span-2' : 'col-span-1';

    return (
        <div className={`relative ${sizeClass} ${bgColor} border-2 ${borderColor} rounded-xl p-2 flex flex-col items-center justify-center transition-all shadow-lg`}>
            {!space.unlocked ? (
                <LockClosedIcon className="h-6 w-6 text-slate-600" />
            ) : tenant ? (
                <>
                    <div className="text-3xl mb-1 drop-shadow-lg animate-bounce-slow">{tenant.icon}</div>
                    <span className="text-[9px] font-black uppercase text-white bg-black/40 px-2 py-0.5 rounded-full">{tenant.name}</span>
                    {/* Mini happiness bar */}
                    <div className="absolute bottom-2 w-12 h-1 bg-slate-900 rounded-full overflow-hidden">
                        <div className={`h-full ${tenant.satisfaction > 70 ? 'bg-green-500' : tenant.satisfaction > 30 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${tenant.satisfaction}%` }}></div>
                    </div>
                </>
            ) : (
                <div className="text-slate-500 text-[10px] font-bold uppercase text-center">
                    <div>{space.name}</div>
                    <div className="text-[8px] opacity-70">En Alquiler</div>
                </div>
            )}
        </div>
    );
};

const GameView: React.FC<GameViewProps> = ({ gameState, isMallOpen, spaces, tenants, visitorVisuals, onToggleMall }) => {
  return (
    <div className="flex-1 min-h-0 border border-slate-700 rounded-3xl shadow-2xl p-4 flex flex-col bg-slate-900 relative overflow-hidden">
      
      {/* Cabecera del Plano */}
      <div className="flex justify-between items-center mb-4 z-10">
        <div className="flex items-center gap-2">
            <BuildingStorefrontIcon className="h-6 w-6 text-emerald-400" />
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Plano del Centro Comercial</h2>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-black border ${isMallOpen ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-red-500/10 border-red-500 text-red-500'}`}>
            {isMallOpen ? 'ABIERTO AL PÚBLICO' : 'CERRADO'}
        </div>
      </div>

      {/* Grid del Mall */}
      <div className="flex-1 relative bg-[radial-gradient(circle_at_50%_50%,#1e293b_0%,#0f172a_100%)] rounded-2xl overflow-y-auto custom-scrollbar p-4 border border-white/5">
        <div className="grid grid-cols-4 gap-3 auto-rows-[100px]">
            {spaces.map(space => (
                <MallSpaceVisual 
                    key={space.id} 
                    space={space} 
                    tenant={tenants.find(t => t.spaceId === space.id)} 
                />
            ))}
        </div>

        {/* Visitantes Flotantes (Visuals simples) */}
        {visitorVisuals.map(v => (
            <div 
                key={v.id}
                className="absolute text-xl pointer-events-none transition-all duration-[3000ms] ease-in-out"
                style={{ 
                    left: `${Math.random() * 80 + 10}%`, 
                    top: `${Math.random() * 80 + 10}%`,
                    opacity: 0,
                    animation: 'fade-walk 2s linear'
                }}
            >
                {v.emoji}
            </div>
        ))}

        {!isMallOpen && gameState === 'IN_PROGRESS' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20">
                <button 
                    onClick={onToggleMall}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-8 py-4 rounded-2xl shadow-2xl transform transition hover:scale-105 active:scale-95 flex items-center gap-3"
                >
                    <LockClosedIcon className="h-6 w-6" />
                    ABRIR PUERTAS
                </button>
            </div>
        )}
      </div>
      
      <style>{`
        .diagonal-stripes {
            background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.2) 10px, rgba(0,0,0,0.2) 20px);
        }
        @keyframes fade-walk {
            0% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(0.8) translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default GameView;
