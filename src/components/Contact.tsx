"use client"
import React, { useState, useRef, FormEvent } from "react"
import emailjs from "@emailjs/browser"

// ── EmailJS credentials ──────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = "service_14ayydh"
const EMAILJS_TEMPLATE_ID = "template_8x6hdjw"
const EMAILJS_PUBLIC_KEY  = "SqqGXBLH2e778V8f4"
// ─────────────────────────────────────────────────────────────────────────────

type Status = "idle" | "sending" | "success" | "error"

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/ReenkRathod",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/reenk-rathod-a91496294",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [form, setForm] = useState({ from_name: "", reply_to: "", message: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.from_name || !form.reply_to || !form.message) return
    setStatus("sending")

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      setStatus("success")
      setForm({ from_name: "", reply_to: "", message: "" })
      setTimeout(() => setStatus("idle"), 5000)
    } catch (err) {
      console.error("EmailJS error:", err)
      setStatus("error")
      setTimeout(() => setStatus("idle"), 5000)
    }
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-tag">Get In Touch</div>
        <h2 className="section-heading">Let&apos;s <span className="accent">Connect</span></h2>
        <p className="section-sub">
          Looking for a Full Stack Engineer, Blockchain developer, or intern who delivers? Let&apos;s talk!
        </p>

        <div className="contact__layout">
          {/* Info */}
          <div className="contact__info">
            <div className="contact__info-card">
              <div className="contact__info-item">
                <span className="contact__info-icon">📍</span>
                <div>
                  <p className="contact__info-label">Location</p>
                  <p className="contact__info-val">Vadodara, Gujarat, India</p>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">📧</span>
                <div>
                  <p className="contact__info-label">Email</p>
                  <a href="mailto:reenkrathod198@gmail.com" className="contact__info-val contact__email">
                    reenkrathod198@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">📞</span>
                <div>
                  <p className="contact__info-label">Phone</p>
                  <a href="tel:+919510769343" className="contact__info-val contact__email">
                    +91 9510769343
                  </a>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__info-icon">💼</span>
                <div>
                  <p className="contact__info-label">Status</p>
                  <p className="contact__info-val">
                    <span className="contact__avail-dot" />
                    Open to Full-time, Internships & Collabs
                  </p>
                </div>
              </div>
            </div>

            <div className="contact__socials">
              <p className="contact__socials-label">Connect with me</p>
              <div className="contact__socials-row">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="contact__social-btn" aria-label={s.label}>
                    {s.icon}
                    <span>{s.label}</span>
                  </a>
                ))}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Reenk_Rathod_Resume.pdf"
                  className="contact__social-btn"
                  aria-label="Download Resume"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} className="contact__form" onSubmit={handleSubmit} id="contact-form">
            <div className="form-group">
              <label className="form-label" htmlFor="from_name">Your Name</label>
              <input
                id="from_name"
                name="from_name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={form.from_name}
                onChange={handleChange}
                required
                disabled={status === "sending"}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reply_to">Email Address</label>
              <input
                id="reply_to"
                name="reply_to"
                type="email"
                className="form-input"
                placeholder="your.email@example.com"
                value={form.reply_to}
                onChange={handleChange}
                required
                disabled={status === "sending"}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-input form-textarea"
                placeholder="Tell me about your project, opportunities, or just say hi..."
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                disabled={status === "sending"}
              />
            </div>

            <button
              type="submit"
              id="contact-submit"
              className={`btn btn--primary contact__submit${status === "sending" ? " is-sending" : ""}`}
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <><span className="spinner" />Sending…</>
              ) : status === "success" ? (
                <>✅ Message Sent!</>
              ) : status === "error" ? (
                <>❌ Failed — Try Again</>
              ) : (
                <>
                  Send Message
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" />
                  </svg>
                </>
              )}
            </button>

            {status === "success" && (
              <p className="contact__toast contact__toast--success">
                🎉 Thanks! Your message was sent directly to Reenk. I&apos;ll reply shortly.
              </p>
            )}
            {status === "error" && (
              <p className="contact__toast contact__toast--error">
                Something went wrong. Please try again or email me directly at reenkrathod198@gmail.com
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
