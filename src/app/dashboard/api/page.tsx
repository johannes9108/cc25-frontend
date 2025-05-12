"use client";
import { useState, useMemo, useEffect, use } from "react";
import {
  useAPIStore,
  useDataStore,
  useAllDataStore,
  useChosenKeysStore,
  useShowPreviewStore,
  useAPIKeyStore,
  useOriginalAPIStore,
} from "@/lib/store";
import { Converter } from "@/components/Converter";
import { JsonViewer } from "@/components/JsonView";
import { extractKeyValuePairs } from "@/utils/extractKeyValuePairs";
import type { KeyValuePair } from "@/utils/extractKeyValuePairs";
import { fetchData } from "@/utils/fetchData";
import Cookies from "js-cookie";
import FileUpload from "@/components/FileUpload";
import styles from "./api.module.css";
import { useSearchParams } from "next/navigation";

type FilteredData = {
  key: string;
  value: any;
};

type ParsedObject = Record<string, any>;

export default function Api() {
  const [toggleJson, setToggleJson] = useState(false);
  const [apiKey, setApiKey] = useState<string>("");

  const searchParams = useSearchParams();
  const preset = searchParams.get("preset");

  //#region states
  let api = useAPIStore((state) => state.api);
  let originalApiKey = useAPIKeyStore((state) => state.key);
  let data = useDataStore((state) => state.data);
  let allData = useAllDataStore((state) => state.allData);
  let chosenKeys = useChosenKeysStore((state) => state.chosenKeys);
  let showPreview = useShowPreviewStore((state) => state.showPreview);
  let originalApi = useOriginalAPIStore((state) => state.originalAPI);

  //#endregion
  //#region setStates
  const setApi = useAPIStore((state) => state.setApi);
  const setData = useDataStore((state) => state.setData);
  const setAllData = useAllDataStore((state) => state.setAllData);
  const setShowPreview = useShowPreviewStore((state) => state.setShowPreview);
  const setAPIkey = useAPIKeyStore((state) => state.setKey);
  const setOriginalApi = useOriginalAPIStore((state) => state.setApi);

  //#endregion
  //#region clearStates
  const clearApi = useAPIStore((state) => state.clearApi);
  const clearKey = useAPIKeyStore((state) => state.clearKey);
  const clearOriginalApi = useOriginalAPIStore((state) => state.clearApi);
  //#endregion

  const keyValuePairs = useMemo<KeyValuePair[]>(
    () => extractKeyValuePairs(allData),
    [allData]
  );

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

        const createFinishedAPI = await fetch(
          "http://localhost:3000/dashboard/users/save-api",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              items: savedData,
              userId: userId,
              apiUrl: api,
              apiKey: apiKey,
            }),
          }
        );
        const result = await createFinishedAPI.json();
        console.log("Saved result:", result);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }

  useEffect(() => {
    if (preset === "true" && originalApi) {
      fetchData(originalApi, "/1", setData);
      fetchData(originalApi, "", setAllData);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    } else {
      clearOriginalApi();
      clearKey();
      data.length = 0;
    }
  }, [api]);

  // TODO: State-variabel med user-id osv som ändras när man loggar in
  // TODO: Be användare att döpa API:n
  return (
    <div className={styles.container}>
      <div className={styles.buttoncontainer}>
        <button
          className={!toggleJson ? styles.active : styles.inactive}
          onClick={() => {
            setToggleJson(false);
          }}
        >
          Simple view
        </button>
        <button
          className={toggleJson ? styles.active : styles.inactive}
          onClick={() => {
            setToggleJson(true);
          }}
        >
          Advanced view
        </button>
      </div>

      <div className={styles.inputContanier}>
        <label>URL</label>

        <div className={styles.urlInput}>
          <input
            disabled={originalApi ? true : false}
            type="text"
            name="api"
            id="api"
            placeholder="API URL"
            className={styles.apiInput}
            value={originalApi ? originalApi : api}
            onChange={(event) => setApi(event.target.value)}
          />
          <div className={styles.file}>
            <FileUpload />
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
          disabled={originalApiKey ? true : false}
          type="text"
          name="api-key"
          placeholder={originalApiKey ? "**********" : "API Key"}
          id="api-key"
          className={styles.apiInput}
          onChange={(event) => setApiKey(event.target.value)}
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
      <div>
        <button
          className={styles.buttonConnect}
          onClick={() => setShowPreview()}
        >
          Preview
        </button>
        <button className={styles.buttonSave} onClick={saveData}>
          Save
        </button>
      </div>
    </div>
  );
}
