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
import { ChartRadialStacked } from "@/components/ui/circle_chart";
import { latestRegistersFn } from "@/redux/slice/admin/latest_registers.slice";
import { latestBillsFn } from "@/redux/slice/admin/latest_bill.slice";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { LuEyeClosed } from "react-icons/lu";
import dayjs from "dayjs";
import { myAllStatisticsBillsFn } from "@/redux/slice/myAllStatisticsBills.slice";
import { ChartAreaDefault } from "@/components/ui/chart_component";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { downloadBillPDF_fn } from "@/redux/slice/bill.pdf.slice";

function Dashboard_user_detail() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const creditBlance = useSelector((state: RootState) => state.get_my_credit_balance_slice);
  const zaadBlance = useSelector((state: RootState) => state.get_my_zaad_balance_slice);
  const edahabBlance = useSelector((state: RootState) => state.get_my_edahan_balance_slice);
  const token = loginState.data.token || registerState.data.token;
  const statisticsState = useSelector((state: RootState) => state.statisticsSlice);
  const latestBillsState = useSelector((state: RootState) => state.latestBillsSlice);
  const latestRegisterState = useSelector((state: RootState) => state.latestRegistersSlice);
  const pdf = useSelector((state: RootState) => state.billPDFSlice);
  
  useEffect(() => {
  if (loginState.data?.user?.role !== "ADMIN" || registerState.data?.user?.role !== "ADMIN") {
    dispatch(get_my_credit_balanceFn(token));
    dispatch(get_my_zaad_balanceFn(token));
    dispatch(get_my_edahan_balanceFn(token));
    dispatch(myAllStatisticsBillsFn(token))
    dispatch(get_all_my_bills_fn({
      status: "Paid",
      page: 1,
      token: token
    }));
  }
}, [loginState.data?.user?.role, registerState.data?.user?.role]);

  useEffect(() => {
  if (loginState.data?.user?.role === "ADMIN" || registerState.data?.user?.role === "ADMIN") {
    dispatch(statisticsFn(token));
    dispatch(paymentStatisticsFn(token));
    dispatch(billStatisticsFn(token));
    dispatch(latestRegistersFn(token));
    dispatch(latestBillsFn(token));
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
        <h2 className="font-bold text-lg">Recently invoices:</h2>
        <Table>
      <TableCaption>A list of recently 3 invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Bill Id</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Bill amount</TableHead>
          <TableHead className="text-right">Paid amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {latestBillsState.data?.bills?.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>
              <Popover>
                  <PopoverTrigger>
                  <LuEyeClosed className="text-[2rem]" /></PopoverTrigger>
                  <PopoverContent className="grid gap-4">
                      <div className="flex justify-center items-center gap-2">
                        <label onClick={() => {
                          navigator.clipboard.writeText(invoice.id),
                          toast.success("Copied")
                        }} className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-800 cursor-pointer  select-none">Bill id:</label> 
                        {invoice.id}</div>
                        <Button disabled={pdf.loading} onClick={() => dispatch(downloadBillPDF_fn({billId: invoice.id, token: token}))} className="text-white dark:text-black">{pdf.loading ? "Loading...": "Download PDF"}</Button>
                    </PopoverContent>
                </Popover>
            </TableCell>
            <TableCell>{invoice.status === "Paid" ? <div className="w-[60px] h-[30px] text-white flex justify-center items-center rounded-full bg-green-500">Paid</div>: invoice.status === "Unpaid" ? <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-red-500 text-white">Un Paid</div>: invoice.status === "PartiallyPaid" ? <div className="w-[100px] h-[30px] flex justify-center items-center rounded-full bg-yellow-500 text-white">PartiallyPaid</div>: null}</TableCell>
            <TableCell>${invoice.amount}</TableCell>
            <TableCell className="text-right">${invoice.payments.reduce((a, p) => a + p.amount, 0)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
        </div>
        <div className="page_two">
          <div className="part w-full h-[30vh] dark:bg-gray-800 bg-[#dceed7]">
            <ChartRadialStacked />
          </div>
          <div className="part w-full h-full dark:bg-gray-700 bg-[#f4f9f2] p-8 flex flex-col gap-4">
            <h2 className="font-bold text-lg">Recently registers:</h2>
            {latestRegisterState.data?.users?.map((user) => (
              <div className="model flex justify-between items-center p-4">
                <div className="profile flex justify-center items-center gap-2">
                  <Avatar>
                    <AvatarImage src={`${user.profile}`} alt="@shadcn" />
                    <AvatarFallback>{user.first_name[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="grid">
                    <h2 className="font-bold text-black">{user.first_name} {user.last_name}</h2>
                    <h2 className="text-gray-400">{dayjs(user.created_At).fromNow()}</h2>
                  </div>
                </div>
                <h2 className="font-bold text-black">{user.haveHouse ? "Owner": "User"}</h2>
              </div>
            ))}
          </div>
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

        <ChartAreaDefault />

    </div>}
    </div>
  )
}

export default Dashboard_user_detail