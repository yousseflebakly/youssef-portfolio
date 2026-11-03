
const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/yousseflebakly",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/youssef-elbakly",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080b12] px-6 py-10 text-white">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Main footer content */}
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight"
            >
              <span className="text-white">YE</span>
              <span className="text-blue-400">.</span>
            </a>

            <p className="mt-3 text-sm font-medium text-slate-300">
              Youssef Elbakly
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Front-End Developer
            </p>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-slate-400 transition-colors duration-300 hover:text-blue-400"
              >
                {link.name}
                <span className="ml-1" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>

          {/* Back to top */}
          <a
            href="#home"
            className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:text-blue-300"
          >
            Back to Top
            <span className="text-lg" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Youssef Elbakly.
            All rights reserved.
          </p>

          <p>
            Built with{" "}
            <span className="font-medium text-slate-300">
              Next.js &amp; Tailwind CSS
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
