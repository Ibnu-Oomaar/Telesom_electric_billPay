import { Component } from "@/components/ui/chart_component";
import "../Styles/Pages/dashboard_user_detail.scss"
import { BsCreditCard2Front } from "react-icons/bs";
import { FaSimCard } from "react-icons/fa";

function Dashboard_user_detail() {
  return (
    <div className="dashboard_user_detail bg-white dark:bg-gray-900">
        <div className="three_balance">
          <div className="three bg-gray-100 dark:bg-black">
            <BsCreditCard2Front className="text-[2rem]" />
            <div className="name">
              <h2 className="text-gray-400">Credit Card</h2>
            </div>
            <div className="money">$27,180.00</div>
          </div>
          <div className="three bg-gray-100 dark:bg-black">
            <FaSimCard className="text-[2rem]" />
            <div className="name">
              <h2 className="text-gray-400">Zaad</h2>
            </div>
            <div className="money">$21,006.00</div>
          </div>
          <div className="three bg-gray-100 dark:bg-black">
            <FaSimCard className="text-[2rem]" />
            <div className="name">
              <h2 className="text-gray-400">Edahab</h2>
            </div>
            <div className="money">$6102.00</div>
          </div>
        </div>

        <Component />

    </div>
  )
}

export default Dashboard_user_detail