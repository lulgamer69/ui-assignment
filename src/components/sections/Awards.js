import Image from "next/image";
import SiteAction from "../layout/SiteAction";
import styles from "./Awards.module.css";

// The three statements sit in different boxes in the 1440px Figma frame.
const achievements = [
  { text: "6 National Awards", left: 366, top: 224, width: 754 },
  { text: "54 Years of Musical Journey", left: 174, top: 342, width: 1139 },
  { text: "40,000+ Songs Albums", left: 319, top: 460, width: 849 },
];

// The exports already contain the tilt. The frame sizes are the measurements before rotation.
const photos = [
  {
    name: "ceremony", src: "awards-ceremony.png", left: 0, top: 87,
    frameWidth: 273.03, frameHeight: 244.86, width: 308, height: 285,
    alt: "Framed black-and-white photo of S. P. Balasubrahmanyam at an awards ceremony",
  },
  {
    // The 1440px design overlaps the headline. Shift this frame alone to clear the text.
    name: "presentation", src: "awards-presentation.png", left: 1125, top: 104,
    frameWidth: 211.79, frameHeight: 160.68, width: 236, height: 194,
    alt: "Framed black-and-white photo of an award presentation",
  },
  {
    name: "portrait", src: "awards-portrait.png", left: 1144, top: 455,
    frameWidth: 256.63, frameHeight: 256.76, width: 296, height: 296,
    alt: "Framed black-and-white portrait of S. P. Balasubrahmanyam",
  },
];

export default function Awards() {
  return (
    <section className={styles.section} aria-labelledby="awards-title">
      <div className={styles.layout} data-awards-part="artboard">
        <h2 className={styles.label} id="awards-title" data-awards-part="label" data-reveal>
          Awards &amp; Achievements
        </h2>

        <div className={styles.statements}>
          {achievements.map(({ text, left, top, width }, index) => (
            <p
              key={text}
              data-reveal className={styles.statement}
              data-awards-part={`statement-${index + 1}`}
              style={{ "--left": left, "--top": top, "--width": width }}
            >
              <span>
                {text.includes("+") ? <>40,000<span className={styles.plus}>+</span> Songs Albums</> : text}
              </span>
            </p>
          ))}
        </div>

        <div className={styles.photos}>
          {photos.map(({ name, src, left, top, frameWidth, frameHeight, width, height, alt }) => (
            <div
              key={name}
              data-reveal className={styles.photoFrame}
              data-awards-part={name}
              style={{
                "--left": left, "--top": top, "--frame-width": frameWidth, "--frame-height": frameHeight,
                "--art-width": width, "--art-height": height,
              }}
            >
              <Image src={`/images/achievements/${src}`} alt={alt} width={width} height={height} unoptimized />
            </div>
          ))}
        </div>

        <div data-reveal className={styles.callout}>
          <p className={styles.caption} data-awards-part="caption">
            Recognised for a lifetime of extraordinary{" "}<br className={styles.desktopBreak} />
            contributions.
          </p>
          <SiteAction
            className={styles.button}
            data-awards-part="button"
          >
            <span data-awards-part="button-label">Explore All Achievements</span>
          </SiteAction>
        </div>
      </div>
    </section>
  );
}
