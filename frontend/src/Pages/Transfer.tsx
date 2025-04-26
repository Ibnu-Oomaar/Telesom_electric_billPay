import "../Styles/Pages/transfer.scss"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

function Transfer() {

  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="send_money bg-white dark:bg-gray-900">
      <header className="bg-gray-100">
        <button onClick={() => navigate("/dash_board/transfer")} className={`${path === "/dash_board/transfer" ? "line": ""}`}>Zaad</button>
        <button onClick={() => navigate("/dash_board/transfer/edahab")} className={`${path === "/dash_board/transfer/edahab" ? "line": ""}`}>Edahab</button>
        <button onClick={() => navigate("/dash_board/transfer/credit")} className={`${path === "/dash_board/transfer/credit" ? "line": ""}`}>Cridit</button>
      </header>
      <div className="transfer_content bg-gray-100">
        <Outlet />
      </div>
    </div>
  )
}

export default Transfer