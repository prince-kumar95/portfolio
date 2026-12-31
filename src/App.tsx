import {
  ArrowUpRight,
  Award,
  Braces,
  Building2,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Mail,
  Rocket,
  Server,
  Workflow,
} from 'lucide-react';
import { Terminal, useReveal } from '@/components/Terminal';
import { SectionHeading, StatCard, Tag } from '@/components/Sections';

const CAREER = [
  {
    role: 'Senior Software Engineer',
    company: 'Cimpress India Pvt Ltd',
    period: '04/2024 — Present',
    current: true,
    description:
      'Delivering full-stack features across backend services, React applications, integrations, testing, and platform improvements. Introduced automated E2E regression testing and CI/CD integration, simplified data models, and led shared component refactoring to reduce technical debt.',
    tags: [
      'TypeScript',
      'Java',
      'Python',
      'Node.js',
      'Spring Boot',
      'FastAPI',
      'MongoDB',
      'AWS',
      'Microservices',
      'Distributed Systems',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Cimpress India Pvt Ltd',
    period: '04/2022 — 03/2024',
    current: false,
    description:
      'Led LogoMaker API and integration work including Logos V2, Brand Kit, Icon Sourcing/Curation, and MCP order workflows. Migrated icon and colour data with BDD/TDD coverage and improved integrations and production reliability.',
    tags: ['Node.js', 'NestJS', 'Express.js', 'React', 'MongoDB', 'AWS', 'Java', 'Python', 'BDD/TDD'],
  },
  {
    role: 'Trainee — Software Engineer',
    company: 'Cimpress India Pvt Ltd',
    period: '02/2021 — 03/2022',
    current: false,
    description:
      'Built backend APIs and full-stack features for order fulfillment, checkout, colour palette, and LogoMaker integrations. Introduced event-driven order processing that reduced confirmation and download wait time from roughly five minutes to under 20 seconds.',
    tags: ['Node.js', 'NestJS', 'TypeScript', 'React', 'MongoDB', 'AWS', 'Java', 'Python'],
  },
];

const RESULTS = [
  {
    metric: '~5 min → <20 sec',
    title: 'Faster order confirmation and download',
    description:
      'Introduced event-driven order processing and MCP integrations for product configuration, fulfillment, pricing, and order-status workflows.',
  },
  {
    metric: '6+ per quarter',
    title: 'APIs and integrations delivered consistently',
    description:
      'Built and maintained product-facing backend, integration, migration, and reliability features across quarterly release cycles.',
  },
  {
    metric: '20+ scenarios',
    title: 'Automated regression coverage per release',
    description:
      'Improved release confidence and reduced manual QA work through E2E automation and CI/CD integration.',
  },
];

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    icon: Braces,
    skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'HTML / CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'Flask', 'Fastify', 'REST APIs', 'Spring', 'Spring Boot'],
  },
  {
    title: 'Frontend',
    icon: Layers,
    skills: ['React', 'Redux / Zustand', 'Tailwind', 'Styled Components'],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MongoDB', 'PostgreSQL', 'SQL', 'Redis', 'Snowflake'],
  },
  {
    title: 'Cloud',
    icon: Cloud,
    skills: [
      'AWS',
      'Lambda',
      'S3',
      'SQS',
      'SNS',
      'EC2',
      'ECS / EKS',
      'CloudWatch',
      'IAM',
      'Secrets Manager',
      'KMS',
      'CodePipeline',
      'CodeBuild',
      'Message Queues',
    ],
  },
  {
    title: 'Testing & Quality',
    icon: Cpu,
    skills: ['Jest', 'TDD', 'BDD', 'Unit Testing', 'Integration Testing', 'E2E Testing'],
  },
  {
    title: 'Architecture',
    icon: Workflow,
    skills: ['System Design', 'Microservices', 'APIs', 'Distributed Systems', 'Scalability', 'Event-driven'],
  },
  {
    title: 'DevOps',
    icon: GitBranch,
    skills: [
      'CI / CD',
      'Docker',
      'CloudWatch',
      'Release Management',
      'Incident Management',
      'Feature Flag Management',
    ],
  },
];

