import React, { useEffect } from 'react';
import { TimelineEvent, EventCategory } from '../types';

interface EventModalProps {
  event: TimelineEvent | null;
  onClose: () => void;
}

const categoryStyles: { [key in EventCategory]: string } = {
  [EventCategory.Censo]: 'bg-blue-500',
  [EventCategory.Leyes]: 'bg-indigo-500',
  [EventCategory.Viaje]: 'bg-green-500',
  [EventCategory.Rebelion]: 'bg-red-500',
  [EventCategory.Conquista]: 'bg-amber-500',
};

const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!event) return null;

  const categoryColor = categoryStyles[event.category] || 'bg-zinc-500';

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-zinc-800 rounded-lg shadow-2xl w-full max-w-2xl transform transition-all duration-300 scale-95 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`p-4 rounded-t-lg flex justify-between items-start ${categoryColor}`}>
          <div>
            <h2 className="text-2xl font-bold text-white">{event.title}</h2>
            <p className="text-white opacity-80 font-mono text-sm">{event.chapters}</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-zinc-200 text-2xl font-bold">&times;</button>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${categoryColor} text-white`}>
              {event.category}
            </span>
          </div>

          <p className="text-zinc-300 leading-relaxed mb-4">{event.description}</p>
          
          <div className="border-t border-zinc-700 pt-4">
            <p className="text-zinc-400">
              <span className="font-semibold text-zinc-200">Ubicación:</span> {event.location}
            </p>
          </div>
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default EventModal;
