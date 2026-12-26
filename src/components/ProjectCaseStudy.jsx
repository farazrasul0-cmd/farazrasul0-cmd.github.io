import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Layers,
  Target,
  UserCheck,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import { projects } from "../data/projectsData";

export default function ProjectCaseStudy({ project, onBack }) {
  const { caseStudy } = project;
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white hover:border-cyan-400/40 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Back to Portfolio</span>
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 text-black text-xs sm:text-sm font-bold hover:scale-105 transition-transform shadow-lg shadow-cyan-500/20"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Repository</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Hero Header */}
        <header className={`rounded-3xl bg-gradient-to-br ${project.accent} border border-white/10 p-8 sm:p-10`}>
          <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border mb-4 ${project.badgeColor}`}>
            {project.categoryLabel} · Case Study
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            {project.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-cyan-200/85 font-medium">
            {project.tagline}
          </p>
          <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-md bg-black/50 text-zinc-200 border border-white/10"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        {/* 1. Problem Statement */}
        <section className="rounded-3xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Target className="w-4 h-4" />
            <span>Problem Statement</span>
          </div>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {caseStudy.problemStatement}
          </p>
        </section>

        {/* 2. Architecture Diagram */}
        <section className="rounded-3xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" />
            <span>Architecture Diagram</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mb-6">
            {caseStudy.architecture.caption}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
            {caseStudy.architecture.layers.map((layer, idx) => (
              <div key={layer.title} className="relative flex flex-col">
                <div className="flex-1 rounded-2xl bg-black/60 border border-cyan-500/25 p-4 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-3">
                      {idx + 1}. {layer.title}
                    </div>
                    <div className="space-y-2">
                      {layer.nodes.map((node) => (
                        <div
                          key={node}
                          className="text-xs px-3 py-2 rounded-lg bg-zinc-900/90 border border-white/10 text-zinc-200"
                        >
                          {node}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {idx < caseStudy.architecture.layers.length - 1 && (
                  <div className="hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-zinc-950 border border-cyan-400/40 text-cyan-400">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 3. Individual Contributions & 4. Technical Methodology */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="rounded-3xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <UserCheck className="w-4 h-4" />
              <span>Individual Contributions</span>
            </div>
            <ul className="space-y-3">
              {caseStudy.contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Cpu className="w-4 h-4" />
              <span>Technical Methodology</span>
            </div>
            <ol className="space-y-3">
              {caseStudy.methodology.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 5. Experimental Results */}
        <section className="rounded-3xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <FlaskConical className="w-4 h-4" />
              <span>Results, Implementation &amp; Verification</span>
            </div>
            {caseStudy.resultsUrl && (
              <a
                href={caseStudy.resultsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <span>View results tables</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {caseStudy.experimentalResults.map((res) => (
              <div
                key={res.label}
                className="rounded-2xl bg-black/50 border border-white/10 p-5"
              >
                <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                  {res.label}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-cyan-300 mt-1">
                  {res.value}
                </div>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {res.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Limitations */}
        <section className="rounded-3xl bg-zinc-900/60 border border-amber-500/20 p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <AlertTriangle className="w-4 h-4" />
            <span>Limitations &amp; Scope</span>
          </div>
          <ul className="space-y-2.5">
            {caseStudy.limitations.map((lim, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Bottom Footer Navigation */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-cyan-400 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Inspect Source on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={`#/projects/${nextProject.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs sm:text-sm font-semibold text-white transition-all"
          >
            <span>Next Case Study: {nextProject.title.split(":")[0]}</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </a>
        </div>
      </div>
    </main>
  );
}
