
import Image from "next/image";
import LoginForm from "./components/LoginForm";
import Link from "next/link";

export default function Home() {
  return (
    <main className="signup-logn-main">
          <Link href="./checkboxes">checkboxes</Link>

      <LoginForm/>
    </main>

  );
}
