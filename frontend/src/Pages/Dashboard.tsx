import Window from "@/components/Window"
import "../Styles/Pages/dash_board.scss"
import { Outlet } from "react-router-dom"
import Footer from "@/components/Footer"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { get_all_awakeningFn } from "@/redux/slice/list_all_awakening_message.slice";
import { useEffect } from "react";

function Dashboard() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const createAwakeningState = useSelector((state: RootState) => state.create_awakening_slice);

  useEffect(() => {
    if(createAwakeningState.data.isSuccess) {
      dispatch(get_all_awakeningFn(loginState.data.token || registerState.data.token));
    }
    dispatch(get_all_awakeningFn(loginState.data.token || registerState.data.token));
  }, [dispatch, createAwakeningState.data])

  return (
    <div className="dashboard bg-gray-50 dark:border-t dark:border-t-gray-50 dark:bg-[#040D12]">
      <div className="match">
      <Window />
      <div className="show">
      <Outlet />
      </div>
      </div>
      <Footer />
    </div>
  )
}

export default Dashboard