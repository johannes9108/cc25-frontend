"use client";
import AsideNav from "../../components/layout/AsideNav";
import { useAPIStore, useDataStore } from "@/lib/store";
import { Converter } from "../../components/Converter";
import { JsonViewer } from "../../components/JsonView";
import { useState } from "react";

export default function Three() {
  let api = useAPIStore((state) => state.api);
  let data = useDataStore((state) => state.data);
  const setApi = useAPIStore((state) => state.setApi);
  const setData = useDataStore((state) => state.setData);

  const [toggleJson, setToggleJson] = useState(false);

  const fetchApi = async () => {
    try {
      const response = await fetch(api + "/1", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const a = await response.json();
      if (response.ok) {
        setData([a]);
        setToggleJson(false);
      } else {
        alert("Error fetching!");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <main className="dashboard-main">
      <AsideNav />
      <div className="api-container">
        <label>Enter API here:</label>
        <input
          type="text"
          name="api"
          id="api"
          className="api-page-input"
          value={api}
          onChange={(event) => setApi(event.target.value)}
        />

        <div className="api-buttons">
          <button className="btn btn-soft btn-accent" onClick={fetchApi}>
            Submit
          </button>
          <button
            className="btn btn-soft btn-accent"
            onClick={() => setToggleJson((prev) => !prev)}
          >
            Change view
          </button>
        </div>
        <div className="content">
          {data.length === 0 ? (
            <p></p>
          ) : toggleJson ? (
            <JsonViewer json={data} />
          ) : (
            <Converter data={data} />
          )}
        </div>
      </div>
    </main>
  );
}
