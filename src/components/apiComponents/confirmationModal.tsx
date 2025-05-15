import { FC } from "react";
import styles from "./confirmationmodal.module.css";
interface ConfirmationModalProps {
  isOpen: boolean;
  message: string;
  onConfirm: () => void;
}

const ConfirmationModal: FC<ConfirmationModalProps> = ({
  isOpen,
  message,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.confirmationMessage}>
      <div>
        <p>{message}</p>
        <div>
          <button onClick={onConfirm}>OK</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
