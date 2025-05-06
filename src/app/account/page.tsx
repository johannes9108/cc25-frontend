"use client";

import AsideNav from "@/components/layout/AsideNav";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

export default function Account() {
  const [user, setUser] = useState();
  const [test, setTest] = useState<any[]>([]);

  async function getFinishedAPIs() {
    try {
      const userData = Cookies.get("userData");
      if (userData) {
        const parsedUserData = JSON.parse(userData);
        const userId = parsedUserData.id;
        const userEmail = parsedUserData.email;

        const response = await fetch("http://localhost:3000/dashboard/users/finishedapis", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: userId,
          }),
        });
        setUser(userEmail);
        const result = await response.json();
        setTest(result);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }
  useEffect(() => {
    getFinishedAPIs();
  }, []);

  useEffect(() => {
    console.log(test);
  }, [getFinishedAPIs]);
  return (
    <div className="flex">
      <AsideNav />
      <div className="flex flex-col gap-2 mt-7 w-full p-2">
        <h1 className="font-extrabold text-lg">Account</h1>
        <p>Signed in as: {user}</p>
        <p className="font-bold">My API:s:</p>
        <div>
          {test && test.length > 0
            ? test.map((item) => (
                <div key={item.id}>
                  <p>
                    <span className="font-extrabold">{item.id} :</span>{" "}
                  </p>{" "}
                  <ul>
                    {item.items.map((a: any) => (
                      <li key={a.id}>- {a.title}</li>
                    ))}
                  </ul>
                </div>
              ))
            : "No APIs found"}
        </div>
      </div>
    </div>
  );
}
