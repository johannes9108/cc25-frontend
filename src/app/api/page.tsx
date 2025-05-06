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
  let filteredJsonData = useFilteredJsonDataStore((state) => state.filteredJsonData);
  //#endregion
  //#region setStates
  const setApi = useAPIStore((state) => state.setApi);
  const setData = useDataStore((state) => state.setData);
  const setAllData = useAllDataStore((state) => state.setAllData);
  const setFilteredJsonData = useFilteredJsonDataStore((state) => state.setFilteredJsonData);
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

  function saveData() {
    const savedData = parseFlatArray(filteredData);
    setFilteredJsonData(savedData);
  }

  // TODO: Spara i Supabase i FinishedAPI-table.
  // TODO: State-variabel med user-id osv som ändras när man loggar in
  useEffect(() => {
    console.log("filteredJsonData:", filteredJsonData);
  }, [filteredJsonData]);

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
