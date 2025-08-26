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
import { managelistAllHousesFn } from "@/redux/slice/admin/manage_list_houses.slice";
import { manageDeleteHouseFn, resetManageDeleteHouse } from "@/redux/slice/admin/manage_delete_house.slice";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime"
import { manageSearchHouseFn, resetManageSearchHouse } from "@/redux/slice/admin/manage_search_house.slice";
import { useNavigate, useParams } from "react-router-dom";
import { manageOwnerHouseFn, resetOwnerHouse } from "@/redux/slice/admin/manage_list_owner_house.slice";
import { FiEdit } from "react-icons/fi";
import { resetOwnerBill } from "@/redux/slice/admin/manage_list_owner_bill.slice";

dayjs.extend(relativeTime);

function Manage_list_houses() {

    const { id } = useParams<{id: string}>();
    const navigate = useNavigate();
    const AllHouses = useSelector((state: RootState) => state.managelistAllHousesSlice);
    const deleteHouse = useSelector((state: RootState) => state.manageDeleteHouseSlice);
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const searchState = useSelector((state: RootState) => state.manageSearchHouseSlice);
    const ownerHouse = useSelector((state: RootState) => state.manageOwnerHouseSlice);

    const [selected, setSelected] = useState("");

    const token = loginState.data.token || registerState.data.token;

    const houses = searchState.data.data ? searchState.data?.data : ownerHouse.data.data ? ownerHouse.data?.data : AllHouses.data?.data || [];

    const formik = useFormik({
      initialValues: {
        materNumber: "",
        token: token
      },
      onSubmit(value) {
        const data = {
          ...value
        }
        dispatch(manageSearchHouseFn(data));
      },
      validationSchema: yup.object({
        materNumber: yup.string().length(8, "Mater numbermater number must be 8 characters").required("Mater number is required!")
      })
    });

    const [page, setPage] = useState(1);

    const HandleMorePages  = () => {
      const newPage = page + 1;
      setPage(newPage);
      dispatch(managelistAllHousesFn({
        status: selected || "Active",
        page: newPage,
        token: token
      }));

    }

    useEffect(() => {
      if(!id) {
          dispatch(managelistAllHousesFn({
          status: selected || "Active",
          page: page,
          token: token
        }));
        
        dispatch(resetOwnerBill());
      }
    }, [selected, page, id, token])

    useEffect(() => {
        if(id) {
          dispatch(manageOwnerHouseFn({
          status: selected || "Active",
          id: id,
          page: page,
          token: token
        }));
      }
    }, [id, selected, page, token])

    useEffect(() => {
      if(deleteHouse.data.isSuccess) {
        toast.success(deleteHouse.data.Message);
        dispatch(managelistAllHousesFn({
            status: selected || "Active",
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
      }
      
    }, [searchState])

    useEffect(() => {
      if(formik.values.materNumber === "") {
        dispatch(resetManageSearchHouse());
        setPage(1);
        dispatch(managelistAllHousesFn({
          status: selected || "Active", 
          page: 1,
          token 
        }));
      }
    }, [formik.values.materNumber])
    

  return (
    <div className="manage bg-white dark:bg-gray-900">
      <div className="form">
        <form onSubmit={formik.handleSubmit}>
        <div className="div">
            <Input onChange={formik.handleChange} onBlur={formik.handleBlur} name="materNumber" value={formik.values.materNumber} className="w-[25rem] h-10 mb-5 border-2 dark:text-white rounded-full text-black focus:border-2 focus:border-blue-500" placeholder="Search by mater number"></Input>
        <p className="text-red-500 font-bold">{formik.touched.materNumber && formik.errors.materNumber}</p>
        </div>
      </form>
        <div className="side flex gap-4">
          <Button className="text-white bg-green-500 hover:bg-green-600" onClick={() => navigate("/dash_board/add_new_house")}>Add new house</Button>
        <Select onValueChange={(value) => setSelected(value)}>
      <SelectTrigger className="w-[180px] border-2">
        <SelectValue placeholder="Select a status" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Status</SelectLabel>
          <SelectItem value="Active">Active</SelectItem>
          <SelectItem value="Inactive">Inactive</SelectItem>
          <SelectItem value="UnderMaintenance">UnderMaintenance</SelectItem>
          <SelectItem value="Archived">Archived</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
        </div>
      </div>
      <Table>
      <TableCaption>A list of your recent houses.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Mater number</TableHead>
          <TableHead>Address</TableHead>
          <TableHead>Created at</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {houses.map((u) => (
          <TableRow key={u.id}>
            <TableCell className="font-medium">{u.meterNumber}</TableCell>
            <TableCell>{u.address}</TableCell>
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
                        <div onClick={() => navigate(`/dash_board/manage_bills/${u.id}`)} className="px-4 py-1 flex duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">View Bill Details</div>
                        </div>
                  </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      {searchState.data.isSuccess ? null : <TableFooter className="tableFooter">
        <TableRow>
          <TableCell colSpan={3}><Button onClick={() => {setPage(1), navigate("/dash_board/manage_houses"), dispatch(resetOwnerHouse());}}>Previous</Button></TableCell>
          <TableCell className="text-right"><Button disabled={!AllHouses.data?.data?.length} onClick={HandleMorePages}>Nex</Button></TableCell>
        </TableRow>
      </TableFooter>}
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Houses</TableCell>
          {id ? <TableCell className="text-right">{ownerHouse.data?.data?.length || 0}</TableCell>: searchState.data?.data?.length ? <TableCell className="text-right">{searchState.data?.data?.length || 0}</TableCell>: <TableCell className="text-right">{AllHouses.data?.data?.length || 0}</TableCell>}
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default Manage_list_houses