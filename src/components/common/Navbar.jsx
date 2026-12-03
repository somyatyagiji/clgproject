import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Brain,
  BarChart3,
  ShieldCheck,
  Cloud,
  Palette,
  GitBranch,
  Compass,
  Target,
  HeartHandshake,
  CalendarDays,
  Sparkles,
  MapPin,
  Building2,
  Rocket,
} from "lucide-react";
import logo from "../../assets/logo.png";

const NAV_DROPDOWNS = [
  {
    label: "About",
    to: "/about",
    widthClass: "w-80",
    items: [
      {
        title: "Our Story",
        desc: "Why Nestlytics was built for students",
        to: "/about",
        icon: Compass,
      },
      {
        title: "Mission & Vision",
        desc: "Clarity, mentorship, and practical skills",
        to: "/about",
        icon: Target,
      },
      {
        title: "Core Values",
        desc: "Curiosity, inclusivity, and growth",
        to: "/about",
        icon: HeartHandshake,
      },
    ],
  },
  {
    label: "Modules",
    to: "/modules",
    widthClass: "w-[560px]",
    grid: true,
    items: [
      {
        title: "Web Development",
        desc: "HTML to full React apps",
        to: "/modules?domain=Web%20Development",
        icon: Code2,
      },
      {
        title: "AI / ML",
        desc: "Python, ML & neural nets",
        to: "/modules?domain=AI%20%2F%20ML",
        icon: Brain,
      },
      {
        title: "Data Science",
        desc: "Analytics, SQL & storytelling",
        to: "/modules?domain=Data%20Science",
        icon: BarChart3,
      },
      {
        title: "Cyber Security",
        desc: "Networks, Linux & security",
        to: "/modules?domain=Cyber%20Security",
        icon: ShieldCheck,
      },
      {
        title: "Cloud Computing",
        desc: "AWS, Docker & CI/CD",
        to: "/modules?domain=Cloud%20Computing",
        icon: Cloud,
      },
      {
        title: "UI / UX Design",
        desc: "Figma, systems & prototyping",
        to: "/modules?domain=UI%20%2F%20UX%20Design",
        icon: Palette,
      },
      {
        title: "Open Source",
        desc: "Git workflows & PRs",
        to: "/modules?domain=Open%20Source",
        icon: GitBranch,
      },
    ],
  },
  {
    label: "Events",
    to: "/events",
    widthClass: "w-80",
    items: [
      {
        title: "Upcoming Sessions",
        desc: "Live talks, cohorts, and meetups",
        to: "/events",
        icon: CalendarDays,
      },
      {
        title: "Workshops & Bootcamps",
        desc: "Hands-on weekend build sprints",
        to: "/events",
        icon: Sparkles,
      },
    ],
  },
  {
    label: "Chapters",
    to: "/chapters",
    widthClass: "w-84",
    items: [
      {
        title: "All Campus Chapters",
        desc: "Explore our growing student network",
        to: "/chapters",
        icon: MapPin,
      },
      {
        title: "IET Agra Chapter",
        desc: "Where the Nestlytics movement began",
        to: "/chapters",
        icon: Building2,
      },
      {
        title: "Start a Chapter",
        desc: "Bring Nestlytics to your college",
        to: "/chapters",
        icon: Rocket,
      },
    ],
  },
];

