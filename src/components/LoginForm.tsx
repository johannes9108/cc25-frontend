"use client";

import "../app/globals.css";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Cookies from "js-cookie";

interface LogInFormInput {
  email: string;
  password: string;
}

export default function LoginForm({clicked}: any) {
  /* TODO: ta in auth context */
  const router = useRouter();
  const authContext = useAuth();

  if (!authContext) {
    throw new Error("AuthContext is missing");
  }

  const { login } = authContext;
  const { register, handleSubmit } = useForm<LogInFormInput>();
  const onSubmit: SubmitHandler<LogInFormInput> = async (data) => {
    try {
      /* Här vi fetchar från vår backend sen. */
      const response = await fetch("http://localhost:3000/dashboard/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        alert("Wrong user or password");
        console.log(response);
      } else {
        const responseData = await response.json();
        login(responseData.token, responseData.user);
        localStorage.setItem("user", responseData.user.email);

        Cookies.set("userData", JSON.stringify(responseData.user));
        router.push("/dashboard");
      }
    } catch (error) {
      alert(`No connection to server, error: ${error}`);
    }
  };

  return (
    <div className={clicked ? `login-container register`: `login-container`}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset>
          <label className="input validator">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
            </svg>
            <input
              type="email"
              placeholder="mail@site.com"
              required
              {...register("email", { required: true })}
              disabled={clicked ? true : false}
            />
          </label>
          <p className="validator-hint hidden">{`Enter valid email address, must include "@"`}</p>
        </fieldset>

        <fieldset>
          <label className="input validator">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
              </g>
            </svg>
            <input
              type="password"
              required
              placeholder="Password"
              {...register("password", { required: true })}
              disabled={clicked ? true : false}
            />
          </label>
          <p className="validator-hint hidden">
            Must be more than 8 characters, including
            <br />
            At least one number
            <br />
            At least one lowercase letter
            <br />
            At least one uppercase letter
          </p>
        </fieldset>

        <button type="submit" disabled={clicked ? true : false}>Submit</button>
      </form>
{/*       <p className="signup-login-redirect">
        Not registered?{" "}
        <Link href="/sign-up" className="underline">
          Click here
        </Link>
      </p> */}
    </div>
  );
}
