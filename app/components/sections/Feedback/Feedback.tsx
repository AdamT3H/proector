"use client" 

import styles from './Feedback.module.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const feedbacks = [
  'Після конференції я нарешті зрозуміла, який продукт хочу запускати.',
  'Знайшла партнерку прямо на networking.',
  'Один виступ змінив моє бачення бізнесу.',
]

export default function Feedback() {
  return (
    <section className={styles.feedback}>
      <div className="container">

      <div className={styles.feedbackGlow} />

        <div className={styles.feedbackTitle}>
          Що забирають із собою учасники
        </div>

        <Swiper
          className={styles.feedbackSlider}
          modules={[Autoplay, Pagination]}
          pagination={{ clickable: true }}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 8000,
            disableOnInteraction: false,
          }}
        >
          {feedbacks.map((text, i) => (
            <SwiperSlide key={i}>
              <div className={styles.feedbackCard}>
                <span className={styles.quoteTop}>“</span>
                <p className={styles.feedbackText}>{text}</p>
                <span className={styles.quoteBottom}>”</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}