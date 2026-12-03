import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, Award } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const timelineItems: TimelineItem[] = [
  {
    year: "Jul 2026 - Present",
    title: "Software Engineer at ZeroBeta (Institutional Fintech)",
    description:
      "Event-driven Java/Spring Boot and Kafka services, AWS EKS deployments, and type-safe React/Next.js risk and collateral portals.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "Nov 2025 - Apr 2026",
    title: "Software Engineer Intern at WSO2 (API Manager Team)",
    description:
      "API lifecycle governance engine in Java/OSGi and an AI-assisted duplicate API detection pipeline (MinHash/LSH + vector embeddings).",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2025 - 2026",
    title: "Treasurer of UCSC IEEE CS Chapter",
    description:
      "Managing financial operations, budgeting for technical events, and ensuring transparency in fund allocation for the Computer Society Chapter.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2025",
    title: "Technology & Programming Tutor, UCSC Exploration Club",
    description:
      "Taught technology and programming fundamentals to students through the UCSC Exploration Club.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2024 - 2025",
    title: "Design Master & ExCo Member, UCSC IEEE CS Chapter",
    description:
      "Leading design initiatives and creative projects as a member of the Executive Committee of the Computer Society Chapter.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2024",
    title: "30th Place, MoraXtreme 9.0",
    description: "Algorithmic programming contest hosted by the University of Moratuwa.",
    icon: <Award size={20} />,
  },
  {
    year: "2022 - Present",
    title: "Freelance Software Engineer",
    description: "Developing custom software solutions for various clients.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2022 - 2023",
    title: "Design Team Member of IEEE CS Chapter of UCSC",
    description:
      "Created visual assets and UI designs for IEEE Computer Society events and platforms.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2017 - 2020",
    title: "School Web Team Member",
    description:
      "Contributed to the development and maintenance of school websites and online platforms.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "May 2023 - Aug 2026",
    title: "B.Sc. Computer Science",
    description:
      "University of Colombo School of Computing. Second Class Upper Division (GPA 3.34), Director's List (Year 3, Semester 1). Treasurer and Design Master of the IEEE CS Chapter of UCSC.",
    icon: <Award size={20} />,
  },
  {
    year: "Feb 2011 - Mar 2022",
    title: "Rahula College, Matara",
    description:
      "G.C.E. Advanced Level, Physical Science stream: Z-score 1.7091 (Physics A, Chemistry A, Combined Maths C). Member of the science society.",
    icon: <Award size={20} />,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#0D0D0D]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#00FFFF]">
            Get to know me
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-[#A020F0]">Me</span>
          </h2>
          <p className="text-[#C0C0C0] max-w-2xl mx-auto">
            My journey in software engineering and the experiences that shaped
            my career
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="self-start lg:sticky lg:top-24 bg-[#1A1A1A]/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-[#392e4e] shadow-lg shadow-[#A020F0]/10"
          >
            <h3 className="font-display text-2xl font-semibold text-[#F5F5F5] mb-4">
              My Story
            </h3>
            <p className="text-[#C0C0C0] mb-4">
              I'm a Software Engineer and Computer Science graduate (Second
              Class Upper Division) from the University of Colombo School of
              Computing, specializing in scalable Java 17/Spring Boot
              microservices, event-driven architectures, and cloud-native
              applications on AWS (EKS) and Docker.
            </p>
            <p className="text-[#C0C0C0] mb-4">
              At ZeroBeta I build institutional fintech platforms: Kafka-driven
              market data and financial services, Kubernetes deployments, and
              type-safe React/Next.js risk and collateral portals. Before that,
              on WSO2's API Manager team, I built enterprise API governance
              middleware and an AI-assisted duplicate API detection pipeline.
            </p>
            <p className="text-[#C0C0C0]">
              My journey in tech began during my school years on the school web
              team. Outside work I've served as Treasurer and Design Master of
              the IEEE Computer Society at UCSC, tutored programming at the UCSC
              Exploration Club, and competed in algorithmic programming contests
              and Taekwondo.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <Briefcase size={20} className="text-[#00FFFF] mr-2" />
                <span className="text-[#C0C0C0]">Software Engineer, ZeroBeta</span>
              </div>
              <div className="flex items-center">
                <MapPin size={20} className="text-[#00FFFF] mr-2" />
                <span className="text-[#C0C0C0]">Colombo, Sri Lanka</span>
              </div>
              <div className="flex items-center">
                <Calendar size={20} className="text-[#00FFFF] mr-2" />
                <span className="text-[#C0C0C0]">B.Sc. CS, UCSC (2023-2026)</span>
              </div>
              <div className="flex items-center">
                <Award size={20} className="text-[#00FFFF] mr-2" />
                <span className="text-[#C0C0C0]">GPA 3.34 · Director's List</span>
              </div>
            </div>
          </motion.div>

          {/* Timeline Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="font-display text-2xl font-semibold text-[#F5F5F5] mb-6">
              My Journey
            </h3>

            <div className="relative border-l-2 border-[#FF007F]/50 pl-6 ml-3">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="mb-8 relative"
                >
                  <div className="absolute -left-9 flex items-center justify-center w-6 h-6 rounded-full bg-[#A020F0] text-[#F5F5F5]">
                    {item.icon}
                  </div>
                  <div className="bg-[#1A1A1A] rounded-xl p-4 border border-[#1A1A1A] transition-colors duration-300 hover:border-[#A020F0]/50">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4 className="text-lg font-medium text-[#F5F5F5]">
                        {item.title}
                      </h4>
                      <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#00FFFF]/10 border border-[#00FFFF]/20 text-[#00FFFF]">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-[#C0C0C0] text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
