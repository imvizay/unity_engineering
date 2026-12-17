import { Outlet } from "react-router"
function MainLayout() {
  return (
    <section>
        <header>
            {/* Navbar */}
        </header>
        <main>
            <Outlet/>
        </main>
        <footer>
            {/* Footer */}
        </footer>
    </section>
  )
}

export default MainLayout