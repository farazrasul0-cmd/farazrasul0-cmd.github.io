import { motion, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function HeroContent({ progress, reducedMotion = false }) {
  // Title stays visible in initial scroll then fades out
  const titleOpacity = useTransform(progress, [0, 0.18], [1, 0]);
  const titleY = useTransform(progress, [0, 0.18], [0, -80]);
  const titleScale = useTransform(progress, [0, 0.18], [1, 0.92]);

  // Bottom scroll prompt fades out early
  const scrollPromptOpacity = useTransform(progress, [0, 0.08], [1, 0]);

  // CTA appears near the end of hero sequence
  const ctaOpacity = useTransform(progress, [0.75, 0.92], [0, 1]);
  const ctaY = useTransform(progress, [0.75, 0.92], [30, 0]);

  return (
    <>
      {/* Centered Initial Hero Content */}
      <motion.div
        style={reducedMotion ? undefined : { opacity: titleOpacity, y: titleY, scale: titleScale }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
      >
        {/* Research Identity Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-cyan-400/30 backdrop-blur-md mb-6 shadow-lg shadow-cyan-500/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Intelligent Software Engineering · Empirical AI Systems
          </span>
        </div>

        {/* Name Title */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.05]">
          MD MAYENAZ
          <br />
          RASUL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500">FARAZ</span>
        </h1>

        {/* Academic Identity */}
        <p className="mt-5 text-sm sm:text-base md:text-lg font-medium text-zinc-200 tracking-wide">
          Software Engineering Undergraduate · Sichuan University
        </p>

        {/* Single Research Statement */}
        <p className="mt-2.5 text-base sm:text-xl md:text-2xl text-zinc-300 max-w-2xl font-light leading-relaxed">
          Building and evaluating reliable AI-driven software systems.
        </p>
      </motion.div>

      {/* Initial Scroll Down Indicator */}
      <motion.div
        style={{ opacity: scrollPromptOpacity }}
        className="absolute bottom-10 z-10 flex flex-col items-center justify-center w-full pointer-events-none"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
          <div className="w-1.5 h-2.5 rounded-full bg-cyan-400 animate-bounce" />
        </div>
      </motion.div>

      {/* End of Hero CTA */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="absolute bottom-16 z-10 flex flex-col sm:flex-row gap-4 w-full justify-center items-center px-4"
      >
        <a
          href="#experience"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 px-8 py-3.5 font-bold text-black shadow-lg shadow-cyan-500/25 transition hover:scale-105 active:scale-95"
        >
          <span>Explore Experience</span>
          <ArrowDown className="w-4 h-4" />
        </a>

        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-7 py-3.5 font-medium text-white backdrop-blur-md transition hover:bg-white/20 hover:scale-105"
        >
          View Projects
        </a>
      </motion.div>
    </>
  );
}