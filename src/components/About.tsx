"use client"
import React, { useEffect, useRef, useState } from "react"

const stats = [
  { value: 9, suffix: ".01 CGPA", label: "VIT Academic Record" },
  { value: 200, suffix: "+", label: "LeetCode Solved" },
  { value: 98, suffix: "%ile", label: "GUJCET Percentile" },
  { value: 97, suffix: ".9%", label: "IBM Blockchain Score" },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      let start = 0
      const step = () => {
        start += Math.ceil(value / 30)
        if (start >= value) { setCount(value); return }
        setCount(start)
        requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])
  return <span ref={ref}>{count}{suffix}</span>
}

export default function About() {
  const [photoError, setPhotoError] = useState(false)

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-tag">About Me</div>
        <div className="about__grid">
          <div className="about__portrait">
            <div className="about__portrait-frame">
              {!photoError ? (
                <div className="about__photo-wrapper">
                  <img
                    src="/profile.png"
                    alt="Reenk Rathod"
                    className="about__photo"
                    onError={() => setPhotoError(true)}
                  />
                </div>
              ) : (
                <svg viewBox="0 0 340 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="about__svg">
                  {/* Stylised ink portrait silhouette */}
                  <rect x="0" y="0" width="340" height="420" rx="24" fill="var(--c-surface)" />
                  <circle cx="170" cy="130" r="72" fill="var(--c-accent)" opacity="0.12" />
                  <circle cx="170" cy="125" r="55" fill="var(--c-accent)" opacity="0.2" />
                  {/* Head */}
                  <ellipse cx="170" cy="118" rx="42" ry="50" fill="var(--c-ink)" opacity="0.85" />
                  {/* Body */}
                  <path d="M100 280 C110 230 140 210 170 208 C200 210 230 230 240 280 L255 380 L85 380 Z" fill="var(--c-ink)" opacity="0.85" />
                  {/* Collar */}
                  <path d="M148 208 L170 240 L192 208" fill="var(--c-accent)" />
                  {/* Glasses */}
                  <rect x="145" y="110" width="25" height="18" rx="4" fill="none" stroke="var(--c-paper)" strokeWidth="3" />
                  <rect x="175" y="110" width="25" height="18" rx="4" fill="none" stroke="var(--c-paper)" strokeWidth="3" />
                  <path d="M170 119 L175 119" stroke="var(--c-paper)" strokeWidth="2" />
                  {/* Sparkle */}
                  <circle cx="278" cy="60" r="6" fill="var(--c-accent)" />
                  <circle cx="60" cy="340" r="4" fill="var(--c-accent)" opacity="0.5" />
                  <text x="170" y="406" textAnchor="middle" fontSize="13" fill="var(--c-accent)" fontFamily="monospace" letterSpacing="3">REENK RATHOD</text>
                </svg>
              )}
              <div className="about__portrait-badge">
                <span>👋</span>
                <span>Open to Work</span>
              </div>
            </div>
          </div>

          <div className="about__content">
            <h2 className="about__heading">
              Full Stack Developer<br />
              <span className="accent">& Blockchain Specialist</span>
            </h2>
            <p className="about__bio">
              Hey! I&apos;m <strong>Reenk Rathod</strong> — a Computer Science Engineering student at <strong>Vellore Institute of Technology (VIT, 9.01 CGPA)</strong> and software developer with industry internship experience at Mamo Technolabs.
            </p>
            <p className="about__bio">
              I build scalable, workflow-driven business applications using <strong>TypeScript, React 19, Node.js, Express, PostgreSQL (Prisma), Redis</strong>, and relational databases. Additionally, I specialize in <strong>Blockchain Technology (Solidity, Hyperledger Fabric)</strong> and integrating intelligent <strong>AI workflows (Gemini API, LLMs)</strong>.
            </p>
            <div className="about__tags">
              {[
                "React 19",
                "TypeScript",
                "Node.js",
                "PostgreSQL",
                "Prisma ORM",
                "Blockchain",
                "Gemini AI",
                "Docker",
                "Agile & Scrum",
              ].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="about__stats">
              {stats.map((s) => (
                <div key={s.label} className="about__stat">
                  <span className="about__stat-val">
                    <Counter value={s.value} suffix={s.suffix} />
                  </span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Reenk_Rathod_Resume.pdf"
                className="btn btn--primary"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download Resume (PDF)
              </a>
              <a href="#contact" className="btn btn--outline">
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
