import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaAward } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'Techno Main Salt Lake',
      location: 'Kolkata',
      period: '2021 – 2025',
      grade: 'CGPA: 7.49',
      icon: <FaGraduationCap />
    },
    {
      degree: 'Class-XII',
      institution: 'Mahabodhi College Nalanda',
      location: 'Nalanda',
      period: '2019 – 2021',
      grade: '69%',
      icon: <FaGraduationCap />
    },
    {
      degree: 'Class-X',
      institution: 'SRPS Nalanda',
      location: 'Nalanda',
      period: '2018 – 2019',
      grade: '73%',
      icon: <FaGraduationCap />
    }
  ]

  return (
    <section id="education" className="education">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">🎓 Education</h2>
        <p className="section-subtitle">
          My academic journey and achievements
        </p>
      </motion.div>

      <div className="education-container">
        <div className="education-grid">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="education-icon">
                {edu.icon}
              </div>
              <div className="education-content">
                <h3>{edu.degree}</h3>
                <div className="education-details">
                  <div className="detail-item">
                    <FaGraduationCap className="detail-icon" />
                    <span>{edu.institution}</span>
                  </div>
                  <div className="detail-item">
                    <FaMapMarkerAlt className="detail-icon" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="detail-item">
                    <FaCalendarAlt className="detail-icon" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="detail-item grade">
                    <FaAward className="detail-icon" />
                    <span>{edu.grade}</span>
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

export default Education

