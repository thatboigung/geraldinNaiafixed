import { motion } from "motion/react";
import { Loader2 } from "lucide-react";

export default function LoadingScreen() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
    >
      <div className="flex-grow flex items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.6em" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-white text-4xl sm:text-6xl font-serif font-light tracking-[0.6em] transition-all ml-[0.6em]"
        >
          NAIA
        </motion.h1>
      </div>
      
      <div className="pb-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="text-white/20" size={24} />
        </motion.div>
      </div>
    </motion.div>
  );
}
