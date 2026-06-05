import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-black py-16 text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-180px] left-[-120px] w-[400px] h-[400px] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-[-180px] right-[-120px] w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="uppercase tracking-[0.3em] text-cyan-300 text-[11px] mb-2">
            Professional Skills
          </p>

          <h2 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: categoryIndex * 0.05,
              }}
              whileHover={{
                y: -4,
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
                p-4
              "
            >
              {/* Glow */}
              <div
                className={`
                  absolute inset-0 opacity-0
                  group-hover:opacity-100
                  transition duration-500
                  bg-gradient-to-br
                  ${category.glow}
                `}
              />

              <div className="relative z-10">
                {/* Header */}
                <h3 className="text-base font-semibold text-cyan-300 mb-4">
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={index}
                        className="
                          flex items-center gap-2
                          rounded-lg
                          border border-white/10
                          bg-black/40
                          px-2.5 py-1.5
                          text-xs
                        "
                      >
                        {Icon ? (
                          <Icon size={14} className="text-white" />
                        ) : (
                          <span className="text-[10px] font-bold">
                            {skill.text}
                          </span>
                        )}

                        <span className="text-gray-200">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}