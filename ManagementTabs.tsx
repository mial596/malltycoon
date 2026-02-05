
import React from 'react';
import type { ManagementTab, StoreTheme } from './types';
import { KeyIcon, MegaphoneIcon, SparklesIcon, ChartBarIcon } from '@heroicons/react/24/outline';

interface ManagementTabsProps {
  activeTab: ManagementTab;
  activeTheme: StoreTheme;
  setActiveTab: (tab: ManagementTab) => void;
}

const tabs: { id: ManagementTab; name: string; icon: React.ElementType }[] = [
  { id: 'leasing', name: 'Alquileres', icon: KeyIcon },
  { id: 'marketing', name: 'Marketing', icon: MegaphoneIcon },
  { id: 'decoration', name: 'Decoración', icon: SparklesIcon },
  { id: 'stats', name: 'Finanzas', icon: ChartBarIcon },
];

const ManagementTabs: React.FC<ManagementTabsProps> = ({ activeTab, setActiveTab, activeTheme }) => {
  return (
    <div className="flex bg-slate-950/20 border-b border-white/5 overflow-x-auto no-scrollbar p-1.5 gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 flex flex-col items-center justify-center gap-1 px-3 py-2.5 transition-all min-w-[75px] rounded-xl ${
            activeTab === tab.id
              ? `${activeTheme.primary} text-white shadow-lg`
              : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
          }`}
        >
          <tab.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${activeTab === tab.id ? 'animate-pulse' : ''}`} />
          <span className="text-[9px] font-black uppercase tracking-tighter whitespace-nowrap">{tab.name}</span>
        </button>
      ))}
    </div>
  );
};

export default ManagementTabs;
