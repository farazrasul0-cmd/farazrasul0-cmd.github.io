export const projects = [
  {
    id: "ragbench",
    title: "RAGBench: Empirical Evaluation Laboratory for RAG",
    category: "ai",
    categoryLabel: "AI & Research",
    tagline: "Cross-lingual RAG benchmarking with Qdrant, BAAI/bge-m3 & hypothesis testing",
    description:
      "Designed an extensible benchmarking framework to evaluate retrieval performance across chunking strategies, dense semantic search (Qdrant + BAAI/bge-m3), sparse keyword matching (BM25), and reciprocal rank fusion (RRF).",
    features: [
      "Automated evaluation harness measuring Recall@k, MRR, and NDCG",
      "English–Bengali cross-lingual evaluation across 25 matched information units",
      "Supports Qdrant dense retrieval (BAAI/bge-m3), Rank-BM25, and RRF fusion",
      "Paired t-tests, Wilcoxon signed-rank tests, and Holm-Bonferroni corrections",
    ],
    tech: ["Python", "FastAPI", "Qdrant", "BAAI/bge-m3", "SQLite", "SciPy", "React", "Docker"],
    github: "https://github.com/farazrasul0-cmd/RAGBench-Evaluation-Lab",
    demo: "https://github.com/farazrasul0-cmd/RAGBench-Evaluation-Lab",
    accent: "from-cyan-500/20 to-blue-500/5",
    badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    caseStudy: {
      problemStatement:
        "Retrieval-Augmented Generation (RAG) pipelines are sensitive to chunking boundaries, cross-lingual embedding alignment, and hybrid fusion parameters, yet many evaluations rely on ad-hoc spot checks rather than controlled hypothesis testing. Without paired statistical tests across matched query sets, apparent ranking gains may reflect sampling noise rather than genuine retrieval improvements.",
      architecture: {
        caption: "End-to-end RAGBench evaluation pipeline using Qdrant, BAAI/bge-m3, SQLite, and SciPy.",
        layers: [
          {
            title: "Ingestion & Chunking",
            nodes: ["Cross-Lingual Corpus", "Configurable Chunkers", "BAAI/bge-m3 Embeddings"],
          },
          {
            title: "Dual Retrieval & Fusion",
            nodes: ["Qdrant (Dense Vector)", "Rank-BM25 (Sparse)", "Reciprocal Rank Fusion (RRF)"],
          },
          {
            title: "Evaluation & Statistics",
            nodes: ["Recall@k / MRR / NDCG", "SciPy Paired t-test & Wilcoxon", "Holm-Bonferroni Correction"],
          },
          {
            title: "Storage & UI",
            nodes: ["FastAPI Orchestrator", "SQLite Experiment Store", "React Comparison Dashboard"],
          },
        ],
      },
      contributions: [
        "Designed and implemented the end-to-end benchmarking framework as an independent research & engineering project.",
        "Built modular retrievers supporting dense semantic search (Qdrant with BAAI/bge-m3), sparse lexical matching (Rank-BM25), and Reciprocal Rank Fusion (RRF).",
        "Implemented the automated evaluation harness computing Recall@k, Mean Reciprocal Rank (MRR), and Normalized Discounted Cumulative Gain (NDCG).",
        "Designed and executed an English–Bengali cross-lingual retrieval experiment over 25 matched information units testing four formal hypotheses (H1–H4) with paired t-tests, Wilcoxon signed-rank tests, and Holm-Bonferroni corrections.",
        "Containerized the FastAPI backend, Qdrant/SQLite stores, and React dashboard with Docker for reproducible runs.",
      ],
      methodology: [
        "Construct 25 matched English–Bengali information units and fix ground-truth relevance judgments while varying retrieval and chunking configurations.",
        "Persist per-query rankings and metric scores in SQLite alongside Qdrant vector indexes for paired comparisons.",
        "Test four pre-specified hypotheses (H1–H4) using paired t-tests and Wilcoxon signed-rank tests, applying Holm-Bonferroni correction to control family-wise error rate.",
      ],
      experimentalResults: [
        { label: "Cross-Lingual Corpus", value: "25 Matched Units", detail: "English–Bengali cross-lingual evaluation across 4 hypotheses (H1–H4)" },
        { label: "Supported Hypothesis", value: "H1 Supported", detail: "Statistically supported under paired testing with Holm-Bonferroni correction" },
        { label: "Unsupported Hypotheses", value: "H2, H3, H4 Not Supported", detail: "Documented null/unsupported findings where hypothesized gains did not hold" },
      ],
      limitations: [
        "Cross-lingual evaluation sample size (25 matched information units) limits statistical power for detecting small effect sizes (contributing to unsupported H2–H4).",
        "Focuses on retrieval-stage ranking quality rather than end-to-end LLM answer faithfulness or generation latency.",
      ],
    },
  },
  {
    id: "autonomous-code-agent",
    title: "Autonomous Code Agent",
    category: "ai",
    categoryLabel: "AI & Program Analysis",
    tagline: "Architecture-driven code generation, 8-stage verification & 84 automated tests",
    description:
      "Built a zero-dependency Python 3.12 tool-calling agent that synthesizes architectural contracts and multi-module Tkinter desktop apps via the DeepSeek API using an AST Signature Ledger to bound prompt context.",
    features: [
      "8-stage static & behavioral verification suite (V1–V8: compilation, contract conformance, AST call-arity, stdlib confinement, unit tests & UI walkthroughs)",
      "5-round autonomous repair loop under $0.15/run and $0.85 cumulative budget caps",
      "3 documented release-build runs (results.md) passed V1–V8 on 1st attempt at ~$0.01–$0.02/run, backed by 84 automated tests and video walkthrough",
      "Packaged as an isolated Windows desktop distribution (PyInstaller onedir) with working-directory containment",
    ],
    tech: ["Python (Stdlib)", "DeepSeek API", "Tkinter", "AST Parsing", "unittest", "PyInstaller"],
    github: "https://github.com/farazrasul0-cmd/autonomous-code-agent-space-fractions-v2",
    demo: "https://github.com/farazrasul0-cmd/autonomous-code-agent-space-fractions-v2",
    accent: "from-teal-500/20 to-emerald-500/5",
    badgeColor: "bg-teal-500/10 text-teal-300 border-teal-500/30",
    caseStudy: {
      problemStatement:
        "LLM code generators often produce multi-module applications that appear syntactically valid yet fail at runtime due to cross-module signature drift, unverified imports, or broken UI event handlers. Unbounded context windows also inflate token costs during iterative repair.",
      architecture: {
        caption: "Contract-first synthesis loop bounded by an AST Signature Ledger and gated by V1–V8 verification.",
        layers: [
          {
            title: "Specification & Context",
            nodes: ["App Specification", "Architectural Contract", "AST Signature Ledger"],
          },
          {
            title: "Tool-Calling Agent",
            nodes: ["Python 3.12 Stdlib Agent", "DeepSeek API", "Budget Guard ($0.15 / $0.85)"],
          },
          {
            title: "8-Stage Verification (V1–V8)",
            nodes: ["Compile & Contract Check", "AST Call-Arity & Stdlib Gate", "84 Automated Tests & UI Walkthrough"],
          },
          {
            title: "Repair & Packaging",
            nodes: ["5-Round Autonomous Repair", "PyInstaller onedir", "Subprocess CWD Containment"],
          },
        ],
      },
      contributions: [
        "Built the zero-dependency Python 3.12 tool-calling agent from scratch using only the Python standard library and DeepSeek API.",
        "Designed the AST Signature Ledger to summarize module interfaces and bound prompt context growth across rounds.",
        "Engineered the 8-stage static and behavioral verification suite (V1–V8) covering compilation, contract conformance, AST call-arity, stdlib import confinement, dynamic unit tests, and scripted UI walkthroughs.",
        "Maintained an 84-test automated suite and documented the 3 release-build runs (with video walkthrough and results.md) under $0.15/run and $0.85 cumulative budget caps.",
        "Packaged the system as an isolated Windows desktop distribution (PyInstaller onedir) with subprocess working-directory containment.",
      ],
      methodology: [
        "Synthesize an explicit architectural contract before generating multi-module Tkinter source files.",
        "Maintain an AST-extracted Signature Ledger so repair prompts include exact function signatures without dumping full source histories.",
        "Gate every candidate build through V1–V8 static and behavioral checks, feeding structured failure diagnostics back into up to 5 repair rounds.",
      ],
      experimentalResults: [
        { label: "Documented Release Runs", value: "3 / 3 Passed", detail: "Documented in results.md (2 Space Fractions + 1 Smart To-Do); scoped to release builds, not arbitrary apps" },
        { label: "Automated Test Suite", value: "84 Tests", detail: "Automated verification & agent tests; video walkthrough linked in repository" },
        { label: "Cost per Run", value: "$0.01 – $0.02", detail: "Well under $0.15/run and $0.85 cumulative budget caps" },
      ],
      limitations: [
        "The 3/3 pass rate reflects the documented release-build runs (Space Fractions and Smart To-Do List) rather than a general success rate across arbitrary applications.",
        "Follow-up seeded-fault pilot research showed that scripted UI walkthroughs can still miss subtle no-op handlers unless paired with requirement-linked state assertions.",
      ],
    },
  },
  {
    id: "codesentinel-ai",
    title: "CodeSentinel AI: Software Defect Prediction & Code Review Prioritization",
    category: "ai",
    categoryLabel: "Empirical Software Engineering",
    tagline: "How many defective modules can reviewers reach with a budget of 20% of the code?",
    description:
      "I compared seven classifiers on 12,994 module observations from NASA’s KC1 and JM1 datasets. I then simulated how review order affects the share of defective modules reached under a fixed lines-of-code budget.",
    features: [
      "Group-aware 10-fold validation kept identical metric vectors together.",
      "Random Forest achieved average precision of 0.471 on KC1 and 0.399 on JM1.",
      "Ranking by score per line covered 43.1% and 36.5% of defective modules, respectively, within the 20% budget.",
      "Association rules and TreeSHAP helped interpret the results.",
    ],
    tech: ["Python", "scikit-learn", "SHAP", "FastAPI", "SQLite", "React", "TypeScript"],
    github: "https://github.com/farazrasul0-cmd/CodeSentinel-AI",
    accent: "from-indigo-500/20 to-cyan-500/5",
    badgeColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
    caseStudy: {
      problemStatement:
        "When a team can inspect at most 20% of a project’s lines of code, which modules should it review first? I studied two questions separately. Can a model rank defective modules above clean ones? How many defective modules does that ranking reach after accounting for module size?",
      architecture: {
        caption: "Each project was evaluated separately. The dashboard reads saved development and final results from separate stores.",
        layers: [
          {
            title: "Data & Audit",
            nodes: ["KC1 & JM1", "21 metrics", "Duplicate groups"],
          },
          {
            title: "Model Selection",
            nodes: ["Grouped folds", "Fold-local preprocessing", "Seven classifiers"],
          },
          {
            title: "Evaluation",
            nodes: ["Average precision", "Review simulation", "Paired bootstrap"],
          },
          {
            title: "Results Explorer",
            nodes: ["SQLite", "FastAPI", "React & TypeScript"],
          },
        ],
      },
      contributions: [
        "Evaluated KC1 (2,109 observations: 1,687 development, 422 final with 65 positives) and JM1 (10,885 observations: 8,707 development, 2,178 final with 422 positives) separately without pooling datasets.",
        "Kept identical 21-feature metric vectors intact across development/final partitions and within group-aware 10-fold cross-validation, including mixed-label duplicate groups, while comparing against conventional CV to study fold overlap.",
        "Compared seven classifiers using mean fold average precision with fold-local preprocessing fitted only on training folds during selection.",
        "Implemented the effort-aware review simulation (score per positive line of code, whole-module selection stopping before exceeding 20% LOC) against smallest-first and random orderings, paired with 1,000-draw group-bootstrap intervals.",
        "Mined association rules with Apriori and FP-Growth, computed TreeSHAP attributions on development predictions, and built a read-only SQLite + FastAPI + React/TypeScript explorer for saved results.",
      ],
      methodology: [
        "Group-aware validation & ranking: Identical 21-feature vectors can cross conventional CV folds and leak label patterns. Grouping identical vectors preserves realistic generalization, and comparing seven classifiers by average precision (rather than accuracy or thresholded F1) prioritizes ranking when defective modules are uncommon (15.4% in KC1 final, 19.4% in JM1 final).",
        "20% LOC review simulation: Divide each Random Forest probability score by positive lines of code, sort descending, inspect whole modules, and stop before exceeding 20% of total LOC. Lines of code proxy review effort; the simulation measures labeled modules reached rather than human review time or live bug discovery.",
        "Interpretability & read-only explorer: On KC1, 15 of 45 final modules with essential complexity ev(g) > 1 and LOC > 17 were defective versus 65 of 422 overall (33.3% confidence, ~2.16× lift)—an association that does not establish causation. Apriori, FP-Growth, and development TreeSHAP aid interpretation in a read-only results explorer kept separate from the nine-feature scanner demo; the public source checkout does not ship populated research warehouses.",
      ],
      resultsUrl: "https://github.com/farazrasul0-cmd/CodeSentinel-AI/tree/main/docs/academic/handoff/tables",
      experimentalResults: [
        { label: "KC1 average precision", value: "0.471", detail: "Random Forest vs. 0.154 for the prior baseline, 422 final modules." },
        { label: "JM1 average precision", value: "0.399", detail: "Random Forest vs. 0.194 for the prior baseline, 2,178 final modules." },
        { label: "20% review budget", value: "20% LOC", detail: "43.1% on KC1 (28/65) and 36.5% on JM1 (154/422) reached by score per line." },
      ],
      limitations: [
        "The two historical datasets provide limited evidence about modern repositories. Grouping identical measurements reduces overlap but does not establish that the underlying source modules are identical.",
        "The observed advantage over smallest-first was uncertain on both datasets (+9.23 pp with 95% CI [-6.78, +26.32] on KC1; +3.08 pp with 95% CI [-2.00, +8.02] on JM1)—both intervals include zero.",
        "KC1 was scored more than once during recovery from an execution failure while recorded model choices, thresholds, and splits stayed fixed; independent clean scoring reproduction remains unverified.",
      ],
    },
  },
  {
    id: "secure-rce-lab",
    title: "Secure-RCE-Lab: Sandboxed Remote Code Execution",
    category: "systems",
    categoryLabel: "Systems & Security",
    tagline: "Linux cgroups v2, Seccomp, POSIX PTYs & 88 automated isolation tests",
    description:
      "Engineered a sandboxed execution engine enforcing Linux cgroups v2 quotas (CPU, memory, PIDs) and custom Seccomp profiles to safely execute untrusted code under strict system-call restrictions, verified by 88 automated tests.",
    features: [
      "Core sandbox: Linux cgroups v2 quotas (CPU, memory, PIDs) & custom Seccomp profiles",
      "Interactive terminal sessions using POSIX PTYs multiplexed over WebSockets & Redis Pub/Sub",
      "Celery async queues for execution timeouts and resource reclamation",
      "88 automated tests for core sandbox; includes optional KVM MicroVM driver, network namespaces, OpenTelemetry & Kubernetes manifests",
    ],
    tech: ["Python", "Linux Cgroups v2", "Seccomp", "Redis", "Celery", "WebSockets", "Docker"],
    github: "https://github.com/farazrasul0-cmd/secure-remote-code-execution-lab",
    demo: "https://github.com/farazrasul0-cmd/secure-remote-code-execution-lab",
    accent: "from-blue-500/20 to-indigo-500/5",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    caseStudy: {
      problemStatement:
        "Executing untrusted user code with interactive terminal I/O exposes host systems to fork bombs, memory exhaustion, and privilege-escalation syscalls unless kernel-level resource quotas, syscall filtering, and lifecycle reclamation are enforced together.",
      architecture: {
        caption: "Verified 88-test core sandbox (cgroups v2, Seccomp, POSIX PTYs) alongside optional MicroVM, OpenTelemetry, and Kubernetes components.",
        layers: [
          {
            title: "Client & Streaming",
            nodes: ["Interactive Client", "WebSockets", "Redis Pub/Sub"],
          },
          {
            title: "Async Control Plane",
            nodes: ["Python Orchestrator", "Celery Task Queues", "Timeout & Reclamation"],
          },
          {
            title: "Core Kernel Sandbox",
            nodes: ["POSIX Pseudo-Terminals (PTYs)", "Linux cgroups v2 (CPU/Mem/PIDs)", "Custom Seccomp Profiles"],
          },
          {
            title: "Verified & Optional Infra",
            nodes: ["88-Test Verified Core Suite", "Optional: KVM MicroVM & NetNS", "Optional: OpenTelemetry & K8s"],
          },
        ],
      },
      contributions: [
        "Engineered the core sandboxed execution engine enforcing Linux cgroups v2 quotas (CPU, memory, PIDs) and custom Seccomp syscall profiles.",
        "Implemented interactive terminal sessions using POSIX pseudo-terminals (PTYs) multiplexed over WebSockets and Redis Pub/Sub.",
        "Integrated Celery async queues to enforce execution timeouts and deterministic resource reclamation.",
        "Authored and maintained 88 automated unit and integration tests verifying sandbox isolation, execution controls, and PTY lifecycle behavior.",
      ],
      methodology: [
        "Apply cgroups v2 limits and Seccomp filters before executing untrusted workloads inside containerized workers.",
        "Bridge bidirectional terminal I/O between POSIX PTYs and browser clients via Redis Pub/Sub and WebSockets.",
        "The platform also includes an optional KVM-backed MicroVM driver, network namespace isolation, distributed tracing with OpenTelemetry, and Kubernetes deployment configuration. MicroVM execution depends on host virtualization support; the 88-test suite documents the verified test scope.",
      ],
      experimentalResults: [
        { label: "Automated Test Suite", value: "88 Tests", detail: "Unit & integration tests verifying sandbox isolation, controls & PTY lifecycle" },
        { label: "Kernel Controls", value: "cgroups v2 + Seccomp", detail: "CPU, memory, PIDs quotas + strict syscall filtering" },
        { label: "Interactive I/O", value: "POSIX PTY + WS", detail: "Multiplexed via Redis Pub/Sub with Celery timeout reclamation" },
      ],
      limitations: [
        "Core container-level sandbox requires a Linux host kernel supporting cgroups v2 and Seccomp-BPF.",
        "MicroVM execution depends on host virtualization support; the 88-test suite documents the verified core sandbox scope rather than every Kubernetes cluster permutation.",
      ],
    },
  },
  {
    id: "eduos",
    title: "EduOS: Multi-Tenant Database Isolation & School Platform",
    category: "saas",
    categoryLabel: "Multi-Tenant SaaS",
    tagline: "PostgreSQL Row-Level Security (RLS) tenant isolation with 53 suites & 311 tests",
    description:
      "Engineered a bilingual multi-tenant platform in React 19, TypeScript, and Supabase PostgreSQL where tenant isolation is enforced at the database layer through Row-Level Security (RLS) policies and security-definer helper functions.",
    features: [
      "Database-enforced tenant isolation via PostgreSQL Row-Level Security (RLS) policies",
      "Security-definer helper functions preventing cross-tenant query leakage",
      "Bilingual UI built with React 19, TypeScript, and Tailwind CSS",
      "Automated CI pipeline covering 53 test suites and 311 passing tests",
    ],
    tech: ["PostgreSQL RLS", "Supabase", "TypeScript", "React 19", "Tailwind CSS", "Vitest"],
    github: "https://github.com/farazrasul0-cmd/EduOS",
    demo: "https://github.com/farazrasul0-cmd/EduOS",
    accent: "from-purple-500/20 to-pink-500/5",
    badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    caseStudy: {
      problemStatement:
        "Multi-tenant platforms must guarantee that one organization's records can never leak to another tenant—even if frontend queries or API parameters are misconfigured—while remaining maintainable under rapid feature iteration.",
      architecture: {
        caption: "Database-enforced tenant isolation using PostgreSQL RLS policies, security-definer helpers, and a tested React 19 client.",
        layers: [
          {
            title: "Database Isolation",
            nodes: ["PostgreSQL", "Row-Level Security (RLS)", "Security-Definer Functions"],
          },
          {
            title: "Auth & Policy Layer",
            nodes: ["Supabase Auth", "JWT Tenant Claims", "Tenant-Scoped Schemas"],
          },
          {
            title: "Bilingual Frontend",
            nodes: ["React 19 + TypeScript", "Tailwind CSS", "Tenant-Aware Client"],
          },
          {
            title: "Quality & CI",
            nodes: ["Vitest (53 Suites / 311 Tests)", "ESLint & TypeScript", "Vite Production Build"],
          },
        ],
      },
      contributions: [
        "Designed and enforced database-layer tenant isolation in Supabase PostgreSQL using Row-Level Security (RLS) policies and security-definer helper functions.",
        "Engineered the bilingual multi-tenant frontend in React 19, TypeScript, and Tailwind CSS.",
        "Built and maintained the automated testing and CI pipeline covering 53 test suites and 311 passing tests.",
      ],
      methodology: [
        "Enforce tenant boundaries at the PostgreSQL row level via RLS policies and security-definer helpers rather than relying on application-layer filtering alone.",
        "Run 53 Vitest suites (311 tests), ESLint, and strict TypeScript/Vite builds in CI on every change.",
      ],
      experimentalResults: [
        { label: "Test Coverage", value: "53 Suites · 311 Tests", detail: "All passing in automated Vitest CI pipeline" },
        { label: "Isolation Model", value: "PostgreSQL RLS", detail: "Row-Level Security policies + security-definer helper functions" },
        { label: "Build & Lint", value: "0 Errors", detail: "Clean ESLint and TypeScript/Vite production builds" },
      ],
      limitations: [
        "Automated suite validates unit and component behavior; cross-tenant penetration testing in live staging environments requires dedicated DB integration runs.",
      ],
    },
  },
];
