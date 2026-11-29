import { Briefcase, FlaskConical, Calendar, MapPin, CheckCircle2, ArrowDown, ArrowUpRight, GraduationCap, Languages } from "lucide-react";

function ExperienceTimeline({ items }) {
  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 md:before:left-1/2 before:w-0.5 before:bg-white/10 before:-translate-x-1/2 before:hidden md:before:block">
      {items.map((exp, idx) => {
        const isEven = idx % 2 === 0;
        return (
          <div
            key={exp.role}
            className={`flex flex-col md:flex-row gap-8 items-stretch md:items-center ${
              isEven ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Content Card */}
            <div className="w-full md:w-[calc(50%-2rem)]">
              <div className="rounded-2xl bg-zinc-900/70 border border-white/10 p-6 sm:p-8 backdrop-blur-sm hover:border-cyan-500/40 hover:bg-zinc-900/90 transition-all duration-300 group shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${exp.badgeColor}`}
                  >
                    {exp.badge}
                  </span>
                  {exp.link ? (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors shrink-0"
                    >
                      <span>{exp.linkLabel || "View"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {exp.role}
                </h3>
                <div className="text-sm font-semibold text-cyan-400 mt-1 flex items-center gap-2">
                  <span>{exp.company}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400 font-normal flex items-center gap-1 text-xs">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </span>
                </div>

                <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Bullet Highlights */}
                <div className="mt-4 space-y-2">
                  {exp.achievements.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Central Node for Timeline */}
            <div className="hidden md:flex items-center justify-center w-16 shrink-0 relative">
              <div className="w-5 h-5 rounded-full bg-cyan-400 border-4 border-black shadow-lg shadow-cyan-500/50" />
            </div>

            {/* Alternating Visual Card */}
            <div className="w-full md:w-[calc(50%-2rem)]">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900/70 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group shadow-xl">
                <img
                  src={exp.image}
                  alt={exp.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover brightness-90 contrast-110 saturate-110 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-cyan-950/15 to-black/25 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-md ${exp.badgeColor}`}>
                    {exp.badge}
                  </span>
                  <span className="text-[11px] text-zinc-300 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {exp.period}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ExperienceSection() {
  const researchExperiences = [
    {
      role: "From Generated Architecture to Behavioral Conformance",
      company: "Independent Research Project",
      period: "Report",
      location: "Chengdu, China",
      badge: "Independent Research",
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
      description:
        "Investigated the gap between LLM-generated software architectures and runtime behavioral conformance through comparative literature analysis and empirical fault-injection.",
      achievements: [
        "Compared MAAD, R2ABench, and ADD-guided design studies alongside saved synthesis artifacts.",
        "Ran an offline seeded-fault pilot on a Space Fractions app comparing two UI-check harnesses across a control and three mutated variants.",
        "Identified harness blind spots (no-op question-update handler & skipped game.game_over() call) and proposed a requirement-linked state-assertion experiment.",
      ],
      skills: ["Empirical SE", "LLM Architecture", "Behavioral Conformance", "UI Verification", "Mutation Testing"],
      image: "/images/experience/research-conformance.jpg",
      imageAlt: "Architectural blueprint nodes and behavioral conformance verification",
      link: "https://www.overleaf.com/project/6af2eef5d1cff5d7465d5c20/share#be0b47b00705c66e01aef57b9075c4f21fffbec2897e902d",
      linkLabel: "Report",
    },
    {
      role: "RAGBench: Empirical Evaluation Laboratory for RAG",
      company: "Independent Research & Engineering Project",
      period: "Research & Engineering",
      location: "Chengdu, China",
      badge: "RAG Evaluation",
      badgeColor: "bg-teal-500/10 text-teal-400 border-teal-500/30",
      description:
        "Designed an extensible benchmarking framework to systematically evaluate retrieval performance across chunking strategies, dense/sparse search, and rank fusion.",
      achievements: [
        "Evaluated chunking strategies, dense semantic search (Qdrant + BAAI/bge-m3), sparse keyword matching (BM25), and reciprocal rank fusion (RRF).",
        "Built an automated evaluation harness measuring Recall@k, MRR, and NDCG across 25 matched English–Bengali information units.",
        "Tested 4 hypotheses (H1 supported; H2–H4 unsupported) using paired t-tests, Wilcoxon signed-rank tests, and Holm-Bonferroni corrections.",
      ],
      skills: ["Python", "FastAPI", "Qdrant", "BAAI/bge-m3", "SQLite", "SciPy", "React", "Docker"],
      image: "/images/experience/research-ragbench.jpg",
      imageAlt: "RAGBench vector embedding and rank-fusion evaluation visualization",
      link: "https://github.com/farazrasul0-cmd/RAGBench-Evaluation-Lab",
      linkLabel: "Repository",
    },
  ];

  const industrialExperiences = [
    {
      role: "Software Development Contributor (Project-Based)",
      company: "Chengdu Carl 1886 Technology Co., Ltd.",
      period: "June 2025 – Aug 2025",
      location: "Chengdu, Sichuan, China",
      badge: "Industry Experience",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      description:
        "Contributed to production software applications across frontend, backend, database, and internal tooling workflows.",
      achievements: [
        "Developed and maintained software applications, implementing frontend and backend functionality with databases and APIs.",
        "Built internal tools, performed data processing and analysis, and conducted software debugging and testing.",
      ],
      skills: ["Full-Stack", "APIs", "Databases", "Data Processing", "Internal Tools", "Testing"],
      image: "/images/experience/exp-carl1886.jpg",
      imageAlt: "Full-stack microservices, APIs, and database architecture",
    },
    {
      role: "Big Data Project – B2B Data Analysis & Visualization",
      company: "Chengdu SunCape Data Co., Ltd.",
      period: "Feb 2025",
      location: "Chengdu, Sichuan, China",
      badge: "Industry Project",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
      description:
        "Completed an enterprise big-data project focused on B2B data analysis and interactive visualization.",
      achievements: [
        "Delivered B2B data analysis pipelines and visualization dashboards for enterprise datasets.",
        "Received an overall evaluation of \"Excellent\" for the project.",
      ],
      skills: ["Big Data", "B2B Analytics", "Data Visualization", "Python", "SQL"],
      image: "/images/experience/exp-suncape.jpg",
      imageAlt: "Enterprise B2B big-data analytics and visualization streams",
    },
  ];

  return (
    <section id="experience" className="py-24 bg-black relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. Research Experience */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <FlaskConical className="w-3.5 h-3.5" />
            Empirical AI &amp; Software Engineering
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Research <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Experience</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Investigating LLM behavioral conformance, runtime verification, and empirical retrieval evaluation.
          </p>
        </div>

        <ExperienceTimeline items={researchExperiences} />

        {/* 2. Industrial Experience */}
        <div className="mt-24 pt-20 border-t border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              Practical &amp; Professional
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Industrial <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Experience</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-400">
              Production software development, internal tooling, and enterprise B2B big-data analytics in Chengdu, China.
            </p>
          </div>

          <ExperienceTimeline items={industrialExperiences} />
        </div>

        {/* Education & Languages */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl bg-zinc-900/70 border border-white/10 p-6 sm:p-8 backdrop-blur-sm hover:border-cyan-500/40 transition-all">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <GraduationCap className="w-3.5 h-3.5" />
                Education
              </span>
              <span className="text-xs text-zinc-400">Sept 2023 – Expected June 2027</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Sichuan University</h3>
            <p className="text-sm font-semibold text-cyan-400 mt-1">
              Bachelor of Engineering (B.Eng.) in Software Engineering · Chengdu, Sichuan, China
            </p>
            <p className="mt-3 text-sm text-zinc-300">
              <span className="text-white font-semibold">Honors &amp; Scholarships:</span> The Belt and Road Initiative Scholarship (Full university fee award, 2023–2027)
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              {[
                "Computer Networks",
                "Database Systems",
                "Intro to Systems Software",
                "Operating Systems",
                "Data Structures & Algorithms",
                "Intro to Artificial Intelligence",
              ].map((course) => (
                <span
                  key={course}
                  className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-900/70 border border-white/10 p-6 sm:p-8 backdrop-blur-sm hover:border-teal-500/40 transition-all flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-3">
                <Languages className="w-3.5 h-3.5" />
                Languages
              </span>
              <h3 className="text-xl font-bold text-white mb-4">Communication</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="font-semibold text-white">English</div>
                  <div className="text-xs text-zinc-400 mt-0.5">Professional proficiency · Medium of instruction</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="font-semibold text-white">Chinese (Mandarin)</div>
                  <div className="text-xs text-zinc-400 mt-0.5">Working proficiency · Conversational &amp; daily lab interaction</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="font-semibold text-white">Bengali</div>
                  <div className="text-xs text-zinc-400 mt-0.5">Native</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transition prompt to About Canvas */}
        <div className="mt-16 text-center">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:bg-white/10 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white transition-all shadow-lg"
          >
            <span>Discover Vision & Philosophy</span>
            <ArrowDown className="w-4 h-4 text-cyan-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
