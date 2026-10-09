"use client"
import React, { useState, useEffect, useRef } from "react"

const categories = [
  {
    name: "Languages",
    skills: [
      { name: "TypeScript / JavaScript", level: 94 },
      { name: "Java", level: 90 },
      { name: "SQL (PostgreSQL / MySQL)", level: 92 },
      { name: "Python / C++", level: 86 },
      { name: "Solidity", level: 84 },
    ],
  },
  {
    name: "Backend & APIs",
    skills: [
      { name: "Node.js & Express.js", level: 92 },
      { name: "RESTful APIs & GraphQL", level: 90 },
      { name: "Prisma ORM & Schema Design", level: 92 },
      { name: "PostgreSQL & Redis Caching", level: 88 },
      { name: "MongoDB & Data Modeling", level: 85 },
    ],
  },
  {
    name: "Frontend & UI",
    skills: [
      { name: "React 19 & Next.js", level: 92 },
      { name: "Tailwind CSS & Modern CSS3", level: 94 },
      { name: "HTML5 Canvas, SVG & DOM", level: 90 },
      { name: "Client State & Undo/Redo", level: 88 },
    ],
  },
  {
    name: "Blockchain & AI",
    skills: [
      { name: "Hyperledger Fabric (Enterprise)", level: 88 },
      { name: "Ethereum & Smart Contracts", level: 86 },
      { name: "Gemini API & LLM Integrations", level: 92 },
      { name: "Prompt Engineering & n8n Workflows", level: 90 },
    ],
  },
  {
    name: "DevOps & Tools",
    skills: [
      { name: "Git & GitHub Actions CI", level: 95 },
      { name: "Docker Containerization", level: 82 },
      { name: "Jest & Supertest (TDD)", level: 84 },
      { name: "Cloudflare Workers & Edge", level: 80 },
    ],
  },
]

function Bar({ level, active }: { level: number; active: boolean }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!active) { setWidth(0); return }
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(level); obs.disconnect() }
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [level, active])

  return (
    <div ref={ref} className="skill-bar__track">
      <div className="skill-bar__fill" style={{ width: width + "%" }} />
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState(0)

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-tag">Technical Toolkit</div>
        <h2 className="section-heading">Skills & <span className="accent">Expertise</span></h2>
        <p className="section-sub">
          A verified breakdown of my core technical competencies — from enterprise backend architecture and relational modeling to blockchain protocols and AI integration.
        </p>

        <div className="skills__tabs">
          {categories.map((c, i) => (
            <button
              key={c.name}
              className={`skills__tab${active === i ? " is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="skills__grid">
          {categories[active].skills.map((s) => (
            <div key={s.name} className="skill-card">
              <div className="skill-card__header">
                <span className="skill-card__name">{s.name}</span>
                <span className="skill-card__pct">{s.level}%</span>
              </div>
              <Bar level={s.level} active />
            </div>
          ))}
        </div>

        <div className="skills__bubbles">
          {[
            "Java",
            "TypeScript",
            "React 19",
            "Node.js",
            "PostgreSQL",
            "Prisma ORM",
            "Solidity",
            "Hyperledger Fabric",
            "Gemini API",
            "Redis",
            "MongoDB",
            "Docker",
            "GitHub Actions",
            "Jest",
            "REST APIs",
            "Role-Based Access",
          ].map((t) => (
            <span key={t} className="bubble">{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
