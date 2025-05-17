"use client";
export const dynamic = "force-dynamic";

import AsideNav from "@/components/layout/AsideNav";
import Header from "@/components/layout/Header";
import ChatBtn from "@/components/chatBtn/chatBtn";

export default function dashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="dashboard-container">
      <AsideNav />
      <div className="dashboard-container-right">
        <Header />
        {children}
      </div>
      <ChatBtn />
    </div>
  );
}
