"use client";

import LoginForm from "../components/LoginForm";
import SignupForm from "@/components/SignupForm";
import ContactTrigger from "@/components/ContactTrigger";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [clicked, setClicked] = useState(false);

  const changeView = () => {
    setClicked((prev) => !prev);
  };

  return (
    <main className="signup-login-main">
      <div className={clicked ? `welcome-div register` : `welcome-div`}>
        <h1>Welcome to HJDSHSJ</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vulputate ut
          laoreet velit ma.
        </p>
        <img
          src="https://atb-tech.com/wp-content/uploads/2017/04/New-Tech-Gadgets-for-2017.jpg"
          alt="tech"
        />
        <p className="signup-login-redirect">
          {clicked ? `Already have an account? ` : `Not registered? `}
          <span onClick={changeView}>Click here</span>
        </p>
      </div>
      <LoginForm clicked={clicked} />
      <SignupForm clicked={clicked} />
      {/* <ContactTrigger /> */}
    </main>
  );
}
