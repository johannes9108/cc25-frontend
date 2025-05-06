"use client";

import AsideNav from "@/components/layout/AsideNav";

export default function Account() {
  const email = localStorage.getItem("user");
  return (
    <div className="flex bg-amber-500">
      <AsideNav />
      <div className="flex flex-col gap-2 mt-7 bg-blue-500 w-full p-2">
        <h1 className="font-extrabold text-lg">Account</h1>
        <p>Signed in as: {email}</p>
        <p className="font-bold">My API:s:</p>
        <ul></ul>
      </div>
    </div>
  );
}
