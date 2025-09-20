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
import { managelistAllUsersFn } from "@/redux/slice/admin/manage_list_users.slice";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import { manageDeleteUserFn, resetManageDeleteUser } from "@/redux/slice/admin/manage_delete_user.slice";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { manageSearchUserFn, resetManageSearchUser } from "@/redux/slice/admin/manage_search_user.slice";
import { useFormik } from "formik";
import * as yup from "yup"
import { useNavigate } from "react-router-dom";
import { TfiReload } from "react-icons/tfi";

function Manage_list_users() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const allUsers = useSelector((state: RootState) => state.managelistAllUsersSlice);
    const deleteUser = useSelector((state: RootState) => state.manageDeleteUserSlice);
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const searchState = useSelector((state: RootState) => state.manageSearchUserSlice);

    const token = loginState.data.token || registerState.data.token;

    const users = searchState.data.data ? searchState.data?.data : allUsers.data?.data || [];

    const formik = useFormik({
      initialValues: {
        phone_number: "",
        token: token
      },
      onSubmit(value) {
        const data = {
          ...value
        }
        dispatch(manageSearchUserFn(data));
      },
      validationSchema: yup.object({
        phone_number: yup.string().matches(/^\d+$/, "Phone number must be a valid digit").length(10, "Phone number must be 10 characters").required("Phone number is required!")
      })
    });

    const [page, setPage] = useState(1);

    const HandleMorePages  = () => {
      const newPage = page + 1;
      setPage(newPage);
      dispatch(managelistAllUsersFn({
        page: newPage,
        token: token
      }));

    }

    const HandlePrevPages  = () => {
      const prev = page - 1;
      setPage(prev);
      dispatch(managelistAllUsersFn({
        page: prev,
        token: token
      }));

    }

    useEffect(() => {
      dispatch(managelistAllUsersFn({
        page: page,
        token: token
      }));
    }, [])

    useEffect(() => {
      if(deleteUser.data.isSuccess) {
        toast.success(deleteUser.data.Message);
        dispatch(managelistAllUsersFn({
          page: page,
          token: token
        }));

        dispatch(resetManageDeleteUser());
      }

      if(deleteUser.error) {
        toast.error(deleteUser.error)
      }
    }, [deleteUser])

    useEffect(() => {
      if(searchState.data.isSuccess) {
        toast.success(searchState.data.Message);
      }

      if(searchState.error) {
        toast.success(searchState.error);
        dispatch(resetManageSearchUser());
      }
    }, [searchState])

    useEffect(() => {
      if(formik.values.phone_number === "") {
        dispatch(resetManageSearchUser());
        setPage(1);
        dispatch(managelistAllUsersFn({ 
          page: 1,
          token 
        }));
      }
    }, [formik.values.phone_number])

    const getPages = () => {
    if (page <= 3) {
      return [1, 2, 3];
    } else {
      return [page, page + 1, page + 2];
    }
  };
    

  return (
    <div className="manage bg-white dark:bg-gray-900">
      <div className="flex justify-between">
        <form onSubmit={formik.handleSubmit}>
        <Input onChange={formik.handleChange} onBlur={formik.handleBlur} name="phone_number" value={formik.values.phone_number} className="w-[25rem] h-10 mb-5 border-2 dark:text-white rounded-full text-black focus:border-2 focus:border-blue-500" placeholder="Search by phone number"></Input>
        <p className="text-red-500 font-bold">{formik.touched.phone_number && formik.errors.phone_number}</p>
      </form>
      <div className="flex justify-center items-center gap-2">
        <div className="flex justify-center gap-2">
        {users.length ? getPages().map((num) => (
          <div key={num} className={`px-3 py-2 flex justify-center items-center cursor-pointer rounded select-none ${
              num === page ? "bg-blue-500 text-white" : "text-black dark:text-white"}`}>{num}</div>
        )): ""}
      </div>
      <Button onClick={() => {
        setPage(1),
        dispatch(managelistAllUsersFn({page: 1, token: token}))
        }} className="w-8 h-8 rounded-lg flex justify-center items-center cursor-pointer"><TfiReload />
      </Button>
      </div>
      </div>
      <Table>
      <TableCaption>A list of your recent users.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead >Profile</TableHead>
          <TableHead>Owner name</TableHead>
          <TableHead>Phone number</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users?.map((u) => (
          <TableRow key={u.id}>
            <TableCell className="font-medium">{u.profile ? <img className="w-10 h-10 rounded-full object-cover select-none" src={`${u.profile}`} />: <div className="bg-gray-400 flex justify-center items-center w-10 h-10 rounded-full text-gray-50"><h2 className="text-lg font-bold">{u.first_name?.[0]?.toUpperCase() || ""}</h2></div>}</TableCell>
            <TableCell>{u.first_name} {u.last_name}</TableCell>
            <TableCell>{u.phone_number}</TableCell>
            <TableCell className="text-right">
              <Popover>
                  <PopoverTrigger className="text-[2rem] mr-4">...</PopoverTrigger>
                  <PopoverContent>
                    <div className="grid gap-2">
                      <AlertDialog>
                      <AlertDialogTrigger className="px-4 py-1 flex justify-center items-center duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        Delete user:
                        <MdDelete className="text-[1.2rem] text-red-500 cursor-pointer ml-20" />
                        </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete User</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you absolutely sure to delete this user
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => dispatch(manageDeleteUserFn({
                                id: u.id,
                                token: token
                              }))} className="bg-red-500 hover:bg-red-600 text-white">
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <div onClick={() => navigate(`/dash_board/manage_houses/${u.id}`)} className="px-4 py-1 flex duration-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">View House Details</div >
                        </div>
                  </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      {searchState.data.isSuccess ? null : <TableFooter className="tableFooter">
        <TableRow>
          <TableCell colSpan={3}><Button disabled={page === 1} onClick={HandlePrevPages}>Previous</Button></TableCell>
          <TableCell className="text-right"><Button disabled={!allUsers.data?.data?.length} onClick={HandleMorePages}>Nex</Button></TableCell>
        </TableRow>
      </TableFooter>}
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Users</TableCell>
          {searchState.data?.data ? <TableCell className="text-right">{searchState.data?.data?.length || 0}</TableCell>: <TableCell className="text-right">{allUsers.data?.data?.length || 0}</TableCell>}
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default Manage_list_users