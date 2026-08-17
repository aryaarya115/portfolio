import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide loader after animation finishes
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 1.4 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171d29]"
    >
      <div className="flex flex-col items-center gap-6 overflow-hidden">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold text-cream tracking-tight"
        >
          KAPIL ARYA
        </motion.div>
        
        <div className="w-48 h-[2px] bg-ink/50 relative overflow-hidden rounded-full">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            className="absolute inset-0 bg-terracotta"
          />
        </div>
      </div>
    </motion.div>
  );
}
