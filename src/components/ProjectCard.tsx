import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Calendar } from "lucide-react";
import type { Project } from "../types/project";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
}

const MAX_TAGS = 5;

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseY, [-100, 100], [10, -10]);
  const rotateY = useTransform(mouseX, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleViewProject = (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative w-full h-full perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="group relative w-full h-full flex flex-col rounded-2xl overflow-hidden shadow-xl shadow-[#FF007F]/10 border border-[#392e4e] bg-[#0b0714] transition-[border-color,box-shadow] duration-300 hover:border-[#FF007F]/60 hover:shadow-[#FF007F]/25"
        transition={{ duration: 0.3 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Backdrop image layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={project.backdropImage || project.image}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D0D0D]/60 to-[#0D0D0D]" />
        </div>
        {/* Card content */}
        <motion.div className="relative z-10 p-5 flex flex-col flex-grow">
          <div className="relative aspect-[16/9] mb-5 overflow-hidden rounded-xl">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0714]/90 via-transparent to-transparent"></div>
            {project.period && (
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-[#F5F5F5] backdrop-blur-md border border-white/10">
                <Calendar size={11} className="text-[#00FFFF]" />
                {project.period}
              </span>
            )}
          </div>

          <h3 className="font-display text-xl font-bold text-[#F5F5F5] mb-2 leading-snug">
            {project.title}
          </h3>
          <p className="text-[#C0C0C0] text-sm leading-relaxed flex-grow line-clamp-3">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, MAX_TAGS).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-medium rounded-full border border-[#FF007F]/25 bg-[#FF007F]/10 text-[#FF77AA]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > MAX_TAGS && (
              <span
                className="px-2.5 py-1 text-[11px] font-medium rounded-full border border-white/10 bg-white/5 text-[#C0C0C0]"
                title={project.technologies.slice(MAX_TAGS).join(", ")}
              >
                +{project.technologies.length - MAX_TAGS} more
              </span>
            )}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Link
              to={`/projects/${project.slug}`}
              className="group/btn flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#FF007F] to-[#A020F0] text-sm text-[#F5F5F5] font-medium hover:shadow-lg hover:shadow-[#FF007F]/30 transition-all border border-transparent hover:border-[#A020F0]"
            >
              View Project
              <ArrowUpRight size={16} className="ml-1.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
            {project.githubUrl && project.githubUrl.includes("github") && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleViewProject(project.githubUrl!, e)}
                className="flex items-center px-4 py-2 rounded-full bg-[#1A1A1A] text-sm text-[#F5F5F5] font-medium hover:bg-[#1A1A1A]/80 transition-all border border-white/10 hover:border-[#FF007F]"
              >
                <Github size={16} className="mr-2" />
                GitHub
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
