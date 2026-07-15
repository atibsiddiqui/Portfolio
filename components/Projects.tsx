"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "Women Safety Wrist Band(Final year project)",
    category: "AI • IoT",
    description:
      "An AI-powered wearable safety wrist band using TinyML, ESP32, GPS, MAX30102 and SIM800L to detect emergencies and automatically send live location alerts.",

    image: "/Projects/womensafetyband.png",

    technologies: [
      "ESP32",
      "TinyML",
      "TensorFlow",
      "GPS",
      "SIM800L",
      "Arduino",
    ],

  
    
  },

  {
    title: "EventSphere   (in process)",
  
    category: "Full Stack",

    description:
      "Modern event management platform featuring sponsor management, AI event planning, volunteer portal, QR attendance, analytics dashboard and certificate generation.",

   image: "/Projects/eventsphere.png",

    technologies: [
      "Next.js",
      "React",
      "Tailwind",
      "Supabase",
      "AI",
    ],

   
  },

  {
    title: "Digital Bank Management System",
    category: "Java",

    description:
      "A secure banking management system supporting account creation, balance management, authentication and transaction handling.",

    image: "/Projects/Bankmangement.png",


    technologies: [
      "Java",
      "MySQL",
      "Swing",
      "JDBC",
    ],

    github: "https://github.com/atibsiddiqui/Digital-Bank-Management-System",
    demo: "#",
  },
  {
  title: "Age Calculator",
  category: "Web Development",

  image: "/projects/age calculator.png",
  

  description:
    "A responsive web application that calculates a user's exact age in years, months, and days based on their date of birth. The project features a clean user interface, real-time validation, and accurate date calculations using JavaScript.",

  technologies: [
    "HTML",
    "CSS",
    "JavaScript",
  ],

  github: "https://github.com/atibsiddiqui/Age---calculator-",
  demo: "#",
},
];

export default function Projects() {

  return (

<section
id="projects"
className="relative py-32 overflow-hidden"
>

{/* Background Blur */}

<div className="absolute left-0 top-0 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[170px]" />

<div className="absolute right-0 bottom-0 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[170px]" />

<div className="container mx-auto px-6 relative z-10">

{/* Heading */}

<motion.div

initial={{ opacity:0, y:50 }}

whileInView={{ opacity:1, y:0 }}

transition={{ duration:.8 }}

viewport={{ once:true }}

className="text-center"

>

<p className="uppercase tracking-[6px] text-purple-400 font-semibold">

Portfolio

</p>

<h2 className="section-title mt-5">

Featured Projects

</h2>

<p className="section-subtitle">

A selection of projects demonstrating my skills in
Artificial Intelligence, Web Development,
Java, Full Stack Engineering and Problem Solving.

</p>

</motion.div>

{/* Filter Buttons */}

<div className="flex flex-wrap justify-center gap-5 mt-16 mb-20">

{[

].map((item)=>(

<div

key={item}

className="px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-gray-300 hover:text-white hover:border-purple-500 transition duration-300 cursor-pointer"

>

{item}

</div>

))}

</div>

{/* Projects Grid */}

<div className="grid lg:grid-cols-3 gap-10 items-stretch">

{projects.map((project,index)=>(

<motion.div

key={project.title}

initial={{ opacity:0, y:70 }}

whileInView={{ opacity:1, y:0 }}

transition={{
duration:.7,
delay:index*.2
}}

viewport={{ once:true }}

whileHover={{
y:-10
}}

className="card overflow-hidden h-full flex flex-col group"

>

{/* Project Image */}
{/* Project Image */}

<div className="relative h-64 overflow-hidden">

  <img
    src={project.image}
    alt={project.title}
    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
  />

  {/* Overlay */}

  <div className="absolute inset-0 bg-gradient-to-t from-[#070B17] via-[#070B17]/40 to-transparent" />

  {/* Category */}

  <div className="absolute bottom-5 left-5">

    <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-sm text-white font-semibold">

      {project.category}

    </span>

  </div>

</div>

{/* Content */}

<div className="p-8 flex flex-col flex-1">

  {/* Title */}

  <h3 className="text-3xl font-bold text-white group-hover:text-purple-300 transition">

    {project.title}

  </h3>

  {/* Description */}

  <p className="mt-5 text-gray-400 leading-8 flex-1">

    {project.description}

  </p>

  {/* Technologies */}

  <div className="flex flex-wrap gap-x-3 gap-y-3 mt-8">

    {project.technologies.map((tech) => (

      <span
        key={tech}
        className="
          px-4
          py-2
          rounded-full
          bg-purple-500/10
          border
          border-purple-500/20
          text-purple-300
          text-sm
          font-medium
          transition
          hover:bg-purple-500/20
          hover:border-purple-400
        "
      >

        {tech}

      </span>

    ))}

  </div>

  {/* Buttons */}

  <div className="flex flex-wrap gap-4 mt-10">

    <a
      href={project.github}
      target="_blank"
      className="
        flex
        items-center
        justify-center
        gap-2
        flex-1
        
        py-2
        rounded-xl
        border
        border-white/10
        bg-white/5
        text-white
        hover:border-purple-500
        hover:bg-purple-500/10
        transition
      "
    >

      <FaGithub />

      GitHub

    </a>

    

  </div>

</div>

</motion.div>

))}
      </div>

      {/* Stats Section */}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-4 gap-6 py-"
      >
        {[
          {
            number: "5+",
            title: "Featured Projects",
          },
          {
            number: "12+",
            title: "Technologies",
          },
          {
            number: "100%",
            title: "Responsive",
          },
          {
            number: "∞",
            title: "Learning",
          },
        ].map((item) => (
          <motion.div
            key={item.title}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="card p-8 text-center"
          >
            <h2 className="text-5xl font-black bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              {item.number}
            </h2>

            <p className="mt-4 text-gray-400 font-medium">
              {item.title}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* GitHub CTA */}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center mt-56"
      >
        <h3 className="text-5xl md:text-6xl font-bold text-white">
          Want to see more?
        </h3>

        <p className="mt-8 text-gray-400 max-w-3xl mx-auto leading-9 text-lg">
          Explore my GitHub profile to discover more projects based on
          Artificial Intelligence, Full Stack Development, Java,
          Machine Learning and modern web technologies. I'm always
          building, learning and experimenting with new ideas.
        </p>

        
      </motion.div>
    </div>
  </section>
  );
}