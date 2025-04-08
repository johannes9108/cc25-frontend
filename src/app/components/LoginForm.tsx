"use client";
import "../globals.css";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface LogInFormInput {
    email: string;
    password: string;
}

export default function LoginForm() {
    /* TODO: ta in auth context */
    const router = useRouter();

    const { register, handleSubmit } = useForm<LogInFormInput>();
    const onSubmit: SubmitHandler<LogInFormInput> = async (data) => {
        try {
            /* Här vi fetchar från vår backend sen. */
            
            
            router.push("/dashboard")
        } catch (error) {
            alert(`No connection to server, error: ${error}`)
        }
    }

    return (
        <div className="signup-login-container">
            <h2>Login</h2>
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
            <p>Not registered? <Link href="/sign-up">Click here</Link></p>
        </div>
    )
}