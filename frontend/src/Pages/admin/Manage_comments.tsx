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
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { list_comment_Fn } from "@/redux/slice/admin/manage_list_comments.slice";
import { commentActionFn, resetCommeAction } from "@/redux/slice/admin/manage_action.comments.slice";
import { toast } from "sonner";

function Manage_comments() {

    const dispatch = useDispatch<AppDispatch>();
    const comments = useSelector((state: RootState) => state.list_comment_Slice);
    const action = useSelector((state: RootState) => state.commentActionSlice);
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const token = loginState.data.token || registerState.data.token;

    const [more, setMore] = useState(1);
        const handleMoreComment = () => {
            const newComments = more + 1;
            setMore(newComments);
            dispatch(list_comment_Fn({
                page: newComments,
                token: token,
            }))
        }
 
    useEffect(() => {
        dispatch(list_comment_Fn({
            page: more,
            token: token
        }))
    }, []);
    
    useEffect(() => {
        if(action.data.isSuccess && action.data.Message) {
            toast.success(action.data.Message);
            dispatch(resetCommeAction());

            dispatch(list_comment_Fn({page: more,token: token,}));
        }
        if(action.error) {
            toast.success(action.error);
        }
    }, [action]);

  return (
    <div className="manage bg-white dark:bg-gray-900 p-6 rounded-xl">
        <Table>
      <TableCaption>A list of your recent users.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead >Profile</TableHead>
          <TableHead>User name</TableHead>
          <TableHead>Comment</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {comments.data?.comment?.map((u) => (
          <TableRow key={u.id}>
            <TableCell className="font-medium">{u.user?.profile ? <img className="w-10 h-10 rounded-full object-cover" src={`${u.user.profile}`} />: <div className="bg-gray-400 flex justify-center items-center w-10 h-10 rounded-full text-gray-50"><h2 className="text-lg font-bold">{u.user.first_name?.[0]?.toUpperCase() || ""}</h2></div>}</TableCell>
            <TableCell>{u.user.first_name} {u.user.last_name}</TableCell>
            <TableCell>{u.text}</TableCell>
            <TableCell className="text-right">
                <div className="buttons flex gap-2 justify-end">
                {u.accepted === true ?   
                <Button disabled={action.loading} onClick={() => dispatch(commentActionFn({
                    id: u.id,
                    action: false,
                    token: token
                }))} className="text-white bg-red-500 hover:bg-red-600">{action.loading ? "Loading...": "Rejected"}</Button> :
                <Button disabled={action.loading} onClick={() => dispatch(commentActionFn({
                    id: u.id,
                    action: true,
                    token: token
                }))} className="text-white bg-green-500 hover:bg-green-600">{action.loading ? "Loading...": "Accepted"}</Button>
                }
                </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
        <TableFooter>
            <TableRow>
            <TableCell colSpan={3}><Button onClick={() => {setMore(1), dispatch(list_comment_Fn({
                page: 1,
                token: token
            }))}}>Previous</Button></TableCell>
                <TableCell className="text-right"><Button disabled={!comments.data?.comment?.length} onClick={handleMoreComment}>Nex</Button></TableCell>
        </TableRow>
        </TableFooter>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total Comments</TableCell>
          <TableCell className="text-right">{comments.data?.comment?.length || 0}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

export default Manage_comments