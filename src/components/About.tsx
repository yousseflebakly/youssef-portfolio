
import Reveal from "@/components/Reveal";

const highlights = [
  {
    number: "01",
    title: "Computer Science",
    description:
      "Computer Science graduate with a strong foundation in software development and problem-solving.",
  },
  {
    number: "02",
    title: "Real-World Experience",
    description:
      "Hands-on experience contributing to a production-oriented Angular dashboard during my Front-End internship at I-Fikra.",
  },
  {
    number: "03",
    title: "Personal Projects",
    description:
      "Building interactive applications, from 3D graph visualization to full-stack restaurant ordering systems.",
  },
];

const technologies = [
  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-[#0b0f19] px-6 py-28 text-white"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-20 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-16">
          <Reveal delay={0} duration={1.2}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Get to know me
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2} duration={1.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About <span className="text-blue-400">Me.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.45} duration={1.5}>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              A little about my background, what I enjoy building, and the
              technologies I work with.
            </p>
          </Reveal>
        </div>

        {/* About content */}
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left column */}
          <div>
            <Reveal delay={0.1} duration={1.4}>
              <h3 className="mb-6 text-2xl font-semibold text-white">
                Passionate about creating meaningful digital experiences.
              </h3>
            </Reveal>

            <div className="space-y-5 text-base leading-8 text-slate-400">
              <Reveal delay={0.3} duration={1.5}>
                <p>
                  I&apos;m Youssef Elbakly, a Computer Science graduate and
                  Front-End Developer focused on building modern,
                  responsive, and intuitive web applications.
                </p>
              </Reveal>

              <Reveal delay={0.6} duration={1.5}>
                <p>
                  During my internship at I-Fikra, I&apos;ve worked on
                  Angular-based dashboard features, gaining practical
                  experience with reusable components, user interfaces,
                  and collaborative development workflows.
                </p>
              </Reveal>

              <Reveal delay={0.9} duration={1.5}>
                <p>
                  Beyond my professional experience, I enjoy exploring
                  new technologies and building personal projects that
                  challenge me to solve real problems and create better
                  user experiences.
                </p>
              </Reveal>
            </div>

            {/* Technologies */}
            <div className="mt-9">
              <Reveal delay={0.2} duration={1.3}>
                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-300">
                  Technologies I work with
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
                    <span className="inline-block rounded-lg border border-blue-400/15 bg-blue-400/5 px-4 py-2 text-sm font-medium text-blue-200 transition-colors hover:border-blue-400/40 hover:bg-blue-400/10">
                      {technology}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Highlight cards */}
          <div className="grid gap-5">
            {highlights.map((item, index) => (
              <Reveal
                key={item.number}
                delay={0.3 + index * 0.35}
                duration={1.5}
                distance={85}
              >
                <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.05]">
                  <div className="flex items-start gap-5">
                    <span className="text-2xl font-bold text-blue-400/70">
                      {item.number}
                    </span>

                    <div>
                      <h4 className="mb-3 text-lg font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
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
