
import React from 'react';
import type { DailySummary, GameStats } from '../../types';
import { ChartBarIcon, ArrowTrendingUpIcon, BanknotesIcon, CalendarDaysIcon } from '@heroicons/react/24/solid';

interface StatsPanelProps {
  history: DailySummary[];
  stats: GameStats;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ history, stats }) => {
  const last5Days = [...history].reverse().slice(0, 5);
  const totalRevenue = history.reduce((acc, day) => acc + day.revenue, 0);
  const totalProfit = history.reduce((acc, day) => acc + day.profit, 0);
  
  return (
    <div className="space-y-6">
        {/* Header Summary */}
        <div className="bg-slate-800 rounded-2xl p-5 border border-white/5 shadow-lg">
             <div className="flex items-center gap-3 mb-4">
                 <div className="bg-indigo-500/20 p-2 rounded-lg">
                     <BanknotesIcon className="h-6 w-6 text-indigo-400" />
                 </div>
                 <div>
                     <h3 className="text-sm font-black uppercase text-white tracking-widest">Resumen Financiero</h3>
                     <p className="text-xs text-slate-400">Estado global de la empresa</p>
                 </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                 <div className="bg-black/20 p-3 rounded-xl">
                     <p className="text-[10px] text-slate-500 font-bold uppercase">Beneficio Total</p>
                     <p className={`text-xl font-mono-game font-bold ${totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                         ${Math.floor(totalProfit).toLocaleString()}
                     </p>
                 </div>
                 <div className="bg-black/20 p-3 rounded-xl">
                     <p className="text-[10px] text-slate-500 font-bold uppercase">Cashflow Total</p>
                     <p className="text-xl font-mono-game font-bold text-white">
                         ${Math.floor(totalRevenue).toLocaleString()}
                     </p>
                 </div>
             </div>
        </div>

        {/* Recent History */}
        <div>
            <h4 className="text-xs font-black uppercase text-slate-500 mb-3 flex items-center gap-2">
                <CalendarDaysIcon className="h-4 w-4" /> Últimos días
            </h4>
            
            <div className="space-y-2">
                {last5Days.length === 0 && (
                    <div className="text-center py-8 text-slate-600 text-xs uppercase italic border border-dashed border-white/5 rounded-xl">
                        Sin datos financieros aún
                    </div>
                )}
                
                {last5Days.map(day => (
                    <div key={day.day} className="bg-slate-800/50 p-3 rounded-xl border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-black bg-slate-700 px-2 py-1 rounded text-white">Día {day.day}</span>
                            <div className="flex flex-col">
                                <span className="text-[9px] text-slate-400 uppercase">Ingresos</span>
                                <span className="text-xs font-mono-game text-emerald-400">+${Math.floor(day.revenue)}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-right">
                            <div className="flex flex-col">
                                <span className="text-[9px] text-slate-400 uppercase">Gastos</span>
                                <span className="text-xs font-mono-game text-red-400">-${Math.floor(day.expenses)}</span>
                            </div>
                            <div className="w-px h-6 bg-white/10"></div>
                            <div className="flex flex-col w-20">
                                <span className="text-[9px] text-slate-400 uppercase">Neto</span>
                                <span className={`text-sm font-bold font-mono-game ${day.profit >= 0 ? 'text-white' : 'text-red-500'}`}>
                                    {day.profit >= 0 ? '+' : ''}${Math.floor(day.profit)}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
        {/* Simple Chart Visualization (CSS based) */}
        {last5Days.length > 0 && (
            <div className="mt-6">
                <h4 className="text-xs font-black uppercase text-slate-500 mb-3 flex items-center gap-2">
                    <ArrowTrendingUpIcon className="h-4 w-4" /> Tendencia de Beneficios
                </h4>
                <div className="h-32 flex items-end justify-between gap-2 bg-slate-900/50 p-4 rounded-xl border border-white/5">
                    {last5Days.slice().reverse().map(day => {
                        // Normalize height roughly based on max possible value or static scale
                        const maxVal = Math.max(...last5Days.map(d => Math.abs(d.profit)), 1000);
                        const heightPerc = Math.min(100, (Math.abs(day.profit) / maxVal) * 80);
                        const isPositive = day.profit >= 0;
                        
                        return (
                            <div key={day.day} className="flex-1 flex flex-col items-center gap-1 group relative">
                                <div 
                                    className={`w-full rounded-t ${isPositive ? 'bg-emerald-500/50 group-hover:bg-emerald-500' : 'bg-red-500/50 group-hover:bg-red-500'} transition-all`}
                                    style={{ height: `${Math.max(5, heightPerc)}%` }}
                                ></div>
                                <span className="text-[8px] text-slate-500">D{day.day}</span>
                                <div className="absolute -top-8 bg-black px-2 py-1 rounded text-[9px] text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                                    ${Math.floor(day.profit)}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        )}
    </div>
  );
};

export default StatsPanel;
