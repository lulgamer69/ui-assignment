import Image from "next/image";
import styles from "./HeroPortrait.module.css";

const photo = {
  src: "/images/hero/performance.png",
  width: 1440,
  height: 838,
  sizes: "(max-width: 1440px) 100vw, 1440px",
  loading: "lazy",
};

export default function HeroPortrait() {
  return (
    <div className={styles.panel} data-reveal data-hero-part="portrait">
      {/* The wide edges reuse the same image and fade with the original crop. */}
      <Image {...photo} alt="" className={`${styles.reflection} ${styles.reflectionLeft}`} />
      <Image {...photo} alt="" className={`${styles.reflection} ${styles.reflectionRight}`} />
      {/* The supplied photo is already cropped to the visible part of the Figma image layer. */}
      <div className={styles.photoFrame} data-hero-part="portrait-image-layer">
        <Image
          {...photo}
          className={styles.photo}
          data-reveal-image
          alt="S. P. Balasubrahmanyam singing into a microphone under warm stage lights"
        />
      </div>

      <section className={styles.message} data-hero-part="portrait-message" aria-labelledby="portrait-message-title">
        <h2 className={styles.heading} id="portrait-message-title" data-hero-part="portrait-message-title">
          Beloved Fans,
        </h2>
        {/* Keep the full message in one text layer, with the same blank line as Figma. */}
        <p className={styles.copy} data-hero-part="portrait-message-copy">
          I take this opportunity to thank you all for your affection, encouragement and support showered on me all throughout my career. I know how much you all deserve in my success. My career is always highlighted by your support, affection, sensitive suggestions and sensible criticism. I am completely lost without your support. Please consider this message as{" "}
          <br className={styles.desktopBreak} />
          my personal appreciation for your love and affection.
          <br /><br />
          My family and I, bow our heads in gratitude to one and all for your support and blessings.
        </p>
      </section>
    </div>
  );
}
