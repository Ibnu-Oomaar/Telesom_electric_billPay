import Header from "@/components/Header"
import "../Styles/Pages/home.scss"
import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
function Home() {

  return (
    <div className="home">
        <Header />
        <div className="outlet">
        <Outlet />
        </div>
        <Footer />
    </div>
  )
}

export default Home