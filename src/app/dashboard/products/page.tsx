"use client";

import { useEffect, useState } from "react";
import ProductList from "@/components/productlist/ProductList";
import { helpButton as HelpButton } from "@/components/HelpButton/helpBtn";
import Cookies from "js-cookie";
import styles from "./styles.module.css";

export default function Products() {
  const [finishedApis, setFinishedApis] = useState([]);
  const [selectedApi, setSelectedApi] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    const userId = JSON.parse(Cookies.get("userData") || "{}").id;
    console.log(userId);

    fetch("http://localhost:3000/dashboard/users/finishedapis", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error();
        }
        return res.json();
      })
      .then((data) => {
        setData(data);
        setFinishedApis(data[selectedApi].items);
      })

      .catch((err) => {
        console.log(err);
      });
  }, [selectedApi]);

  return (
    <>
      <div className={styles.productsContainer}>
        <select
          name="select"
          id="select"
          className={styles.select}
          onChange={(e) =>
            setSelectedApi(+(e.target as HTMLSelectElement).value)
          }
        >
          {data.map((item: { APIname: string }, index) => (
            <option key={index} value={index}>
              {item.APIname}
            </option>
          ))}
        </select>
        {/* <HelpButton title={"hello"} /> */}
        <ProductList allProducts={finishedApis} />
      </div>
    </>
  );
}
