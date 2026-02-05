
import React, { useState, useMemo } from 'react';
import type { Product, RandomEvent } from '../../types';
import { PlusIcon, MinusIcon, ShoppingCartIcon, ArchiveBoxIcon, FireIcon, InformationCircleIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';

interface ProductPanelProps {
  products: Product[];
  onAddToCart: (productId: string, amount: number) => void;
  onSetPrice: (productId: string, price: number) => void;
  onRestock: (productId: string) => void;
  activeEvent: RandomEvent | null;
}

const ProductRow: React.FC<{ 
    product: Product; 
    onAddToCart: (amount: number) => void; 
    onSetPrice: (price: number) => void; 
    onRestock: () => void;
    activeEvent: RandomEvent | null 
}> = ({ product, onAddToCart, onSetPrice, onRestock, activeEvent }) => {
    const [buyAmount, setBuyAmount] = useState(25);
    const isBF = activeEvent?.id === 'black_friday';
    
    const purchasePrice = isBF ? product.purchasePrice * 0.5 : product.purchasePrice;
    const cost = purchasePrice * buyAmount;

    // Métricas de Mercado
    const profit = product.sellingPrice - product.purchasePrice;
    const markup = product.sellingPrice / (product.purchasePrice || 0.1);

    const marketStatus = useMemo(() => {
        if (markup < 2.5) return { label: 'OFERTA', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', width: '25%' };
        if (markup < 4.2) return { label: 'IDEAL', color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', width: '50%' };
        if (markup < 6.0) return { label: 'LUJO', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', width: '75%' };
        return { label: 'CARO', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', width: '100%' };
    }, [markup]);

    return (
        <div className={`p-4 rounded-3xl transition-all duration-300 border ${isBF ? 'bg-red-950/20 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 'bg-slate-800/60 border-white/5'}`}>
            <div className="flex flex-col gap-4">
                {/* Cabecera del Producto */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="relative group">
                            <span className="text-4xl drop-shadow-2xl transition-transform group-hover:scale-110 block">{product.icon}</span>
                            {isBF && <FireIcon className="h-5 w-5 text-red-500 absolute -top-2 -right-2 animate-bounce" />}
                        </div>
                        <div>
                            <p className="font-black text-white uppercase text-base tracking-tight leading-none mb-1">{product.name}</p>
                            <div className="flex items-center gap-2">
                                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase border ${product.stock < 10 ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
                                    S: {product.stock}
                                </span>
                                <span className="text-[9px] font-black px-1.5 py-0.5 rounded uppercase bg-slate-900/50 text-slate-400 border border-white/5">
                                    A: {product.backroomStock}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[9px] font-black text-slate-500 uppercase">Beneficio/u</p>
                        <p className={`text-lg font-mono-game font-bold ${profit > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {profit > 0 ? '+' : ''}${profit.toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* Editor de Precios de Precisión (Mobile Friendly) */}
                <div className="bg-black/30 rounded-2xl border border-white/5 p-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Precio al Cliente</span>
                            <span className="text-2xl font-mono-game font-black text-white tracking-tighter">${product.sellingPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="flex flex-col gap-1">
                                <button onClick={() => onSetPrice(product.sellingPrice + 1.0)} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-white font-black text-[10px]">+1.0</button>
                                <button onClick={() => onSetPrice(product.sellingPrice + 0.1)} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-white font-black text-[10px]">+0.1</button>
                            </div>
                            <div className="flex flex-col gap-1">
                                <button onClick={() => onSetPrice(product.sellingPrice - 1.0)} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-white font-black text-[10px]">-1.0</button>
                                <button onClick={() => onSetPrice(product.sellingPrice - 0.1)} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-white font-black text-[10px]">-0.1</button>
                            </div>
                        </div>
                    </div>
                    
                    {/* Indicador de Zona */}
                    <div className="relative pt-1">
                        <div className="flex items-center justify-between text-[8px] font-black text-slate-500 uppercase mb-1">
                            <span>Bajo</span>
                            <span className={marketStatus.color}>{marketStatus.label}</span>
                            <span>Abuso</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 shadow-inner">
                            <div 
                                className={`h-full transition-all duration-500 ${marketStatus.color.replace('text', 'bg')}`} 
                                style={{ width: marketStatus.width }}
                            />
                        </div>
                    </div>
                </div>

                {/* Botón de Compra */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center bg-slate-950 rounded-xl p-1 border border-white/5">
                        <button onClick={() => setBuyAmount(Math.max(10, buyAmount - 25))} className="p-2 hover:bg-white/5 rounded-lg text-slate-400"><MinusIcon className="h-4 w-4" /></button>
                        <span className="w-8 text-center text-white font-mono-game text-xs font-bold">{buyAmount}</span>
                        <button onClick={() => setBuyAmount(buyAmount + 25)} className="p-2 hover:bg-white/5 rounded-lg text-slate-400"><PlusIcon className="h-4 w-4" /></button>
                    </div>
                    <button
                        onClick={() => onAddToCart(buyAmount)}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl ${isBF ? 'bg-red-600' : 'bg-emerald-600'} text-white`}
                    >
                        <ShoppingCartIcon className="h-4 w-4" />
                        <span>Abastecer (${cost.toFixed(1)})</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProductPanel: React.FC<ProductPanelProps> = ({ products, onAddToCart, onSetPrice, onRestock, activeEvent }) => {
  return (
    <div className="space-y-4 pb-12">
      <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-3xl flex gap-3 items-start">
          <InformationCircleIcon className="h-6 w-6 text-blue-400 flex-shrink-0" />
          <p className="text-[10px] text-blue-200 uppercase font-bold tracking-tight">
            Gestión Pro: Los precios vienen por defecto en un margen seguro. Súbelos gradualmente para alcanzar la <span className="text-white">Zona de Lujo</span> y ganar miles extra.
          </p>
      </div>
      {products.map((product) => (
        <ProductRow 
            key={product.id} 
            product={product} 
            onAddToCart={(amount) => onAddToCart(product.id, amount)}
            onSetPrice={(price) => onSetPrice(product.id, price)}
            onRestock={() => onRestock(product.id)}
            activeEvent={activeEvent}
        />
      ))}
    </div>
  );
};

export default ProductPanel;
