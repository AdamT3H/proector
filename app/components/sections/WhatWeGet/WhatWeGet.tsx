import styles from './WhatWeGet.module.css'
import Image from 'next/image'

export default function WhatWeGet() {
  return (
    <section className={styles.whatWeGet}>
        <div className="container">
            <div className={styles.whatWeGetGrid}>

            <h2 className={styles.whatWeGetTitle}>
                Ти підеш із PROECTOR не лише з натхненням.
            </h2>

            <svg
                className={styles.whatWeGetLine}
                viewBox="0 0 200 500"
                fill="none"
            >
                <defs>
                {/* градієнт для ядра — яскравий жовтувато-білий, як бордер круга */}
                <linearGradient id="coreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                    <stop offset="20%" stopColor="#FFB066" stopOpacity="1" />
                    <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                    <stop offset="80%" stopColor="#FFB066" stopOpacity="1" />
                    <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                </linearGradient>

                {/* градієнт для зовнішнього помаранчевого світіння */}
                <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                    <stop offset="20%" stopColor="#FF6E14" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                    <stop offset="80%" stopColor="#FF6E14" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                </linearGradient>

                <filter id="blur1" x="-200%" y="-50%" width="500%" height="200%">
                    <feGaussianBlur stdDeviation="2" />
                </filter>
                <filter id="blur2" x="-200%" y="-50%" width="500%" height="200%">
                    <feGaussianBlur stdDeviation="5" />
                </filter>
                <filter id="blur3" x="-200%" y="-50%" width="500%" height="200%">
                    <feGaussianBlur stdDeviation="10" />
                </filter>
                <filter id="blur4" x="-200%" y="-50%" width="500%" height="200%">
                    <feGaussianBlur stdDeviation="20" />
                </filter>
                <filter id="blur5" x="-200%" y="-50%" width="500%" height="200%">
                    <feGaussianBlur stdDeviation="35" />
                </filter>
                </defs>

                {/* найширше, найтьмяніше зовнішнє світіння */}
                <path d="M 100 30 A 300 300 0 0 1 100 470"
                    stroke="url(#glowGradient)" strokeWidth="50"
                    filter="url(#blur5)" strokeOpacity="0.35" />

                <path d="M 100 30 A 300 300 0 0 1 100 470"
                    stroke="url(#glowGradient)" strokeWidth="30"
                    filter="url(#blur4)" strokeOpacity="0.5" />

                <path d="M 100 30 A 300 300 0 0 1 100 470"
                    stroke="url(#glowGradient)" strokeWidth="16"
                    filter="url(#blur3)" strokeOpacity="0.7" />

                <path d="M 100 30 A 300 300 0 0 1 100 470"
                    stroke="url(#glowGradient)" strokeWidth="8"
                    filter="url(#blur2)" strokeOpacity="0.9" />

                {/* яскраве ядро — тонка світла лінія по центру */}
                <path d="M 100 30 A 300 300 0 0 1 100 470"
                    stroke="url(#coreGradient)" strokeWidth="3"
                    filter="url(#blur1)" />

                <path d="M 100 30 A 300 300 0 0 1 100 470"
                    stroke="url(#coreGradient)" strokeWidth="1.2" />
            </svg>

            <div className={styles.whatWeGetList}>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Новими бізнес-ідеями</strong>
                    </span>
                </div>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Конкретними інструментами</strong>
                    </span>
                </div>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Розумінням актуальних ніш</strong>
                    </span>
                </div>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Новим баченням власного масштабу</strong>
                    </span>
                </div>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Контактами та знайомствами</strong>
                    </span>
                </div>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Можливостями для партнерства</strong>
                    </span>
                </div>

                <div className={styles.whatWeGetItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>
                        <strong className={styles.itemAccent}>Розумінням, куди рухатися далі</strong>
                    </span>
                </div>

            </div>

            </div>
        </div>
    </section>
  )
}