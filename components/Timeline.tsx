import React from 'react';
import { TimelineEvent } from '../types';
import TimelineItem from './TimelineItem';

interface TimelineProps {
  events: TimelineEvent[];
  onSelectEvent: (event: TimelineEvent) => void;
}

const Timeline: React.FC<TimelineProps> = ({ events, onSelectEvent }) => {
  return (
    <div className="relative w-full py-20 px-4">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-zinc-600"></div>
      <div className="relative flex overflow-x-auto pb-8 snap-x snap-mandatory">
        {events.map((event, index) => (
          <div key={index} className="snap-center">
            <TimelineItem 
              event={event} 
              onSelect={onSelectEvent} 
              isFirst={index === 0}
              isLast={index === events.length - 1}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;