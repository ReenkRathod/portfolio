"use client"
import React from "react"

const experience = [
  {
    role: "Software Development Intern",
    company: "Mamo Technolabs LLP",
    period: "May 2026 — Jul 2026",
    desc: "Engineered an AI-powered Interview Preparation Platform end-to-end (Node.js, Express.js, MongoDB) with dynamic question generation and real-time evaluation, reducing manual review effort by ~40%. Integrated low-latency REST APIs delivering AI feedback in <2 seconds. Collaborated in an Agile team with weekly release cycles and zero critical regressions.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "AI APIs", "REST APIs", "Agile"],
    current: true,
  },
  {
    role: "Team Lead — Hackathon Engineering",
    company: "Caterpillar Hackathon",
    period: "Competitive Hackathon",
    desc: "Spearheaded a multidisciplinary team to design, architect, and pitch a functioning software solution under stringent time constraints. Managed technical milestones, task allocation, and deployment.",
    tags: ["Team Leadership", "Rapid Prototyping", "Full Stack", "System Design"],
    current: false,
  },
  {
    role: "Team Lead — Ideation to Demo",
    company: "Google Developer Group (GDG) Hackathon, Vadodara",
    period: "GDG Vadodara",
    desc: "Led a developer team from conceptual ideation through to a live demonstration, implementing API workflows and responsive UI while facilitating sprint check-ins.",
    tags: ["Leadership", "GDG", "API Integration", "Demo Delivery"],
    current: false,
  },
]

const education = [
  {
    degree: "B.Tech in CSE (Blockchain Technology)",
    school: "Vellore Institute of Technology (VIT)",
    period: "Aug 2023 — May 2027",
    note: "CGPA: 9.01 / 10",
  },
  {
    degree: "Higher Secondary Education (Class XII)",
    school: "Parth School of Science and Competition",
    period: "2023",
    note: "Percentile: 96% · GUJCET 98%ile",
  },
  {
    degree: "Secondary School Education (Class X)",
    school: "Rosary High School",
    period: "2021",
    note: "Percentile: 95.96%",
  },
]

const achievements = [
  "🎖️ IBM Blockchain Specialization: 97.90% (Hyperledger Fabric, Solidity)",
  "💡 200+ LeetCode problems solved across Data Structures & Algorithms",
  "🎯 JEE Advanced Qualified (Top 2.5% nationwide) · VITEEE AIR 3780",
  "📊 GUJCET 98th Percentile · 9.01 CGPA at VIT",
  "🏆 Team Lead across Caterpillar & GDG Vadodara Hackathons",
]

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <div className="section-tag">Career & Academia</div>
        <h2 className="section-heading">Experience & <span className="accent">Education</span></h2>
        <p className="section-sub">
          My engineering journey — industry software internship, hackathon leadership, and rigorous academic credentials.
        </p>

        <div className="experience__layout">
          {/* Work Timeline */}
          <div className="experience__col">
            <h3 className="experience__col-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-accent)" strokeWidth="2.2">
                <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              </svg>
              Work & Leadership
            </h3>
            <div className="timeline">
              {experience.map((e, i) => (
                <div key={i} className={`timeline__item${e.current ? " timeline__item--current" : ""}`}>
                  <div className="timeline__dot" />
                  <div className="timeline__body">
                    <div className="timeline__meta">
                      <span className="timeline__period">{e.period}</span>
                      {e.current && <span className="timeline__badge">Internship</span>}
                    </div>
                    <h4 className="timeline__role">{e.role}</h4>
                    <p className="timeline__company">{e.company}</p>
                    <p className="timeline__desc">{e.desc}</p>
                    <div className="timeline__tags">
                      {e.tags.map((t) => <span key={t} className="tag tag--sm">{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="experience__col">
            <h3 className="experience__col-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-accent)" strokeWidth="2.2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              Education
            </h3>
            <div className="timeline">
              {education.map((e, i) => (
                <div key={i} className="timeline__item">
                  <div className="timeline__dot" />
                  <div className="timeline__body">
                    <span className="timeline__period">{e.period}</span>
                    <h4 className="timeline__role">{e.degree}</h4>
                    <p className="timeline__company">{e.school}</p>
                    <span className="tag tag--sm">{e.note}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="experience__achievements">
              <h3 className="experience__col-title" style={{ marginTop: "2.5rem" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-accent)" strokeWidth="2.2">
                  <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                </svg>
                Certifications & Achievements
              </h3>
              {achievements.map((a) => (
                <p key={a} className="experience__achievement">{a}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
