import {
  FaCode,
  FaBrain,
  FaChartLine,
  FaShieldAlt,
  FaCloud,
  FaPaintBrush,
  FaGithub,
} from "react-icons/fa";

import { motion } from "framer-motion";

const domains = [
  {
    icon: <FaCode />,
    title: "Web Development",
    desc: "Build modern websites and web applications."
  },
  {
    icon: <FaBrain />,
    title: "AI / ML",
    desc: "Explore artificial intelligence and machine learning."
  },
  {
    icon: <FaChartLine />,
    title: "Data Science",
    desc: "Turn data into insights and decisions."
  },
  {
    icon: <FaShieldAlt />,
    title: "Cybersecurity",
    desc: "Learn to protect systems and networks."
  },
  {
    icon: <FaCloud />,
    title: "Cloud Computing",
    desc: "Deploy and scale applications in the cloud."
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    desc: "Design beautiful and user-friendly experiences."
  },
  {
    icon: <FaGithub />,
    title: "Open Source",
    desc: "Contribute and collaborate on real projects."
  },
];

export default function DomainExplorer() {
  return (
    <section className="section-padding px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

         <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
            Explore. Learn. Grow.
          </h2>

          <p className="text-slate-400 mt-4">
            Choose your path and begin your journey.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {domains.map((domain, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card glow-border rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-4xl text-blue-400 mb-4">
                {domain.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {domain.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed">
                {domain.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}