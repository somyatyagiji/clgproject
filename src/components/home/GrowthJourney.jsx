import { motion } from "framer-motion";
import {
  FaUsers,
  FaCompass,
  FaMap,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaUsers />,
    title: "Join Community",
  },
  {
    icon: <FaCompass />,
    title: "Choose Domain",
  },
  {
    icon: <FaMap />,
    title: "Follow Roadmap",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Learn With Mentors",
  },
  {
    icon: <FaLaptopCode />,
    title: "Build Projects",
  },
  {
    icon: <FaBriefcase />,
    title: "Get Internship Ready",
  },
];

export default function GrowthJourney() {
  return (
   <section className="section-padding px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

         <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
            Your Growth Journey
          </h2>

          <p className="text-slate-400 mt-4">
            A roadmap to transform curiosity into capability.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
             className="glass-card glow-border rounded-2xl p-5 sm:p-6 text-center transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-4xl text-blue-400 flex justify-center mb-4">
                {step.icon}
              </div>

              <h3 className="text-white font-semibold">
                {step.title}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}