
import React, { useState } from 'react';
import type { StoreTheme } from '../../types';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

interface StorePanelProps {
    storeName: string;
    themes: StoreTheme[];
    activeThemeId: string;
    money: number;
    onSetName: (name: string) => void;
    onBuyTheme: (themeId: string) => void;
    onSetTheme: (themeId: string) => void;
}

const StorePanel: React.FC<StorePanelProps> = ({ storeName, themes, activeThemeId, money, onSetName, onBuyTheme, onSetTheme }) => {
    const [name, setName] = useState(storeName);
    
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }
    
    const handleNameBlur = () => {
        onSetName(name);
    }
    
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-slate-300">Store Name</h3>
                <input
                    type="text"
                    value={name}
                    onChange={handleNameChange}
                    onBlur={handleNameBlur}
                    maxLength={25}
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 mt-2 text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Enter your store name"
                />
            </div>
            
            <div>
                 <h3 className="text-lg font-semibold text-slate-300">UI Themes</h3>
                 <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {themes.map((theme) => (
                        <div key={theme.id} className="bg-slate-700/50 p-3 rounded-lg flex items-center justify-between">
                            <div>
                                <p className="font-semibold">{theme.name}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                    <div className={`w-5 h-5 rounded-full ${theme.primary}`}></div>
                                    <div className={`w-5 h-5 rounded-full ${theme.text.replace('text-', 'bg-')}`}></div>
                                </div>
                            </div>

                            {theme.purchased ? (
                                <button
                                    onClick={() => onSetTheme(theme.id)}
                                    disabled={activeThemeId === theme.id}
                                    className="bg-slate-600 text-white px-3 py-1 rounded-md text-sm font-semibold disabled:bg-emerald-700 disabled:cursor-default flex items-center space-x-2"
                                >
                                    {activeThemeId === theme.id && <CheckCircleIcon className="h-5 w-5" />}
                                    <span>{activeThemeId === theme.id ? 'Active' : 'Select'}</span>
                                </button>
                            ) : (
                                <button
                                    onClick={() => onBuyTheme(theme.id)}
                                    disabled={money < theme.cost}
                                    className="bg-purple-600 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-purple-500 disabled:bg-slate-500 disabled:cursor-not-allowed"
                                >
                                    Buy (${theme.cost})
                                </button>
                            )}
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
}

export default StorePanel;
