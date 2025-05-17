import { useNavigate } from "react-router-dom"
import "../Styles/Components/comments.scss"
import { Button } from "./ui/button"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Textarea } from "./ui/textarea";
import { useFormik } from "formik";
import * as yup from "yup";
import { useEffect, useState } from "react";
import { list_comment_Fn } from "@/redux/slice/list_comment.slice";
import dayjs from 'dayjs'
import relativeTime from "dayjs/plugin/relativeTime"
import { create_comment_Fn } from "@/redux/slice/create_comment.slice";
import { TiTick } from "react-icons/ti";
import { owner_Fn } from "@/redux/slice/owner.slice";
import { FaArrowDownLong } from "react-icons/fa6";
import { FaCirclePlus } from "react-icons/fa6";
import { BsChatLeftDots } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { delete_my_commentFn } from "@/redux/slice/delete_comment.slice";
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
import Spinner from "./Spinner";

dayjs.extend(relativeTime);


function Comments() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const create_comment_state = useSelector((state: RootState) => state.create_comment_Slice);
    const list_comment_state = useSelector((state: RootState) => state.list_comment_Slice);
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const deleteCommentState = useSelector((state: RootState) => state.delete_comment_slice);
    const owner = useSelector((state: RootState) => state.owner_Slice);
    const user_details = localStorage.getItem("update_user_details");
    const details = user_details ? JSON.parse(user_details) : { user: {} };
    const localImg = localStorage.getItem("profileImg");
    const [follow, setFollow] = useState(false);
    const toggleFollow = () => {
        setFollow(true)
    }
    const toggleUnFollow = () => {
        setFollow(false)
    }
    const [more, setMore] = useState(5);
    const handleMoreComment = () => {
        const newComment = more + 5;
        setMore(newComment);
        dispatch(list_comment_Fn(newComment))
    }

    const formik = useFormik({
        initialValues: {
            text: "",
            token: loginState.data.token || registerState.data.token
        },
        onSubmit(value) {
            const data = {
                text: value.text,
                token: value.token
            }
            dispatch(create_comment_Fn(data));
        },
        validationSchema: yup.object({
            text: yup.string().required("comment is required!")
        })
    });

    useEffect(() => {
        if(create_comment_state.data.isSuccess || deleteCommentState.data.isSuccess) {
            dispatch(list_comment_Fn(more));
            formik.resetForm();
        }
    }, [create_comment_state, deleteCommentState]);

    useEffect(() => {
    dispatch(list_comment_Fn(more));
    dispatch(owner_Fn());
    }, []);
    
    
  return (
    <div className="comments_page" id="comments">
        <div className="comments">
        <div className="left_side">
            <header>
            {loginState.data.isSuccess || registerState.data.isSuccess ? 
            <div className="create">
                <div className="profile">
                    <div className="image" style={{border: localImg ? "none": loginState.data?.user?.profile ? "none": registerState.data?.user?.profile ? "none": "1px solid #bbb"}}>
                    {localImg ? <img src={localImg} />: loginState.data?.user?.profile ? <img src={loginState.data.user.profile} />: registerState.data?.user?.profile ? <img src={registerState.data.user.profile} />: <div>{details.user?.first_name ? <h2 className="flex justify-center items-center text-[5rem] font-bold border-none">{details.user.first_name[0].toUpperCase()}</h2>: loginState.data?.user?.first_name ? <h2>{loginState.data.user.first_name[0].toUpperCase()}</h2>: registerState.data?.user?.first_name ? <h2>{registerState.data.user.first_name[0].toUpperCase()}</h2>: null}</div>}
                    </div>
                </div>

                <form onSubmit={formik.handleSubmit}>
                <div className="text">
                    <Textarea onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.text} name="text" className="h-[100px]" placeholder="Comment" />
                    <div className="btn_send">
                    <p className="text-red-600 font-bold">{formik.touched.text && formik.errors.text}</p>
                    <Button type="submit" className="w-[150px] h-[40px] rounded-full text-[1.3rem]">{create_comment_state.loading ? <Spinner />: "Send"}</Button>
                    </div>
                </div>
                </form>

            </div>: <div className="header">
                <h2>Sign up to join the conversation</h2>
                <p>Take your time and tell as you reaction</p>
                <div className="choose">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => navigate("/auth/sign_in")}>Sign in</Button>
                 or
                 <Button onClick={() => navigate("/auth/sign_up")}>Sign up</Button>
                </div>
            </div>}
            </header>
            {list_comment_state.data?.comment?.length ? 
            <div className="direction">
                <div className="up_down">
                {list_comment_state.data?.comment?.map((text) => (
                        <div className="users" key={text.id}>
                        <div className="profile" style={{border: text.user.profile ? "none":"1px solid #bbb"}}>
                    {text.user.profile ? <img src={text.user.profile} /> :<div>{text?.user?.first_name ? <h2>{text.user.first_name[0].toUpperCase()}</h2>: text?.user?.first_name ? <h2>{text.user.first_name[0].toUpperCase()}</h2>: null}</div>}
                    </div>
                        <div className="details">
                            <div className="name" style={{gap: text.user.role === "ADMIN" ? "0.3rem": "0.5rem"}}>
                            <h1>{text.user.first_name}</h1>
                            <h1>{text.user.last_name}</h1>
                            {text.user?.role === "ADMIN" ? <div className="role"><TiTick /></div>: null}
                            <h3>{dayjs(text.created_At).fromNow(true)} ago</h3>
                            </div>
                            <div className="contentAndDelete">
                            <h2>{text.text}</h2>
                            <AlertDialog>
                              <AlertDialogTrigger>{text.user_id === loginState.data?.user?.id || text.user_id === registerState.data?.user?.id ? <MdDelete className="text-[1.2rem] text-red-500 cursor-pointer" />: null}</AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete comment</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you absolutely sure to delete your comment?
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction className="bg-red-500 hover:bg-red-600 text-white">{text.user_id === loginState.data?.user?.id || registerState.data?.user?.id ? <div onClick={() => dispatch(delete_my_commentFn({
                                ID: text.id,
                                token: loginState.data.token || registerState.data.token
                            }))}>Delete</div>: null}</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
                {more > list_comment_state.data?.comment?.length ? <div className="btn"><Button onClick={() => {
                    setMore(5),
                    dispatch(list_comment_Fn(5))
                }} className="text-red-500 dark:text-red-500">less more</Button></div>: <div className="btn"><Button onClick={handleMoreComment} className="text-blue-600 dark:text-blue-500"><FaArrowDownLong /> See More Comments</Button></div>}
            </div>: <h2>Be the first 😍</h2>}
        </div>
        <div className="right_side">
            <div className="owner">
                <h2>Owner</h2>
                <div className="profile">
                    {owner.data?.Owner?.profile ? <img src={owner.data.Owner.profile} />: null}
                </div>
                <div className="detail">
                    <div className="name">
                    <h2>{owner.data?.Owner?.first_name}</h2>
                    <h2>{owner.data?.Owner?.last_name}</h2>
                    {owner.data?.Owner?.role === "ADMIN" ? <div className="role"><TiTick /></div>: null}
                    </div>
                    <h2>{owner.data?.Owner?.email}</h2>
                </div>
                {follow ? <Button variant={"destructive"} className="text-white" onClick={toggleUnFollow}>Un Follow</Button>: <Button onClick={toggleFollow} className="bg-blue-600 hover:bg-blue-700 shadow-none text-white"><FaCirclePlus /> Follow</Button>}
                <Button className="bg-blue-100 text-blue-600 hover:bg-blue-200 shadow-none"><BsChatLeftDots /> Chat</Button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Comments