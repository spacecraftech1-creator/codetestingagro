import { useState } from 'react';
import { motion } from 'framer-motion';
import ChatInterface from './ChatInterface';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ChatInterface isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-lime-green text-deep-olive shadow-2xl flex items-center justify-center z-50 border-4 border-[#F7F7F2] hover:bg-opacity-90 transition-colors"
      >
        <span className="material-symbols-outlined text-3xl">
            {isOpen ? 'close' : 'smart_toy'}
        </span>
      </motion.button>
    </>
  );
};

export default FloatingActionButton;
