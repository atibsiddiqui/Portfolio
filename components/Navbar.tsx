"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
    { name: "Resume", href: "/resume.pdf", external: true },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6"
    >
      <nav className="w-[94%] max-w-7xl">

        {/* Navbar */}
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl px-8 py-4 shadow-[0_15px_50px_rgba(124,58,237,0.25)]">

          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 via-fuchsia-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/40">
              A
            </div>

            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-white via-purple-300 to-blue-300 bg-clip-text text-transparent">
                Atib
              </h1>

              <p className="text-xs text-gray-400">
                Software Engineer
              </p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.li
                key={link.name}
                whileHover={{ y: -2 }}
              >
                <a
                  href={link.href}
                  target={link.external ? "_blank" : "_self"}
                  rel={link.external ? "noopener noreferrer" : ""}
                  className="relative text-gray-300 font-medium hover:text-white transition group"
                >
                  {link.name}

                  <span className="absolute left-0 -bottom-2 h-[2px] w-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </motion.li>
            ))}
          </ul>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden mt-4 rounded-full border border-white/10 bg-[#120824]/90 backdrop-blur-3xl shadow-[0_15px_50px_rgba(124,58,237,0.30)] px-6 py-4 overflow-x-auto"
            >
              <div className="flex items-center gap-6 whitespace-nowrap">

                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.external ? "_blank" : "_self"}
                    rel={link.external ? "noopener noreferrer" : ""}
                    onClick={() => setMenuOpen(false)}
                    className="relative text-gray-300 hover:text-white transition group"
                  >
                    {link.name}

                    <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ))}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </nav>
    </motion.header>
  );
}