"use client";
import "../globals.css";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";

interface SignupFormInput {
    email: string;
    password: string;
}

export default function SignupForm() {

    const { register, handleSubmit } = useForm<SignupFormInput>();
    const onSubmit: SubmitHandler<SignupFormInput> = async (data) => {
        /* Här vi fetchar från vår backend sen. */
    }

    return (
    <div className="signup-login-container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="email">Email</label>
            <input
                type="email"
                id="email"
                {...register("email", { required: true })}/>
            
            <label htmlFor="password">Password</label>
            <input
                type="password"
                id="password"
                {...register("password", { required: true })} />
            <button type="submit">Submit</button>
        </form>
        <p>Already have an account? <Link href="/">Click here</Link></p>
    </div>
    )
}