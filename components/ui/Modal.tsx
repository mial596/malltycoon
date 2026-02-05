
import React, { useState, useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, title, children }) => {
  const [isRendered, setIsRendered] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
    }
  }, [isOpen]);

  const handleAnimationEnd = () => {
    if (!isOpen) {
      setIsRendered(false);
    }
  };

  if (!isRendered) return null;

  return (
    <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onTransitionEnd={handleAnimationEnd}
    >
      <div className={`absolute inset-0 bg-black/90 backdrop-blur-2xl transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}></div>
      <div 
        className={`bg-slate-900 rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] w-full max-w-lg mx-4 border border-white/10 transition-all duration-300 transform ${isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-4 opacity-0'}`}
      >
        <div className="p-8 sm:p-10 max-h-[85vh] overflow-y-auto custom-scrollbar">
          <h2 className="text-3xl sm:text-4xl font-black text-emerald-400 italic uppercase tracking-tighter border-b border-white/5 pb-6 mb-8">{title}</h2>
          <div className="text-slate-200">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
