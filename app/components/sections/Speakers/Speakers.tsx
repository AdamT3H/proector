import styles from './Speakers.module.css'
import Image from 'next/image'

export default function Speakers() {
  return (
    <div className="container">
      <section className={styles.speakers}>
        <div className={styles.speakersTitle}>
          <div>
            Люди, які не розповідають теорію.
          </div>

          <div>
            Вони вже пройшли цей шлях.
          </div>
        </div>

        <div className={styles.speakersGrid}>
          <div className={styles.speakerCard}>
            <div className={styles.speakerPhotoWrap}>
              <Image
                src="/hero/persona.png"
                alt="Валерія Шкуропат"
                fill
                className={styles.speakerPhoto}
              />
            </div>
            <div className={styles.speakerName}>Валерія Шкуропат</div>
            <div className={styles.speakerRole}>Співзасновниця SkinSculpt</div>
            <div className={styles.speakerResult}>Експертка з побудови експертного бізнесу</div>
          </div>

          <div className={styles.speakerCard}>
            <div className={styles.speakerPhotoWrap}>
              <Image
                src="/hero/persona3.png"
                alt=""
                fill
                className={styles.speakerPhoto}
              />
            </div>
            <div className={styles.speakerName}>Ім'я Прізвище</div>
            <div className={styles.speakerRole}>Посада / компанія</div>
            <div className={styles.speakerResult}>Коротко про результат</div>
          </div>

          <div className={styles.speakerCard}>
            <div className={styles.speakerPhotoWrap}>
              <Image
                src="/hero/persona4.png"
                alt=""
                fill
                className={styles.speakerPhoto}
              />
            </div>
            <div className={styles.speakerName}>Ім'я Прізвище</div>
            <div className={styles.speakerRole}>Посада / компанія</div>
            <div className={styles.speakerResult}>Коротко про результат</div>
          </div>

          <div className={styles.speakerCard}>
            <div className={styles.speakerPhotoWrap}>
              <Image
                src="/hero/persona.png"
                alt=""
                fill
                className={styles.speakerPhoto}
              />
            </div>
            <div className={styles.speakerName}>Ім'я Прізвище</div>
            <div className={styles.speakerRole}>Посада / компанія</div>
            <div className={styles.speakerResult}>Коротко про результат</div>
          </div>
        </div>

        <div className={styles.secretGrid}>

          <div className={styles.secretCard}>
            <div className={styles.secretPhotoWrap}>
              <span className={styles.secretQuestion}>?</span>
            </div>
            <div className={styles.secretName}>SECRET SPEAKER</div>
            <div className={styles.secretText}>Хто це — дізнаєтесь зовсім скоро.</div>
          </div>

          <div className={styles.secretCard}>
            <div className={styles.secretPhotoWrap}>
              <span className={styles.secretQuestion}>?</span>
            </div>
            <div className={styles.secretName}>SECRET SPEAKER</div>
            <div className={styles.secretText}>Хто це — дізнаєтесь зовсім скоро.</div>
          </div>

        </div>
      </section>
    </div>
  )
}