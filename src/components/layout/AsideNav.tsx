"use client";
import "../../app/globals.css";
import styles from './styles.module.css'
import Link from "next/link";
import Image from "next/image";
import logo from "../../public/Nextract-logo.svg";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { FaKey } from "react-icons/fa6";
import { AiOutlineProduct } from "react-icons/ai";
import { VscOpenPreview } from "react-icons/vsc";
import { CiSettings } from "react-icons/ci";

export default function AsideNav() {
  return (
    <>
      <ul className={styles.asideNav}>
        <Image className={styles.NextLogo} src={logo} alt="Nextract logo" />
        <Link href="/dashboard">
          <li key="dashboard">
            <MdOutlineSpaceDashboard style={{ fontSize: "25px" }} />
            <p>Dashboard</p>
          </li>
        </Link>
        <Link href="/dashboard/api">
          <li key="api">
            <FaKey style={{ fontSize: "25px" }} />
            <p>API</p>
          </li>
        </Link>
        <Link href="/dashboard/products">
          <li key="products">
            <AiOutlineProduct style={{ fontSize: "25px" }} />
            <p>Products</p>
          </li>
        </Link>
        <Link href="/dashboard/preview">
          <li key="preview">
            <VscOpenPreview style={{ fontSize: "25px" }} />
            <p>Preview</p>
          </li>
        </Link>
        <Link href="/dashboard/settings">
          <li key="settings">
            <CiSettings style={{ fontSize: "25px" }} />
            <p>Settings</p>
          </li>
        </Link>
        <Link href="/dashboard/support">
        <li key="support">
          <p>Support</p>
        </li>
      </Link>

      </ul>
    </>
  );
}
