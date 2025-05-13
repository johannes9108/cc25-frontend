"use client";
import "../../app/globals.css";
import Link from "next/link";
import { LogoutBtn } from "../LogoutButton/logoutBtn";

export default function AsideNav() {
  return (
    <ul className="aside-nav">
      <li>{"{ Logo }"}</li>
      <Link href="/dashboard">
        <li key="dashboard">Dashboard</li>
      </Link>
      <Link href="/dashboard/api">
        <li key="api">API</li>
      </Link>
      <Link href="/dashboard/products">
        <li key="products">Products</li>
      </Link>
      <Link href="/dashboard/preview">
        <li key="preview">Preview</li>
      </Link>
      <Link href="/dashboard/settings">
        <li key="settings">Settings</li>
      </Link>
      <LogoutBtn />
    </ul>
  );
}
