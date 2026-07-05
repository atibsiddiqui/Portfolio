"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

export default function Hero() {
  const socialLinks = [
    {
      icon: <FaGithub />,
      href: "https://github.com/atibsiddiqui",
      color: "hover:text-white",
    },
    {
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/in/mohd-atib/",
      color: "hover:text-blue-400",
    },
    {
      icon: <FaEnvelope />,
      href: "mailto:mohdatib25@gmail.com",
      color: "hover:text-red-400",
    },
    {
      icon: <FaPhone />,
      href: "tel:+916388345251",
      color: "hover:text-green-400",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28"
    >
      {/* Background Glow */}

      <div className="absolute -left-32 top-0 w-[450px] h-[450px] rounded-full bg-purple-600/20 blur-[150px]" />

      <div className="absolute -right-32 bottom-0 w-[450px] h-[450px] rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="z-20 flex flex-col"
          >

            {/* Greeting */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex w-fit items-center gap-2"
            >
              <span className="text-purple-300 font-medium">
                 Hello, I'm
              </span>
            </motion.div>

            {/* Name */}

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 leading-tight"
            >
              <span className="block text-6xl md:text-8xl font-black bg-gradient-to-r from-white via-purple-300 to-blue-300 bg-clip-text text-transparent">
                Mohd Atib
              </span>

              <span className="block mt-4 text-6xl md:text-8xl font-black bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                Siddiqui
              </span>
            </motion.h1>

            {/* Role */}

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 text-3xl md:text-4xl font-bold text-white"
            >
              Software Engineer • AI Enthusiast
            </motion.h2>

            {/* Description */}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 max-w-2xl text-lg leading-10 text-slate-300"
            >
              Passionate about building modern web applications,
              solving real-world problems with Artificial Intelligence,
              and developing scalable software solutions.

              <br />
              <br />

              I enjoy transforming innovative ideas into meaningful
              digital experiences through clean code, thoughtful design,
              and continuous learning.
            </motion.p>

            {/* Buttons */}

           
            {/* ---------- Continue in Part 1B ---------- */}
                        {/* Social Icons */}

            <div className="flex flex-wrap gap-6 mt-16">

              {socialLinks.map((item, index) => (

                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -8,
                    scale: 1.1,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className={`w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-2xl text-gray-300 ${item.color} hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,.4)] transition-all duration-300`}
                >
                  {item.icon}
                </motion.a>

              ))}

            </div>

            {/* Stats */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 text-center"
              >
                <h3 className="text-3xl font-bold text-purple-400">
                  5+
                </h3>

                <p className="text-gray-400 mt-2">
                  Projects
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 text-center"
              >
                <h3 className="text-3xl font-bold text-blue-400">
                  2+
                </h3>

                <p className="text-gray-400 mt-2">
                  Years Learning
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 text-center"
              >
                <h3 className="text-3xl font-bold text-pink-400">
                  10+
                </h3>

                <p className="text-gray-400 mt-2">
                  Technologies
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 text-center"
              >
                <h3 className="text-3xl font-bold text-green-400">
                  Open
                </h3>

                <p className="text-gray-400 mt-2">
                  For Internship
                </p>

              </motion.div>

            </div>

          </motion.div>

          {/* ================= RIGHT SIDE ================= */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center items-center mt-16 lg:mt-0"
          >

            {/* Background Glow */}

            <div className="absolute w-[520px] h-[520px] rounded-full bg-gradient-to-r from-purple-600/30 via-fuchsia-500/20 to-blue-500/30 blur-[120px]" />

            {/* Rotating Rings */}

            <div className="absolute w-[430px] h-[430px] rounded-full border border-purple-500/20 animate-spin [animation-duration:20s]" />

            <div className="absolute w-[380px] h-[380px] rounded-full border border-blue-500/20 animate-spin [animation-duration:15s] [animation-direction:reverse]" />

            {/* Profile Image */}

            <motion.div
              whileHover={{
                scale: 1.05,
                rotate: 2,
              }}
              transition={{
                duration: .4,
              }}
              className="relative z-20"
            >

              <img
                src="/profile.png"
                alt="Mohd Atib Siddiqui"
                className="w-80 h-80 md:w-[430px] md:h-[430px] rounded-full object-cover border-4 border-white/10 shadow-[0_0_80px_rgba(124,58,237,.45)]"
              />

            </motion.div>

            {/* ---------- Continue in Part 2 ---------- */}
                        {/* Floating Tech Badges */}

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute top-8 left-0 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 text-white font-semibold shadow-lg"
            >
              ⚛️ React
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute top-28 right-0 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 text-white font-semibold shadow-lg"
            >
              ▲ Next.js
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute bottom-28 left-0 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 text-white font-semibold shadow-lg"
            >
              🐍 Python
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3.8,
              }}
              className="absolute bottom-24 right-0 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 text-white font-semibold shadow-lg"
            >
              ☕ Java
            </motion.div>

            <motion.div
              animate={{
                y: [0, -12, 0],
                x: [0, 6, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4.5,
              }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600/80 to-blue-600/80 backdrop-blur-xl border border-purple-500/30 px-6 py-3 text-white font-semibold shadow-[0_0_30px_rgba(124,58,237,.4)]"
            >
              🤖 AI / ML
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute top-2 right-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-3 text-white font-semibold shadow-lg"
            >
              SupaBase
            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}