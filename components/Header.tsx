import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 sm:px-8 text-center bg-zinc-900/70 backdrop-blur-sm sticky top-0 z-20">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
        Línea de Tiempo del Libro de Números
      </h1>
      <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto">
        Un viaje interactivo a través del desierto, explorando los censos, leyes, rebeliones y la perseverancia del pueblo de Israel.
      </p>
    </header>
  );
};

export default Header;
