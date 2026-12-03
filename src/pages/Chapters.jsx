import { motion } from "framer-motion";
import { Plus, Users, Rocket, Heart } from "lucide-react";
import dbrauLogo from "../assets/dbrau-logo.png";
import IndiaMap from "../components/chapters/IndiaMap";
import { useState } from "react";
import ChapterApplicationModal from "../components/chapters/ChapterApplicationModal";

export default function Chapters() {
  const [showChapterForm, setShowChapterForm] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4eef5] via-white to-[#f4eef5] text-[#27110f] overflow-hidden">
      {/* Hero */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left */}
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-2 rounded-full border border-[#9656a1]/25 bg-[#9656a1]/10 text-[#9656a1] font-semibold text-xs sm:text-sm mb-6 shadow-sm">
                OUR CHAPTERS
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-[#27110f] leading-tight">
                One Community
                <br />
                Many Campuses
                <br />
                <span className="gradient-text">
                  Infinite Possibilities
                </span>
              </h1>

              <p className="mt-6 sm:mt-8 text-[#7b7170] text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
                Nestlytics is growing across campuses. Join your college chapter
                or start one in your campus and become part of a student-led
                movement.
              </p>
            </div>

            {/* Map */}
            <div className="flex justify-center">
              <IndiaMap />
            </div>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-[#27110f] mb-10 sm:mb-12">Our Chapters</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* IET Chapter */}

            <motion.div
              whileHover={{ y: -8 }}
              className="glass-card glow-border rounded-3xl p-6 sm:p-8 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={dbrauLogo}
                  alt="DBRAU"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shrink-0 border border-[#27110f]/10"
                />

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#27110f]">IET Agra</h3>

                  <p className="text-[#ff6f61] font-medium text-sm sm:text-base">Founding Chapter</p>
                </div>
              </div>

              <p className="text-[#7b7170] mb-4 sm:mb-8">
                The chapter where the Nestlytics journey began. Building a
                strong student community driven by curiosity, learning and
                collaboration.
              </p>

            </motion.div>

            {/* Start Chapter */}

            <motion.div
              whileHover={{ y: -8 }}
              className="glass-card border-2 border-dashed border-[#ff6f61]/45 rounded-3xl p-6 sm:p-8 flex flex-col justify-center items-center text-center transition-all duration-300"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#ff6f61]/10 border border-[#ff6f61]/25 flex items-center justify-center mb-6">
                <Plus size={36} className="text-[#ff6f61]" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#27110f] mb-4">
                Bring Nestlytics
                <br />
                To Your Campus
              </h3>

              <p className="text-[#7b7170] mb-6 sm:mb-8">
                Lead a chapter in your college, build a local community,
                organize events and create impact.
              </p>

              <button
                onClick={() => setShowChapterForm(true)}
                className="bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-[#ff6f61]/25 cursor-pointer transition"
              >
                Apply For Chapter
              </button>
            </motion.div>

            {/* Future Chapter */}

            <motion.div
              whileHover={{ y: -8 }}
              className="glass-card glow-border rounded-3xl p-6 sm:p-8 text-center flex flex-col justify-center md:col-span-2 lg:col-span-1 transition-all duration-300"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-[#27110f] mb-4">
                The Next Chapter Could Be Yours
              </h3>

              <p className="text-[#7b7170] mb-6 sm:mb-8">
                Your college could become the next Nestlytics chapter. Help us
                expand the community and empower more students.
              </p>

              <button
                type="button"
                disabled
                className="border border-[#9656a1]/30 bg-[#9656a1]/10 text-[#9656a1] font-medium py-3 px-6 rounded-xl cursor-default"
              >
                Coming Soon
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}

      <section className="pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            <div className="glass-card glow-border rounded-3xl p-8 text-center transition-all duration-300">
              <Users className="mx-auto mb-4 text-[#ff6f61]" size={40} />
              <h3 className="text-xl font-semibold text-[#27110f] mb-3">Student Led</h3>
              <p className="text-[#7b7170]">
                Chapters are built by students, for students.
              </p>
            </div>

            <div className="glass-card glow-border rounded-3xl p-8 text-center transition-all duration-300">
              <Rocket className="mx-auto mb-4 text-[#9656a1]" size={40} />
              <h3 className="text-xl font-semibold text-[#27110f] mb-3">Growth Focused</h3>
              <p className="text-[#7b7170]">
                Learn together, build together, grow together.
              </p>
            </div>

            <div className="glass-card glow-border rounded-3xl p-8 text-center transition-all duration-300">
              <Users className="mx-auto mb-4 text-[#ff8e3c]" size={40} />
              <h3 className="text-xl font-semibold text-[#27110f] mb-3">Collaborative</h3>
              <p className="text-[#7b7170]">
                A strong community powered by teamwork and mentorship.
              </p>
            </div>

            <div className="glass-card glow-border rounded-3xl p-8 text-center transition-all duration-300">
              <Heart className="mx-auto mb-4 text-[#e53170]" size={40} />
              <h3 className="text-xl font-semibold text-[#27110f] mb-3">Community Impact</h3>
              <p className="text-[#7b7170]">
                Creating opportunities and helping students succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <ChapterApplicationModal
  show={showChapterForm}
  setShow={setShowChapterForm}
/>
    </div>
  );
}
