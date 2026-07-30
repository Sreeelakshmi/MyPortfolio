import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCpu, FiCode, FiAward, FiBookOpen } from 'react-icons/fi'
import { about, profile } from '../../data/siteData'
import './About.css'

function ProfilePhoto() {
  const [errored, setErrored] = useState(false)
  const initials = profile.name.split(' ').map((n) => n[0]).join('')

  return (
    <figure className="about__photo-figure">
      {!errored ? (
        <img
          src="/profile.jpg"
          alt={`${profile.name} profile picture`}
          width={160}
          height={160}
          onError={() => setErrored(true)}
        />
      ) : (
        <div className="about__photo-fallback" aria-hidden="true">{initials}</div>
      )}
    </figure>
  )
}

const ICONS = {
  brain: FiCpu,
  code: FiCode,
  trophy: FiAward,
  book: FiBookOpen,
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <motion.p
          className="section-eyebrow"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.p>
        <motion.h2
          className="section-title"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          {about.heading}
        </motion.h2>

        <div className="about__grid">
          <motion.div
            className="about__text"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ProfilePhoto />
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="about__stats">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="about__stat">
                  <span className="about__stat-value gradient-text">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="about__focus">
            {about.focusAreas.map((item, i) => {
              const Icon = ICONS[item.icon] || FiCpu
              return (
                <motion.div
                  key={item.title}
                  className="about__focus-card glass-card"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="about__focus-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
