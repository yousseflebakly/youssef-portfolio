
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Training from "@/components/Training";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const heroTechnologies = [
  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b12] px-6 pb-24 pt-36 text-white"
        >
          {/* Background glow effects */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[130px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[130px]"
          />

          {/* Subtle background grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
            {/* Availability label */}
            <Reveal delay={0} duration={1.2} distance={45}>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2 text-sm text-blue-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open to Front-End Opportunities
              </div>
            </Reveal>

            {/* Intro */}
            <Reveal delay={0.2} duration={1.3} distance={55}>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Hello, I&apos;m
              </p>
            </Reveal>

            {/* Main heading */}
            <Reveal delay={0.4} duration={1.6} distance={85}>
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                Youssef{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                  Elbakly
                </span>
              </h1>
            </Reveal>

            {/* Job title */}
            <Reveal delay={0.7} duration={1.5} distance={70}>
              <h2 className="mt-7 text-xl font-medium text-slate-200 sm:text-3xl">
                Front-End Developer
                <span className="mx-3 text-blue-400">|</span>
                Angular &amp; React
              </h2>
            </Reveal>

            {/* Description */}
            <Reveal delay={1} duration={1.6} distance={65}>
              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                I build modern, responsive, and user-focused web applications.
                With hands-on experience in Angular, React, and TypeScript,
                I enjoy turning complex ideas into clean and interactive
                digital experiences.
              </p>
            </Reveal>

            {/* Action buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              {/* View Projects */}
              <Reveal
                delay={1.25}
                duration={1.4}
                distance={55}
                className="w-full sm:w-auto"
              >
                <a
                  href="#projects"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/30 sm:w-auto"
                >
                  View My Projects
                  <span className="ml-3" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </Reveal>

              {/* Download CV */}
              <Reveal
                delay={1.45}
                duration={1.4}
                distance={55}
                className="w-full sm:w-auto"
              >
                <a
                  href="/Youssef_Elbakly_CV.pdf"
                  download="Youssef_Elbakly_CV.pdf"
                  type="application/pdf"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-blue-400/30 bg-blue-400/10 px-8 font-semibold text-blue-200 transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-blue-400/20 sm:w-auto"
                >
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-3"
                  >
                    <path d="M12 3v12" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 17v3h14v-3" />
                  </svg>
                  Download CV
                </a>
              </Reveal>

              {/* Contact */}
              <Reveal
                delay={1.65}
                duration={1.4}
                distance={55}
                className="w-full sm:w-auto"
              >
                <a
                  href="#contact"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-8 font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/10 sm:w-auto"
                >
                  Contact Me
                </a>
              </Reveal>
            </div>

            {/* Technology tags */}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
              {heroTechnologies.map((tech, index) => (
                <Reveal
                  key={tech}
                  delay={1.8 + index * 0.15}
                  duration={1.2}
                  distance={45}
                >
                  <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-400">
                    {tech}
                  </span>
                </Reveal>
              ))}
            </div>

            {/* Scroll indicator */}
            <Reveal delay={2.2} duration={1.4} distance={45}>
              <div className="mt-20 flex flex-col items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-500">
                <span>Scroll to explore</span>
                <span className="text-xl" aria-hidden="true">
                  ↓
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <About />

        {/* EXPERIENCE SECTION */}
        <Experience />

        {/* TRAINING & CERTIFICATIONS SECTION */}
        <Training />

        {/* PROJECTS SECTION */}
        <Projects />

        {/* SKILLS SECTION */}
        <Skills />

        {/* CONTACT SECTION */}
        <Contact />

        {/* FOOTER SECTION */}
        <Footer />
      </main>
    </>
  );
}
