import styles from './Hero.module.css'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.CenterBgRing}/>

      <div className="container">
        <div className={styles.content}>
          <h2 className={styles.sec_text}>Одноденна подорож до себе та свого масштабу</h2>
          <h1 className={styles.main_text}>PROECTOR</h1>
        </div>

        <div className={styles.content_people}>

          <div className={styles.person1}>
            <div className={styles.personImgWrap}>
              <Image
                src="/hero/persona.png"
                alt=""
                fill
                className={styles.personImg}
              />
            </div>
            <div className={styles.personInfo}>
              <div className={styles.personName}>Максим</div>
              <div className={styles.personSurname}>Ковальчук</div>
            </div>
          </div>

          <div className={styles.person2}>
            <div className={styles.personImgWrap}>
              <Image
                className={styles.personImg}
                src="/hero/persona3.png"
                alt=""
                fill
              />
            </div>
            <div className={styles.personInfo}>
              <div className={styles.personName}>Артем</div>
              <div className={styles.personSurname}>Гриценко</div>
            </div>
          </div>

          <div className={styles.person3}>
            <div className={styles.personImgWrap}>
              <Image
                src="/hero/persona4.png"
                alt=""
                fill
                className={styles.personImg}
              />
            </div>
            <div className={styles.personInfo}>
              <div className={styles.personName}>Олександр</div>
              <div className={styles.personSurname}>Мельник</div>
            </div>
          </div>

          <div className={styles.person4}>
            <div className={styles.personImgWrap}>
              <Image
                src="/hero/persona3.png"
                alt=""
                fill
                className={styles.personImg}
              />
            </div>
            <div className={styles.personInfo}>
              <div className={styles.personName}>Дмитро</div>
              <div className={styles.personSurname}>Романюк</div>
            </div>
          </div>

          <div className={styles.person5}>
            <div className={styles.personImgWrap}>
              <Image
                src="/hero/persona4.png"
                alt=""
                fill
                className={styles.personImg}
              />
            </div>
            <div className={styles.personInfo}>
              <div className={styles.personName}>Богдан</div>
              <div className={styles.personSurname}>Савчук</div>
            </div>
          </div>

          <div className={styles.personText}>
            150+ підприємців, експертів та людей, які хочуть створити більше
          </div>
        </div>
        
        <div className={styles.content_CTA}>
          <div className={styles.CTA}>
            ПРИЄДНАТИСЯ ДО PROECTOR
          </div>

          <div className={styles.earlyBird}>
            <div className={styles.firstText}>
              Перші квитки за спеціальною ціною
            </div>

            <div className={styles.secText}>
              Кількість обмежена
            </div>
          </div>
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