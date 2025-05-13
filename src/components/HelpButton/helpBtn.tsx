import React from "react";
import styles from "./styles.module.css";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";

interface HelpButtonProps {
  title: string;
}

export const helpButton = ({ title }: HelpButtonProps) => {
  return (
    <div className={styles.helpIcon} title={title}>
      <HiOutlineQuestionMarkCircle />
    </div>
  );
};

/// <HelpButton title={"hello"} />
////import { helpButton as HelpButton } from "@/components/HelpButton/helpBtn";
