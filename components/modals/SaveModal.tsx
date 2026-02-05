
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { ClipboardIcon, ArrowDownTrayIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

interface SaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: () => string;
  onImport: (save: string) => boolean;
}

const SaveModal: React.FC<SaveModalProps> = ({ isOpen, onClose, onExport, onImport }) => {
  const [saveString, setSaveString] = useState('');
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleExport = () => {
    const code = onExport();
    if (!code) {
        alert("Error al generar el código. Inténtalo de nuevo.");
        return;
    }
    setSaveString(code);
    navigator.clipboard.writeText(code).then(() => {
        alert("¡Código de guardado copiado al portapapeles!");
    }).catch(() => {
        alert("Código generado. Por favor, cópialo manualmente de la caja de texto.");
    });
  };

  const handleImport = () => {
    const cleanStr = saveString.trim();
    if (!cleanStr) return;
    
    const success = onImport(cleanStr);
    if (success) {
      setImportStatus('success');
      setTimeout(() => {
        onClose();
        setImportStatus('idle');
        setSaveString('');
      }, 1000);
    } else {
      setImportStatus('error');
      setTimeout(() => setImportStatus('idle'), 3000);
    }
  };

  return (
    <Modal isOpen={isOpen} title="Gestión de Partida">
      <div className="mt-4 space-y-6">
        <div>
          <h3 className="text-sm font-black uppercase text-slate-400 mb-2">Exportar Partida</h3>
          <p className="text-xs text-slate-500 mb-4">Copia este código para guardar tu progreso en otro dispositivo.</p>
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition-all active:scale-95"
          >
            <ClipboardIcon className="h-5 w-5" />
            Generar y Copiar Código
          </button>
        </div>

        <div className="border-t border-white/5 pt-6">
          <h3 className="text-sm font-black uppercase text-slate-400 mb-2">Importar Partida</h3>
          <textarea
            value={saveString}
            onChange={(e) => setSaveString(e.target.value)}
            placeholder="Pega aquí tu código de guardado..."
            className="w-full h-32 bg-slate-900 border border-white/10 rounded-xl p-3 text-xs font-mono-game text-emerald-400 focus:outline-none focus:border-emerald-500 mb-4 custom-scrollbar"
          />
          <button
            onClick={handleImport}
            className={`w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-all active:scale-95 ${
              importStatus === 'success' ? 'bg-emerald-500 text-white' : importStatus === 'error' ? 'bg-red-600 text-white' : 'bg-white text-slate-950 hover:bg-emerald-400'
            }`}
          >
            {importStatus === 'success' ? (
              <CheckCircleIcon className="h-5 w-5" />
            ) : importStatus === 'error' ? (
              <XCircleIcon className="h-5 w-5" />
            ) : (
              <ArrowDownTrayIcon className="h-5 w-5" />
            )}
            {importStatus === 'success' ? 'Cargado con éxito' : importStatus === 'error' ? 'Código inválido o corrupto' : 'Importar Código'}
          </button>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button onClick={onClose} className="text-xs font-bold uppercase text-slate-500 hover:text-white">Cerrar</button>
      </div>
    </Modal>
  );
};

export default SaveModal;
