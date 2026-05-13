"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loading() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="h-32 w-32 rounded-full bg-gradient-brand opacity-15 blur-3xl" />
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative flex h-14 w-14 items-center justify-center"
            >
              <div className="absolute inset-0 rounded-2xl border border-border-subtle bg-surface-2" />
              <span className="relative text-xl font-bold gradient-text-brand">RF</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-3px] rounded-[14px] border-2 border-transparent"
                style={{
                  background:
                    "linear-gradient(var(--canvas2), var(--canvas2)) padding-box, linear-gradient(135deg, #3b82f6, transparent 60%, #8b5cf6) border-box",
                }}
              />
            </motion.div>

            <div className="h-px w-40 overflow-hidden rounded-full bg-overlay-2">
              <motion.div
                initial={{ width: "0%", x: "-100%" }}
                animate={{ width: "100%", x: "0%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                className="h-full bg-gradient-brand"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
