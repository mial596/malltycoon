
import React from 'react';
import { PlayIcon, ArrowPathIcon, ArrowDownTrayIcon, BuildingStorefrontIcon } from '@heroicons/react/24/solid';

interface MainMenuProps {
    onNewGame: () => void;
    onContinue: () => void;
    onImport: () => void;
    canContinue: boolean;
}

const MainMenu: React.FC<MainMenuProps> = ({ onNewGame, onContinue, onImport, canContinue }) => {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e293b_0%,#020617_100%)] z-0"></div>
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[128px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600 rounded-full blur-[128px] animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>

            <div className="z-10 text-center space-y-12">
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="inline-block p-4 bg-slate-800/50 rounded-3xl border border-white/5 shadow-2xl mb-4">
                        <BuildingStorefrontIcon className="h-16 w-16 text-emerald-400" />
                    </div>
                    <h1 className="text-6xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 tracking-tighter uppercase font-mono-game drop-shadow-2xl">
                        Mall<br/>Tycoon
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-base font-bold uppercase tracking-[0.3em]">Simulator Pro</p>
                </div>

                <div className="flex flex-col gap-4 w-64 mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                    <button 
                        onClick={onNewGame}
                        className="group relative w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 overflow-hidden"
                    >
                         <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                         <PlayIcon className="h-5 w-5" />
                         <span>Nueva Partida</span>
                    </button>

                    <button 
                        onClick={onContinue}
                        disabled={!canContinue}
                        className={`w-full font-bold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 border ${canContinue ? 'bg-slate-800 hover:bg-slate-700 text-white border-white/10 hover:border-white/20 hover:scale-105 active:scale-95' : 'bg-slate-900 text-slate-600 border-transparent cursor-not-allowed'}`}
                    >
                         <ArrowPathIcon className="h-5 w-5" />
                         <span>Continuar</span>
                    </button>
                    
                    <button 
                        onClick={onImport}
                        className="w-full bg-transparent hover:bg-white/5 text-slate-500 hover:text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm border border-transparent hover:border-white/10"
                    >
                         <ArrowDownTrayIcon className="h-4 w-4" />
                         <span>Importar Código</span>
                    </button>
                </div>

                <div className="text-[10px] text-slate-600 uppercase font-bold tracking-widest mt-12">
                    v1.2.0 • Build 2024
                </div>
            </div>
        </div>
    );
};

export default MainMenu;
