
import React, { useState, useEffect } from 'react';
import type { DailySummary, StoreTheme } from '../../types';
import Modal from '../ui/Modal';
import { ArrowUpRightIcon, ArrowDownLeftIcon, UserGroupIcon, BanknotesIcon, PresentationChartLineIcon, TvIcon } from '@heroicons/react/24/outline';

interface EndOfDayModalProps {
  summary: DailySummary | null;
  isOpen: boolean;
  onNextDay: (autoOpen?: boolean) => void;
  autoPassEnabled: boolean;
  onToggleAutoPass: () => void;
  activeTheme: StoreTheme;
}

const SummaryRow: React.FC<{ label: string; value: string; icon: React.ReactNode; colorClass?: string }> = ({ label, value, icon, colorClass = 'text-slate-200' }) => (
  <div className="flex justify-between items-center py-3 border-b border-slate-700">
    <div className="flex items-center space-x-3">
      {icon}
      <span className="text-slate-400">{label}</span>
    </div>
    <span className={`font-semibold ${colorClass}`}>{value}</span>
  </div>
);

const EndOfDayModal: React.FC<EndOfDayModalProps> = ({ summary, isOpen, onNextDay, autoPassEnabled, onToggleAutoPass, activeTheme }) => {
  const [countdown, setCountdown] = useState(2); 

  useEffect(() => {
    let timer: number;
    if (isOpen && autoPassEnabled) {
      setCountdown(2);
      timer = window.setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            onNextDay(true); 
            return 2;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen, autoPassEnabled, onNextDay]);

  if (!summary) return null;

  const profitColor = summary.profit >= 0 ? 'text-green-400' : 'text-red-400';
  const profitIconColor = summary.profit >= 0 ? 'text-green-400' : 'text-red-400';

  const expenses = summary.expenses ?? ((summary.cogs || 0) + (summary.wages || 0));
  const visitors = summary.visitors ?? summary.customers ?? 0;
  
  // Calculate Rent only portion for display
  const adRevenue = summary.adRevenue || 0;
  const rentRevenue = summary.revenue - adRevenue;

  return (
    <Modal isOpen={isOpen} title={`Reporte Día ${summary.day}`}>
      <div className="mt-4 space-y-1 text-lg">
        <SummaryRow label="Ingresos Alquiler" value={`+$${rentRevenue.toFixed(2)}`} icon={<ArrowUpRightIcon className="h-6 w-6 text-green-400"/>} colorClass="text-green-400" />
        
        {adRevenue > 0 && (
            <SummaryRow label="Publicidad (Ads)" value={`+$${adRevenue.toFixed(2)}`} icon={<TvIcon className="h-6 w-6 text-indigo-400"/>} colorClass="text-indigo-400" />
        )}
        
        <SummaryRow label="Gastos Operativos" value={`-$${expenses.toFixed(2)}`} icon={<ArrowDownLeftIcon className="h-6 w-6 text-red-400"/>} colorClass="text-red-400" />
        
        <SummaryRow label="Visitantes Totales" value={`${visitors}`} icon={<UserGroupIcon className="h-6 w-6 text-slate-400"/>} />
        
        <div className="!mt-4 pt-3">
            <SummaryRow label="Beneficio Neto" value={`${summary.profit >= 0 ? '+' : ''}$${summary.profit.toFixed(2)}`} icon={<PresentationChartLineIcon className={`h-6 w-6 ${profitIconColor}`}/>} colorClass={profitColor} />
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2 bg-slate-700/50 p-2 rounded-lg cursor-pointer" onClick={onToggleAutoPass}>
          <button 
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${autoPassEnabled ? activeTheme.primary : 'bg-slate-600'}`}
          >
              <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${autoPassEnabled ? 'translate-x-5' : 'translate-x-1'}`} />
          </button>
          <span className="text-xs font-semibold text-slate-300">
              Auto-Paso {autoPassEnabled ? '(ON)' : '(OFF)'}
          </span>
        </div>

        <div className="relative group w-full sm:w-auto">
          {autoPassEnabled && (
            <div className="absolute -top-1 -left-1 -right-1 -bottom-1 rounded-lg bg-emerald-500/20 animate-pulse pointer-events-none"></div>
          )}
          <button
            onClick={() => onNextDay(true)} 
            className={`w-full sm:w-auto ${activeTheme.primary} ${activeTheme.hover} text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 shadow-lg active:animate-button-press relative z-10`}
          >
            {autoPassEnabled ? `Iniciando en ${countdown}s...` : 'Siguiente Día'}
          </button>
        </div>
      </div>

      {autoPassEnabled && isOpen && (
          <div className="mt-4 w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
              <div 
                  className={`${activeTheme.primary} h-1.5 transition-all duration-1000 ease-linear`}
                  style={{ width: `${(countdown / 2) * 100}%` }}
              ></div>
          </div>
      )}
    </Modal>
  );
};

export default EndOfDayModal;
