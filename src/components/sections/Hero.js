import HeroPosterStrip from "./HeroPosterStrip";
import HeroPortrait from "./HeroPortrait";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {/* Name each box so it is easy to select in DevTools and compare with Figma. */}
      <div className={styles.intro} data-enter="hero" data-hero-part="intro">
        <div className={styles.headingGroup} data-hero-part="heading-group">
          <div className={styles.kicker} data-hero-part="eyebrow-row">
            <span className={styles.diamond} data-hero-part="diamond" aria-hidden="true" />
            <p className={styles.kickerText} data-hero-part="eyebrow-text">
              The journey of a voice that lives on
            </p>
            <span className={styles.diamond} data-hero-part="diamond" aria-hidden="true" />
          </div>

          {/* A line break keeps the surname on its own line within the same heading box. */}
          <h1 className={styles.title} id="hero-title" data-hero-part="title">
            Sripathi Panditaradhyula<br />Balasubrahmanyam
          </h1>
        </div>

        {/* Keep both date lines in one paragraph so its box matches the Figma text layer. */}
        <p className={styles.dates} data-hero-part="dates">
          Born June 4, 1946, Nellore, India<br />
          Remembered September 25, 2020, Chennai, India
        </p>
      </div>

      <HeroPosterStrip />

      <div className={styles.media}>
        <div className={styles.portraitStage}>
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
