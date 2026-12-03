import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, FolderGit2, Code, User, Mail, Menu, X, Download } from "lucide-react";
import { profile } from "../data/profile";

interface NavItem {
  name: string;
  icon: React.ReactNode;
  href: string;
}

interface NavigationProps {
  onSectionChange?: (section: string) => void;
}

export default function Navigation({ onSectionChange }: NavigationProps) {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems: NavItem[] = [
    { name: "Home", icon: <Home size={18} />, href: "#hero" },
    { name: "Experience", icon: <Briefcase size={18} />, href: "#experience" },
    { name: "Projects", icon: <FolderGit2 size={18} />, href: "#projects" },
    { name: "Skills", icon: <Code size={18} />, href: "#skills" },
    { name: "About", icon: <User size={18} />, href: "#about" },
    { name: "Contact", icon: <Mail size={18} />, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll("section[id]");
      let currentSection = "hero";

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 100) {
          currentSection = section.id;
        }
      });

      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
        onSectionChange?.(currentSection);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection, onSectionChange]);

  const handleNavClick = (section: string) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    onSectionChange?.(section);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "bg-[#0D0D0D]/75 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-[#F5F5F5] font-bold text-xl"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("hero");
              document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF007F] to-[#A020F0] text-sm font-bold text-white shadow-lg shadow-[#FF007F]/30">
              JP
            </span>
            <span>
              <span className="text-[#00FFFF]">Janith</span>Prabhash
            </span>
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1.5 py-1 backdrop-blur-md">
            {navItems.map((item) => (
              <motion.li
                key={item.name}
                className="relative"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href.substring(1));
                    document
                      .querySelector(item.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`relative z-0 flex items-center px-3.5 py-1.5 rounded-full text-sm transition-colors ${activeSection === item.href.substring(1) ? "text-[#00FFFF]" : "text-[#C0C0C0] hover:text-[#F5F5F5]"}`}
                >
                  {activeSection === item.href.substring(1) && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute inset-0 -z-10 rounded-full bg-[#1A1A1A] ring-1 ring-[#00FFFF]/40"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="mr-1.5">{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.a
            href={profile.resumeUrl}
            download={profile.resumeDownloadName}
            whileHover={{ y: -2 }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF007F] to-[#A020F0] px-4 py-2 text-sm font-medium text-white shadow-lg shadow-[#FF007F]/25 transition-shadow hover:shadow-[#A020F0]/40"
          >
            <Download size={16} />
            Resume
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-[#F5F5F5] p-2"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        initial={false}
        animate={{
          height: isMenuOpen ? "auto" : 0,
          opacity: isMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="lg:hidden overflow-hidden bg-[#0D0D0D]/95 border-t border-white/10"
      >
        <nav className="container mx-auto px-4 py-2">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href.substring(1));
                    document
                      .querySelector(item.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`flex items-center px-4 py-2 rounded-md transition-colors ${activeSection === item.href.substring(1) ? "bg-[#1A1A1A] text-[#00FFFF]" : "text-[#C0C0C0] hover:text-[#F5F5F5] hover:bg-[#1A1A1A]/50"}`}
                >
                  <span className="mr-2">{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                className="flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#FF007F] to-[#A020F0] px-4 py-2 font-medium text-white"
              >
                <Download size={18} />
                Download Resume
              </a>
            </li>
          </ul>
        </nav>
      </motion.div>
    </header>
  );
}
