"use client"
import logo from "../../public/Nextract-logo.svg"
import hero from "../../public/hero-landing-page.png"
import mission from "../../public/ourMission.svg"
import Image from "next/image";
import styles from "./landingPage.module.css"
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  function handleClick() {
    router.push("/signup-login");
  }

    return (
      <main className={styles.main}>
        <header className={styles.header}>
          <Image src={logo} alt="logo" className={styles.logo} />
          <span>|</span>
          <ul className={styles.nav}>
            <li>Home</li>
            <li>Our mission</li>
            <li>Services</li>
            <li>Why us</li>
            <li>Reviews</li>
            <li>Contacts</li>
          </ul>
        </header>

        <div className={styles.content}>
          <section className={styles.text}>
            <h1>Connect Your APIs. 
            Preview Your Products. Publish with Ease.</h1>
            <p>Streamline your product management and API integrations with ease.</p>
            <div className={styles.buttons}>
              <button className={styles.signupBtn} onClick={handleClick}>Sign Up</button>
              <button className={styles.signinBtn} onClick={handleClick}>Sign In</button>
            </div>
          </section>
          <Image src={hero} alt="hero" className={styles.hero}/>
        </div>

        <div className={styles.mission}>
          <Image src={mission} alt="info"/>
          <section>
            <h1>Our mission</h1>
            <p>
            Nextract simplifies data retrieval for startups and small businesses. We eliminate technical barriers so you can easily connect with suppliers and product vendors, manage your data, and focus on growing your business—all without extensive coding knowledge or expensive development teams.
            </p>
          </section>
        </div>
      </main>
    );
  }
  