const PERSONAL_PROJECTS = [
  {
    name: 'Ecommerce App',
    description:
      'A Java and Spring-based e-commerce application with product controllers, services, repositories, and Maven configuration.',
    tags: ['Java', 'Spring', 'REST API', 'Maven'],
    url: 'https://github.com/prince-kumar95/ecommApp',
  },
  {
    name: 'Text-Summarizer',
    description:
      'A Python text summarization project implemented in a Jupyter notebook for experimenting with document summarization workflows.',
    tags: ['Python', 'Jupyter Notebook', 'Data Science'],
    url: 'https://github.com/prince-kumar95/Text-Summarizer',
  },
  {
    name: 'Agentic LangGraph',
    description:
      'A private Python project exploring agentic workflows, graph-based orchestration, and tool-using AI applications.',
    tags: ['Python', 'LangGraph', 'AI Agents'],
    url: 'https://github.com/prince-kumar95/agenticLanggraph',
    private: true,
  },
  {
    name: 'LangChain Updated',
    description:
      'A private Python project for building and experimenting with updated LangChain applications and AI workflows.',
    tags: ['Python', 'LangChain', 'LLM'],
    url: 'https://github.com/prince-kumar95/langchainupdated',
    private: true,
  },
  {
    name: 'Trading Agents',
    description:
      'A private Python project focused on agent-based trading workflows, market analysis, and automated decision support.',
    tags: ['Python', 'AI Agents', 'Trading'],
    url: 'https://github.com/prince-kumar95/Trading_Agents',
    private: true,
  },
];

const PRINCIPLES = [
  {
    title: 'Reliability first',
    description: 'Systems should degrade gracefully. Tests, observability, and boring technology win.',
  },
  {
    title: 'Product-facing engineering',
    description: 'Backend work is invisible until it is slow. Every millisecond lands in someone’s workflow.',
  },
  {
    title: 'Ship in small pieces',
    description: 'Steady, reviewable increments beat big-bang releases. Momentum compounds.',
  },
];

