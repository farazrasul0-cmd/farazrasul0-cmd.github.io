import { Bot, BrainCircuit, Code2, ShieldCheck, Cloud, ArrowRight, Zap } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Bot,
      title: "Autonomous Agents & Reliable AI Software Engineering",
      description:
        "Investigating how tool-using LLM agents can translate software architecture specifications into executable applications, manage context efficiently, and improve code reliability through contract-aware verification and iterative autonomous repair.",
      highlights: [
        "Tool-calling agents for multi-module software generation",
        "AST-based architectural contracts and signature tracking",
        "Multi-stage static and behavioral verification (V1–V8)",
        "Verification-guided autonomous repair with cost constraints",
      ],
      badge: "Primary Research Direction",
      href: "#/projects/autonomous-code-agent",
      featured: true,
    },
    {
      icon: BrainCircuit,
      title: "Empirical AI & RAG Evaluation",
      description:
        "Designing reproducible evaluation laboratories for Retrieval-Augmented Generation, benchmarking dense, sparse, and hybrid retrieval with statistical rigor.",
      highlights: [
        "Qdrant & SQLite storage with BAAI/bge-m3, Rank-BM25 & RRF",
        "Recall@k, MRR, and NDCG evaluation harnesses",
        "Paired t-tests, Wilcoxon & Holm-Bonferroni corrections",
      ],
      badge: "Empirical AI",
      href: "#/projects/ragbench",
    },
    {
      icon: Code2,
      title: "Software Defect Prediction & Review Prioritization",
      description:
        "I study how software metrics can guide code review when time is limited, and how repeated observations affect evaluation.",
      highlights: [
        "Group-aware 10-fold validation across identical metric vectors",
        "Association rules (Apriori/FP-Growth) and TreeSHAP interpretation",
        "Effort-aware review simulation under a 20% LOC budget",
      ],
      badge: "Empirical SE",
      href: "#/projects/codesentinel-ai",
    },
    {
      icon: ShieldCheck,
      title: "Sandboxed Systems & Backend Infrastructure",
      description:
        "Engineering isolated Linux execution engines, async task pipelines, and real-time WebSocket services verified by automated isolation tests.",
      highlights: [
        "Linux cgroups v2 quotas & custom Seccomp profiles",
        "POSIX PTYs over WebSockets & Redis Pub/Sub",
        "Celery async queues, timeouts & resource reclamation",
      ],
      badge: "Systems Engineering",
      href: "#/projects/secure-rce-lab",
    },
    {
      icon: Cloud,
      title: "Full-Stack & Multi-Tenant Systems",
      description:
        "Developing type-safe, bilingual multi-tenant web platforms with database-enforced tenant isolation and automated CI verification.",
      highlights: [
        "PostgreSQL Row-Level Security (RLS) & security-definer helpers",
        "React 19, TypeScript & Tailwind CSS interfaces",
        "Vitest & Pytest CI verification pipelines",
      ],
      badge: "Supporting Engineering",
      href: "#/projects/eduos",
    },
  ];

  return (
    <section id="research" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5" />
            Research &amp; Engineering
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Research <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Interests &amp; Foundations</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Primary focus in Intelligent Software Engineering and Empirical AI Systems, supported by hands-on systems and full-stack engineering.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className={`rounded-3xl bg-zinc-900/60 border p-8 hover:border-cyan-500/40 hover:bg-zinc-900/90 transition-all duration-300 group flex flex-col justify-between ${
                  srv.featured
                    ? "md:col-span-2 border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-zinc-900/80 to-zinc-900/60"
                    : "border-white/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-white/5 pt-5">
                    {srv.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <a
                    href={srv.href || "#projects"}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors"
                  >
                    <span>Explore Related Projects</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
