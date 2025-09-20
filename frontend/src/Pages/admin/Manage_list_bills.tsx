import "@/Styles/Pages/admin/manage_user&house&bills.scss";
import { Button } from "@/components/ui/button";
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
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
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
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useFormik } from "formik";
import * as yup from "yup"
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime"
import { useNavigate, useParams } from "react-router-dom";
import { manageListAllBillsFn } from "@/redux/slice/admin/manage_list_bills.slice";
import { manageSearchBillsFn, resetManageSearchBill } from "@/redux/slice/admin/manage_search_bill.slice";
import { manageOwnerBillFn } from "@/redux/slice/admin/manage_list_owner_bill.slice";
import { manageDeleteBillFn, resetManageDeleteBill } from "@/redux/slice/admin/manage_delete_bill.slice";
import { LuEyeClosed } from "react-icons/lu";
import { downloadBillPDF_fn } from "@/redux/slice/bill.pdf.slice";
import { TfiReload } from "react-icons/tfi";

dayjs.extend(relativeTime);

function Manage_list_bills() {

    const { id } = useParams<{id: string}>();
    const navigate = useNavigate();
    const AllBills = useSelector((state: RootState) => state.manageListAllBillsSlice);
    const deleteBill = useSelector((state: RootState) => state.manageDeleteBillSlice);
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const searchState = useSelector((state: RootState) => state.manageSearchBillsSlice);
    const ownerBill = useSelector((state: RootState) => state.manageOwnerBillSlice);
    const pdf = useSelector((state: RootState) => state.billPDFSlice);
    const token = loginState.data.token || registerState.data.token;
    const Bills = searchState.data.bill ? searchState.data?.bill : ownerBill.data.bill ? ownerBill.data?.bill : AllBills.data?.bill || [];

    const [selected, setSelected] = useState("");

    const formik = useFormik({
      initialValues: {
        id: "",
        token: token
      },
      onSubmit(value) {
        const data = {
          ...value,
        }

        dispatch(manageSearchBillsFn(data));
      },
      validationSchema: yup.object({
        id: yup.string().required("Bill id is required!")
      })
    });

    const [page, setPage] = useState(1);

    const HandleMorePages  = () => {
      const newPage = page + 1;
      setPage(newPage);
      dispatch(manageListAllBillsFn({
        status: selected || "Paid",
        page: newPage,
        token: token
      }));
    }

    const HandlePrevPages  = () => {
      const prev = page - 1;
      setPage(prev);
      dispatch(manageListAllBillsFn({
        status: selected || "Paid",
        page: prev,
        token: token
      }));
    
    }

    useEffect(() => {
      if(!id) {
          dispatch(manageListAllBillsFn({
          status: selected || "Paid",
          page: page,
          token: token
        }));
      }
    }, [selected, page, id])

    useEffect(() => {
        if(id) {
          dispatch(manageOwnerBillFn({
          status: selected || "Paid",
          id: id,
          page: page,
          token: token
        }));
      }
    }, [id, selected, page])

    useEffect(() => {
      if(deleteBill.data.isSuccess) {
        toast.success(deleteBill.data.Message);
        dispatch(manageListAllBillsFn({
          status: selected || "Paid",
          page: page,
          token: token
        }));

        dispatch(resetManageDeleteBill());
      }

      if(deleteBill.error) {
        toast.error(deleteBill.error)
      }
    }, [deleteBill])

    useEffect(() => {
      if(searchState.data.isSuccess) {
        toast.success(searchState.data.Message);
      }

      if(searchState.error) {
        toast.success(searchState.error);
        dispatch(resetManageSearchBill());
      }
    }, [searchState])

    useEffect(() => {
      if(formik.values.id === "") {
        dispatch(resetManageSearchBill());
        setPage(1);
        dispatch(manageListAllBillsFn({
          status: selected || "Paid", 
          page: 1,
          token 
        }));
      }
    }, [formik.values.id])

    const getPages = () => {
    if (page <= 3) {
      return [1, 2, 3];
    } else {
      return [page, page + 1, page + 2];
    }
  };

  return (
    <div className="manage bill bg-white dark:bg-gray-900">
      <div className="form">
        <form onSubmit={formik.handleSubmit}>
        <div className="div">
            <Input onChange={formik.handleChange} onBlur={formik.handleBlur} name="id" value={formik.values.id} className="w-[25rem] h-10 mb-5 border-2 dark:text-white rounded-full text-black focus:border-2 focus:border-blue-500" placeholder="Search by bill id"></Input>
        <p className="text-red-500 font-bold">{formik.touched.id && formik.errors.id}</p>
        </div>
      </form>
        <div className="side flex gap-4">
          <div className="flex justify-center gap-2">
        {Bills.length ? getPages().map((num) => (
          <div key={num} className={`px-3 flex justify-center items-center rounded select-none ${
              num === page ? "bg-blue-500 text-white" : "text-black dark:text-white"}`}>{num}</div>
        )): ""}
      </div>
          <Select>
      <SelectTrigger className="border-2 h-9">
        more...
      </SelectTrigger>
      <SelectContent>
        <SelectGroup className="grid gap-2 p-2">
          <SelectLabel>More controller</SelectLabel>
          <Button onClick={() => navigate("/dash_board/add_new_bill")} className="flex justify-start text-white bg-green-500 hover:bg-green-600">Create bill</Button>
          <Button onClick={() => navigate(`/dash_board/add_new_bill/${id}`)} className="flex justify-start text-white bg-green-500 hover:bg-green-600">Create bill for owner</Button>
        </SelectGroup>
      </SelectContent>
    </Select>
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
      dispatch(manageListAllBillsFn({status: selected || "Paid", page: 1, token: token}))
      }} className="w-8 h-8 rounded-lg flex justify-center items-center cursor-pointer"><TfiReload />
    </Button>
        </div>
      </div>
      <Table>
      <TableCaption>A list of your recent Bills.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Bill id</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Bills.map((u) => (
          <TableRow key={u.id}>
            <TableCell>
              <Popover>
                <PopoverTrigger>
                  <LuEyeClosed className="text-[2rem]" /></PopoverTrigger>
                    <PopoverContent className="grid gap-4">
                      <div className="flex justify-center items-center gap-2">
                        <label onClick={() => {
                          navigator.clipboard.writeText(u.id),
                          toast.success("Copied")
                        }} className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-800 cursor-pointer  select-none">Bill id:</label> 
                        {u.id}</div>
                        <Button disabled={pdf.loading} onClick={() => dispatch(downloadBillPDF_fn({billId: u.id, token: token}))} className="text-white dark:text-black">{pdf.loading ? "Loading...": "Download PDF"}</Button>
                    </PopoverContent>
                  </Popover>
            </TableCell>
            <TableCell>{u.status === "Paid" ? <div className="w-[60px] h-[30px] text-white flex justify-center items-center rounded-full bg-green-500">Paid</div>: u.status === "Unpaid" ? <div className="w-[80px] h-[30px] flex justify-center items-center rounded-full bg-red-500 text-white">Un Paid</div>: u.status === "PartiallyPaid" ? <div className="w-[100px] h-[30px] flex justify-center items-center rounded-full bg-yellow-500 text-white">PartiallyPaid</div>: null}</TableCell>
            <TableCell>${u.amount}</TableCell>
            <TableCell className="text-right">
              <Popover>
                  <PopoverTrigger className="text-[2rem] mr-4">...</PopoverTrigger>
                  <PopoverContent>
                    <div className="grid gap-2">
                      <AlertDialog>
                      <AlertDialogTrigger className="px-4 py-1 flex justify-start items-center duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        Delete bill:
                        <MdDelete className="text-[1.2rem] text-red-500 cursor-pointer ml-20" />
                        </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Bill</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you absolutely sure to delete this bill
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => dispatch(manageDeleteBillFn({
                                id: u.id,
                                token: token
                              }))} className="bg-red-500 hover:bg-red-600 text-white">
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <div onClick={() => navigate(`/dash_board/pay_bill_by_cash/${u.id}`)} className="px-4 py-1 flex justify-start items-center duration-200 rounded-full cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">Pay bill by cash</div>
                        </div>
                  </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      {searchState.data.isSuccess ? null: <TableFooter className="tableFooter">
        <TableRow>
          <TableCell colSpan={3}><Button disabled={page === 1} onClick={HandlePrevPages}>Previous</Button></TableCell>
          <TableCell className="text-right"><Button disabled={!AllBills.data?.bill?.length} onClick={HandleMorePages}>Nex</Button></TableCell>
        </TableRow>
      </TableFooter>}
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Bills</TableCell>
          {id ? <TableCell className="text-right">{ownerBill.data?.bill?.length || 0}</TableCell>: searchState.data?.bill?.length ? <TableCell className="text-right">{searchState.data?.bill?.length || 0}</TableCell>: <TableCell className="text-right">{AllBills.data?.bill?.length || 0}</TableCell>}
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default Manage_list_bills