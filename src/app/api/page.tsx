import Header from "../components/Header"
import AsideNav from "../components/AsideNav"

export default function apiPage() {
  return (
    <>
    <Header />
    <main className="dashboard-main">
        <AsideNav />
        <h1>api</h1>
        <input type="text" name="api" id="api" />
    </main>
    </>
  );
}
