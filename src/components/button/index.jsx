import React from 'react'
import styles from './styles.module.css'
import AppleIcon from '../../assets/icons/apple.svg'
import GoogleIcon from '../../assets/icons/google.svg'
import TwitterIcon from '../../assets/icons/twitter.svg'

const Button = () => {
  const handleClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  return (
    <form className={styles.form}>
      <button
        onClick={() => handleClick('https://www.apple.com')}
        className={styles.btn}
        type="button"
      >
        <img src={AppleIcon} alt="Apple" className={styles.icon} />
      </button>
      <button
        onClick={() => handleClick('https://accounts.google.com')}
        className={styles.btn}
        type="button"
      >
        <img src={GoogleIcon} alt="Google" className={styles.icon} />
      </button>
      <button
        onClick={() => handleClick('https://twitter.com')}
        className={styles.btn}
        type="button"
      >
        <img src={TwitterIcon} alt="Twitter" className={styles.icon} />
      </button>
    </form>
  )
}

export default Button
