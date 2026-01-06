import React from 'react'
import { motion } from 'framer-motion'
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      title: 'Software Development Intern',
      company: 'Octanet Service Pvt. Ltd.',
      period: 'Apr 2024 – May 2024',
      description: 'Built an online To-Do List app using React.js, allowing users to manage tasks efficiently through a user-friendly interface.',
      achievements: [
        'Built a To-Do List App using React',
        'Created user-friendly dashboard',
        'Implemented task creation, update & management',
        'Improved productivity workflow'
      ],
      icon: <FaBriefcase />
    }
  ]

  return (
    <section id="experience" className="experience">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">💼 Experience</h2>
        <p className="section-subtitle">
          My professional journey and contributions
        </p>
      </motion.div>

      <div className="experience-container">
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-marker">
                <div className="marker-icon">{exp.icon}</div>
                <div className="timeline-line"></div>
              </div>
              <div className="timeline-content">
                <div className="experience-card">
                  <div className="experience-header">
                    <div>
                      <h3>{exp.title}</h3>
                      <h4 className="company-name">{exp.company}</h4>
                    </div>
                    <div className="experience-period">
                      <FaCalendarAlt />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <p className="experience-description">{exp.description}</p>
                  <div className="experience-achievements">
                    <h5>Key Achievements:</h5>
                    <ul>
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>
                          <FaCheckCircle className="check-icon" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

