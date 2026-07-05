"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaTools,
} from "react-icons/fa";

export default function Skills() {

  const programming = [
    { name: "Python", level: 95 },
    { name: "Java", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "C", level: 75 },
  ];

  const frontend = [
    { name: "React", level: 92 },
    { name: "Next.js", level: 90 },
    { name: "Tailwind CSS", level: 94 },
    { name: "HTML / CSS", level: 95 },
  ];

  return (

    <section
      id="skills"
      className="relative overflow-hidden py-32"
    >

      {/* Background Glow */}

      <div className="absolute -left-40 top-40 w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="absolute right-0 bottom-20 w-[420px] h-[420px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Heading */}

        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:.8
          }}

          viewport={{
            once:true
          }}

          className="text-center"

        >

          <p className="text-purple-400 uppercase tracking-[5px] font-semibold">

            Technologies

          </p>

          <h2 className="section-title mt-4">

            My Skills

          </h2>

          <p className="section-subtitle">

            Technologies and tools that I use to build
            modern, scalable and beautiful applications.

          </p>

        </motion.div>

        
        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Programming */}

          <motion.div

            initial={{
              opacity:0,
              x:-60
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:.7
            }}

            viewport={{
              once:true
            }}

            className="card p-10"

          >

            <div className="flex items-center gap-5 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-3xl">

                <FaCode />

              </div>

              <div>

                <h3 className="text-3xl font-bold text-white">

                  Programming

                </h3>

                <p className="text-gray-400">

                  Languages

                </p>

              </div>

            </div>

            {programming.map((skill)=>(

              <div
                key={skill.name}
                className="mb-8"
              >

                <div className="flex justify-between mb-3">

                  <span className="text-white font-medium">

                    {skill.name}

                  </span>

                  <span className="text-purple-400">

                    {skill.level}%

                  </span>

                </div>

                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">

                  <motion.div

                    initial={{
                      width:0
                    }}

                    whileInView={{
                      width:`${skill.level}%`
                    }}

                    transition={{
                      duration:1.4
                    }}

                    className="h-full rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-500"

                  />

                </div>

              </div>

            ))}

          </motion.div>

          {/* Frontend */}

          <motion.div

            initial={{
              opacity:0,
              x:60
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:.7
            }}

            viewport={{
              once:true
            }}

            className="card p-10"

          >

            <div className="flex items-center gap-5 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-3xl">

                <FaLaptopCode />

              </div>

              <div>

                <h3 className="text-3xl font-bold text-white">

                  

                </h3>

                <p className="text-gray-400">

                

                </p>

              </div>

            </div>

            {frontend.map((skill)=>(

              <div
                key={skill.name}
                className="mb-8"
              >

                <div className="flex justify-between mb-3">

                  <span className="text-white font-medium">

                    {skill.name}

                  </span>

                  <span className="text-purple-400">

                    {skill.level}%

                  </span>

                </div>

                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">

                  <motion.div

                    initial={{
                      width:0
                    }}

                    whileInView={{
                      width:`${skill.level}%`
                    }}

                    transition={{
                      duration:1.4
                    }}

                    className="h-full rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-500"

                  />

                </div>

              </div>

            ))}

          </motion.div>

          {/* Continue in Part 2 */}
                    {/* Backend */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="card p-10"
          >

            <div className="flex items-center gap-5 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-3xl">
                <FaServer />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  Backend
                </h3>

                <p className="text-gray-400">
                  Development
                </p>
              </div>

            </div>

            {[
              { name: "Node.js", level: 88 },
              { name: "Express.js", level: 85 },
              { name: "REST API", level: 82 },
              { name: "Supabase", level: 84 },
            ].map((skill) => (

              <div
                key={skill.name}
                className="mb-8"
              >

                <div className="flex justify-between mb-3">

                  <span className="text-white font-medium">
                    {skill.name}
                  </span>

                  <span className="text-purple-400">
                    {skill.level}%
                  </span>

                </div>

                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.4 }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-500"
                  />

                </div>

              </div>

            ))}

          </motion.div>

          {/* Database & Tools */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="card p-10"
          >

            <div className="flex items-center gap-5 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-3xl">
                <FaTools />
              </div>

              <div>

                <h3 className="text-3xl font-bold text-white">
                  Tools
                </h3>

                <p className="text-gray-400">
                  Database & Utilities
                </p>

              </div>

            </div>

            <div className="grid grid-cols-2 gap-4">

              {[
                "Git",
                "GitHub",
                "VS Code",
                "MySQL",
                "Supabase",
                "Postman",
                "Vercel",
              ].map((tool) => (

                <motion.div
                  key={tool}
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                  }}
                  className="glass rounded-2xl border border-white/10 p-5 text-center text-white hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,.4)] transition-all"
                >
                  {tool}
                </motion.div>

              ))}

            </div>

          </motion.div>

        </div>

        {/* Currently Learning */}

        {/* Currently Learning */}

<motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="mt-56 pt-16"
>

  <h3 className="text-center text-5xl md:text-6xl font-extrabold text-white mb-20 tracking-wide">
    Currently Learning
  </h3>

  <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-x-12 gap-y-10">

    {[
      "Artificial Intelligence",
      "Machine Learning",
      "Cloud Computing",
      "Docker",
      "System Design",
      "DSA",
      "Open Source",
      "TypeScript",
    ].map((item) => (

      <motion.div
        key={item}
        whileHover={{
          scale: 1.08,
          y: -8,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
        }}
        className="
          text-white
          text-xl
          font-bold
          tracking-wide
          cursor-pointer
          transition-all
          duration-300
          hover:text-purple-300
        "
      >
        {item}
      </motion.div>

    ))}

  </div>

</motion.div>

        {/* Bottom Stats */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .5 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 mt-24"
        >

          {[
            {
              number: "5+",
              label: "Projects Built",
            },
            {
              number: "5+",
              label: "Technologies",
            },
            {
              number: "100+",
              label: "Coding Hours",
            },
            {
              number: "∞",
              label: "Learning Mindset",
            },
          ].map((item) => (

            <motion.div
              key={item.label}
              whileHover={{
                y: -10,
              }}
              className="card p-8 text-center"
            >

              <h2 className="text-5xl font-black bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-400">
                {item.label}
              </p>

            </motion.div>

          ))}

        </motion.div>

      </div>

    </section>

  );
}