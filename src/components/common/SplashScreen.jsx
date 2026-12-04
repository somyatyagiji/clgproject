import { AnimatePresence, motion } from "framer-motion";
import logo from "../../assets/logo.png";

export default function SplashScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nestlytics-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          aria-label="Loading Nestlytics"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-gradient-to-br from-[#f4eef5] via-white to-[#f4eef5] overflow-hidden px-6"
        >
          {/* Ambient StudyTogether Glows */}
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#ffa185]/35 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-20 w-96 h-96 rounded-full bg-[#9656a1]/25 blur-3xl pointer-events-none" />

          {/* Center Emblem */}
          <div className="relative flex flex-col items-center">
            {/* Soft Pulse Ring */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0.6 }}
              animate={{ scale: [0.95, 1.14, 0.98], opacity: [0.5, 0.18, 0.5] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#ff6f61]/30 to-[#9656a1]/30 blur-md pointer-events-none"
            />

            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-[#ff6f61] via-[#e53170] to-[#9656a1] shadow-[0_24px_60px_-12px_rgba(255,111,97,0.45)] flex items-center justify-center p-4"
            >
              <motion.img
                src={logo}
                alt="Nestlytics Logo"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.4 }}
                className="w-36 h-36 sm:w-44 sm:h-44 object-contain select-none"
              />
            </motion.div>

            {/* Progress Bar */}
            <div className="mt-8 w-44 sm:w-52 h-1.5 rounded-full bg-[#27110f]/10 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#ff6f61] via-[#e53170] to-[#9656a1]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
