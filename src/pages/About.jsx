import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import {
  Target,
  Eye,
  Compass,
  Users,
  Code,
  Sprout,
} from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Target size={30} />,
      title: "Our Mission",
      text: "To create a structured, community-driven learning ecosystem that empowers students with practical skills, career clarity, and confidence.",
    },
    {
      icon: <Eye size={30} />,
      title: "Our Vision",
      text: "To become India's most impactful student-led tech community where curiosity fuels growth and mentorship replaces gatekeeping.",
    },
    {
      icon: <Compass size={30} />,
      title: "From Confusion to Clarity",
      text: "We help students navigate technology with structured guidance, practical roadmaps and real-world learning.",
    },
    {
      icon: <Users size={30} />,
      title: "Community First",
      text: "Grow alongside peers, collaborate freely and learn together in a supportive environment.",
    },
    {
      icon: <Code size={30} />,
      title: "Practical Learning",
      text: "Workshops, projects, hackathons and hands-on experiences that build real skills.",
    },
    {
      icon: <Sprout size={30} />,
      title: "Growth Mindset",
      text: "Develop confidence, discipline and continuous learning habits for long-term success.",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-[#f4eef5] via-white to-[#f4eef5] text-[#27110f] overflow-hidden">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-[#ffa185]/20 to-[#9656a1]/15 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block px-4 py-2 rounded-full border border-[#9656a1]/25 bg-[#9656a1]/10 text-[#9656a1] font-medium text-xs sm:text-sm shadow-sm"
          >
            Our Story
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-3xl sm:text-5xl lg:text-7xl font-extrabold text-[#27110f]"
          >
            About{" "}
            <span className="gradient-text">
              Nestlytics
            </span>
          </motion.h1>

          <p className="max-w-3xl mx-auto mt-6 sm:mt-8 text-[#7b7170] text-base sm:text-lg leading-relaxed">
            We are a youth-driven community united by curiosity, helping
            students move from confusion to clarity through structured learning,
            mentorship, projects and collaboration.
          </p>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-[#27110f] mb-10 sm:mb-14">
            Mission & Vision
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="glass-card glow-border rounded-3xl p-6 sm:p-8 transition-all duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-[#ff6f61]/10 border border-[#ff6f61]/25 text-[#ff6f61] mb-5">
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold text-[#27110f] mb-4">
                  {card.title}
                </h3>

                <p className="text-[#7b7170] leading-relaxed">
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto glass-card rounded-3xl p-6 sm:p-10 md:p-16">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">

            <div>
              <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#ff6f61] via-[#e53170] to-[#9656a1] shadow-xl shadow-[#ff6f61]/25 flex items-center justify-center p-4 mx-auto self-center">
                <img
                  src={logo}
                  alt="Nestlytics Logo"
                  className="w-40 h-40 sm:w-48 sm:h-48 object-contain"
                />
              </div>
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl font-bold text-[#27110f] mb-5 sm:mb-6">
                Built By Students,
                <span className="text-[#ff6f61]"> For Students</span>
              </h2>

              <p className="text-[#7b7170] mb-5 leading-relaxed">
                Nestlytics was born from a simple observation: students do not
                need more content, they need clarity.
              </p>

              <p className="text-[#7b7170] mb-5 leading-relaxed">
                They need guidance on what to learn, in what order, and why it
                matters. We aim to provide that structure through community,
                mentorship and practical learning.
              </p>

              <p className="text-[#7b7170] leading-relaxed">
                Every initiative at Nestlytics is built around curiosity,
                collaboration and growth.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-3xl sm:text-4xl font-bold text-[#27110f] mb-10 sm:mb-14">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

            {[
              "Curiosity",
              "Mentorship",
              "Structure",
              "Inclusivity",
            ].map((item, i) => (
              <div
                key={i}
                className="glass-card glow-border rounded-3xl p-6 sm:p-8 text-center transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 sm:mb-4 text-[#ff6f61]">
                  {item}
                </h3>

                <p className="text-[#7b7170]">
                  Building a community that empowers students to learn,
                  collaborate and grow together.
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
}