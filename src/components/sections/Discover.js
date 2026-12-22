import Image from "next/image";
import SiteAction from "../layout/SiteAction";
import styles from "./Discover.module.css";

// The PNGs include the Figma rotation. Paint offsets account for the transparent
// bounds and, on the right, portions cropped out by the Figma export.
const decoration = [
  { name: "left-double-note", file: "left-double-note.png", x: -30, y: 95, width: 490, height: 592, paintX: 30, paintY: 0, imageWidth: 464, imageHeight: 654 },
  { name: "left-inset", file: "left-inset.png", x: 64.58, y: 206.61, width: 289, height: 91, paintX: 11.42, paintY: 0, imageWidth: 281, imageHeight: 137 },
  { name: "left-single-note", file: "left-single-note.png", x: 359, y: 56, width: 246.52, height: 442.52, paintX: 78, paintY: 24, imageWidth: 219, imageHeight: 451 },
  { name: "right-single-note", file: "right-single-note.png", x: 986, y: 249, width: 246.52, height: 442.52, paintX: 34, paintY: 23, imageWidth: 219, imageHeight: 451 },
  { name: "right-double-note", file: "right-double-note.png", x: 1126.03, y: 288, width: 490, height: 592, paintX: 85.97, paintY: 0, imageWidth: 228, imageHeight: 549 },
  { name: "right-inset", file: "right-inset.png", x: 1311.34, y: 399.61, width: 289, height: 91, paintX: 9.66, paintY: 0, imageWidth: 119, imageHeight: 137 },
];

const events = [
  { title: "A Musical Tribute", description: "An evening celebrating the timeless music of SPB.", offset: 0, copyWidth: 342, titleWidth: 177 },
  { title: "Educational Support Programme", description: "Extending learning opportunities to deserving students.", offset: 1.05, copyWidth: 378, titleWidth: 335 },
  { title: "Community Health Camp", description: "Bringing essential healthcare services closer to communities.", offset: 2.05, copyWidth: 416, titleWidth: 260 },
];


export default function Discover() {
  return (
    <section className={styles.section} aria-labelledby="discover-eyebrow discover-title">
      <div className={styles.artboard} aria-hidden="true">
        {decoration.map(({ name, file, x, y, width, height, paintX, paintY, imageWidth, imageHeight }) => (
          <div
            key={name}
            className={styles.layer}
            data-discover-decoration={name}
            style={{
              "--x": x,
              "--y": y,
              "--width": width,
              "--height": height,
              "--paint-x": paintX,
              "--paint-y": paintY,
              "--image-width": imageWidth,
            }}
          >
            <Image
              src={`/images/discover/${file}`}
              alt=""
              width={imageWidth}
              height={imageHeight}
              unoptimized
            />
          </div>
        ))}
      </div>
      <header className={styles.heading} data-reveal>
        <p className={styles.eyebrow} id="discover-eyebrow">Upcoming Events</p>
        <h2 className={styles.title} id="discover-title">
          Discover what&apos;s next in our<br className={styles.desktopBreak} />{" "}
          journey and be part
        </h2>
      </header>
      <ul className={styles.events} aria-label="Event schedule" data-reveal>
        {events.map(({ title, description, offset, copyWidth, titleWidth }) => (
          <li
            key={title}
            className={styles.event}
            style={{ "--row-offset": offset, "--copy-width": copyWidth, "--title-width": titleWidth }}
          >
            <div className={styles.eventDetails}>
              <div className={styles.eventCopy}>
                <h3 className={styles.eventTitle}>{title}</h3>
                <p>{description}</p>
              </div>
              <div className={styles.eventDate}>
                <time dateTime="2026-12-18">18th December 2026</time>
                <span><time dateTime="11:00">11:00 AM</time> - <time dateTime="12:30">12:30 PM</time></span>
              </div>
            </div>
            <SiteAction
              className={styles.register}
              aria-label={`Register for ${title}`}
            >
              <span>Register</span>
            </SiteAction>
            <div className={styles.eventDivider} aria-hidden="true" />
          </li>
        ))}
      </ul>

    </section>
  );
}
