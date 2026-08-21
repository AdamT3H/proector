import styles from './FinalCTA.module.css'

export default function FinalCTA() {
  return (
    <section className={styles.finalCTA}>
        <div className={styles.CenterBgRing}/>

            <div className="container">
                <div className={styles.content}>
                    <h2 className={styles.sec_text}>Твій наступний рівень не почнеться сам.</h2>

                    <h1 className={styles.main_text}>PROECTOR</h1>
                </div>

            <div className={styles.proectorInfo}>
                <div className={styles.proectorDate}>
                13 вересня 2026
                </div>

                <div className={styles.proectorLocation}>
                <div>Вінниця</div>
                <div>Театр культури</div>
                </div>
            </div>
        </div>
    </section>
  )
}