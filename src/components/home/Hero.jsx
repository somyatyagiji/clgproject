import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroVisual from "../../assets/hero-visual.jpg";

export default function Hero({ setShowForm }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-12 overflow-hidden">

      {/* Soft StudyTogether daylight ambient washes */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#ffa185]/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#9656a1]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-12 items-center relative z-10">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left"
        >

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9656a1]/10 border border-[#9656a1]/25 text-[#9656a1] font-medium text-sm sm:text-base mb-6 shadow-sm">
            🚀 Student-Led Learning & Growth Community
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-[#27110f] tracking-tight leading-[1.1]">
            Turn Curiosity
            <br />
            <span className="gradient-text">Into Capability</span>
          </h1>

          <p className="text-[#7b7170] mt-5 sm:mt-6 text-lg sm:text-xl leading-relaxed max-w-xl">
            Nestlytics helps students discover the right path,
            learn in-demand skills, connect with mentors,
            and grow through structured learning.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto justify-center lg:justify-start">

            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] text-white font-semibold text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl shadow-lg shadow-[#ff6f61]/25 hover:scale-[1.03] cursor-pointer transition-all duration-300"
            >
              Join Community
            </button>

            <Link
              to="/modules"
              className="bg-white border border-[#27110f]/15 hover:border-[#ff6f61] hover:bg-[#f4eef5]/50 px-6 py-3.5 sm:py-4 rounded-xl text-[#27110f] font-semibold text-base text-center shadow-sm transition"
            >
              Explore Roadmaps
            </Link>

          </div>

        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center"
        >

          <div className="w-64 h-64 sm:w-[380px] sm:h-[380px] rounded-full bg-gradient-to-tr from-[#ffa185]/45 via-[#ff6f61]/30 to-[#9656a1]/35 blur-3xl opacity-85 absolute pointer-events-none" />

          <img
            src={heroVisual}
            alt="Nestlytics learning roadmap, analytics, and mentorship illustration"
            className="w-full max-w-sm sm:max-w-lg lg:max-w-xl relative z-10 mix-blend-multiply select-none [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_98%)]"
          />

        </motion.div>

      </div>

    </section>
  );
}