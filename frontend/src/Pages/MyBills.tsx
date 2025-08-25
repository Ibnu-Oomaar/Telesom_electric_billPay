import { useDispatch, useSelector } from "react-redux"
import "../Styles/Pages/my_bills.scss"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
  import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { AppDispatch, RootState } from "@/redux/store"
import { useEffect } from "react";
import { get_all_my_bills_fn } from "@/redux/slice/my_bills.slice";
import relativeTime from "dayjs/plugin/relativeTime"
import dayjs from "dayjs";
import { LuEyeClosed } from "react-icons/lu";
  
dayjs.extend(relativeTime);

function MyBills() {

  const dispatch = useDispatch<AppDispatch>();
  const get_all_my_bill_state = useSelector((state: RootState) => state.get_all_my_bill_slice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const token = loginState.data.token || registerState.data.token;

  const totalPaid = get_all_my_bill_state.data?.bill?.flatMap(bill => bill.payment || [])?.reduce((sum, p) => sum + Number(p.amount || 0), 0) || 0;
  const myBills = [...(get_all_my_bill_state.data?.bill || [])]

  useEffect(() => {
    dispatch(get_all_my_bills_fn(token));
  }, [])

  return (
    <div className="my_bills bg-white dark:bg-gray-900">
        <div className="table">
          <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Bill Id</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Paid date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
        {myBills.reverse().map((bill) => (
          <TableBody key={bill.id}>
            <TableRow>
              <TableCell>
                <Popover>
                  <PopoverTrigger><LuEyeClosed className="text-[2rem]" /></PopoverTrigger>
                  <PopoverContent>
                    <label className="px-4 py-2 rounded-full bg-gray-800">Bill id:</label> {bill.id}
                  </PopoverContent>
                </Popover>
              </TableCell>
              <TableCell>{bill.status === "Paid" ? <div className="w-[60px] h-[30px] text-white flex justify-center items-center rounded-full bg-green-500">Paid</div>: bill.status === "Unpaid" ? <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-red-500 text-white">Un Paid</div>: bill.status === "PartiallyPaid" ? <div className="w-[100px] h-[30px] flex justify-center items-center rounded-full bg-yellow-500 text-white">PartiallyPaid</div>: null}</TableCell>
              <TableCell>{dayjs(bill.paidDate).format("MMMM") || "..."}</TableCell>
              <TableCell className="text-right">${bill.amount}</TableCell>
            </TableRow>
          </TableBody>
        ))}
        <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total paid</TableCell>
          <TableCell className="text-right">${totalPaid}</TableCell>
        </TableRow>
      </TableFooter>
        </Table>
        </div>
    </div>
  )
}

export default MyBills