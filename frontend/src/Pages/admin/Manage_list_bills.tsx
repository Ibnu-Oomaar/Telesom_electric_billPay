import "@/Styles/Pages/admin/manage_user&house.scss"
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
import { manageDeleteHouseFn, resetManageDeleteHouse } from "@/redux/slice/admin/manage_delete_house.slice";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime"
import { useNavigate, useParams } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { manageListAllBillsFn } from "@/redux/slice/admin/manage_list_bills.slice";
import { manageSearchBillsFn, resetManageSearchBill } from "@/redux/slice/admin/manage_search_bill.slice";
import { manageOwnerBillFn, resetOwnerBill } from "@/redux/slice/admin/manage_list_owner_bill.slice";
import { resetOwnerHouse } from "@/redux/slice/admin/manage_list_owner_house.slice";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

dayjs.extend(relativeTime);

function Manage_list_bills() {

    const { id } = useParams<{id: string}>();
    const navigate = useNavigate();
    const AllBills = useSelector((state: RootState) => state.manageListAllBillsSlice);
    const deleteHouse = useSelector((state: RootState) => state.manageDeleteHouseSlice);
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const searchState = useSelector((state: RootState) => state.manageSearchBillsSlice);
    const ownerBill = useSelector((state: RootState) => state.manageOwnerBillSlice);

    const [selected, setSelected] = useState("");

    const token = loginState.data.token || registerState.data.token;

    const houses = searchState.data.bill ? searchState.data?.bill : ownerBill.data.bill ? ownerBill.data?.bill : AllBills.data?.bill || [];

    const formik = useFormik({
      initialValues: {
        id: "",
        token: token
      },
      onSubmit(value) {
        const parsed = parseInt(value.id);
        if (isNaN(parsed)) {
            toast.error("Bill id must be a number");
            return;
        }
        const data = {
          ...value,
          id: BigInt(parsed)
        }
        dispatch(manageSearchBillsFn(data));
      },
      validationSchema: yup.object({
        id: yup.string().matches(/^\d+$/, "Bill id must be a number").required("Bill id is required!").required("Bill id is required!")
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

    useEffect(() => {
      if(!id) {
          dispatch(manageListAllBillsFn({
          status: selected || "Paid",
          page: page,
          token: token
        }));
        
        dispatch(resetOwnerHouse());
      }
    }, [selected, page, id, token])

    useEffect(() => {
        if(id) {
          dispatch(manageOwnerBillFn({
          status: selected || "Paid",
          id: id,
          page: page,
          token: token
        }));
      }
    }, [id, selected, page, token])

    useEffect(() => {
      if(deleteHouse.data.isSuccess) {
        toast.success(deleteHouse.data.Message);
        dispatch(manageListAllBillsFn({
            status: selected || "Paid",
          page: page,
          token: token
        }));

        dispatch(resetManageDeleteHouse());
      }

      if(deleteHouse.error) {
        toast.error(deleteHouse.error)
      }
    }, [deleteHouse])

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
    

  return (
    <div className="manage bg-white dark:bg-gray-900">
      <div className="form">
        <form onSubmit={formik.handleSubmit}>
        <div className="div">
            <Input onChange={formik.handleChange} onBlur={formik.handleBlur} name="id" value={formik.values.id} className="w-[25rem] h-10 mb-5 border-2 dark:text-white rounded-full text-black focus:border-2 focus:border-blue-500" placeholder="Search by bill id"></Input>
        <p className="text-red-500 font-bold">{formik.touched.id && formik.errors.id}</p>
        </div>
      </form>
        <div className="side flex gap-4">
          <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-green-500 hover:bg-green-600">Create bill</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-green-500 hover:bg-green-600">Create bill for owner</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
         
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
        <Select onValueChange={(value) => setSelected(value)}>
      <SelectTrigger className="w-[180px] border-2">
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
        </div>
      </div>
      <Table>
      <TableCaption>A list of your recent houses.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Bill id</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {houses.map((u) => (
          <TableRow key={u.id}>
            <TableCell className="font-medium">{u.id}</TableCell>
            <TableCell>{u.status}</TableCell>
            <TableCell>{dayjs(u.createdAt).format("MMM")}</TableCell>
            <TableCell className="text-right">
              <Popover>
                  <PopoverTrigger className="text-[2rem] mr-4">...</PopoverTrigger>
                  <PopoverContent>
                    <div className="grid gap-2">
                      <AlertDialog>
                      <AlertDialogTrigger className="px-4 py-1 flex justify-start items-center duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        Delete house:
                        <MdDelete className="text-[1.2rem] text-red-500 cursor-pointer ml-20" />
                        </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete House</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you absolutely sure to delete this house
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => dispatch(manageDeleteHouseFn({
                                id: u.id,
                                token: token
                              }))} className="bg-red-500 hover:bg-red-600 text-white">
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      <AlertDialog>
                      <AlertDialogTrigger className="px-4 py-1 flex justify-start items-center duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        Update house:
                        <FiEdit className="text-yellow-600 cursor-pointer ml-20" />
                        </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Update House Details</AlertDialogTitle>
                              <AlertDialogDescription>
                                
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction className="bg-red-500 hover:bg-red-600 text-white">
                                Save
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <div className="px-4 py-1 flex duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">View Bill Details</div>
                        </div>
                  </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="tableFooter">
        <TableRow>
          <TableCell colSpan={3}><Button onClick={() => {setPage(1), navigate("/dash_board/manage_bills"), dispatch(resetOwnerBill());}}>Previous</Button></TableCell>
          <TableCell className="text-right"><Button disabled={!AllBills.data?.bill?.length} onClick={HandleMorePages}>Nex</Button></TableCell>
        </TableRow>
      </TableFooter>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Houses</TableCell>
          {id ? <TableCell className="text-right">{ownerBill.data?.bill?.length || 0}</TableCell>: <TableCell className="text-right">{AllBills.data?.bill?.length || searchState.data?.bill?.length || 0}</TableCell>}
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default Manage_list_bills