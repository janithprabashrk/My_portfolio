import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experience } from "../data/profile";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 bg-[#0D0D0D] overflow-hidden">
      {/* Soft brand glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#A020F0]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#FF007F]/15 blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-14"
        >
          <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#00FFFF]">
            Where I've worked
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-[#A020F0]">Experience</span>
          </h2>
          <p className="text-[#C0C0C0] max-w-2xl mx-auto">
            Building production systems for institutional finance and enterprise API platforms
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical rail */}
          <div className="absolute left-5 md:left-7 top-2 bottom-2 w-px bg-gradient-to-b from-[#FF007F] via-[#A020F0] to-transparent" />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-80px" }}
                className="relative pl-14 md:pl-20"
              >
                {/* Rail node */}
                <div className="absolute left-0 md:left-2 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FF007F] to-[#A020F0] shadow-lg shadow-[#FF007F]/40 ring-4 ring-[#0D0D0D]">
                  <Briefcase size={18} className="text-white" />
                </div>

                {/* Gradient-border card */}
                <div className="group rounded-2xl p-px bg-gradient-to-br from-[#FF007F]/50 via-[#392e4e] to-[#00FFFF]/30 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(160,32,240,0.25)]">
                  <div className="rounded-2xl bg-[#0b0714]/95 backdrop-blur-sm p-6 md:p-8">
                    <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-1">
                          <h3 className="font-display text-2xl font-bold text-[#F5F5F5]">
                            {job.role}
                          </h3>
                          {job.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                              <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                              </span>
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-lg">
                          <span className="font-semibold text-[#FF77AA]">{job.company}</span>
                          {job.team && <span className="text-[#C0C0C0]"> · {job.team}</span>}
                        </p>
                      </div>
                      <div className="flex flex-row md:flex-col gap-3 md:gap-1 md:items-end text-sm text-[#C0C0C0] shrink-0">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} className="text-[#00FFFF]" />
                          {job.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-[#00FFFF]" />
                          {job.location}
                        </span>
                      </div>
                    </header>

                    <div className="grid gap-4 md:grid-cols-3 mb-6">
                      {job.highlights.map((h) => (
                        <div
                          key={h.title}
                          className="rounded-xl border border-[#392e4e] bg-[#1A1A1A]/50 p-4 transition-colors duration-300 hover:border-[#A020F0]/60"
                        >
                          <h4 className="text-sm font-semibold text-[#F5F5F5] mb-2">{h.title}</h4>
                          <p className="text-sm leading-relaxed text-[#C0C0C0]">{h.text}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#FF007F]/30 bg-[#FF007F]/10 px-3 py-1 text-xs font-medium text-[#FF77AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
