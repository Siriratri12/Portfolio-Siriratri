// About.jsx

import { motion } from "framer-motion";

export default function About() {
  const infoCards = [
    {
      icon: "🎓",
      title: "Education",
      description:
        "Bachelor’s Degree in Information and Communication Technology",
      color: "from-purple-500/20 to-pink-500/10",
      text: "text-purple-300",
    },
    {
      icon: "💼",
      title: "Experience",
      description: "Web Applications, Information Systems & Digital Solutions",
      color: "from-cyan-500/20 to-blue-500/10",
      text: "text-cyan-300",
    },
    {
      icon: "🚀",
      title: "Goal",
      description:
        "Contribute to organizations through technology and innovation",
      color: "from-pink-500/20 to-purple-500/10",
      text: "text-pink-300",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-20 px-6 bg-black text-white overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-purple-600/15 blur-3xl rounded-full" />

      <div className="absolute bottom-[-200px] right-[-150px] w-[450px] h-[450px] bg-pink-500/10 blur-3xl rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-purple-400 mb-4">
            Introduction
          </p>

          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-300 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
            About Me
          </h2>
        </motion.div>

        {/* MAIN CARD */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            relative
            rounded-[36px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-2xl
            overflow-hidden
            shadow-[0_0_80px_rgba(168,85,247,0.12)]
          "
        >
          {/* Hologram Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5" />

          {/* Top Glow */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />

          <div className="relative grid lg:grid-cols-[1.4fr_0.9fr] gap-16 items-center p-6 md:p-10">
            {/* LEFT */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-black leading-tight"
              >
                Applying technology and{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  problem-solving skills
                </span>{" "}
                to support organizational growth.
              </motion.h3>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="space-y-5 mt-8"
              >
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                  My name is{" "}
                  <span className="text-purple-300 font-semibold">
                    Siriratri Uttamamunee
                  </span>{" "}
                  (Pray). I graduated with a Bachelor's degree in Information
                  and Communication Technology from Prince of Songkla University
                  in 2025. Throughout my studies and internships, I gained
                  experience in information systems, web applications, and
                  digital technologies.
                </p>

                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                  I have experience working with information systems,
                  database-driven applications, dashboards, and digital
                  solutions. My background includes system development, data
                  management, user interface design, and technology
                  implementation.
                </p>

                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                  I am passionate about learning, continuous improvement, and
                  applying technology to solve practical problems. I enjoy
                  working in collaborative environments and contributing to
                  projects that create value for organizations and users.
                </p>
              </motion.div>

              {/* INFO CARDS */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-10"
              >
                {infoCards.map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{
                      y: -4,
                      scale: 1.015,
                    }}
                    className="
                      group
                      relative
                      overflow-hidden
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      backdrop-blur-xl
                      px-4
                      py-4
                    "
                  >
                    <div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br ${item.color}`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg">
                          {item.icon}
                        </div>

                        <h4
                          className={`text-sm font-bold tracking-wide ${item.text}`}
                        >
                          {item.title}
                        </h4>
                      </div>

                      <p className="text-[11px] leading-relaxed text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT CARD */}
            <div className="relative flex justify-center items-start">
              <motion.div
                animate={{
                  rotate: [-3, 3, -3],
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.03,
                  rotate: 0,
                }}
                className="relative mt-8"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-pink-500/20 to-cyan-500/20 blur-3xl rounded-[32px]" />

                <div className="relative w-[260px] rounded-[32px] overflow-hidden border border-white/10 bg-[#111318]/90 backdrop-blur-2xl shadow-2xl">
                  <div className="p-5">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-purple-300">
                      Portfolio
                    </p>

                    <h3 className="text-xl font-black mt-3 leading-tight">
                      ICT
                      <br />
                      Graduate
                    </h3>
                  </div>

                  <div className="px-5">
                    <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-cyan-500/10 p-5">
                      <p className="text-gray-300 leading-relaxed text-sm">
                        Information Systems • Web Applications • Data Management
                        • Digital Solutions
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {[
                          "Information Systems",
                          "Web Development",
                          "Database",
                          "Dashboard",
                          "Digital Technology",
                        ].map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full text-[11px] border border-white/10 bg-white/5 text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-5 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] text-gray-500">Status</p>

                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-xs text-gray-300">Available</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-[10px] text-gray-500">Location</p>
                      <p className="text-xs text-gray-300">
                        Songkhla, Thailand
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
