import { motion, useTransform } from "motion/react";
import { ArrowDown, Code2, Rocket } from "lucide-react";

export default function AboutContent({ progress, reducedMotion = false }) {
  // First slide: Philosophy & Mission
  const headOpacity = useTransform(progress, [0, 0.12, 0.35], [0, 1, 0]);
  const headY = useTransform(progress, [0, 0.12, 0.35], [40, 0, -20]);

  // Second slide: Experience & Roles
  const textOpacity = useTransform(progress, [0.38, 0.52, 0.78], [0, 1, 0]);
  const textY = useTransform(progress, [0.38, 0.52, 0.78], [40, 0, -20]);

  // Final slide: Quick highlights & CTA
  const endOpacity = useTransform(progress, [0.82, 0.94], [0, 1]);
  const endY = useTransform(progress, [0.82, 0.94], [30, 0]);

  if (reducedMotion) {
    return (
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 lg:px-24 max-w-4xl space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-3">
            <Code2 className="w-3.5 h-3.5" />
            Slide 01 · Research
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Building More Reliable AI-Generated Software.
          </h2>
          <p className="mt-3 text-sm sm:text-lg text-zinc-300 leading-relaxed">
            Researching software verification, behavioral conformance, and empirical evaluation of AI-driven systems.
          </p>
        </div>
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-2">
            <Rocket className="w-3.5 h-3.5" />
            Slide 02 · Engineering
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Research Backed by Systems Engineering.
          </h3>
          <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
            Experience building autonomous code agents, secure execution environments, and multi-tenant software platforms.
          </p>
        </div>
        <div>
          <a
            href="#skills"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 px-7 py-3 font-bold text-black shadow-lg shadow-cyan-500/25"
          >
            <span>Explore Portfolio</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Slide 1: Research Direction */}
      <motion.div
        style={{ opacity: headOpacity, y: headY }}
        className="absolute left-6 md:left-16 lg:left-24 top-1/4 z-10 max-w-2xl pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-3">
          <Code2 className="w-3.5 h-3.5" />
          Slide 01 · Research
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
          Building More Reliable AI-Generated Software.
        </h2>
        <p className="mt-4 text-base sm:text-xl text-zinc-300 font-light">
          Researching software verification, behavioral conformance, and empirical evaluation of AI-driven systems.
        </p>
      </motion.div>

      {/* Slide 2: Engineering Background */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute left-6 md:left-16 lg:left-24 top-1/4 z-10 max-w-2xl pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-3">
          <Rocket className="w-3.5 h-3.5" />
          Slide 02 · Engineering
        </div>
        <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-snug">
          Research Backed by Systems Engineering.
        </h3>
        <p className="mt-4 text-sm sm:text-lg text-zinc-300 leading-relaxed">
          Experience building autonomous code agents, secure execution environments, and multi-tenant software platforms.
        </p>
      </motion.div>

      {/* Slide 3: Closing CTA */}
      <motion.div
        style={{ opacity: endOpacity, y: endY }}
        className="absolute bottom-16 z-10 flex flex-col items-center justify-center w-full px-4"
      >
        <div className="text-center mb-5">
          <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-1">
            Explore My Work
          </p>
          <h4 className="text-xl sm:text-2xl font-bold text-white">
            Research, Projects &amp; Technical Skills.
          </h4>
        </div>
        <a
          href="#skills"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 px-8 py-3.5 font-bold text-black shadow-lg shadow-cyan-500/25 transition hover:scale-105 active:scale-95"
        >
          <span>Explore Portfolio</span>
          <ArrowDown className="w-4 h-4" />
        </a>
      </motion.div>
    </>
  );
}