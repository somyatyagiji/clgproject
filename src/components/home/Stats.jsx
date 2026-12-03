import { motion } from "framer-motion";

const stats = [
  {
    number: "1000+",
    label: "Active Members",
  },
  {
    number: "50+",
    label: "College Chapters",
  },
  {
    number: "30+",
    label: "Workshops Conducted",
  },
  {
    number: "20+",
    label: "Mentors",
  },
];

export default function Stats() {
  return (
    <section className="px-6 section-padding">
      <div className="max-w-7xl mx-auto">

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
             className="glass-card glow-border rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 hover:-translate-y-2"
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold gradient-text">
                {stat.number}
              </h2>

              <p className="text-[#7b7170] font-medium text-base sm:text-lg mt-3">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}