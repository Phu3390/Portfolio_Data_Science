import { motion } from 'framer-motion'
import { useInViewAnimation, fadeUpVariants } from '../hooks/useInViewAnimation'
import { useTypewriter } from '../hooks/useTypewriter'
import styles from './About.module.css'

const About = () => {
  const { ref, isInView } = useInViewAnimation({ once: true })

  const aboutText = useTypewriter([
    `{
  "education": {
    "school": "Saigon University (SGU)",
    "major": "Information Technology",
    "specialization": "Information Systems",
    "gpa": "2.54 / 4.0"
  },
  "background": {
    "languages": ["Vietnamese", "English (technical)"],
    "focus": ["Data Analysis", "SQL", "Python", "BI"],
    "approach": "Backend development, database systems, analytical problem-solving"
  },
  "objective": "Seeking Data Analyst/Data Science Internship to transform data into meaningful insights"
}`
  ], 40, 2000)

  return (
    <section ref={ref} id="about" className={styles.about}>
      <div className={styles.container}>
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUpVariants}
        >
          <div className={styles.label}>// 01</div>
          <h2 className={styles.title}>Education & Background</h2>
        </motion.div>

        <motion.div
          className={styles.content}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUpVariants}
          transition={{ delay: 0.2 }}
        >
          {/* Education Card */}
          <div className={styles.educationCard}>
            <h3 className={styles.school}>Saigon University</h3>
            <div className={styles.major}>
              <span className={styles.tag}>Information Systems</span>
            </div>
            <div className={styles.gpaSection}>
              <span className={styles.label}>GPA:</span>
              <span className={styles.gpa}>2.54 / 4.0</span>
            </div>
          </div>

          {/* Terminal Block */}
          <motion.div
            className={styles.terminal}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className={styles.terminalContent}>
              <pre>{aboutText}</pre>
              <span className={styles.cursor}></span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
