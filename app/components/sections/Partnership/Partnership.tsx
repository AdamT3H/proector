import styles from './Partnership.module.css'

export default function Partnership() {
  return (
    <section className={styles.partnership}>
      <div className="container">
        <div className={styles.partnershipContent}>
          <div className={styles.partnershipCard}>
            <div className={styles.partnershipTitle}>
              СТАТИ ПАРТНЕРОМ PROECTOR
            </div>
            <div className={styles.partnershipText}>
              Хочете представити свій бренд 150+ підприємцям, експертам та активній молодій аудиторії?
            </div>

            <a
              href="https://forms.gle/YOUR_PARTNER_FORM_LINK"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnershipButton}
            >
              СТАТИ ПАРТНЕРОМ
            </a>
          </div>

          <div className={styles.partnershipCard}>
            <div className={styles.partnershipTitle}>
              Є історія, якою варто поділитися?
            </div>
            <div className={styles.partnershipText}>
              Ми шукаємо підприємців та експертів, які готові говорити не тільки про результат, а й про шлях.
            </div>

            <a
              href="https://forms.gle/YOUR_SPEAKER_FORM_LINK"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnershipButton}
            >
              ПОДАТИ ЗАЯВКУ НА СПІКЕРСТВО
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}