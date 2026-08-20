import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { InitialLoader } from './core/components/InitialLoader/InitialLoader';
import { AppRoutes } from './core/routes/AppRoutes';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

    // Simular el tiempo de carga inicial visual antes de mostrar la aplicación principal
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); // 500 milisegundos 

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <InitialLoader key="loader" />
      ) : (
        <AppRoutes key="app" />
      )}
    </AnimatePresence>
  );
}
