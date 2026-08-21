import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>

          <div className={styles.left}>
            <span>13.09.2026 / Вінниця</span>


            <a href="#contacts">Контакти</a>
            <a href="https://instagram.com/">Instagram</a>
          </div>

          <div className={styles.right}>
            <a href="/privacy">
              Політика конфіденційності
            </a>

            <a href="/offer">
              Публічна оферта
            </a>

            <a href="/refund">
              Правила повернення квитків
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}