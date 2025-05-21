"use client";
//#region Imports
import { useState, useMemo, useEffect } from "react";
import {
  useAPIStore,
  useDataStore,
  useAllDataStore,
  useChosenKeysStore,
  useShowPreviewStore,
  useAPIKeyStore,
  useOriginalAPIStore,
  useApiIdStore,
} from "@/lib/store";
import { Converter } from "@/components/apiComponents/Converter";
import { JsonViewer } from "@/components/apiComponents/JsonView";
import { extractKeyValuePairs } from "@/utils/extractKeyValuePairs";
import type { KeyValuePair } from "@/utils/extractKeyValuePairs";
import { fetchData } from "@/utils/fetchData";
import Cookies from "js-cookie";
import FileUpload from "@/components/apiComponents/FileUpload";
import styles from "./api.module.css";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import ConfirmationModal from "@/components/apiComponents/confirmationModal";
//#endregion


type FilteredData = {
  key: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ParsedObject = Record<string, any>;

export default function Api() {
  const [toggleJson, setToggleJson] = useState(false);
  const [apiKey, setApiKey] = useState<string>("");
  const [isUpdateMode, setIsUpdateMode] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [apiName, setApiName] = useState<string>("");
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(
    null
  );

  const searchParams = useSearchParams();
  const preset = searchParams.get("preset");

  const router = useRouter();

  //#region states
  const api = useAPIStore((state) => state.api);
  const originalApiKey = useAPIKeyStore((state) => state.key);
  const data = useDataStore((state) => state.data);
  const allData = useAllDataStore((state) => state.allData);
  const chosenKeys = useChosenKeysStore((state) => state.chosenKeys);
  const originalApi = useOriginalAPIStore((state) => state.originalAPI);
  const APIId = useApiIdStore((state) => state.id);

  //#endregion
  //#region setStates
  const setApi = useAPIStore((state) => state.setApi);
  const setData = useDataStore((state) => state.setData);
  const setAllData = useAllDataStore((state) => state.setAllData);
  const setShowPreview = useShowPreviewStore((state) => state.setShowPreview);
  /* const setAPIkey = useAPIKeyStore((state) => state.setKey); */
  /* const setOriginalApi = useOriginalAPIStore((state) => state.setApi); */
  /* const setAPIId = useApiIdStore((state) => state.setId); */

  //#endregion
  //#region clearStates
  /* const clearApi = useAPIStore((state) => state.clearApi); */
  const clearKey = useAPIKeyStore((state) => state.clearKey);
  const clearOriginalApi = useOriginalAPIStore((state) => state.clearApi);
  const clearAPIId = useApiIdStore((state) => state.clearId);
  const resetChosenKeys = useChosenKeysStore((state) => state.resetChosenKeys);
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

  //#region SaveData, Flytta denna?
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
              APIname: apiName.charAt(0).toUpperCase() + apiName.slice(1),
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

  //#endregion

  //#region UpdateApi, Flytta denna?
  async function updateApi() {
    const updatedData = parseFlatArray(filteredData);

    try {
      const updatedAPI = await fetch(
        "http://localhost:3000/dashboard/users/update-api",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: updatedData,
            APIId: APIId,
          }),
        }
      );
      const result = await updatedAPI.json();
      console.log("Updated result:", result);
    } catch (error) {
      console.error("Error updating API:", error);
    }
    router.push("/dashboard");
  }

  //#endregion

  useEffect(() => {
    if (preset === "true" && originalApi) {
      fetchData(originalApi, "/1", setData);
      fetchData(originalApi, "", setAllData);
      setIsUpdateMode(true);
    } else {
      clearOriginalApi();
      clearKey();
      clearAPIId();
      data.length = 0;
      setIsUpdateMode(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);
  useEffect(() => {
    if (isUpdateMode) {
      resetChosenKeys();
    }
  }, [isUpdateMode, resetChosenKeys]);

  return (
    <>
      {showModal ? (
        <>
        {/* Göra modal till komponent */}
        <div className={styles.modalContainer}>
          <div className={styles.modalContent}>
            <label>Please name your API</label>
            <input
              type="text"
              onChange={(e) => {
                setApiName(e.target.value);
              }}
            />
            {/*Göra knappar till komponenter med props?*/}
            <button
              className={styles.buttonSave}
              onClick={() => {
                saveData();
                setConfirmationMessage("API saved successfully!");
                setShowModal(!showModal);
              }}
            >
              Save
            </button>
            <button
              className={styles.closebutton}
              onClick={() => setShowModal(!showModal)}
            >
              Close
            </button>
          </div>
        </div>
        </>
      ) : (
        ""
      )}
       {confirmationMessage && (
          <ConfirmationModal
            isOpen={true}
            message={confirmationMessage}
            onConfirm={() => {
              setConfirmationMessage(null);
            }}
            onClose={() => {
              setConfirmationMessage(null);
            }}
          />
        )}
      <div className={styles.container}>
        <div className={styles.buttoncontainer}>
          <button
            className={!toggleJson ? styles.activeLeft : styles.inactive}
            onClick={() => {
              setToggleJson(false);
            }}
          >
            Simple view
          </button>
          <button
            className={toggleJson ? styles.activeRight : styles.inactive}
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

            <button
              className={styles.submitButton}
              onClick={() => {
                fetchData(api, "/1", setData);
                fetchData(api, "", setAllData);
              }}
            >
              Submit
            </button>
            <div className={styles.file}>
              <FileUpload />
            </div>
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
            <p> </p>
          ) : toggleJson ? (
            <>
              <h2 className={styles.sectionTitle}>
                View: Your Data in JSON Format
              </h2>
              <p className={styles.subText}>
                This is the structured JSON representation of the file you
                uploaded. You can use it for API integration, validation, or as
                a reference for further processing.
              </p>
              <JsonViewer json={allData} />
            </>
          ) : (
            <Converter data={data} />
          )}
        </div>

        <div className={styles.saveConnectButtonContainer}>
          {originalApi ? (
            <>
              <button onClick={updateApi} className={styles.buttonConnect}>
                Update
              </button>{" "}
              <button className={styles.buttonSave}>Cancel</button>
            </>
          ) : (
            <>
              <button
                className={styles.buttonConnect}
                onClick={() => {
                  if (chosenKeys && chosenKeys.length > 0) {
                    setShowPreview();
                  }
                }}
              >
                Preview
              </button>
              <button
                className={styles.buttonSave}
                onClick={() => {
                  if (
                    api &&
                    api.trim().length > 0 &&
                    chosenKeys &&
                    chosenKeys.length > 0
                  ) {
                    setShowModal(!showModal);
                  }
                }}
              >
                Save
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
