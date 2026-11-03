
import Reveal from "@/components/Reveal";

const responsibilities = [
  {
    title: "Angular Dashboard Development",
    description:
      "Contributed to the development and improvement of an internal dashboard using Angular, TypeScript, and PrimeNG.",
  },
  {
    title: "UI & Form Enhancements",
    description:
      "Improved peak-time percentage controls and implemented country-code dropdowns for employee and driver forms.",
  },
  {
    title: "Driver Analytics",
    description:
      "Extended driver analytics with expired-trip metrics and updated data visualizations, including doughnut charts.",
  },
  {
    title: "Code Quality & Collaboration",
    description:
      "Worked with Git feature branches, pull requests, code formatting, and established team development workflows.",
  },
];

const technologies = [
  "Angular",
  "TypeScript",
  "PrimeNG",
  "Git",
  "GitHub",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden bg-[#080b12] px-6 py-28 text-white"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-16">
          <Reveal delay={0} duration={1.2}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                My professional journey
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2} duration={1.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Work <span className="text-blue-400">Experience.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.45} duration={1.5}>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              Practical experience building and improving real-world
              front-end applications.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-blue-400/25 pl-8 sm:pl-12">
          {/* Timeline dot */}
          <span className="absolute -left-[9px] top-7 h-[17px] w-[17px] rounded-full border-4 border-[#080b12] bg-blue-400 ring-2 ring-blue-400/40" />

          <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-blue-400/30 sm:p-9">
            {/* Job header */}
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <Reveal delay={0.1} duration={1.4}>
                <div>
                  <p className="mb-3 text-sm font-medium text-blue-400">
                    Front-End Development Internship
                  </p>

                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    Front-End Developer Intern
                  </h3>

                  <p className="mt-2 text-lg font-medium text-slate-300">
                    I-Fikra
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.35} duration={1.2} distance={45}>
                <span className="inline-block w-fit rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
                  2026
                </span>
              </Reveal>
            </div>

            <Reveal delay={0.4} duration={1.5}>
              <p className="mt-7 max-w-3xl text-base leading-8 text-slate-400">
                Collaborated on a company-owned Angular dashboard,
                implementing user interface improvements, extending
                analytics features, and contributing to maintainable
                front-end workflows.
              </p>
            </Reveal>

            {/* Responsibilities */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {responsibilities.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={0.15 + index * 0.25}
                  duration={1.5}
                  distance={75}
                  className="h-full"
                >
                  <div className="h-full rounded-2xl border border-white/5 bg-[#0d1320] p-5 transition-colors duration-300 hover:border-blue-400/20">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-blue-400" />

                      <h4 className="text-base font-semibold text-white">
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Technology stack */}
            <div className="mt-9 border-t border-white/10 pt-7">
              <Reveal delay={0.1} duration={1.3}>
                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-300">
                  Technologies & Tools
                </p>
              </Reveal>

              <div className="flex flex-wrap gap-3">
                {technologies.map((technology, index) => (
                  <Reveal
                    key={technology}
                    delay={0.15 + index * 0.12}
                    duration={1.2}
                    distance={45}
                  >
                    <span className="inline-block rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                      {technology}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Bottom decoration */}
        <Reveal delay={0.2} duration={1.2}>
          <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
        </Reveal>
      </div>
    </section>
  );
}
