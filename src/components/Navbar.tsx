"use client"
import React, { useState, useEffect } from "react"

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    links.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`} id="navbar">
      <div className="navbar__inner">
        <a className="navbar__logo" href="#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="navbar__logo-dot" />
          Reenk Rathod
        </a>

        <ul className="navbar__links">
          {links.map((l) => (
            <li key={l.href}>
              <button
                className={`navbar__link${active === l.href ? " navbar__link--active" : ""}`}
                onClick={() => scrollTo(l.href)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <a
            className="navbar__resume-btn"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Reenk_Rathod_Resume.pdf"
            style={{
              padding: "0.45rem 1rem",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "var(--c-accent)",
              border: "1px solid var(--c-accent)",
              borderRadius: "9999px",
              transition: "all 0.2s ease",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Resume
          </a>

          <a className="navbar__cta" href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact") }}>
            Hire Me
          </a>
        </div>

        <button
          className={`navbar__burger${open ? " is-open" : ""}`}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <div className="navbar__mobile">
          {links.map((l) => (
            <button key={l.href} className="navbar__mobile-link" onClick={() => scrollTo(l.href)}>
              {l.label}
            </button>
          ))}
          <a
            className="navbar__mobile-link"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Reenk_Rathod_Resume.pdf"
            style={{ color: "var(--c-accent)", fontWeight: 700 }}
          >
            📄 Download Resume
          </a>
          <a className="navbar__cta navbar__cta--mobile" href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact") }}>
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
