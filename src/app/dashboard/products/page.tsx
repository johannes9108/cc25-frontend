"use client";

import { useEffect, useState } from "react";
import ProductList from "@/components/productlist/ProductList";
import { helpButton as HelpButton } from "@/components/HelpButton/helpBtn";
import Cookies from "js-cookie";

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

  // TODO: GÖR SÅ ATT VI INTE FETCHAR VARJE GÅNG
  console.log("data", data);
  return (
    <>
      <HelpButton title={"hello"} />
      <select
        name="select"
        id="select"
        className="w-1/2 bg-slate-200 p-2 m-auto"
        onChange={(e) => setSelectedApi(+(e.target as HTMLSelectElement).value)}
      >
        {data.map((item, index) => (
          <option key={index} value={index}>
            {index}
          </option>
        ))}
      </select>
      <ProductList allProducts={finishedApis} />
    </>
  );
}
