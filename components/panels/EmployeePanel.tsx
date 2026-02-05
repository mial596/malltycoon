
import React from 'react';
import type { Employee } from '../../types';
import { UserIcon, BoltIcon, RocketLaunchIcon, CurrencyDollarIcon, XMarkIcon, PlusIcon, LockClosedIcon } from '@heroicons/react/24/solid';

interface EmployeePanelProps {
  employees: Employee[];
  money: number;
  autoRestockEnabled: boolean;
  homeDeliveryUnlocked: boolean;
  onHire: (employeeId: string) => void;
  onFire: (employeeId: string) => void;
  onToggleAutoRestock: () => void;
}

const EmployeeCard: React.FC<{ 
    employee: Employee; 
    onHire: () => void; 
    onFire: () => void; 
    canAfford: boolean;
    autoRestockEnabled?: boolean;
    onToggleAutoRestock?: () => void;
}> = ({ employee, onHire, onFire, canAfford, autoRestockEnabled, onToggleAutoRestock }) => {
    const isDelivery = employee.type === 'delivery';

    return (
        <div className={`p-4 rounded-3xl border transition-all ${employee.hired ? 'bg-slate-800/60 border-emerald-500/20 shadow-lg' : 'bg-black/20 border-white/5 opacity-80'}`}>
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${isDelivery ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                        {isDelivery ? <RocketLaunchIcon className="h-6 w-6" /> : <UserIcon className="h-6 w-6" />}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h4 className="font-black text-white uppercase text-sm tracking-tight">{employee.name}</h4>
                            <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${isDelivery ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                {isDelivery ? 'Reparto' : 'Interno'}
                            </span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">{employee.description}</p>
                        
                        <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1">
                                <CurrencyDollarIcon className="h-3 w-3 text-emerald-500" />
                                <span className="text-[10px] font-mono-game text-white">${employee.wage}</span>
                                <span className="text-[8px] text-slate-600 font-black uppercase">/día</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <BoltIcon className="h-3 w-3 text-yellow-500" />
                                <span className="text-[10px] font-mono-game text-white">x{employee.efficiency}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="flex-shrink-0">
                    {employee.hired ? (
                        <button
                            onClick={onFire}
                            className="bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white p-3 rounded-2xl transition-all active:scale-95 border border-red-500/20"
                        >
                            <XMarkIcon className="h-5 w-5" />
                        </button>
                    ) : (
                        <button
                            onClick={onHire}
                            disabled={!canAfford}
                            className="bg-emerald-600 text-white hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 p-3 rounded-2xl transition-all active:scale-95 shadow-xl shadow-emerald-900/20"
                        >
                            <PlusIcon className="h-5 w-5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Manager Controls */}
            {employee.id === 'manager1' && employee.hired && onToggleAutoRestock && (
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Auto-Restock de Carla</span>
                    <button 
                        onClick={onToggleAutoRestock}
                        className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors ${autoRestockEnabled ? 'bg-emerald-500' : 'bg-slate-700'}`}
                    >
                        <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${autoRestockEnabled ? 'translate-x-5.5' : 'translate-x-1'}`} />
                    </button>
                </div>
            )}
        </div>
    );
};

const EmployeePanel: React.FC<EmployeePanelProps> = ({ employees, money, onHire, onFire, autoRestockEnabled, onToggleAutoRestock, homeDeliveryUnlocked }) => {
  const internalStaff = employees.filter(e => e.type !== 'delivery');
  const deliveryStaff = employees.filter(e => e.type === 'delivery');

  return (
    <div className="space-y-6">
        {/* Personal Interno */}
        <section className="space-y-3">
            <header className="flex items-center gap-3 border-b border-white/5 pb-2">
                <UserIcon className="h-5 w-5 text-emerald-400" />
                <h3 className="text-xs font-black uppercase text-white tracking-widest">Personal de Tienda</h3>
            </header>
            
            <div className="space-y-3">
                {internalStaff.map((employee) => (
                    <EmployeeCard 
                        key={employee.id} 
                        employee={employee}
                        onHire={() => onHire(employee.id)}
                        onFire={() => onFire(employee.id)}
                        canAfford={money >= employee.wage}
                        autoRestockEnabled={employee.id === 'manager1' ? autoRestockEnabled : undefined}
                        onToggleAutoRestock={employee.id === 'manager1' ? onToggleAutoRestock : undefined}
                    />
                ))}
            </div>
        </section>

        {/* Personal de Reparto */}
        <section className="space-y-3">
            <header className="flex items-center gap-3 border-b border-white/5 pb-2">
                <RocketLaunchIcon className="h-5 w-5 text-blue-400" />
                <h3 className="text-xs font-black uppercase text-white tracking-widest">Flota de Reparto</h3>
            </header>

            {!homeDeliveryUnlocked ? (
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 text-center">
                    <div className="bg-slate-800 inline-block p-3 rounded-full mb-3">
                        <LockClosedIcon className="h-6 w-6 text-slate-500" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">División Cerrada</h4>
                    <p className="text-xs text-slate-500 mb-4 px-4">
                        Desbloquea la mejora <span className="text-emerald-400">"App de Reparto"</span> para contratar repartidores y expandir tu negocio a la ciudad.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {deliveryStaff.map((employee) => (
                        <EmployeeCard 
                            key={employee.id} 
                            employee={employee}
                            onHire={() => onHire(employee.id)}
                            onFire={() => onFire(employee.id)}
                            canAfford={money >= employee.wage}
                        />
                    ))}
                </div>
            )}
        </section>
    </div>
  );
};

export default EmployeePanel;
