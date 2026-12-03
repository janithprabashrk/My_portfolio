import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download, Github, Linkedin, ArrowRight, MapPin } from "lucide-react";
import styled from "styled-components";
import SplashCursor from "./SplashCursor";
import LetterGlitch from "./LetterGlitch";
import { profile, stats } from "../data/profile";

// Hyperspeed pulls in three.js + postprocessing; load it in its own chunk so the
// hero text renders immediately and the effect fades in once ready.
const HyperspeedBackground = lazy(() =>
  import("./Hyperspeed").then((m) => ({
    default: () => <m.default effectOptions={m.hyperspeedPresets.one} />,
  })),
);

const HeroSectionContainer = styled.section`
  min-height: 100vh;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  /* Darker blue background behind the Hyperspeed canvas */
  background-color: #081226;
  color: white;
  position: relative;
  overflow: hidden; /* prevent any inner overscan from creating visual gaps */
`;

declare global {
  interface Window {
    particlesJS: any;
  }
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
});

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          tickingRef.current = false;
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true } as any);
    return () => window.removeEventListener("scroll", handleScroll as any);
  }, []);

  const parallaxValue = scrollY * 0.3;

  const scrollTo = (selector: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <HeroSectionContainer id="hero">
      {/* Hero background effect (Hyperspeed) */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HyperspeedBackground />
        </Suspense>
      </div>
      {/* Glitch letters overlay as a subtle foreground (above background, below content) */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <LetterGlitch
          glitchColors={["#2b1e48", "#7b2cbf", "#FF007F", "#2AA9FF"]}
          glitchSpeed={110}
          smooth
          outerVignette
          centerVignette={false}
          opacity={0.07}
        />
      </div>
      {/* Readability scrim behind the text column */}
      <div className="absolute inset-0 z-[3] pointer-events-none bg-gradient-to-r from-[#081226]/80 via-[#081226]/30 to-transparent" />
      {/* Fluid cursor effect overlay (above backgrounds, below main content) */}
      <SplashCursor />

      <div className="container mx-auto px-4 z-10 pt-28 pb-24 lg:pt-24">
        <div
          className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]"
          style={{ transform: `translateY(${-parallaxValue}px)` }}
        >
          {/* Text column */}
          <div className="text-center lg:text-left">
            <motion.div
              {...fadeUp(0.1)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-[#C0C0C0] backdrop-blur-md mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.role} @ <span className="font-semibold text-[#F5F5F5]">ZeroBeta</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[#C0C0C0]/80">
                · <MapPin size={13} /> {profile.location}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.2)}
              className="font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-5 text-[#F5F5F5]"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] via-[#C026D3] to-[#A020F0]">
                {profile.name}
              </span>{" "}
              <span className="text-[#F5F5F5]/90">{profile.suffix}</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.3)}
              className="font-display text-xl md:text-2xl text-[#F5F5F5] mb-4"
            >
              {profile.role} <span className="text-[#FF007F]">|</span> {profile.headline}
            </motion.p>

            <motion.p
              {...fadeUp(0.4)}
              className="text-base md:text-lg text-[#C0C0C0] mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8"
            >
              <motion.a
                href="#projects"
                onClick={scrollTo("#projects")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#FF007F] to-[#A020F0]
                           text-[#F5F5F5] font-medium py-3 px-7 rounded-full shadow-lg
                           shadow-[#FF007F]/30 hover:shadow-[#A020F0]/50 transition-shadow
                           border border-transparent hover:border-[#A020F0]"
              >
                View My Work
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5
                           py-3 px-7 font-medium text-[#F5F5F5] backdrop-blur-md transition-colors
                           hover:border-[#00FFFF] hover:text-[#00FFFF]"
              >
                <Download size={18} />
                Download CV
              </motion.a>
              <div className="flex items-center gap-2">
                {[
                  { href: profile.github, icon: <Github size={20} />, label: "GitHub" },
                  { href: profile.linkedin, icon: <Linkedin size={20} />, label: "LinkedIn" },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#C0C0C0] backdrop-blur-md transition-colors hover:border-[#FF007F] hover:text-[#FF77AA]"
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Stats strip */}
            <motion.dl
              {...fadeUp(0.6)}
              className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 max-w-xl mx-auto lg:mx-0"
            >
              {stats.map((s) => (
                <div key={s.label} className="bg-[#0b0714]/80 backdrop-blur-md px-4 py-3 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] to-[#2AA9FF]">
                    {s.value}
                  </dd>
                  <dd className="text-[11px] uppercase tracking-wider text-[#C0C0C0]">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Portrait column */}
          <motion.div
            className="relative mx-auto w-64 sm:w-72 md:w-80 lg:w-full lg:max-w-md"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.6 }}
          >
            {/* Glow halo */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#FF007F]/40 via-[#A020F0]/30 to-[#00FFFF]/20 blur-3xl" />
            <motion.div
              className="relative overflow-hidden"
              whileHover={{ scale: 1.03, filter: "brightness(1.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <img
                src="/My_img.png"
                alt={`${profile.name}, ${profile.role}`}
                className="w-full h-auto object-cover object-top"
                fetchPriority="high"
              />
              <div className="absolute bottom-0 w-full h-24 lg:h-32 bg-gradient-to-t from-[#081226] to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#experience"
        onClick={scrollTo("#experience")}
        aria-label="Scroll to experience"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown size={32} className="text-[#FF007F]" />
      </motion.a>
    </HeroSectionContainer>
  );
}
