"use client";

import { useEffect, useState } from "react";

type Data = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

type FilteredData = {
  [key: string]: string | number | boolean;
};

export default function CheckApi() {
  const [allData, setAllDatan] = useState<Data[]>([]);
  const [possibleKeys, setPossibleKeys] = useState<string[]>([]);
  const [chosenKeys, setChosenKeys] = useState<string[]>([]);
  const [finsihedData, setFinsihedData] = useState<FilteredData[]>([]);

  const fetchApi = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
        {
          method: "GET",
        }
      );

      const data = await response.json();
      setAllDatan(data);
      const keys = Object.keys(data[0]);
      setPossibleKeys(keys);
      // console.log(keys);
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setChosenKeys((prev) =>
      checked ? [...prev, value] : prev.filter((item) => item !== value)
    );
    console.log(finsihedData);
  };

  useEffect(() => {
    if (chosenKeys.length > 0) {
      const filteredData = allData.map((item) => {
        const filteredItem: FilteredData = {};
        chosenKeys.forEach((key) => {
          filteredItem[key] = item[key as keyof Data];
        });
        return filteredItem;
      });
      setFinsihedData(filteredData);
    } else {
      setFinsihedData([]);
    }
  }, [chosenKeys, allData]);

  return (
    <div>
      <div>
        <ul>
          {possibleKeys.map((key) => (
            <li key={key}>
              <input
                onChange={handleCheckboxChange}
                type="checkbox"
                name="checkbox"
                value={key}
                checked={chosenKeys.includes(key)}
              />
              {key}
            </li>
          ))}
        </ul>
        <button onClick={fetchApi}>Get API Keys</button>
      </div>
      <div>
        <ul>
          {finsihedData.map((item, index) => (
            <li key={index}>
              {Object.entries(item).map(([key, value]) => (
                <div key={key}>
                  <strong>{key}:</strong> {String(value)}
                </div>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
