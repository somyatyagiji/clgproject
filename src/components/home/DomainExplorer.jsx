import {
  FaCode,
  FaBrain,
  FaChartLine,
  FaShieldAlt,
  FaCloud,
  FaPaintBrush,
  FaGithub,
} from "react-icons/fa";
import { ArrowRight, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const domains = [
  {
    icon: <FaCode />,
    title: "Web Development",
    query: "Web Development",
    desc: "Build modern websites and full-stack web applications.",
    accent: "from-[#ff6f61] to-[#ff8e3c]",
    iconBg: "bg-[#ff6f61]/10 border-[#ff6f61]/25 text-[#ff6f61]",
  },
  {
    icon: <FaBrain />,
    title: "AI / ML",
    query: "AI / ML",
    desc: "Explore artificial intelligence and machine learning models.",
    accent: "from-[#9656a1] to-[#e53170]",
    iconBg: "bg-[#9656a1]/10 border-[#9656a1]/25 text-[#9656a1]",
  },
  {
    icon: <FaChartLine />,
    title: "Data Science",
    query: "Data Science",
    desc: "Turn raw datasets into clear insights and decisions.",
    accent: "from-[#ff8e3c] to-[#f8ce6a]",
    iconBg: "bg-[#ff8e3c]/10 border-[#ff8e3c]/25 text-[#ff8e3c]",
  },
  {
    icon: <FaShieldAlt />,
    title: "Cybersecurity",
    query: "Cyber Security",
    desc: "Learn to secure networks, systems, and applications.",
    accent: "from-[#e53170] to-[#ff6f61]",
    iconBg: "bg-[#e53170]/10 border-[#e53170]/25 text-[#e53170]",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Computing",
    query: "Cloud Computing",
    desc: "Deploy, containerize, and scale applications in the cloud.",
    accent: "from-[#9656a1] to-[#ff6f61]",
    iconBg: "bg-[#9656a1]/10 border-[#9656a1]/25 text-[#9656a1]",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    query: "UI / UX Design",
    desc: "Design intuitive interfaces and memorable user experiences.",
    accent: "from-[#ff6f61] to-[#ffa185]",
    iconBg: "bg-[#ff6f61]/10 border-[#ff6f61]/25 text-[#ff6f61]",
  },
  {
    icon: <FaGithub />,
    title: "Open Source",
    query: "Open Source",
    desc: "Collaborate on real repositories and ship pull requests.",
    accent: "from-[#27110f] to-[#9656a1]",
    iconBg: "bg-[#27110f]/5 border-[#27110f]/15 text-[#27110f]",
  },
];

export default function DomainExplorer() {
  return (
    <section className="section-padding px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9656a1]/10 border border-[#9656a1]/25 text-[#9656a1] text-sm font-semibold mb-4">
            <Compass size={15} /> Learning Tracks
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold gradient-text">
            Explore, Learn &amp; Grow
          </h2>

          <p className="text-[#7b7170] text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            Choose a structured 12-week domain track and build real-world skills step by step.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {domains.map((domain, index) => (
            <motion.div
              key={domain.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group relative glass-card glow-border rounded-2xl p-6 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Top Gradient Accent Bar */}
              <div
                className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${domain.accent} opacity-80 group-hover:opacity-100 transition-opacity`}
              />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 ${domain.iconBg}`}
                  >
                    {domain.icon}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f4eef5] text-[#7b7170]">
                    12 Weeks
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#27110f] mb-2.5 group-hover:text-[#ff6f61] transition-colors">
                  {domain.title}
                </h3>

                <p className="text-[#7b7170] text-base leading-relaxed">
                  {domain.desc}
                </p>
              </div>

              <Link
                to={`/modules?domain=${encodeURIComponent(domain.query)}`}
                className="mt-5 pt-4 border-t border-[#f4eef5] inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#ff6f61] group-hover:gap-2.5 transition-all"
              >
                Explore Roadmap <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}

          {/* 8th Balanced CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.42 }}
            className="rounded-2xl p-6 bg-gradient-to-br from-[#ff6f61] via-[#e53170] to-[#9656a1] text-white shadow-xl shadow-[#ff6f61]/25 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 sm:col-span-2 lg:col-span-2 xl:col-span-1"
          >
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 border border-white/25 mb-5">
                All Roadmaps
              </span>

              <h3 className="text-2xl font-bold mb-2.5 leading-snug">
                Not sure where to start?
              </h3>

              <p className="text-white/90 text-base leading-relaxed">
                Compare every weekly curriculum and find the domain that fits your goals best.
              </p>
            </div>

            <Link
              to="/modules"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-white text-[#e53170] hover:bg-[#f4eef5] font-semibold text-base px-4 py-3 rounded-xl shadow-sm transition"
            >
              Browse All Modules <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
