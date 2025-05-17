"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import ContactModal from "../contactModal/ContactModal"; // se till att sökvägen stämmer
import { MdOutlineSupportAgent } from "react-icons/md";

export default function ChatBtn() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <>
      <button onClick={handleClick} className={styles.chatBtn}>
        <MdOutlineSupportAgent className="w-100 h-10" />
      </button>
      {clicked ? <ContactModal isOpen={clicked} onClose={handleClick} /> : null}
    </>
  );
}
