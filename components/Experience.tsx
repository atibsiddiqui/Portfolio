"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "United Institute of Technology",
    role: "Summer Internship",
    duration: "Summer Internship",
    icon: "🎮",

    description:
      
  "Successfully completed a Summer Internship at United Institute of Technology, where I designed and developed a 2D game using Python and Pygame. During the internship, I implemented game mechanics, collision detection, event handling, animations, scoring system, debugging, and testing while gaining practical software development experience in game development.",
technologies: [
  "Python",
  "Pygame",
  "Game Development",
  "Object-Oriented Programming",
  "Collision Detection",
  "Debugging",
  "Problem Solving",
],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -left-32 top-20 w-[420px] h-[420px] rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="absolute -right-32 bottom-10 w-[420px] h-[420px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-purple-400 font-semibold">
            Experience
          </p>

          <h2 className="section-title mt-5">
            Summer Internship
          </h2>

          <p className="section-subtitle">
            Practical software development experience through real-world
            programming, project development and collaborative learning.
          </p>
        </motion.div>

        {/* Experience Card */}

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="card mt-16 p-10"
          >
            {/* Top */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              <div className="flex items-center gap-5">

                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-4xl shadow-lg">
                  {exp.icon}
                </div>

                <div>

                  <h3 className="text-3xl font-bold text-white">
                    {exp.role}
                  </h3>

                  <p className="text-purple-400 text-lg mt-1">
                    {exp.company}
                  </p>

                </div>

              </div>

              <span className="px-6 py-3 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium w-fit">
                {exp.duration}
              </span>

            </div>

            {/* Description */}

            <p className="mt-10 text-gray-300 leading-8 text-lg">
              {exp.description}
            </p>

            {/* Technologies */}

            <h4 className="mt-12 text-white font-bold text-xl">
              Technologies & Skills
            </h4>

            <div className="flex flex-wrap gap-4 mt-6">

              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-5 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium"
                >
                  {tech}
                </span>
              ))}

            </div>

            {/* Highlights */}

            <div className="grid md:grid-cols-2 gap-5 mt-12">

              {[
                "Developed a complete 2D game using Python and Pygame.",
  "Implemented collision detection and game physics.",
  "Designed player controls, animations, and scoring system.",
  "Performed debugging, testing, and gameplay optimization.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-5"
                >
                  <span className="text-green-400 text-xl">✓</span>

                  <p className="text-gray-300">
                    {item}
                  </p>
                </div>
              ))}

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}