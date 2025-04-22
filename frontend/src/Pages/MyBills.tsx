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
    dispatch(get_all_my_bills_fn(loginState.data.token || registerState.data.token))
  }, [dispatch])

  return (
    <div className="my_bills">
        <div className="table">
        {get_all_my_bill_state.data?.bill?.map((bill) => (
          <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">Cardholder Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Payed at</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">{bill.cardholder_name}</TableCell>
              <TableCell>{bill.is_payed ? "Paid": "Un Paid"}</TableCell>
              <TableCell>Credit Card</TableCell>
              <TableCell>{dayjs(bill.payed_At).fromNow()}</TableCell>
              <TableCell className="text-right">{bill.payment_amount}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        ))}
        </div>
    </div>
  )
}

export default MyBills