"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./signup-login.module.css";

interface SignupFormInput {
  email: string;
  password: string;
  bussinessName: string;
}

export default function SignupForm({ clicked }: any) {
  const router = useRouter();

  const { register, handleSubmit } = useForm<SignupFormInput>();
  const onSubmit: SubmitHandler<SignupFormInput> = async (data) => {
    try {
      /* Här vi fetchar från vår backend sen. */
      const response = await fetch(`http://localhost:3000/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const responseData = await response.json();
        console.log(responseData);

        router.push("/"); // för att redirectas till login
      } else {
        throw new Error("Could not fetch from server");
      }
    } catch (error) {
      alert(`No connection to server, error: ${error}`);
    }
  };

  return (
    <div className={clicked ? `${styles.signupContainer} ${styles.register}` : `${styles.signupContainer}`}>
      <h2 className={`${styles.header} ${styles.signup}`}>Create your account</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset>
        <p className={styles.inputLabel}>Business name</p>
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
                <path d="M16 8a4 4 0 0 1-8 0"></path>
                <path d="M12 12v6"></path>
              </g>
            </svg>
            <input
              type="text"
              placeholder="Type your business name"
              required
              {...register("bussinessName", { required: true })}
              disabled={clicked ? false : true}
            />
          </label>
          <p className="validator-hint hidden">Must be more than 4 characters</p>
        </fieldset>
        
        <fieldset>
          <p className={styles.inputLabel}>E-mail</p>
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
              placeholder="Type your e-mail"
              required
              {...register("email", { required: true })}
              disabled={clicked ? false : true}
            />
          </label>
          <p className="validator-hint hidden">{`Enter valid email address, must include "@"`}</p>
        </fieldset>

        <fieldset>
        <p className={styles.inputLabel}>Password</p>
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
              disabled={clicked ? false : true}
              type="password"
              required
              placeholder="Password"
              {...register("password", { required: true })}
              minLength={8}
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
            />
          </label>
          <p className={`${styles.forgot} ${styles.signup}`}>Must be 8 characters at least</p>
          <p className="validator-hint hidden">
            Must also include:
            <br />
            At least one number
            <br />
            At least one lowercase letter
            <br />
            At least one uppercase letter
          </p>

          <p className={`${styles.forgot} ${styles.terms}`}><input type="checkbox" /> By creating an account means you agree to the Terms and Conditions, and our Privacy Policy</p>
        </fieldset>

        <button type="submit" disabled={clicked ? false : true}>
          Submit
        </button>
      </form>
      {/*       <p className="signup-login-redirect">
        Already have an account?{" "}
        <Link href="/" className="underline">
          Click here
        </Link>
      </p> */}
    </div>
  );
}
