"use client";

import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFileAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
    >

      {/* Background Glow */}

      <div className="absolute left-0 top-32 w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="absolute right-0 bottom-20 w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-[5px] text-purple-400 font-semibold">

            Contact

          </p>

          <h2 className="section-title mt-5">

            Let's Build Something Amazing

          </h2>

          <p className="section-subtitle">

            I'm currently open to Software Engineering,
            AI/ML, Web Development and Game Development
            Internship opportunities. Feel free to reach
            out anytime.

          </p>

        </motion.div>

        {/* Availability Badge */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-10"
        >

          <div className="px-6 py-3 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 font-semibold">

            🟢 Available for Internship Opportunities

          </div>

        </motion.div>

        {/* Contact Card */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="card mt-20 p-10 md:p-14"
        >

          {/* Contact Info */}

          <div className="grid md:grid-cols-2 gap-10">

            <div className="space-y-8">

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-xl">

                  👤

                </div>

                <div>

                  <h4 className="text-gray-400">

                    Name

                  </h4>

                  <p className="text-white text-lg font-semibold">

                    Mohd Atib

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-xl">

                  <FaEnvelope />

                </div>

                <div>

                  <h4 className="text-gray-400">

                    Email

                  </h4>

                  <p className="text-white text-lg">

                    mohdatib25@gmail.com

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl">

                  <FaPhone />

                </div>

                <div>

                  <h4 className="text-gray-400">

                    Phone

                  </h4>

                  <p className="text-white text-lg">

                    +91 6388345251

                  </p>

                </div>

              </div>

            </div>

            {/* Right Side */}

            <div className="space-y-8">

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl">

                  <FaMapMarkerAlt />

                </div>

                <div>

                  <h4 className="text-gray-400">

                    Location

                  </h4>

                  <p className="text-white text-lg">

                    Uttar Pradesh, India

                  </p>

                </div>

              </div>

              <div>

                <h3 className="text-2xl font-bold text-white">

                  Let's Connect

                </h3>

                <p className="text-gray-400 leading-8 mt-4">

                  Whether you have an internship opportunity,
                  project collaboration, freelance work,
                  hackathon invitation, or simply want to
                  connect, I'd love to hear from you.

                </p>

              </div>

            </div>

          </div>

          {/* ---------- Continue in Part 2 ---------- */}
                    {/* Divider */}

          <div className="h-px w-full bg-white/10 my-12" />

          {/* Social Icons */}

          <div className="flex flex-wrap justify-center gap-6">

            {/* GitHub */}

            {/* Social Icons */}

<div className="flex flex-wrap gap-6 mt-16">

  {/* GitHub */}

  <motion.a
    whileHover={{ y: -8, scale: 1.08 }}
    href="https://github.com/atibsiddiqui"
    target="_blank"
    rel="noopener noreferrer"
    className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center"
  >
    <img
      src="/contact/github.png"
      alt="GitHub"
      className="w-9 h-9 object-contain"
    />
  </motion.a>

  {/* LinkedIn */}

  <motion.a
    whileHover={{ y: -8, scale: 1.08 }}
    href="https://www.linkedin.com/in/mohd-atib/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center"
  >
    <img
      src="/contact/linkedin.png"
      alt="LinkedIn"
      className="w-9 h-9 object-contain"
    />
  </motion.a>

  {/* Gmail */}

  <motion.a
    whileHover={{ y: -8, scale: 1.08 }}
    href="mailto:mohdatib25@gmail.com"
    className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center"
  >
    <img
      src="/contact/gmail.png"
      alt="Gmail"
      className="w-9 h-9 object-contain"
    />
  </motion.a>

  {/* Phone */}

  <motion.a
    whileHover={{ y: -8, scale: 1.08 }}
    href="tel:+916388345251"
    className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center"
  >
    <img
      src="/contact/phone.png"
      alt="Phone"
      className="w-8 h-8 object-contain"
    />
  </motion.a>

</div>

            {/* Resume */}

           <motion.a
  whileHover={{ y: -8, scale: 1.1 }}
  href="/resume.pdf"
  target="_blank"
  className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-2xl text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300"
>
  <FaFileAlt />
</motion.a>

            {/* LeetCode */}

           

          </div>

          {/* Buttons */}

          <div className="flex flex-wrap justify-center gap-6 mt-14">

            <motion.a
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{
                scale: .95,
              }}
              href="/resume.pdf"
              target="_blank"
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold hover:border-purple-500 transition"
            >

              📄 Download Resume

            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{
                scale: .95,
              }}
              href="mailto:mohdatib25@gmail.com"
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold hover:border-purple-500 transition"
            >

              ✉ Send Email

            </motion.a>

          </div>

        </motion.div>

        {/* Footer */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >

          <div className="h-px bg-white/10 mb-8" />

          <p className="text-gray-400">

            © {new Date().getFullYear()} Mohd Atib • Built with
            <span className="text-purple-400 font-semibold"> Next.js </span>
            &
            <span className="text-blue-400 font-semibold"> Tailwind CSS</span>

          </p>

          <p className="text-gray-500 mt-3">

            Designed & Developed by Mohd Atib

          </p>

        </motion.div>

      </div>

    </section>

  );
}