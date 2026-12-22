import Image from "next/image";
import SiteAction from "./SiteAction";
import styles from "./Footer.module.css";

// The site supplies section destinations for the links listed with a hash.
const navigation = [
  [
    ["Homepage", "#top"],
    ["Life and Legacy", "#early-life-title"],
    ["Awards and Achievements", "#awards-title"],
  ],
  [
    ["Gallery", "#legacy-gallery"],
    ["Foundation", "#legacy-title"],
    ["Blogs"],
  ],
  [
    ["Our Team"],
    ["Donation"],
    ["Join SPBCF", "#membership"],
  ],
  [
    ["Contact Us"],
    ["Terms & Condition"],
    ["Privacy Policy"],
  ],
];

function SocialIcons() {
  return (
    <ul className={styles.socials} aria-label="Social media">
      <li>
        <SiteAction className={styles.socialButton} aria-label="Facebook">
          <svg viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="15" />
            <path fill="#fff" transform="translate(15 30) scale(.9413 .9312) translate(-15 -30)" d="M17.3 30V18.4h3.9l.6-4.5h-4.5V11c0-1.3.4-2.2 2.3-2.2H22V4.7a31 31 0 0 0-3.5-.2c-3.5 0-6 2.2-6 6.2v3.2H8.6v4.5h3.9V30Z" />
          </svg>
        </SiteAction>
      </li>
      <li>
        <SiteAction className={styles.socialButton} aria-label="Instagram">
          <svg viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="15" />
            <defs>
              <linearGradient id="footer-instagram" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#ffcb52" />
                <stop offset=".46" stopColor="#ee2a7b" />
                <stop offset="1" stopColor="#6228d7" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="#fff" strokeWidth="1.6">
              <rect x="6.207" y="6.207" width="17.586" height="17.586" rx="4.8" />
              <circle cx="15" cy="15" r="3.8" />
            </g>
            <circle cx="19.7" cy="10.3" r="1" fill="#fff" />
          </svg>
        </SiteAction>
      </li>
      <li>
        <SiteAction className={styles.socialButton} aria-label="Pinterest">
          <svg viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="15" />
            <path fill="#fff" d="M12 25.7c-.4-1.3-.5-2.8-.2-4.3l1.5-6.3a5 5 0 0 1-.4-2c0-1.9 1-3.2 2.4-3.2 1.1 0 1.7.8 1.7 1.9 0 1.2-.8 3-1.1 4.5-.3 1.3.7 2.3 2 2.3 2.4 0 4-3.1 4-6.5 0-2.8-2.1-5.1-5.7-5.1-4.2 0-6.5 2.9-6.5 6.1 0 1.3.4 2.4 1.1 3.1l-.5 2C8.4 17.6 7.4 15.5 7.4 13c0-4.1 3.5-8.1 9.2-8.1 4.8 0 7.9 3.4 7.9 7.1 0 4.9-2.8 8.6-6.7 8.6-1.4 0-2.6-.7-3-1.5l-.9 3.3c-.3 1.2-1.1 2.4-1.9 3.3Z" transform="translate(15 15) scale(.8237 .8752) translate(-15 -15) translate(-.6 0)" />
          </svg>
        </SiteAction>
      </li>
    </ul>
  );
}

function LinkColumns({ columns }) {
  return (
    <div className={styles.columns}>
      {columns.map((column) => (
        <ul key={column[0][0]}>
          {column.map(([label, href]) => (
            <li key={label} className={label === "Contact Us" ? styles.contactLabel : undefined}>
              {href ? <a href={href}>{label}</a> : <SiteAction className={styles.textAction}>{label}</SiteAction>}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <div className={styles.band}>
      <footer className={styles.footer}>
        <div className={styles.group} data-reveal role="group" aria-label="Footer navigation and credits">
          <nav className={styles.navigation} aria-label="Footer">
            <LinkColumns columns={navigation.slice(0, 2)} />
            <a href="#top" className={styles.brand} aria-label="SPB tribute home">
              <Image src="/icons/spb-wordmark.png" width={252} height={40} alt="" unoptimized />
            </a>
            <LinkColumns columns={navigation.slice(2)} />
          </nav>

          <hr className={styles.divider} />

          <div className={styles.bottom}>
            <small className={styles.copyright}>Copyright © 2027 SPBCF. All Rights Reserved.</small>
            <SocialIcons />
            <span className={styles.credit}>Made By Techsphere</span>
            <a className={styles.backToTop} href="#top">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path fill="currentColor" d="M11 20V7.83l-5.59 5.58L4 12l8-8 8 8-1.41 1.41L13 7.83V20Z" />
              </svg>
              <span>Go To Top</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
