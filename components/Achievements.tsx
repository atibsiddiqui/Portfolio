"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const achievements = [
  {
    title: "Coca-Cola Sponsorship",
    organization: "Coca-Cola",
    image: "/achievements/cocacola.png",

    description:
      "Successfully secured sponsorship from Coca-Cola for college events by communicating with company representatives, preparing sponsorship proposals, and managing sponsor relations.",

    tags: [
      "Leadership",
      "Communication",
      "Negotiation",
      "Sponsorship",
    ],
  },

  {
    title: "IEEE Student Branch",
    organization: "IEEE",
    image: "/achievements/ieee.png",

    description:
      "Actively contributed to IEEE Student Branch by participating in technical workshops, seminars, and community-driven events while strengthening teamwork and technical skills.",

    tags: [
      "IEEE",
      "Leadership",
      "Networking",
      "Teamwork",
    ],
  },

  {
    title: "Official Spokesperson",
    organization: "College Events",
    image: "/achievements/spokeperson.png",

    description:
      "Represented the organizing committee as the official spokesperson by interacting with sponsors, guests, and participants while ensuring smooth communication during college events.",

    tags: [
      "Public Speaking",
      "Leadership",
      "Communication",
      "Event Management",
    ],
  },

  {
    title: "TEDx Organizing Team",
    organization: "TEDx",
    image: "/achievements/tedx.png",

    description:
      "Contributed to the TEDx organizing team by assisting in event planning, speaker coordination, logistics, and successful event execution.",

    tags: [
      "TEDx",
      "Organization",
      "Teamwork",
      "Management",
    ],
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-20 w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="absolute right-0 bottom-20 w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[150px]" />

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
            Achievements
          </p>

          <h2 className="section-title mt-5">
            Milestones & Recognition
          </h2>

          <p className="section-subtitle">
            A journey of leadership, technical growth, event management,
            sponsorship, and community involvement that shaped my
            professional and personal development.
          </p>

        </motion.div>

       {/* Achievement Cards */}

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">

  {achievements.map((achievement, index) => (

    <motion.div
      key={achievement.title}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.03,
      }}
      className="group card overflow-hidden h-full"
    >

      {/* Logo Banner */}

      <div className="relative h-44 flex items-center justify-center overflow-hidden">

        {/* Glow */}

        <div className="absolute w-56 h-56 rounded-full bg-purple-500/15 blur-3xl group-hover:scale-125 transition duration-700" />

        <Image
          src={achievement.image}
          alt={achievement.title}
          width={120}
          height={120}
          className="relative object-contain transition duration-500 group-hover:scale-110"
        />

      </div>

      {/* Content */}

      <div className="px-7 pb-8">

        <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">

          {achievement.organization}

        </span>

        <h3 className="text-2xl font-bold text-white mt-5">

          {achievement.title}

        </h3>

        <p className="text-gray-300 leading-7 mt-5 text-[15px]">

          {achievement.description}

        </p>

        {/* Tags */}

        <div className="flex flex-wrap gap-2 mt-6">

          {achievement.tags.map((tag) => (

            <span
              key={tag}
              className="px-3 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium"
            >
              {tag}
            </span>

          ))}

        </div>

        {/* Footer */}

        <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">

          <span className="text-gray-400 text-sm">

            Achievement

          </span>

          <span className="text-purple-400 font-semibold group-hover:translate-x-2 transition">

            ★ Featured

          </span>

        </div>

      </div>

    </motion.div>

  ))}

        </div>

        {/* Achievement Statistics */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mt-32"
        >

          {[
            {
              number: "10+",
              title: "Major Achievements",
            },
            {
              number: "100+",
              title: "People Connected",
            },
            {
              number: "05+",
              title: "Events Managed",
            },
            {
              number: "∞",
              title: "Learning Never Stops",
            },
          ].map((item) => (

            <motion.div
              key={item.title}
              whileHover={{
                y: -8,
                scale: 1.04,
              }}
              className="card p-8 text-center"
            >

              <h2 className="text-5xl font-black bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">

                {item.number}

              </h2>

              <p className="mt-4 text-gray-400">

                {item.title}

              </p>

            </motion.div>

          ))}

        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-36"
        >

          <h3 className="text-5xl md:text-6xl font-bold text-white">

            Every Achievement Begins
            <br />
            With a Single Step.

          </h3>

          <p className="mt-8 text-gray-400 text-lg leading-9 max-w-3xl mx-auto">

            Every experience has strengthened my technical knowledge,
            leadership abilities, communication skills, and confidence.
            I continue to learn, innovate, and contribute while preparing
            for exciting opportunities in Software Engineering,
            Artificial Intelligence, and Full Stack Development.

          </p>

          <motion.a
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: 0.97,
            }}
            href="#contact"
            className="px-10 py-6 rounded-full border border-white/20 bg-white/7 backdrop-blur-xl text-white font-semibold hover:border-purple-600transition"
          >

            Let's Connect →

          </motion.a>

        </motion.div>

      </div>

    </section>

  );
}