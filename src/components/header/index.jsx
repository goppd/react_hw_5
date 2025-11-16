import React from 'react'
import styles from './styles.module.css'
import Logo from '../../assets/icons/logo.svg?react' // ← ?react

const Header = () => {
  return (
    <header className={styles.header}>
      <Logo className={styles.logo} />
    </header>
  )
}

export default Header
