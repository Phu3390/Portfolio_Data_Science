import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub } from 'react-icons/fi'
import styles from './Hero.module.css'

const Hero = () => {
  const nameLetters = 'TRAN MINH PHU'.split('')

  const letterVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.04,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  }

  const pillVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.8 + i * 0.05,
        duration: 0.5
      }
    })
  }

  const contactPills = [
    { icon: FiMail, text: 'tranminhphu2908qt@gmail.com', href: 'mailto:tranminhphu2908qt@gmail.com' },
    { icon: FiPhone, text: '0394163661', href: 'tel:+84394163661' },
    { icon: FiMapPin, text: 'TP.HCM, Vietnam', href: '#' },
    { icon: FiGithub, text: 'github.com/Phu3390', href: 'https://github.com/Phu3390' }
  ]

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2 + i * 0.1,
        duration: 0.5
      }
    })
  }

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        {/* Status Badge */}
        <motion.div
          className={styles.statusBadge}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.dot}></span>
          <span>AVAILABLE FOR INTERNSHIP</span>
        </motion.div>

        {/* Name */}
        <motion.h1 className={styles.name}>
          {nameLetters.map((letter, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
            >
              {letter}
            </motion.span>
          ))}
          <span className={styles.cursor}></span>
        </motion.h1>

        {/* Role */}
        <motion.p
          className={styles.role}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <span className={styles.terminal}>$</span> role --current{' '}
          <span className={styles.accent}>
            &quot;Data Science Intern&quot;
          </span>
        </motion.p>

        {/* Description */}
        <motion.p
          className={styles.description}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          Information Systems student seeking Data Analyst / Data Science Internship.
          Transforming data into meaningful insights through analytical problem-solving,
          SQL, Python, and Business Intelligence.
        </motion.p>

        {/* Contact Pills */}
        <motion.div className={styles.contactPills}>
          {contactPills.map((pill, i) => {
            const Icon = pill.icon
            return (
              <motion.a
                key={i}
                href={pill.href}
                target={pill.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={styles.pill}
                custom={i}
                variants={pillVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.08 }}
              >
                <Icon size={16} />
                <span>{pill.text}</span>
              </motion.a>
            )
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div className={styles.buttons}>
          <motion.a
            href="https://github.com/Phu3390"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary ${styles.btn}`}
            custom={0}
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            View GitHub
          </motion.a>
          <motion.a
            href="mailto:tranminhphu2908qt@gmail.com"
            className={`btn btn-secondary ${styles.btn}`}
            custom={1}
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
