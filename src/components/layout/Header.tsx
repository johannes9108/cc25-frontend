"use client";

import { usePathname } from "next/navigation";
import DropDownMenu from "../DropDownMenu/DropDownMenu";
import { LogoutBtn } from "../LogoutButton/logoutBtn";
import styles from "./styles.module.css";

export default function Header() {
  const pathname = usePathname();

  const currentPage =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname === "/"
      ? "Hem"
      : pathname.replace("/dashboard/", "").charAt(0).toUpperCase() +
        pathname.replace("/dashboard/", "").slice(1);

  const childElements = [];
  childElements.push(LogoutBtn);

  return (
    <header className={styles.header}>
      <h3> {currentPage} </h3>{" "}
    </header>
  );
}
