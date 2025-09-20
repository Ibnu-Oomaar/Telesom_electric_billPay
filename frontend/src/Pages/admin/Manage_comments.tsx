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
import { MdDelete } from "react-icons/md";
import { TfiReload } from "react-icons/tfi";
import { delete_commentFn, resetDeleteComment } from "@/redux/slice/delete_comment.slice";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

function Manage_comments() {

    const dispatch = useDispatch<AppDispatch>();
    const comments = useSelector((state: RootState) => state.list_comment_Slice);
    const deleteComment = useSelector((state: RootState) => state.delete_comment_slice);
    const action = useSelector((state: RootState) => state.commentActionSlice);
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const token = loginState.data.token || registerState.data.token;

    const [page, setPage] = useState(1);

      const HandleMorePages = () => {
          const newComments = page + 1;
          setPage(newComments);
          dispatch(list_comment_Fn({
              page: newComments,
              token: token,
          }))
      }

      const HandlePrevPages = () => {

          const prev = page - 1;
          setPage(prev);
          dispatch(list_comment_Fn({
              page: prev,
              token: token,
          }))
      }
 
    useEffect(() => {
        dispatch(list_comment_Fn({
            page: page,
            token: token
        }))
    }, []);
    
    useEffect(() => {
        if(action.data.isSuccess && action.data.Message) {
            toast.success(action.data.Message);
            dispatch(resetCommeAction());

            dispatch(list_comment_Fn({page: page,token: token,}));
        }
        if(action.error) {
            toast.success(action.error);
        }
    }, [action]);

    useEffect(() => {
        if(deleteComment.data.isSuccess) {
            toast.success(deleteComment.data.Message);
            dispatch(resetDeleteComment());

            dispatch(list_comment_Fn({
              page: page,
              token: token
            }));
        }
        if(deleteComment.error) {
            toast.success(deleteComment.error);
        }
    }, [deleteComment]);

    const getPages = () => {
    if (page <= 3) {
      return [1, 2, 3];
    } else {
      return [page, page + 1, page + 2];
    }
  };

  return (
    <div className="manage bg-white dark:bg-gray-900 p-6 rounded-xl">
      <div className="flex justify-end gap-2">
        <div className="flex justify-center gap-2">
        {comments.data?.comment?.length ? getPages().map((num) => (
          <div key={num} className={`px-3 flex justify-center items-center rounded select-none ${
              num === page ? "bg-blue-500 text-white" : "text-black dark:text-white"}`}>{num}</div>
        )): ""}
      </div>
        <Button onClick={() => {
          setPage(1),
          dispatch(list_comment_Fn({page: 1, token: token}))
        }} className="w-8 h-8 rounded-lg flex justify-center items-center cursor-pointer"><TfiReload />
        </Button>
      </div>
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
        {comments.data?.comment?.map((c) => (
          <TableRow key={c.id}>
            <TableCell className="font-medium">{c.user?.profile ? <img className="w-10 h-10 rounded-full object-cover select-none" src={`${c.user.profile}`} />: <div className="bg-gray-400 flex justify-center items-center w-10 h-10 rounded-full text-gray-50"><h2 className="text-lg font-bold">{c.user.first_name?.[0]?.toUpperCase() || ""}</h2></div>}</TableCell>
            <TableCell>{c.user.first_name} {c.user.last_name}</TableCell>
            <TableCell>{c.text}</TableCell>
            <TableCell className="text-right">
              <div className="reach">
                <Popover>
                  <PopoverTrigger className="text-[2rem] mr-4">...</PopoverTrigger>
                  <PopoverContent>
                    <div className="grid gap-2">
                      <div className="buttons flex gap-2 justify-end items-center">
                  <MdDelete onClick={() => dispatch(delete_commentFn({
                    ID: c.id,
                    token: token
                  }))} className="text-red-500 text-2xl cursor-pointer" />
                {c.accepted === true ?   
                <Button disabled={action.loading} onClick={() => dispatch(commentActionFn({
                    id: c.id,
                    action: false,
                    token: token
                }))} className="text-white bg-red-500 hover:bg-red-600">{action.loading ? "Rejecting...": "Reject"}</Button> :
                <Button disabled={action.loading} onClick={() => dispatch(commentActionFn({
                    id: c.id,
                    action: true,
                    token: token
                }))} className="text-white bg-green-500 hover:bg-green-600">{action.loading ? "Accepting...": "Accept"}</Button>
              }
              </div>
                    </div>
                  </PopoverContent>
              </Popover>
              </div>
                <div className="not_reach">
                  <div className="buttons flex gap-2 justify-end items-center">
                  <MdDelete onClick={() => dispatch(delete_commentFn({
                    ID: c.id,
                    token: token
                  }))} className="text-red-500 text-2xl cursor-pointer" />
                {c.accepted === true ?   
                <Button disabled={action.loading} onClick={() => dispatch(commentActionFn({
                    id: c.id,
                    action: false,
                    token: token
                }))} className="text-white bg-red-500 hover:bg-red-600">{action.loading ? "Rejecting...": "Reject"}</Button> :
                <Button disabled={action.loading} onClick={() => dispatch(commentActionFn({
                    id: c.id,
                    action: true,
                    token: token
                }))} className="text-white bg-green-500 hover:bg-green-600">{action.loading ? "Accepting...": "Accept"}</Button>
              }
              </div>
                </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
        <TableFooter>
            <TableRow>
            <TableCell colSpan={3}><Button disabled={page === 1} onClick={HandlePrevPages}>Previous</Button></TableCell>
                <TableCell className="text-right"><Button disabled={!comments.data?.comment?.length} onClick={HandleMorePages}>Nex</Button></TableCell>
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