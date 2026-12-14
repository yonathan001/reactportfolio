/* eslint-disable react/prop-types */
import { FiExternalLink, FiGithub, FiCode, FiShield } from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'

const Projects = () => {
  const projects = [
    {
      id: 9,
      title: 'Gasha (ጋሻ) — Privacy-Focused LLM Gateway',
      category: 'AI Engineering / Backend Engineering',
      description:
        'An OpenAI-compatible gateway that redacts sensitive data and routes requests to OpenAI and Anthropic with automatic fallback, caching, and spend controls.',
      details: [
        'Gasha sits between client applications and AI providers. Microsoft Presidio and custom recognizers detect and redact PII before forwarding requests, and Gasha restores placeholders in responses. If the redaction analyzer fails, the gateway blocks the upstream request.',
        'OpenAI and Anthropic support includes automatic provider fallback, retries, and SSE streaming. The gateway uses Redis-backed rate limits, token tracking, monthly spend checks, PostgreSQL concurrency controls, and deterministic, API-key-scoped response caching.',
        'A Next.js admin dashboard shows usage, estimated spend, and provider health. OpenTelemetry traces, Prometheus metrics, and privacy-preserving logs support monitoring. The backend has 68 passing tests covering privacy regressions, failures, concurrency, and streaming, alongside k6 load testing.'
      ],
      coverIcon: FiShield,
      tags: [
        'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js', 'TypeScript',
        'Microsoft Presidio', 'Docker Compose', 'OpenTelemetry', 'Prometheus',
        'pytest', 'k6', 'OpenAI API', 'Anthropic API'
      ],
      github: 'https://github.com/yonathan001/gasha'
    },
    {
      id: 8,
      title: 'Velkap - Investment Platform & Investor Portal',
      description:
        'Dual enterprise fintech systems for a UK investment firm: client-facing Investor Portal and investment management backend powered by C#/.NET and Next.js on Azure with FCA compliance engine, OIDC auth, and automated PII redaction.',
      image: 'assets/images/velkap.png',
      tags: ['C#', '.NET', 'Next.js', 'TypeScript', 'Azure', 'Fintech', 'FCA Compliance'],
      github: '#',
      demo: 'https://velkap.com/',
      year: '2026'
    },
    {
      id: 1,
      title: 'RAG AI Platform & Conversational Bot',
      description:
        'Production dual-mode RAG platform: public conversational survey collector embedded in Qualtrics surveys via custom HTML/JS, and private document Q&A grounded with MongoDB Vector Search (HNSW) and containerized on AWS.',
      image: 'assets/images/rag.png',
      tags: ['Python', 'Flask', 'RAG', 'MongoDB Vector Search', 'HNSW', 'AWS', 'Docker'],
      github: 'https://github.com/akilocorp/rag_platform',
      demo: 'https://app.bitterlylab.com',
      year: '2025'
    },
    {
      id: 2,
      title: 'BEGO Healthcare - AI-Powered EMR',
      description:
        'AI-powered EMR and clinic operations system replacing paper workflows with digital patient records, clinical analytics, and doctor-facing AI assistant. Deployed across 5 clinics and 4,000+ patients at 99% uptime; EAII Startup Incubation.',
      image: 'assets/images/cms.png',
      tags: ['React', 'Flask', 'Docker', 'PM2', 'VPS', 'PostgreSQL', 'AI/ML'],
      github: '#',
      demo: 'https://bego.et',
      year: '2025 – Present'
    },
    {
      id: 3,
      title: 'EtPay-Rent - Property & Payment Platform',
      description:
        'Full-stack real estate and rent collection platform featuring automated billing, fault-tolerant Chapa and Telebirr digital payment workflows, and high-throughput query optimizations.',
      image: 'assets/images/epr.png',
      tags: ['React', 'Java Spring Boot', 'PostgreSQL', 'Chapa', 'Telebirr', 'Payment APIs'],
      github: '#',
      demo: 'https://www.etpayrent.com/',
      year: '2025'
    },
    {
      id: 4,
      title: 'Chapa Payment Gateway Integration',
      description:
        'Modular payment processing engine for Chapa featuring automated webhook handling, transaction reconciliation, and idempotent payment verification.',
      image: 'assets/images/chapa.png',
      tags: ['Laravel', 'MySQL', 'Chapa API', 'REST API', 'Webhooks'],
      github: 'https://github.com/yonathan001/Chapa_Payment_Laravel',
      demo: '#',
      year: '2024'
    },
    {
      id: 5,
      title: 'Better Auth - OAuth 2.0 & Session Service',
      description:
        'Production authentication architecture built with Better Auth and Next.js, implementing multi-provider OAuth 2.0 login, cryptographically signed session management, and Prisma ORM integration.',
      image: 'assets/images/ba.png',
      tags: ['Better Auth', 'Next.js', 'OAuth 2.0', 'Prisma', 'Node.js'],
      github: 'https://github.com/yonathan001/ecom-node',
      demo: '',
      year: '2025'
    },
    {
      id: 6,
      title: 'EmployTrack - HR Management System',
      description:
        'Full-stack HR management platform featuring multi-tenant isolation, role-based access control (RBAC), biometric attendance, and leave management.',
      image: 'assets/images/et.png',
      tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Docker', 'TypeScript'],
      github: 'https://github.com/yonathan001/EmployTrack',
      demo: '#',
      year: '2026'
    },
    {
      id: 7,
      title: 'AI-Driven Microfinance Credit Platform',
      description:
        'Machine learning-assisted credit appraisal system evaluating borrower creditworthiness using digital behavioral signals and verified identity data.',
      image: 'assets/images/mf.png',
      tags: ['Python', 'Flask', 'React', 'Machine Learning', 'JWT'],
      github: 'https://github.com/mckienzie7/MicroFinance-Solution',
      demo: 'https://addismicrofinance.tech/',
      year: '2025'
    },
  ]

  return (
    <section id="projects" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-5">
            <div className="p-3 rounded-xl bg-white">
              <FiCode className="text-black text-xl" />
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Featured Projects
            </h2>
          </div>
          <p className="text-white/60 max-w-2xl mx-auto">
            Selected works focused on performance, scalability, and real-world impact
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

const ProjectCard = ({ project }) => {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef(null)
  const CoverIcon = project.coverIcon
  const visibleTags = project.details ? project.tags.slice(0, 6) : project.tags

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={cardRef}
      className={`group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 hover:shadow-2xl hover:shadow-white/5 hover:-translate-y-1 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-white/5">
        {CoverIcon ? (
          <div className="grid h-full place-items-center bg-gradient-to-br from-white/20 to-white/5 transition-transform duration-500 group-hover:scale-105">
            <CoverIcon aria-hidden="true" className="h-20 w-20 text-white/70" />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
          />
        )}
        <div className="absolute inset-0 bg-black/50" />

        {/* Overlay actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all duration-300">
          {project.github && project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:scale-110 transition-all duration-200"
            >
              <FiGithub />
            </a>
          )}
          {project.demo && project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.title}`}
              className="p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:scale-110 transition-all duration-200"
            >
              <FiExternalLink />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-medium tracking-tight">
            {project.title}
          </h3>
          {project.year && <span className="text-xs text-white/50">{project.year}</span>}
        </div>

        {project.category && <p className="mb-2 text-xs text-white/60">{project.category}</p>}

        <p className="text-sm text-white/70 leading-relaxed mb-5">
          {project.description}
        </p>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {visibleTags.map(tag => (
            <span
              key={tag}
              className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-white/80"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.details && (
          <details className="mb-4">
            <summary className="cursor-pointer rounded-sm text-sm text-white/80 underline underline-offset-4 hover:text-white">
              Read more
            </summary>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/70">
              {project.details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              <p><strong className="text-white">Technology stack</strong> {project.tags.join(', ')}.</p>
            </div>
          </details>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          {project.github && project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 py-2 text-sm transition-all duration-200"
            >
              <FiGithub /> Code
            </a>
          )}
          {project.demo && project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 py-2 text-sm transition-all duration-200"
            >
              Demo <FiExternalLink />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default Projects
