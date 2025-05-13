import React from 'react'
import { useRouter } from "next/navigation";
import styles from './styles.module.css'
import Cookies from 'js-cookie';




export const LogoutBtn: React.FC = () => {
    const router = useRouter();
    const onLogout = async () => {
        try {
          const response = await fetch("http://localhost:3000/dashboard/users/logout", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            }
          });
    
          if (!response.ok) {
            alert("Could not logout");
            console.log(response);
          } else {
            Object.keys(Cookies.get()).forEach(cookieName => {
              Cookies.remove(cookieName);
            });
            router.push("/");
          }
        } catch (error) {
          alert(`No connection to server, error: ${error}`);
          console.log(error)
        }
      };
  return (
    <button className={styles.logoutButton} onClick={onLogout}>
    Log out
  </button>
  )
}
