import { motion } from "framer-motion";
import {
  FaUsers,
  FaCompass,
  FaMap,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";
import { Route } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: <FaUsers />,
    title: "Join Community",
    desc: "Connect with ambitious student peers.",
  },
  {
    step: "02",
    icon: <FaCompass />,
    title: "Choose Domain",
    desc: "Pick a track aligned with your goals.",
  },
  {
    step: "03",
    icon: <FaMap />,
    title: "Follow Roadmap",
    desc: "Learn weekly with zero guesswork.",
  },
  {
    step: "04",
    icon: <FaChalkboardTeacher />,
    title: "Learn With Mentors",
    desc: "Get clarity from experienced seniors.",
  },
  {
    step: "05",
    icon: <FaLaptopCode />,
    title: "Build Projects",
    desc: "Turn theory into real portfolio work.",
  },
  {
    step: "06",
    icon: <FaBriefcase />,
    title: "Get Internship Ready",
    desc: "Step into tech roles with confidence.",
  },
];

export default function GrowthJourney() {
  return (
    <section className="section-padding px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff6f61]/10 border border-[#ff6f61]/25 text-[#ff6f61] text-sm font-semibold mb-4">
            <Route size={15} /> How It Works
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold gradient-text">
            Your Growth Journey
          </h2>

          <p className="text-[#7b7170] text-base sm:text-lg mt-4 max-w-xl mx-auto">
            A clear, milestone-driven path to transform curiosity into capability.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute top-14 left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#ffa185] via-[#ff6f61] to-[#9656a1] opacity-45 z-0"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5 sm:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group glass-card glow-border rounded-2xl p-5 sm:p-6 text-center flex flex-col items-center transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f4eef5] to-[#ffa185]/25 border border-[#9656a1]/20 text-2xl text-[#9656a1] flex items-center justify-center shadow-sm group-hover:from-[#ff6f61] group-hover:to-[#ff8e3c] group-hover:border-[#ff6f61] group-hover:text-white transition-all duration-300">
                    {step.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-white border border-[#ff6f61]/30 text-xs font-bold text-[#ff6f61] shadow-sm">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-[#27110f] font-bold text-lg mb-1.5">
                  {step.title}
                </h3>

                <p className="text-[#7b7170] text-sm sm:text-[15px] leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
