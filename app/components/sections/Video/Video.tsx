import styles from './Video.module.css'

export default function Video() {
  return (
    <section className={styles.video}>
      <div className={styles.videoWrap}>

        <video
          className={styles.videoPlayer}
          src="/video/sample-5s.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className={styles.videoOverlay} />

        <div className={styles.videoCaption}>
          Так виглядає подія, яку хочеться прожити наживо.
        </div>

      </div>
    </section>
  )
}