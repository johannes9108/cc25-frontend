/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import ContactForm from "../contactModal/ContactForm"; // se till att sökvägen stämmer
import { MdOutlineSupportAgent } from "react-icons/md";
import Link from "next/link";

export default function ChatBtn() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <>
      <Link href="/dashboard/contact">
        <button className={styles.chatBtn}>
          <MdOutlineSupportAgent className="w-100 h-10" />
        </button>
      </Link>

      {/* {clicked ? <ContactForm isOpen={clicked} onClose={handleClick} /> : null} */}
    </>
  );
}
