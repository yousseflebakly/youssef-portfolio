import Image from "next/image";
import Reveal from "@/components/Reveal";

const projects = [
  {
    number: "01",
    name: "PizzaCraft",
    category: "Full-Stack Pizza Delivery Application",
    description:
      "A full-stack pizza delivery application built for the Oasis Infobyte Web Development & Designing Internship (Level 3). Features secure authentication, email verification, a custom pizza builder, cart and checkout, simulated payments, live order tracking, and an admin dashboard with inventory management and automated low-stock email alerts.",
    technologies: [
      { name: "React", color: "bg-cyan-400" },
      { name: "TypeScript", color: "bg-blue-400" },
      { name: "Node.js", color: "bg-green-400" },
      { name: "Express.js", color: "bg-slate-400" },
      { name: "MongoDB", color: "bg-emerald-400" },
      { name: "JWT", color: "bg-pink-400" },
    ],
    github: "https://github.com/yousseflebakly/OIBSIP/tree/main/WebDev-L3-PizzaDelivery",
    image: "/projects/pizzacraft.png",
    imageAlt: "PizzaCraft customer homepage and pizza menu",
    status: "Internship Project",
    border: "hover:border-orange-400/50",
  },
  {
    number: "02",
    name: "Nexus Graph Explorer",
    category: "3D Graph Visualization",
    description:
      "An interactive 3D graph visualization tool for exploring knowledge graphs and vector embeddings. Built with Angular and Three-ForceGraph to visualize relationships between documents, entities, and concepts.",
    technologies: [
      { name: "Angular", color: "bg-yellow-400" },
      { name: "TypeScript", color: "bg-blue-400" },
      { name: "Three-ForceGraph", color: "bg-violet-400" },
      { name: "PrimeNG", color: "bg-orange-400" },
      { name: "3D Visualization", color: "bg-pink-400" },
    ],
    github:
      "https://github.com/yousseflebakly/angular-3d-graph-visualization",
    image: "/projects/nexus-graph.png",
    imageAlt: "Nexus Graph Explorer 3D graph dashboard",
    status: "Personal Project",
    border: "hover:border-blue-400/50",
  },
  {
    number: "03",
    name: "Just Food",
    category: "Full-Stack Web Application",
    description:
      "A full-stack restaurant ordering application with customer and admin dashboards. Features menu browsing, cart, checkout, order management, and analytics. Built with Angular, NestJS, and PostgreSQL.",
    technologies: [
      { name: "Angular", color: "bg-cyan-400" },
      { name: "NestJS", color: "bg-rose-500" },
      { name: "PostgreSQL", color: "bg-indigo-400" },
      { name: "Prisma", color: "bg-amber-400" },
      { name: "TypeScript", color: "bg-blue-400" },
    ],
    github: "https://github.com/yousseflebakly/just-food",
    image: "/projects/just-food-dashboard.png",
    imageAlt: "Just Food restaurant admin dashboard",
    status: "In Development",
    border: "hover:border-violet-400/50",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden bg-[#080b12] px-6 py-24 text-white"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <Reveal delay={0} duration={1.2}>
            <div className="mb-4 flex justify-center">
              <span className="rounded-full border border-violet-500/40 bg-violet-500/10 px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                My Work
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2} duration={1.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.4} duration={1.4}>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
              A showcase of my personal and internship projects, combining modern
              front-end development with full-stack applications and interactive experiences.
            </p>
          </Reveal>
        </div>

        {/* Project cards */}
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.number}
              delay={index * 0.2}
              duration={1.5}
              distance={80}
              className={`h-full ${index === 0 ? "lg:col-span-2" : ""}`} 
            >
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-blue-400/25 bg-gradient-to-br from-[#101a2e] via-[#101827] to-[#0c1221] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-900/20 ${project.border}`}
              >
                {/* Screenshot area */}
                <div className="relative p-3 pb-0 sm:p-4 sm:pb-0">
                  <Reveal
                    delay={0.2}
                    duration={1.5}
                    distance={55}
                    className="w-full"
                  >
                    <a
                      href={project.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} screenshot`}
                      className="relative block cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-[#080b12]"
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        width={1200}
                        height={750}
                        sizes={index === 0 ? "(max-width: 1280px) 100vw, 1232px" : "(max-width: 1024px) 100vw, 50vw"}
                        className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </a>
                  </Reveal>

                  {/* Status badge */}
                  <span className="absolute right-7 top-7 z-10 rounded-full border border-violet-400/40 bg-[#17153a]/90 px-3 py-1.5 text-[11px] font-semibold text-violet-200 shadow-lg backdrop-blur-md">
                    ★ {project.status}
                  </span>
                </div>

                {/* Project information */}
                <div className="flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
                  <Reveal delay={0.15} duration={1.3}>
                    <h3 className="text-2xl font-bold tracking-tight text-white">
                      {project.name}
                    </h3>
                  </Reveal>

                  <Reveal delay={0.3} duration={1.4}>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>
                  </Reveal>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Reveal
                        key={tech.name}
                        delay={0.2 + techIndex * 0.1}
                        duration={1.2}
                        distance={35}
                      >
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-[#17233a] px-3 py-1.5 text-xs font-medium text-slate-200">
                          <span
                            className={`h-2 w-2 rounded-full ${tech.color}`}
                          />
                          {tech.name}
                        </span>
                      </Reveal>
                    ))}
                  </div>

                  {/* Project links */}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                    <Reveal delay={0.35} duration={1.3}>
                      <a
                        href={project.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-500/30"
                      >
                        <svg
                          aria-hidden="true"
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 3h7v7" />
                          <path d="M10 14 21 3" />
                          <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1 2-2V5a2 2 0 0 1 2-2h6" />
                        </svg>
                        View Screenshot
                      </a>
                    </Reveal>

                    <Reveal delay={0.5} duration={1.3}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0b1323] px-5 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-violet-400/40 hover:bg-white/10"
                      >
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.24-1.24-1.24-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.08 3.25 1.47.1-.73.4-1.24.72-1.52-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.24-5.08 5.51.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
                        </svg>
                        GitHub
                      </a>
                    </Reveal>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* All projects link */}
        <Reveal delay={0.3} duration={1.4}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/yousseflebakly"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-violet-400/40 hover:bg-white/10"
            >
              Explore More on GitHub
              <span className="ml-3" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
