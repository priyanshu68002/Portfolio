import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaDatabase, FaTools, FaBrain } from 'react-icons/fa'
import './About.css'

const About = () => {
  const skills = [
    {
      category: 'Programming',
      icon: <FaCode />,
      items: ['Java', 'JavaScript'],
      color: '#667eea'
    },
    {
      category: 'Frontend',
      icon: <FaCode />,
      items: ['HTML', 'CSS', 'Tailwind CSS', 'React.js'],
      color: '#764ba2'
    },
    {
      category: 'Backend',
      icon: <FaBrain />,
      items: ['Node.js', 'Express.js'],
      color: '#f093fb'
    },
    {
      category: 'Database',
      icon: <FaDatabase />,
      items: ['MySQL', 'MongoDB'],
      color: '#4facfe'
    },
    {
      category: 'Tools',
      icon: <FaTools />,
      items: ['VS Code', 'Postman', 'Git & GitHub'],
      color: '#00f2fe'
    }
  ]

  const academics = ['DSA', 'OOPs', 'DBMS', 'Operating System']

  return (
    <section id="about" className="about">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">🧑‍💻 About Me</h2>
        <p className="section-subtitle">
          Passionate Software Developer with a strong foundation in modern technologies
        </p>
      </motion.div>

      <div className="about-content">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="about-card">
            <h3>Who I Am</h3>
            <p>
              I'm a passionate <strong>Software Developer</strong> skilled in building 
              full-stack web applications using JavaScript, ReactJS, ExpressJS, and MySQL. 
              I have a strong foundation in <strong>DSA, OOP, DBMS, and Operating Systems</strong>, 
              with real-world internship experience in product development.
            </p>
            <p>
              I love creating scalable and maintainable code, and I'm always eager to learn 
              new technologies and contribute to innovative teams.
            </p>
          </div>

          <div className="about-card">
            <h3>Academic Foundation</h3>
            <div className="academics-grid">
              {academics.map((subject, index) => (
                <motion.div
                  key={index}
                  className="academic-badge"
                  whileHover={{ scale: 1.1, y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {subject}
                  </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="skills-container"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="skills-title">🛠️ Tech Stack</h3>
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <div className="skill-header" style={{ borderLeftColor: skill.color }}>
                <span className="skill-icon" style={{ color: skill.color }}>
                  {skill.icon}
                </span>
                <h4>{skill.category}</h4>
              </div>
              <div className="skill-items">
                {skill.items.map((item, itemIndex) => (
                  <motion.span
                    key={itemIndex}
                    className="skill-item"
                    whileHover={{ scale: 1.1, y: -3 }}
                    style={{ '--skill-color': skill.color }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About

