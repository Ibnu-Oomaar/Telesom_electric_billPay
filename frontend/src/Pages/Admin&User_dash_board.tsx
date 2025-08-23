import { Component } from "@/components/ui/chart_component";
import "../Styles/Pages/admin&user_dash_board.scss"
import { BsCreditCard2Front } from "react-icons/bs";
import { FaSimCard } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect } from "react";
import { get_my_credit_balanceFn } from "@/redux/slice/get_my_credit_balance.slice";
import { get_my_zaad_balanceFn } from "@/redux/slice/get_my_zaad_balance.slice";
import { get_my_edahan_balanceFn } from "@/redux/slice/get_my_edahab_balance.slice";
import CountUp from 'react-countup';
import { get_all_my_bills_fn } from "@/redux/slice/my_bills.slice";


function Dashboard_user_detail() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const creditBlance = useSelector((state: RootState) => state.get_my_credit_balance_slice);
  const zaadBlance = useSelector((state: RootState) => state.get_my_zaad_balance_slice);
  const edahabBlance = useSelector((state: RootState) => state.get_my_edahan_balance_slice);
  const token = loginState.data.token || registerState.data.token;

  useEffect(() => {
  if (loginState.data?.user?.role !== "ADMIN" || registerState.data?.user?.role !== "ADMIN") {
    dispatch(get_my_credit_balanceFn(token));
    dispatch(get_my_zaad_balanceFn(token));
    dispatch(get_my_edahan_balanceFn(token));
    dispatch(get_all_my_bills_fn(token));
  }
}, [token, loginState.data?.user?.role, registerState.data?.user?.role]);


  return (
    <div className="dashboard">
      {loginState.data?.user?.role === "ADMIN" || registerState.data?.user?.role === "ADMIN" ? 
      <div className="admin_dashboard bg-white dark:bg-gray-900">
        <header>
          
        </header>
      </div>: 
      <div className="dashboard_user_detail bg-white dark:bg-gray-900">
        <div className="three_balance">
          <div className="three bg-gray-100 dark:bg-black">
            <BsCreditCard2Front className="text-[2rem]" />
            <div className="name">
              <h2 className="text-gray-400">Credit Card</h2>
            </div>
            <div className="money">
              <CountUp className="text-[2rem]" start={0} end={creditBlance.data?.myBalance?.length > 0 ? Number(creditBlance.data.myBalance) : 0} duration={1.5} separator="," prefix="$" /></div>
          </div>
          <div className="three bg-gray-100 dark:bg-black">
            <FaSimCard className="text-[2rem]" />
            <div className="name">
              <h2 className="text-gray-400">Zaad</h2>
            </div>
            <div className="money">
              <CountUp className="text-[2rem]" start={0} end={zaadBlance.data?.myBalance?.length > 0 ? Number(zaadBlance.data.myBalance) : 0} duration={1.5} separator="," prefix="$" /></div>
          </div>
          <div className="three bg-gray-100 dark:bg-black">
            <FaSimCard className="text-[2rem]" />
            <div className="name">
              <h2 className="text-gray-400">Edahab</h2>
            </div>
            <div className="money">
              <CountUp className="text-[2rem]" start={0} end={edahabBlance.data?.myBalance?.length > 0 ? Number(edahabBlance.data.myBalance) : 0} duration={1.5} separator="," prefix="$" /></div>
          </div>
        </div>

        <Component />

    </div>}
    </div>
  )
}

export default Dashboard_user_detail