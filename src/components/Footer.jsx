import { motion } from 'framer-motion'
import styles from './Footer.module.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      className={styles.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className={styles.content}>
        <p>
          <span className={styles.accent}>Phu Tran</span> © {currentYear}
        </p>
        <p className={styles.subtitle}>
          Built with <span className={styles.accent}>React</span> + <span className={styles.accent}>Vite</span>
        </p>
      </div>
    </motion.footer>
  )
}

export default Footer
