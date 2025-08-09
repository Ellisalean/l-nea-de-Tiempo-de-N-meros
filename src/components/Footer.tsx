import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-4 px-4 text-center text-zinc-500 text-xs space-y-2">
      
      <p>&copy; {new Date().getFullYear()} Latin Theological Seminary. Todos los Derechos Reservados.</p>
    </footer>
  );
};

export default Footer;
