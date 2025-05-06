"use client";
import { useState, useMemo, useEffect } from "react";

import AsideNav from "../../components/layout/AsideNav";
import {
  useAPIStore,
  useDataStore,
  useAllDataStore,
  useChosenKeysStore,
  useFilteredJsonDataStore,
} from "@/lib/store";
import { Converter } from "../../components/Converter";
import { JsonViewer } from "../../components/JsonView";
import { extractKeyValuePairs } from "@/utils/extractKeyValuePairs";
import type { KeyValuePair } from "@/utils/extractKeyValuePairs";
import { fetchData } from "@/utils/fetchData";
import Cookies from "js-cookie";

type FilteredData = {
  key: string;
  value: any;
};

type ParsedObject = Record<string, any>;

export default function Api() {
  const [toggleJson, setToggleJson] = useState(false);

  //#region states
  let api = useAPIStore((state) => state.api);
  let data = useDataStore((state) => state.data);
  let allData = useAllDataStore((state) => state.allData);
  let chosenKeys = useChosenKeysStore((state) => state.chosenKeys);

  //#endregion
  //#region setStates
  const setApi = useAPIStore((state) => state.setApi);
  const setData = useDataStore((state) => state.setData);
  const setAllData = useAllDataStore((state) => state.setAllData);

  //#endregion

  const keyValuePairs = useMemo<KeyValuePair[]>(() => extractKeyValuePairs(allData), [allData]);

  const filteredData = useMemo(() => {
    return keyValuePairs.filter(({ key }) => chosenKeys.includes(key));
  }, [keyValuePairs, chosenKeys]);

  function parseFlatArray(filteredData: FilteredData[]): ParsedObject[] {
    const seen = new Set();
    for (const entry of filteredData) {
      if (seen.has(entry.key)) break;
      seen.add(entry.key);
    }

    const fieldsPerObject = seen.size;
    const result: ParsedObject[] = [];

    for (let i = 0; i < filteredData.length; i += fieldsPerObject) {
      const obj: ParsedObject = {};
      for (let j = 0; j < fieldsPerObject; j++) {
        const entry = filteredData[i + j];
        if (entry) {
          obj[entry.key] = entry.value;
        }
      }
      result.push(obj);
    }
    return result;
  }

  async function saveData() {
    const savedData = parseFlatArray(filteredData);

    try {
      const userData = Cookies.get("userData");
      if (userData) {
        const parsedUserData = JSON.parse(userData);
        const userId = parsedUserData.id;

        const createFinishedAPI = await fetch("http://localhost:3000/dashboard/users/save-api", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: savedData,
            userId: userId,
          }),
        });
        const result = await createFinishedAPI.json();
        console.log("Saved result:", result);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }

  // TODO: State-variabel med user-id osv som ändras när man loggar in
  // TODO: Be användare att döpa API:n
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
          <button
            className="btn btn-soft btn-accent"
            onClick={() => {
              fetchData(api, "/1", setData);
              fetchData(api, "", setAllData);
            }}
          >
            Submit
          </button>
          <button
            className="btn btn-soft btn-accent"
            onClick={() => {
              setToggleJson((prev) => !prev);
            }}
          >
            Change view
          </button>
        </div>
        <div className="content">
          {data.length === 0 ? (
            <p> </p>
          ) : toggleJson ? (
            <JsonViewer json={allData} />
          ) : (
            <Converter data={data} />
          )}
          <button className="btn btn-soft btn-accent" onClick={saveData}>
            Save
          </button>
        </div>
      </div>
    </main>
  );
}
