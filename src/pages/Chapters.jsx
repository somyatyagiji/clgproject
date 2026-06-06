import { motion } from "framer-motion";
import { Plus, Users, Rocket, Heart } from "lucide-react";
import dbrauLogo from "../assets/dbrau-logo.png";
import IndiaMap from "../components/chapters/IndiaMap";
import { useState } from "react";
import ChapterApplicationModal from "../components/chapters/ChapterApplicationModal";

export default function Chapters() {
const [showChapterForm, setShowChapterForm] = useState(false);  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <span className="inline-block px-4 py-2 rounded-full border border-blue-500/30 bg-slate-900/60 text-blue-400 mb-6">
                OUR CHAPTERS
              </span>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                One Community.
                <br />
                Many Campuses.
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Infinite Possibilities.
                </span>
              </h1>

              <p className="mt-8 text-slate-400 text-lg max-w-xl">
                Nestlytics is growing across campuses. Join your college chapter
                or start one in your campus and become part of a student-led
                movement.
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="flex justify-center">
            <IndiaMap />
            </div>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-12">Our Chapters</h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* IET Chapter */}

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={dbrauLogo}
                  alt="DBRAU"
                  className="w-20 h-20 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-2xl font-bold">IET Agra</h3>

                  <p className="text-blue-400">Founding Chapter</p>
                </div>
              </div>

              <p className="text-slate-400 mb-8">
                The chapter where the Nestlytics journey began. Building a
                strong student community driven by curiosity, learning and
                collaboration.
              </p>

            </motion.div>

            {/* Start Chapter */}

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-slate-900/50 border-2 border-dashed border-blue-500/30 rounded-3xl p-8 flex flex-col justify-center items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-6">
                <Plus size={40} className="text-blue-400" />
              </div>

              <h3 className="text-3xl font-bold mb-4">
                Bring Nestlytics
                <br />
                To Your Campus
              </h3>

              <p className="text-slate-400 mb-8">
                Lead a chapter in your college, build a local community,
                organize events and create impact.
              </p>

              <button
                onClick={() => setShowChapterForm(true)}
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl"
              >
                Apply For Chapter
              </button>
            </motion.div>

            {/* Future Chapter */}

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center flex flex-col justify-center"
            >
              <h3 className="text-3xl font-bold mb-4">
                The Next Chapter Could Be Yours
              </h3>

              <p className="text-slate-400 mb-8">
                Your college could become the next Nestlytics chapter. Help us
                expand the community and empower more students.
              </p>

              <button className="border border-blue-500 text-blue-400 py-3 rounded-xl">
                Coming Soon
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}

      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center">
              <Users className="mx-auto mb-4 text-blue-400" size={40} />
              <h3 className="text-xl font-semibold mb-3">Student Led</h3>
              <p className="text-slate-400">
                Chapters are built by students, for students.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center">
              <Rocket className="mx-auto mb-4 text-purple-400" size={40} />
              <h3 className="text-xl font-semibold mb-3">Growth Focused</h3>
              <p className="text-slate-400">
                Learn together, build together, grow together.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center">
              <Users className="mx-auto mb-4 text-cyan-400" size={40} />
              <h3 className="text-xl font-semibold mb-3">Collaborative</h3>
              <p className="text-slate-400">
                A strong community powered by teamwork and mentorship.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center">
              <Heart className="mx-auto mb-4 text-pink-400" size={40} />
              <h3 className="text-xl font-semibold mb-3">Community Impact</h3>
              <p className="text-slate-400">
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
