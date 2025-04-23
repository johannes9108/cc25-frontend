"use client";

import { KeyList } from "./KeyList";
import { useState } from "react";
import { JsonViewer } from "./JsonView";

interface ConverterProps {
  data: Object[];
}

export const Converter = ({ data }: ConverterProps) => {
  const [chosenKeys, setChosenKeys] = useState<string[]>([]);
  const [saved, setSaved] = useState<boolean>(false);

  const handleToggle = (key: string) => {
    setChosenKeys((prevKeys) =>
      prevKeys.includes(key) ? prevKeys.filter((k) => k !== key) : [...prevKeys, key]
    );
  };

  function extractKeyValuePairs(arr: Object[]): { key: string; value: any }[] {
    const keyValuePairs: { key: string; value: any }[] = [];
    function findPairs(obj: any, prefix = ""): void {
      if (Array.isArray(obj)) {
        if (obj.every((item) => typeof item !== "object" || item === null)) {
          keyValuePairs.push({ key: prefix, value: obj });
        } else {
          obj.forEach((item, i) => findPairs(item, `${prefix}[${i}]`));
        }
      } else if (typeof obj === "object" && obj !== null) {
        for (const [key, value] of Object.entries(obj)) {
          if (key === "products") {
            keyValuePairs.push({ key: key, value });
            return;
          }
          if (Array.isArray(value)) {
            if (value.every((item) => typeof item !== "object" || item === null)) {
              keyValuePairs.push({ key, value });
            } else {
              value.forEach((item, i) => findPairs(item, `${key}[${i}]`));
            }
          } else if (typeof value === "object" && value !== null) {
            keyValuePairs.push({ key: key, value });
          } else {
            keyValuePairs.push({ key, value });
          }
        }
      }
    }

    arr.forEach((obj) => findPairs(obj));
    return keyValuePairs;
  }

  const keys2 = extractKeyValuePairs(data);

  const newObj = keys2.reduce((acc: any, obj) => {
    if (chosenKeys.includes(obj.key)) {
      acc[obj.key] = obj.value;
    }
    return acc;
  }, {});

  const handleSave = () => {
    setSaved(!saved);
  };

  return (
    <div className="convert-container">
      <ul className="list bg-base-100 rounded-box shadow-md">
        {keys2.map((item, index) => (
          <KeyList onToggle={handleToggle} keyName={item.key} index={index} key={index}></KeyList>
        ))}
      </ul>
      <button className="btn btn-soft btn-accent" onClick={handleSave}>
        Submit
      </button>
      {saved === true ? <JsonViewer json={newObj} /> : ""}
    </div>
  );
};
