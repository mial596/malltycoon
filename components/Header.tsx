
import React from 'react';
import type { GameStats, GameState, StoreTheme } from '../types';
import { PlayIcon, SunIcon, LockOpenIcon, LockClosedIcon, CurrencyDollarIcon, Cog6ToothIcon, ClockIcon, TvIcon, UserGroupIcon, ComputerDesktopIcon, WindowIcon } from '@heroicons/react/24/solid';

interface HeaderProps {
  stats: GameStats;
  gameState: GameState;
  gameSpeed: number;
  storeName: string;
  activeTheme: StoreTheme;
  isPiPActive: boolean;
  onStartDay: (autoOpen?: boolean) => void;
  onSetGameSpeed: (speed: number) => void;
  onTogglePiP: () => void;
  onToggleStoreOpen: () => void;
  onOpenSettings: () => void;
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; isMoney?: boolean }> = ({ title, value, icon, isMoney }) => (
  <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-lg sm:rounded-xl px-1.5 sm:px-3 py-1 sm:py-1.5 flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
    <div className="bg-white/5 p-0.5 sm:p-1 rounded text-slate-400">{icon}</div>
    <div className="min-w-0">
      <p className="hidden sm:block text-[7px] sm:text-[8px] font-black uppercase tracking-widest text-slate-500 leading-none mb-1">{title}</p>
      <p className={`text-[10px] sm:text-base font-mono-game leading-none truncate ${isMoney ? 'text-emerald-400' : 'text-white'}`}>{value}</p>
    </div>
  </div>
);

const Header: React.FC<HeaderProps> = ({ stats, gameState, gameSpeed, storeName, activeTheme, isPiPActive, onStartDay, onSetGameSpeed, onTogglePiP, onToggleStoreOpen, onOpenSettings }) => {
  const timeLeft = Math.max(0, Math.floor((100 - stats.dayProgress) * 0.45));
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  return (
    <header className="bg-slate-950/80 backdrop-blur-2xl border-b border-white/5 py-1.5 sm:py-4 z-50 px-2 sm:px-6 relative">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-1 sm:gap-6">
        
        {/* Brand & Settings */}
        <div className="flex items-center space-x-1 sm:space-x-4">
          <div className={`hidden sm:block w-1.5 h-8 rounded-full ${activeTheme.primary}`}></div>
          <button 
            onClick={onOpenSettings}
            className="p-1.5 sm:p-2.5 bg-white/5 hover:bg-white/10 rounded-lg sm:rounded-xl transition-all text-slate-400 hover:text-white border border-white/5"
            title="Configuración"
          >
            <Cog6ToothIcon className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          
          {/* Botón PiP (Solo Desktop) */}
          <button 
            onClick={onTogglePiP}
            className={`hidden sm:flex p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl transition-all border border-white/5 ${isPiPActive ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/50' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}
            title={isPiPActive ? "Cerrar Mini-Ventana" : "Abrir Modo Segundo Plano"}
          >
            {isPiPActive ? <WindowIcon className="h-4 w-4 sm:h-5 sm:w-5" /> : <ComputerDesktopIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
          
          {/* Selector de Velocidad */}
          {gameState === 'IN_PROGRESS' && (
            <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/5">
              {[1, 2, 4, 8].map(speed => (
                <button
                  key={speed}
                  onClick={() => onSetGameSpeed(speed)}
                  className={`px-1.5 py-1 rounded text-[10px] font-black transition-all ${gameSpeed === speed ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-900/40' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {speed}X
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Main Stats Area */}
        <div className="flex flex-1 items-center justify-center space-x-1 sm:space-x-4 px-1 min-w-0">
          <StatCard title="FONDOS" value={`$${Math.floor(stats.money).toLocaleString()}`} icon={<CurrencyDollarIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />} isMoney />
          
          {gameState === 'IN_PROGRESS' && (
             <div className="flex flex-col items-center justify-center bg-black/40 px-2 sm:px-4 py-1 rounded-lg sm:rounded-2xl border border-indigo-500/20 shadow-inner min-w-[50px] sm:min-w-[80px]">
                <div className="flex items-center gap-1">
                   <ClockIcon className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${stats.isMallOpen ? 'text-indigo-400 animate-pulse' : 'text-slate-500'}`} />
                   <span className="hidden sm:inline text-[8px] font-black uppercase text-slate-500 tracking-widest">Hora</span>
                </div>
                <span className="text-xs sm:text-lg font-mono-game text-white leading-none">{timeLeft}h</span>
             </div>
          )}

          <StatCard title="VISITAS" value={stats.visitorsToday} icon={<UserGroupIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />} />
          <StatCard title="DÍA" value={stats.day} icon={<SunIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />} />
        </div>

        {/* Action Button Area */}
        <div className="flex-shrink-0">
          {gameState !== 'IN_PROGRESS' ? (
            <button
              onClick={() => onStartDay(true)}
              className={`flex items-center space-x-1 sm:space-x-2 ${activeTheme.primary} text-white font-black px-2 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-2xl transition-all shadow-lg active:scale-95 text-[9px] sm:text-xs uppercase tracking-widest`}
            >
              <PlayIcon className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="whitespace-nowrap">Prox. Día</span>
            </button>
          ) : (
            <button
              onClick={onToggleStoreOpen}
              className={`flex items-center space-x-1 sm:space-x-2 ${stats.isMallOpen ? 'bg-red-600' : 'bg-emerald-600'} text-white font-black px-2 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-2xl transition-all shadow-lg active:scale-95 text-[9px] sm:text-xs uppercase tracking-widest border border-white/10`}
            >
              {stats.isMallOpen ? <LockClosedIcon className="h-3 w-3 sm:h-4 sm:w-4" /> : <LockOpenIcon className="h-3 w-3 sm:h-4 sm:w-4" />}
              <span>{stats.isMallOpen ? 'Cerrar' : 'Abrir'}</span>
            </button>
          )}
        </div>
      </div>
      
      {/* Barra de progreso visual */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] sm:h-[4px] bg-slate-900">
          <div 
              className={`h-full bg-gradient-to-r from-indigo-600 via-purple-400 to-indigo-600 transition-all duration-300 ease-linear shadow-[0_0_10px_rgba(99,102,241,0.4)]`}
              style={{ width: `${stats.dayProgress}%` }}
          />
      </div>
    </header>
  );
};

export default Header;
