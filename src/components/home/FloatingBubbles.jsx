import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BUBBLES = [
  { id: 0, size: 130, left: "4%", top: "4%", color: "from-[#ffa185]/45 via-[#ff6f61]/25 to-[#9656a1]/30", duration: 13, x: [0, 24, -14, 0], y: [0, -34, 16, 0], delay: 0 },
  { id: 1, size: 84, left: "20%", top: "13%", color: "from-[#9656a1]/35 via-[#e53170]/20 to-[#ffa185]/30", duration: 10, x: [0, -18, 16, 0], y: [0, 28, -20, 0], delay: 0.6 },
  { id: 2, size: 170, left: "78%", top: "6%", color: "from-[#ff6f61]/35 via-[#ffa185]/25 to-[#9656a1]/30", duration: 16, x: [0, -28, 18, 0], y: [0, -40, 20, 0], delay: 0.3 },
  { id: 3, size: 68, left: "58%", top: "12%", color: "from-[#f8ce6a]/45 via-[#ff8e3c]/25 to-[#ff6f61]/25", duration: 9, x: [0, 18, -12, 0], y: [0, -26, 16, 0], delay: 1.0 },
  { id: 4, size: 112, left: "89%", top: "24%", color: "from-[#9656a1]/35 via-[#ff6f61]/25 to-[#ffa185]/30", duration: 14, x: [0, -22, 14, 0], y: [0, -30, 18, 0], delay: 0.5 },
  { id: 5, size: 82, left: "8%", top: "32%", color: "from-[#ff8e3c]/35 via-[#f8ce6a]/25 to-[#ff6f61]/25", duration: 11, x: [0, 22, -12, 0], y: [0, -28, 20, 0], delay: 1.2 },
  { id: 6, size: 145, left: "74%", top: "42%", color: "from-[#9656a1]/35 via-[#ffa185]/25 to-[#ff6f61]/30", duration: 15, x: [0, -24, 20, 0], y: [0, 32, -22, 0], delay: 0.2 },
  { id: 7, size: 64, left: "42%", top: "28%", color: "from-[#ff6f61]/35 via-[#e53170]/20 to-[#f8ce6a]/25", duration: 10, x: [0, 16, -14, 0], y: [0, -24, 18, 0], delay: 1.6 },
  { id: 8, size: 96, left: "26%", top: "48%", color: "from-[#ffa185]/40 via-[#9656a1]/25 to-[#ff6f61]/25", duration: 13, x: [0, -20, 16, 0], y: [0, 26, -18, 0], delay: 0.8 },
  { id: 9, size: 136, left: "10%", top: "62%", color: "from-[#f8ce6a]/40 via-[#ffa185]/25 to-[#ff6f61]/30", duration: 15, x: [0, 26, -18, 0], y: [0, -32, 16, 0], delay: 0.7 },
  { id: 10, size: 92, left: "85%", top: "64%", color: "from-[#ff6f61]/35 via-[#9656a1]/25 to-[#ffa185]/30", duration: 12, x: [0, -20, 14, 0], y: [0, -28, 20, 0], delay: 1.3 },
  { id: 11, size: 74, left: "52%", top: "68%", color: "from-[#e53170]/30 via-[#ffa185]/25 to-[#9656a1]/30", duration: 11, x: [0, 18, -14, 0], y: [0, -24, 18, 0], delay: 0.4 },
  { id: 12, size: 155, left: "32%", top: "82%", color: "from-[#ffa185]/40 via-[#ff6f61]/25 to-[#9656a1]/30", duration: 17, x: [0, 26, -16, 0], y: [0, -36, 18, 0], delay: 0.5 },
  { id: 13, size: 78, left: "68%", top: "87%", color: "from-[#9656a1]/35 via-[#f8ce6a]/25 to-[#ff6f61]/25", duration: 11, x: [0, -18, 14, 0], y: [0, -24, 14, 0], delay: 1.5 },
];

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function FloatingBubbles() {
  const containerRef = useRef(null);
  const timersRef = useRef(new Map());
  const [poppedIds, setPoppedIds] = useState(() => new Set());
  const [bursts, setBursts] = useState([]);

  const popBubble = useCallback((id, rect) => {
    setPoppedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    const containerRect = containerRef.current?.getBoundingClientRect();
    if (rect && containerRect) {
      const burstKey = `${id}-${Date.now()}`;
      const cx = rect.left - containerRect.left + rect.width / 2;
      const cy = rect.top - containerRect.top + rect.height / 2;
      setBursts((prev) => [...prev, { key: burstKey, cx, cy, size: rect.width }]);

      const burstTimer = setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.key !== burstKey));
      }, 650);
      timersRef.current.set(`burst-${burstKey}`, burstTimer);
    }

    const respawnTimer = setTimeout(() => {
      setPoppedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      timersRef.current.delete(`respawn-${id}`);
    }, 3200);
    timersRef.current.set(`respawn-${id}`, respawnTimer);
  }, []);

  useEffect(() => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;

    const findBubbleAtPoint = (clientX, clientY, target) => {
      if (
        target instanceof Element &&
        target.closest("a, button, input, textarea, select, [role='button'], .glass-card")
      ) {
        return null;
      }
      const stack = document.elementsFromPoint(clientX, clientY);
      return stack.find((el) => el.hasAttribute("data-bubble-id")) || null;
    };

    const handleClick = (e) => {
      const bubbleEl = findBubbleAtPoint(e.clientX, e.clientY, e.target);
      if (!bubbleEl) return;
      const id = Number(bubbleEl.getAttribute("data-bubble-id"));
      if (!Number.isNaN(id)) {
        popBubble(id, bubbleEl.getBoundingClientRect());
      }
    };

    const handlePointerMove = (e) => {
      const bubbleEl = findBubbleAtPoint(e.clientX, e.clientY, e.target);
      parent.style.cursor = bubbleEl ? "pointer" : "";
    };

    const handlePointerLeave = () => {
      parent.style.cursor = "";
    };

    parent.addEventListener("click", handleClick);
    parent.addEventListener("pointermove", handlePointerMove);
    parent.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      parent.style.cursor = "";
      parent.removeEventListener("click", handleClick);
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [popBubble]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      <AnimatePresence>
        {BUBBLES.map((bubble) => {
          const isPopped = poppedIds.has(bubble.id);
          if (isPopped) return null;

          return (
            <motion.div
              key={bubble.id}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                scale: 1.45,
                opacity: 0,
                transition: { duration: 0.18, ease: "easeOut" },
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              style={{
                width: bubble.size,
                height: bubble.size,
                left: bubble.left,
                top: bubble.top,
              }}
              className="absolute pointer-events-none"
            >
              <motion.div
                data-bubble-id={bubble.id}
                animate={{
                  x: bubble.x,
                  y: bubble.y,
                  scale: [0.95, 1.08, 0.97, 0.95],
                  opacity: [0.65, 0.92, 0.72, 0.65],
                }}
                transition={{
                  duration: bubble.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: bubble.delay,
                }}
                className={`w-full h-full rounded-full pointer-events-auto bg-gradient-to-br ${bubble.color} border border-[#ff6f61]/30 shadow-[inset_0_6px_20px_rgba(255,255,255,0.9),0_12px_32px_rgba(150,86,161,0.12)] backdrop-blur-[2px]`}
              >
                <span className="absolute top-[16%] left-[20%] w-[24%] h-[24%] rounded-full bg-white/85 blur-[1px] pointer-events-none" />
                <span className="absolute bottom-[20%] right-[22%] w-[12%] h-[12%] rounded-full bg-white/60 blur-[1px] pointer-events-none" />
              </motion.div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Pop Burst Effects */}
      {bursts.map((burst) => (
        <div
          key={burst.key}
          style={{ left: burst.cx, top: burst.cy }}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          {/* Expanding Bubble Shockwave Ring */}
          <motion.span
            initial={{ scale: 0.5, opacity: 0.85 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            style={{ width: burst.size, height: burst.size }}
            className="block rounded-full border-2 border-[#ff6f61]/60"
          />

          {/* Radial Droplet Particles */}
          {BURST_ANGLES.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const distance = burst.size * 0.65;
            return (
              <motion.span
                key={deg}
                initial={{ x: 0, y: 0, scale: 1, opacity: 0.95 }}
                animate={{
                  x: Math.cos(rad) * distance,
                  y: Math.sin(rad) * distance,
                  scale: 0.2,
                  opacity: 0,
                }}
                transition={{ duration: 0.48, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#ff6f61] to-[#9656a1]"
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
