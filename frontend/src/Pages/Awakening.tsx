import { FaEye } from "react-icons/fa";
import "../Styles/Pages/awakening.scss"
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import relativeTime from "dayjs/plugin/relativeTime"
import { useEffect } from "react";
import { get_all_awakeningFn } from "@/redux/slice/list_all_awakening_message.slice";
import dayjs from "dayjs";


dayjs.extend(relativeTime);

function Awakening() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const get_all_awakening_state = useSelector((state: RootState) => state.get_all_awakening_slice);
  const createAwakeningState = useSelector((state: RootState) => state.create_awakening_slice);

  useEffect(() => {
    if(createAwakeningState.data.isSuccess) {
      dispatch(get_all_awakeningFn(loginState.data.token || registerState.data.token));
    }
    dispatch(get_all_awakeningFn(loginState.data.token || registerState.data.token));
  }, [dispatch, createAwakeningState.data.isSuccess])

  return (
    <div className="awakening bg-white dark:bg-gray-900">
      <div className="messages">
        {get_all_awakening_state.data?.content?.length ? get_all_awakening_state.data?.content?.map((text) => 
        <div className="one_by_one bg-slate-200 dark:bg-black" key={text.id}>
          <div className="cover">
          <p>{text.message}</p>
          </div>
          <div className="down">
          <Link to={`${text.link}`}>{text.link}</Link>
          <div className="time text-gray-500">
            <small>{dayjs(text.created_At).format("MM")}</small>
          </div>
          </div>
        </div>): <div className="w-full h-full flex justify-center items-center"><img src="/404.png" /></div>}
      </div>
      <div className="read_only">
        <FaEye className="text-[1.4rem] text-green-600" />Read only
      </div>
    </div>
  )
}

export default Awakening