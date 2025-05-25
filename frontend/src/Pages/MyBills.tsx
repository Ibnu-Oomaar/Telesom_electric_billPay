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

  useEffect(() => {
    dispatch(get_all_my_bills_fn(loginState.data.token || registerState.data.token));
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
        {get_all_my_bill_state.data?.bill?.map((bill) => (
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">{bill.cardholder_name}</TableCell>
              <TableCell>{bill.is_payed ? <div className="w-[60px] h-[30px] text-black flex justify-center items-center rounded-full bg-gray-100">Paid</div>: <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-red-500 text-white">Un Paid</div>}</TableCell>
              <TableCell>Credit Card</TableCell>
              <TableCell>{dayjs(bill.payed_At).format("MMMM")}</TableCell>
              <TableCell className="text-right">${bill.amount}</TableCell>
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