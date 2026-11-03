
import Reveal from "@/components/Reveal";

const skillGroups = [
  {
    number: "01",
    title: "Front-End Development",
    description: "Building modern and responsive user interfaces.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Angular",
      "React",
      "Next.js",
      "Tailwind CSS",
      "PrimeNG",
    ],
  },
  {
    number: "02",
    title: "Back-End & Database",
    description: "Working with APIs, server-side logic, and data.",
    skills: ["NestJS", "PostgreSQL", "Prisma"],
  },
  {
    number: "03",
    title: "Tools & Workflow",
    description: "Tools for development and collaboration.",
    skills: ["Git", "GitHub", "VS Code", "npm"],
  },
  {
    number: "04",
    title: "Development Practices",
    description: "Approaches I apply when building applications.",
    skills: [
      "Responsive Design",
      "REST APIs",
      "Component-Based Architecture",
      "Version Control",
    ],
  },
];

const softSkills = [
  "Problem-Solving",
  "Critical Thinking",
  "Teamwork",
  "Effective Communication",
  "Self-Learning",
  "Time Management",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden bg-[#080b12] px-6 py-28 text-white"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-16">
          <Reveal delay={0} duration={1.2}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                My toolkit
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2} duration={1.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Skills &amp;{" "}
              <span className="text-blue-400">Technologies.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.45} duration={1.5}>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              Technologies, tools, and practices I use to build
              functional and user-focused web applications.
            </p>
          </Reveal>
        </div>

        {/* Technical skills */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <Reveal
              key={group.number}
              delay={0.15 + groupIndex * 0.2}
              duration={1.5}
              distance={75}
              className="h-full"
            >
              <article className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.05] sm:p-8">
                <Reveal delay={0.15} duration={1.3} distance={45}>
                  <div className="mb-6 flex items-start gap-4">
                    <span className="text-2xl font-bold text-blue-400/70">
                      {group.number}
                    </span>

                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {group.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {group.description}
                      </p>
                    </div>
                  </div>
                </Reveal>

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, index) => (
                    <Reveal
                      key={skill}
                      delay={0.2 + index * 0.1}
                      duration={1.2}
                      distance={40}
                    >
                      <span className="inline-block rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-blue-200">
                        {skill}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Soft skills */}
        <div className="mt-8 rounded-3xl border border-violet-400/15 bg-gradient-to-r from-violet-500/[0.06] to-blue-500/[0.04] p-7 sm:p-9">
          <div className="mb-6">
            <Reveal delay={0.1} duration={1.2}>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
                Beyond the code
              </p>
            </Reveal>

            <Reveal delay={0.25} duration={1.4}>
              <h3 className="text-2xl font-bold text-white">
                Soft Skills
              </h3>
            </Reveal>

            <Reveal delay={0.4} duration={1.5}>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                The interpersonal and problem-solving skills that
                support my development process and teamwork.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill, index) => (
              <Reveal
                key={skill}
                delay={0.15 + index * 0.15}
                duration={1.2}
                distance={45}
              >
                <span className="inline-block rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-5 py-2.5 text-sm font-medium text-violet-100 transition-colors hover:border-violet-400/40 hover:bg-violet-400/10">
                  {skill}
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <Reveal delay={0.2} duration={1.2}>
          <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
        </Reveal>
      </div>
    </section>
  );
}
