import { useState } from "react";
import { Cpu, Code2, BrainCircuit, Server, Layers } from "lucide-react";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Proficiencies" },
    { id: "languages", label: "Languages", icon: Code2 },
    { id: "ml", label: "Applied ML & Eval", icon: BrainCircuit },
    { id: "systems", label: "Systems & Infra", icon: Server },
    { id: "frameworks", label: "SE & Frameworks", icon: Layers },
  ];

  const skillGroups = [
    {
      category: "languages",
      title: "Programming Languages",
      icon: Code2,
      color: "from-cyan-500/20 to-blue-500/10",
      borderColor: "hover:border-cyan-500/40",
      skills: [
        { name: "Python", level: "Primary", desc: "AI agents, FastAPI backends, AST parsing, ML & evaluation pipelines" },
        { name: "TypeScript / JavaScript", level: "Advanced", desc: "React 19 frontends, strict type safety, modern web apps" },
        { name: "C / C++", level: "Proficient", desc: "Systems programming, algorithms, low-level runtime concepts" },
        { name: "Java", level: "Proficient", desc: "Object-oriented design, Tree-sitter grammar analysis" },
        { name: "SQL & Bash", level: "Advanced", desc: "PostgreSQL/SQLite queries, RLS policies, Linux shell automation" },
      ],
    },
    {
      category: "ml",
      title: "Applied ML & Evaluation",
      icon: BrainCircuit,
      color: "from-emerald-500/20 to-teal-500/10",
      borderColor: "hover:border-emerald-500/40",
      skills: [
        { name: "scikit-learn & SHAP", level: "Applied ML", desc: "Supervised defect prediction & Shapley metric-level attribution" },
        { name: "SciPy & NumPy", level: "Evaluation", desc: "Paired t-tests, Wilcoxon signed-rank, Holm-Bonferroni corrections" },
        { name: "Qdrant & BAAI/bge-m3", level: "RAG", desc: "Dense semantic embeddings, vector indexing, cross-lingual retrieval" },
        { name: "Rank-BM25 & RRF", level: "IR", desc: "Sparse keyword matching & reciprocal rank fusion pipelines" },
      ],
    },
    {
      category: "systems",
      title: "Systems & Infrastructure",
      icon: Server,
      color: "from-purple-500/20 to-indigo-500/10",
      borderColor: "hover:border-purple-500/40",
      skills: [
        { name: "Linux (cgroups v2 & Seccomp)", level: "Systems", desc: "CPU/memory/PID quotas and strict syscall sandboxing" },
        { name: "POSIX PTYs", level: "Systems", desc: "Interactive terminal sessions multiplexed over WebSockets" },
        { name: "Docker", level: "Infrastructure", desc: "Containerized reproducible labs and sandbox environments" },
        { name: "Redis & Celery", level: "Async Infra", desc: "Pub/Sub multiplexing, async task queues, timeouts & reclamation" },
        { name: "Git", level: "Workflow", desc: "Version control, branching, CI/CD, and collaborative reviews" },
      ],
    },
    {
      category: "frameworks",
      title: "Software Engineering & Frameworks",
      icon: Layers,
      color: "from-amber-500/20 to-orange-500/10",
      borderColor: "hover:border-amber-500/40",
      skills: [
        { name: "FastAPI & WebSockets", level: "Backend", desc: "High-performance APIs and real-time bidirectional streaming" },
        { name: "Tree-sitter", level: "Program Analysis", desc: "Multi-language syntactic AST extraction (Python, Java, TS)" },
        { name: "SQLAlchemy, PostgreSQL & SQLite", level: "Data", desc: "ORM modeling, Supabase RLS, and local evaluation stores" },
        { name: "Pytest & Vitest", level: "Testing", desc: "Automated unit, integration, and CI verification suites" },
        { name: "React 19 & Tailwind CSS", level: "Frontend", desc: "Multi-tenant UIs, dashboards, and interactive visualizations" },
      ],
    },
  ];

  const filteredGroups =
    activeCategory === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Technical Arsenal
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Proficiencies</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Languages, applied machine learning, Linux systems infrastructure, and software engineering frameworks used across research and production builds.
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/25 scale-105"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div
                key={idx}
                className={`rounded-2xl bg-zinc-900/60 border border-white/10 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 ${group.borderColor} group`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {group.title}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {group.skills.length} core competencies
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-cyan-500/20 hover:bg-black/60 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-zinc-200">
                          {skill.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-snug">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