export default function Navbar({ setShowForm }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 py-2 text-[15px] lg:text-base font-medium transition-colors ${
      isActive ? "text-[#ff6f61]" : "text-[#27110f]/80 hover:text-[#ff6f61]"
    }`;

  const activeDropdown = NAV_DROPDOWNS.find(
    (nav) => nav.label === openDropdown
  );

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-[#27110f]/10 shadow-[0_4px_20px_-10px_rgba(39,17,15,0.08)]"
    >
      <div className="container-custom py-2.5 sm:py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            setOpenDropdown(null);
          }}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Nestlytics Logo"
            className="h-10 sm:h-12 w-auto brightness-0"
          />
        </Link>

        {/* Desktop Menu with Single Shared Dropdown Box */}
        <div
          className="hidden md:flex items-center gap-6 lg:gap-8 relative"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <NavLink
            to="/"
            onMouseEnter={() => setOpenDropdown(null)}
            className={navLinkClass}
          >
            Home
          </NavLink>

          {NAV_DROPDOWNS.map((nav) => {
            const isHovered = openDropdown === nav.label;

            return (
              <NavLink
                key={nav.label}
                to={nav.to}
                onMouseEnter={() => setOpenDropdown(nav.label)}
                onClick={() => setOpenDropdown(null)}
                className={({ isActive }) =>
                  `py-2 text-[15px] lg:text-base font-medium transition-colors ${
                    isActive || isHovered
                      ? "text-[#ff6f61]"
                      : "text-[#27110f]/80 hover:text-[#ff6f61]"
                  }`
                }
              >
                {nav.label}
              </NavLink>
            );
          })}

          {/* Single Persistent Dropdown Box */}
          <AnimatePresence>
            {activeDropdown && (
              <motion.div
                key="navbar-single-dropdown"
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[560px]"
              >
                <div className="bg-white border border-[#27110f]/10 rounded-2xl p-4 shadow-[0_24px_60px_-12px_rgba(39,17,15,0.18)]">
                  <div className="px-2 pb-2.5 mb-2 border-b border-[#f4eef5] flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9656a1]">
                      {activeDropdown.label}
                    </span>
                    <Link
                      to={activeDropdown.to}
                      onClick={() => setOpenDropdown(null)}
                      className="text-sm font-medium text-[#7b7170] hover:text-[#ff6f61] transition"
                    >
                      View {activeDropdown.label} →
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {activeDropdown.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={`${activeDropdown.label}-${item.title}`}
                          to={item.to}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#f4eef5]/80 transition group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#9656a1]/10 border border-[#9656a1]/20 text-[#9656a1] flex items-center justify-center shrink-0 group-hover:bg-[#ff6f61] group-hover:border-[#ff6f61] group-hover:text-white transition">
                            <Icon size={19} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-base font-semibold text-[#27110f] group-hover:text-[#ff6f61] transition leading-snug">
                              {item.title}
                            </div>
                            <div className="text-sm text-[#7b7170] leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] px-5 py-2.5 rounded-xl text-white font-semibold shadow-md shadow-[#ff6f61]/25 cursor-pointer transition-all duration-300"
          >
            Join Community
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden text-[#27110f] text-3xl p-1 cursor-pointer"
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
            className="md:hidden bg-white border-t border-[#27110f]/10 overflow-y-auto max-h-[80vh] shadow-lg"
          >
            <div className="flex flex-col p-5 gap-2 text-[#27110f]">
              <NavLink
                to="/"
                className="py-2 px-2 font-medium rounded-lg hover:bg-[#f4eef5]"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </NavLink>

              {NAV_DROPDOWNS.map((nav) => {
                const expanded = mobileExpanded === nav.label;

                return (
                  <div key={nav.label} className="border-b border-[#f4eef5] pb-1">
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={nav.to}
                        className="py-2 px-2 font-medium flex-1"
                        onClick={() => setMenuOpen(false)}
                      >
                        {nav.label}
                      </NavLink>
                      <button
                        type="button"
                        aria-label={`Toggle ${nav.label} submenu`}
                        onClick={() =>
                          setMobileExpanded(expanded ? null : nav.label)
                        }
                        className="p-2 text-[#7b7170] cursor-pointer"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${
                            expanded ? "rotate-180 text-[#ff6f61]" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {expanded && (
                      <div className="pl-3 pb-2 space-y-1">
                        {nav.items.map((item) => (
                          <Link
                            key={item.title}
                            to={item.to}
                            onClick={() => setMenuOpen(false)}
                            className="block py-2 px-3 text-base font-medium text-[#7b7170] hover:text-[#ff6f61] rounded-lg hover:bg-[#f4eef5]/70"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-col gap-4 pt-3">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setShowForm(true);
                  }}
                  className="bg-gradient-to-r from-[#ff6f61] to-[#ff8e3c] hover:from-[#e53170] hover:to-[#ff6f61] py-3 rounded-xl text-white font-semibold shadow-md shadow-[#ff6f61]/25 cursor-pointer transition-all duration-300"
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
