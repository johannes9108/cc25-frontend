"use client";
import "../globals.css";
import Link from "next/link";

export default function AsideNav() {
  return (
    <ul className="aside-nav">
      <li key="api">
        <Link href="/api">API</Link>
      </li>
      <li key="preview">
        <Link href="/preview">Preview</Link>
      </li>
    </ul>
  );
}
