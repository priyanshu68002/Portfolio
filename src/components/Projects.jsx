import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaCode, FaStar, FaEye } from 'react-icons/fa'
import axios from 'axios'
import './Projects.css'

const Projects = () => {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await axios.get('https://api.github.com/users/priyanshu68002/repos', {
          params: {
            sort: 'updated',
            per_page: 10
          }
        })
        setRepos(response.data)
      } catch (error) {
        console.error('Error fetching repos:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchRepos()
  }, [])

  const featuredProjects = [
    {
      title: 'Car Rental System',
      description: 'CLI-based application using Object-Oriented Programming concepts to manage user accounts, car inventories, and rental bookings efficiently.',
      tech: ['Java', 'OOPs'],
      features: [
        'User account management',
        'Car inventory management',
        'Booking system',
        'Inheritance, Polymorphism, Abstraction, Encapsulation'
      ],
      github: 'https://github.com/priyanshu68002',
      color: '#667eea'
    },
    {
      title: 'ShopApp - E-Commerce Website',
      description: 'Fully responsive e-commerce platform with product catalog, shopping cart, and dynamic routing.',
      tech: ['React', 'Tailwind CSS', 'JavaScript'],
      features: [
        'Product catalog',
        'Shopping cart',
        'Product detail pages',
        'React Router navigation',
        'Fully responsive UI',
        'Component-based architecture'
      ],
      github: 'https://github.com/priyanshu68002',
      color: '#764ba2'
    }
  ]

  return (
    <section id="projects" className="projects">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">🚀 Projects</h2>
        <p className="section-subtitle">
          Showcasing my work and contributions to open source
        </p>
      </motion.div>

      <div className="projects-container">
        {/* Featured Projects */}
        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card featured"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              style={{ '--project-color': project.color }}
            >
              <div className="project-header">
                <div className="project-icon">
                  <FaCode />
                </div>
                <div className="project-title-group">
                  <h3>{project.title}</h3>
                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-features">
                <h4>Features:</h4>
                <ul>
                  {project.features.map((feature, i) => (
                    <li key={i}>✔ {feature}</li>
                  ))}
                </ul>
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Repositories */}
        <div className="github-repos">
          <motion.h3
            className="repos-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            📦 GitHub Repositories
          </motion.h3>

          {loading ? (
            <div className="loading">Loading repositories...</div>
          ) : (
            <div className="repos-grid">
              {repos.map((repo, index) => (
                <motion.div
                  key={repo.id}
                  className="repo-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="repo-header">
                    <h4>{repo.name}</h4>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                  <p className="repo-description">
                    {repo.description || 'No description available'}
                  </p>
                  <div className="repo-footer">
                    <div className="repo-stats">
                      <span className="repo-stat">
                        <FaStar /> {repo.stargazers_count}
                      </span>
                      <span className="repo-stat">
                        <FaEye /> {repo.watchers_count}
                      </span>
                    </div>
                    <span className="repo-language">{repo.language || 'N/A'}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Projects

