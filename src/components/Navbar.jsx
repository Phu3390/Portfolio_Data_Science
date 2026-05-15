import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { useState } from 'react'
import styles from './Navbar.module.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = ['about', 'skills', 'projects', 'contact']

  const handleNavClick = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <motion.nav
      className={styles.navbar}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.tilde}>~/</span>
          <span>phu.dev</span>
        </div>

        <button
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <ul className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          {navItems.map((item) => (
            <li key={item}>
              <button onClick={() => handleNavClick(item)}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  )
}

export default Navbar
