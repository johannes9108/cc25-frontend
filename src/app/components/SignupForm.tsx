"use client";
import "../globals.css";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SignupFormInput {
    email: string;
    password: string;
}

export default function SignupForm() {
    const router = useRouter();

    const { register, handleSubmit } = useForm<SignupFormInput>();
    const onSubmit: SubmitHandler<SignupFormInput> = async (data) => {
        
        try {
            /* Här vi fetchar från vår backend sen. */
            
            router.push("/") // för att redirectas till login
        } catch (error) {
            alert(`No connection to server, error: ${error}`)
        }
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