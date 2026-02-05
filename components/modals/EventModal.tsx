
import React from 'react';
import type { RandomEvent } from '../../types';
import Modal from '../ui/Modal';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, MegaphoneIcon } from '@heroicons/react/24/solid';

interface EventModalProps {
  event: RandomEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

const eventIcons = {
    positive: <ArrowTrendingUpIcon className="h-16 w-16 text-green-400" />,
    negative: <ArrowTrendingDownIcon className="h-16 w-16 text-red-400" />,
    neutral: <MegaphoneIcon className="h-16 w-16 text-yellow-400" />,
}

const EventModal: React.FC<EventModalProps> = ({ event, isOpen, onClose }) => {
  if (!event) return null;

  return (
    <Modal isOpen={isOpen} title="Daily Briefing">
      <div className="mt-4 text-slate-300 space-y-4 text-center">
        <div className="flex justify-center">
            {eventIcons[event.type]}
        </div>
        <h3 className="text-xl font-bold">{event.title}</h3>
        <p>{event.description}</p>
      </div>
      <div className="mt-8 flex justify-center">
        <button
          onClick={onClose}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105 shadow-lg"
        >
          Got It
        </button>
      </div>
    </Modal>
  );
};

export default EventModal;
