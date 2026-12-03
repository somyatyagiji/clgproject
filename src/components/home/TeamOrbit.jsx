import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { teamMembers } from "../../data/teamData";

export default function TeamOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMember = teamMembers[activeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === teamMembers.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const selectMember = (member) => {
    const index = teamMembers.findIndex((m) => m.id === member.id);
    if (index !== -1) {
      setActiveIndex(index);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? teamMembers.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === teamMembers.length - 1 ? 0 : prev + 1
    );
  };

  const leadership = teamMembers.filter(
    (member) => member.category === "Leadership"
  );

  const community = teamMembers.filter(
    (member) => member.category === "Community"
  );

  const innerRadiusPct = 27;
  const outerRadiusPct = 44;

  return (
    <section className="section-padding px-4 sm:px-6 overflow-hidden">
      <div className="container-custom">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-20">
          <span className="text-[#9656a1] font-semibold uppercase tracking-widest text-sm">
            Our People
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold gradient-text mt-4">
            The Minds Behind Nestlytics
          </h2>

          <p className="text-[#7b7170] text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            Leaders, mentors and contributors working together
            to help students grow.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Orbit Section */}
          <div className="flex justify-center order-1 lg:order-2 w-full">
            <div className="relative w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[480px] aspect-square">

              {/* Outer Ring */}
              <div className="absolute inset-[6%] rounded-full border border-[#ff6f61]/25" />

              {/* Inner Ring */}
              <div className="absolute inset-[23%] rounded-full border border-[#9656a1]/25" />

              {/* Center Member */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <motion.img
                  key={activeMember.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  src={activeMember.image}
                  alt={activeMember.name}
                  className="w-20 h-20 sm:w-32 sm:h-32 lg:w-36 lg:h-36 object-cover rounded-full border-4 border-[#ff6f61] shadow-[0_10px_30px_rgba(255,111,97,0.3)]"
                />
              </div>

              {/* Leadership Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none"
              >
                {leadership.map((member, index) => {
                  const angle = (index / leadership.length) * Math.PI * 2;
                  const leftPct = 50 + Math.cos(angle) * innerRadiusPct;
                  const topPct = 50 + Math.sin(angle) * innerRadiusPct;
                  const isSelected = activeMember.id === member.id;

                  return (
                    <div
                      key={member.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto"
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    >
                      <motion.img
                        src={member.image}
                        alt={member.name}
                        onClick={() => selectMember(member)}
                        animate={{ rotate: -360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover border-2 bg-white shadow-md cursor-pointer hover:scale-110 transition ${
                          isSelected
                            ? "border-[#ff6f61] ring-2 ring-[#ff6f61]/40"
                            : "border-[#9656a1]"
                        }`}
                      />
                    </div>
                  );
                })}
              </motion.div>

              {/* Community Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none"
              >
                {community.map((member, index) => {
                  const angle = (index / community.length) * Math.PI * 2;
                  const leftPct = 50 + Math.cos(angle) * outerRadiusPct;
                  const topPct = 50 + Math.sin(angle) * outerRadiusPct;
                  const isSelected = activeMember.id === member.id;

                  return (
                    <div
                      key={member.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto"
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    >
                      <motion.img
                        src={member.image}
                        alt={member.name}
                        onClick={() => selectMember(member)}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                        className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full object-cover border-2 bg-white shadow-sm cursor-pointer hover:scale-110 transition ${
                          isSelected
                            ? "border-[#ff6f61] ring-2 ring-[#ff6f61]/40"
                            : "border-[#27110f]/20"
                        }`}
                      />
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Unified Executive Profile Card */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMember.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="glass-card rounded-3xl overflow-hidden border border-[#27110f]/10 shadow-[0_20px_50px_-15px_rgba(39,17,15,0.14)]"
              >
                {/* Top Header Strip */}
                <div className="relative z-0 h-20 sm:h-24 bg-gradient-to-r from-[#ff6f61] via-[#e53170] to-[#9656a1] px-6 pt-5 flex items-start justify-between">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-semibold tracking-wide">
                    {activeMember.category} Team
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous team member"
                      onClick={handlePrev}
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-xs sm:text-sm font-semibold text-white/95 px-1.5 tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(teamMembers.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      aria-label="Next team member"
                      onClick={handleNext}
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative z-10 px-6 sm:px-8 pb-7">
                  {/* Avatar overlapping banner cleanly while Name & Role stay strictly below banner */}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
                    <img
                      src={activeMember.image}
                      alt={activeMember.name}
                      className="-mt-10 sm:-mt-12 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-white object-cover shadow-lg bg-white shrink-0 relative z-10"
                    />
                    <div className="pt-1 sm:pt-3">
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#27110f] leading-tight">
                        {activeMember.name}
                      </h3>
                      <span className="inline-block mt-1.5 bg-[#9656a1]/10 border border-[#9656a1]/25 text-[#9656a1] font-semibold px-3.5 py-1 rounded-full text-sm">
                        {activeMember.role}
                      </span>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="bg-[#f4eef5]/70 border border-[#27110f]/10 rounded-2xl p-5 mb-6">
                    <div className="flex items-start gap-3">
                      <Quote
                        size={20}
                        className="text-[#ff6f61] shrink-0 mt-0.5"
                      />
                      <p className="text-[#27110f]/85 leading-relaxed text-base sm:text-lg">
                        {activeMember.bio}
                      </p>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#f4eef5]">
                    <span className="text-sm font-medium text-[#7b7170]">
                      Connect with {activeMember.name.split(" ")[0]}
                    </span>

                    <div className="flex items-center gap-3">
                      <a
                        href={activeMember.linkedin}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] px-5 py-2.5 rounded-xl text-white text-sm sm:text-base font-semibold shadow-md shadow-[#ff6f61]/25 hover:scale-[1.02] transition"
                      >
                        <FaLinkedin />
                        LinkedIn
                      </a>

                      <a
                        href={activeMember.github}
                        className="inline-flex items-center gap-2 bg-white border border-[#27110f]/15 hover:border-[#ff6f61] hover:bg-[#f4eef5]/60 px-5 py-2.5 rounded-xl text-[#27110f] text-sm sm:text-base font-semibold shadow-sm hover:scale-[1.02] transition"
                      >
                        <FaGithub />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
