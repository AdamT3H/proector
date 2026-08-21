import styles from './Price.module.css'

export default function Price() {
  return (
    <section className={styles.price}>
      <div className="container">

        <div className={styles.priceGrid}>

          <div className={styles.priceCard}>
            <div className={styles.priceName}>STANDARD</div>

            <div className={styles.pricePrice}>2 000 грн</div>

            <svg
                className={styles.priceLine}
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
            
            <ul className={styles.priceList}>
              <li>- Доступ до конференції;</li>
              <li>- Всі виступи;</li>
              <li>- Дискусійна панель;</li>
              <li>- Networking;</li>
              <li>- Матеріали учасника.</li>
            </ul>

            <button className={styles.priceButton}>КУПИТИ КВИТОК</button>
          </div>

          <div className={styles.priceCard}>
            <div className={styles.priceName}>PROECTOR EXPERIENCE / AFTER PARTY</div>

            <div className={styles.pricePrice}>6 000 грн</div>

            <svg
                className={styles.priceLine}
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

            <ul className={styles.priceList2}>
                <li>- Все зі STANDARD;</li>
                <li>- After Party;</li>
                <li>- Камерний networking зі спікерами;</li>
                <li>- Додатковий формат спілкування;</li>
                <li>- Знайомство з учасниками та спікерами.</li>
            </ul>

            <button className={styles.priceButton}>ХОЧУ НА PROECTOR</button>
          </div>

        </div>

        <div className={styles.earlyBird}>
          кількість квитків за спеціальною ціною обмежена
        </div>

      </div>
    </section>
  )
}