
import React from 'react';
import type { DeliveryZone, Employee } from '../../types';
import { MapIcon, RocketLaunchIcon, UserIcon, LockClosedIcon, CheckCircleIcon, PlusIcon } from '@heroicons/react/24/solid';

interface DeliveryPanelProps {
    zones: DeliveryZone[];
    employees: Employee[];
    money: number;
    homeDeliveryLevel: number;
    onUnlockZone: (id: string) => void;
    onAssignRider: (eid: string, zid: string) => void;
}

const DeliveryPanel: React.FC<DeliveryPanelProps> = ({ zones, employees, money, homeDeliveryLevel, onUnlockZone, onAssignRider }) => {
    const deliveryUnlocked = homeDeliveryLevel > 0;
    const hiredRiders = employees.filter(e => e.hired && e.type === 'delivery');

    if (!deliveryUnlocked) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-4">
                <div className="bg-slate-800 p-6 rounded-full">
                    <RocketLaunchIcon className="h-12 w-12 text-slate-600" />
                </div>
                <h3 className="text-xl font-black uppercase text-white">Logística Bloqueada</h3>
                <p className="text-sm text-slate-500 max-w-xs">
                    Debes comprar la mejora de <span className="text-emerald-400">"App de Reparto"</span> en la pestaña de Mejoras para empezar a recibir pedidos online.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <header className="flex items-center gap-3 border-b border-white/5 pb-4">
                <MapIcon className="h-6 w-6 text-emerald-400" />
                <div>
                    <h3 className="text-sm font-black uppercase text-white tracking-widest">Zonas de Ciudad</h3>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Asigna repartidores para dar servicio</p>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-4">
                {zones.map((zone) => {
                    const ridersInZone = hiredRiders.filter(r => r.assignedZone === zone.id);
                    const isUnlocked = zone.unlocked;

                    return (
                        <div key={zone.id} className={`p-4 rounded-3xl border transition-all ${isUnlocked ? 'bg-slate-800/40 border-white/10' : 'bg-black/40 border-slate-800 opacity-60'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="font-black text-white uppercase text-sm flex items-center gap-2">
                                        {zone.name}
                                        {isUnlocked && <CheckCircleIcon className="h-4 w-4 text-emerald-400" />}
                                    </h4>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">{zone.description}</p>
                                </div>
                                {!isUnlocked && (
                                    <button 
                                        onClick={() => onUnlockZone(zone.id)}
                                        disabled={money < zone.cost}
                                        className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 text-white font-black text-[10px] px-4 py-2 rounded-xl transition-all"
                                    >
                                        Desbloquear (${zone.cost})
                                    </button>
                                )}
                            </div>

                            {isUnlocked && (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                                        <span>Repartidores asignados</span>
                                        <span className={ridersInZone.length > 0 ? 'text-emerald-400' : 'text-red-500'}>
                                            {ridersInZone.length > 0 ? `${ridersInZone.length} Activos` : 'Sin servicio'}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {hiredRiders.map(rider => (
                                            <button
                                                key={rider.id}
                                                onClick={() => onAssignRider(rider.id, zone.id)}
                                                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase transition-all border ${
                                                    rider.assignedZone === zone.id 
                                                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                                                    : 'bg-slate-900 border-white/5 text-slate-500 hover:border-white/20'
                                                }`}
                                            >
                                                <UserIcon className="h-3 w-3" />
                                                {rider.name}
                                            </button>
                                        ))}
                                        {hiredRiders.length === 0 && (
                                            <p className="text-[9px] text-slate-600 uppercase italic">Contrata repartidores en la pestaña Staff</p>
                                        )}
                                    </div>
                                    
                                    {/* Indicador de Demanda de Zona */}
                                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                                        <span className="text-[8px] font-black text-slate-600 uppercase">Demanda Potencial</span>
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <div key={i} className={`h-1.5 w-3 rounded-full ${i < zone.demandMultiplier ? 'bg-emerald-500' : 'bg-slate-800'}`}></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DeliveryPanel;
