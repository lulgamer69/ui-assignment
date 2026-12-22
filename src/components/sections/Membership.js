import Image from "next/image";
import SiteAction from "../layout/SiteAction";
import styles from "./Membership.module.css";

const tears = [
  ["top-left", 283, 78],
  ["top-center", 674, 78],
  ["top-right", 569, 78],
  ["bottom-left", 886, 120],
  ["bottom-right", 630, 120],
];

export default function Membership() {
  return (
    <section id="membership" className={styles.section} aria-labelledby="membership-title">
      <Image
        className={styles.portrait}
        src="/images/membership/singer.png"
        width={1440}
        height={700}
        alt=""
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
      <div className={styles.paper} aria-hidden="true">
        {tears.map(([name, width, height]) => (
          <Image
            key={name}
            className={styles[name]}
            src={`/images/membership/${name}.png`}
            width={width}
            height={height}
            alt=""
            unoptimized
          />
        ))}
      </div>
      <div className={styles.content} data-reveal>
        <p className={styles.label}>Membership</p>
        <h2 className={styles.title} id="membership-title">
          A little effort can make a<br /> lasting difference.
        </h2>
        <SiteAction className={styles.button}>
          <span>Become a Member</span>
        </SiteAction>
      </div>
    </section>
  );
}
