
import React from 'react';
import type { GameStats } from '../../types';
import Modal from '../ui/Modal';
import { ShieldExclamationIcon } from '@heroicons/react/24/solid';

interface GameOverModalProps {
  isOpen: boolean;
  stats: GameStats;
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ isOpen, stats, onRestart }) => {
  return (
    <Modal isOpen={isOpen} title="Game Over">
      <div className="mt-4 text-slate-300 space-y-4 text-center">
        <div className="flex justify-center">
            <ShieldExclamationIcon className="h-16 w-16 text-red-500" />
        </div>
        <p className="text-xl font-semibold">Unfortunately, your supermarket has gone bankrupt!</p>
        <div className="bg-slate-700/50 rounded-lg p-4 inline-block">
            <h3 className="font-semibold text-lg">Final Stats:</h3>
            <p>You survived for <span className="text-emerald-400 font-bold">{stats.day}</span> days.</p>
        </div>
        <p>Don't worry, every great entrepreneur faces setbacks. Why not try again?</p>
      </div>
      <div className="mt-8 flex justify-center">
        <button
          onClick={onRestart}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 text-lg rounded-lg transition-transform transform hover:scale-105 shadow-lg"
        >
          Restart Game
        </button>
      </div>
    </Modal>
  );
};

export default GameOverModal;
