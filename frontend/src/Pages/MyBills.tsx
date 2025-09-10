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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AppDispatch, RootState } from "@/redux/store"
import { useEffect, useState } from "react";
import { get_all_my_bills_fn } from "@/redux/slice/my_bills.slice";
import relativeTime from "dayjs/plugin/relativeTime"
import dayjs from "dayjs";
import { LuEyeClosed } from "react-icons/lu";
import { Button } from "@/components/ui/button"
import { downloadBillPDF_fn } from "@/redux/slice/bill.pdf.slice"
import { toast } from "sonner"
import { TfiReload } from "react-icons/tfi"
  
dayjs.extend(relativeTime);

function MyBills() {

  const dispatch = useDispatch<AppDispatch>();
  const get_all_my_bill_state = useSelector((state: RootState) => state.get_all_my_bill_slice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const token = loginState.data.token || registerState.data.token;
  const [select, setSelected] = useState("");
  const [page, setPage] = useState(1);
  const pdf = useSelector((state: RootState) => state.billPDFSlice);
  const totalPaid = get_all_my_bill_state.data?.bill?.flatMap(bill => bill.payment || [])?.reduce((sum, p) => sum + Number(p.amount || 0), 0) || 0;
  const myBills = [...(get_all_my_bill_state.data?.bill || [])]
  
  useEffect(() => {
    dispatch(get_all_my_bills_fn({
      page: 1,
      status: select || "Paid",
      token: token,
    }));
  }, [select])
  
  const HandleMorePages  = () => {
        const newPage = page + 1;
        setPage(newPage);
        dispatch(get_all_my_bills_fn({
          status: select || "Paid",
          page: newPage,
          token: token
        }));
  }

  const HandlePrevPages  = () => {
        const prev = page - 1;
        setPage(prev);
        dispatch(get_all_my_bills_fn({
          status: select || "Paid",
          page: prev,
          token: token
    }));
  }

  const getPages = () => {
    if (page <= 3) {
      return [1, 2, 3];
    } else {
      return [page, page + 1, page + 2];
    }
  };

  return (
    <div className="my_bills bg-white dark:bg-gray-900">
      <div className="form w-full flex gap-4 justify-end">
        <div className="flex justify-center gap-2">
        {myBills.length ? getPages().map((num) => (
          <div key={num} className={`px-3 flex justify-center items-center rounded select-none ${
              num === page ? "bg-blue-500 text-white" : "text-white"}`}>{num}</div>
        )): ""}
      </div>
        <Select onValueChange={(value) => setSelected(value)}>
      <SelectTrigger className="w-[180px] h-9 border-2">
        <SelectValue placeholder="Select a status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Status</SelectLabel>
          <SelectItem value="Paid">Paid</SelectItem>
          <SelectItem value="Unpaid">Unpaid</SelectItem>
          <SelectItem value="PartiallyPaid">PartiallyPaid</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
    <Button onClick={() => {
          setPage(1),
          dispatch(get_all_my_bills_fn({status: select || "Paid", page: 1, token: token}))
          }} className="w-8 h-8 rounded-lg flex justify-center items-center cursor-pointer"><TfiReload />
    </Button>
      </div>
      <Table>
      <TableCaption>A list of your recent Bills.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Bill id</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Paid date</TableHead>
          <TableHead className="text-right">Bill amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {myBills.map((u) => (
          <TableRow key={u.id}>
            <TableCell>
              <Popover>
                <PopoverTrigger>
                  <LuEyeClosed className="text-[2rem]" /></PopoverTrigger>
                    <PopoverContent className="grid gap-6">
                      <div className="flex justify-center items-center gap-2">
                        <label onClick={() => {
                          navigator.clipboard.writeText(u.id),
                          toast.success("Copied")
                        }} className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-800 cursor-pointer select-none">Bill id:</label> 
                        {u.id}</div>
                      <Button disabled={pdf.loading} onClick={() => dispatch(downloadBillPDF_fn({billId: u.id, token: token}))} className="text-white dark:text-black">{pdf.loading ? "Loading...": "Download PDF"}</Button>
                    </PopoverContent>
                  </Popover>
            </TableCell>
            <TableCell>{u.status === "Paid" ? <div className="w-[60px] h-[30px] text-white flex justify-center items-center rounded-full bg-green-500">Paid</div>: u.status === "Unpaid" ? <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-red-500 text-white">Un Paid</div>: u.status === "PartiallyPaid" ? <div className="w-[100px] h-[30px] flex justify-center items-center rounded-full bg-yellow-500 text-white">PartiallyPaid</div>: null}</TableCell>
            <TableCell>{dayjs(u.paidDate).format("MMM")}</TableCell>
            <TableCell className="text-right">${u.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="tableFooter">
        <TableRow>
          <TableCell colSpan={3}><Button disabled={page === 1} onClick={HandlePrevPages}>Previous</Button></TableCell>
          <TableCell className="text-right">
            <Button disabled={!myBills.length} onClick={HandleMorePages}>Next</Button>
          </TableCell>
        </TableRow>
      </TableFooter>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Bills</TableCell>
          <TableCell className="text-right">${totalPaid}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default MyBills