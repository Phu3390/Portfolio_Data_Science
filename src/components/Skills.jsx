import { motion } from 'framer-motion'
import { useInViewAnimation, fadeUpVariants, staggerContainerVariants, staggerItemVariants } from '../hooks/useInViewAnimation'
import styles from './Skills.module.css'

const Skills = () => {
  const { ref, isInView } = useInViewAnimation({ once: true })

  const skillGroups = [
    {
      name: 'Languages',
      color: 'green',
      skills: ['Java', 'JavaScript', 'HTML', 'CSS', 'Python']
    },
    {
      name: 'Databases',
      color: 'cyan',
      skills: ['MySQL', 'SQL Server', 'PostgreSQL']
    },
    {
      name: 'Frameworks',
      color: 'purple',
      skills: ['Spring Boot', 'ReactJS', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib/Seaborn', 'Streamlit']
    },
    {
      name: 'Tools',
      color: 'green',
      skills: ['Power BI', 'Excel', 'Git', 'VS Code', 'Google Docs']
    }
  ]

  const getColorClass = (color) => {
    const classes = {
      green: styles.skillGreen,
      cyan: styles.skillCyan,
      purple: styles.skillPurple
    }
    return classes[color] || classes.green
  }

  return (
    <section ref={ref} id="skills" className={styles.skills}>
      <div className={styles.container}>
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUpVariants}
        >
          <div className={styles.label}>// 02</div>
          <h2 className={styles.title}>Technical Skills</h2>
        </motion.div>

        <motion.div
          className={styles.skillsGrid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainerVariants}
        >
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              className={styles.skillGroup}
              variants={staggerItemVariants}
            >
              <h3 className={styles.groupName}>{group.name}</h3>
              <div className={styles.skillTags}>
                {group.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    className={`${styles.skill} ${getColorClass(group.color)}`}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.2 }}
                  >
                    ▸ {skill}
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

export default Skills
