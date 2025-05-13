"use client"
import logo from "../../public/Nextract-logo.svg"
import hero from "../../public/hero-landing-page.png"
import Image from "next/image";
import styles from "./landingPage.module.css"

export default function LandingPage() {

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
              <button className={styles.signupBtn}>Sign Up</button>
              <button className={styles.signinBtn}>Sign In</button>
            </div>
          </section>
          <Image src={hero} alt="hero" className={styles.hero}/>
        </div>
      </main>
    );
  }
  