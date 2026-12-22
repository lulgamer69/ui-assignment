import Image from "next/image";
import firstPoster from "../../../public/images/hero/poster-01.png";
import secondPoster from "../../../public/images/hero/poster-02.png";
import thirdPoster from "../../../public/images/hero/poster-03.png";
import fourthPoster from "../../../public/images/hero/poster-04.png";
import fifthPoster from "../../../public/images/hero/poster-05.png";
import sixthPoster from "../../../public/images/hero/poster-06.png";
import CurvedCarousel from "./CurvedCarousel";
import HeroTornBorder from "./HeroTornBorder";
import styles from "./HeroPosterStrip.module.css";

const posters = [
  { src: firstPoster, alt: "Vintage Telugu film poster with illustrated actors" },
  { src: secondPoster, alt: "Black-and-white still of a performer" },
  { src: thirdPoster, alt: "Illustrated film poster featuring Kamal Haasan and Sridevi" },
  { src: fourthPoster, alt: "Jaadu Teri Nazar artwork featuring Shah Rukh Khan" },
  { src: fifthPoster, alt: "Color film poster with a couple" },
  { src: sixthPoster, alt: "Black-and-white film still of a couple" },
];

export default function HeroPosterStrip() {
  return (
    <div className={styles.strip} data-hero-part="poster-strip">
      <div className={styles.group} data-hero-part="poster-group">
        <CurvedCarousel
          id="hero-poster-track"
          label="Movie posters"
          className={styles.gallery}
          showProgress
        >
          {posters.map(({ src, alt }, index) => (
            <Image
              key={alt}
              className={styles.posterImage}
              src={src}
              alt={alt}
              sizes="400px"
              loading="eager"
              fetchPriority={index === 0 ? "high" : undefined}
            />
          ))}
        </CurvedCarousel>
        <HeroTornBorder />
      </div>
    </div>
  );
}
