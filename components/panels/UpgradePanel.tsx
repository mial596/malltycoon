
import React from 'react';
import type { Upgrade } from '../../types';

interface UpgradePanelProps {
  upgrades: Upgrade[];
  money: number;
  onBuyUpgrade: (upgradeId: string) => void;
}

const UpgradeCard: React.FC<{ upgrade: Upgrade; onBuy: () => void; canAfford: boolean }> = ({ upgrade, onBuy, canAfford }) => {
    const isMaxLevel = upgrade.level >= upgrade.maxLevel;
    const cost = upgrade.cost(upgrade.level);

    const cardClasses = upgrade.isExpansion 
        ? "bg-yellow-900/30 border border-yellow-600" 
        : "bg-slate-700/50";
    
    const buttonClasses = upgrade.isExpansion
        ? "bg-yellow-600 hover:bg-yellow-500"
        : "bg-purple-600 hover:bg-purple-500";
        
    return (
        <div className={`${cardClasses} p-4 rounded-lg`}>
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold text-lg">{upgrade.name} <span className="text-sm text-emerald-400">Lv. {upgrade.level}</span></h4>
                    <p className="text-sm text-slate-400 mt-1">{upgrade.description}</p>
                </div>
                {!isMaxLevel && (
                    <button
                        onClick={onBuy}
                        disabled={!canAfford}
                        className={`${buttonClasses} text-white px-4 py-2 rounded-md font-semibold disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors whitespace-nowrap`}
                    >
                        {upgrade.isExpansion ? `Expand ($${Math.round(cost)})` : `Buy ($${Math.round(cost)})`}
                    </button>
                )}
                {isMaxLevel && (
                     <div className="bg-emerald-600 text-white px-4 py-2 rounded-md font-semibold text-sm">
                        MAX LEVEL
                    </div>
                )}
            </div>
            
            <div className="mt-3 w-full bg-slate-600 rounded-full h-2.5">
                <div 
                    className={`${upgrade.isExpansion ? 'bg-yellow-500' : 'bg-purple-500'} h-2.5 rounded-full`}
                    style={{ width: `${(upgrade.level / upgrade.maxLevel) * 100}%` }}
                ></div>
            </div>
        </div>
    );
};

const UpgradePanel: React.FC<UpgradePanelProps> = ({ upgrades, money, onBuyUpgrade }) => {
  return (
    <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-300">Store Improvements</h3>
        {upgrades.map((upgrade) => (
            <UpgradeCard
                key={upgrade.id}
                upgrade={upgrade}
                onBuy={() => onBuyUpgrade(upgrade.id)}
                canAfford={money >= upgrade.cost(upgrade.level)}
            />
        ))}
    </div>
  );
};

export default UpgradePanel;
