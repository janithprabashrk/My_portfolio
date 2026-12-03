import { useState } from "react";
import HeroSection from "./HeroSection";
import Navigation from "./Navigation";
import ProjectsShowcase from "./ProjectsShowcase";
import SkillsVisualization from "./SkillsVisualization";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import ExperienceSection from "./ExperienceSection";
import { profile } from "../data/profile";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { certificates } from "../data/certificates";
import CertificateCard from "./CertificateCard";
import { Link } from "react-router-dom";
import RobotAssistant from "./RobotAssistant";
import ParticleBackground from "./ParticleBackground";

function Home() {
  const [currentSection, setCurrentSection] = useState("hero");

  const handleSectionChange = (section: string) => {
    setCurrentSection(section);
  };

  return (
    <div className="relative min-h-screen bg-slate-900 text-white overflow-x-hidden">
      {/* Background Effects */}
      <ParticleBackground />

      {/* Navigation */}
      <Navigation onSectionChange={handleSectionChange} />

      {/* Main Content */}
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsShowcase />
        <SkillsVisualization />
        <AboutSection />
        {/* Certificates teaser */}
        <section id="certificates" className="relative z-10 py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00FFFF]">
                  Credentials
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-[#A020F0]">Certificates</span>
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  A few highlights. Explore the full list.
                </p>
              </div>
              <Link
                to="/certificates"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-[#FF007F] text-[#FF77AA] px-4 py-1.5 text-sm hover:bg-[#FF007F]/10 transition"
              >
                View all
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ...certificates.filter((c) => c.featured),
                ...certificates.filter((c) => !c.featured),
              ]
                .slice(0, 3)
                .map((c) => (
                <CertificateCard key={c.id} cert={c} />
              ))}
            </div>
          </div>
        </section>
        <ContactSection />
      </main>

      {/* Robot Assistant */}
      <RobotAssistant section={currentSection} />

      {/* Footer */}
      <footer className="relative bg-[#0D0D0D] border-t border-white/10 py-10 text-slate-400">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF007F]/60 to-transparent" />
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-lg font-semibold text-[#F5F5F5]">
              {profile.name} <span className="text-[#C0C0C0]">{profile.suffix}</span>
            </p>
            <p className="text-sm mt-1">
              {profile.role} · {profile.headline}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { href: profile.github, icon: <Github size={18} />, label: "GitHub", external: true },
              { href: profile.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn", external: true },
              { href: `mailto:${profile.email}`, icon: <Mail size={18} />, label: "Email", external: false },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#C0C0C0] transition-colors hover:border-[#FF007F] hover:text-[#FF77AA]"
              >
                {s.icon}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download={profile.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF007F] to-[#A020F0] px-4 py-2 text-sm font-medium text-white"
            >
              <Download size={16} />
              CV
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name} {profile.suffix} All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;
