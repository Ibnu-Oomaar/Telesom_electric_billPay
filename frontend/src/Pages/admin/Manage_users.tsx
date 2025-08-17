import "@/Styles/Pages/admin/manage_users.scss"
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
import { managelistAllUsersFn } from "@/redux/slice/admin/manage_list_users.slice";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import { manageDeleteUserFn, resetManageDeleteUser } from "@/redux/slice/admin/delete_user.slice";
import { toast } from "sonner";

function Manage_users() {

    const allUsers = useSelector((state: RootState) => state.managelistAllUsersSlice);
    const deleteUser = useSelector((state: RootState) => state.manageDeleteUserSlice);
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);

    const token = loginState.data.token || registerState.data.token;

    const [page, setPage] = useState(1);

    const HandleMorePages  = () => {
      const newPage = page + 1;
      setPage(newPage);
      dispatch(managelistAllUsersFn({
        page: newPage,
        token: token
      }));

    }

    useEffect(() => {
      dispatch(managelistAllUsersFn({
        page: page,
        token: token
      }));
    }, [dispatch])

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

  return (
    <div className="manage_users bg-white dark:bg-gray-900">
      <Table>
      <TableCaption>A list of your recent users.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Profile</TableHead>
          <TableHead>Owner name</TableHead>
          <TableHead>Phone number</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {allUsers.data?.data?.map((u) => (
          <TableRow key={u.id}>
            <TableCell className="font-medium">{u.profile ? <img className="w-10 h-10 rounded-full object-cover" src={`${u.profile}`} />: <div className="bg-gray-400 flex justify-center items-center w-10 h-10 rounded-full text-gray-50"><h2 className="text-lg font-bold">{u.first_name[0].toUpperCase()}</h2></div>}</TableCell>
            <TableCell>{u.first_name} {u.last_name}</TableCell>
            <TableCell>{u.phone_number}</TableCell>
            <TableCell className="text-right"><AlertDialog>
          <AlertDialogTrigger><MdDelete className="text-[1.2rem] text-red-500 cursor-pointer ml-20" /></AlertDialogTrigger>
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
            </AlertDialog></TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="tableFooter">
        <TableRow>
          <TableCell colSpan={3}><Button onClick={() => {setPage(1), dispatch(managelistAllUsersFn({
        page: 1,
        token: token
      }))}}>Previous</Button></TableCell>
          <TableCell className="text-right"><Button disabled={!allUsers.data?.data?.length} onClick={HandleMorePages}>Nex</Button></TableCell>
        </TableRow>
      </TableFooter>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Users</TableCell>
          <TableCell className="text-right">{allUsers.data?.data?.length || 0}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default Manage_users