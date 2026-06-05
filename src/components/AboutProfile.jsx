import { motion } from "framer-motion";
import { profile } from "../data/profile";

export default function AboutProfile() {
  return (
    <section
      id="profile"
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px]" />
      <div className="absolute bottom-[-150px] right-[-100px] w-[350px] h-[350px] bg-cyan-500/20 blur-[120px]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.35em] text-purple-400 text-xs mb-3">
            Personal Information
          </p>

          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            About Me
          </h2>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 mb-14"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-400 text-sm mb-1">Full Name</p>
              <p className="font-semibold text-lg">{profile.personal.name}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Nickname</p>
              <p className="font-semibold text-lg">
                {profile.personal.nickname}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Nationality</p>
              <p className="font-semibold text-lg">
                {profile.personal.nationality}
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Location</p>
              <p className="font-semibold text-lg">{profile.personal.region}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Gender</p>
              <p className="font-semibold text-lg">{profile.personal.gender}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Address</p>
              <p className="font-semibold text-lg">
                {profile.personal.address}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl font-bold text-center mb-10">Education</h2>

          <div className="space-y-6">
            {profile.education.map((edu, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-gradient-to-r from-purple-500/10 via-transparent to-cyan-500/10" />

                <div className="relative">
                  <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs mb-4">
                    {edu.level}
                  </span>

                  <h3 className="text-xl font-bold">{edu.school}</h3>

                  {edu.major && (
                    <p className="text-gray-300 mt-2">{edu.major}</p>
                  )}

                  {edu.note && (
                    <p className="text-gray-400 text-sm mt-3">{edu.note}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
