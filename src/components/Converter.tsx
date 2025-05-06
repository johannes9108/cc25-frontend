"use client";

import { useState, useMemo } from "react";
import { JsonViewer } from "./JsonView";
import { KeyList } from "./KeyList";
import { useChosenKeysStore } from "@/lib/store";
import { extractKeyValuePairs } from "@/utils/extractKeyValuePairs";
import type { KeyValuePair } from "@/utils/extractKeyValuePairs";

interface ConverterProps {
  data: object[];
}

export const Converter = ({ data }: ConverterProps) => {
  const { chosenKeys, setChosenKeys } = useChosenKeysStore();
  const [saved, setSaved] = useState(false);

  const keyValuePairs = useMemo<KeyValuePair[]>(() => extractKeyValuePairs(data), [data]);

  const filteredData = useMemo(() => {
    return keyValuePairs.reduce((acc: any, { key, value }) => {
      if (chosenKeys.includes(key)) {
        acc[key] = value;
      }
      return acc;
    }, {});
  }, [keyValuePairs, chosenKeys]);

  const handleToggle = (key: string) => {
    setChosenKeys(
      chosenKeys.includes(key) ? chosenKeys.filter((k) => k !== key) : [...chosenKeys, key]
    );
  };

  return (
    <div className="convert-container">
      <ul className="list bg-base-100 rounded-box shadow-md">
        {keyValuePairs.map((item, index) => (
          <KeyList key={index} keyName={item.key} index={index} onToggle={handleToggle} />
        ))}
      </ul>
      <button className="btn btn-soft btn-accent mt-4" onClick={() => setSaved((prev) => !prev)}>
        Submit
      </button>
      {saved && <JsonViewer json={filteredData} />}
    </div>
  );
};
