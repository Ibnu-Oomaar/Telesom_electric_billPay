import { Outlet, useLocation, useNavigate } from "react-router-dom"
import "../Styles/Pages/payBill.scss"

function PayBill() {

  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="pay_Bill">
      <header className="bg-white dark:bg-gray-900">
        <button onClick={() => navigate("/dash_board/pay_bill")} className={`${path === "/dash_board/pay_bill" ? "line": ""} text-black dark:text-white`}>Credit</button>
        <button onClick={() => navigate("/dash_board/pay_bill/by_zaad")} className={`${path === "/dash_board/pay_bill/by_zaad" ? "line": ""} text-black dark:text-white`}>Zaad</button>
        <button onClick={() => navigate("/dash_board/pay_bill/by_edahab")} className={`${path === "/dash_board/pay_bill/by_edahab" ? "line": ""} text-black dark:text-white`}>Edahab</button>
      </header>
        <div className="outlet">
          <Outlet />
        </div>
    </div>
  )
}

export default PayBill