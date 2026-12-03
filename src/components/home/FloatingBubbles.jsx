import { motion } from "framer-motion";

const BUBBLES = [
  { size: 130, left: "4%", top: "4%", color: "from-[#ffa185]/45 via-[#ff6f61]/25 to-[#9656a1]/30", duration: 13, x: [0, 24, -14, 0], y: [0, -34, 16, 0], delay: 0 },
  { size: 84, left: "20%", top: "13%", color: "from-[#9656a1]/35 via-[#e53170]/20 to-[#ffa185]/30", duration: 10, x: [0, -18, 16, 0], y: [0, 28, -20, 0], delay: 0.6 },
  { size: 170, left: "78%", top: "6%", color: "from-[#ff6f61]/35 via-[#ffa185]/25 to-[#9656a1]/30", duration: 16, x: [0, -28, 18, 0], y: [0, -40, 20, 0], delay: 0.3 },
  { size: 68, left: "58%", top: "12%", color: "from-[#f8ce6a]/45 via-[#ff8e3c]/25 to-[#ff6f61]/25", duration: 9, x: [0, 18, -12, 0], y: [0, -26, 16, 0], delay: 1.0 },
  { size: 112, left: "89%", top: "24%", color: "from-[#9656a1]/35 via-[#ff6f61]/25 to-[#ffa185]/30", duration: 14, x: [0, -22, 14, 0], y: [0, -30, 18, 0], delay: 0.5 },
  { size: 82, left: "8%", top: "32%", color: "from-[#ff8e3c]/35 via-[#f8ce6a]/25 to-[#ff6f61]/25", duration: 11, x: [0, 22, -12, 0], y: [0, -28, 20, 0], delay: 1.2 },
  { size: 145, left: "74%", top: "42%", color: "from-[#9656a1]/35 via-[#ffa185]/25 to-[#ff6f61]/30", duration: 15, x: [0, -24, 20, 0], y: [0, 32, -22, 0], delay: 0.2 },
  { size: 64, left: "42%", top: "28%", color: "from-[#ff6f61]/35 via-[#e53170]/20 to-[#f8ce6a]/25", duration: 10, x: [0, 16, -14, 0], y: [0, -24, 18, 0], delay: 1.6 },
  { size: 96, left: "26%", top: "48%", color: "from-[#ffa185]/40 via-[#9656a1]/25 to-[#ff6f61]/25", duration: 13, x: [0, -20, 16, 0], y: [0, 26, -18, 0], delay: 0.8 },
  { size: 136, left: "10%", top: "62%", color: "from-[#f8ce6a]/40 via-[#ffa185]/25 to-[#ff6f61]/30", duration: 15, x: [0, 26, -18, 0], y: [0, -32, 16, 0], delay: 0.7 },
  { size: 92, left: "85%", top: "64%", color: "from-[#ff6f61]/35 via-[#9656a1]/25 to-[#ffa185]/30", duration: 12, x: [0, -20, 14, 0], y: [0, -28, 20, 0], delay: 1.3 },
  { size: 74, left: "52%", top: "68%", color: "from-[#e53170]/30 via-[#ffa185]/25 to-[#9656a1]/30", duration: 11, x: [0, 18, -14, 0], y: [0, -24, 18, 0], delay: 0.4 },
  { size: 155, left: "32%", top: "82%", color: "from-[#ffa185]/40 via-[#ff6f61]/25 to-[#9656a1]/30", duration: 17, x: [0, 26, -16, 0], y: [0, -36, 18, 0], delay: 0.5 },
  { size: 78, left: "68%", top: "87%", color: "from-[#9656a1]/35 via-[#f8ce6a]/25 to-[#ff6f61]/25", duration: 11, x: [0, -18, 14, 0], y: [0, -24, 14, 0], delay: 1.5 },
];

export default function FloatingBubbles() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      {BUBBLES.map((bubble, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0.65, scale: 0.94 }}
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
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            top: bubble.top,
          }}
          className={`absolute rounded-full bg-gradient-to-br ${bubble.color} border border-[#ff6f61]/30 shadow-[inset_0_6px_20px_rgba(255,255,255,0.9),0_12px_32px_rgba(150,86,161,0.12)] backdrop-blur-[2px]`}
        >
          <span className="absolute top-[16%] left-[20%] w-[24%] h-[24%] rounded-full bg-white/85 blur-[1px]" />
          <span className="absolute bottom-[20%] right-[22%] w-[12%] h-[12%] rounded-full bg-white/60 blur-[1px]" />
        </motion.div>
      ))}
    </div>
  );
}
