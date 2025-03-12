import Header from "@/components/Header"
import "../Styles/Pages/Home.scss"
import { Outlet } from "react-router-dom"
function Home() {
  return (
    <div>
        <Header />
        <Outlet />
    </div>
  )
}

export default Home