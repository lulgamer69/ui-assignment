import Image from "next/image";
import styles from "./EarlyLife.module.css";

export default function EarlyLife() {
  return (
    <section className={styles.section} aria-labelledby="early-life-title">
      <div className={styles.layout} data-early-life-part="artboard">
        {/* Figma baked each note's rotation into its PNG, so we only position the artwork. */}
        <div className={`${styles.note} ${styles.doubleNote}`} data-early-life-part="double-note" aria-hidden="true">
          <Image src="/images/biography/chapter-double-note.png" alt="" width={539} height={749} unoptimized />
        </div>
        <div className={`${styles.note} ${styles.singleNote}`} data-early-life-part="single-note" aria-hidden="true">
          <Image src="/images/biography/chapter-single-note.png" alt="" width={267} height={555} unoptimized />
        </div>

        <div className={styles.chapter} data-reveal>
          <p className={styles.chapterNumber} data-early-life-part="chapter-number">Chapter 1</p>
          <h2 className={styles.title} id="early-life-title" data-early-life-part="title">
            Early Life &amp;<br />Beginnings
          </h2>
        </div>

        {/* Both exports already have the crop shown in Figma. */}
        <Image
          className={`${styles.portrait} ${styles.schoolPortrait}`}
          data-reveal data-early-life-part="school-portrait"
          src="/images/biography/spb-school-portrait.png"
          alt="Black-and-white portrait of S. P. Balasubrahmanyam as a boy"
          width={188}
          height={204}
          sizes="(max-width: 719px) 35vw, 188px"
        />
        <Image
          className={`${styles.portrait} ${styles.youngPortrait}`}
          data-reveal data-early-life-part="young-portrait"
          src="/images/biography/spb-young-portrait.png"
          alt="Portrait of S. P. Balasubrahmanyam as a young man"
          width={346}
          height={357}
          unoptimized
        />

        {/* The reference keeps these line breaks on desktop; narrow screens wrap naturally. */}
        <p className={styles.lead} data-reveal data-early-life-part="lead">
          Known as one of India&apos;s most{" "}<br className={styles.desktopBreak} />
          celebrated playback singers, S.P{" "}<br className={styles.desktopBreak} />
          Balasubrahmanyam was an Indian singer,{" "}<br className={styles.desktopBreak} />
          actor and music personality whose{" "}<br className={styles.desktopBreak} />
          extraordinary voice transcended{" "}<br className={styles.desktopBreak} />
          languages and many generations.
        </p>

        <div className={styles.foundation} data-early-life-part="foundation-copy" data-reveal>
          <p>
            For S. P. Balasubrahmanyam, giving back to society was as important as his contribution to music. His belief in helping those in need inspired the formation of the SPB Fans Charitable Foundation in September 2006.
          </p>
          <p>
            What began as a collective effort by admirers grew into a community united by a shared purpose — to extend support to those who need it most.
          </p>
          <p>
            Today, the Foundation continues this spirit through initiatives focused on education, healthcare, community welfare and support for underprivileged individuals.
          </p>
        </div>
      </div>
    </section>
  );
}
