import Image from "next/image";
import styles from "./HeroTornBorder.module.css";

export default function HeroTornBorder() {
  return (
    <div className={styles.border} data-hero-part="torn-border" aria-hidden="true">
      {/* The export is already cropped where the left panel runs off the Figma page. */}
      <div className={styles.leftPanel} data-tear-panel="left">
        <Image className={styles.paper} src="/images/hero/torn-paper.png" width={735} height={131} alt="" unoptimized />
      </div>

      {/* Only the left export has texture. Mirror it to keep the right torn edge facing down. */}
      <div className={styles.rightPanel} data-tear-panel="right">
        <Image className={styles.paper} src="/images/hero/torn-paper.png" width={735} height={131} alt="" unoptimized />
      </div>
    </div>
  );
}
