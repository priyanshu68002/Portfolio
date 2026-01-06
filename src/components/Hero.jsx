import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaDownload, FaArrowDown } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const textRef = useRef(null)

  useEffect(() => {
    const text = textRef.current
    if (text) {
      const letters = text.textContent.split('')
      text.textContent = ''
      letters.forEach((letter, index) => {
        const span = document.createElement('span')
        span.textContent = letter === ' ' ? '\u00A0' : letter
        span.style.animationDelay = `${index * 0.05}s`
        text.appendChild(span)
      })
    }
  }, [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="hero-greeting"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            👋 Hi, I'm
          </motion.div>

          <h1 className="hero-name" ref={textRef}>
            Priyanshu Singh
          </h1>

          <motion.div
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <span className="title-icon">🚀</span>
            <span className="title-text">
              Full Stack Developer | React | Java | DSA | MySQL
            </span>
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Passionate Software Developer skilled in building full-stack web applications.
            Strong foundation in DSA, OOP, DBMS with real-world product development experience.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <motion.a
              href="https://github.com/priyanshu68002"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub /> GitHub
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/priyanshu-singh-827330192/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <FaLinkedin /> LinkedIn
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="stat-item">
              <div className="stat-number">2+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Internship</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">30+</div>
              <div className="stat-label">Team Members Led</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="floating-card">
            <div className="card-content">
              <div className="code-snippet">
                <div className="code-line">
                  <span className="code-keyword">const</span>{' '}
                  <span className="code-variable">developer</span> = {'{'}
                </div>
                <div className="code-line indent">
                  <span className="code-property">name</span>: <span className="code-string">'Priyanshu'</span>,
                </div>
                <div className="code-line indent">
                  <span className="code-property">role</span>: <span className="code-string">'Full Stack Dev'</span>,
                </div>
                <div className="code-line indent">
                  <span className="code-property">skills</span>: [<span className="code-string">'React'</span>, <span className="code-string">'Java'</span>, <span className="code-string">'MySQL'</span>]
                </div>
                <div className="code-line">{'}'}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToAbout}
      >
        <FaArrowDown />
      </motion.div>
    </section>
  )
}

export default Hero

