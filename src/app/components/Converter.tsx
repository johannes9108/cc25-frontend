"use client";

import { KeyList } from "./KeyList";

interface ConverterProps {
  data: Object[];
}

export const Converter = ({ data }: ConverterProps) => {
  function extractKeys(i: Object[]): string[] {
    const keys: Set<string> = new Set();

    function findKeys(a: any): void {
      if (Array.isArray(a)) {
        a.forEach(findKeys);
      } else if (typeof a === "object" && a !== null) {
        Object.keys(a).forEach((key) => {
          keys.add(key);
          findKeys(a[key]);
        });
      }
    }
    i.forEach(findKeys);
    return Array.from(keys);
  }

  const keys = extractKeys(data);

  return (
    <div className="convert-container">
      <div className="convert-explainer">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Keys from API</li>
      </div>
      <ul className="list bg-base-100 rounded-box shadow-md">
        {keys.map((item, index) => (
          <KeyList keyName={item} index={index} key={index}></KeyList>
        ))}
      </ul>
    </div>
  );
};
