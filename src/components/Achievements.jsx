import React from 'react'
import { motion } from 'framer-motion'
import { FaTrophy, FaUsers, FaMedal } from 'react-icons/fa'
import './Achievements.css'

const Achievements = () => {
  const achievements = [
    {
      title: 'Core Member of College Sports Club',
      description: 'Led a team of 30+ volunteers as the Core Member of the College Sports Club',
      icon: <FaUsers />,
      color: '#667eea'
    },
    {
      title: 'Inter-College Sports Event',
      description: 'Organized an Inter-College Sports event with 200+ participants',
      icon: <FaMedal />,
      color: '#764ba2'
    },
    {
      title: 'Team Leadership',
      description: 'Successfully led and managed a team of 30+ volunteers',
      icon: <FaTrophy />,
      color: '#f093fb'
    }
  ]

  return (
    <section id="achievements" className="achievements">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">🏆 Achievements</h2>
        <p className="section-subtitle">
          Highlights of my accomplishments and leadership
        </p>
      </motion.div>

      <div className="achievements-container">
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="achievement-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: 2 }}
              style={{ '--achievement-color': achievement.color }}
            >
              <div className="achievement-icon-wrapper">
                <div className="achievement-icon" style={{ color: achievement.color }}>
                  {achievement.icon}
                </div>
              </div>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              <div className="achievement-glow" style={{ background: achievement.color }}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements

