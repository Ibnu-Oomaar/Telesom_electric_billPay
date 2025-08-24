import { Component } from "@/components/ui/chart_component";
import "../Styles/Pages/admin&user_dash_board.scss"
import { BsCreditCard2Front } from "react-icons/bs";
import { FaMoneyBill, FaSimCard, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect } from "react";
import { get_my_credit_balanceFn } from "@/redux/slice/get_my_credit_balance.slice";
import { get_my_zaad_balanceFn } from "@/redux/slice/get_my_zaad_balance.slice";
import { get_my_edahan_balanceFn } from "@/redux/slice/get_my_edahab_balance.slice";
import CountUp from 'react-countup';
import { get_all_my_bills_fn } from "@/redux/slice/my_bills.slice";
import { ChartLineLabel } from "@/components/ui/payment_chart";
import { ChartBarLabelCustom } from "@/components/ui/bill_status_chart";
import { statisticsFn } from "@/redux/slice/admin/manage_statistics.slice";
import { FaHouse, FaHouseChimneyUser } from "react-icons/fa6";
import { billStatisticsFn } from "@/redux/slice/admin/bill_statistics.slice";
import { paymentStatisticsFn } from "@/redux/slice/admin/payment_statistics";


function Dashboard_user_detail() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const creditBlance = useSelector((state: RootState) => state.get_my_credit_balance_slice);
  const zaadBlance = useSelector((state: RootState) => state.get_my_zaad_balance_slice);
  const edahabBlance = useSelector((state: RootState) => state.get_my_edahan_balance_slice);
  const token = loginState.data.token || registerState.data.token;
  const statisticsState = useSelector((state: RootState) => state.statisticsSlice);
  
  useEffect(() => {
  if (loginState.data?.user?.role !== "ADMIN" || registerState.data?.user?.role !== "ADMIN") {
    dispatch(get_my_credit_balanceFn(token));
    dispatch(get_my_zaad_balanceFn(token));
    dispatch(get_my_edahan_balanceFn(token));
    dispatch(get_all_my_bills_fn(token));
  }
}, [loginState.data?.user?.role, registerState.data?.user?.role]);

  useEffect(() => {
  if (loginState.data?.user?.role === "ADMIN" || registerState.data?.user?.role === "ADMIN") {
    dispatch(statisticsFn(token));
    dispatch(paymentStatisticsFn(token));
    dispatch(billStatisticsFn(token));
  }
}, [loginState.data?.user?.role, registerState.data?.user?.role]);


  return (
    <div className="dashboard">
      {loginState.data?.user?.role === "ADMIN" || registerState.data?.user?.role === "ADMIN" ? 
      <div className="admin_dashboard bg-white dark:bg-gray-900">
        <div className="page_one">
          <header>
          <div className="statistics bg-[#c1dfb7] grid gap-1">
            <h2>Total Users:</h2>
            <FaUser />
            <CountUp className="text-[2rem] font-bold pl-4" start={0} end={statisticsState.data?.totalUsers > 0 ? Number(statisticsState.data.totalUsers) : 0} duration={1.5} separator="," />
          </div>
          <div className="statistics bg-[#b7dadf]">
            <h2>Total Owners:</h2>
            <FaHouseChimneyUser />
            <CountUp className="text-[2rem] font-bold pl-4" start={0} end={statisticsState.data?.totalOwners > 0 ? Number(statisticsState.data.totalOwners) : 0} duration={1.5} separator="," />
          </div>
          <div className="statistics bg-[#dfb7c8]">
            <h2>Total Houses:</h2>
            <FaHouse />
            <CountUp className="text-[2rem] font-bold pl-4" start={0} end={statisticsState.data?.totalhouses > 0 ? Number(statisticsState.data.totalhouses) : 0} duration={1.5} separator="," />
          </div>
          <div className="statistics bg-[#b7b7df]">
            <h2>Total Bills Amount:</h2>
            <FaMoneyBill />
            <CountUp className="text-[2rem] font-bold pl-4" start={0} end={statisticsState.data?.totalBill?._sum?.amount! > 0 ? Number(statisticsState.data.totalBill._sum.amount) : 0} duration={1.5} separator="," prefix="$" />
          </div>
        </header>
        <div className="charts">
          <ChartLineLabel />
          <ChartBarLabelCustom />
        </div>
        </div>
        <div className="page_two">
          <div className="part w-full h-[40vh] bg-[#dceed7]"></div>
          <div className="part w-full h-full bg-[#fafff9]"></div>
        </div>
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