import React from 'react';
import { motion } from 'motion/react';
import { initialLoaderTransition } from '../../animations/transitions';
import './InitialLoader.css';

export const InitialLoader: React.FC = () => {
  return (
    <motion.div
      className="initial-loader-fullscreen"
      initial={initialLoaderTransition.initial}
      animate={initialLoaderTransition.animate}
      exit={initialLoaderTransition.exit}
      transition={initialLoaderTransition.transition}
    >
      <div className="loader-brand-logo">
        <img src="/enlace.png" alt="Enlace Logo" className="brand-logo-img" />
      </div>
    </motion.div>
  );
};
