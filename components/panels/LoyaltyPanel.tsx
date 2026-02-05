
import React from 'react';
import { LOYALTY_LEVELS } from '../../constants';
import { StarIcon } from '@heroicons/react/24/solid';

interface LoyaltyPanelProps {
    loyaltyPoints: number;
    loyaltyLevel: {
        level: number;
        points: number;
        name: string;
        bonus: number;
    };
}

const LoyaltyPanel: React.FC<LoyaltyPanelProps> = ({ loyaltyPoints, loyaltyLevel }) => {
    const nextLevel = LOYALTY_LEVELS.find(l => l.level === loyaltyLevel.level + 1);

    const progress = nextLevel
        ? ((loyaltyPoints - loyaltyLevel.points) / (nextLevel.points - loyaltyLevel.points)) * 100
        : 100;

    return (
        <div className="space-y-4 p-4 bg-slate-700/30 rounded-lg">
            <h3 className="text-lg font-semibold text-slate-300 border-b border-slate-600 pb-2">Customer Loyalty Program</h3>
            
            <div className="text-center bg-slate-900/50 p-4 rounded-lg">
                <div className="flex items-center justify-center space-x-2">
                    <StarIcon className="h-8 w-8 text-yellow-400" />
                    <h4 className="text-2xl font-bold text-yellow-300">{loyaltyLevel.name}</h4>
                </div>
                <p className="text-sm text-slate-400 mt-1">Loyalty Level {loyaltyLevel.level}</p>
                <p className="mt-2 text-emerald-400 font-semibold">Current Bonus: +{(loyaltyLevel.bonus * 100).toFixed(0)}% Buy Chance</p>
            </div>
            
            <div>
                <div className="flex justify-between items-end text-sm mb-1">
                    <span className="text-slate-400">Total Points: <span className="font-bold text-white">{loyaltyPoints}</span></span>
                    {nextLevel && <span className="text-slate-400">Next Level: {nextLevel.points} pts</span>}
                </div>
                <div className="w-full bg-slate-600 rounded-full h-4 relative overflow-hidden">
                    <div 
                        className="bg-yellow-500 h-4 rounded-full transition-all duration-300" 
                        style={{ width: `${progress}%` }}
                    ></div>
                     <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-black">
                        {nextLevel ? `${loyaltyPoints} / ${nextLevel.points}` : 'Max Level!'}
                    </span>
                </div>
            </div>

            <div className="text-xs text-slate-500 text-center pt-4">
                Customers award loyalty points for each purchase. Higher loyalty levels make them more likely to buy products!
            </div>
        </div>
    );
};

export default LoyaltyPanel;
