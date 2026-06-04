import { motion } from "framer-motion";

export default function Hero({ setShowForm }) {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-6">
            🚀 Student-Led Learning & Growth Community
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight text-center lg:text-left">
            Turn Curiosity
            <br />
            Into Capability
          </h1>

          <p className="text-slate-400 mt-6 text-base sm:text-lg leading-relaxed max-w-xl text-center lg:text-left">
            Nestlytics helps students discover the right path,
            learn in-demand skills, connect with mentors,
            and grow through structured learning.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">

            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 px-8 py-4 rounded-xl hover:scale-105 transition-all duration-300"
            >
              Join Community
            </button>

            <button className="border border-slate-700 hover:border-blue-500 px-6 py-3 rounded-xl text-white transition">
              Explore Roadmaps
            </button>

          </div>

        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <div className="w-[350px] h-[350px] rounded-full bg-gradient-to-r from-blue-600 to-purple-600 blur-3xl opacity-30 absolute"></div>

          <img
            src="/icons.svg"
            alt="Hero"
            className="w-56 sm:w-72 lg:w-80 relative z-10"
          />

        </motion.div>

      </div>

    </section>
  );
}