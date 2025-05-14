import React from 'react'
import { useRouter } from "next/navigation";
import styles from './styles.module.css'
import Cookies from 'js-cookie';




export const LogoutBtn: React.FC = () => {
    const router = useRouter();
    const onLogout = () => {
            Object.keys(Cookies.get()).forEach(cookieName => {
              Cookies.remove(cookieName);
            });
            router.push("/");
      };
  return (
    <button className={styles.logoutButton} onClick={onLogout}>
    Log out
  </button>
  )
}
