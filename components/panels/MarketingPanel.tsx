
import React from 'react';
import type { MarketingCampaign, AdSpot } from '../../types';
import { MegaphoneIcon, ClockIcon, TvIcon, LockClosedIcon } from '@heroicons/react/24/solid';

interface MarketingPanelProps {
  campaigns: MarketingCampaign[];
  adSpots?: AdSpot[];
  money: number;
  onStartCampaign: (id: string) => void;
  onUnlockAdSpot?: (id: string) => void;
}

const MarketingPanel: React.FC<MarketingPanelProps> = ({ campaigns, adSpots = [], money, onStartCampaign, onUnlockAdSpot }) => {
  return (
    <div className="space-y-6">
        <div className="bg-purple-900/20 border border-purple-500/30 p-4 rounded-2xl flex items-center gap-4">
            <MegaphoneIcon className="h-8 w-8 text-purple-400" />
            <div>
                <h3 className="text-sm font-black text-purple-200 uppercase">Departamento de Marketing</h3>
                <p className="text-xs text-purple-300">Impulsa el tráfico y gestiona los espacios publicitarios del centro.</p>
            </div>
        </div>

        {/* Campañas Activas */}
        <div>
            <h4 className="text-xs font-black uppercase text-slate-500 mb-2">Campañas de Tráfico</h4>
            <div className="grid grid-cols-1 gap-3">
                {campaigns.map(campaign => (
                    <div key={campaign.id} className={`p-4 rounded-xl border transition-all ${campaign.active ? 'bg-emerald-900/20 border-emerald-500' : 'bg-slate-800 border-white/5'}`}>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-bold text-white">{campaign.name}</h4>
                                <p className="text-xs text-slate-400">{campaign.description}</p>
                            </div>
                            <div className="text-right">
                                {campaign.active ? (
                                    <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-full animate-pulse">ACTIVA ({campaign.daysLeft}d)</span>
                                ) : (
                                    <span className="text-xs font-mono-game text-yellow-400 font-bold">${campaign.cost}</span>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-3 bg-black/20 p-2 rounded-lg">
                            <div className="flex gap-4 text-[10px] text-slate-400 font-bold uppercase">
                                <span className="flex items-center gap-1"><ClockIcon className="h-3 w-3" /> {campaign.duration} Días</span>
                                <span className="text-emerald-400">x{campaign.impactMultiplier} Visitas</span>
                            </div>
                            {!campaign.active && (
                                <button 
                                    onClick={() => onStartCampaign(campaign.id)}
                                    disabled={money < campaign.cost}
                                    className="bg-white text-black hover:bg-emerald-400 font-black text-[10px] px-4 py-1.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    LANZAR
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Ad Spots (Ingresos Pasivos) */}
        {onUnlockAdSpot && (
            <div>
                <h4 className="text-xs font-black uppercase text-slate-500 mb-2 flex items-center gap-2">
                    <TvIcon className="h-4 w-4" /> Espacios Publicitarios (Ingresos Pasivos)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {adSpots.map(spot => (
                        <div key={spot.id} className={`p-3 rounded-xl border ${spot.unlocked ? 'bg-indigo-900/20 border-indigo-500/50' : 'bg-slate-800/50 border-white/5 opacity-70'}`}>
                            <div className="flex justify-between items-start">
                                <h5 className="font-bold text-white text-sm">{spot.name}</h5>
                                {spot.unlocked && <span className="text-[9px] bg-indigo-500 text-white px-1.5 rounded uppercase font-bold">Activo</span>}
                            </div>
                            <p className="text-[10px] text-slate-400 mb-2">{spot.description}</p>
                            
                            <div className="bg-black/20 p-2 rounded text-[10px] space-y-1 mb-2">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Ingreso/Visita:</span>
                                    <span className="text-emerald-400 font-mono-game">${spot.revenuePerVisitor}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Bonus Tráfico:</span>
                                    <span className="text-yellow-400 font-mono-game">+{(spot.trafficBonus - 1) * 100}%</span>
                                </div>
                            </div>

                            {!spot.unlocked && (
                                <button 
                                    onClick={() => onUnlockAdSpot(spot.id)}
                                    disabled={money < spot.cost}
                                    className="w-full bg-slate-700 hover:bg-indigo-600 disabled:opacity-50 text-white text-[10px] font-black py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <LockClosedIcon className="h-3 w-3" />
                                    Instalar (${spot.cost})
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
};

export default MarketingPanel;
