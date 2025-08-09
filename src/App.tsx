import React, { useState, useEffect, useCallback } from 'react';
import { TimelineEvent } from './types';
import { fetchTimelineEvents } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import Timeline from './components/Timeline';
import EventModal from './components/EventModal';

const App: React.FC = () => {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const loadTimelineData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedEvents = await fetchTimelineEvents();
      setEvents(fetchedEvents);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error inesperado.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTimelineData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectEvent = (event: TimelineEvent) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return (
        <div className="text-center text-red-400 bg-red-900/50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Error al Cargar Datos</h3>
          <p>{error}</p>
          <button
            onClick={loadTimelineData}
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md transition-colors"
          >
            Intentar de Nuevo
          </button>
        </div>
      );
    }
    if (events.length > 0) {
      return <Timeline events={events} onSelectEvent={handleSelectEvent} />;
    }
    return (
        <div className="text-center text-zinc-400">
            <p>No se encontraron eventos para mostrar.</p>
        </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-900">
      <Header />
      <main className="flex-grow flex items-center justify-center container mx-auto px-4">
        {renderContent()}
      </main>
      <Footer />
      <EventModal event={selectedEvent} onClose={handleCloseModal} />
    </div>
  );
};

export default App;
