import styles from './Topics.module.css'

export default function Topics() {
  return (
    <div className="container">
      <section className={styles.topics}>
        <div className={styles.topicsTitle}>
          Про що будемо говорити
        </div>

        <div className={styles.topicsGrid}>

          <div className={styles.topicCard}>
              <div className={styles.topicName}>БІЗНЕС</div>

              <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>

              <div className={styles.topicText}>
                  Як знайти свою модель та побудувати бізнес, який працює.
              </div>
          </div>

          <div className={styles.topicCard}>
            <div className={styles.topicName}>БРЕНД</div>
            <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>
            <div className={styles.topicText}>
              Як стати помітним та перетворити свою експертність на актив.
            </div>
          </div>

          <div className={styles.topicCard}>
            <div className={styles.topicName}>ГРОШІ</div>
            <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>
            <div className={styles.topicText}>
              Куди сьогодні варто вкладати свій час, ресурси та капітал.
            </div>
          </div>

          <div className={styles.topicCard}>
            <div className={styles.topicName}>МАСШТАБ</div>
            <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>
            <div className={styles.topicText}>
              Як перейти від роботи на себе до системного бізнесу.
            </div>
          </div>

          <div className={styles.topicCard}>
            <div className={styles.topicName}>ІНВЕСТИЦІЇ</div>
            <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>
            <div className={styles.topicText}>
              Як мислять інвестори та які проєкти сьогодні мають потенціал.
            </div>
          </div>

          <div className={styles.topicCard}>
            <div className={styles.topicName}>DIGITAL & AI</div>
            <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>
            <div className={styles.topicText}>
              Як технології змінюють правила гри.
            </div>
          </div>

          <div className={styles.topicCard}>
            <div className={styles.topicName}>ЛІДЕРСТВО</div>
            <svg
                  className={styles.topicDivider}
                  viewBox="0 10 200 10"
                  fill="none"
              >
                  <defs>
                      <linearGradient id="topicCoreGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFB066" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FFD9A8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="topicGlowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF6E14" stopOpacity="0" />
                      <stop offset="50%" stopColor="#FF8A1F" stopOpacity="1" />
                      <stop offset="100%" stopColor="#FF6E14" stopOpacity="0" />
                      </linearGradient>

                      <filter id="topicBlur" x="-50%" y="-200%" width="200%" height="500%">
                      <feGaussianBlur stdDeviation="3" />
                      </filter>
                  </defs>

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicGlowGradient)" strokeWidth="6"
                      filter="url(#topicBlur)" strokeOpacity="0.6" />

                  <path d="M 4 6 A 400 400 0 0 0 196 6"
                      stroke="url(#topicCoreGradient)" strokeWidth="1" />
              </svg>
            <div className={styles.topicText}>
              Як будувати себе, команду та компанію.
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}