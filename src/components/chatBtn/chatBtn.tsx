'use client';

import { useState } from "react";
import styles from "./styles.module.css";
import { MdOutlineSupportAgent } from "react-icons/md";
import ChatWindow from "./chatWindow";

export default function ChatBtn() {
  const [clicked, setClicked] = useState(false);

  return (
    <>
      <button className={styles.chatBtn} onClick={() => setClicked(true)}>
        <MdOutlineSupportAgent className="w-100 h-10" />
      </button>

      {clicked && <ChatWindow onClose={() => setClicked(false)}
        sessionId={null} />}
    </>
  );
}
