import React from 'react';
import type { License } from '../../types';
import { LockClosedIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

interface LicensePanelProps {
  licenses: License[];
  money: number;
  onBuyLicense: (id: string) => void;
}

const LicensePanel: React.FC<LicensePanelProps> = ({ licenses, money, onBuyLicense }) => {
  return (
    <div className="space-y-3 h-[60vh] lg:h-[calc(100vh-280px)] overflow-y-auto pr-2 custom-scrollbar">
      <h3 className="text-lg font-bold text-slate-300 mb-2">Expansion Licenses</h3>
      {licenses.map((license) => (
        <div key={license.id} className={`p-4 rounded-lg border ${license.unlocked ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-slate-700/40 border-slate-600'}`}>
          <div className="flex justify-between items-start">
            <div className="flex-grow">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white">{license.name}</h4>
                {license.unlocked && <CheckCircleIcon className="h-5 w-5 text-emerald-400" />}
              </div>
              <p className="text-sm text-slate-400">{license.description}</p>
              <div className="flex gap-1 mt-2">
                {license.products.map((p, i) => (
                    <span key={i} className="bg-slate-800 p-1 rounded text-lg">{p}</span>
                ))}
              </div>
            </div>
            {!license.unlocked && (
                <button
                    onClick={() => onBuyLicense(license.id)}
                    disabled={money < license.cost}
                    className="ml-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 text-white font-bold py-2 px-4 rounded text-sm transition-colors active:scale-95"
                >
                    Buy ${license.cost}
                </button>
            )}
          </div>
          {!license.unlocked && money < license.cost && (
              <p className="text-[10px] text-red-400 mt-2">Need ${license.cost - money} more</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default LicensePanel;