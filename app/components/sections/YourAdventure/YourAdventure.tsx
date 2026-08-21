import styles from './YourAdventure.module.css'

export default function YourAdventure() {
  return (
    <section className={styles.yourAdventure}>
      <div className={styles.yourAdventureIntro}>
        <div className={styles.introLine}>Один день.</div>
        <div className={styles.introLine}>Один маршрут.</div>
        <div className={styles.introLine}>Без випадкових виступів.</div>
      </div>

      <div className={styles.stepsList}>

        <div className={styles.stepItem}>
          <div className={styles.stepNumber}>01</div>
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>ПОБАЧИТИ СЕБЕ</div>
            <div className={styles.stepText}>Мислення, цінності, внутрішня опора.</div>
          </div>
        </div>

        <div className={styles.stepItem}>
          <div className={styles.stepNumber}>02</div>
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>ЗНАЙТИ СВОЄ</div>
            <div className={styles.stepText}>Експертність, ідея, позиціонування.</div>
          </div>
        </div>

        <div className={styles.stepItem}>
          <div className={styles.stepNumber}>03</div>
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>СТВОРИТИ</div>
            <div className={styles.stepText}>Продукт, бізнес, особистий бренд.</div>
          </div>
        </div>

        <div className={styles.stepItem}>
          <div className={styles.stepNumber}>04</div>
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>РОЗВИНУТИ</div>
            <div className={styles.stepText}>Продажі, команда, маркетинг, система.</div>
          </div>
        </div>

        <div className={styles.stepItem}>
          <div className={styles.stepNumber}>05</div>
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>МАСШТАБУВАТИ</div>
            <div className={styles.stepText}>Інвестиції, нові ринки, франшиза, розвиток.</div>
          </div>
        </div>

        <div className={styles.stepItem}>
          <div className={styles.stepNumber}>06</div>
          <div className={styles.stepContent}>
            <div className={styles.stepTitle}>ВПЛИВАТИ</div>
            <div className={styles.stepText}>Що ти створюєш не тільки для себе, а й для інших.</div>
          </div>
        </div>

      </div>
    </section>
  )
}