import "../Styles/Components/comments.scss"
import "../Styles/Components/scroll.scss"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useFormik } from "formik";
import * as yup from "yup";
import { useEffect } from "react";
import { list_accepted_comment_Fn } from "@/redux/slice/list_accepted_comment.slice";
import dayjs from 'dayjs'
import relativeTime from "dayjs/plugin/relativeTime"
import { create_comment_Fn, resetComment } from "@/redux/slice/create_comment.slice";
import { toast } from "sonner";
import { Input } from "./ui/input";

dayjs.extend(relativeTime);


function Comments() {

    const dispatch = useDispatch<AppDispatch>();
    const create_comment_state = useSelector((state: RootState) => state.create_comment_Slice);
    const list_comment_state = useSelector((state: RootState) => state.list_accepted_comment_Slice);
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const me = loginState.data?.user || registerState.data?.user || [];
    const user_details = localStorage.getItem("update_user_details");
    const details = user_details ? JSON.parse(user_details) : { user: {} };
    const localImg = localStorage.getItem("profileImg");
    const commentLength = 24;

    const formik = useFormik({
        initialValues: {
            text: "",
            token: loginState.data.token || registerState.data.token
        },
        onSubmit(value) {
            const data = {
                ...value
            }
            dispatch(create_comment_Fn(data));
        },
        validationSchema: yup.object({
            text: yup.string().max(20, "Your comment must at most 20 characters").required("Comment is required!")
        })
    });

    useEffect(() => {
        dispatch(list_accepted_comment_Fn(commentLength));
    }, []);

    useEffect(() => {
        if(create_comment_state.data.isSuccess) {
            toast.success(create_comment_state.data.Message);
            formik.resetForm();
            dispatch(resetComment());
        }

        if(create_comment_state.error) {
            toast.error(create_comment_state.error);
        }
    }, [create_comment_state]);
    
  return (
    <div className="comments_page" id="comments">
    <div className="comment_animation_left">
    {list_comment_state.data?.comment?.slice(0, 8)?.map((u, index) => (
    <div className={`box item${index + 1} bg-gray-100 dark:bg-gray-800`} key={u.id}>
        <div className="profile" style={{border: u.user?.profile ? "": "2px solid gray"}}>
            {u.user?.profile ? <img src={`${u.user?.profile}`} />: <h2 className="text-gray-800 dark:text-gray-100">{u.user?.first_name?.[0].toUpperCase()}</h2>}
        </div>
      <h2 className="text-gray-800 dark:text-gray-100">{u.text}</h2>
    </div>
    ))}
    </div>
    <div className="comment_animation_right">
    {list_comment_state.data?.comment?.slice(8, 16)?.map((u, index) => (
    <div className={`box item${index + 1} bg-gray-100 dark:bg-gray-800`} key={u.id}>
        <div className="profile" style={{border: u.user?.profile ? "": "2px solid gray"}}>
            {u.user?.profile ? <img src={`${u.user?.profile}`} />: <h2 className="text-gray-800 dark:text-gray-100">{u.user?.first_name?.[0].toUpperCase()}</h2>}
        </div>
      <h2 className="text-gray-800 dark:text-gray-100">{u.text}</h2>
    </div>
    ))}
    </div>
    <div className="comment_animation_left">
    {list_comment_state.data?.comment?.slice(16, 24)?.map((u, index) => (
    <div className={`box item${index + 1} bg-gray-100 dark:bg-gray-800`} key={u.id}>
        <div className="profile" style={{border: u.user?.profile ? "": "2px solid gray"}}>
            {u.user?.profile ? <img src={`${u.user?.profile}`} />: <h2 className="text-gray-800 dark:text-gray-100">{u.user?.first_name?.[0].toUpperCase()}</h2>}
        </div>
      <h2 className="text-gray-800 dark:text-gray-100">{u.text}</h2>
    </div>
    ))}
    </div>

    <header>
        {loginState.data.isSuccess || registerState.data.isSuccess ? 
            <div className="create">
                <h2>Leave us a good impression of your transaction
                    <br /> with our website.</h2>
                <div className="child">
                    <div className="profile" style={{border: localImg || me.profile ? "": "2px solid gray"}}>
                        {localImg || me.profile ? <img src={`${localImg ? localImg : me.profile}`} />: <h2>{details.first_name?.[0].toUpperCase() || me.first_name?.[0].toUpperCase()}</h2>}
                    </div>

                <form onSubmit={formik.handleSubmit}>
                <div className="text">
                    <Input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.text} name="text" className="h-[40px] px-5 rounded-full" placeholder="Comment..." />
                    <div className="btn_send">
                    <p className="text-red-600 font-bold">{formik.touched.text && formik.errors.text}</p>
                    </div>
                </div>
                </form>
                </div>

            </div>: null}
    </header>
    </div>
  )
}

export default Comments