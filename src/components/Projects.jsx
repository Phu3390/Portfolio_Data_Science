import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { useInViewAnimation, fadeUpVariants } from '../hooks/useInViewAnimation'
import styles from './Projects.module.css'

const Projects = () => {
  const { ref, isInView } = useInViewAnimation({ once: true })

  const project = {
    title: 'House Price Prediction Model',
    subtitle: 'Batdongsan.vn Dataset',
    description: 'ML-based prediction system for real estate pricing with comprehensive data analysis',
    highlights: [
      'Data cleaning, preprocessing, and feature engineering from real estate dataset',
      'Dataset features: location, area, rooms, property type, age, and price',
      'Primary model: XGBoost with ensemble techniques',
      'Evaluation metrics: RMSE, MAE, R², cross-validation, and residual analysis',
      'Power BI dashboard: geographic heatmaps, market trends, price distributions',
      'Interactive Streamlit app for single/batch predictions and data visualization',
      'Future improvements: SHAP explainability, geospatial enrichment, cloud deployment'
    ],
    technologies: [
      'Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost',
      'Power BI', 'Streamlit', 'Matplotlib', 'Seaborn'
    ],
    github: 'https://github.com/Phu3390/House_Price_Analysis_and_Prediction',
    link: 'https://github.com/Phu3390/House_Price_Analysis_and_Prediction'
  }

  const techColors = ['green', 'cyan', 'purple']

  const getTechColor = (index) => {
    return techColors[index % techColors.length]
  }

  const techColorClass = {
    green: styles.techGreen,
    cyan: styles.techCyan,
    purple: styles.techPurple
  }

  return (
    <section ref={ref} id="projects" className={styles.projects}>
      <div className={styles.container}>
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUpVariants}
        >
          <div className={styles.label}>// 03</div>
          <h2 className={styles.title}>Featured Project</h2>
        </motion.div>

        <motion.div
          className={styles.projectCard}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          whileHover={{ y: -4 }}
        >
          {/* Header */}
          <div className={styles.header}>
            <div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectSubtitle}>{project.subtitle}</p>
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubLink}
            >
              <FiGithub size={24} />
            </a>
          </div>

          {/* Description */}
          <p className={styles.description}>{project.description}</p>

          {/* Highlights */}
          <div className={styles.highlights}>
            {project.highlights.map((highlight, idx) => (
              <div key={idx} className={styles.highlight}>
                <span className={styles.bullet}>▸</span>
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className={styles.technologies}>
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className={`${styles.tech} ${techColorClass[getTechColor(idx)]}`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FiGithub size={16} />
              View on GitHub
            </a>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FiExternalLink size={16} />
              Learn More
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
