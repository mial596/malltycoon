
import React from 'react';
import { CurrencyDollarIcon, UserGroupIcon, ClockIcon } from '@heroicons/react/24/solid';

interface LiveMonitorHUDProps {
  money: number;
  customersToday: number;
  dayProgress: number;
  isStoreOpen: boolean;
  isVisible: boolean;
  isStandalone?: boolean; // Nueva prop para identificar si está en la ventana real PiP
}

const LiveMonitorHUD: React.FC<LiveMonitorHUDProps> = ({ money, customersToday, dayProgress, isStoreOpen, isVisible, isStandalone }) => {
  if (!isVisible) return null;

  const timeLeft = Math.max(0, Math.floor((100 - dayProgress) * 0.45));

  const containerClasses = isStandalone 
    ? "w-full h-full flex flex-col justify-between p-6 bg-slate-950 text-slate-100"
    : "fixed bottom-6 right-6 z-[80] animate-in slide-in-from-right-10 fade-in duration-500 bg-slate-900/80 backdrop-blur-2xl border-2 border-emerald-500/30 rounded-3xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_20px_rgba(16,185,129,0.2)] w-56 flex flex-col gap-4 overflow-hidden group";

  return (
    <div className={containerClasses}>
        {!isStandalone && (
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 blur-3xl rounded-full group-hover:bg-emerald-500/20 transition-all"></div>
        )}

        <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Live Monitor</span>
            <div className={`h-3 w-3 rounded-full ${isStoreOpen ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`}></div>
        </div>

        <div className="space-y-6 flex-1 flex flex-col justify-center">
            {/* Dinero */}
            <div className="flex items-center gap-4">
                <div className="bg-emerald-500/20 p-3 rounded-2xl text-emerald-400">
                    <CurrencyDollarIcon className="h-8 w-8" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase leading-none mb-1">Capital</p>
                    <p className="text-3xl font-mono-game font-bold text-white tracking-tighter">${Math.floor(money).toLocaleString()}</p>
                </div>
            </div>

            {/* Clientes y Tiempo */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-2 mb-2 text-slate-400">
                        <UserGroupIcon className="h-5 w-5" />
                        <span className="text-[9px] font-black uppercase">Visitas</span>
                    </div>
                    <p className="text-2xl font-mono-game font-bold text-white">{customersToday}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-2 mb-2 text-slate-400">
                        <ClockIcon className="h-5 w-5" />
                        <span className="text-[9px] font-black uppercase">Turno</span>
                    </div>
                    <p className="text-2xl font-mono-game font-bold text-white">{timeLeft}h</p>
                </div>
            </div>
        </div>

        {/* Barra de progreso */}
        <div className="mt-6">
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <div 
                    className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300" 
                    style={{ width: `${dayProgress}%` }}
                ></div>
            </div>
            {isStandalone && (
                <div className="text-[9px] text-center text-slate-600 font-black uppercase tracking-widest mt-2">
                    Mall Tycoon • Segundo Plano
                </div>
            )}
        </div>
    </div>
  );
};

export default LiveMonitorHUD;
