"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";

const shot = (url: string) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200`;

type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
  category: "Full-Stack" | "Front-End";
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Shapora",
    description:
      "A full-stack online shopping platform with product listings, detailed product pages, cart and a complete shopping experience.",
    image: shot("https://shoporo-next-app.vercel.app"),
    tech: ["Next.js", "React", "Tailwind CSS", "Firebase", "Express.js", "MongoDB"],
    github: "https://github.com/mahmud014/Shoporo-next-app",
    live: "https://shoporo-next-app.vercel.app",
    category: "Full-Stack",
    featured: true,
  },
  {
    title: "DishDive",
    description:
      "A restaurant review platform where food lovers discover restaurants, explore menus and share reviews — with authentication and a full-stack backend.",
    image: "https://i.postimg.cc/tRS5XdfM/media-generation-dishdive-cover-0-475458cb-4240-47b5-a31d-6b96b4e251d7.jpg",
    tech: ["React", "Node.js", "Tailwind CSS", "Firebase", "Express.js", "MongoDB"],
    github: "https://github.com/mahmud014/DishDive",
    live: "https://dishdive-e699b.web.app",
    category: "Full-Stack",
    featured: true,
  },
  {
    title: "QuantumCode",
    description:
      "An app-store style web app to discover applications, view detailed app pages with ratings and reviews, and explore download statistics with interactive charts.",
    image: shot("https://quantumcode-aplication.vercel.app"),
    tech: ["React", "Tailwind CSS", "Recharts", "JavaScript"],
    github: "https://github.com/mahmud014/quantumcode-aplication",
    live: "https://quantumcode-aplication.vercel.app",
    category: "Front-End",
    featured: true,
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website showcasing projects, skills, and experience with modern animations, dark mode, and a working contact form.",
    image: shot("https://shukur-portfolio.vercel.app"),
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/mahmud014/Portfolio",
    live: "https://shukur-portfolio.vercel.app/",
    category: "Front-End",
  },
  {
    title: "Skill-Hive",
    description:
      "A task marketplace platform where users can post tasks, browse available tasks and connect with skilled people to get work done.",
    image: shot("https://skill-hive-gold.vercel.app"),
    tech: ["React", "JavaScript", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/mahmud014/Skill-Hive",
    live: "https://skill-hive-gold.vercel.app",
    category: "Full-Stack",
  },
  {
    title: "The Dragon News",
    description:
      "A responsive news portal with category-based browsing, detailed article pages and Firebase authentication for readers.",
    image: shot("https://dragon-news-37713.web.app"),
    tech: ["React", "Tailwind CSS", "Firebase", "JavaScript"],
    github: "https://github.com/mahmud014/The-Dragon-News",
    live: "https://dragon-news-37713.web.app",
    category: "Front-End",
  },
  {
    title: "Book Vibe",
    description:
      "A book discovery platform with curated book lists, detailed book pages, reading lists and wishlist management.",
    image: shot("https://book-vibe-chi.vercel.app"),
    tech: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/mahmud014/Book-Vibe",
    live: "https://book-vibe-chi.vercel.app",
    category: "Front-End",
  },
  {
    title: "English Janala",
    description:
      "An English learning platform for Bangla speakers with lessons, vocabulary practice and pronunciation features.",
    image: shot("https://english-janala-app.vercel.app"),
    tech: ["JavaScript", "Tailwind CSS", "API Integration"],
    github: "https://github.com/mahmud014/English-Janala",
    live: "https://english-janala-app.vercel.app",
    category: "Front-End",
  },
  {
    title: "Payoo Mobile Banking",
    description:
      "A mobile banking web app interface with login, balance overview and transaction features like add money, cash out and transfers.",
    image: shot("https://mobile-payoo.vercel.app"),
    tech: ["JavaScript", "Tailwind CSS", "DOM Manipulation"],
    github: "https://github.com/mahmud014/Payoo-Mobile-Banking",
    live: "https://mobile-payoo.vercel.app",
    category: "Front-End",
  },
  {
    title: "Emergency Hotline",
    description:
      "A directory of emergency service hotlines with one-click calling and copy features, built for quick access during urgent situations.",
    image: shot("https://emergency-hotline-two.vercel.app"),
    tech: ["JavaScript", "Tailwind CSS", "DOM Manipulation"],
    github: "https://github.com/mahmud014/Emergency-Hotline",
    live: "https://emergency-hotline-two.vercel.app",
    category: "Front-End",
  },
];

const filters = ["All", "Full-Stack", "Front-End"] as const;
type Filter = (typeof filters)[number];

const TechChips = ({ tech }: { tech: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {tech.map((t) => (
      <span
        key={t}
        className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-secondary/10 to-accent/10 text-gray-700 dark:text-gray-300 rounded-full border border-secondary/20"
      >
        {t}
      </span>
    ))}
  </div>
);

const ProjectButtons = ({ project }: { project: Project }) => (
  <div className="flex gap-3">
    <motion.a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <FaGithub /> Code
    </motion.a>
    <motion.a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-secondary to-accent text-white rounded-xl font-semibold shadow-lg shadow-secondary/25 hover:shadow-xl hover:shadow-secondary/30 transition-shadow"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <FaExternalLinkAlt /> Live Demo
    </motion.a>
  </div>
);

const FeaturedCard = ({
  project,
  index,
  wide,
}: {
  project: Project;
  index: number;
  wide?: boolean;
}) => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.55, delay: index * 0.12 }}
    className={`group grid md:grid-cols-2 bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-secondary/50 hover:shadow-2xl transition-all duration-300 ${
      wide ? "lg:col-span-2" : ""
    }`}
  >
    <div className="relative h-60 md:h-full min-h-[240px] overflow-hidden">
      <Image
        src={project.image}
        alt={project.title}
        fill
        unoptimized
        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
      />
      <span className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-gradient-to-r from-secondary to-accent text-white rounded-full shadow-lg">
        <FaStar /> Featured
      </span>
    </div>
    <div className="p-7 flex flex-col gap-4">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-secondary transition-colors">
          {project.title}
        </h3>
        <span className="inline-block mt-2 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide bg-secondary/10 text-secondary rounded-md">
          {project.category}
        </span>
      </div>
      <p className="text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
        {project.description}
      </p>
      <TechChips tech={project.tech} />
      <ProjectButtons project={project} />
    </div>
  </motion.article>
);

const GridCard = ({ project, index }: { project: Project; index: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.45, delay: (index % 3) * 0.1 }}
    className="group bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
  >
    <div className="relative h-48 overflow-hidden">
      <Image
        src={project.image}
        alt={project.title}
        fill
        unoptimized
        className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white drop-shadow">
        {project.title}
      </h3>
      <span className="absolute top-3 right-3 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide bg-black/50 text-white rounded-md backdrop-blur-sm">
        {project.category}
      </span>
    </div>
    <div className="p-5 flex flex-col gap-4 flex-1">
      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
        {project.description}
      </p>
      <TechChips tech={project.tech.slice(0, 4)} />
      <ProjectButtons project={project} />
    </div>
  </motion.article>
);

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const matching = projects.filter(
    (p) => filter === "All" || p.category === filter
  );
  const featured = matching.filter((p) => p.featured);
  const rest = matching.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A selection of my recent work — real projects, live on the web
          </p>
        </motion.div>

        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${
                filter === f
                  ? "bg-gradient-to-r from-secondary to-accent text-white shadow-lg shadow-secondary/25"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
              }`}
            >
              {f === "All" ? "All Projects" : f}
            </button>
          ))}
        </div>

        <div key={filter}>
          {featured.length > 0 && (
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {featured.map((p, i) => (
                <FeaturedCard
                  key={p.title}
                  project={p}
                  index={i}
                  wide={featured.length % 2 === 1 && i === featured.length - 1}
                />
              ))}
            </div>
          )}
          {rest.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((p, i) => (
                <GridCard key={p.title} project={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
