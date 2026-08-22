import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className={styles.aboutGrid}>

          <h2 className={styles.aboutTitle}>
            Що, якщо наступний рівень твого життя починається з одного дня?
          </h2>

          <svg
            className={styles.aboutLine}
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

          <div className={styles.aboutText}>
            <p>
              PROECTOR — це одноденна конференція для людей, які хочуть
              більшого від себе, свого бізнесу та свого життя.
            </p>
            <p>Це не просто виступи про бізнес.</p>
            <p>
              Це подорож через мислення, пошук себе, створення власної
              справи, особистий бренд, гроші, масштабування, інвестиції
              та рішення, які змінюють траєкторію.
            </p>
            <p>
              За один день ти зустрінеш людей, які вже пройшли цей шлях,
              почуєш їхні реальні історії та забереш із собою інструменти,
              які можна застосовувати одразу.
            </p>
          </div>

        </div>

        <div className={styles.stepsWrap}>
          <div className={styles.stepsDesktop}>
            <svg
              className={styles.stepsArrow}
              viewBox="0 0 1000 300"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <marker
                  id="arrowHead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="var(--color-orange)" />
                </marker>
              </defs>

              <path
                d="M 166 40 C 250 40, 70 160, 210 160"
                stroke="var(--color-orange)"
                strokeWidth="2"
                strokeDasharray="6 8"
                markerEnd="url(#arrowHead)"
              />

              <path
                d="M 330 155 C 470 160, 260 40, 380 40"
                stroke="var(--color-orange)"
                strokeWidth="2"
                strokeDasharray="6 8"
                markerEnd="url(#arrowHead)"
              />

              <path
                d="M 506 40 C 590 40, 410 160, 550 160"
                stroke="var(--color-orange)"
                strokeWidth="2"
                strokeDasharray="6 8"
                markerEnd="url(#arrowHead)"
              />

              <path
                d="M 660 155 C 790 160, 580 40, 690 40"
                stroke="var(--color-orange)"
                strokeWidth="2"
                strokeDasharray="6 8"
                markerEnd="url(#arrowHead)"
              />

            </svg>
            
            <div className={styles.stepsTop}>
              <div className={styles.step}>
                побачити
              </div>

              <div className={styles.step}>
                навчитись
              </div>

              <div className={styles.step}>
                масштабувати
              </div>
            </div>

            <div className={styles.stepsBottom}>
              <div className={styles.step}>
                зрозуміти
              </div>

              <div className={styles.step}>
                створити
              </div>
            </div>
          </div>

          <div className={styles.stepsMobile}>
            <svg
              className={styles.stepsArrowMobile}
              viewBox="0 0 400 640"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <marker id="arrowHeadMobile" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="var(--color-orange)" />
                </marker>
              </defs>

              <path d="M 160 20 C 250 60, 140 140, 230 150" stroke="var(--color-orange)" strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#arrowHeadMobile)" />
              <path d="M 230 180 C 160 200, 250 290, 180 300" stroke="var(--color-orange)" strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#arrowHeadMobile)" />
              <path d="M 185 330 C 250 360, 140 460, 230 460" stroke="var(--color-orange)" strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#arrowHeadMobile)" />
              <path d="M 230 480 C 160 500, 250 620, 160 620" stroke="var(--color-orange)" strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#arrowHeadMobile)" />
            </svg>

            <div className={styles.stepsLeft}>
              <div className={styles.step}>побачити</div>
              <div className={styles.step}>масштабувати</div>
              <div className={styles.step}>створити</div>
            </div>

            <div className={styles.stepsRight}>
              <div className={styles.step}>навчитись</div>
              <div className={styles.step}>зрозуміти</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}