"use client";

import { use, useEffect, useState } from "react";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import {
  useOriginalAPIStore,
  useAPIKeyStore,
  useApiIdStore,
} from "@/lib/store";
import { set } from "react-hook-form";
import Cookies from "js-cookie";

interface Api {
  id: string;
  items: {}[];
  APIname: string;
}

export default function Dashboard() {
  const [name, setName] = useState<string>("Nextract");
  const [apiList, setApiList] = useState<Api[]>([]);
  const [productCount, setProductCount] = useState<number>(0);

  const userId = Cookies.get("userData");

  let APIKey = useAPIKeyStore((state) => state.key);

  const setApiId = useApiIdStore((state) => state.setId);
  const setApi = useOriginalAPIStore((state) => state.setApi);
  const setAPIkey = useAPIKeyStore((state) => state.setKey);

  const router = useRouter();

  useEffect(() => {
    setAPIkey("");
    setApi("");
    fetch("http://localhost:3000/dashboard/users/finishedapis", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        //Ta bord denna och lägg till dynamiskt
        userId: JSON.parse(userId!).id,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Server responded with error: ${response.status} ${response.statusText}`
          );
        }
        return response.json();
      })
      .then((data) => {
        setApiList(data);
        data.forEach((item: any) => {
          if (item.items) {
            setProductCount((prevCount) => prevCount + item.items.length);
          }
        });
      })
      .catch((error) => {
        console.error("Error:", error);
        setApiList([]);
      });
  }, []);

  const handleClick = (apiUrl: any) => {
    setApi(apiUrl.originalApi.apiUrl);
    //Utrymme för apiKey
    setAPIkey("Test");
    setApiId(apiUrl.id);
    router.push("/dashboard/api?preset=true");
  };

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
          <h4>{productCount}</h4>
        </div>
        <div className={styles.dash + " " + styles.recent}>
          <h3>Recent Activity</h3>
          <ul>
            {Array.isArray(apiList) &&
              apiList.map((item, index) => {
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        handleClick(item);
                      }}
                      className={styles.button}
                    >
                      {item.APIname ? item.APIname : "Unnamed API: " + index}
                    </button>
                  </li>
                );
              })}
          </ul>
        </div>
        <div className={styles.dash + " " + styles.support}>
          <h3>Support Replies</h3>
        </div>
      </div>
      <button className={styles.button}>Go to your API settings</button>
    </div>
  );
}
