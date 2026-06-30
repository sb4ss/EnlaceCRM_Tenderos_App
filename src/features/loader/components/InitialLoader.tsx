import { motion } from 'motion/react';
import { Spinner } from '../../../components/ui/spinner/Spinner';
import { initialLoaderTransition } from '../../../core/animations/transitions';
import './InitialLoader.css';

export const InitialLoader: React.FC = () => {
  return (
    <motion.div
      initial={initialLoaderTransition.initial}
      animate={initialLoaderTransition.animate}
      exit={initialLoaderTransition.exit}
      transition={initialLoaderTransition.transition}
    >
      <div className="loader-container">
        <img
          src="/enlaceFiado.png"
          alt="Enlace Fiado"
          className="brand-logo"
        />
        <Spinner size={40} />
      </div>
    </motion.div>
  );
};
