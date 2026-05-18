import { motion } from "framer-motion";

export default function Portfolio() {
  const projects = [
    {
      title: "AI Resume Analyzer",
      desc: "An AI-powered web app that analyzes resumes and provides suggestions using NLP.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/ASVATH-T/AI-JOB-PORTAL",
    },
    {
      title: "E-Commerce Dashboard",
      desc: "Responsive admin dashboard with analytics and authentication.",
      tech: ["React", "Tailwind", "Firebase"],
      link: "https://github.com/ASVATH-T/E-COMMERCE-DASHBOARD",
    },
    {
      title: "Smart Task Manager",
      desc: "Task management app with productivity tracking.",
      tech: ["React", "Redux", "Express"],
      link: "https://github.com/ASVATH-T/SMART-TASK-MANAGER",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "GitHub",
    "REST APIs",
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur z-50">
        <h1 className="text-2xl font-bold tracking-wide">ASVATH</h1>

        <div className="flex flex-wrap justify-center gap-5 text-sm">
          <a href="#about" className="hover:text-gray-400 transition">
            About
          </a>

          <a href="#skills" className="hover:text-gray-400 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-gray-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-gray-400 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col justify-center items-center text-center px-6 py-32"
      >
        <p className="uppercase tracking-[8px] text-gray-400 mb-4 text-sm">
          Front-End Developer
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-4xl">
          Building Modern & Responsive Web Experiences
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl text-lg leading-8">
          AIML student passionate about front-end development, modern UI design,
          and creating scalable web applications.
        </p>

        <div className="flex gap-5 mt-10 flex-wrap justify-center">
          <a
            href="#projects"
            className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf.pdf"
            download
            className="bg-gray-800 px-8 py-4 rounded-2xl hover:bg-gray-700 transition"
          >
            Download Resume
          </a>
        </div>

        <img
          src="/profile.jpg"
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-gray-700 shadow-2xl mt-10"
        />
      </motion.section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">About Me</h2>

            <p className="text-gray-400 leading-8 text-lg">
              I am a passionate front-end developer and AIML engineering student
              focused on building responsive, user-friendly, and visually modern
              web applications.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl shadow-2xl border border-gray-800">
            <div className="space-y-5">
              <div>
                <p className="text-gray-500">Experience</p>
                <h3 className="text-xl font-semibold">
                  Front-End Development
                </h3>
              </div>

              <div>
                <p className="text-gray-500">Education</p>
                <h3 className="text-xl font-semibold">B.Tech AIML</h3>
              </div>

              <div>
                <p className="text-gray-500">Focus</p>
                <h3 className="text-xl font-semibold">React & Modern UI</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 md:px-20 py-24 bg-gray-950">
        <h2 className="text-4xl font-bold mb-14 text-center">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-black border border-gray-800 rounded-2xl p-6 text-center hover:-translate-y-2 transition duration-300 shadow-lg"
            >
              <h3 className="font-semibold text-lg">{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-24">
        <h2 className="text-4xl font-bold mb-14 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-950 border border-gray-800 rounded-3xl overflow-hidden hover:scale-[1.03] transition duration-300 shadow-2xl"
            >
              <div className="h-52 bg-gradient-to-br from-gray-800 to-black"></div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-black border border-gray-700 px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="inline-block bg-white text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-24 bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let’s Connect</h2>

          <p className="text-gray-400 text-lg leading-8 mb-10">
            Interested in working together or discussing opportunities? Feel
            free to reach out.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 flex-wrap">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=asvath1662004@gmail.com"
              className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/ASVATH-T"
              className="border border-gray-700 px-8 py-4 rounded-2xl hover:bg-black transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/asvath-t"
              className="border border-blue-700 px-8 py-4 rounded-2xl hover:bg-blue-900 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800 text-gray-500 text-sm">
        © 2026 Asvath. All Rights Reserved.
      </footer>
    </div>
  );
}