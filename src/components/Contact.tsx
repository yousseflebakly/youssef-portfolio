
import Reveal from "@/components/Reveal";

const contactLinks = [
  {
    label: "Email",
    value: "youssefelbakly7@gmail.com",
    href: "mailto:youssefelbakly7@gmail.com",
    icon: "✉",
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/youssef-elbakly",
    icon: "↗",
  },
  {
    label: "GitHub",
    value: "Explore my repositories",
    href: "https://github.com/yousseflebakly",
    icon: "⌘",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-[#080b12] px-6 py-28 text-white"
    >
      {/* Background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <Reveal delay={0} duration={1.2}>
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Get in touch
              </span>
              <span className="h-px w-10 bg-blue-400" />
            </div>
          </Reveal>

          <Reveal delay={0.2} duration={1.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Build Something{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                Great Together.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.45} duration={1.5}>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              I&apos;m open to Front-End Developer opportunities,
              collaborations, and exciting projects. Have an idea
              or an opportunity? I&apos;d love to hear from you.
            </p>
          </Reveal>
        </div>

        {/* Main contact card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-48 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[90px]"
          />

          <div className="relative z-10">
            {/* Availability */}
            <Reveal delay={0.1} duration={1.2} distance={45}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open to Opportunities
              </div>
            </Reveal>

            <Reveal delay={0.3} duration={1.4}>
              <h3 className="text-2xl font-semibold sm:text-3xl">
                Have a project in mind?
              </h3>
            </Reveal>

            <Reveal delay={0.5} duration={1.5}>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
                Whether you&apos;re looking for a developer or
                want to discuss a project, feel free to reach out.
              </p>
            </Reveal>

            <Reveal delay={0.75} duration={1.4} distance={55}>
              <a
                href="mailto:youssefelbakly7@gmail.com"
                className="mt-9 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/30"
              >
                Send Me an Email
                <span className="ml-3" aria-hidden="true">
                  ↗
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        {/* Contact links */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {contactLinks.map((link, index) => (
            <Reveal
              key={link.label}
              delay={0.15 + index * 0.3}
              duration={1.5}
              distance={75}
              className="h-full"
            >
              <a
                href={link.href}
                target={
                  link.href.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.06]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/10 text-2xl text-blue-300">
                  {link.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-slate-400">
                    {link.label}
                  </p>

                  <p className="mt-1 truncate font-medium text-white transition-colors group-hover:text-blue-300">
                    {link.value}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="ml-auto text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
                >
                  ↗
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
