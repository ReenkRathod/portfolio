"use client"
import React, { useState } from "react"

const projects = [
  {
    title: "HealthCore – Healthcare Management Platform",
    category: "Full Stack",
    desc: "End-to-end appointment and follow-up workflow for Patients, Doctors, and Admins with role-based access, AI visit summaries, medication reminders, and Google Calendar sync. Relational PostgreSQL schema with Redis caching, Helmet security, and Zod validation.",
    tags: ["React", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker"],
    link: "https://github.com/ReenkRathod",
    accent: "#e5262c",
    year: "Nov 2025",
  },
  {
    title: "ER Architect – AI-Assisted ER Diagram Builder",
    category: "AI & Tools",
    desc: "Zero-dependency, browser-native ER diagram builder featuring an interactive canvas with pan, zoom, grid-snapping, drag-and-drop entity modeling, and high-quality PNG export. Generates auto-arranged schemas from natural language via n8n cloud webhooks and Gemini API.",
    tags: ["HTML5 Canvas", "SVG", "CSS3", "Vanilla JS", "n8n Webhooks", "Gemini API", "Undo/Redo"],
    link: "https://github.com/ReenkRathod",
    accent: "#0891b2",
    year: "Oct 2025",
  },
  {
    title: "Dispatch & Field Resource Operations Scheduler",
    category: "Full Stack",
    desc: "Field-service scheduling application matching technicians to work orders by skill certification, service zone, and availability. PostgreSQL junction model with transactional validation preventing conflicts, automated iCal invites, and React dispatcher console.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "REST APIs", "iCalendar", "Audit Trail"],
    link: "https://github.com/ReenkRathod",
    accent: "#7c3aed",
    year: "Dec 2025",
  },
  {
    title: "AI Interview Preparation Platform",
    category: "AI & Tools",
    desc: "Built during internship at Mamo Technolabs. End-to-end platform featuring dynamic question generation and real-time response evaluation under 2 seconds, cutting manual review effort by 40% and improving completion rates by 25%.",
    tags: ["React", "Node.js", "Express", "MongoDB", "AI APIs", "REST APIs", "Agile"],
    link: "https://github.com/ReenkRathod",
    accent: "#059669",
    year: "2026",
  },
  {
    title: "Enterprise Blockchain & Smart Contracts",
    category: "Blockchain",
    desc: "Architected enterprise decentralized workflows with Hyperledger Fabric and Solidity smart contracts on Ethereum. Verified with 97.90% grade in the IBM Blockchain Specialization.",
    tags: ["Solidity", "Hyperledger Fabric", "Smart Contracts", "Ethereum", "DApps"],
    link: "https://github.com/ReenkRathod",
    accent: "#d97706",
    year: "2025",
  },
]

const filters = ["All", "Full Stack", "AI & Tools", "Blockchain"]

export default function Projects() {
  const [active, setActive] = useState("All")
  const [hovered, setHovered] = useState<number | null>(null)

  const visible = active === "All" ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-tag">Featured Work</div>
        <h2 className="section-heading">Featured <span className="accent">Projects</span></h2>
        <p className="section-sub">
          A showcase of engineered systems — including enterprise database scheduling, browser-native AI diagramming tools, and healthcare platforms.
        </p>

        <div className="projects__filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn${active === f ? " is-active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {visible.map((p, i) => (
            <article
              key={p.title}
              className={`project-card${hovered === i ? " is-hovered" : ""}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ "--card-accent": p.accent } as React.CSSProperties}
            >
              <div className="project-card__glow" />
              <div className="project-card__header">
                <span className="project-card__cat">{p.category}</span>
                <span className="project-card__year">{p.year}</span>
              </div>
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.desc}</p>
              <div className="project-card__tags">
                {p.tags.map((t) => <span key={t} className="tag tag--sm">{t}</span>)}
              </div>
              <a href={p.link} className="project-card__link" target="_blank" rel="noopener noreferrer">
                View on GitHub
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
