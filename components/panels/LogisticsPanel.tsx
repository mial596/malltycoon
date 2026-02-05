
import React, { useState, useEffect, useMemo } from 'react';
import type { Delivery, Product, RandomEvent } from '../../types';
import { ShoppingCartIcon, TruckIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

const DeliveryTimer: React.FC<{ arrivalTime: number }> = ({ arrivalTime }) => {
    const calculateRemaining = () => Math.max(0, Math.round((arrivalTime - Date.now()) / 1000));
    const [remaining, setRemaining] = useState(calculateRemaining);
    useEffect(() => {
        const timer = setInterval(() => setRemaining(calculateRemaining()), 1000);
        return () => clearInterval(timer);
    }, [arrivalTime]);
    return <span>{remaining}s</span>;
};

interface LogisticsPanelProps {
    cart: { [key: string]: number };
    deliveries: Delivery[];
    products: Product[];
    money: number;
    activeEvent: RandomEvent | null;
    onUpdateCartItemQuantity: (productId: string, amount: number) => void;
    onRemoveFromCart: (productId: string) => void;
    onClearCart: () => void;
    onPlaceOrder: (isExpedited: boolean) => void;
    onExpediteDelivery: (deliveryId: string) => void;
    onAutoFill: () => void;
}

const LogisticsPanel: React.FC<LogisticsPanelProps> = ({ cart, deliveries, products, money, activeEvent, onUpdateCartItemQuantity, onRemoveFromCart, onClearCart, onPlaceOrder, onExpediteDelivery, onAutoFill }) => {
    const isBF = activeEvent?.id === 'black_friday';
    
    const cartItems = useMemo(() => {
        return Object.entries(cart).map(([productId, amount]) => {
            const product = products.find(p => p.id === productId);
            return { product, amount };
        }).filter(item => item.product);
    }, [cart, products]);

    const cartTotals = useMemo(() => {
        const factor = isBF ? 0.5 : 1.0;
        const totalCost = cartItems.reduce((acc, item) => acc + (item.product!.purchasePrice * factor * item.amount), 0);
        const expediteFee = totalCost * 0.25;
        return { totalCost, expediteFee, grandTotal: totalCost + expediteFee };
    }, [cartItems, isBF]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                    <ShoppingCartIcon className="h-4 w-4" /> Gestión de Stock
                </h3>
                <button 
                    onClick={onAutoFill}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-3 py-2 rounded-lg hover:bg-emerald-500/20 transition-all"
                >
                    <ArrowPathIcon className="h-3 w-3" /> Auto-Rellenar
                </button>
            </div>

            <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4">
                {cartItems.length === 0 ? (
                    <div className="text-center py-8">
                        <ShoppingCartIcon className="h-10 w-10 text-slate-800 mx-auto mb-2" />
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Pedido Vacío</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {cartItems.map(({ product, amount }) => (
                            <div key={product!.id} className="flex items-center justify-between bg-black/20 p-3 rounded-xl border border-white/5">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{product!.icon}</span>
                                    <div>
                                        <p className="text-xs font-bold text-white uppercase">{product!.name}</p>
                                        <p className="text-[10px] font-mono-game text-slate-500">{amount} uds.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <input 
                                        type="number" 
                                        value={amount} 
                                        onChange={(e) => onUpdateCartItemQuantity(product!.id, Math.max(0, parseInt(e.target.value, 10) || 0))} 
                                        className="w-12 bg-slate-950 border border-white/5 rounded p-1 text-center text-xs font-mono-game text-white" 
                                    />
                                    <button onClick={() => onRemoveFromCart(product!.id)} className="text-slate-600 hover:text-red-500"><TrashIcon className="h-4 w-4" /></button>
                                </div>
                            </div>
                        ))}
                        <div className="pt-4 border-t border-white/10 space-y-1">
                            <div className="flex justify-between text-xs font-bold uppercase">
                                <span className="text-slate-500">Subtotal</span>
                                <span className="text-white">${cartTotals.totalCost.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2">
                            <button onClick={() => onPlaceOrder(false)} disabled={money < cartTotals.totalCost || cartItems.length === 0} className="bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-black uppercase py-3 rounded-xl disabled:opacity-50">Lento (10s)</button>
                            <button onClick={() => onPlaceOrder(true)} disabled={money < cartTotals.grandTotal || cartItems.length === 0} className="bg-white hover:bg-emerald-400 text-slate-950 text-[10px] font-black uppercase py-3 rounded-xl disabled:opacity-50">Rápido (3s)</button>
                        </div>
                    </div>
                )}
            </div>

            <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-3 flex items-center gap-2">
                    <TruckIcon className="h-4 w-4" /> Seguimiento
                </h3>
                <div className="space-y-2">
                    {deliveries.length === 0 && <p className="text-[10px] text-slate-600 uppercase text-center py-4 italic border border-dashed border-white/5 rounded-xl">Sin transportes activos</p>}
                    {deliveries.map(d => (
                        <div key={d.id} className="bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3">
                            <div>
                                <p className="text-xs font-black text-emerald-400 uppercase mb-2 flex items-center gap-2">
                                    <span className="animate-ping w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Llegada en <DeliveryTimer arrivalTime={d.arrivalTime} />
                                </p>
                                <div className="flex gap-1.5">
                                    {d.items.slice(0, 6).map((i, idx) => <span key={idx} className="text-xl">{products.find(p=>p.id===i.productId)?.icon}</span>)}
                                </div>
                            </div>
                            <button onClick={() => onExpediteDelivery(d.id)} disabled={money < d.expediteCost} className="w-full sm:w-auto bg-yellow-500/10 text-yellow-500 border border-yellow-500/30 font-black text-[10px] px-4 py-2 rounded-xl hover:bg-yellow-500 hover:text-black transition-all">
                                ACELERAR (${d.expediteCost.toFixed(0)})
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LogisticsPanel;
