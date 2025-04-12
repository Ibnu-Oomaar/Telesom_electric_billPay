import Window from "@/components/Window"
import "../Styles/Pages/dash_board.scss"
import { Outlet } from "react-router-dom"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

function Dashboard() {
  return (
    <div className="dashboard bg-gray-50 dark:border-t dark:border-t-gray-50 dark:bg-[#040D12]">
      <div className="match">
      <Header />
      <Window />
      <div className="show">
      <Outlet />
      </div>
      </div>
      <Footer />
    </div>
  )
}

export default Dashboard