export default function App() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <div ref={revealRef} className="min-h-screen bg-ink-950 text-zinc-200 overflow-x-clip">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[400px] w-[400px] rounded-full bg-sky-500/[0.04] blur-[110px]" />
      </div>
      <div className="absolute inset-x-0 top-0 h-[720px] bg-grid" aria-hidden />

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm text-zinc-300 hover:text-emerald-300 transition-colors">
            <span className="text-emerald-400">~/</span>prince
          </a>
          <nav className="hidden items-center gap-7 font-mono text-xs text-zinc-400 sm:flex">
            <a href="#career" className="hover:text-zinc-100 transition-colors">career</a>
            <a href="#results" className="hover:text-zinc-100 transition-colors">results</a>
            <a href="#projects" className="hover:text-zinc-100 transition-colors">projects</a>
            <a href="#stack" className="hover:text-zinc-100 transition-colors">stack</a>
            <a href="#contact" className="hover:text-zinc-100 transition-colors">contact</a>
            <a
              href="https://flowcv.com/resume/ve9bsgoeius3"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-100 transition-colors"
            >
              resume
            </a>
          </nav>
          <a
            href="mailto:prince.tiwari7845@gmail.com"
            className="rounded-full bg-emerald-400 px-4 py-1.5 font-mono text-xs font-semibold text-ink-950 hover:bg-emerald-300 transition-colors"
          >
            hire me
          </a>
        </div>
      </header>

      <main id="top" className="relative mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="flex min-h-screen flex-col items-center justify-center gap-12 pt-24 pb-16 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-xl text-center lg:text-left">
            <p className="reveal is-visible mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 font-mono text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              open to new opportunities
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-zinc-50">
              Prince <span className="text-gradient">Kumar</span>
            </h1>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-zinc-400">
              Senior full-stack engineer building{' '}
              <span className="text-zinc-100">product-facing web platforms</span>,{' '}
              <span className="text-zinc-100">microservices</span>, and reliable integrations across
              React, Node.js, Java, Python, and AWS.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#results"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 font-medium text-sm text-ink-950 hover:bg-emerald-300 transition-all"
              >
                See the results
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-sm text-zinc-200 hover:border-emerald-400/40 hover:text-emerald-200 transition-colors"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <Terminal />
          </div>
        </section>

        {/* Career */}
        <section id="career" className="py-20 sm:py-28">
          <SectionHeading index="01" eyebrow="career" title="Where I've worked" />
          <div className="relative space-y-4 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-white/[0.08] sm:before:left-[calc(1.5rem+7px)]">
            {CAREER.map((job, i) => (
              <div
                key={job.role}
                className="reveal relative sm:pl-16"
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <span
                  className={`absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-2 sm:left-6 ${
                    job.current
                      ? 'border-emerald-400 bg-emerald-400/30 shadow-[0_0_12px_rgba(52,211,153,0.5)]'
                      : 'border-zinc-600 bg-ink-900'
                  }`}
                />
                <div className="glass rounded-2xl p-6 hover:border-white/[0.16] transition-colors duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-zinc-50">
                      {job.role}
                      {job.current && (
                        <span className="ml-3 rounded-full bg-emerald-400/10 border border-emerald-400/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300 align-middle">
                          current
                        </span>
                      )}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">{job.period}</span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-emerald-300/90">
                    <Building2 size={13} /> {job.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{job.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal mt-4 sm:pl-16">
            <div className="glass rounded-2xl p-6 flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300">
                <Award size={16} strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-zinc-100">
                  B.E. Aeronautical Engineering
                </h3>
                <p className="mt-0.5 text-sm text-zinc-400">ACS College of Engineering · 2019</p>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section id="results" className="py-20 sm:py-28">
          <SectionHeading index="02" eyebrow="results" title="Work that moved numbers" />
          <div className="grid gap-4 sm:grid-cols-3">
            {RESULTS.map((r, i) => (
              <StatCard key={r.title} {...r} delay={i * 100} />
            ))}
          </div>

          <div className="reveal glass mt-4 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Rocket size={18} className="text-emerald-300" />
              <h3 className="font-display text-lg font-semibold text-zinc-100">
                A hard problem, solved
              </h3>
              <span className="ml-auto rounded-full bg-emerald-400/10 border border-emerald-400/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                resolved
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Order workflows used to crawl through manual coordination. By wiring SNS and SQS
              based integration into the logos API, the pipeline now moves from minutes to seconds —
              with better visibility and fewer failure points along the way.
            </p>
          </div>
        </section>

        {/* Personal projects */}
        <section id="projects" className="py-20 sm:py-28">
          <SectionHeading index="03" eyebrow="projects" title="Personal projects" />
          <div className="grid gap-4 sm:grid-cols-2">
            {PERSONAL_PROJECTS.map((project, i) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="reveal group glass rounded-2xl p-6 hover:border-emerald-400/30 hover:-translate-y-1 transition-all duration-300"
                style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-semibold text-zinc-100">
                      {project.name}
                    </h3>
                    {'private' in project && project.private && (
                      <span className="rounded-full border border-amber-400/25 bg-amber-400/[0.08] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                        private
                      </span>
                    )}
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Stack + How I work */}
        <section id="stack" className="py-20 sm:py-28">
          <SectionHeading index="04" eyebrow="stack" title="Tools of the trade" />
          <div className="grid gap-4 md:grid-cols-2">
            {SKILL_CATEGORIES.map(({ title, icon: Icon, skills }, i) => (
              <div
                key={title}
                className="reveal glass rounded-2xl p-6 hover:border-white/[0.16] transition-colors duration-300"
                style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
              >
                <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300">
                    <Icon size={17} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display font-semibold text-zinc-100">{title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.title}
                className="reveal border-l-2 border-emerald-400/30 pl-5 py-1"
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
              >
                <h3 className="font-display font-semibold text-zinc-100">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 sm:py-28">
          <div className="reveal glass relative overflow-hidden rounded-3xl p-8 sm:p-14 text-center">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-emerald-500/[0.1] blur-[90px]"
              aria-hidden
            />
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400/80">
              what's next
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-50">
              Let's build something reliable
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-zinc-400 leading-relaxed">
              Looking for full stack, backend, or frontend engineering roles. If your team ships
              product-facing platforms, I'd love to talk.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:prince.tiwari7845@gmail.com"
                className="group inline-flex items-center gap-2.5 rounded-full bg-emerald-400 px-8 py-3.5 font-medium text-ink-950 hover:bg-emerald-300 transition-all"
              >
                <Mail size={17} />
                prince.tiwari7845@gmail.com
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="https://flowcv.com/resume/ve9bsgoeius3"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 px-8 py-3.5 font-medium text-emerald-200 hover:border-emerald-400/60 transition-all"
              >
                View resume
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center gap-6 border-t border-white/[0.06] py-10 pb-16">
          <p className="font-mono text-xs text-zinc-600">
            <span className="text-emerald-400">~/prince</span> $ exit —{' '}
            <span className="text-zinc-500">[process completed]</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
