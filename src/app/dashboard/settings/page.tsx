"use client";
import styles from "./styles.module.css";
import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Allan Croftmans");

  return (
    <div className={styles.container}>
      <div className={styles.settings}>
        <div className={styles.div}>
          <h2 className={styles.h2}>Language</h2>
          <select className={styles.select} name="" id="">
            <option value="English">English</option>
          </select>
        </div>

        <div className={styles.div}>
          <h2 className={styles.h2}>Profile</h2>
          <div className={styles.change}>
            <input
              className={styles.input + " " + styles.name}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button>Change</button>
          </div>
          <input className={styles.input} type="text" placeholder="" />
        </div>

        <div className={styles.div}>
          <h2 className={styles.h2}>Preferences</h2>
          <div className={styles.preferences}>
            <p>Email notifications </p>
            <input type="checkbox" />
          </div>
        </div>
      </div>
      <button className={styles.button}>Save settings</button>
    </div>
  );
}
