"use client";

import { useState } from "react";
import styles from "./styles.module.css";

export default function dashboard2() {
  const [name, setName] = useState("Nextract");

  return (
    <div className={styles.container}>
      <h1>Welcome {name} to your Dashboard</h1>
      <h3>Manage your APIs, products and website content easily.</h3>
      <div className={styles.grid}>
        <div className={styles.dash + " " + styles.status}>
          <h3>API Status</h3>
        </div>
        <div className={styles.dash + " " + styles.products}>
          <h3>Number of Products</h3>
        </div>
        <div className={styles.dash + " " + styles.recent}>
          <h3>Recent Activity</h3>
        </div>
        <div className={styles.dash + " " + styles.support}>
          <h3>Support Replies</h3>
        </div>
      </div>
      <button className={styles.button}>Go to your API settings</button>
    </div>
  );
}
