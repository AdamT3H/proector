import styles from './ForYouIf.module.css'

export default function ForYouIf() {
  return (
    <section className={styles.forYouIf}>
      <div className={styles.forYouIfTitle}>
        PROECTOR для тебе, якщо ти…
      </div>

      <div className={styles.checkList}>
        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>вже маєш власний бізнес і хочеш вивести його на новий рівень;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>тільки думаєш про запуск власної справи;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>шукаєш ідею або напрям для бізнесу;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>розвиваєш особистий бренд та хочеш монетизувати свою експертність;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>працюєш у digital, beauty, wellness, retail, education, real estate, marketing, technology тощо;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>хочеш зрозуміти, які ніші та моделі бізнесу мають потенціал;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>хочеш навчитися масштабувати команду, продукт або власний бренд;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>цікавишся інвестиціями та хочеш розуміти, куди рухаються гроші;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>шукаєш сильне оточення та нові бізнес-знайомства;</span>
        </div>

        <div className={styles.checkItem}>
          <span className={styles.checkDot} />
          <span>просто відчуваєш, що можеш більше, але поки не розумієш, що саме має стати твоїм наступним кроком.</span>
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
    </section>
  )
}