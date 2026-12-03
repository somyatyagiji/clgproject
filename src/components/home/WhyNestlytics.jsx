import { motion } from "framer-motion";
import {
  FaRoute,
  FaUsers,
  FaUserGraduate,
  FaLaptopCode,
} from "react-icons/fa";

const benefits = [
  {
    icon: <FaRoute />,
    title: "Structured Learning",
    description:
      "Follow clear learning paths instead of feeling lost about what to learn next.",
  },
  {
    icon: <FaUsers />,
    title: "Community Support",
    description:
      "Learn alongside students who share the same passion for growth and technology.",
  },
  {
    icon: <FaUserGraduate />,
    title: "Mentorship",
    description:
      "Get guidance from experienced mentors and seniors who have already walked the path.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Practical Experience",
    description:
      "Build projects, attend workshops, and gain hands-on experience that matters.",
  },
];

export default function WhyNestlytics() {
  return (
    <section className="section-padding px-6">
      <div className="container-custom">

        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
            Why Nestlytics?
          </h2>

          <p className="text-[#7b7170] text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            We help students move from confusion to clarity through guidance,
            mentorship, community, and practical learning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {benefits.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card glow-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ff6f61]/10 border border-[#ff6f61]/25 flex items-center justify-center text-2xl text-[#ff6f61] mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#27110f] mb-3">
                {item.title}
              </h3>

              <p className="text-[#7b7170] text-base leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}