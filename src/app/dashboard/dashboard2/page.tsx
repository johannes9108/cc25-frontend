"use client";
import styles from "./styles.module.css";
import { useState } from "react";

export default function dashboard2() {
  const [name, setName] = useState("Nextract");

  return (
    <div className={styles.container}>
      <h1>Welcome {name} to your Dashboard</h1>
      <h3>Manage your API´s, products and website content easily.</h3>
      <div className={styles.grid}>
        <div className={styles.dash + " " + styles.status}></div>
        <div className={styles.dash + " " + styles.products}></div>
        <div className={styles.dash + " " + styles.recent}></div>
        <div className={styles.dash + " " + styles.support}></div>
      </div>
      <button className={styles.button}>Go to your API settings</button>
    </div>
  );
}
