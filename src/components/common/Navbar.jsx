import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/logo.png";

export default function Navbar({ setShowForm }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800"
    >
      <div className="container-custom py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Nestlytics Logo"
            className="h-8 sm:h-10 w-auto"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-slate-300">
          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-blue-400 transition">
            About
          </Link>

          <Link to="/modules" className="hover:text-blue-400 transition">
            Modules
          </Link>

          <Link to="/events" className="hover:text-blue-400 transition">
            Events
          </Link>

          <Link to="/chapters" className="hover:text-blue-400 transition">
            Chapters
          </Link>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white transition-all duration-300"
          >
            Join Community
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-slate-900 border-t border-slate-800 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-5 text-white">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>

              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>

              <Link to="/modules" onClick={() => setMenuOpen(false)}>
                Modules
              </Link>

              <Link to="/events" onClick={() => setMenuOpen(false)}>
                Events
              </Link>

              <Link to="/chapters" onClick={() => setMenuOpen(false)}>
                Chapters
              </Link>

              <div className="flex flex-col gap-4">
                <button
                  onClick={() => {
                    setShowForm(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg text-white transition-all duration-300"
                >
                  Join Community
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
