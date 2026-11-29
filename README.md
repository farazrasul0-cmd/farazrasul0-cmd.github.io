# MD Mayenaz Rasul Faraz — Academic & Engineering Portfolio

Personal portfolio website for **MD Mayenaz Rasul Faraz** (B.Eng. Software Engineering, Sichuan University), focused on **Intelligent Software Engineering** and **Empirical AI Systems**, supported by program analysis, Linux systems engineering, and full-stack software development.

- **Live Site:** https://farazrasul0-cmd.github.io/
- **Academic CV:** Available directly at `/MD_Mayenaz_Rasul_Faraz_CV.pdf`

---

## Features

- **Scroll-Controlled Canvas Sequences:** Hardware-accelerated WebP frame playback (`ScrollSequence.jsx`) powered by GSAP `ScrollTrigger` and `Lenis`, with automatic `prefers-reduced-motion` static fallback and mobile-friendly scroll lengths.
- **Separated Research & Industrial Timelines:** Dedicated sections for **Research Experience** (Behavioral Conformance, RAGBench), **Industrial Experience** (Chengdu Carl 1886 Technology, Chengdu SunCape Data), **Education** (Sichuan University), and **Languages**.
- **Dedicated Project Case Studies:** Hash-routed case-study pages (`#/projects/<id>`) for all five flagship projects (**RAGBench**, **Autonomous Code Agent**, **CodeSentinel AI**, **Secure-RCE-Lab**, **EduOS**) covering problem statement, layered architecture diagram, individual contributions, technical methodology, experimental results, limitations, and repository links.
- **Real Email Contact Form:** Integrated with FormSubmit (`POST https://formsubmit.co/ajax/faraz@stu.scu.edu.cn`) with loading and error handling.

---

## Tech Stack

- **Framework:** React 19, Vite 8
- **Styling:** Tailwind CSS v4, Lucide Icons
- **Animation & Scrolling:** GSAP (`ScrollTrigger`), Lenis, Motion (`motion/react`)
- **Linting & Asset Tooling:** Oxlint, Sharp (`scripts/optimize-frames.mjs`)

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD deployment
├── public/
│   ├── MD_Mayenaz_Rasul_Faraz_CV.pdf
│   ├── frames/                    # Pre-rendered WebP sequences (hero, hero-sm, about, about-sm)
│   └── images/experience/         # Timeline illustrations
├── scripts/optimize-frames.mjs    # PNG-to-WebP frame generator using Sharp
└── src/
    ├── App.jsx                    # Main layout & hash router (#/projects/:id)
    ├── data/projectsData.js       # Structured project & case-study data
    └── components/
        ├── Navbar.jsx             # Navigation bar, Master's intake status & CV download
        ├── HeroContent.jsx        # Hero overlay, focus identity & CV/Case Study CTAs
        ├── ScrollSequence.jsx     # Canvas sequence with reduced-motion & mobile fallbacks
        ├── StatsSection.jsx       # Key academic & engineering metrics
        ├── ExperienceSection.jsx  # Research Experience, Industrial Experience & Education
        ├── AboutContent.jsx       # Research direction & supporting engineering narrative
        ├── SkillsSection.jsx      # Filterable Technical Proficiencies
        ├── ProjectsSection.jsx    # Project cards with category filters
        ├── ProjectCaseStudy.jsx   # Dedicated case-study page & architecture diagram
        ├── ServicesSection.jsx    # Research Interests & Foundations
        ├── ContactSection.jsx     # FormSubmit contact form & direct contact info
        └── Footer.jsx             # Footer links & summary
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Run linter
npm run lint

# Build production bundle (dist/)
npm run build
```

---

## Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`, which builds the Vite app (`npm run build`) and deploys `./dist` to **GitHub Pages** (`https://farazrasul0-cmd.github.io/`).
