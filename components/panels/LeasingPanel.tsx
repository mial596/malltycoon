
import React, { useState } from 'react';
import type { MallSpace, ActiveTenant, TenantCandidate, LeaseType } from '../../types';
import { LockClosedIcon, CheckBadgeIcon, CurrencyDollarIcon, XMarkIcon, MegaphoneIcon, HeartIcon } from '@heroicons/react/24/solid';

interface LeasingPanelProps {
  spaces: MallSpace[];
  tenants: ActiveTenant[];
  candidates: TenantCandidate[];
  money: number;
  onUnlockSpace: (id: string) => void;
  onSignLease: (spaceId: string, candidateId: string, type: LeaseType, value: number) => void;
  onEvict: (tenantId: string) => void;
  onUpdateRent: (tenantId: string, rent: number) => void;
  onRunPromo: (tenantId: string) => void;
  onToggleLoyalty: (tenantId: string) => void;
}

const LeasingPanel: React.FC<LeasingPanelProps> = ({ spaces, tenants, candidates, money, onUnlockSpace, onSignLease, onEvict, onUpdateRent, onRunPromo, onToggleLoyalty }) => {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  // Contract Form State
  const [contractType, setContractType] = useState<LeaseType>('fixed');
  const [contractValue, setContractValue] = useState<number>(500);

  const selectedSpace = spaces.find(s => s.id === selectedSpaceId);
  const currentTenant = tenants.find(t => t.spaceId === selectedSpaceId);

  // Helper to set defaults when switching types
  const handleTypeChange = (type: LeaseType) => {
      setContractType(type);
      if (type === 'fixed') setContractValue(500);
      if (type === 'revenue_share') setContractValue(15); // 15%
      if (type === 'traffic') setContractValue(2); // $2 per visitor
      if (type === 'popup') setContractValue(2000); // High rent, short term
  };

  return (
    <div className="h-full flex flex-col gap-4">
        {/* Lista de Espacios */}
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-white/10">
            {spaces.map(space => {
                const isOccupied = tenants.some(t => t.spaceId === space.id);
                return (
                    <button
                        key={space.id}
                        onClick={() => { setSelectedSpaceId(space.id); handleTypeChange('fixed'); }}
                        className={`flex-shrink-0 p-3 rounded-xl border min-w-[100px] flex flex-col gap-1 transition-all ${
                            selectedSpaceId === space.id 
                            ? 'bg-blue-600 border-blue-400' 
                            : 'bg-slate-800 border-white/5 hover:bg-slate-700'
                        }`}
                    >
                        <span className="text-[10px] font-black uppercase text-slate-300">{space.name}</span>
                        {!space.unlocked ? <LockClosedIcon className="h-4 w-4 text-slate-500 mx-auto" /> : 
                         isOccupied ? <CheckBadgeIcon className="h-4 w-4 text-emerald-400 mx-auto" /> :
                         <span className="text-[9px] text-yellow-500 uppercase font-bold text-center">Vacío</span>}
                    </button>
                )
            })}
        </div>

        {/* Detalles del Espacio Seleccionado */}
        {selectedSpace ? (
            <div className="flex-1 bg-slate-900/50 rounded-2xl p-4 border border-white/5 overflow-y-auto custom-scrollbar">
                <header className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-black text-white">{selectedSpace.name}</h3>
                        <p className="text-xs text-slate-400 uppercase font-bold">Tamaño: {selectedSpace.size}</p>
                    </div>
                    {!selectedSpace.unlocked && (
                        <button 
                            onClick={() => onUnlockSpace(selectedSpace.id)}
                            disabled={money < selectedSpace.cost}
                            className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 text-white px-4 py-2 rounded-lg text-xs font-black uppercase"
                        >
                            Construir (${selectedSpace.cost})
                        </button>
                    )}
                </header>

                {selectedSpace.unlocked && (
                    <>
                        {currentTenant ? (
                            // GESTIÓN DE INQUILINO ACTUAL
                            <div className="bg-slate-800 p-4 rounded-xl border border-emerald-500/20 space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="text-4xl">{currentTenant.icon}</div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg flex items-center gap-2">
                                            {currentTenant.name}
                                            {currentTenant.inLoyaltyProgram && <HeartIcon className="h-4 w-4 text-pink-500" />}
                                        </h4>
                                        <div className="flex gap-2 text-xs">
                                            <span className="bg-slate-700 px-2 py-0.5 rounded text-slate-300 capitalize">{currentTenant.contractType.replace('_', ' ')}</span>
                                            {currentTenant.contractType === 'popup' && <span className="bg-red-900/50 text-red-300 px-2 py-0.5 rounded">{currentTenant.daysRemaining}d Restantes</span>}
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="bg-black/20 p-2 rounded">
                                        <p className="text-[9px] text-slate-500 uppercase">Felicidad</p>
                                        <div className="w-full h-1.5 bg-slate-700 rounded-full mt-1">
                                            <div className={`h-full rounded-full ${currentTenant.satisfaction > 50 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{width: `${currentTenant.satisfaction}%`}}></div>
                                        </div>
                                    </div>
                                    <div className="bg-black/20 p-2 rounded">
                                        <p className="text-[9px] text-slate-500 uppercase">Valor Contrato</p>
                                        <p className="text-sm font-mono-game text-white">
                                            {currentTenant.contractType === 'fixed' || currentTenant.contractType === 'popup' ? `$${currentTenant.rentValue}` : 
                                             currentTenant.contractType === 'revenue_share' ? `${currentTenant.rentValue}% Ventas` : `$${currentTenant.rentValue}/Visita`}
                                        </p>
                                    </div>
                                </div>

                                {/* Acciones Avanzadas */}
                                <div className="grid grid-cols-2 gap-2">
                                    <button 
                                        onClick={() => onRunPromo(currentTenant.id)}
                                        disabled={money < 500}
                                        className="bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 text-white p-2 rounded-lg flex flex-col items-center gap-1 text-[10px] font-bold uppercase"
                                    >
                                        <MegaphoneIcon className="h-4 w-4" />
                                        Promo ($500)
                                    </button>
                                    <button 
                                        onClick={() => onToggleLoyalty(currentTenant.id)}
                                        disabled={currentTenant.inLoyaltyProgram || money < 1000}
                                        className={`${currentTenant.inLoyaltyProgram ? 'bg-pink-600/50' : 'bg-pink-600 hover:bg-pink-500'} disabled:bg-slate-700 text-white p-2 rounded-lg flex flex-col items-center gap-1 text-[10px] font-bold uppercase`}
                                    >
                                        <HeartIcon className="h-4 w-4" />
                                        Fidelizar ($1k)
                                    </button>
                                </div>

                                <button 
                                    onClick={() => onEvict(currentTenant.id)}
                                    className="w-full bg-red-900/30 hover:bg-red-900/50 text-red-400 text-xs font-bold py-2 rounded-lg border border-red-900/50"
                                >
                                    Rescindir Contrato
                                </button>
                            </div>
                        ) : (
                            // OFERTA A NUEVOS INQUILINOS
                            <div className="space-y-3">
                                {/* Selector de Tipo de Contrato */}
                                <div className="flex gap-1 bg-black/20 p-1 rounded-lg mb-2">
                                    {(['fixed', 'revenue_share', 'traffic', 'popup'] as LeaseType[]).map(type => (
                                        <button
                                            key={type}
                                            onClick={() => handleTypeChange(type)}
                                            className={`flex-1 py-1.5 rounded text-[9px] font-black uppercase transition-all ${contractType === type ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                                        >
                                            {type === 'fixed' ? 'Fijo' : type === 'revenue_share' ? '% Share' : type === 'traffic' ? 'Tráfico' : 'Pop-Up'}
                                        </button>
                                    ))}
                                </div>
                                
                                {/* Configuración del Valor */}
                                <div className="flex items-center justify-between bg-slate-800 p-2 rounded-lg mb-4 border border-white/5">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                                        {contractType === 'fixed' ? 'Alquiler Diario ($)' : 
                                         contractType === 'revenue_share' ? 'Porcentaje Ventas (%)' : 
                                         contractType === 'traffic' ? 'Pago por Visita ($)' : 'Alquiler Pop-Up ($)'}
                                    </span>
                                    <input 
                                        type="number" 
                                        value={contractValue}
                                        onChange={(e) => setContractValue(Number(e.target.value))}
                                        className="w-20 bg-slate-900 border border-slate-700 rounded text-sm text-right px-2 font-mono-game text-white"
                                    />
                                </div>

                                <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest mb-2">Candidatos Disponibles</h4>
                                {candidates.filter(c => (c.minSize === 'small' || (c.minSize === 'medium' && selectedSpace.size !== 'small') || (c.minSize === 'large' && selectedSpace.size === 'large'))).map(candidate => {
                                    // Simple validation logic
                                    let isViable = true;
                                    if (contractType === 'fixed' && contractValue > candidate.wallet) isViable = false;
                                    if (contractType === 'revenue_share' && contractValue > 30) isViable = false; // Max share cap
                                    if (contractType === 'traffic' && contractValue > 5) isViable = false;

                                    return (
                                        <div key={candidate.id} className="bg-slate-800 p-3 rounded-xl border border-white/5 flex flex-col gap-2">
                                            <div className="flex justify-between">
                                                <div className="flex gap-2">
                                                    <span className="text-2xl">{candidate.icon}</span>
                                                    <div>
                                                        <p className="font-bold text-white text-sm">{candidate.name}</p>
                                                        <p className="text-[10px] text-slate-400">{candidate.description}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <button 
                                                onClick={() => onSignLease(selectedSpace.id, candidate.id, contractType, contractValue)}
                                                disabled={!isViable}
                                                className={`w-full py-2 rounded-lg text-[10px] font-black uppercase transition-all ${!isViable ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-500'}`}
                                            >
                                                {!isViable ? 'Oferta Rechazada' : 'Firmar Contrato'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </>
                )}
            </div>
        ) : (
            <div className="flex-1 flex items-center justify-center text-slate-500 text-xs uppercase font-bold">
                Selecciona un local arriba
            </div>
        )}
    </div>
  );
};

export default LeasingPanel;
