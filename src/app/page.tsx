import LoginForm from "../components/LoginForm";
import ContactTrigger from "@/components/ContactTrigger";

export default function Home() {
  return (
    <main className="signup-login-main">
      <LoginForm />
      <ContactTrigger />
    </main>
  );
}
