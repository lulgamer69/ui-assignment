import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import EarlyLife from "../components/sections/EarlyLife";
import Awards from "../components/sections/Awards";
import Legacy from "../components/sections/Legacy";
import Discover from "../components/sections/Discover";
import Membership from "../components/sections/Membership";
import PageMotion from "../components/layout/PageMotion";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      {/* Keep site navigation outside the main page content. */}
      <Navbar />
      <main>
        <div className={styles.heroBand}><Hero /></div>
        <div className={styles.creamBand}><EarlyLife /></div>
        <div className={styles.whiteBand}><Awards /></div>
        <Legacy />
        <div className={styles.creamBand}><Discover /></div>
        <div className={styles.membershipBand}><Membership /></div>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
