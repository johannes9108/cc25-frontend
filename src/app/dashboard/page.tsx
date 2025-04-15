import Header from "../components/Header"
import AsideNav from "../components/AsideNav"

export default function DashboardPage() {
  return (
    <>
    <Header />
    <main className="dashboard-main">
        <AsideNav />
        <h1>Dashboard</h1>
    </main>
    </>
  );
}
