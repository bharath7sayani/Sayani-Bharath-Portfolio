import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#090909]"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
            className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-white flex items-center gap-1"
          >
            <span>SB</span>
            <span className="text-[#7C3AED]">.</span>
          </motion.div>
          
          <div className="w-32 h-[3px] bg-[#1A1A1A] rounded-full mt-6 overflow-hidden relative">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
              className="w-1/2 h-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
