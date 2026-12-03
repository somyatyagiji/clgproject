import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaDiscord,
} from "react-icons/fa";
import {
  Compass,
  Building2,
  HeartHandshake,
  Code2,
  CalendarDays,
  Heart,
} from "lucide-react";
import logo from "../../assets/logo.png";

const FEATURE_PILLS = [
  {
    label: "Structured Roadmaps",
    icon: Compass,
    className: "bg-[#f8ce6a] text-[#27110f] border-[#ff8e3c]/40",
  },
  {
    label: "Campus Chapters",
    icon: Building2,
    className: "bg-[#ffa185] text-[#27110f] border-[#ff6f61]/40",
  },
  {
    label: "Peer Mentorship",
    icon: HeartHandshake,
    className: "bg-[#e53170] text-white border-[#e53170]/40",
  },
  {
    label: "Hands-On Projects",
    icon: Code2,
    className: "bg-[#9656a1] text-white border-[#9656a1]/40",
  },
  {
    label: "Tech Workshops",
    icon: CalendarDays,
    className: "bg-white text-[#27110f] border-[#27110f]/15",
  },
];

export default function Footer({ setShowForm }) {
  return (
    <footer className="mt-20 sm:mt-28 relative overflow-hidden">
      {/* Angled Top Transition matching reference silhouette in StudyTogether lavender-blush palette */}
      <div className="w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-16 block"
          aria-hidden="true"
        >
          <polygon
            points="0,68 420,8 1440,54 1440,72 0,72"
            className="fill-[#f4eef5]"
          />
        </svg>
      </div>

      {/* Main StudyTogether-Inspired Daylight Footer Surface */}
      <div className="bg-gradient-to-b from-[#f4eef5] via-[#faf6fb] to-white border-t border-[#9656a1]/15 relative">
        {/* Soft Ambient Highlights */}
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-[#ffa185]/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#9656a1]/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="container-custom pt-10 sm:pt-14 pb-10 relative z-10">
          {/* Headline Banner */}
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#27110f] leading-[1.35] sm:leading-[1.3] tracking-tight">
              Where{" "}
              <span className="inline-block bg-[#e53170] text-white px-3.5 py-0.5 rounded-lg -rotate-2 shadow-md shadow-[#e53170]/20 mx-1">
                Curiosity
              </span>{" "}
              Turns Into
              <br className="hidden sm:block" />{" "}
              <span className="inline-block bg-[#f8ce6a] text-[#27110f] px-3.5 py-0.5 rounded-lg -rotate-1 shadow-md shadow-[#f8ce6a]/30 mx-1 mt-1 sm:mt-0">
                Real-World
              </span>{" "}
              Capability!
            </h2>

            {/* 5 Feature Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-8 sm:mt-9">
              {FEATURE_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <span
                    key={pill.label}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border shadow-sm transition-transform hover:-translate-y-0.5 ${pill.className}`}
                  >
                    <Icon size={15} />
                    {pill.label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* 4-Column Footer Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10 lg:gap-12 mt-14 sm:mt-16 pt-12 border-t border-[#27110f]/10">
            {/* Brand + Socials */}
            <div>
              <Link to="/" className="inline-block">
                <img
                  src={logo}
                  alt="Nestlytics Logo"
                  className="h-14 sm:h-16 w-auto brightness-0"
                />
              </Link>

              <p className="text-[#7b7170] text-base mt-4 leading-relaxed max-w-xs">
                Turn curiosity into capability through structured roadmaps,
                mentorship, and campus communities.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-xl bg-white border border-[#27110f]/10 text-[#27110f] hover:bg-[#e53170] hover:text-white hover:border-[#e53170] shadow-sm flex items-center justify-center text-lg transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white border border-[#27110f]/10 text-[#27110f] hover:bg-[#ff6f61] hover:text-white hover:border-[#ff6f61] shadow-sm flex items-center justify-center text-lg transition"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="#"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-white border border-[#27110f]/10 text-[#27110f] hover:bg-[#27110f] hover:text-white hover:border-[#27110f] shadow-sm flex items-center justify-center text-lg transition"
                >
                  <FaGithub />
                </a>

                <a
                  href="#"
                  aria-label="Discord"
                  className="w-10 h-10 rounded-xl bg-white border border-[#27110f]/10 text-[#27110f] hover:bg-[#9656a1] hover:text-white hover:border-[#9656a1] shadow-sm flex items-center justify-center text-lg transition"
                >
                  <FaDiscord />
                </a>
              </div>
            </div>

            {/* Column 2: COMMUNITY */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9656a1] mb-4">
                Community
              </h3>

              <ul className="space-y-3 text-[15px] text-[#7b7170]">
                <li>
                  <Link to="/about" className="hover:text-[#ff6f61] transition">
                    About Nestlytics
                  </Link>
                </li>
                <li>
                  <Link to="/modules" className="hover:text-[#ff6f61] transition">
                    12-Week Modules
                  </Link>
                </li>
                <li>
                  <Link to="/chapters" className="hover:text-[#ff6f61] transition">
                    Campus Chapters
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-[#ff6f61] transition">
                    Events &amp; Workshops
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-[#ff6f61] transition">
                    Our Mentors &amp; Team
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: TRACKS */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9656a1] mb-4">
                Tracks
              </h3>

              <ul className="space-y-3 text-[15px] text-[#7b7170]">
                <li>
                  <Link
                    to="/modules?domain=Web%20Development"
                    className="hover:text-[#ff6f61] transition"
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    to="/modules?domain=AI%20%2F%20ML"
                    className="hover:text-[#ff6f61] transition"
                  >
                    AI / ML
                  </Link>
                </li>
                <li>
                  <Link
                    to="/modules?domain=Data%20Science"
                    className="hover:text-[#ff6f61] transition"
                  >
                    Data Science
                  </Link>
                </li>
                <li>
                  <Link
                    to="/modules?domain=Cyber%20Security"
                    className="hover:text-[#ff6f61] transition"
                  >
                    Cyber Security
                  </Link>
                </li>
                <li>
                  <Link
                    to="/modules?domain=Cloud%20Computing"
                    className="hover:text-[#ff6f61] transition"
                  >
                    Cloud &amp; Open Source
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: EXPLORE */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9656a1] mb-4">
                Explore
              </h3>

              <ul className="space-y-3 text-[15px] text-[#7b7170]">
                <li>
                  {setShowForm ? (
                    <button
                      type="button"
                      onClick={() => setShowForm(true)}
                      className="hover:text-[#ff6f61] transition cursor-pointer text-left"
                    >
                      Join Community
                    </button>
                  ) : (
                    <Link to="/" className="hover:text-[#ff6f61] transition">
                      Join Community
                    </Link>
                  )}
                </li>
                <li>
                  <Link to="/chapters" className="hover:text-[#ff6f61] transition">
                    Start a Campus Chapter
                  </Link>
                </li>
                <li>
                  <Link to="/chapters" className="hover:text-[#ff6f61] transition">
                    IET Agra Chapter
                  </Link>
                </li>
                <li>
                  <Link to="/modules" className="hover:text-[#ff6f61] transition">
                    Explore All Roadmaps
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[#27110f]/10 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#7b7170]">
              © 2026 Nestlytics. All rights reserved.
            </p>

            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#27110f]/10 text-sm text-[#27110f] shadow-sm">
              Built with <Heart size={14} className="text-[#e53170] fill-[#e53170]" /> &amp; Curiosity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
