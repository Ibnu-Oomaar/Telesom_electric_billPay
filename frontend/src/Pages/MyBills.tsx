import { useDispatch, useSelector } from "react-redux"
import "../Styles/Pages/my_bills.scss"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { AppDispatch, RootState } from "@/redux/store"
import { useEffect } from "react";
import { get_all_my_bills_fn } from "@/redux/slice/my_bills.slice";
import relativeTime from "dayjs/plugin/relativeTime"
import dayjs from "dayjs";
  
dayjs.extend(relativeTime);

function MyBills() {

  const dispatch = useDispatch<AppDispatch>();
  const get_all_my_bill_state = useSelector((state: RootState) => state.get_all_my_bill_slice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const token = loginState.data.token || registerState.data.token;

  const first_name = get_all_my_bill_state.data?.user?.first_name;
  const last_name = get_all_my_bill_state.data?.user?.last_name;

  useEffect(() => {
    dispatch(get_all_my_bills_fn(token));
  }, [dispatch])

  return (
    <div className="my_bills bg-white dark:bg-gray-900">
        <div className="table">
          <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">Cardholder Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Payed at</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
        {get_all_my_bill_state.data?.bill?.reverse().map((bill, index) => (
          <TableBody key={index}>
            <TableRow>
              <TableCell className="font-medium">{first_name} {last_name}</TableCell>
              <TableCell>{bill.status === "Paid" ? <div className="w-[60px] h-[30px] text-black flex justify-center items-center rounded-full bg-gray-100">Paid</div>: bill.status === "Unpaid" ? <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-red-500 text-white">Un Paid</div>: bill.status === "PartiallyPaid" ? <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-yellow-500 text-white">PartiallyPaid</div>: null}</TableCell>
              <TableCell>{bill.payment.method}</TableCell>
              <TableCell>{dayjs(bill.paidDate).format("MMMM")}</TableCell>
              <TableCell className="text-right">${bill.payment.amount}</TableCell>
            </TableRow>
          </TableBody>
        ))}
        </Table>
        </div>
        <TableCaption>A list of your recent invoices.</TableCaption>
    </div>
  )
}

export default MyBills