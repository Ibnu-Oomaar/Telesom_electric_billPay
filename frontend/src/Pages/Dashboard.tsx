import Window from "@/components/Window"
import "../Styles/Pages/dash_board.scss"
import { Outlet } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { get_all_awakeningFn } from "@/redux/slice/list_all_awakening_message.slice";
import { useEffect } from "react";

function Dashboard() {

  const dispatch = useDispatch<AppDispatch>();
  const createAwakeningState = useSelector((state: RootState) => state.create_awakening_slice);

  useEffect(() => {
    if(createAwakeningState.data.isSuccess) {
      dispatch(get_all_awakeningFn());
    }
    dispatch(get_all_awakeningFn());
  }, [dispatch, createAwakeningState.data])

  return (
    <div className="dashboard">
      <div className="match">
      <Window />
      <div className="show bg-gray-100 dark:bg-black p-8">
      <Outlet />
      </div>
      </div>
    </div>
  )
}

export default Dashboard