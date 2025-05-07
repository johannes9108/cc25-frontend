"use client";
import styles from "./styles.module.css";
import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Allan Croftmans");

  return (
    <div className={styles.container}>
      <div className={styles.settings}>
        <h2 className={styles.h2}>Language</h2>
        <select className={styles.select} name="" id="">
          <option value="English">English</option>
        </select>
        <h2 className={styles.h2}>Profile</h2>
        <input className={styles.input} type="text" placeholder={name} />
        <input className={styles.input} type="text" placeholder="" />
        <h2 className={styles.h2}>Preferences</h2>
        <input type="text" />
        <div className={styles.preferences}>Email notifications </div>
      </div>
      <button className={styles.button}>Save settings</button>
    </div>
  );
}
