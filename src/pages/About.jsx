import { motion } from "framer-motion";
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
    <div className="bg-slate-950 text-white overflow-hidden">
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 blur-3xl" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block px-4 py-2 rounded-full border border-blue-500/30 bg-slate-900/50 text-blue-400"
          >
            Our Story
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-5xl md:text-7xl font-bold"
          >
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Nestlytics
            </span>
          </motion.h1>

          <p className="max-w-3xl mx-auto mt-8 text-slate-400 text-lg leading-relaxed">
            We are a youth-driven community united by curiosity, helping
            students move from confusion to clarity through structured learning,
            mentorship, projects and collaboration.
          </p>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-14">
            Mission & Vision
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 backdrop-blur-lg"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 mb-5">
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  {card.title}
                </h3>

                <p className="text-slate-400 leading-relaxed">
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto bg-slate-900/50 border border-slate-800 rounded-3xl p-10 md:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <div className="w-56 h-56 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-6xl font-bold mx-auto self-center">
                <img
                  src="/logo.png"
                  alt="Nestlytics Logo"
                  className="w-28 h-28 object-contain"
                />
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold mb-6">
                Built By Students,
                <span className="text-blue-400"> For Students</span>
              </h2>

              <p className="text-slate-400 mb-5 leading-relaxed">
                Nestlytics was born from a simple observation: students do not
                need more content, they need clarity.
              </p>

              <p className="text-slate-400 mb-5 leading-relaxed">
                They need guidance on what to learn, in what order, and why it
                matters. We aim to provide that structure through community,
                mentorship and practical learning.
              </p>

              <p className="text-slate-400 leading-relaxed">
                Every initiative at Nestlytics is built around curiosity,
                collaboration and growth.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-4xl font-bold mb-14">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              "Curiosity",
              "Mentorship",
              "Structure",
              "Inclusivity",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center"
              >
                <h3 className="text-xl font-semibold mb-4 text-blue-400">
                  {item}
                </h3>

                <p className="text-slate-400">
                  Building a community that empowers students to learn,
                  collaborate and grow together.
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-15">
       
      </section>
    </div>
  );
}