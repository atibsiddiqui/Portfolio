"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaLocationDot,
  FaHeart,
} from "react-icons/fa6";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-32"
    >

      {/* Background Glow */}

      <div className="absolute -top-32 left-0 w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-[150px]" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >

          <p className="text-purple-400 font-semibold tracking-[4px] uppercase">
            Get To Know Me
          </p>

          <h2 className="section-title mt-4">
            About Me
          </h2>

          <p className="section-subtitle">
            Passionate about building modern software,
            AI-powered applications and digital experiences
            that create real-world impact.
          </p>

        </motion.div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >

            {/* Glow */}

            <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-purple-600/20 via-fuchsia-500/15 to-blue-500/20 blur-[120px]"></div>

            {/* Floating Border */}

            <motion.div

              animate={{
                rotate:360
              }}

              transition={{
                repeat:Infinity,
                duration:25,
                ease:"linear"
              }}

              className="absolute w-[420px] h-[420px] rounded-full border border-purple-500/20"

            />

            {/* Image */}

            <motion.div

              whileHover={{
                scale:1.04
              }}

              className="relative z-20"

            >

              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 blur-3xl opacity-40"></div>

              <Image
                src="/profile.png"
                alt="Atib"
                width={420}
                height={420}
                className="relative w-[350px] h-[350px] lg:w-[420px] lg:h-[420px] rounded-full object-cover border-4 border-white/10 shadow-[0_0_60px_rgba(124,58,237,.35)]"
              />

            </motion.div>

            {/* Floating Card */}

            <motion.div

              animate={{
                y:[0,-12,0]
              }}

              transition={{
                repeat:Infinity,
                duration:4
              }}

              className="absolute bottom-5 -right-5 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-5 shadow-2xl"

            >

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-2xl">

                  <FaLaptopCode />

                </div>

                <div>

                  <h3 className="text-white font-bold text-lg">
                    Full Stack
                  </h3>

                  <p className="text-gray-400 text-sm">
                    Developer
                  </p>

                </div>
                

              </div>

            </motion.div>

          </motion.div>
          


          {/* RIGHT SIDE */}

          <motion.div

            initial={{
              opacity:0,
              x:70
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:.8
            }}

            viewport={{
              once:true
            }}

          >

            <p className="text-purple-400 font-semibold tracking-[3px] uppercase">
              Who Am I?
            </p>

            <h2 className="text-5xl md:text-6xl font-black text-white mt-5 leading-tight">

              Software Engineer

              <br />

              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">

                & AI Enthusiast

              </span>

            </h2>

            <p className="mt-8 text-gray-300 text-lg leading-9">

              Hello! I'm

              <span className="text-purple-400 font-semibold">
                {" "}Mohd Atib Siddiqui
              </span>,

              a Computer Science Engineering student passionate
              about software engineering, artificial intelligence,
              and creating innovative digital products.

              <br /><br />

              I love designing premium user experiences,
              developing scalable web applications,
              and continuously learning modern technologies
              that solve real-world challenges.

            </p>

            {/* Continue in Part 2 */}
                        {/* Information Cards */}

            <div className="grid md:grid-cols-3 gap-5 mt-12">

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-2xl mb-5">
                  <FaUserGraduate />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Education
                </h3>

                <p className="mt-3 text-gray-400 leading-7">
                  B.Tech
                  <br />
                  Computer Science Engineering
                  <br />
                  2023 - 2027
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-2xl mb-5">
                  💼
                </div>

                <h3 className="text-xl font-bold text-white">
                  Experience
                </h3>

                <p className="mt-3 text-gray-400 leading-7">
                  Software Development
                  <br />
                  Web Development
                  <br />
                  AI Projects
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-2xl mb-5">
                  <FaLocationDot />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Location
                </h3>

                <p className="mt-3 text-gray-400 leading-7">
                  Prayagraj
                  <br />
                  Uttar Pradesh
                  <br />
                  India 🇮🇳
                </p>

              </motion.div>

            </div>

            {/* What I Love */}

            <div className="mt-20">

             
              <div className="grid grid-cols-2 gap-5">

                {[
                  "💻 Software Development",
                  "🤖 Artificial Intelligence",
                  "🌐 Full Stack Development",
                  "🚀 Product Building",
                  "📈 Problem Solving",
                  "📚 Continuous Learning",
                ].map((item) => (

                  <motion.div
                    key={item}
                    whileHover={{
                      scale: 2.05,
                    }}
                    className="glass rounded-2xl p-5 text-white text-center border border-white/10"
                  >
                    {item}
                  </motion.div>

                ))}

              </div>

            </div>

            {/* Quick Facts */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <h2 className="text-4xl font-black text-purple-400">
                  5+
                </h2>

                <p className="text-gray-400 mt-2">
                  Projects
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <h2 className="text-4xl font-black text-blue-400">
                  5+
                </h2>

                <p className="text-gray-400 mt-2">
                  Technologies
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <h2 className="text-3xl font-black text-pink-400">
                  AI
                </h2>

                <p className="text-gray-400 mt-2">
                  Enthusiast
                </p>

              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <h2 className="text-3xl font-black text-green-400">
                  Open
                </h2>

                <p className="text-gray-400 mt-2">
                  Internship
                </p>

              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}