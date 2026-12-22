import Image from "next/image";
import CurvedCarousel from "./CurvedCarousel";
import styles from "./Legacy.module.css";

const photographs = [
  { file: "frame-9.png", width: 371, alt: "S. P. Balasubrahmanyam at a community event" },
  { file: "frame-10.png", width: 371, alt: "SPB Fans Charitable Foundation annual meet in Hyderabad" },
  { file: "frame-11.png", width: 371, alt: "Newspaper clipping of a community gathering" },
];

export default function Legacy() {
  return (
    <section className={styles.section} aria-labelledby="legacy-title">
      <div className={styles.intro} data-reveal>
        <p className={styles.eyebrow}>Foundation Introduction</p>
        <h2 className={styles.title} id="legacy-title">
          His legacy lives on through<br className={styles.desktopBreak} />{" "}
          the <em>lives we touch</em> and the<br className={styles.desktopBreak} />{" "}
          hope we bring.
        </h2>
        <p className={styles.description}>
          Every initiative is an opportunity to make a difference. From supporting education
          and providing medical assistance to helping vulnerable communities, the Foundation
          works towards addressing real needs through thoughtful action.
        </p>
        <div className={styles.actions}>
          <a className={styles.cta} href="#legacy-gallery"><span>Know More About Foundation</span></a>
          <a className={styles.cta} href="#membership"><span>Become a SPBCF member</span></a>
        </div>
      </div>

      <CurvedCarousel id="legacy-gallery" label="Foundation photos" className={styles.gallery}>
        {photographs.map(({ file, width, alt }) => (
          <Image
            key={file}
            src={`/images/legacy/${file}`}
            alt={alt}
            width={width}
            height={472}
            sizes="(max-width: 640px) 66vw, (max-width: 1440px) 26vw, 371px"
          />
        ))}
      </CurvedCarousel>
      <div className={styles.closing} data-reveal>
        <p className={styles.description}>
          Through the collective efforts of its members and supporters, we continue to
          reach individuals and institutions that need a helping hand.
        </p>
        <a href="#discover-title" className={`${styles.cta} ${styles.outline}`}>
          <span>Explore Our Initiatives</span>
        </a>
      </div>
    </section>
  );
}
