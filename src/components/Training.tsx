
import Image from "next/image";
import Reveal from "@/components/Reveal";

const certificateImage = "/certificates/AI-Training.jpeg";

const trainingTopics = [
  "Python",
  "AI Fundamentals",
  "Machine Learning",
  "Deep Learning",
  "Reinforcement Learning",
];

export default function Training() {
  return (
    <section
      id="training"
      className="relative scroll-mt-20 overflow-hidden bg-[#080b12] px-6 py-28 text-white"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14">
          <Reveal delay={0} duration={1.2}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Continuous learning
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2} duration={1.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Training &amp;{" "}
              <span className="text-blue-400">
                Certifications.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.4} duration={1.5}>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              Professional training and learning experiences that
              helped me expand my technical knowledge.
            </p>
          </Reveal>
        </div>

        {/* Training card */}
        <Reveal delay={0.2} duration={1.5} distance={85}>
          <article className="overflow-hidden rounded-3xl border border-violet-400/20 bg-white/[0.03] transition-all duration-300 hover:border-violet-400/40">
            <div className="grid lg:grid-cols-2">
              {/* Certificate image */}
              <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-transparent p-5 sm:p-8">
                <Reveal
                  delay={0.3}
                  duration={1.5}
                  distance={60}
                  className="w-full"
                >
                  <a
                    href={certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open AI Training Certificate in full size"
                    title="Click to view full certificate"
                    className="group/image block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl shadow-blue-900/20 transition-all duration-300 hover:scale-[1.02] hover:border-blue-400/40"
                  >
                    <Image
                      src={certificateImage}
                      alt="Artificial Intelligence Training completion certificate from My Communication Academy"
                      width={1125}
                      height={811}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="block h-auto w-full object-contain"
                    />
                  </a>
                </Reveal>
              </div>

              {/* Training information */}
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <Reveal delay={0.15} duration={1.2}>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
                    Professional Training
                  </p>
                </Reveal>

                <Reveal delay={0.3} duration={1.4}>
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Artificial Intelligence Training
                  </h3>
                </Reveal>

                <Reveal delay={0.45} duration={1.4}>
                  <p className="mt-3 text-base font-medium text-blue-300">
                    My Communication Academy · Egypt
                  </p>
                </Reveal>

                <Reveal delay={0.6} duration={1.4}>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-400">
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                      June 2023
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                      60 Training Hours
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                      Completed
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.7} duration={1.5}>
                  <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
                    Completed a 60-hour Artificial Intelligence
                    training program covering foundational AI
                    concepts and key machine learning approaches.
                  </p>
                </Reveal>

                {/* Topics */}
                <Reveal delay={0.8} duration={1.3}>
                  <p className="mt-7 text-sm font-semibold text-white">
                    Topics Covered
                  </p>
                </Reveal>

                <div className="mt-4 flex flex-wrap gap-2">
                  {trainingTopics.map((topic, index) => (
                    <Reveal
                      key={topic}
                      delay={0.85 + index * 0.12}
                      duration={1.2}
                      distance={40}
                    >
                      <span className="inline-block rounded-lg border border-violet-400/20 bg-violet-400/[0.07] px-3 py-2 text-xs font-medium text-violet-200">
                        {topic}
                      </span>
                    </Reveal>
                  ))}
                </div>

                {/* Certificate hint */}
                <Reveal delay={1} duration={1.3}>
                  <p className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-500">
                    Click the certificate image to view it in full size.
                  </p>
                </Reveal>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Bottom decoration */}
        <Reveal delay={0.2} duration={1.2}>
          <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
        </Reveal>
      </div>
    </section>
  );
}
