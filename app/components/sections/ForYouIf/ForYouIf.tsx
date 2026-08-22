import styles from './ForYouIf.module.css'

export default function ForYouIf() {
  return (
    <section className={styles.forYouIf}>
      <div className="container">
        <div className={styles.forYouIfContent}>
          <div className={styles.forYouIfTitle}>
            PROECTOR для тебе, якщо ти…
          </div>

          <div className={styles.checkList}>
            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Вже маєш власний бізнес і хочеш вивести його на новий рівень;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Тільки думаєш про запуск власної справи;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Шукаєш ідею або напрям для бізнесу;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Розвиваєш особистий бренд та хочеш монетизувати свою експертність;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Працюєш у digital, beauty, wellness, retail, education, real estate, marketing, technology тощо;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Хочеш зрозуміти, які ніші та моделі бізнесу мають потенціал;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Хочеш навчитися масштабувати команду, продукт або власний бренд;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Цікавишся інвестиціями та хочеш розуміти, куди рухаються гроші;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Шукаєш сильне оточення та нові бізнес-знайомства;</span>
            </div>

            <div className={styles.checkItem}>
              <span className={styles.checkDot} />
              <span>Просто відчуваєш, що можеш більше, але поки не розумієш, що саме має стати твоїм наступним кроком.</span>
            </div>
          </div>

          <div className={styles.forYouIfFooter}>
            <div className={styles.footerLine}>
              Тобі не обов’язково вже мати бізнес.
            </div>
            <div className={styles.footerLine}>
              Достатньо мати амбіцію створити щось більше.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}