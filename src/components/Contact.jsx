import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub } from 'react-icons/fi'
import { useInViewAnimation, fadeUpVariants } from '../hooks/useInViewAnimation'
import styles from './Contact.module.css'

const Contact = () => {
  const { ref, isInView } = useInViewAnimation({ once: true })

  const contactInfo = `$ ./contact.sh --hire
Loading contact information...

NAME: TRAN MINH PHU
ROLE: Data Science Intern
LOCATION: TP.HCM, Vietnam

REACH OUT:
  📧 Email: tranminhphu2908qt@gmail.com
  📞 Phone: 0394163661
  🔗 GitHub: github.com/Phu3390
  🏠 LinkedIn: Available upon request

STATUS: AVAILABLE FOR INTERNSHIP
READY FOR: Data Analyst / Data Science roles

--- Let's build something amazing! ---`

  return (
    <section ref={ref} id="contact" className={styles.contact}>
      <div className={styles.container}>
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUpVariants}
        >
          <div className={styles.label}>// 04</div>
          <h2 className={styles.title}>Get In Touch</h2>
        </motion.div>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className={styles.terminal}>
            <pre>{contactInfo}</pre>
            <span className={styles.cursor}></span>
          </div>

          <div className={styles.buttons}>
            <motion.a
              href="mailto:tranminhphu2908qt@gmail.com"
              className="btn btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <FiMail size={18} />
              Send Email
            </motion.a>
            <motion.a
              href="https://github.com/Phu3390"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <FiGithub size={18} />
              View GitHub
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
