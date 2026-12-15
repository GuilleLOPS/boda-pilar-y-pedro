import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioToggleProps {
  visible: boolean;
  isMuted: boolean;
  onToggle: () => void;
}

/**
 * Botón circular flotante inferior derecho para silenciar/activar la música,
 * inspirado en la interfaz de The Digital Yes.
 */
export const AudioToggle: React.FC<AudioToggleProps> = ({
  visible,
  isMuted,
  onToggle,
}) => {
  if (!visible) {
    return null;
  }

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.25 }}
      aria-label={isMuted ? 'Activar música' : 'Silenciar música'}
      title={isMuted ? 'Activar música' : 'Silenciar música'}
      className="fixed right-5 bottom-5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8CA5B8]/60 bg-[#FAF4EC]/85 text-[#4B5F71] shadow-[0_6px_18px_rgba(43,54,66,0.14)] backdrop-blur-md transition-colors hover:border-[#5B7488] hover:bg-[#FAF4EC] hover:text-[#2B3642] sm:right-6 sm:bottom-6"
    >
      {isMuted ? <VolumeX className="h-4 w-4" strokeWidth={1.75} /> : <Volume2 className="h-4 w-4" strokeWidth={1.75} />}
    </motion.button>
  );
};
