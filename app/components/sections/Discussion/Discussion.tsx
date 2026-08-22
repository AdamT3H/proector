import styles from './Discussion.module.css'
import Image from 'next/image'

export default function Discussion() {
  return (
    <div className="container">
        <section className={styles.discussion}>
            <div className={styles.discussionTitle}>
                Як сьогодні побудувати великий бізнес в Україні?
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
            </div>

            <div className={styles.personText}>
                Чесна розмова про можливості, ризики, гроші, інвестиції та майбутнє українського бізнесу.
            </div>
        </section>
    </div>
  )
}