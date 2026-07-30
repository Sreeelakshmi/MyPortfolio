import { motion } from 'framer-motion'
import { skills } from '../../data/siteData'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="bg-glow" />
      <div className="container">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
        >
          Skills
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.05 }}
        >
          Tools I'm learning to build with
        </motion.h2>
        <p className="section-subtitle">
          A growing toolkit spanning AI/ML, web development, and the languages and tools that connect them.
        </p>

        <div className="skills__grid">
          {skills.categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              className="skills__card glass-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
            >
              <h3 className="skills__card-title">{cat.title}</h3>
              <div className="skills__chips">
                {cat.items.map((item) => (
                  <span key={item} className="tag skills__chip">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
