
import React from 'react';
import Modal from '../ui/Modal';
import { BuildingStorefrontIcon, KeyIcon, MegaphoneIcon, SparklesIcon } from '@heroicons/react/24/solid';

interface WelcomeModalProps {
  isOpen: boolean;
  onStart: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onStart }) => {
  return (
    <Modal isOpen={isOpen} title="¡Bienvenido a Mall Tycoon!">
      <div className="mt-4 text-slate-300 space-y-4">
        <p>Tu objetivo es construir el imperio comercial definitivo. Gestiona locales, atrae marcas y maximiza beneficios:</p>
        <ul className="space-y-3">
            <li className="flex items-start space-x-3">
                <KeyIcon className="h-6 w-6 text-indigo-400 mt-1" />
                <div><span className="font-semibold text-indigo-400">Gestiona Alquileres:</span> Construye locales, negocia con marcas como Zaragossa o Pear Store y cobra rentas.</div>
            </li>
            <li className="flex items-start space-x-3">
                <MegaphoneIcon className="h-6 w-6 text-indigo-400 mt-1" />
                <div><span className="font-semibold text-indigo-400">Marketing Masivo:</span> Lanza campañas de TV o Radio para inundar tus pasillos de clientes.</div>
            </li>
            <li className="flex items-start space-x-3">
                <SparklesIcon className="h-6 w-6 text-indigo-400 mt-1" />
                <div><span className="font-semibold text-indigo-400">Decora por Temporada:</span> Instala decoración navideña o eventos de verano para mejorar la experiencia.</div>
            </li>
            <li className="flex items-start space-x-3">
                <BuildingStorefrontIcon className="h-6 w-6 text-indigo-400 mt-1" />
                <div><span className="font-semibold text-indigo-400">Expansión:</span> Desbloquea nuevas alas del edificio, cines y zonas de comida.</div>
            </li>
        </ul>
        <p className="pt-2">¡Construye, alquila y hazte rico!</p>
      </div>
      <div className="mt-8 flex justify-end">
        <button
          onClick={onStart}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 shadow-lg active:animate-button-press"
        >
          ¡Inaugurar Mall!
        </button>
      </div>
    </Modal>
  );
};

export default WelcomeModal;
