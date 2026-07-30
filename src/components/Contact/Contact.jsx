import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiTarget } from 'react-icons/fi'
import { profile, futureGoals } from '../../data/siteData'
import './Contact.css'

const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  instagram: FiInstagram,
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sent

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
        >
          Contact
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.05 }}
        >
          Let's build something together
        </motion.h2>
        <p className="section-subtitle">
          Open to internships, collaborations, hackathon teams, or just talking AI &amp; ML.
        </p>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact__info-card glass-card">
              <FiMail className="contact__info-icon" />
              <div>
                <span className="contact__info-label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>
            <div className="contact__info-card glass-card">
              <FiPhone className="contact__info-icon" />
              <div>
                <span className="contact__info-label">Phone</span>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </div>
            </div>
            <div className="contact__info-card glass-card">
              <FiMapPin className="contact__info-icon" />
              <div>
                <span className="contact__info-label">Location</span>
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="contact__socials">
              {Object.entries(profile.socials).map(([key, url]) => {
                const Icon = SOCIAL_ICONS[key]
                if (!Icon) return null
                return (
                  <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key} className="hero__social-link">
                    <Icon />
                  </a>
                )
              })}
            </div>

            <div className="contact__goals glass-card">
              <h3><FiTarget /> What's next for me</h3>
              <ul>
                {futureGoals.map((goal, i) => (
                  <li key={i}>{goal}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <label>
              Name
              <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell me a bit about what you have in mind..." />
            </label>
            <button type="submit" className="btn btn-primary contact__submit">
              <FiSend /> {status === 'sent' ? 'Opening your mail app...' : 'Send Message'}
            </button>
            <p className="contact__form-note">This opens your email client — no data is stored or sent anywhere else.</p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
