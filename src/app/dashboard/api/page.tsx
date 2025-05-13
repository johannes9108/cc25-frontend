"use client";
import { useState, useMemo } from "react";
import { useAPIStore, useDataStore, useAllDataStore, useChosenKeysStore, useShowPreviewStore } from "@/lib/store";
import { Converter } from "@/components/Converter";
import { JsonViewer } from "@/components/JsonView";
import { extractKeyValuePairs } from "@/utils/extractKeyValuePairs";
import type { KeyValuePair } from "@/utils/extractKeyValuePairs";
import ApiPreviewModal from "@/components/ApiPreviewModal/ApiPreviewModal";
import { fetchData } from "@/utils/fetchData";
import Cookies from "js-cookie";
import FileUpload from "@/components/FileUpload";
import styles from "./api.module.css"

type FilteredData = {
  key: string;
  value: any;
};

type ParsedObject = Record<string, any>;

export default function Api() {
  const [toggleJson, setToggleJson] = useState(false);
  const [showModal, setShowModal] = useState(false);

  //#region states
  let api = useAPIStore((state) => state.api);
  let data = useDataStore((state) => state.data);
  let allData = useAllDataStore((state) => state.allData);
  let chosenKeys = useChosenKeysStore((state) => state.chosenKeys);
  let showPreview = useShowPreviewStore((state) => state.showPreview);

  //#endregion
  //#region setStates
  const setApi = useAPIStore((state) => state.setApi);
  const setData = useDataStore((state) => state.setData);
  const setAllData = useAllDataStore((state) => state.setAllData);
  const setShowPreview = useShowPreviewStore((state)=> state.setShowPreview);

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
    <div className={styles.container}>
       <div className={styles.buttoncontainer}>
        <button
            className={!toggleJson ? styles.activeLeft: styles.inactive}
            onClick={() => {
              setToggleJson((false));
            }}
          >
            Simple view
          </button>
          <button
            className={toggleJson ? styles.activeRight : styles.inactive}
            onClick={() => {
              setToggleJson((true));
            }}
          >
            Advanced view
          </button>
       </div>

       
      <div className={styles.inputContanier}>
        <label>URL</label>
        
        <div className={styles.urlInput}>
          <input
              type="text"
              name="api"
              id="api"
              placeholder="API URL"
              className={styles.apiInput}
              value={api}
              onChange={(event) => setApi(event.target.value)}
            />
            <div className={styles.file}> 
              <FileUpload/>
            </div>

            <button
              className={styles.submitButton}
              onClick={() => {
                fetchData(api, "/1", setData);
                fetchData(api, "", setAllData);
              }}
            >
              Submit
            </button>
        </div>

        <label>API Key</label>
        <input
          type="text"
          name="api-key"
          placeholder="API KEY"
          id="api-key"
          className={styles.apiInput} 
          />
        
    </div>

      <div className={styles.keyContainer}>
        {data.length === 0 ? (
          <p> Api key list </p>
        ) : toggleJson ? (
          <JsonViewer json={allData} />
        ) : (
          <Converter data={data} />
        )}
        
      </div>
      <div className={styles.saveConnectButtonContainer}>
      <button className={styles.buttonConnect} onClick={() => setShowPreview()}>
      Preview
    </button>
      <button className={styles.buttonSave} onClick={saveData}>
          Save
        </button>
      </div>
    </div>
  );
}
