import React from 'react';
import { TimelineEvent, EventCategory } from '../types';

interface TimelineItemProps {
  event: TimelineEvent;
  onSelect: (event: TimelineEvent) => void;
  isFirst: boolean;
  isLast: boolean;
}

const categoryStyles: { [key in EventCategory]: { dot: string; text: string; border: string } } = {
  [EventCategory.Censo]: { dot: 'bg-blue-400', text: 'text-blue-300', border: 'border-blue-400' },
  [EventCategory.Leyes]: { dot: 'bg-indigo-400', text: 'text-indigo-300', border: 'border-indigo-400' },
  [EventCategory.Viaje]: { dot: 'bg-green-400', text: 'text-green-300', border: 'border-green-400' },
  [EventCategory.Rebelion]: { dot: 'bg-red-400', text: 'text-red-300', border: 'border-red-400' },
  [EventCategory.Conquista]: { dot: 'bg-amber-400', text: 'text-amber-300', border: 'border-amber-400' },
};

const TimelineItem: React.FC<TimelineItemProps> = ({ event, onSelect, isFirst, isLast }) => {
  const styles = categoryStyles[event.category] || { dot: 'bg-zinc-400', text: 'text-zinc-300', border: 'border-zinc-400' };

  return (
    <div className="relative flex-shrink-0 w-64 md:w-72 px-4">
      <div className={`absolute top-1/2 -mt-2.5 h-5 w-5 rounded-full ${styles.dot} border-4 border-zinc-900 z-10 left-1/2 -ml-2.5`}></div>
      
      {/* Timeline lines */}
      {!isFirst && <div className="absolute top-1/2 -mt-px h-0.5 w-1/2 bg-zinc-600 left-0"></div>}
      {!isLast && <div className="absolute top-1/2 -mt-px h-0.5 w-1/2 bg-zinc-600 right-0"></div>}
      
      <div
        onClick={() => onSelect(event)}
        className="mt-12 group cursor-pointer"
      >
        <div className={`bg-zinc-800/50 backdrop-blur-sm border ${styles.border} p-4 rounded-lg shadow-lg transition-all duration-300 hover:shadow-cyan-400/20 hover:-translate-y-2 hover:border-cyan-400`}>
          <p className={`font-mono text-sm mb-1 ${styles.text}`}>{event.chapters}</p>
          <h3 className="font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">{event.title}</h3>
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;
